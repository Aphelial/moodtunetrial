export function AboutPage() {
  const members = [
    {
      name: 'Magbanua',
      role: 'Frontend & Emotion Detection',
      emoji: '🎭',
      desc: 'Led the UI design and implemented the facial emotion detection system using face-api.js and real-time computer vision.',
    },
    {
      name: 'Magayones',
      role: 'Backend & Music Integration',
      emoji: '🎵',
      desc: 'Built the Spotify API integration, voice control system, and handled the playlist recommendation logic.',
    },
    {
      name: 'Bisnor',
      role: 'Research & Documentation',
      emoji: '📖',
      desc: 'Conducted research on emotion recognition technologies and prepared project documentation and presentation materials.',
    },
  ];

  const tech = [
    { name: 'React + TypeScript', icon: '⚛️', desc: 'Frontend framework' },
    { name: 'Vite', icon: '⚡', desc: 'Build tool' },
    { name: 'face-api.js', icon: '🤖', desc: 'Emotion detection' },
    { name: 'Web Speech API', icon: '🎙️', desc: 'Voice recognition' },
  ];

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* Hero */}
      <section style={{ padding: 'clamp(80px,15vw,140px) clamp(20px,8vw,100px) clamp(60px,10vw,100px)', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', padding: '6px 18px', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 28, animation: 'fadeUp 0.8s ease both' }}>
          <span style={{ fontSize: '0.5rem' }}>◆</span> Technological Institute of the Philippines
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, fontSize: 'clamp(2.5rem, 7vw, 5rem)', lineHeight: 1.0, letterSpacing: '-0.03em', marginBottom: 24, animation: 'fadeUp 0.8s ease 0.1s both' }}>
          About <em style={{ color: 'var(--accent-gold)' }}>MoodTune</em>
        </h1>
        <p style={{ fontSize: 'clamp(0.85rem, 2.5vw, 1rem)', lineHeight: 1.9, color: 'var(--muted)', maxWidth: 600, margin: '0 auto', animation: 'fadeUp 0.8s ease 0.2s both' }}>
          A capstone project exploring the intersection of emotion AI, voice recognition, and music recommendation systems — built to make music more personal than ever.
        </p>
      </section>

      {/* Project Info */}
      <section style={{ padding: 'clamp(60px,10vw,100px) clamp(20px,8vw,100px)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 2 }}>
          {[
            { label: 'Project Title', value: 'MoodTune: A Voice-Activated Music Player with Emotion-Based Recommendations' },
            { label: 'Course', value: 'IT Capstone Project — Technological Institute of the Philippines' },
            { label: 'Year', value: '2025 — 2026 Academic Year' },
          ].map(item => (
            <div key={item.label} style={{ background: 'var(--surface)', padding: 'clamp(24px,4vw,36px)', borderTop: '2px solid var(--accent-gold)' }}>
              <div style={{ fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12 }}>{item.label}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(0.9rem, 2vw, 1.05rem)', color: 'var(--text)', lineHeight: 1.5 }}>{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: 'clamp(60px,10vw,100px) clamp(20px,8vw,100px)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 16 }}>The Team</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
              Meet the <em style={{ color: 'var(--accent-gold)' }}>developers</em>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 2 }}>
            {members.map((m, i) => (
              <div key={m.name} style={{ background: 'var(--surface)', padding: 'clamp(28px,5vw,44px)', position: 'relative', animation: `fadeUp 0.8s ease ${i * 0.1}s both` }}>
                <div style={{ width: 64, height: 64, background: 'var(--surface2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: 20, border: '1px solid var(--border)' }}>
                  {m.emoji}
                </div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>{m.name}</div>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 16 }}>{m.role}</div>
                <p style={{ fontSize: '0.8rem', lineHeight: 1.8, color: 'var(--muted)' }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ padding: 'clamp(60px,10vw,100px) clamp(20px,8vw,100px)', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 16 }}>Built With</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
              Technology <em style={{ color: 'var(--accent-gold)' }}>stack</em>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
            {tech.map(t => (
              <div key={t.name} style={{ background: 'var(--surface2)', padding: '24px 16px', textAlign: 'center', border: '1px solid var(--border)', borderRadius: 4 }}>
                <div style={{ fontSize: '2rem', marginBottom: 12 }}>{t.icon}</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text)', marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>{t.name}</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section style={{ padding: 'clamp(60px,10vw,100px) clamp(20px,8vw,100px)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: 20 }}>Our Mission</div>
          <blockquote style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.3rem, 3vw, 1.9rem)', fontWeight: 700, lineHeight: 1.5, letterSpacing: '-0.01em', color: 'var(--text)', marginBottom: 32 }}>
            "To make music discovery more <em style={{ color: 'var(--accent-gold)' }}>human</em> — by letting technology understand how you feel, not just what you type."
          </blockquote>
          <p style={{ fontSize: '0.85rem', lineHeight: 1.9, color: 'var(--muted)' }}>
            MoodTune was built as part of our capstone research at TIP, combining computer vision, natural language processing, and music recommendation systems into one seamless emotional experience.
          </p>
        </div>
      </section>
    </div>
  );
}
