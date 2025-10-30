import { Module } from '@nestjs/common';
import { NoteService } from './note.service';
import { NoteController } from './note.controller';
import { UserModule } from 'src/user/user.module';
import { PrismaService } from 'src/prisma.service';

@Module({
  imports: [UserModule],
  controllers: [NoteController],
  providers: [NoteService, PrismaService],
})
export class NoteModule {}
