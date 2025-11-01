import { Module } from '@nestjs/common';
import { NoteService } from './note.service';
import { NoteController } from './note.controller';
import { UserModule } from 'src/user/user.module';
import { PrismaService } from 'src/prisma.service';
import { SubscriptionService } from 'src/subscription/subscription.service';

@Module({
  imports: [UserModule],
  controllers: [NoteController],
  providers: [NoteService, PrismaService, SubscriptionService],
})
export class NoteModule {}
