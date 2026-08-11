const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const songs = await prisma.song.findMany({ select: { id: true, title: true, artist: true, genre: true }});
  console.log(JSON.stringify(songs, null, 2));
}
main().finally(() => prisma.$disconnect());
