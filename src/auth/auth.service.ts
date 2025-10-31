import { ConflictException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UserService } from 'src/user/user.service';
import { hashPassword, comparePasswords } from 'src/utils/hashPassword';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {

    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService

    ) { }

    async generateAcessToken({ userId, email }: { userId: number, email: string }) {
        const payload = { sub: userId, email: email };
        return this.jwtService.signAsync(payload, { expiresIn: '1h' });
    }

    async generateRefreshToken({ userId }: { userId: number }) {
        const payload = { sub: userId };
        const token = await this.jwtService.signAsync(payload, { expiresIn: '7d' });
        await this.userService.updateRefreshToken(userId, token);
        return token;
    }

    async register(registerDto: RegisterDto) {

        const existingUser = await this.userService.getUserByEmail(registerDto.email);

        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }

        const hashedPassword = await hashPassword(registerDto.password);

        const newUser = await this.userService.createUser({
            ...registerDto,
            password: hashedPassword
        })

        const accessToken = await this.generateAcessToken({ userId: newUser.id, email: newUser.email });
        const refreshToken = await this.generateRefreshToken({ userId: newUser.id });

        // remove password before returning user object
        delete (newUser as any).password;

        return {
            user: newUser,
            accessToken,
            refreshToken
        };

    }

    async login(loginDto: LoginDto) {
        try {
            const user = await this.userService.getUserByEmail(loginDto.email);

            if (!user) {
                throw new UnauthorizedException('Invalid email or password');
            }

            const isPasswordValid = await comparePasswords(loginDto.password, user.password);

            if (!isPasswordValid) {
                throw new UnauthorizedException('Invalid email or password');
            }

            const accessToken = await this.generateAcessToken({ userId: user.id, email: user.email });
            const refreshToken = await this.generateRefreshToken({ userId: user.id });
            return { accessToken, refreshToken };
        } catch (error) {
            if (error instanceof UnauthorizedException) {
                throw new UnauthorizedException('Invalid email or password');
            }
            throw new InternalServerErrorException('An error occurred during login');
        }

    }

    async logout(userId: number) {

        const user = await this.userService.removeRefreshToken(userId);

        if (user === null || user === undefined) {
            throw new InternalServerErrorException('Failed to logout user');
        }
        return;

    }



}

