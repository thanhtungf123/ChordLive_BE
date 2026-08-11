import { Controller, Get, Patch, Param, UseGuards, SetMetadata } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

const Roles = (...roles: string[]) => SetMetadata('roles', roles);

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('songs/pending')
  getPendingSongs() {
    return this.adminService.getPendingSongs();
  }

  @Patch('songs/:id/approve')
  approveSong(@Param('id') id: string) {
    return this.adminService.approveSong(id);
  }

  @Patch('songs/:id/reject')
  rejectSong(@Param('id') id: string) {
    return this.adminService.rejectSong(id);
  }

  @Get('stats')
  getStats() {
    return this.adminService.getStats();
  }
}
