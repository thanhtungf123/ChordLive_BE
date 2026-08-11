import { Module } from '@nestjs/common';
import { SetlistsService } from './setlists.service';
import { SetlistsController } from './setlists.controller';

@Module({
  providers: [SetlistsService],
  controllers: [SetlistsController]
})
export class SetlistsModule {}
