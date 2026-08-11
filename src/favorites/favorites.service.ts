import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class FavoritesService {
  constructor(private prisma: PrismaService) {}

  async toggleFavorite(songId: string, userId: string) {
    const existing = await this.prisma.favorite.findUnique({
      where: {
        userId_songId: { userId, songId },
      },
    });

    if (existing) {
      await this.prisma.favorite.delete({
        where: { id: existing.id },
      });
      return { favorited: false };
    } else {
      await this.prisma.favorite.create({
        data: {
          user: { connect: { id: userId } },
          song: { connect: { id: songId } },
        },
      });
      return { favorited: true };
    }
  }

  async findUserFavorites(userId: string) {
    return this.prisma.favorite.findMany({
      where: { userId },
      include: {
        song: {
          include: { owner: { select: { name: true, email: true } } },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async isFavorited(songId: string, userId: string) {
    const existing = await this.prisma.favorite.findUnique({
      where: {
        userId_songId: { userId, songId },
      },
    });
    return { favorited: !!existing };
  }
}
