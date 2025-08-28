import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { ChatModule } from './chat/chat.module';
import { DbController } from './db.controller';

@Module({
  imports: [ChatModule],
  controllers: [DbController],
  providers: [PrismaService],
})
export class AppModule {}
