import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getPendingSongs() {
    return this.prisma.song.findMany({
      where: {
        status: 'PENDING',
        visibility: 'PUBLIC'
      },
      include: {
        owner: { select: { name: true, email: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async approveSong(id: string) {
    const song = await this.prisma.song.findUnique({ where: { id } });
    if (!song) throw new NotFoundException('Song not found');
    
    return this.prisma.song.update({
      where: { id },
      data: { status: 'APPROVED' }
    });
  }

  async rejectSong(id: string) {
    const song = await this.prisma.song.findUnique({ where: { id } });
    if (!song) throw new NotFoundException('Song not found');
    
    return this.prisma.song.update({
      where: { id },
      data: { status: 'REJECTED' }
    });
  }

  async getStats() {
    const totalUsers = await this.prisma.user.count();
    const totalSongs = await this.prisma.song.count({ where: { visibility: 'PUBLIC' } });
    const pendingSongs = await this.prisma.song.count({ where: { status: 'PENDING' } });
    const totalGroups = await this.prisma.group.count();
    return { totalUsers, totalSongs, pendingSongs, totalGroups };
  }
}
