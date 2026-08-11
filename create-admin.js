const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const email = 'admin123';
  const password = await bcrypt.hash('admin123', 10);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log('Admin user already exists. Updating password and role...');
    await prisma.user.update({
      where: { email },
      data: { password, role: 'ADMIN' }
    });
  } else {
    console.log('Creating admin user...');
    await prisma.user.create({
      data: {
        email,
        password,
        name: 'Admin',
        role: 'ADMIN'
      }
    });
  }
  console.log('Admin account ready: admin123 / admin123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
