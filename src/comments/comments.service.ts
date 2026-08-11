import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async create(songId: string, userId: string, content: string) {
    // Verify song exists and user has access
    const song = await this.prisma.song.findUnique({ where: { id: songId } });
    if (!song) throw new NotFoundException('Song not found');

    if (song.visibility === 'PRIVATE' && song.ownerId !== userId) {
      throw new ForbiddenException('Cannot access private song');
    }

    if (song.visibility === 'GROUP' && song.groupId) {
      const group = await this.prisma.group.findUnique({ where: { id: song.groupId } });
      if (!group?.memberIds.includes(userId) && song.ownerId !== userId) {
        throw new ForbiddenException('Not a member of this group');
      }
    }

    return this.prisma.comment.create({
      data: {
        content,
        user: { connect: { id: userId } },
        song: { connect: { id: songId } },
      },
      include: {
        user: { select: { id: true, name: true, email: true, avatarUrl: true } },
      },
    });
  }

  async findBySong(songId: string, userId?: string) {
    const song = await this.prisma.song.findUnique({ where: { id: songId } });
    if (!song) throw new NotFoundException('Song not found');

    if (song.visibility === 'PRIVATE' && song.ownerId !== userId) {
      throw new ForbiddenException('Cannot access private song');
    }

    if (song.visibility === 'GROUP' && song.groupId) {
      if (!userId) throw new ForbiddenException('Login required');
      const group = await this.prisma.group.findUnique({ where: { id: song.groupId } });
      if (!group?.memberIds.includes(userId) && song.ownerId !== userId) {
        throw new ForbiddenException('Not a member of this group');
      }
    }

    return this.prisma.comment.findMany({
      where: { songId },
      include: {
        user: { select: { id: true, name: true, email: true, avatarUrl: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async remove(id: string, userId: string, userRole: string) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException('Comment not found');

    if (comment.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Cannot delete this comment');
    }

    return this.prisma.comment.delete({ where: { id } });
  }
}
