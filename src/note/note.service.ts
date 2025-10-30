import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class NoteService {

  constructor(private readonly prisma: PrismaService) { }

  async create(createNoteDto: CreateNoteDto, userId: number) {

    const note = await this.prisma.note.create({
      data: {
        title: createNoteDto.title,
        content: createNoteDto.content,
        userId,
      },
    })

    return note;

  }

  async findAll(userId: number) {
    return await this.prisma.note.findMany({
      where: {
        userId,
      },
    });
  }

  async findOne(id: number, userId: number) {
    const note = await this.prisma.note.findUnique({
      where: {
        id,
      },
    });

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    if (note.userId !== userId) {
      throw new ForbiddenException('Not allowed!');
    }

    return note;
  }

  async update(id: number, updateNoteDto: UpdateNoteDto, userId: number) {
    // console.log(updateNoteDto);

    const note = await this.prisma.note.findUnique({
      where: {
        id,
      },
    });

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    if (note.userId !== userId) {
      throw new ForbiddenException('Not allowed!');
    }

    const updatedNote = await this.prisma.note.update({
      where: {
        id,
      },
      data: {
        ...updateNoteDto,
      },
    });

    return updatedNote;
  }

  async remove(id: number, userId: number) {
    const note = await this.prisma.note.findUnique({
      where: {
        id,
      },
    });

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    if (note.userId !== userId) {
      throw new ForbiddenException('Not allowed!');
    }

    await this.prisma.note.delete({
      where: {
        id,
      },
    });

    return { message: 'Note deleted successfully' };
  }
}
