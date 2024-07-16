import { 
    IsOptional, 
    IsNotEmpty, 
    IsString, 
    IsEmail, 
    IsStrongPassword 
} from "class-validator"

//DTO for request client
export class SignupDTO {

    @IsNotEmpty()
    @IsString()
    username: string

    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsNotEmpty()
    @IsStrongPassword()
    password: string

}

export class LoginDTO {

    @IsOptional()
    @IsString()
    username?: string

    @IsOptional()
    @IsEmail()
    email?: string

    @IsNotEmpty()
    @IsStrongPassword()
    password: string


}