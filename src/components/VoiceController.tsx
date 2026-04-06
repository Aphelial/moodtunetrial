import { useEffect, useRef, useState } from 'react';
import { ToastType } from './Toast';

interface VoiceControllerProps {
  onCommand: (command: string) => void;
  onToast: (message: string, type: ToastType) => void;
}

/* ── Word-to-digit map ────────────────────────────────────── */
const NUMBER_WORDS: Record<string, string> = {
  zero: '0', one: '1', two: '2', to: '2', too: '2', three: '3',
  four: '4', for: '4', five: '5', six: '6', sixes: '6',
  seven: '7', eight: '8', ate: '8', nine: '9', ten: '10',
};

/** Replace every spoken number-word with its digit equivalent */
function normalizeNumbers(raw: string): string {
  return raw
    .replace(/\b(zero|one|two|to|too|three|four|for|five|six|sixes|seven|eight|ate|nine|ten)\b/gi,
      (match) => NUMBER_WORDS[match.toLowerCase()] ?? match);
}

export function VoiceController({ onCommand, onToast }: VoiceControllerProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    const r = new SR();
    r.continuous = true;
    r.interimResults = true;
    r.lang = 'en-US';

    r.onresult = (e: any) => {
      const idx = e.resultIndex;
      const rawText: string = e.results[idx][0].transcript.toLowerCase().trim();
      setTranscript(rawText);

      if (e.results[idx].isFinal) {
        const text = normalizeNumbers(rawText);

        const songMatch = text.match(
          /(?:play|select|choose|pick|song)\s+(?:song\s+)?(\d+)/
        );
        if (songMatch) {
          const num = songMatch[1];
          onCommand(`play-${num}`);
          onToast(`Playing song ${num}`, 'success');
          setTranscript('');
          return;
        }

        const looseNum = text.match(/(\d+)/);
        if (looseNum && /play|select|choose|pick|song/.test(text)) {
          const num = looseNum[1];
          onCommand(`play-${num}`);
          onToast(`Playing song ${num}`, 'success');
          setTranscript('');
          return;
        }

        if (text.includes('pause') || text.includes('stop')) {
          onCommand('pause'); onToast('Paused', 'info'); setTranscript('');
        } else if (text.includes('next')) {
          onCommand('next'); onToast('Next song', 'info'); setTranscript('');
        } else if (text.includes('previous') || text.includes('back')) {
          onCommand('previous'); onToast('Previous song', 'info'); setTranscript('');
        } else if (text.includes('play')) {
          // Generic "play" is checked LAST so it never shadows a specific song request
          onCommand('play'); onToast('Playing', 'success'); setTranscript('');
        }
      }
    };

    r.onerror = (e: any) => {
      if (e.error === 'no-speech') setTranscript('No speech detected...');
    };

    r.onend = () => {
      if (r._shouldRestart) r.start();
    };

    recognitionRef.current = r;
    return () => { r._shouldRestart = false; r.stop(); };
  }, [onCommand, onToast]);

  const toggle = () => {
    const r = recognitionRef.current;
    if (!r) { onToast('Speech recognition not supported in this browser', 'error'); return; }
    if (isListening) {
      r._shouldRestart = false; r.stop(); setIsListening(false); setTranscript('');
    } else {
      r._shouldRestart = true; r.start(); setIsListening(true);
      onToast('Voice control activated', 'success');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <button
        onClick={toggle}
        style={{
          display: 'flex', alignItems: 'center', gap: 10,
          width: '100%', padding: '14px 20px',
          background: isListening ? 'rgba(255,107,138,0.15)' : 'rgba(255,107,138,0.08)',
          border: `1px solid ${isListening ? 'rgba(255,107,138,0.5)' : 'rgba(255,107,138,0.25)'}`,
          color: 'var(--accent-pink)', fontFamily: "'DM Mono', monospace",
          fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
          cursor: 'pointer', borderRadius: 2,
        }}
      >
        <span>{isListening ? '🎙️' : '🔇'}</span>
        <span>{isListening ? 'Listening...' : 'Activate Voice Control'}</span>
        {isListening && (
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 2, alignItems: 'center' }}>
            {[8, 14, 10, 16, 8].map((h, i) => (
              <span key={i} style={{
                display: 'block', width: 3, height: h, borderRadius: 2,
                background: 'var(--accent-pink)',
                animation: `voiceBar 0.8s ease-in-out infinite ${i * 0.1}s`,
              }} />
            ))}
          </div>
        )}
      </button>

      {transcript && (
        <div style={{
          padding: '10px 16px', background: 'var(--surface2)',
          border: '1px solid var(--border)', color: 'var(--text)',
          fontSize: '0.75rem', fontFamily: "'DM Mono', monospace",
          textAlign: 'center', borderRadius: 2,
        }}>
          "{transcript}"
        </div>
      )}

      {isListening && (
        <p style={{ color: 'var(--muted)', fontSize: '0.65rem', textAlign: 'center', letterSpacing: '0.05em' }}>
          Say: "Play song six" · "Play 3" · "Pause" · "Next" · "Previous"
        </p>
      )}
    </div>
  );
}
