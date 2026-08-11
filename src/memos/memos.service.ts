import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class MemosService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, songId: string, audioUrl: string, duration: number, name?: string) {
    // Check if user has access to song
    const song = await this.prisma.song.findUnique({
      where: { id: songId },
      include: { group: { include: { members: true } } },
    });
    
    if (!song) throw new NotFoundException('Song not found');
    
    const isOwner = song.ownerId === userId;
    const isGroupMember = song.group?.members.some(m => m.id === userId);
    
    if (!isOwner && !isGroupMember) {
      throw new ForbiddenException('You do not have access to add memos to this song');
    }

    return (this.prisma.audioMemo as any).create({
      data: {
        name,
        audioUrl,
        duration,
        userId,
        songId,
      },
      include: {
        user: { select: { id: true, name: true, avatarUrl: true } }
      }
    });
  }

  async findAllBySong(songId: string, userId: string) {
    const song = await this.prisma.song.findUnique({
      where: { id: songId },
      include: { group: { include: { members: true } } },
    });
    
    if (!song) throw new NotFoundException('Song not found');
    
    const isOwner = song.ownerId === userId;
    const isGroupMember = song.group?.members.some(m => m.id === userId);
    
    if (!isOwner && !isGroupMember) {
      throw new ForbiddenException('You do not have access to view memos');
    }

    return this.prisma.audioMemo.findMany({
      where: { songId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, avatarUrl: true } }
      }
    });
  }

  async remove(id: string, userId: string) {
    const memo = await this.prisma.audioMemo.findUnique({ where: { id } });
    if (!memo) throw new NotFoundException('Memo not found');
    if (memo.userId !== userId) throw new ForbiddenException('Only the author can delete this memo');

    return this.prisma.audioMemo.delete({ where: { id } });
  }
}
