import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { 
    FindManyOptions, 
    FindOneOptions, 
    Not,
    In, 
    Repository,
    DataSource 
} from 'typeorm';

import { UsersEntity } from '../entity/user.entity';

import { SignupDTO } from '../../auth/dto/request.dto';
import { ReqGetListProfileDTO } from '../dto/request.dto';

@Injectable()
export class UserRepository{
    constructor(
        private readonly dataSource: DataSource,
        @InjectRepository(UsersEntity) private readonly users: Repository<UsersEntity>
    ){}

    async getProfile(username: string){

        let queryGetOne:FindOneOptions<UsersEntity> = {
            select: {
                ID: true,
                username: true, 
                email: true, 
                first_name: true, 
                last_name: true,
                is_premium: true, 
                is_verified: true,
                bio: true, 
                profile_picture: true, 
                age: true, 
                gender: true,
                city: true, 
                province: true
            },
            where: {
                username: username
            }
        }

        return await this.users.findOne(queryGetOne)

    }

    async getProfileList(props: ReqGetListProfileDTO): Promise<{ data: UsersEntity[], count: number}>{

        const queryListProfile: FindManyOptions<UsersEntity> = {
            select: {
                username: true, 
                first_name: true, 
                last_name: true, 
                bio: true, 
                age: true, 
                gender: true,
                profile_picture: true, 
                city: true, 
                province: true
            },
            where: {
                username: Not(In(props.user_exclude))
            },
            take: props.limit, 
            skip: (props.page-1)*props.limit
        }

        const listProfile =  await this.users.findAndCount(queryListProfile)

        return { data: listProfile[0], count: listProfile[1]}

    }

    async getProfileList2(props: any): Promise<{ data: UsersEntity[], count: number}>{

        const queryListProfile: FindManyOptions<UsersEntity> = {
            select: {
                username: true, 
                first_name: true, 
                last_name: true, 
                bio: true, 
                age: true, 
                gender: true,
                profile_picture: true, 
                city: true, 
                province: true
            },
            where: {
                username: Not(In(props.user_exclude))
            },
            take: props.limit, 
            skip: (props.page-1)*props.limit
        }

        const listProfile =  await this.users.findAndCount(queryListProfile)

        return { data: listProfile[0], count: listProfile[1]}

    }

    async getUserAuth(props: any): Promise<UsersEntity>{
       
        let query: FindOneOptions<UsersEntity> = {
            select: {
                username: true, 
                email: true, 
                password: true, 
                is_premium: true, 
                is_verified: true
            }
        }

        if(props.username){
            Object.assign(query, { where: { username: props.username.toString() } })
        }

        if(props.email){
            Object.assign(query, {
                where: {
                    email: props.email.toString()    
                }
            })
        }

        return await this.users.findOne(query)

    }

    async createUser(payload: SignupDTO): Promise<UsersEntity>{

        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();

        try {
            
            // start transaction using query runner
            await queryRunner.startTransaction();

            const saveData = await queryRunner.manager.save(UsersEntity, payload)
           
            // commit transaction
            await queryRunner.commitTransaction();

            return saveData

        } catch (error) {
             // rollback transaction when error
             await queryRunner.rollbackTransaction();
             console.log(error);
             throw new InternalServerErrorException('Transaction failed');
        } finally {
            // release query runner connection
            await queryRunner.release();
        }

    }

    async createUserFromDummy(payload: UsersEntity): Promise<UsersEntity>{

        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();

        try {
            
            // start transaction using query runner
            await queryRunner.startTransaction();

            const saveData = await queryRunner.manager.save(UsersEntity, payload)
           
            // commit transaction
            await queryRunner.commitTransaction();

            return saveData

        } catch (error) {
             // rollback transaction when error
             await queryRunner.rollbackTransaction();
             console.log(error);
             throw new InternalServerErrorException('Transaction failed');
        } finally {
            // release query runner connection
            await queryRunner.release();
        }

    }

}
