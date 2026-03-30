import { useEffect, useRef, useState } from 'react';
import { ToastType } from './Toast';

interface VoiceControllerProps {
  onCommand: (command: string) => void;
  onToast: (message: string, type: ToastType) => void;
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
      const text: string = e.results[idx][0].transcript.toLowerCase();
      setTranscript(text);

      if (e.results[idx].isFinal) {
        // Song number
        const songMatch = text.match(/(?:play|select|choose|pick)\s+(?:song\s+)?(\d+)/);
        if (songMatch) {
          onCommand(`play-${songMatch[1]}`);
          onToast(`Playing song ${songMatch[1]}`, 'success');
          setTranscript('');
          return;
        }
        // Other commands
        if (text.includes('pause') || text.includes('stop')) {
          onCommand('pause'); onToast('Paused', 'info'); setTranscript('');
        } else if (text.includes('play')) {
          onCommand('play'); onToast('Playing', 'success'); setTranscript('');
        } else if (text.includes('next')) {
          onCommand('next'); onToast('Next song', 'info'); setTranscript('');
        } else if (text.includes('previous') || text.includes('back')) {
          onCommand('previous'); onToast('Previous song', 'info'); setTranscript('');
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
          Say: "Play song 1" · "Pause" · "Next" · "Previous"
        </p>
      )}
    </div>
  );
}
