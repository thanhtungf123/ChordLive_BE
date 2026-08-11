import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SetlistsService {
  constructor(private prisma: PrismaService) {}

  async create(name: string, description: string, userId: string, groupId?: string) {
    if (groupId) {
      const group = await this.prisma.group.findUnique({ where: { id: groupId } });
      if (!group?.memberIds.includes(userId)) {
        throw new ForbiddenException('Not a member of this group');
      }
    }

    return this.prisma.setlist.create({
      data: {
        name,
        description,
        owner: { connect: { id: userId } },
        ...(groupId && { group: { connect: { id: groupId } } }),
      },
    });
  }

  async findAll(userId: string, groupId?: string) {
    if (groupId) {
      return this.prisma.setlist.findMany({
        where: { groupId },
        include: { _count: { select: { songs: true } } },
        orderBy: { createdAt: 'desc' },
      });
    }
    return this.prisma.setlist.findMany({
      where: { ownerId: userId, groupId: null },
      include: { _count: { select: { songs: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const setlist = await this.prisma.setlist.findUnique({
      where: { id },
      include: {
        songs: {
          orderBy: { order: 'asc' },
          include: {
            song: {
              include: { owner: { select: { name: true, email: true } } },
            },
          },
        },
      },
    });
    if (!setlist) throw new NotFoundException('Setlist not found');
    return setlist;
  }

  async addSong(setlistId: string, songId: string, userId: string) {
    const setlist = await this.prisma.setlist.findUnique({
      where: { id: setlistId },
      include: { songs: true },
    });
    if (!setlist) throw new NotFoundException('Setlist not found');
    if (setlist.ownerId !== userId) throw new ForbiddenException('Not your setlist');

    const alreadyExists = setlist.songs.some((s) => s.songId === songId);
    if (alreadyExists) {
      throw new ConflictException('Song is already in this setlist');
    }

    const newOrder = setlist.songs.length;
    return this.prisma.setlistSong.create({
      data: {
        order: newOrder,
        setlist: { connect: { id: setlistId } },
        song: { connect: { id: songId } },
      },
    });
  }

  async removeSong(setlistId: string, setlistSongId: string, userId: string) {
    const setlist = await this.prisma.setlist.findUnique({ where: { id: setlistId } });
    if (!setlist || setlist.ownerId !== userId) throw new ForbiddenException('Not allowed');

    return this.prisma.setlistSong.delete({
      where: { id: setlistSongId },
    });
  }

  async remove(id: string, userId: string) {
    const setlist = await this.prisma.setlist.findUnique({ where: { id } });
    if (!setlist || setlist.ownerId !== userId) throw new ForbiddenException('Not allowed');
    return this.prisma.setlist.delete({ where: { id } });
  }
}
