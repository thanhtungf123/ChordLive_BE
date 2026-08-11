import { Injectable, ConflictException, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class GroupsService {
  constructor(private prisma: PrismaService) {}

  async create(name: string, userId: string) {
    // Generate a random 6-character alphanumeric code
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    const group = await this.prisma.group.create({
      data: {
        name,
        inviteCode,
        ownerId: userId,
        members: {
          connect: { id: userId },
        },
      },
    });

    return group;
  }

  async remove(groupId: string, userId: string) {
    const group = await this.prisma.group.findUnique({ where: { id: groupId } });
    if (!group) throw new NotFoundException('Group not found');
    if (group.ownerId !== userId) {
      throw new ForbiddenException('Only the group owner can delete this group');
    }

    return this.prisma.group.delete({
      where: { id: groupId },
    });
  }

  async join(inviteCode: string, userId: string) {
    const group = await this.prisma.group.findUnique({
      where: { inviteCode },
      include: { members: true },
    });

    if (!group) {
      throw new NotFoundException('Invalid invite code');
    }

    const isMember = group.members.some((m) => m.id === userId);
    if (isMember) {
      throw new BadRequestException('You are already a member of this group');
    }

    const updatedGroup = await this.prisma.group.update({
      where: { id: group.id },
      data: {
        members: {
          connect: { id: userId },
        },
      },
    });

    return updatedGroup;
  }

  async findUserGroups(userId: string) {
    return this.prisma.group.findMany({
      where: {
        memberIds: { has: userId },
      },
      include: {
        _count: {
          select: { songs: true, members: true },
        },
      },
    });
  }

  async findOne(groupId: string, userId: string) {
    const group = await this.prisma.group.findUnique({
      where: { id: groupId },
      include: {
        members: { select: { id: true, name: true, email: true } },
        songs: {
          orderBy: { createdAt: 'desc' },
          include: { owner: { select: { name: true, email: true } } }
        }
      }
    });

    if (!group) throw new NotFoundException('Group not found');
    if (!group.memberIds.includes(userId)) {
      throw new ForbiddenException('Not a member of this group');
    }

    return group;
  }
}
