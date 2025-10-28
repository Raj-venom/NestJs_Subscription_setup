import { IsEmail, IsNotEmpty, IsStrongPassword } from "class-validator";


export class RegisterDto {
    @IsEmail()
    email: string;

    @IsStrongPassword()
    @IsNotEmpty()
    password: string;

    @IsNotEmpty()
    name: string;
}