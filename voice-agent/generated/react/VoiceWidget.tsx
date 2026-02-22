"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ==========================================
// Types
// ==========================================
type Provider = "vapi" | "elevenlabs" | "custom";
type WidgetPosition = "bottom-right" | "bottom-left" | "top-right" | "top-left";
type CallStatus = "idle" | "connecting" | "listening" | "speaking" | "error";

interface VoiceWidgetProps {
  provider: Provider;
  publicKey: string;
  agentId: string;
  position?: WidgetPosition;
  theme?: {
    primary?: string;
    size?: string;
    borderRadius?: string;
  };
  greeting?: string;
  panelTitle?: string;
  showTranscript?: boolean;
  expandedView?: boolean;
  autoShow?: boolean;
  signalingUrl?: string;
  rtcConfig?: RTCConfiguration;
  assistantOverrides?: Record<string, unknown>;
  onCallStart?: () => void;
  onCallEnd?: () => void;
  onTranscript?: (role: string, text: string) => void;
  onError?: (error: Error) => void;
}

interface TranscriptEntry {
  role: "user" | "agent";
  text: string;
  time: number;
}

// ==========================================
// Vapi Provider Hook
// ==========================================
function useVapiProvider(publicKey: string, agentId: string, assistantOverrides?: Record<string, unknown>) {
  const sdkRef = useRef<any>(null);
  const [loaded, setLoaded] = useState(false);

  const load = useCallback(async () => {
    if (sdkRef.current) return;
    // Dynamic import of Vapi Web SDK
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

    const opts: any = { assistantId: agentId };
    if (assistantOverrides) opts.assistantOverrides = assistantOverrides;
    await sdk.start(opts);
  }, [load, agentId, assistantOverrides]);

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
// Custom WebRTC Provider Hook
// ==========================================
function useCustomProvider(publicKey: string, agentId: string, signalingUrl: string, rtcConfig?: RTCConfiguration) {
  const connectionRef = useRef<{ pc: RTCPeerConnection; mediaStream: MediaStream } | null>(null);

  const start = useCallback(async (callbacks: {
    onStatus: (s: CallStatus, msg: string) => void;
    onTranscript: (role: string, text: string) => void;
  }) => {
    const mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const pc = new RTCPeerConnection(rtcConfig || {});
    mediaStream.getTracks().forEach((track) => pc.addTrack(track, mediaStream));

    pc.ontrack = (event) => {
      const audio = new Audio();
      audio.srcObject = event.streams[0];
      audio.play();
      callbacks.onStatus("speaking", "Agent speaking...");
    };

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    const response = await fetch(signalingUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sdp: pc.localDescription, agentId, apiKey: publicKey }),
    });
    const answer = await response.json();
    await pc.setRemoteDescription(new RTCSessionDescription(answer.sdp));

    callbacks.onStatus("listening", "Connected - speak now");

    const dc = pc.createDataChannel("transcript");
    dc.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        callbacks.onTranscript(msg.role, msg.text);
      } catch (err) { /* ignore */ }
    };

    connectionRef.current = { pc, mediaStream };
  }, [publicKey, agentId, signalingUrl, rtcConfig]);

  const stop = useCallback(() => {
    const conn = connectionRef.current;
    if (conn) {
      conn.pc.close();
      conn.mediaStream.getTracks().forEach((t) => t.stop());
      connectionRef.current = null;
    }
  }, []);

  return { start, stop };
}

// ==========================================
// Main Component
// ==========================================
export default function VoiceWidget({
  provider = "vapi",
  publicKey,
  agentId,
  position = "bottom-right",
  theme = {},
  greeting = "Hi! Click to talk",
  panelTitle = "Voice Assistant",
  showTranscript = true,
  expandedView = false,
  autoShow = true,
  signalingUrl = "",
  rtcConfig,
  assistantOverrides,
  onCallStart,
  onCallEnd,
  onTranscript: onTranscriptCallback,
  onError,
}: VoiceWidgetProps) {
  const [status, setStatus] = useState<CallStatus>("idle");
  const [statusMsg, setStatusMsg] = useState("Click to start a conversation");
  const [active, setActive] = useState(false);
  const [panelOpen, setPanelOpen] = useState(expandedView);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [duration, setDuration] = useState("");
  const [showTooltip, setShowTooltip] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const transcriptRef = useRef<HTMLDivElement>(null);

  // Provider hooks
  const vapi = useVapiProvider(publicKey, agentId, assistantOverrides);
  const elevenlabs = useElevenLabsProvider(agentId);
  const custom = useCustomProvider(publicKey, agentId, signalingUrl, rtcConfig);

  const getProvider = useCallback(() => {
    switch (provider) {
      case "vapi": return vapi;
      case "elevenlabs": return elevenlabs;
      case "custom": return custom;
      default: return vapi;
    }
  }, [provider, vapi, elevenlabs, custom]);

  // Position styles
  const positionStyles: Record<WidgetPosition, React.CSSProperties> = {
    "bottom-right": { bottom: 24, right: 24 },
    "bottom-left": { bottom: 24, left: 24 },
    "top-right": { top: 24, right: 24 },
    "top-left": { top: 24, left: 24 },
  };

  const primaryColor = theme.primary || "#2563eb";
  const buttonSize = theme.size || "60px";
  const borderRadius = theme.borderRadius || "50%";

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
    if (s === "idle") {
      setActive(false);
      stopTimer();
      onCallEnd?.();
    } else if (s === "error") {
      setActive(false);
      stopTimer();
      onError?.(new Error(msg));
    }
  }, [stopTimer, onCallEnd, onError]);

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
    onTranscriptCallback?.(role, text);
  }, [onTranscriptCallback]);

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
      onCallEnd?.();
    } else {
      try {
        setActive(true);
        setShowTooltip(false);
        setStatusMsg("Connecting...");
        setStatus("connecting");
        setTranscript([]);
        setDuration("");
        onCallStart?.();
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
        onError?.(e);
      }
    }
  }, [active, getProvider, startTimer, stopTimer, handleStatus, handleTranscript, onCallStart, onCallEnd, onError]);

  const handleButtonClick = useCallback(() => {
    if (expandedView) {
      setPanelOpen((p) => !p);
    } else {
      toggleCall();
    }
  }, [expandedView, toggleCall]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      getProvider().stop();
      stopTimer();
    };
  }, [getProvider, stopTimer]);

  if (!autoShow) return null;

  // Visualizer bars
  const barHeights = [20, 35, 50, 40, 55, 45, 30, 50, 35, 25, 45, 55, 40, 30, 20];

  return (
    <div
      style={{
        position: "fixed",
        ...positionStyles[position],
        zIndex: 99999,
        fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif",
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
          {greeting}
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
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{panelTitle}</h3>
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
                    animation: active ? `vw-bar-dance 0.5s ease-in-out infinite alternate` : "none",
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
                boxShadow: active ? "0 4px 16px rgba(239,68,68,0.3)" : `0 4px 16px ${primaryColor}4d`,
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
            {showTranscript && transcript.length > 0 && (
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

      {/* Floating Button */}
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
          boxShadow: active
            ? "0 0 0 0 rgba(239,68,68,0.5)"
            : "0 4px 24px rgba(0,0,0,0.18)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          animation: active ? "vw-pulse 2s infinite" : "none",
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
      <style jsx global>{`
        @keyframes vw-pulse {
          0% { box-shadow: 0 0 0 0 rgba(239,68,68,0.5); }
          70% { box-shadow: 0 0 0 15px rgba(239,68,68,0); }
          100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); }
        }
        @keyframes vw-bar-dance {
          from { height: 8px; }
          to { height: var(--bar-height, 40px); }
        }
      `}</style>
    </div>
  );
}
