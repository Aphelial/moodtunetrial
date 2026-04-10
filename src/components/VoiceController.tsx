import { useEffect, useRef, useState, useCallback } from 'react';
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

/* ── Sound effect ────────────────────────────────────────── */
function playDoneSound(success: boolean) {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    if (success) {
      osc.frequency.setValueAtTime(523, ctx.currentTime);     // C5
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1); // E5
    } else {
      osc.frequency.setValueAtTime(330, ctx.currentTime);     // E4
      osc.frequency.setValueAtTime(262, ctx.currentTime + 0.1); // C4
    }
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.25);
  } catch { /* ignore browsers that block AudioContext */ }
}

type FlashState = 'none' | 'success' | 'fail';

export function VoiceController({ onCommand, onToast }: VoiceControllerProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [flash, setFlash] = useState<FlashState>('none');
  const recognitionRef = useRef<any>(null);

  const stopRecognition = useCallback((result: FlashState = 'none') => {
    const r = recognitionRef.current;
    if (r) { r._shouldRestart = false; r.stop(); }
    setIsListening(false);

    // visual flash
    setFlash(result);
    setTimeout(() => { setFlash('none'); setTranscript(''); }, 1200);

    // sound effect
    playDoneSound(result === 'success');
  }, []);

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
        let matched = false;

        const songMatch = text.match(
          /(?:play|select|choose|pick|song)\s+(?:song\s+)?(\d+)/
        );
        if (songMatch) {
          const num = songMatch[1];
          onCommand(`play-${num}`);
          onToast(`Playing song ${num}`, 'success');
          matched = true;
        }

        if (!matched) {
          const looseNum = text.match(/(\d+)/);
          if (looseNum && /play|select|choose|pick|song/.test(text)) {
            const num = looseNum[1];
            onCommand(`play-${num}`);
            onToast(`Playing song ${num}`, 'success');
            matched = true;
          }
        }

        if (!matched) {
          if (text.includes('pause') || text.includes('stop')) {
            onCommand('pause'); onToast('Paused', 'info'); matched = true;
          } else if (text.includes('next')) {
            onCommand('next'); onToast('Next song', 'info'); matched = true;
          } else if (text.includes('previous') || text.includes('back')) {
            onCommand('previous'); onToast('Previous song', 'info'); matched = true;
          } else if (text.includes('play')) {
            onCommand('play'); onToast('Playing', 'success'); matched = true;
          }
        }

        if (!matched) {
          onToast(`Didn't catch that: "${rawText}"`, 'error');
        }

        stopRecognition(matched ? 'success' : 'fail');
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
  }, [onCommand, onToast, stopRecognition]);

  const toggle = () => {
    const r = recognitionRef.current;
    if (!r) { onToast('Speech recognition not supported in this browser', 'error'); return; }
    if (isListening) {
      stopRecognition();
    } else {
      r._shouldRestart = true; r.start(); setIsListening(true);
      onToast('Voice control activated', 'success');
    }
  };

  const flashBg =
    flash === 'success' ? 'rgba(80,200,120,0.25)' :
    flash === 'fail' ? 'rgba(255,80,80,0.25)' :
    isListening ? 'rgba(255,107,138,0.15)' : 'rgba(255,107,138,0.08)';

  const flashBorder =
    flash === 'success' ? 'rgba(80,200,120,0.6)' :
    flash === 'fail' ? 'rgba(255,80,80,0.6)' :
    isListening ? 'rgba(255,107,138,0.5)' : 'rgba(255,107,138,0.25)';

  const flashIcon =
    flash === 'success' ? '✅' :
    flash === 'fail' ? '❌' :
    isListening ? '🎙️' : '🔇';

  const flashLabel =
    flash === 'success' ? 'Done!' :
    flash === 'fail' ? 'Not recognized' :
    isListening ? 'Listening...' : 'Activate Voice Control';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <button
        onClick={toggle}
        style={{
          display: 'flex', alignItems: 'center', gap: 10,
          width: '100%', padding: '14px 20px',
          background: flashBg,
          border: `1px solid ${flashBorder}`,
          color: flash === 'success' ? '#50c878' : flash === 'fail' ? '#ff5050' : 'var(--accent-pink)',
          fontFamily: "'DM Mono', monospace",
          fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
          cursor: 'pointer', borderRadius: 2,
          transition: 'all 0.3s ease',
        }}
      >
        <span>{flashIcon}</span>
        <span>{flashLabel}</span>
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

