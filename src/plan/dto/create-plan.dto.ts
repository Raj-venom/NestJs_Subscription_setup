import { IsNotEmpty, IsNumber, IsOptional } from "class-validator";

export class CreatePlanDto {
    @IsNotEmpty()
    key: string;

    @IsNotEmpty()
    name: string;

    @IsNotEmpty()
    @IsNumber()
    price: number;

    @IsNotEmpty()
    @IsOptional()
    currency: string;

    @IsNotEmpty()
    @IsNumber()
    maxNotes: number;

    @IsNotEmpty()
    @IsNumber({}, { each: true })
    features: number[];
}
