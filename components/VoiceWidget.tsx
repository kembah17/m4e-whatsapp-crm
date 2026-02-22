"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ==========================================
// Types
// ==========================================
type Provider = "vapi" | "elevenlabs" | "custom";
type WidgetPosition = "bottom-right" | "bottom-left" | "top-right" | "top-left";
type CallStatus = "idle" | "connecting" | "listening" | "speaking" | "error";

interface TranscriptEntry {
  role: "user" | "agent";
  text: string;
  time: number;
}

// ==========================================
// Configuration from environment variables
// ==========================================
const PROVIDER = (process.env.NEXT_PUBLIC_VOICE_PROVIDER || "elevenlabs") as Provider;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_VOICE_PUBLIC_KEY || "";
const AGENT_ID = process.env.NEXT_PUBLIC_VOICE_AGENT_ID || "";

// ==========================================
// Brand Theme
// ==========================================
const THEME = {
  primary: "#4F46E5",   // Indigo
  accent: "#D4940A",    // Deep Gold
  size: "60px",
  borderRadius: "50%",
};

const PANEL_TITLE = "Marketing4Effect Assistant";
const GREETING = "Hi! Talk to our marketing advisor";

// ==========================================
// Vapi Provider Hook
// ==========================================
function useVapiProvider(publicKey: string, agentId: string) {
  const sdkRef = useRef<any>(null);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    if (sdkRef.current) return;
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@vapi-ai/web@latest/dist/vapi.min.js";
    document.head.appendChild(script);
    await new Promise<void>((resolve, reject) => {
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Failed to load Vapi SDK"));
    });
    sdkRef.current = new (window as any).Vapi(publicKey);
    setLoaded(true);
  }, [publicKey]);

  const start = useCallback(async (callbacks: {
    onStatus: (s: CallStatus, msg: string) => void;
    onTranscript: (role: string, text: string) => void;
  }) => {
    await load();
    const sdk = sdkRef.current;
    if (!sdk) throw new Error("Vapi SDK not loaded");

    sdk.on("speech-start", () => callbacks.onStatus("listening", "Listening..."));
    sdk.on("speech-end", () => callbacks.onStatus("connecting", "Processing..."));
    sdk.on("message", (msg: any) => {
      if (msg.type === "transcript") {
        callbacks.onTranscript(msg.role === "assistant" ? "agent" : "user", msg.transcript);
        if (msg.role === "assistant") callbacks.onStatus("speaking", "Speaking...");
      }
    });
    sdk.on("call-start", () => callbacks.onStatus("listening", "Connected - speak now"));
    sdk.on("call-end", () => callbacks.onStatus("idle", "Call ended"));
    sdk.on("error", (e: any) => callbacks.onStatus("error", e.message || "Connection failed"));

    await sdk.start({ assistantId: agentId });
  }, [load, agentId]);

  const stop = useCallback(() => {
    if (sdkRef.current) sdkRef.current.stop();
  }, []);

  return { start, stop, loaded };
}

// ==========================================
// ElevenLabs Provider Hook
// ==========================================
function useElevenLabsProvider(agentId: string) {
  const connectionRef = useRef<{
    ws: WebSocket;
    mediaStream: MediaStream;
    audioContext: AudioContext;
    processor: ScriptProcessorNode;
    source: MediaStreamAudioSourceNode;
  } | null>(null);

  const start = useCallback(async (callbacks: {
    onStatus: (s: CallStatus, msg: string) => void;
    onTranscript: (role: string, text: string) => void;
  }) => {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation?agent_id=${agentId}`,
      { method: "POST", headers: { "Content-Type": "application/json" } }
    );
    if (!response.ok) throw new Error("Failed to start ElevenLabs conversation");
    const data = await response.json();

    const ws = new WebSocket(data.conversation_url);
    const mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const audioContext = new AudioContext({ sampleRate: 16000 });
    const source = audioContext.createMediaStreamSource(mediaStream);
    const processor = audioContext.createScriptProcessor(4096, 1, 1);
    source.connect(processor);
    processor.connect(audioContext.destination);

    ws.onopen = () => {
      callbacks.onStatus("listening", "Connected - speak now");
      processor.onaudioprocess = (e) => {
        if (ws.readyState === WebSocket.OPEN) {
          const pcm = e.inputBuffer.getChannelData(0);
          const int16 = new Int16Array(pcm.length);
          for (let i = 0; i < pcm.length; i++) {
            int16[i] = Math.max(-32768, Math.min(32767, pcm[i] * 32768));
          }
          ws.send(int16.buffer);
        }
      };
    };

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === "audio") callbacks.onStatus("speaking", "Speaking...");
        if (msg.type === "transcript") {
          callbacks.onTranscript(msg.role === "agent" ? "agent" : "user", msg.text);
        }
      } catch (e) { /* binary audio */ }
    };

    ws.onclose = () => callbacks.onStatus("idle", "Call ended");
    ws.onerror = () => callbacks.onStatus("error", "Connection error");

    connectionRef.current = { ws, mediaStream, audioContext, processor, source };
  }, [agentId]);

  const stop = useCallback(() => {
    const conn = connectionRef.current;
    if (conn) {
      conn.ws.close();
      conn.mediaStream.getTracks().forEach((t) => t.stop());
      conn.processor.disconnect();
      conn.source.disconnect();
      conn.audioContext.close();
      connectionRef.current = null;
    }
  }, []);

  return { start, stop };
}

// ==========================================
// Main Component
// ==========================================
export default function VoiceWidget() {
  // Graceful degradation: render nothing if no agent ID configured
  if (!AGENT_ID) return null;

  return <VoiceWidgetInner />;
}

function VoiceWidgetInner() {
  const [status, setStatus] = useState<CallStatus>("idle");
  const [statusMsg, setStatusMsg] = useState("Click to start a conversation");
  const [active, setActive] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [duration, setDuration] = useState("");
  const [showTooltip, setShowTooltip] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const transcriptRef = useRef<HTMLDivElement>(null);

  // Provider hooks
  const vapi = useVapiProvider(PUBLIC_KEY, AGENT_ID);
  const elevenlabs = useElevenLabsProvider(AGENT_ID);

  const getProvider = useCallback(() => {
    switch (PROVIDER) {
      case "vapi": return vapi;
      case "elevenlabs": return elevenlabs;
      default: return elevenlabs;
    }
  }, [vapi, elevenlabs]);

  const primaryColor = THEME.primary;
  const accentColor = THEME.accent;
  const buttonSize = THEME.size;
  const borderRadius = THEME.borderRadius;

  // Position
  const positionStyle: React.CSSProperties = { bottom: 24, right: 24 };

  // Timer
  const startTimer = useCallback(() => {
    startTimeRef.current = Date.now();
    timerRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const min = String(Math.floor(elapsed / 60)).padStart(2, "0");
      const sec = String(elapsed % 60).padStart(2, "0");
      setDuration(`${min}:${sec}`);
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Status handler
  const handleStatus = useCallback((s: CallStatus, msg: string) => {
    setStatus(s);
    setStatusMsg(msg);
    if (s === "idle" || s === "error") {
      setActive(false);
      stopTimer();
    }
  }, [stopTimer]);

  // Transcript handler
  const handleTranscript = useCallback((role: string, text: string) => {
    const entry: TranscriptEntry = {
      role: role as "user" | "agent",
      text,
      time: Date.now(),
    };
    setTranscript((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.role === entry.role) {
        return [...prev.slice(0, -1), entry];
      }
      return [...prev, entry];
    });
  }, []);

  // Auto-scroll transcript
  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [transcript]);

  // Start/stop call
  const toggleCall = useCallback(async () => {
    if (active) {
      getProvider().stop();
      setActive(false);
      stopTimer();
      setStatusMsg("Call ended. Click to start again.");
      setStatus("idle");
    } else {
      try {
        setActive(true);
        setShowTooltip(false);
        setStatusMsg("Connecting...");
        setStatus("connecting");
        setTranscript([]);
        setDuration("");
        startTimer();
        await getProvider().start({
          onStatus: handleStatus,
          onTranscript: handleTranscript,
        });
      } catch (e: any) {
        setActive(false);
        stopTimer();
        setStatus("error");
        setStatusMsg(e.message || "Failed to connect");
      }
    }
  }, [active, getProvider, startTimer, stopTimer, handleStatus, handleTranscript]);

  const handleButtonClick = useCallback(() => {
    if (panelOpen && !active) {
      toggleCall();
    } else if (!panelOpen) {
      setPanelOpen(true);
    } else {
      toggleCall();
    }
  }, [panelOpen, active, toggleCall]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      getProvider().stop();
      stopTimer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Visualizer bars
  const barHeights = [20, 35, 50, 40, 55, 45, 30, 50, 35, 25, 45, 55, 40, 30, 20];

  return (
    <div
      style={{
        position: "fixed",
        ...positionStyle,
        zIndex: 99999,
        fontFamily: "var(--font-body), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Tooltip */}
      {showTooltip && !active && !panelOpen && (
        <div
          style={{
            position: "absolute",
            bottom: `calc(${buttonSize} + 12px)`,
            right: 0,
            background: "white",
            color: "#1f2937",
            padding: "8px 16px",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 500,
            whiteSpace: "nowrap",
            boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
          }}
        >
          {GREETING}
        </div>
      )}

      {/* Expanded Panel */}
      {panelOpen && (
        <div
          style={{
            position: "absolute",
            bottom: `calc(${buttonSize} + 16px)`,
            right: 0,
            width: 340,
            maxHeight: 480,
            background: "white",
            borderRadius: 16,
            boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: primaryColor,
              color: "white",
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{PANEL_TITLE}</h3>
            <button
              onClick={() => setPanelOpen(false)}
              style={{
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
                fontSize: 20,
                padding: 0,
                lineHeight: 1,
              }}
            >
              &times;
            </button>
          </div>

          {/* Body */}
          <div style={{ padding: 20, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            {/* Visualizer */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 3, height: 60 }}>
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 4,
                    background: primaryColor,
                    borderRadius: 2,
                    height: active ? h : 8,
                    transition: "height 0.3s",
                    animation: active ? "vw-bar-dance 0.5s ease-in-out infinite alternate" : "none",
                    animationDelay: `${i * 0.05}s`,
                  }}
                />
              ))}
            </div>

            {/* Status */}
            <div
              style={{
                fontSize: 14,
                color: status === "error" ? "#ef4444" : status === "listening" ? primaryColor : status === "speaking" ? "#10b981" : "#6b7280",
                textAlign: "center",
                fontWeight: status !== "idle" ? 500 : 400,
              }}
            >
              {statusMsg}
            </div>

            {/* Call Button */}
            <button
              onClick={toggleCall}
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: active ? "#ef4444" : primaryColor,
                boxShadow: active ? "0 4px 16px rgba(239,68,68,0.3)" : "0 4px 16px rgba(79,70,229,0.3)",
                transition: "all 0.3s",
              }}
            >
              <svg width={28} height={28} viewBox="0 0 24 24" fill="white">
                {active ? (
                  <path d="M6 6h12v12H6z" />
                ) : (
                  <path d="M12 15c1.66 0 2.99-1.34 2.99-3L15 6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.42 2.72 6.23 6 6.72V22h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" />
                )}
              </svg>
            </button>

            {/* Duration */}
            {duration && (
              <div style={{ fontSize: 13, color: "#9ca3af", fontVariantNumeric: "tabular-nums" }}>
                {duration}
              </div>
            )}

            {/* Transcript */}
            {transcript.length > 0 && (
              <div
                ref={transcriptRef}
                style={{
                  width: "100%",
                  maxHeight: 200,
                  overflowY: "auto",
                  borderTop: "1px solid #f3f4f6",
                  paddingTop: 12,
                }}
              >
                {transcript.map((entry, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "8px 12px",
                      margin: "4px 0",
                      borderRadius: 10,
                      fontSize: 13,
                      lineHeight: 1.4,
                      maxWidth: "85%",
                      ...(entry.role === "user"
                        ? {
                            background: "#f3f4f6",
                            color: "#1f2937",
                            marginLeft: "auto",
                            borderBottomRightRadius: 4,
                          }
                        : {
                            background: primaryColor,
                            color: "white",
                            marginRight: "auto",
                            borderBottomLeftRadius: 4,
                          }),
                    }}
                  >
                    {entry.text}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Button with Gold Pulse Ring */}
      <button
        onClick={handleButtonClick}
        style={{
          width: buttonSize,
          height: buttonSize,
          borderRadius,
          background: active ? "#ef4444" : primaryColor,
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          animation: active ? "vw-pulse-active 2s infinite" : "vw-gold-pulse 3s infinite",
          position: "relative",
        }}
      >
        <svg width={28} height={28} viewBox="0 0 24 24" fill="white">
          {active ? (
            <path d="M6 6h12v12H6z" />
          ) : (
            <path d="M12 15c1.66 0 2.99-1.34 2.99-3L15 6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.42 2.72 6.23 6 6.72V22h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" />
          )}
        </svg>
      </button>

      {/* Global keyframe styles */}
      <style>{`
        @keyframes vw-gold-pulse {
          0% { box-shadow: 0 0 0 0 rgba(212, 148, 10, 0.5), 0 4px 24px rgba(0,0,0,0.18); }
          50% { box-shadow: 0 0 0 12px rgba(212, 148, 10, 0), 0 4px 24px rgba(0,0,0,0.18); }
          100% { box-shadow: 0 0 0 0 rgba(212, 148, 10, 0), 0 4px 24px rgba(0,0,0,0.18); }
        }
        @keyframes vw-pulse-active {
          0% { box-shadow: 0 0 0 0 rgba(239,68,68,0.5); }
          70% { box-shadow: 0 0 0 15px rgba(239,68,68,0); }
          100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); }
        }
        @keyframes vw-bar-dance {
          from { height: 8px; }
          to { height: 40px; }
        }
      `}</style>
    </div>
  );
}
