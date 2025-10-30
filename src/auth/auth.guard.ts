import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthGuard implements CanActivate {

    constructor(private readonly jwtService: JwtService,
        private readonly userService: UserService
    ) { }

    async canActivate(
        context: ExecutionContext,
    ): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        return await this.validateRequest(request);
    }


    private async validateRequest(req: Request): Promise<boolean> {
        try {

            const token = this.extractToken(req);
            if (!token) {
                throw new UnauthorizedException();
            }

            const decodedToken = await this.jwtService.verifyAsync<{ sub: number }>(token);

            if (!decodedToken) {
                throw new UnauthorizedException();
            }

            const user = await this.userService.getUserById(decodedToken.sub);

            if (!user) {
                throw new UnauthorizedException("Invalid user");
            }

            req['user'] = user;

            return true;
        } catch (error) {
            throw new UnauthorizedException("Invalid or expired token");
        }
    }

    private extractToken(req: Request): string | null {
        const headerToken = req.headers['authorization']?.split(' ')[1];
        if (headerToken) return headerToken;

        const cookieToken = (req as any)?.cookies?.accessToken;
        return cookieToken ?? null;
    }



}
