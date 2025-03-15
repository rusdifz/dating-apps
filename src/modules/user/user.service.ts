import { forwardRef, Inject, Injectable } from '@nestjs/common';

import { UserRepository } from './repository/user.sql.repository';
import { UserESRepository } from './repository/user.elasticsearch.repository';
import { SwipeService } from '../swipe/swipe.service';

import { UsersEntity } from './entity/user.entity';

import { ReqAuthDTO, ReqGetListProfileDTO} from './dto/request.dto';
import { RespUser, RespUserAuth } from './dto/response.dto';
import { SignupDTO } from '../auth/dto/request.dto';
import { mapDbToResp, mapDbToRespAuth, mapDbToRespList, mapDummyToDB, mapDummyToResp } from './mappings/user.mapping'
import { PaginationDTO } from '../../common/dto/request.dto';
import { httpGet } from '../../common/helpers/http';

@Injectable()
export class UserService {
    constructor(
        private readonly repository: UserRepository,
        private readonly repositoryElasticsearch: UserESRepository,
        @Inject(forwardRef(()=> SwipeService))
        private readonly swipeService: SwipeService
    ){}


    async getProfile(username: string): Promise<RespUser>{
        
        const findData = await this.repository.getProfile(username)

        return findData ? await mapDbToResp(findData) : null

    }

    async getListProfile(props: ReqGetListProfileDTO): Promise<{ data: RespUser[], count: number}>{

        const findUserExclude = await this.swipeService.getSwipeDone(props.username_me)

        props.user_exclude = findUserExclude.length > 0 ? findUserExclude.map(dt=>{ return dt.to_user }): []
        props.user_exclude.push(props.username_me)
        
        const findData = await this.repository.getProfileList(props)

        const mapData = findData.data.length > 0 ? await mapDbToRespList(findData.data) : []

        return { data: mapData, count: findData.count }

    }

    async getListProfileES(props: ReqGetListProfileDTO): Promise<{ data: RespUser[], count: number}>{

        const findUserExclude = await this.swipeService.getSwipeDone(props.username_me)

        props.user_exclude = findUserExclude.length > 0 ? findUserExclude.map(dt=>{ return dt.to_user }): []
        props.user_exclude.push(props.username_me)

        const findData = await this.repositoryElasticsearch.getListUser(props)
        
        return findData

    }

    async getUserAuth(props: ReqAuthDTO):Promise<RespUserAuth>{

        const user = await this.repository.getUserAuth(props)

        return user ? await mapDbToRespAuth(user) : null

    }

    async createUser(payload: SignupDTO): Promise<UsersEntity>{
        return await this.repository.createUser(payload)
    }


    async insertDummyUser(props: PaginationDTO){

        const dummyUser = await httpGet('https://dummyjson.com', '/users', props)

        let users:any = []

        if(dummyUser && dummyUser.users.length > 0){

            for (const user of dummyUser.users) {
                
                //mapping data from dummy
                const [mapDB, mapES] = await Promise.all([
                    mapDummyToDB(user),
                    mapDummyToResp(user)
                ])

                //insert DB and ES
                const [createToDB, createToES] = await Promise.all([
                    this.repository.createUserFromDummy(mapDB),
                    ''
                ])

                users.push(mapDB)
            }
        }

        return users

    }
}