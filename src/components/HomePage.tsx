import { Mood } from '../data';

interface HomePageProps {
  onGetStarted: () => void;
}

export function HomePage({ onGetStarted }: HomePageProps) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Hero */}
      <section style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 'clamp(80px,15vw,140px) clamp(20px,8vw,120px) 60px', position: 'relative' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', padding: '6px 18px', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 32, animation: 'fadeUp 0.8s ease both' }}>
          <span style={{ fontSize: '0.5rem' }}>◆</span> Voice-Activated · Emotion-Aware · AI-Powered
        </div>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: 'clamp(2.8rem, 8vw, 6rem)', lineHeight: 1.0, letterSpacing: '-0.03em', marginBottom: 28, animation: 'fadeUp 0.8s ease 0.1s both', maxWidth: 900 }}>
          Music that <em style={{ color: 'var(--accent-gold)', fontStyle: 'italic' }}>feels</em> what<br />
          you <span style={{ WebkitTextStroke: '2px var(--text)', color: 'transparent' }}>feel.</span>
        </h1>

        <p style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', lineHeight: 1.9, color: 'var(--muted)', maxWidth: 560, marginBottom: 48, animation: 'fadeUp 0.8s ease 0.2s both' }}>
          MoodTune reads your face and listens to your voice, then curates the perfect playlist for your emotional state — in real time.
        </p>

        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', animation: 'fadeUp 0.8s ease 0.3s both' }}>
          <button onClick={onGetStarted} style={{ background: 'var(--accent-gold)', color: 'var(--bg)', border: 'none', padding: '16px 40px', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'DM Mono', monospace", fontWeight: 700, borderRadius: 2, transition: 'all 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            ▶ Start Listening
          </button>
          <button onClick={onGetStarted} style={{ background: 'transparent', color: 'var(--text)', border: '1px solid var(--border)', padding: '16px 40px', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'DM Mono', monospace", borderRadius: 2, transition: 'all 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent-gold)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            Learn More
          </button>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: 'clamp(60px,10vw,100px) clamp(20px,8vw,80px)', borderTop: '1px solid var(--border)' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 16 }}>How It Works</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Three ways to <em style={{ color: 'var(--accent-gold)' }}>feel</em> the music
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 2, maxWidth: 1100, margin: '0 auto' }}>
          {[
            { num: '01', icon: '📷', title: 'Facial Detection', desc: 'Our AI reads your microexpressions in real time using face-api.js, detecting happy or melancholic states with high accuracy.' },
            { num: '02', icon: '🎙️', title: 'Voice Control', desc: 'Speak naturally — say "Play song 1", "Next", or "Pause". No buttons needed. Your voice is the remote.' },
            { num: '03', icon: '🎵', title: 'Smart Playlists', desc: 'MoodTune maps your emotion to a curated playlist and updates it automatically as your mood shifts.' },
          ].map(f => (
            <div key={f.num} style={{ background: 'var(--surface)', padding: 'clamp(28px,5vw,48px)', position: 'relative', overflow: 'hidden', borderTop: '2px solid var(--border)' }}
              onMouseEnter={e => (e.currentTarget.style.borderTopColor = 'var(--accent-gold)')}
              onMouseLeave={e => (e.currentTarget.style.borderTopColor = 'var(--border)')}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '4rem', fontWeight: 900, color: 'rgba(200,169,110,0.08)', lineHeight: 1, marginBottom: 20, userSelect: 'none' }}>{f.num}</div>
              <div style={{ fontSize: '2rem', marginBottom: 16 }}>{f.icon}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>{f.title}</div>
              <p style={{ fontSize: '0.8rem', lineHeight: 1.8, color: 'var(--muted)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Emotion showcase */}
      <section style={{ padding: 'clamp(60px,10vw,100px) clamp(20px,8vw,80px)', background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40, alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 16 }}>Emotion Engine</div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 20 }}>
                Every mood has its <em style={{ color: 'var(--accent-gold)' }}>soundtrack.</em>
              </h2>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.9, color: 'var(--muted)', marginBottom: 32 }}>
                MoodTune detects your emotional state and instantly switches to a playlist crafted for that exact feeling — uplifting tracks when you're happy, soothing ones when you're feeling low.
              </p>
              <button onClick={onGetStarted} style={{ background: 'transparent', color: 'var(--accent-gold)', border: '1px solid rgba(200,169,110,0.4)', padding: '12px 28px', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'DM Mono', monospace", borderRadius: 2 }}>
                Try It Now →
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { emoji: '😊', mood: 'Happy', color: '#FFD60A', desc: 'Upbeat & energetic' },
                { emoji: '😔', mood: 'Melancholic', color: '#6495ED', desc: 'Soft & reflective' },
                { emoji: '😌', mood: 'Calm', color: '#90EE90', desc: 'Ambient & peaceful' },
                { emoji: '🤩', mood: 'Excited', color: '#ff6b8a', desc: 'High energy & fun' },
              ].map(e => (
                <div key={e.mood} style={{ background: 'var(--surface2)', border: `1px solid rgba(200,169,110,0.1)`, padding: '20px 16px', borderRadius: 4, textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>{e.emoji}</div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: e.color, marginBottom: 4, letterSpacing: '0.05em' }}>{e.mood}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>{e.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'clamp(60px,10vw,100px) clamp(20px,8vw,80px)', textAlign: 'center', borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,111,255,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 20 }}>Get Started</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: 20 }}>
          Let music find your <em style={{ color: 'var(--accent-gold)' }}>frequency.</em>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.85rem', maxWidth: 440, margin: '0 auto 40px', lineHeight: 1.8 }}>
          No setup required. Just open the app, let it see your face, and start listening.
        </p>
        <button onClick={onGetStarted} style={{ background: 'var(--accent-gold)', color: 'var(--bg)', border: 'none', padding: '18px 48px', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'DM Mono', monospace", fontWeight: 700, borderRadius: 2 }}>
          ▶ Open MoodTune
        </button>
      </section>
    </div>
  );
}
