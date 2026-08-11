import { Controller, Get, Post, Body, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';

@Controller('comments')
@UseGuards(JwtAuthGuard)
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post(':songId')
  create(@Param('songId') songId: string, @Body('content') content: string, @Req() req) {
    return this.commentsService.create(songId, req.user.id, content);
  }

  @Public()
  @Get(':songId')
  findAll(@Param('songId') songId: string, @Req() req) {
    return this.commentsService.findBySong(songId, req.user?.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req) {
    return this.commentsService.remove(id, req.user.id, req.user.role);
  }
}
