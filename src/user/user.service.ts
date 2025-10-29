import { Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService) { }

    async getUserByEmail(email: string) {
        return await this.prisma.user.findUnique({
            where: { email },
        });
    }

    async getUserById(id: number) {
        return await this.prisma.user.findUnique({
            where: { id },
        });
    }

    async createUser(registerDto: RegisterDto) {
        return await this.prisma.user.create({ data: registerDto });
    }

    async updateRefreshToken(userId: number, refreshToken: string) {
        await this.prisma.user.update({
            where: { id: userId },
            data: { refreshToken },
        });
    }

    async removeRefreshToken(userId: number) {
        await this.prisma.user.update({
            where: { id: userId },
            data: { refreshToken: null },
        });
    }

}


