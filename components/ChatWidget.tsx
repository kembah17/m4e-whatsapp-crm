"use client"

import { useState, useRef, useEffect, useCallback } from "react"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

type WidgetView = "chat" | "lead-form"

// ---------------------------------------------------------------------------
// WhatsApp config
// ---------------------------------------------------------------------------
const WA_PHONE = "2348157167093"
const WA_DEFAULT_MSG = "Hi Marketing4Effect! I'd like to learn more about your services."

function waLink(msg: string, name?: string) {
  const text = name ? `${msg}\n\n— ${name}` : msg
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [view, setView] = useState<WidgetView>("chat")
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isThinking, setIsThinking] = useState(false)
  const [showPulse, setShowPulse] = useState(true)

  // Lead form state
  const [leadName, setLeadName] = useState("")
  const [leadPhone, setLeadPhone] = useState("")
  const [leadBusiness, setLeadBusiness] = useState("")
  const [leadSubmitting, setLeadSubmitting] = useState(false)
  const [leadSent, setLeadSent] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isThinking])

  // Greet on first open
  const hasGreeted = useRef(false)
  useEffect(() => {
    if (isOpen && !hasGreeted.current) {
      hasGreeted.current = true
      setMessages([
        {
          role: "assistant" as const,
          content:
            "Hi there! \ud83d\udc4b I'm the M4E assistant. I can answer questions about our services, pricing, and how we help Nigerian businesses grow.\n\nAsk me anything, or tap the WhatsApp button to chat with our team directly!",
        },
      ])
    }
    if (isOpen) {
      setShowPulse(false)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // -------------------------------------------------------------------
  // Send message to AI
  // -------------------------------------------------------------------
  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim()) return

      const userMsg: ChatMessage = { role: "user", content: text.trim() }
      setMessages((prev) => [...prev, userMsg].slice(-12))
      setInput("")
      setIsThinking(true)

      try {
        const res = await fetch("/api/voice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text.trim(),
            history: messages.slice(-8),
          }),
        })

        const data = res.ok
          ? await res.json()
          : { reply: "Sorry, I'm having trouble right now. Please try again or message us on WhatsApp!" }

        const reply = data.reply || "Sorry, something went wrong. Please try WhatsApp instead!"

        setMessages((prev) =>
          [...prev, { role: "assistant" as const, content: reply }].slice(-12)
        )
      } catch {
        setMessages((prev) =>
          [
            ...prev,
            {
              role: "assistant" as const,
              content:
                "I'm having connection issues. Please tap the WhatsApp button to chat with our team directly! \ud83d\udce9",
            },
          ].slice(-12)
        )
      } finally {
        setIsThinking(false)
      }
    },
    [messages]
  )

  // -------------------------------------------------------------------
  // Lead form submit
  // -------------------------------------------------------------------
  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!leadName.trim()) return

    setLeadSubmitting(true)

    // Send lead to Brevo via contact API
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName.trim(),
          email: `${leadPhone.replace(/\D/g, "") || "noemail"}@whatsapp-lead.m4e`,
          phone: leadPhone.trim(),
          company: leadBusiness.trim(),
          message: `WhatsApp lead from website chat widget. Chat history: ${messages
            .slice(-4)
            .map((m) => `${m.role}: ${m.content}`)
            .join(" | ")}`,
          budget: "",
        }),
      })
    } catch {
      // Don't block WhatsApp redirect on API failure
    }

    setLeadSent(true)
    setLeadSubmitting(false)

    // Open WhatsApp after brief delay
    setTimeout(() => {
      const chatContext = messages
        .filter((m) => m.role === "user")
        .slice(-2)
        .map((m) => m.content)
        .join(". ")

      const waMsg = chatContext
        ? `Hi Marketing4Effect! I was chatting on your website about: ${chatContext}. I'd like to continue the conversation.`
        : WA_DEFAULT_MSG

      window.open(waLink(waMsg, leadName.trim()), "_blank")
    }, 800)
  }

  // -------------------------------------------------------------------
  // Text submit
  // -------------------------------------------------------------------
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isThinking) {
      sendMessage(input)
    }
  }

  // -------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999 }}>
      {/* Chat Panel */}
      {isOpen && (
        <div
          style={{
            position: "absolute",
            bottom: 72,
            right: 0,
            width: 340,
            maxHeight: 520,
            background: "#121228",
            borderRadius: 16,
            border: "1px solid rgba(79,70,229,0.3)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            fontFamily: 'var(--font-body, "Source Sans 3", sans-serif)',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "12px 16px",
              background: "linear-gradient(135deg, #4F46E5, #7C3AED)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#22c55e",
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 14, fontWeight: 600 }}>
                M4E Assistant
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {/* WhatsApp button in header */}
              <button
                onClick={() => setView("lead-form")}
                title="Continue on WhatsApp"
                style={{
                  background: "#25D366",
                  border: "none",
                  borderRadius: 6,
                  padding: "4px 10px",
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  transition: "opacity 0.2s",
                }}
              >
                <WhatsAppIcon size={14} />
                WhatsApp
              </button>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                style={{
                  background: "none",
                  border: "none",
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: 18,
                  lineHeight: 1,
                  padding: "0 2px",
                }}
              >
                \u2715
              </button>
            </div>
          </div>

          {view === "chat" ? (
            <>
              {/* Messages */}
              <div
                style={{
                  flex: 1,
                  overflowY: "auto",
                  padding: 12,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  minHeight: 220,
                  maxHeight: 340,
                }}
              >
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    style={{
                      alignSelf:
                        msg.role === "user" ? "flex-end" : "flex-start",
                      background:
                        msg.role === "user"
                          ? "#4F46E5"
                          : "rgba(255,255,255,0.08)",
                      color: "#fff",
                      padding: "8px 12px",
                      borderRadius: 12,
                      maxWidth: "85%",
                      fontSize: 13,
                      lineHeight: 1.5,
                      wordBreak: "break-word",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {msg.content}
                  </div>
                ))}

                {/* Typing indicator */}
                {isThinking && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      background: "rgba(255,255,255,0.08)",
                      padding: "8px 16px",
                      borderRadius: 12,
                      display: "flex",
                      gap: 4,
                    }}
                  >
                    <span
                      className="chat-dot"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="chat-dot"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="chat-dot"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick actions */}
              {messages.length <= 1 && (
                <div
                  style={{
                    padding: "0 12px 8px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 6,
                  }}
                >
                  {[
                    "What services do you offer?",
                    "How much does it cost?",
                    "How does reactivation work?",
                  ].map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      style={{
                        background: "rgba(79,70,229,0.15)",
                        border: "1px solid rgba(79,70,229,0.3)",
                        borderRadius: 20,
                        padding: "5px 12px",
                        color: "#a5b4fc",
                        cursor: "pointer",
                        fontSize: 12,
                        transition: "all 0.2s",
                      }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Input area */}
              <form
                onSubmit={handleSubmit}
                style={{
                  display: "flex",
                  padding: 8,
                  gap: 6,
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about M4E..."
                  disabled={isThinking}
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8,
                    padding: "8px 10px",
                    color: "#fff",
                    fontSize: 13,
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  aria-label="Send message"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "none",
                    background:
                      input.trim() && !isThinking
                        ? "#4F46E5"
                        : "rgba(255,255,255,0.1)",
                    color: "#fff",
                    cursor:
                      input.trim() && !isThinking ? "pointer" : "default",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "background 0.2s",
                  }}
                >
                  <SendIcon size={16} />
                </button>
              </form>

              {/* WhatsApp CTA bar */}
              <div
                style={{
                  padding: "8px 12px",
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  textAlign: "center",
                }}
              >
                <button
                  onClick={() => setView("lead-form")}
                  style={{
                    background: "#25D366",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 16px",
                    color: "#fff",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transition: "opacity 0.2s",
                  }}
                >
                  <WhatsAppIcon size={18} />
                  Continue on WhatsApp
                </button>
              </div>
            </>
          ) : (
            /* Lead Capture Form */
            <div style={{ padding: 16, flex: 1 }}>
              {!leadSent ? (
                <>
                  <p
                    style={{
                      color: "#a5b4fc",
                      fontSize: 13,
                      margin: "0 0 16px",
                      lineHeight: 1.5,
                    }}
                  >
                    \ud83d\udce9 Share your details so our team can prepare for
                    your conversation:
                  </p>
                  <form
                    onSubmit={handleLeadSubmit}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Your name *"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      required
                      style={inputStyle}
                    />
                    <input
                      type="tel"
                      placeholder="Phone number (WhatsApp)"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      style={inputStyle}
                    />
                    <input
                      type="text"
                      placeholder="Business name"
                      value={leadBusiness}
                      onChange={(e) => setLeadBusiness(e.target.value)}
                      style={inputStyle}
                    />
                    <button
                      type="submit"
                      disabled={!leadName.trim() || leadSubmitting}
                      style={{
                        background: "#25D366",
                        border: "none",
                        borderRadius: 8,
                        padding: "10px 16px",
                        color: "#fff",
                        cursor: leadName.trim() ? "pointer" : "default",
                        fontSize: 14,
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        opacity: leadName.trim() ? 1 : 0.5,
                        marginTop: 4,
                      }}
                    >
                      <WhatsAppIcon size={18} />
                      {leadSubmitting
                        ? "Opening WhatsApp..."
                        : "Open WhatsApp Chat"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setView("chat")}
                      style={{
                        background: "none",
                        border: "none",
                        color: "rgba(255,255,255,0.4)",
                        cursor: "pointer",
                        fontSize: 12,
                        padding: 4,
                      }}
                    >
                      \u2190 Back to chat
                    </button>
                  </form>
                </>
              ) : (
                <div
                  style={{
                    textAlign: "center",
                    padding: "32px 0",
                    color: "#fff",
                  }}
                >
                  <div style={{ fontSize: 48, marginBottom: 12 }}>
                    \u2705
                  </div>
                  <p
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      margin: "0 0 8px",
                    }}
                  >
                    Opening WhatsApp...
                  </p>
                  <p
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,0.5)",
                      margin: 0,
                    }}
                  >
                    If it doesn&apos;t open automatically,{" "}
                    <a
                      href={waLink(WA_DEFAULT_MSG, leadName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#25D366" }}
                    >
                      tap here
                    </a>
                  </p>
                  <button
                    onClick={() => {
                      setView("chat")
                      setLeadSent(false)
                    }}
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 16px",
                      color: "#a5b4fc",
                      cursor: "pointer",
                      fontSize: 13,
                      marginTop: 16,
                    }}
                  >
                    Back to chat
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? "Close assistant" : "Chat with us"}
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          border: "none",
          background: isOpen
            ? "#4F46E5"
            : "linear-gradient(135deg, #4F46E5, #25D366)",
          color: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 20px rgba(79,70,229,0.4)",
          position: "relative",
          transition: "transform 0.2s",
        }}
      >
        {/* Attention pulse */}
        {showPulse && !isOpen && (
          <span
            style={{
              position: "absolute",
              inset: -6,
              borderRadius: "50%",
              border: "2px solid #4F46E5",
              animation: "chatPulse 2s ease-in-out infinite",
            }}
          />
        )}
        {isOpen ? <CloseIcon size={24} /> : <ChatIcon size={24} />}
      </button>

      {/* Tooltip */}
      {!isOpen && showPulse && (
        <div
          style={{
            position: "absolute",
            bottom: 68,
            right: 0,
            background: "#1e1b4b",
            color: "#fff",
            padding: "8px 14px",
            borderRadius: 10,
            fontSize: 13,
            fontWeight: 500,
            whiteSpace: "nowrap",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            fontFamily: 'var(--font-body, "Source Sans 3", sans-serif)',
            animation: "chatTooltipFade 0.3s ease-out",
          }}
        >
          \ud83d\udcac Chat with us!
          <div
            style={{
              position: "absolute",
              bottom: -6,
              right: 22,
              width: 12,
              height: 12,
              background: "#1e1b4b",
              transform: "rotate(45deg)",
            }}
          />
        </div>
      )}

      {/* Inline styles */}
      <style>{`
        @keyframes chatPulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes chatDotBounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
        @keyframes chatTooltipFade {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .chat-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(255,255,255,0.5);
          display: inline-block;
          animation: chatDotBounce 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Shared input style
// ---------------------------------------------------------------------------
const inputStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 8,
  padding: "10px 12px",
  color: "#fff",
  fontSize: 13,
  outline: "none",
  width: "100%",
}

// ---------------------------------------------------------------------------
// SVG Icons
// ---------------------------------------------------------------------------
function ChatIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function CloseIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function SendIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
    </svg>
  )
}
