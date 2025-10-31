import { Module } from '@nestjs/common';
import { SubscriptionService } from './subscription.service';
import { SubscriptionController } from './subscription.controller';
import { PrismaService } from 'src/prisma.service';
import { UserService } from 'src/user/user.service';

@Module({
  controllers: [SubscriptionController],
  providers: [SubscriptionService, PrismaService, UserService],
})
export class SubscriptionModule {}
