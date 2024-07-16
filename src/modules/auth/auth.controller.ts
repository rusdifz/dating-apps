import { Controller, Post, Body } from '@nestjs/common';

import { AuthService } from './auth.service';
import { LoginDTO, SignupDTO } from './dto/request.dto';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly service: AuthService
    ){}

    @Post('signup')
    async Signup(@Body() payload: SignupDTO){
        return await this.service.signup(payload)
    }

    @Post('login')
    async Login(@Body() payload: LoginDTO){
        return await this.service.login(payload)
    }

}
