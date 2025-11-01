import { ForbiddenException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { PrismaService } from 'src/prisma.service';
import { SubscriptionStatus } from '@prisma/client';

@Injectable()
export class SubscriptionService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createSubscriptionDto: CreateSubscriptionDto, userId: number) {

    try {
      const hasActiveSubscription = await this.hasActiveSubscription(userId);

      if (hasActiveSubscription) {
        throw new ForbiddenException('User already has an active subscription');
      }

      const subscription = await this.prisma.subscription.create({
        data: {
          userId: userId,
          planId: createSubscriptionDto.planId,
          startDate: new Date(),
          endDate: new Date(createSubscriptionDto.endDate),
          status: createSubscriptionDto.status,
        },
      });

      if (!subscription) {
        throw new InternalServerErrorException('Failed to create subscription');
      }

      return subscription;

    } catch (error) {
      throw error;

    }
  }

  findAll() {
    return `This action returns all subscription`;
  }

  findOne(id: number) {
    return `This action returns a #${id} subscription`;
  }

  update(id: number, updateSubscriptionDto: UpdateSubscriptionDto) {
    return `This action updates a #${id} subscription`;
  }

  remove(id: number) {
    return `This action removes a #${id} subscription`;
  }

  // find if user has an active subscription 
  async hasActiveSubscription(userId: number): Promise<boolean> {
    const activeSubscriptions = await this.prisma.subscription.findMany({
      where: {
        userId: userId,
        status: 'active',
      },
    });
    
    return activeSubscriptions.length > 0;
  }

  async findActiveSubscriptionWithPlan(userId: number) {
    try {
      const subscription = await this.prisma.subscription.findFirst({
        where: {
          userId,
          status: SubscriptionStatus.active,
          OR: [
            { endDate: null },
            { endDate: { gt: new Date() } },
          ],
        },
        include: {
          plan: {
            include: {
              features: {
                include: {
                  feature: true,
                },
              },
            },
          },
        },
        
        orderBy: {
          createdAt: 'desc',
        },
      });

      console.log("Subscription fetched:", subscription);
      if (!subscription) {
        throw new NotFoundException('No active subscription found for the user');
      }



      return subscription;

    } catch (error: any) {

      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException('Failed to find active subscription');
    }

  }
}