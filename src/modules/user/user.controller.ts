import { 
    Controller, 
    Get, 
    Param,
    Query 
} from '@nestjs/common';

import { ReqGetListProfileDTO } from './dto/request.dto';

import { UserService } from './user.service';


@Controller('user')
export class UserController {
    constructor(
        private readonly service: UserService
    ){}

    @Get('/list/profile')
    async getListProfile(@Query() query: ReqGetListProfileDTO){
        return await this.service.getListProfile(query)
    }

}
