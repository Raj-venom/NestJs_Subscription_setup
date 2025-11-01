import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PlanService } from './plan.service';
import { CreatePlanDto } from './dto/create-plan.dto';
import { UpdatePlanDto } from './dto/update-plan.dto';
import { API_VERSION_1 } from 'src/utils/constant';

@Controller(`${API_VERSION_1}/plans`)
export class PlanController {

  // Normaly this controller will be protected and only accessible by admin users.
  // TODO: Implement role-based access control

  constructor(private readonly planService: PlanService) { }

  @Post()
  create(@Body() createPlanDto: CreatePlanDto) {
    return this.planService.create(createPlanDto);
  }

  @Get()
  findAll() {
    return this.planService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.planService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePlanDto: UpdatePlanDto) {
    return this.planService.update(+id, updatePlanDto);
  }

  @Patch(':id/features')
  addFeature(@Param('id') id: string, @Body('featureId') featureId: number) {
    return this.planService.addFeatureToPlan(+id, featureId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.planService.remove(+id);
  }
}
