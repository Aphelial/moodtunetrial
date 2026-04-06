import { useState, useCallback } from 'react';
import { Mood, EMOTION_CONFIG } from './data';
import { EmotionDetector } from './components/EmotionDetector';
import { VoiceController } from './components/VoiceController';
import { MusicPlayer } from './components/MusicPlayer';
import { Toast, ToastType } from './components/Toast';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';

type Page = 'home' | 'app' | 'about';
interface ToastState { message: string; type: ToastType; }

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [mood, setMood] = useState<Mood>('happy');
  const [voiceCommand, setVoiceCommand] = useState('');
  const [toast, setToast] = useState<ToastState | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const showToast = useCallback((message: string, type: ToastType = 'info') => setToast({ message, type }), []);
  const handleVoiceCommand = useCallback((cmd: string) => { setVoiceCommand(cmd); setTimeout(() => setVoiceCommand(''), 100); }, []);

  const navLinks: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'App', page: 'app' },
    { label: 'About Us', page: 'about' },
  ];

  return (
    <>
      <style>{`
        .main-grid { display:grid; grid-template-columns:1fr 1fr; gap:48px; align-items:start; max-width:1400px; margin:0 auto; }
        .right-col { padding-top:100px; }
        .main-pad { padding:96px 60px 80px; }
        .footer-inner { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; padding:32px 60px; }
        .nav-pad { padding:0 60px; height:64px; }
        .nav-link { background:none; border:none; color:var(--muted); font-family:'DM Mono',monospace; font-size:0.7rem; letter-spacing:0.12em; text-transform:uppercase; cursor:pointer; padding:8px 4px; position:relative; transition:color 0.2s; }
        .nav-link:hover { color:var(--text); }
        .nav-link.active { color:var(--accent-gold); }
        .nav-link.active::after { content:''; position:absolute; bottom:-2px; left:0; right:0; height:1px; background:var(--accent-gold); }
        .card { background:var(--surface); border:1px solid var(--border); border-radius:4px; padding:28px; }
        .mood-btns { display:flex; flex-wrap:wrap; gap:8px; }
        .hamburger { display:none; background:none; border:none; cursor:pointer; color:var(--text); font-size:1.4rem; padding:4px; }
        .mobile-menu { display:none; }
        @media (max-width:768px) {
          .main-grid { grid-template-columns:1fr; gap:24px; }
          .right-col { padding-top:0; }
          .main-pad { padding:80px 16px 60px; }
          .footer-inner { padding:24px 16px; flex-direction:column; align-items:flex-start; }
          .nav-pad { padding:0 20px; }
          .nav-links-desktop { display:none !important; }
          .hamburger { display:block; }
          .mobile-menu { display:flex; flex-direction:column; position:fixed; top:64px; left:0; right:0; background:rgba(10,10,15,0.98); border-bottom:1px solid var(--border); padding:16px 20px; gap:4px; z-index:99; backdrop-filter:blur(20px); }
          .card { padding:20px; }
        }
        @media (max-width:480px) { .main-pad { padding:72px 12px 48px; } .card { padding:16px; } }
      `}</style>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div style={{ minHeight:'100vh', background:'var(--bg)', color:'var(--text)', overflowX:'hidden', position:'relative' }}>
        <div style={{ position:'fixed', width:'min(600px,80vw)', height:'min(600px,80vw)', borderRadius:'50%', background:'var(--accent-purple)', filter:'blur(100px)', opacity:0.1, top:-100, left:-100, pointerEvents:'none', animation:'drift 20s ease-in-out infinite', zIndex:0 }} />
        <div style={{ position:'fixed', width:'min(500px,70vw)', height:'min(500px,70vw)', borderRadius:'50%', background:'var(--accent-pink)', filter:'blur(100px)', opacity:0.1, bottom:-80, right:-80, pointerEvents:'none', animation:'drift 20s ease-in-out infinite -8s', zIndex:0 }} />

        {/* Nav */}
        <nav className="nav-pad" style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, display:'flex', alignItems:'center', justifyContent:'space-between', backdropFilter:'blur(20px)', background:'rgba(10,10,15,0.9)', borderBottom:'1px solid var(--border)' }}>
          <button onClick={() => { setPage('home'); setMenuOpen(false); }} style={{ background:'none', border:'none', cursor:'pointer', fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.1rem,3vw,1.4rem)', fontWeight:700, letterSpacing:'-0.02em', color:'var(--text)' }}>
            Mood<span style={{ color:'var(--accent-gold)', fontStyle:'italic' }}>Tune</span>
          </button>
          <div className="nav-links-desktop" style={{ display:'flex', alignItems:'center', gap:32 }}>
            {navLinks.map(l => (
              <button key={l.page} className={`nav-link${page===l.page?' active':''}`} onClick={() => setPage(l.page)}>{l.label}</button>
            ))}
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>{menuOpen ? '✕' : '☰'}</button>
        </nav>

        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map(l => (
              <button key={l.page} onClick={() => { setPage(l.page); setMenuOpen(false); }} style={{ background:'none', border:'none', color:page===l.page?'var(--accent-gold)':'var(--muted)', fontFamily:"'DM Mono',monospace", fontSize:'0.8rem', letterSpacing:'0.12em', textTransform:'uppercase', cursor:'pointer', padding:'12px 4px', textAlign:'left' }}>
                {page===l.page?'▶ ':''}{l.label}
              </button>
            ))}
          </div>
        )}

        <div style={{ position:'relative', zIndex:2 }}>
          {page === 'home' && <HomePage onGetStarted={() => setPage('app')} />}

          {page === 'app' && (
            <main className="main-pad">
              <div className="main-grid">
                <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
                  <div style={{ marginBottom:4, animation:'fadeUp 0.8s ease both' }}>
                    <div style={{ display:'inline-flex', alignItems:'center', gap:8, border:'1px solid var(--border)', padding:'6px 14px', fontSize:'clamp(0.55rem,2vw,0.65rem)', letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--accent-gold)', marginBottom:20 }}>
                      <span style={{ fontSize:'0.5rem' }}>◆</span> Voice-Activated · Emotion-Aware
                    </div>
                    <h1 style={{ fontFamily:"'Playfair Display',serif", fontWeight:900, fontSize:'clamp(2rem,5vw,4rem)', lineHeight:1.05, letterSpacing:'-0.03em', marginBottom:16 }}>
                      Music that <em style={{ color:'var(--accent-gold)' }}>feels</em> what you <span style={{ WebkitTextStroke:'1px var(--text)', color:'transparent' }}>feel.</span>
                    </h1>
                    <p style={{ fontSize:'clamp(0.78rem,2.5vw,0.85rem)', lineHeight:1.8, color:'var(--muted)' }}>
                      MoodTune detects your emotional state and plays the perfect music for how you feel.
                    </p>
                  </div>
                  <div className="card"><SectionLabel>Facial Detection</SectionLabel><EmotionDetector onEmotionDetected={setMood} /></div>
                  <div className="card"><SectionLabel>Voice Control</SectionLabel><VoiceController onCommand={handleVoiceCommand} onToast={showToast} /></div>
                  <div className="card">
                    <SectionLabel>Manual Mood Override</SectionLabel>
                    <div className="mood-btns">
                      {(Object.entries(EMOTION_CONFIG) as [Mood, typeof EMOTION_CONFIG[Mood]][]).map(([key, cfg]) => (
                        <button key={key} onClick={() => setMood(key)} style={{ padding:'clamp(6px,2vw,10px) clamp(12px,3vw,20px)', fontSize:'clamp(0.65rem,2vw,0.75rem)', letterSpacing:'0.1em', textTransform:'uppercase', cursor:'pointer', fontFamily:"'DM Mono',monospace", borderRadius:2, background:mood===key?cfg.bg:'transparent', border:`1px solid ${mood===key?cfg.border:'var(--border)'}`, color:mood===key?cfg.color:'var(--muted)', transition:'all 0.2s', flex:'1 1 auto', minWidth:80 }}>
                          {cfg.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="right-col">
                  <MusicPlayer mood={mood} voiceCommand={voiceCommand} onToast={showToast} />
                </div>
              </div>
            </main>
          )}

          {page === 'about' && <AboutPage />}
        </div>

        <footer style={{ borderTop:'1px solid var(--border)', position:'relative', zIndex:2 }}>
          <div className="footer-inner">
            <button onClick={() => setPage('home')} style={{ background:'none', border:'none', cursor:'pointer', fontFamily:"'Playfair Display',serif", fontSize:'clamp(1rem,3vw,1.2rem)', fontWeight:700, color:'var(--text)' }}>
              Mood<span style={{ color:'var(--accent-gold)', fontStyle:'italic' }}>Tune</span>
            </button>
            <div style={{ display:'flex', gap:24, flexWrap:'wrap' }}>
              {navLinks.map(l => (
                <button key={l.page} onClick={() => setPage(l.page)} style={{ background:'none', border:'none', cursor:'pointer', fontSize:'0.65rem', color:'var(--muted)', fontFamily:"'DM Mono',monospace", letterSpacing:'0.08em', textTransform:'uppercase' }}>{l.label}</button>
              ))}
            </div>
            <div style={{ fontSize:'0.65rem', color:'var(--muted)', letterSpacing:'0.05em' }}>Bisnar · Magayones · Magbanua · TIP 2025–2026</div>
          </div>
        </footer>
      </div>
    </>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize:'clamp(0.6rem,1.8vw,0.65rem)', letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--accent-gold)', marginBottom:16, display:'flex', alignItems:'center', gap:12 }}>
      {children}
      <div style={{ flex:1, height:1, background:'var(--border)', maxWidth:60 }} />
    </div>
  );
}
