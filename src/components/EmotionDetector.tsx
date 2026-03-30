import { useEffect, useRef, useState, useCallback } from 'react';
import { Mood } from '../data';

interface EmotionDetectorProps {
  onEmotionDetected: (mood: Mood) => void;
}

type Status = 'idle' | 'loading' | 'active' | 'error';

declare const faceapi: any;

export function EmotionDetector({ onEmotionDetected }: EmotionDetectorProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [currentEmotion, setCurrentEmotion] = useState<Mood>('happy');
  const [faceApiReady, setFaceApiReady] = useState(false);
  const loopActiveRef = useRef(false);

  // Load face-api.js from CDN
  useEffect(() => {
    if ((window as any).faceapi) { setFaceApiReady(true); return; }
    if (document.getElementById('face-api-script')) return;
    const script = document.createElement('script');
    script.id = 'face-api-script';
    script.src = 'https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js';
    script.onload = () => setFaceApiReady(true);
    script.onerror = () => setStatus('error');
    document.head.appendChild(script);
  }, []);

  const runLoop = useCallback(() => {
    loopActiveRef.current = true;

    const detect = async () => {
      if (!loopActiveRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (video && canvas && video.readyState >= 2 && video.videoWidth > 0) {
        try {
          const detections = await faceapi
            .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.4 }))
            .withFaceExpressions();

          if (loopActiveRef.current && detections?.length > 0) {
            const expr = detections[0].expressions as Record<string, number>;
            const top = Object.entries(expr).reduce((a, b) => a[1] > b[1] ? a : b)[0];
            const happyEmotions = ['happy', 'surprised'];
            const mapped: Mood = happyEmotions.includes(top) ? 'happy' : 'sad';
            setCurrentEmotion(mapped);
            onEmotionDetected(mapped);

            // Draw bounding box
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              faceapi.matchDimensions(canvas, { width: video.videoWidth, height: video.videoHeight });
              const resized = faceapi.resizeResults(detections, { width: video.videoWidth, height: video.videoHeight });
              faceapi.draw.drawDetections(canvas, resized);
            }
          }
        } catch (_e) { /* ignore frame errors */ }
      }

      if (loopActiveRef.current) setTimeout(detect, 800);
    };

    detect();
  }, [onEmotionDetected]);

  const startDetection = useCallback(async () => {
    if (!faceApiReady) return;
    setStatus('loading');
    try {
      const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);

      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
      const video = videoRef.current;
      if (!video) return;

      video.srcObject = stream;

      // Set active immediately so the video element becomes visible
      setStatus('active');

      // Wait for video to be ready, then start loop
      const startWhenReady = () => {
        if (video.readyState >= 2 && video.videoWidth > 0) {
          runLoop();
        } else {
          // Poll every 100ms until ready
          setTimeout(startWhenReady, 100);
        }
      };

      video.onloadedmetadata = () => {
        if (canvasRef.current) {
          canvasRef.current.width = video.videoWidth;
          canvasRef.current.height = video.videoHeight;
        }
        video.play()
          .then(() => startWhenReady())
          .catch(() => startWhenReady()); // autoplay may not need explicit play()
      };

    } catch (e) {
      console.error(e);
      setStatus('error');
    }
  }, [faceApiReady, runLoop]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      loopActiveRef.current = false;
      const video = videoRef.current;
      if (video?.srcObject) {
        (video.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const emotionColors: Record<Mood, { color: string; bg: string; border: string }> = {
    happy: { color: '#FFD60A', bg: 'rgba(255,214,10,0.15)',  border: 'rgba(255,214,10,0.3)'  },
    sad:   { color: '#6495ED', bg: 'rgba(100,149,237,0.15)', border: 'rgba(100,149,237,0.3)' },
  };
  const cfg = emotionColors[currentEmotion];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{
        position: 'relative', borderRadius: 4, overflow: 'hidden',
        aspectRatio: '4/3', background: '#000',
        border: '1px solid var(--border)',
      }}>
        {/* Idle */}
        {status === 'idle' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, background: 'var(--surface2)' }}>
            <span style={{ fontSize: '3rem' }}>📷</span>
            <p style={{ color: 'var(--muted)', fontSize: '0.7rem', letterSpacing: '0.05em' }}>
              {faceApiReady ? 'Camera ready — click below' : 'Loading face-api.js...'}
            </p>
          </div>
        )}

        {/* Loading */}
        {status === 'loading' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, background: 'var(--surface2)' }}>
            <div style={{ width: 32, height: 32, border: '2px solid var(--accent-purple)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin-loader 0.8s linear infinite' }} />
            <p style={{ color: 'var(--muted)', fontSize: '0.7rem' }}>Loading models...</p>
          </div>
        )}

        {/* Error */}
        {status === 'error' && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'var(--surface2)' }}>
            <span style={{ fontSize: '2rem' }}>⚠️</span>
            <p style={{ color: 'var(--accent-pink)', fontSize: '0.7rem' }}>Camera access denied or unavailable</p>
          </div>
        )}

        {/* Video — always rendered in DOM, visibility controlled by opacity */}
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            opacity: status === 'active' ? 1 : 0,
            position: 'absolute', inset: 0,
          }}
          onLoadedMetadata={() => {
            if (videoRef.current && canvasRef.current) {
              canvasRef.current.width = videoRef.current.videoWidth;
              canvasRef.current.height = videoRef.current.videoHeight;
            }
          }}
        />
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            opacity: status === 'active' ? 1 : 0,
          }}
        />

        {/* Scan line + emotion badge */}
        {status === 'active' && (
          <>
            <div style={{
              position: 'absolute', left: 0, right: 0, height: 2, opacity: 0.7,
              background: 'linear-gradient(90deg, transparent, var(--accent-purple), transparent)',
              animation: 'scanline 3s ease-in-out infinite',
              zIndex: 2,
            }} />
            <div style={{
              position: 'absolute', top: 12, right: 12, zIndex: 2,
              display: 'flex', alignItems: 'center', gap: 6,
              background: cfg.bg, border: `1px solid ${cfg.border}`,
              padding: '4px 12px', fontSize: '0.65rem', letterSpacing: '0.1em',
              color: cfg.color, fontFamily: "'DM Mono', monospace", borderRadius: 2,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color, animation: 'pulse 2s ease infinite' }} />
              <span style={{ textTransform: 'capitalize' }}>{currentEmotion}</span>
            </div>
          </>
        )}
      </div>

      <button
        onClick={startDetection}
        disabled={status === 'loading' || status === 'active'}
        style={{
          width: '100%', padding: '14px 20px',
          background: status === 'active' ? 'rgba(124,111,255,0.15)' : 'rgba(124,111,255,0.08)',
          border: `1px solid ${status === 'active' ? 'rgba(124,111,255,0.5)' : 'rgba(124,111,255,0.25)'}`,
          color: 'var(--accent-purple)', fontFamily: "'DM Mono', monospace",
          fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase',
          cursor: status === 'loading' || status === 'active' ? 'not-allowed' : 'pointer',
          opacity: status === 'loading' ? 0.6 : 1,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          borderRadius: 2,
        }}
      >
        <span>📷</span>
        {status === 'idle' && 'Start Camera'}
        {status === 'loading' && 'Loading...'}
        {status === 'active' && '✓ Detection Active'}
        {status === 'error' && 'Retry Camera'}
      </button>
    </div>
  );
}
