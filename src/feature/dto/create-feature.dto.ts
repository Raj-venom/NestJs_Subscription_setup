import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateFeatureDto {
    @IsNotEmpty()
    @IsString()
    key: string;

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;
}


