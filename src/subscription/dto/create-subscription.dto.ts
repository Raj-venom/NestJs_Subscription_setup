import { IsEnum, IsNotEmpty } from "class-validator";

export class CreateSubscriptionDto {

    @IsNotEmpty()
    planId: number;

    // @IsNotEmpty()
    // startDate: Date;

    @IsNotEmpty()
    endDate: Date;

    @IsNotEmpty()
    @IsEnum(['pending', 'active', 'expired', 'cancelled', 'failed'])
    status: "pending" | "active" | "expired" | "cancelled" | "failed";
}

