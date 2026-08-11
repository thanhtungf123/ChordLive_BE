import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SongsModule } from './songs/songs.module';
import { GroupsModule } from './groups/groups.module';
import { AdminModule } from './admin/admin.module';
import { CommentsModule } from './comments/comments.module';
import { FavoritesModule } from './favorites/favorites.module';
import { SetlistsModule } from './setlists/setlists.module';
import { MemosModule } from './memos/memos.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [
    PrismaModule, 
    AuthModule, 
    UsersModule, 
    SongsModule, 
    GroupsModule, 
    CommentsModule, 
    FavoritesModule, 
    SetlistsModule, 
    AdminModule,
    MemosModule,
    AiModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
