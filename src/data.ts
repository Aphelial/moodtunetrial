export type Mood = 'happy' | 'sad';

export interface Song {
  id: number; title: string; artist: string;
  duration: string; emoji: string; src: string;
}

export interface EmotionConfig {
  label: string; color: string; bg: string; border: string;
}

export const EMOTION_CONFIG: Record<Mood, EmotionConfig> = {
  happy: { label: 'Joyful',      color: '#FFD60A', bg: 'rgba(255,214,10,0.15)',  border: 'rgba(255,214,10,0.3)'  },
  sad:   { label: 'Melancholic', color: '#6495ED', bg: 'rgba(100,149,237,0.15)', border: 'rgba(100,149,237,0.3)' },
};

export const PLAYLISTS: Record<Mood, Song[]> = {
  happy: [
    { id: 1, title: 'Happy Day',   artist: 'Sunny Beats',     duration: '3:24', emoji: '☀️', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { id: 2, title: 'Good Vibes',  artist: 'Joy Collective',  duration: '3:47', emoji: '✨', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { id: 3, title: 'Uplifting',   artist: 'Positive Energy', duration: '4:12', emoji: '🎉', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
    { id: 4, title: 'Celebration', artist: 'Party Time',      duration: '3:55', emoji: '🎊', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
    { id: 5, title: 'Sunshine',    artist: 'Bright Days',     duration: '3:38', emoji: '🌟', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
    // ADD YOUR HAPPY SONGS ↓
    // { id: 6, title: 'My Song', artist: 'Artist', duration: '3:00', emoji: '🎵', src: '/songs/my-song.mp3' },
  ],
  sad: [
    { id: 1, title: 'Rainy Days',  artist: 'Melancholy Minds', duration: '4:23', emoji: '🌙', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
    { id: 2, title: 'Reflections', artist: 'Deep Thoughts',    duration: '5:01', emoji: '🌊', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' },
    { id: 3, title: 'Solitude',    artist: 'Quiet Moments',    duration: '4:45', emoji: '🍂', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
    { id: 4, title: 'Memory Lane', artist: 'Nostalgic',        duration: '3:52', emoji: '✨', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' },
    { id: 5, title: 'Blue Moon',   artist: 'Evening Calm',     duration: '4:18', emoji: '🌫️', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3' },
    { id: 6, title: 'Drag Path',   artist: 'TØP',              duration: '5:05', emoji: '🌫️', src: '/songs/Drag-Path-Breach-Digital-Remains.mp3' },
    // ADD YOUR SAD SONGS ↓
    // { id: 6, title: 'My Song', artist: 'Artist', duration: '3:00', emoji: '🎵', src: '/songs/my-song.mp3' },
  ],
};
