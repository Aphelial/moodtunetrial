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
    { id: 1,  title: 'Dancin',                artist: 'Aaron Smith (KRONO Remix)', duration: '3:25', emoji: '☀️', src: '/songs/Aaron-Smith-Dancin-(KRONO-Remix)-Lyrics-4.mp3' },
    { id: 2,  title: 'Feel It',               artist: 'd4vd',                     duration: '2:48', emoji: '✨', src: '/songs/d4vd-Feel-It-4.mp3' },
    { id: 3,  title: 'Alapaap',               artist: 'Eraserheads',              duration: '4:10', emoji: '🎉', src: '/songs/Eraserheads-Alapaap-4.mp3' },
    { id: 4,  title: 'Ligaya',                artist: 'Eraserheads',              duration: '4:05', emoji: '🎊', src: '/songs/Eraserheads-Ligaya-[Lyric-Video]-4.mp3' },
    { id: 5,  title: 'Come Inside Of My Heart', artist: 'IV OF SPADES',           duration: '4:22', emoji: '🌟', src: '/songs/IV-OF-SPADES-Come-Inside-Of-My-Heart-(Official-Audio)-4.mp3' },
    { id: 6,  title: 'Dilaw',                 artist: 'Maki',                     duration: '3:36', emoji: '☀️', src: "/songs/Maki-'Dilaw'-Official-Lyric-Video.mp3" },
    { id: 7,  title: 'Ikaw Lang',             artist: 'NOBITA',                   duration: '4:15', emoji: '✨', src: '/songs/NOBITA-IKAW-LANG-_-Official-Lyric-Video-4.mp3' },
    { id: 8,  title: 'Sunflower',             artist: 'Post Malone, Swae Lee',    duration: '2:38', emoji: '🎉', src: '/songs/Post-Malone,-Swae-Lee-Sunflower-(Spider-Man_-Into-the-Spider-Verse)-(Official-Video)-4.mp3' },
    { id: 9,  title: 'Pwede Ba',              artist: 'Lola Amour',               duration: '4:02', emoji: '🎊', src: '/songs/Pwede-Ba-(Live-at-The-Cozy-Cove)-Lola-Amour-4.mp3' },
    { id: 10, title: 'A-O-K',                 artist: 'Tai Verdes',               duration: '2:42', emoji: '🌟', src: '/songs/Tai-Verdes-AOK-(Lyric-Video)-4.mp3' },
  ],
  sad: [
    { id: 1,  title: "When the Party's Over", artist: 'Billie Eilish',  duration: '3:11', emoji: '🌙', src: "/songs/Billie-Eilish-when-the-party's-over-(Official-Audio)-4.mp3" },
    { id: 2,  title: 'Umaasa',                artist: 'CALEIN',         duration: '4:34', emoji: '🌊', src: '/songs/CALEIN-Umaasa-(Official-Audio)-4.mp3' },
    { id: 3,  title: 'Party 4 U',             artist: 'Charli XCX',    duration: '4:28', emoji: '🍂', src: '/songs/Charli-XCX-party-4-u-[Official-Audio]-4.mp3' },
    { id: 4,  title: 'Drag Path',             artist: 'TØP',            duration: '5:05', emoji: '🌌', src: '/songs/Drag-Path-Breach-Digital-Remains.mp3' },
    { id: 5,  title: 'Panaginip',             artist: 'iluna',          duration: '4:41', emoji: '✨', src: '/songs/iluna-panaginip-(Official-Lyric-Video)-4.mp3' },
    { id: 6,  title: 'Kalapastangan',         artist: 'Fitterkarma',        duration: '3:59', emoji: '🎵', src: '/songs/Kalapastangan.mp3' },
    { id: 7,  title: 'The Night We Met',      artist: 'Lord Huron',     duration: '3:28', emoji: '🌙', src: '/songs/Lord-Huron-The-Night-We-Met-(Official-Lyric-Video)-4.mp3' },
    { id: 8,  title: 'Multo',                 artist: 'Cup of Joe',     duration: '3:41', emoji: '🌊', src: '/songs/Multo-Cup-of-Joe-(Official-Lyric-Video)-4.mp3' },
    { id: 9,  title: 'Sparks',                artist: 'Coldplay',       duration: '4:41', emoji: '✨', src: '/songs/Sparks-4.mp3' },
    { id: 10, title: 'Changes',               artist: 'XXXTENTACION',   duration: '2:01', emoji: '🌌', src: '/songs/XXXTENTACION-changes-4.mp3' },
  ],
};
