const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const songMappings = [
  { title: "Hotel California", genre: "Rock", tags: ["USUK"] },
  { title: "50 năm về sau", genre: "Ballad", tags: ["Nhạc Việt"] },
  { title: "Tìm em", genre: "Pop", tags: ["Nhạc Việt"] },
  { title: "Người Ấy", genre: "Pop", tags: ["Nhạc Việt"] },
  { title: "Nơi Này Có Anh", genre: "Pop", tags: ["Nhạc Việt"] },
  { title: "Ngủ Một Mình", genre: "R&B", tags: ["Nhạc Việt"] },
  { title: "Nếu Lúc Đó", genre: "R&B", tags: ["Nhạc Việt"] },
  { title: "Từng Quen", genre: "Pop", tags: ["Nhạc Việt"] },
  { title: "Love Story", genre: "Country", tags: ["USUK"] },
  { title: "Perfect", genre: "Ballad", tags: ["USUK"] },
  { title: "Attention", genre: "Pop", tags: ["USUK"] },
  { title: "Drivers License", genre: "Pop", tags: ["USUK"] },
  { title: "Bước Qua Nhau", genre: "Indie", tags: ["Nhạc Việt"] },
  { title: "Bùa Yêu", genre: "Pop", tags: ["Nhạc Việt"] },
  { title: "Just The Way You Are", genre: "Pop", tags: ["USUK"] },
  { title: "bad guy", genre: "Pop", tags: ["USUK"] },
  { title: "Trên Tình Bạn Dưới Tình Yêu", genre: "Pop", tags: ["Nhạc Việt"] },
  { title: "Thằng Điên", genre: "Rap", tags: ["Nhạc Việt"] },
  { title: "Peaches", genre: "R&B", tags: ["USUK"] },
  { title: "Blinding Lights", genre: "Synth-pop", tags: ["USUK"] },
  { title: "Mang Tiền Về Cho Mẹ", genre: "Rap", tags: ["Nhạc Việt"] },
  { title: "See Tình", genre: "Pop", tags: ["Nhạc Việt"] },
  { title: "Levitating", genre: "Pop", tags: ["USUK"] },
  { title: "As It Was", genre: "Synth-pop", tags: ["USUK"] },
];

async function main() {
  console.log('Starting backfill...');
  for (const mapping of songMappings) {
    const result = await prisma.song.updateMany({
      where: { title: mapping.title },
      data: {
        genre: mapping.genre,
        tags: mapping.tags,
      },
    });
    console.log(`Updated ${result.count} songs for title: ${mapping.title}`);
  }
  console.log('Backfill completed.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
