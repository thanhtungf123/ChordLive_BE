import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';

@UseGuards(JwtAuthGuard)
@Controller('songs')
export class SongsController {
  constructor(private readonly songsService: SongsService) {}

  @Post()
  create(@Request() req: any, @Body() createSongDto: CreateSongDto) {
    return this.songsService.create(req.user.id, createSongDto);
  }

  @Get('public/feed')
  @Public()
  getPublicFeed() {
    return this.songsService.getPublicFeed();
  }

  @Get('public/search')
  @Public()
  searchPublicSongs(@Query('q') q: string) {
    return this.songsService.searchPublicSongs(q);
  }

  @Get('public/:id')
  @Public()
  getPublicSong(@Param('id') id: string) {
    return this.songsService.getPublicSong(id);
  }

  @Get()
  findAll(@Request() req: any, @Query('search') search?: string, @Query('filter') filter?: string, @Query('q') q?: string) {
    return this.songsService.findAll(req.user.id, search, filter);
  }

  @Post(':id/view')
  @Public()
  incrementView(@Param('id') id: string) {
    return this.songsService.incrementView(id);
  }

  @Get(':id')
  findOne(@Request() req: any, @Param('id') id: string) {
    return this.songsService.findOne(id, req.user.id);
  }

  @Patch(':id')
  update(@Request() req: any, @Param('id') id: string, @Body() updateSongDto: UpdateSongDto) {
    return this.songsService.update(id, req.user.id, updateSongDto);
  }

  @Delete(':id')
  remove(@Request() req: any, @Param('id') id: string) {
    return this.songsService.remove(id, req.user.id);
  }
}
