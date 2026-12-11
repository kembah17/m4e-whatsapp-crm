// Usage in Next.js App Router layout.tsx
import VoiceWidget from "@/components/VoiceWidget";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <VoiceWidget
          provider="elevenlabs"
          publicKey={process.env.NEXT_PUBLIC_VOICE_KEY || ""}
          agentId={process.env.NEXT_PUBLIC_VOICE_AGENT || ""}
          position="bottom-right"
          theme={{ primary: "#4F46E5" }}
          showTranscript={true}
        />
      </body>
    </html>
  );
}