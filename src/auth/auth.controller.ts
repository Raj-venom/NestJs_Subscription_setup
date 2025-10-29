import { Body, Controller, HttpCode, HttpStatus, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto, LogoutDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post("register")
    async register(@Body() registerDto: RegisterDto, @Res({ passthrough: true }) res: any) {
        const user = await this.authService.register(registerDto);
        res.cookie('refreshToken', user.refreshToken);
        res.cookie('accessToken', user.accessToken);

        return {
            message: 'Registration successful',
            user: user.user,
        };
    }

    @Post("login")
    @HttpCode(HttpStatus.OK)
    async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: any) {
        const { accessToken, refreshToken } = await this.authService.login(loginDto);

        res.cookie('refreshToken', refreshToken);
        res.cookie('accessToken', accessToken);
        // res.status(200);

        return {
            message: 'Login successful',
            accessToken,
            refreshToken,
        }
    }

    @Post("logout")
    @HttpCode(HttpStatus.OK)
    async logout(@Body('userId') logoutDto: LogoutDto, @Res({ passthrough: true }) res: any) {
        await this.authService.logout(logoutDto.userId);

        res.clearCookie('refreshToken');
        res.clearCookie('accessToken');
        return {
            message: 'Logout successful',
        };
    }

}