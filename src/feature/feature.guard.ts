import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class FeatureGuard implements CanActivate {
    constructor(private reflector: Reflector, private prisma: PrismaService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const featureKey = this.reflector.get<string>('requireFeature', context.getHandler());
        if (!featureKey) return true; // No feature required

        const request = context.switchToHttp().getRequest();
        const userId = request.user?.id;

        if (!userId) throw new ForbiddenException('User not authenticated');

        // Fetch user subscription and plan features
        const subscription = await this.prisma.subscription.findFirst({
            where: { userId },
            include: {
                plan: { include: { features: { include: { feature: true } } } },
            },
        });

        if (!subscription) throw new ForbiddenException('No active subscription found');

        const hasFeature = subscription.plan.features.some(
            (pf) => pf.feature.key === featureKey,
        );

        if (!hasFeature) throw new ForbiddenException(`Feature "${featureKey}" not available for your plan`);

        return true;
    }
}
