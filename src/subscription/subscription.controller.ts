import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { SubscriptionService } from './subscription.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { API_VERSION_1 } from 'src/utils/constant';
import { AuthGuard } from 'src/auth/auth.guard';
import { User } from '@prisma/client';

@Controller(`${API_VERSION_1}/subscription`)
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) { }

  @Post()
  /** 
   * request body : {
   *   "planId": 1,
   *   "endDate": "2023-12-31",
   *   "status": "active"
   * }
   */

  @UseGuards(AuthGuard)
  create(
    @Body() createSubscriptionDto: CreateSubscriptionDto,
    @Request() req: { user: User }
  ) {
    const userId = req.user.id;
    return this.subscriptionService.create(createSubscriptionDto, userId);
  }

  @Get()
  findAll() {
    return this.subscriptionService.findAll();
  }

  @Get('active')
  @UseGuards(AuthGuard)
  findOneActiveSubscription(@Request() req: { user: User }) {
    const userId = req.user.id;
    return this.subscriptionService.findActiveSubscriptionWithPlan(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.subscriptionService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSubscriptionDto: UpdateSubscriptionDto) {
    return this.subscriptionService.update(+id, updateSubscriptionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.subscriptionService.remove(+id);
  }



}
