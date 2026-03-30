import { useEffect, useRef, useState } from 'react';
import { Mood, PLAYLISTS, EMOTION_CONFIG } from '../data';
import { Vinyl } from './Vinyl';
import { Waveform } from './Waveform';
import { ToastType } from './Toast';

interface MusicPlayerProps { mood: Mood; voiceCommand: string; onToast: (m: string, t: ToastType) => void; }

function formatTime(s: number): string {
  if (!isFinite(s) || isNaN(s)) return '0:00';
  return `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
}

export function MusicPlayer({ mood, voiceCommand, onToast }: MusicPlayerProps) {
  const playlist = PLAYLISTS[mood] || PLAYLISTS.happy;
  const cfg = EMOTION_CONFIG[mood] || EMOTION_CONFIG.happy;
  const [idx, setIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const song = playlist[idx];

  useEffect(() => { setIdx(0); setProgress(0); setIsPlaying(false); }, [mood]);
  useEffect(() => {
    if (!voiceCommand) return;
    if (voiceCommand.startsWith('play-')) { const n=parseInt(voiceCommand.split('-')[1])-1; if(n>=0&&n<playlist.length){setIdx(n);setIsPlaying(true);setProgress(0);} }
    else if (voiceCommand==='pause') setIsPlaying(false);
    else if (voiceCommand==='play') setIsPlaying(true);
    else if (voiceCommand==='next') handleNext();
    else if (voiceCommand==='previous') handlePrev();
  }, [voiceCommand]);
  useEffect(() => { const a=audioRef.current; if(!a) return; if(isPlaying) a.play().catch(()=>setIsPlaying(false)); else a.pause(); }, [isPlaying]);
  useEffect(() => { const a=audioRef.current; if(!a) return; a.src=song.src; a.load(); if(isPlaying) a.play().catch(()=>setIsPlaying(false)); }, [idx]);

  const handleNext = () => { setIdx(p=>(p+1)%playlist.length); setProgress(0); };
  const handlePrev = () => { setIdx(p=>(p-1+playlist.length)%playlist.length); setProgress(0); };
  const seekTo = (e: React.MouseEvent<HTMLDivElement>) => { const a=audioRef.current; if(!a||!duration) return; const pct=(e.clientX-e.currentTarget.getBoundingClientRect().left)/e.currentTarget.getBoundingClientRect().width; a.currentTime=pct*duration; setProgress(pct*duration); };

  return (
    <>
      <style>{`.pl-item{display:flex;align-items:center;gap:14px;padding:14px 18px;background:var(--bg);border:none;cursor:pointer;text-align:left;transition:all 0.2s;font-family:'DM Mono',monospace;width:100%}.pl-item:hover{background:var(--surface2)}.pl-cover{width:44px;height:44px;background:var(--surface2);border-radius:2px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0}@media(max-width:480px){.pl-item{gap:10px;padding:10px 14px}.pl-cover{width:36px;height:36px}}`}</style>
      <audio ref={audioRef} onTimeUpdate={()=>setProgress(audioRef.current?.currentTime||0)} onDurationChange={()=>setDuration(audioRef.current?.duration||0)} onEnded={handleNext} />
      <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
        <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:4, overflow:'hidden', position:'relative' }}>
          <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'linear-gradient(90deg,var(--accent-purple),var(--accent-gold),var(--accent-pink))' }} />
          <div style={{ padding:'clamp(18px,4vw,36px)' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
              <span style={{ fontSize:'0.6rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--muted)' }}>Detected Mood</span>
              <div style={{ display:'flex', alignItems:'center', gap:6, background:cfg.bg, border:`1px solid ${cfg.border}`, padding:'4px 10px', fontSize:'0.65rem', color:cfg.color, borderRadius:2 }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:cfg.color, animation:'pulse 2s ease infinite' }} />{cfg.label}
              </div>
            </div>
            <div style={{ width:'100%', aspectRatio:'1/1', background:'var(--surface2)', borderRadius:2, marginBottom:20, position:'relative', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
              <Vinyl isPlaying={isPlaying} />
              <div style={{ position:'absolute', bottom:12, left:'50%', transform:'translateX(-50%)' }}><Waveform isPlaying={isPlaying} /></div>
            </div>
            <div style={{ marginBottom:16 }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(1rem,3vw,1.2rem)', fontWeight:700, color:'var(--text)', marginBottom:4, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{song.title}</div>
              <div style={{ fontSize:'0.7rem', color:'var(--muted)' }}>{song.artist}</div>
            </div>
            <div onClick={seekTo} style={{ width:'100%', height:4, background:'var(--surface2)', borderRadius:2, marginBottom:6, cursor:'pointer', position:'relative' }}>
              <div style={{ height:'100%', width:`${duration?(progress/duration)*100:0}%`, background:'linear-gradient(90deg,var(--accent-purple),var(--accent-gold))', borderRadius:2, position:'relative' }}>
                <div style={{ position:'absolute', right:-4, top:-4, width:10, height:10, background:'var(--text)', borderRadius:'50%' }} />
              </div>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.6rem', color:'var(--muted)', marginBottom:20 }}>
              <span>{formatTime(progress)}</span><span>{song.duration}</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <button style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'1rem', padding:4 }}>⇄</button>
              <button onClick={handlePrev} style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'1rem', padding:4 }}>⏮</button>
              <button onClick={()=>setIsPlaying(p=>!p)} style={{ width:'clamp(44px,12vw,52px)', height:'clamp(44px,12vw,52px)', borderRadius:'50%', background:'var(--accent-gold)', border:'none', cursor:'pointer', fontSize:'1.2rem', color:'var(--bg)', boxShadow:'0 0 30px rgba(200,169,110,0.3)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                {isPlaying?'⏸':'▶'}
              </button>
              <button onClick={handleNext} style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'1rem', padding:4 }}>⏭</button>
              <button style={{ background:'none', border:'none', color:'var(--muted)', cursor:'pointer', fontSize:'1rem', padding:4 }}>↺</button>
            </div>
          </div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:2, marginTop:4 }}>
          {playlist.map((s,i)=>(
            <button key={s.id} className="pl-item" onClick={()=>{setIdx(i);setIsPlaying(true);setProgress(0);}} style={{ borderLeft:`2px solid ${i===idx?cfg.color:'transparent'}`, background:i===idx?'var(--surface2)':'var(--bg)' }}>
              <div className="pl-cover">{s.emoji}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(0.85rem,2.5vw,0.95rem)', color:'var(--text)', marginBottom:3, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{s.title}</div>
                <div style={{ fontSize:'0.65rem', color:'var(--muted)' }}>{s.artist}</div>
              </div>
              <span style={{ fontSize:'0.6rem', color:'var(--muted)', flexShrink:0 }}>{s.duration}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
