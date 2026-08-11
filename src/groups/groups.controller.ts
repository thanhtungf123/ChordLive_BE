import { Controller, Get, Post, Body, Req, UseGuards, Param, Delete } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('groups')
@UseGuards(JwtAuthGuard)
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  create(@Body() createGroupDto: { name: string }, @Req() req) {
    return this.groupsService.create(createGroupDto.name, req.user.id);
  }

  @Post('join')
  join(@Body() joinGroupDto: { inviteCode: string }, @Req() req) {
    return this.groupsService.join(joinGroupDto.inviteCode, req.user.id);
  }

  @Get()
  findAll(@Req() req) {
    return this.groupsService.findUserGroups(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req) {
    return this.groupsService.findOne(id, req.user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req) {
    return this.groupsService.remove(id, req.user.id);
  }
}
