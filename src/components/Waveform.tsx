const HEIGHTS = [40,80,60,100,70,90,50,80,40,65,30,55];
export function Waveform({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div style={{ display:'flex', alignItems:'flex-end', gap:3, height:30 }}>
      {HEIGHTS.map((h,i) => (
        <div key={i} style={{ width:3, borderRadius:2, background:'var(--accent-gold)', height:`${h}%`, animation:isPlaying?`wave 1.2s ease-in-out infinite ${i*0.1}s`:'none', opacity:isPlaying?0.7:0.3, transformOrigin:'bottom' }} />
      ))}
    </div>
  );
}
