import { Controller, Get, Post, Param, UseGuards, Req } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('favorites')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get()
  findAll(@Req() req) {
    return this.favoritesService.findUserFavorites(req.user.id);
  }

  @Post(':songId/toggle')
  toggle(@Param('songId') songId: string, @Req() req) {
    return this.favoritesService.toggleFavorite(songId, req.user.id);
  }

  @Get(':songId/check')
  check(@Param('songId') songId: string, @Req() req) {
    return this.favoritesService.isFavorited(songId, req.user.id);
  }
}
