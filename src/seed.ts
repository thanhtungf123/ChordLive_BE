import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seeder...');

  // 1. Find or create an owner for the seeded songs
  let user = await prisma.user.findFirst();
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: 'chordlive.admin@example.com',
        password: 'hashed_password_dummy',
        name: 'ChordLive Admin',
        role: 'ADMIN',
      },
    });
    console.log('Created dummy admin user');
  }

  const songsData = [
    // --- V-Pop / Ballad ---
    { title: 'Chắc Ai Đó Sẽ Về', artist: 'Sơn Tùng M-TP', genre: 'Ballad', tags: ['V-Pop', 'Sad', 'Acoustic'], key: 'C', tempo: 72 },
    { title: 'Nắng Ấm Xa Dần', artist: 'Sơn Tùng M-TP', genre: 'Pop', tags: ['V-Pop', 'Upbeat'], key: 'Am', tempo: 120 },
    { title: 'Bước Qua Mùa Cô Đơn', artist: 'Vũ.', genre: 'Indie', tags: ['Acoustic', 'Ballad', 'V-Pop'], key: 'G', tempo: 80 },
    { title: 'Lạ Lùng', artist: 'Vũ.', genre: 'Indie', tags: ['Acoustic', 'V-Pop'], key: 'C', tempo: 75 },
    { title: 'Vùng Ký Ức', artist: 'Chillies', genre: 'Pop Rock', tags: ['Indie', 'Band', 'V-Pop'], key: 'F', tempo: 95 },
    { title: 'Mascara', artist: 'Chillies', genre: 'Indie', tags: ['Sad', 'V-Pop'], key: 'D', tempo: 85 },
    { title: 'Ngày Mai Em Đi', artist: 'Lê Hiếu', genre: 'Ballad', tags: ['Acoustic', 'Classic'], key: 'E', tempo: 70 },
    { title: 'Tháng Năm', artist: 'Soobin Hoàng Sơn', genre: 'R&B', tags: ['V-Pop', 'Groove'], key: 'Bm', tempo: 90 },
    { title: 'Hơn Cả Yêu', artist: 'Đức Phúc', genre: 'Ballad', tags: ['Wedding', 'Love', 'V-Pop'], key: 'Bb', tempo: 76 },
    { title: 'Nơi Này Có Anh', artist: 'Sơn Tùng M-TP', genre: 'Pop', tags: ['Love', 'V-Pop'], key: 'F#', tempo: 100 },
    
    // --- US-UK / Pop ---
    { title: 'Perfect', artist: 'Ed Sheeran', genre: 'Pop', tags: ['Wedding', 'Love', 'Acoustic', 'US-UK'], key: 'Ab', tempo: 95 },
    { title: 'Shape of You', artist: 'Ed Sheeran', genre: 'Pop', tags: ['Upbeat', 'US-UK'], key: 'C#m', tempo: 96 },
    { title: 'Someone Like You', artist: 'Adele', genre: 'Pop', tags: ['Piano', 'Sad', 'US-UK'], key: 'A', tempo: 67 },
    { title: 'Rolling in the Deep', artist: 'Adele', genre: 'Pop', tags: ['Soul', 'US-UK'], key: 'Cm', tempo: 105 },
    { title: 'Love Story', artist: 'Taylor Swift', genre: 'Country', tags: ['Love', 'US-UK'], key: 'D', tempo: 119 },
    { title: 'Blank Space', artist: 'Taylor Swift', genre: 'Pop', tags: ['US-UK'], key: 'F', tempo: 96 },
    { title: 'Yellow', artist: 'Coldplay', genre: 'Alternative', tags: ['Rock', 'Band', 'US-UK'], key: 'B', tempo: 86 },
    { title: 'Viva La Vida', artist: 'Coldplay', genre: 'Pop', tags: ['Band', 'US-UK'], key: 'Ab', tempo: 138 },
    { title: 'Let It Be', artist: 'The Beatles', genre: 'Rock', tags: ['Classic', 'Piano', 'US-UK'], key: 'C', tempo: 70 },
    { title: 'Yesterday', artist: 'The Beatles', genre: 'Pop', tags: ['Acoustic', 'Classic', 'US-UK'], key: 'F', tempo: 96 },
    
    // --- Rock / R&B / Jazz ---
    { title: 'Hotel California', artist: 'Eagles', genre: 'Rock', tags: ['Classic Rock', 'Band', 'US-UK'], key: 'Bm', tempo: 74 },
    { title: 'Sweet Child O\' Mine', artist: 'Guns N\' Roses', genre: 'Rock', tags: ['Classic Rock', 'Band'], key: 'Eb', tempo: 125 },
    { title: 'Bohemian Rhapsody', artist: 'Queen', genre: 'Rock', tags: ['Classic Rock', 'Piano'], key: 'Bb', tempo: 72 },
    { title: 'Just The Way You Are', artist: 'Bruno Mars', genre: 'Pop', tags: ['Love', 'US-UK'], key: 'F', tempo: 109 },
    { title: 'Creep', artist: 'Radiohead', genre: 'Alternative', tags: ['Rock', 'Sad'], key: 'G', tempo: 92 },
    { title: 'Havana', artist: 'Camila Cabello', genre: 'Pop', tags: ['Latin', 'US-UK'], key: 'Gm', tempo: 105 },
    { title: 'Smells Like Teen Spirit', artist: 'Nirvana', genre: 'Grunge', tags: ['Rock', '90s'], key: 'Fm', tempo: 116 },
    { title: 'Thinking Out Loud', artist: 'Ed Sheeran', genre: 'Pop', tags: ['Love', 'Acoustic'], key: 'D', tempo: 79 },
    { title: 'Shallow', artist: 'Lady Gaga, Bradley Cooper', genre: 'Pop', tags: ['Duet', 'Acoustic'], key: 'G', tempo: 96 },
    { title: 'All of Me', artist: 'John Legend', genre: 'R&B', tags: ['Piano', 'Love', 'Wedding'], key: 'Ab', tempo: 120 },
  ];

  let count = 0;
  for (const song of songsData) {
    // Generate some dummy chords just to look real
    const dummyChords = `[${song.key}] Lời bài hát mẫu cho bài ${song.title}...`;
    
    // Check if song already exists
    const existing = await prisma.song.findFirst({
      where: { title: song.title, artist: song.artist }
    });

    if (!existing) {
      await prisma.song.create({
        data: {
          ...song,
          chords: dummyChords,
          visibility: 'PUBLIC',
          status: 'APPROVED',
          ownerId: user.id,
          views: Math.floor(Math.random() * 500) // randomize views for hot songs section
        }
      });
      count++;
    }
  }

  console.log(`Seeder finished! Inserted ${count} new songs.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
