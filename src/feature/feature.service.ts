import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateFeatureDto } from './dto/create-feature.dto';
import { UpdateFeatureDto } from './dto/update-feature.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class FeatureService {

  constructor(private readonly prisma: PrismaService) { }

  async create(createFeatureDto: CreateFeatureDto) {
    try {
      const feature = await this.prisma.feature.create({
        data: createFeatureDto,

      });

      return feature;
    } catch (error) {
      throw new InternalServerErrorException('Failed to create feature: ' + error.message);
    }
  }

  async findAll() {
    try {
      const features = await this.prisma.feature.findMany();
      return features;
    } catch (error) {
      throw new InternalServerErrorException('Failed to retrieve features: ' + error.message);
    }
  }

  async findOne(id: number) {
    try {
      const feature = await this.prisma.feature.findUnique({
        where: { id },
      });
      return feature;
    } catch (error) {
      throw new InternalServerErrorException('Failed to retrieve feature: ' + error.message);
    }
  }

  async update(id: number, updateFeatureDto: UpdateFeatureDto) {
    try {
      const feature = await this.prisma.feature.update({
        where: { id },
        data: updateFeatureDto,
      });
      return feature;
    } catch (error) {
      throw new InternalServerErrorException('Failed to update feature: ' + error.message);
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.feature.delete({
        where: { id },
      });
    } catch (error) {
      throw new InternalServerErrorException('Failed to delete feature: ' + error.message);
    }
  }

}
