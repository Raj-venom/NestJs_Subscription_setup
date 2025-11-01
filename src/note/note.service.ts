import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { SubscriptionStatus } from '@prisma/client';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { PrismaService } from 'src/prisma.service';
import { SubscriptionService } from 'src/subscription/subscription.service';

@Injectable()
export class NoteService {

  constructor(private readonly prisma: PrismaService,

    private readonly subscriptionService: SubscriptionService,
  ) { }

  async create(createNoteDto: CreateNoteDto, userId: number) {

    await this.ensureUserCanCreateNote(userId);

    const note = await this.prisma.note.create({
      data: {
        title: createNoteDto.title,
        content: createNoteDto.content,
        userId,
      },
    })

    return note;

  }

  private async ensureUserCanCreateNote(userId: number): Promise<void> {
    const activeSubscription = await this.subscriptionService.findActiveSubscriptionWithPlan(userId);

    if (!activeSubscription) {
      throw new ForbiddenException('Active subscription required to create notes');
    }

    const hasFeature = activeSubscription.plan.features.some(({ feature }) => feature?.key === 'create');

    if (!hasFeature) {
      throw new ForbiddenException('Current plan does not include create note feature');
    }
  }

  private async ensureUserHasFeature(userId: number, featureKey: string): Promise<void> {
    const activeSubscription = await this.subscriptionService.findActiveSubscriptionWithPlan(userId);

    if (!activeSubscription) {
      throw new ForbiddenException('Active subscription required for this action');
    }

    const hasFeature = activeSubscription.plan.features.some(({ feature }) => feature?.key === featureKey);

    if (!hasFeature) {
      throw new ForbiddenException(`Current plan does not include ${featureKey} feature`);
    }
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

    await this.ensureUserHasFeature(userId, 'update');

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

    await this.ensureUserHasFeature(userId, 'delete');

    await this.prisma.note.delete({
      where: {
        id,
      },
    });

    return { message: 'Note deleted successfully' };
  }
}
