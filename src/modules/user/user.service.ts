import { Injectable } from '@nestjs/common';

import { ReqAuthDTO, ReqGetListProfileDTO} from './dto/request.dto';
import { RespUser, RespUserAuth } from './dto/response.dto';
import { SignupDTO } from '../auth/dto/request.dto';

import { UsersRepository } from './user.repository';

import { mapDbToResp, mapDbToRespAuth, mapDbToRespList } from './mappings/user.mapping'
import { UsersEntity } from './entity/user.entity';

@Injectable()
export class UserService {
    constructor(
        private readonly repository: UsersRepository
    ){}


    async getProfile(username: string): Promise<RespUser>{
        
        const findData = await this.repository.getProfile(username)

        return findData ? await mapDbToResp(findData) : null

    }

    async getListProfile(props: ReqGetListProfileDTO): Promise<{ data: RespUser[], count: number}>{

        const findData = await this.repository.getProfileList(props)

        const mapData = findData.data.length > 0 ? await mapDbToRespList(findData.data) : []

        return { data: mapData, count: findData.count }

    }

    async getUserAuth(props: ReqAuthDTO):Promise<RespUserAuth>{

        const user = await this.repository.getUserAuth(props)

        return user ? await mapDbToRespAuth(user) : null

    }

    async createUser(payload: SignupDTO): Promise<UsersEntity>{
        return await this.repository.createUser(payload)
    }

}