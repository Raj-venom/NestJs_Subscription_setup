import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { NoteService } from './note.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { API_VERSION_1 } from 'src/utils/constant';
import { AuthGuard } from 'src/auth/auth.guard';
import { User } from '@prisma/client';
import { FeatureGuard } from 'src/feature/feature.guard';
import { RequireFeature } from 'src/feature/require-feature.decorator';

@Controller(`${API_VERSION_1}/notes`)
export class NoteController {
  constructor(private readonly noteService: NoteService) { }

  @UseGuards(AuthGuard, FeatureGuard)
  @RequireFeature("create")
  @Post()
  create(@Body() createNoteDto: CreateNoteDto, @Request() req: { user: User }) {
    return this.noteService.create(createNoteDto, req.user.id);
  }

  @UseGuards(AuthGuard)
  @Get()
  findAll(
    @Request() req: { user: User },
  ) {
    return this.noteService.findAll(req.user.id);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: { user: User }) {
    return this.noteService.findOne(+id, req.user.id);
  }

  @UseGuards(AuthGuard, FeatureGuard)
  @RequireFeature("update")
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNoteDto: UpdateNoteDto, @Request() req: { user: User }) {
    return this.noteService.update(+id, updateNoteDto, req.user.id);
  }

  @UseGuards(AuthGuard, FeatureGuard)
  @RequireFeature("delete")
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: { user: User }) {
    return this.noteService.remove(+id, req.user.id);
  }
}
