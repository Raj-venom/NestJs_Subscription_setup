import { BadGatewayException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreatePlanDto } from './dto/create-plan.dto';
import { UpdatePlanDto } from './dto/update-plan.dto';
import { PrismaService } from 'src/prisma.service';
import { ExceptionsHandler } from '@nestjs/core/exceptions/exceptions-handler';

@Injectable()
export class PlanService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createPlanDto: CreatePlanDto) {
    try {

      // check if a plan with the same key and name already exists
      const existingPlan = await this.prisma.plan.findUnique({
        where: {
          key: createPlanDto.key,
          name: createPlanDto.name
        }
      });

      if (existingPlan) {
        throw new BadGatewayException('Plan with the same key and name already exists');
      }

      const plan = await this.prisma.plan.create({
        data: {
          key: createPlanDto.key,
          name: createPlanDto.name,
          price: createPlanDto.price,
          currency: createPlanDto.currency,
          maxNotes: createPlanDto.maxNotes,

          features: {
            create: createPlanDto.features.map((featureId) => ({
              feature: { connect: { id: featureId } }
            }))
          }

        },
        include: {
          features: {
            include: { feature: true }
          }
        }
      });

      return plan;

    } catch (error) {

      if (error instanceof BadGatewayException) {
        throw error;
      }

      throw new InternalServerErrorException('Failed to create plan');

    }
  }

  async findAll() {
    try {
      const plans = await this.prisma.plan.findMany({
        include: {
          features: {
            include: { feature: true }
          }
        }
      });

      if (!plans || plans.length === 0) {
        throw new NotFoundException('No plans found');
      }

      return plans;

    } catch (error) {

      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to fetch plans');

    }
  }

  findOne(id: number) {
    return `This action returns a #${id} plan`;
  }

  update(id: number, updatePlanDto: UpdatePlanDto) {
    return `This action updates a #${id} plan`;
  }

  remove(id: number) {
    return `This action removes a #${id} plan`;
  }

  async addFeatureToPlan(planId: number, featureId: number) {
    try {
      const planFeature = await this.prisma.planFeature.create({
        data: {
          planId,
          featureId,
        },
      });

      return planFeature;

    } catch (error) {
      throw new InternalServerErrorException('Failed to add feature to plan');
    }

  }
}
