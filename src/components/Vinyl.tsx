export function Vinyl({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ width:140, height:140, borderRadius:'50%', background:'conic-gradient(#1a1a2e 0deg,#16213e 30deg,#0f3460 60deg,#1a1a2e 90deg,#16213e 120deg,#533483 150deg,#1a1a2e 180deg,#16213e 210deg,#0f3460 240deg,#1a1a2e 270deg,#16213e 300deg,#533483 330deg,#1a1a2e 360deg)', animation:isPlaying?'spin 4s linear infinite':'none', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 0 60px rgba(124,111,255,0.3)' }}>
        <div style={{ width:36, height:36, background:'var(--surface)', borderRadius:'50%', border:'3px solid var(--surface2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.5rem', color:'var(--accent-gold)' }}>♪</div>
      </div>
    </div>
  );
}
