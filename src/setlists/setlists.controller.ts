import { Controller, Get, Post, Body, Param, Delete, UseGuards, Req, Query } from '@nestjs/common';
import { SetlistsService } from './setlists.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('setlists')
@UseGuards(JwtAuthGuard)
export class SetlistsController {
  constructor(private readonly setlistsService: SetlistsService) {}

  @Post()
  create(
    @Body() createDto: { name: string; description?: string; groupId?: string },
    @Req() req,
  ) {
    return this.setlistsService.create(createDto.name, createDto.description || '', req.user.id, createDto.groupId);
  }

  @Get()
  findAll(@Req() req, @Query('groupId') groupId?: string) {
    return this.setlistsService.findAll(req.user.id, groupId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.setlistsService.findOne(id);
  }

  @Post(':id/songs')
  addSong(@Param('id') id: string, @Body('songId') songId: string, @Req() req) {
    return this.setlistsService.addSong(id, songId, req.user.id);
  }

  @Delete(':id/songs/:songId')
  removeSong(@Param('id') id: string, @Param('songId') songId: string, @Req() req) {
    return this.setlistsService.removeSong(id, songId, req.user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req) {
    return this.setlistsService.remove(id, req.user.id);
  }
}
