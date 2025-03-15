import { 
    Controller, 
    Get, 
    Headers,
    Query

} from '@nestjs/common';

import { ReqGetListProfileDTO } from './dto/request.dto';

import { UserService } from './user.service';
import { PaginationDTO } from 'src/common/dto/request.dto';


@Controller('user')
export class UserController {
    constructor(
        private readonly service: UserService
    ){}

    @Get('/list/profile')
    async getListProfile(@Headers() headers: any){

        const query: ReqGetListProfileDTO = {
            username_me: headers.user_data.username
        }

        return await this.service.getListProfile(query)
    }

    @Get('/dummy')
    async insertDummyUser(@Query() query: PaginationDTO){
        return this.service.insertDummyUser(query)
    }

}
