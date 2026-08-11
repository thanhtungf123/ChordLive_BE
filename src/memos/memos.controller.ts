import { Controller, Get, Post, Param, Delete, UseGuards, Request, UseInterceptors, UploadedFile, Body } from '@nestjs/common';
import { MemosService } from './memos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';

@UseGuards(JwtAuthGuard)
@Controller('songs/:songId/memos')
export class MemosController {
  constructor(private readonly memosService: MemosService) {}

  @Post()
  @UseInterceptors(FileInterceptor('audio'))
  create(
    @Request() req: any,
    @Param('songId') songId: string,
    @UploadedFile() file: Express.Multer.File,
    @Body('duration') durationStr: string,
    @Body('name') name: string
  ) {
    // Generate URL to access the uploaded file
    const audioUrl = `/uploads/audio/${file.filename}`;
    const duration = parseInt(durationStr || '0', 10);
    return this.memosService.create(req.user.id, songId, audioUrl, duration, name);
  }

  @Get()
  findAll(@Request() req: any, @Param('songId') songId: string) {
    return this.memosService.findAllBySong(songId, req.user.id);
  }

  @Delete(':id')
  remove(@Request() req: any, @Param('id') id: string) {
    return this.memosService.remove(id, req.user.id);
  }
}
