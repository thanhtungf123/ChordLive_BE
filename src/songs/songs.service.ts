import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';

@Injectable()
export class SongsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, createSongDto: CreateSongDto) {
    // Determine initial status based on visibility
    let status = 'APPROVED';
    if (createSongDto.visibility === 'PUBLIC') {
      status = 'PENDING';
    }

    if (createSongDto.groupId) {
      const group = await this.prisma.group.findUnique({
        where: { id: createSongDto.groupId },
        include: { members: true },
      });
      if (!group || !group.members.some((m) => m.id === userId)) {
        throw new ForbiddenException('Invalid group or not a member');
      }

      // Check for duplicate song in the group
      const existingSong = await this.prisma.song.findFirst({
        where: {
          groupId: createSongDto.groupId,
          title: createSongDto.title,
          artist: createSongDto.artist || null,
        },
      });

      if (existingSong) {
        throw new ConflictException('This song already exists in the group');
      }

      createSongDto.visibility = 'GROUP'; // override to group if groupId is present
    }

    return this.prisma.song.create({
      data: {
        ...createSongDto,
        ownerId: userId,
        status: status as any,
      },
    });
  }

  async findAll(userId: string, search?: string, filter?: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { groups: true },
    });
    const groupIds = user?.groups.map((g) => g.id) || [];

    const where: any = {};
    if (filter === 'community') {
      where.visibility = 'PUBLIC';
      where.status = 'APPROVED';
    } else {
      where.OR = [
        { ownerId: userId }, 
        { groupId: { in: groupIds } }
      ];
    }

    if (search) {
      where.AND = [
        {
          OR: [
            { title: { contains: search, mode: 'insensitive' } },
            { artist: { contains: search, mode: 'insensitive' } },
          ],
        },
      ];
    }
    return this.prisma.song.findMany({ 
      where, 
      orderBy: { createdAt: 'desc' },
      include: { 
        group: true,
        owner: { select: { name: true, email: true } },
        _count: { select: { favorites: true, comments: true } }
      }
    });
  }

  async findOne(id: string, userId: string) {
    const song = await this.prisma.song.findUnique({ 
      where: { id },
      include: { group: { include: { members: true } } }
    });
    
    if (!song) {
      throw new NotFoundException('Song not found');
    }
    
    const isOwner = song.ownerId === userId;
    const isGroupMember = song.group?.members.some((m) => m.id === userId);
    const isPublic = song.visibility === 'PUBLIC' && song.status === 'APPROVED';

    if (!isOwner && !isGroupMember && !isPublic) {
      throw new ForbiddenException('You do not have access to this song');
    }
    
    return song;
  }

  async update(id: string, userId: string, updateSongDto: UpdateSongDto) {
    const song = await this.findOne(id, userId); // Ensure exists and has access
    
    const dataToUpdate: any = { ...updateSongDto };
    
    // If a public song is edited, revert its status to PENDING for admin review
    if (song.visibility === 'PUBLIC') {
      dataToUpdate.status = 'PENDING';
    }

    return this.prisma.song.update({
      where: { id },
      data: dataToUpdate,
    });
  }

  async remove(id: string, userId: string) {
    const song = await this.findOne(id, userId); // Ensure exists and has access
    
    const isOwner = song.ownerId === userId;
    const isGroupSong = !!song.groupId; // findOne already verified group membership

    if (!isOwner && !isGroupSong) {
      throw new ForbiddenException('Only the owner or group members can delete this song');
    }

    return this.prisma.song.delete({ where: { id } });
  }
  async getPublicFeed() {
    const songs = await this.prisma.song.findMany({
      where: { visibility: 'PUBLIC', status: 'APPROVED' },
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: { owner: { select: { name: true, avatarUrl: true } } },
    });

    const hotSongs = await this.prisma.song.findMany({
      where: { visibility: 'PUBLIC', status: 'APPROVED' },
      orderBy: { views: 'desc' },
      take: 10,
      include: { owner: { select: { name: true, avatarUrl: true } } },
    });

    const newSongs = songs.slice(0, 10);

    const feedByGenre: Record<string, any[]> = {};
    const feedByTag: Record<string, any[]> = {};
    const unclassified: any[] = [];

    songs.forEach(song => {
      if (song.genre) {
        if (!feedByGenre[song.genre]) feedByGenre[song.genre] = [];
        feedByGenre[song.genre].push(song);
      } else {
        unclassified.push(song);
      }

      if (song.tags && song.tags.length > 0) {
        song.tags.forEach(tag => {
          if (!feedByTag[tag]) feedByTag[tag] = [];
          feedByTag[tag].push(song);
        });
      }
    });

    return { newSongs, hotSongs, feedByGenre, feedByTag, unclassified };
  }

  async incrementView(id: string) {
    try {
      await this.prisma.song.update({
        where: { id },
        data: { views: { increment: 1 } },
      });
      return { success: true };
    } catch (e) {
      // Ignore if song doesn't exist
      return { success: false };
    }
  }
  async searchPublicSongs(q: string) {
    if (!q) return [];
    return this.prisma.song.findMany({
      where: {
        visibility: 'PUBLIC',
        status: 'APPROVED',
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { artist: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: {
        id: true,
        title: true,
        artist: true,
        chords: true,
        views: true,
      },
      take: 10,
    });
  }

  async getPublicSong(id: string) {
    const song = await this.prisma.song.findFirst({
      where: {
        id,
        visibility: 'PUBLIC',
        status: 'APPROVED',
      },
      include: {
        owner: { select: { name: true, email: true } },
      },
    });

    if (!song) {
      throw new NotFoundException('Public song not found');
    }

    return song;
  }
}
