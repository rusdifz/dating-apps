import { 
    Controller, 
    Post, 
    Body 
} from '@nestjs/common';
import {
    ApiHeader,
    ApiOkResponse,
    ApiOperation,
    ApiResponse,
    ApiTags
} from '@nestjs/swagger';
import { AuthService } from './auth.service';

import { 
    LoginDTO, 
    SignupDTO 
} from './dto/request.dto';


@ApiTags('Auth Login and Signup')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly service: AuthService
    ){}

    @ApiOperation({
        summary: 'create comment in article detail'
    })
    
    // @ApiOkResponse(swgGetListOK)
    // @ApiHeader(AuthorizationHeader(true))
    @Post('signup')
    async Signup(@Body() payload: SignupDTO){
        return await this.service.signup(payload)
    }

    @Post('login')
    async Login(@Body() payload: LoginDTO){
        return await this.service.login(payload)
    }

}
