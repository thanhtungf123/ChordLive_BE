import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.user.create({ data });
  }

  async findOneByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findOneById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async getProfile(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        bio: true,
        avatarUrl: true,
        createdAt: true,
        _count: {
          select: { songs: { where: { visibility: 'PUBLIC', status: 'APPROVED' } } }
        }
      }
    });

    if (!user) throw new NotFoundException('User not found');

    const publicSongs = await this.prisma.song.findMany({
      where: { ownerId: id, visibility: 'PUBLIC', status: 'APPROVED' },
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { favorites: true, comments: true } } }
    });

    return { ...user, publicSongs };
  }

  async updateProfile(id: string, data: { name?: string; bio?: string; avatarUrl?: string }) {
    return this.prisma.user.update({
      where: { id },
      data,
      select: { id: true, name: true, email: true, bio: true, avatarUrl: true }
    });
  }
}
