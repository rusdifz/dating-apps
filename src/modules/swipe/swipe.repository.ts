import { 
    Injectable, 
    InternalServerErrorException 
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { 
    FindManyOptions, 
    Repository,
    DataSource 
} from 'typeorm';

import { SwipeEntity } from './entity/swipe.entity';
import { ReqCreateSwipeDTO, ReqGetListDTO } from './dto/request.dto';

@Injectable()
export class SwipeRepository{
    constructor(
        private readonly dataSource: DataSource,
        @InjectRepository(SwipeEntity) private readonly swipeEntity: Repository<SwipeEntity>
    ){}

    async createSwipe(payload: ReqCreateSwipeDTO): Promise<SwipeEntity>{

         const queryRunner = this.dataSource.createQueryRunner();
         await queryRunner.connect();
 
         try {
             
             // start transaction using query runner
             await queryRunner.startTransaction();
 
             const saveData = await queryRunner.manager.save(SwipeEntity, payload)
            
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

    async getList(props: ReqGetListDTO): Promise<{ data: SwipeEntity[], count: number}>{

        let queryList: FindManyOptions<SwipeEntity> = {
            select: {
                ID: true, 
                from_user: true, 
                to_user: true, 
                swipe_type: true
            },
            take: props.limit, 
            skip: (props.page-1)*props.limit
        }

        if(props.from_user){
            Object.assign(queryList, {
                where: { from_user: props.from_user }
            })
        }

        if(props.to_user){
            Object.assign(queryList, {
                where: { to_user: props.to_user }
            })
        }

        if(props.created_at){
            Object.assign(queryList, {
                where: { created_at: props.created_at }
            })
        }

        const findData = await this.swipeEntity.findAndCount(queryList)

        return { data: findData[0], count: findData[1] }
        
    }

    async getSwipeDone(user_id: string): Promise<SwipeEntity[]>{
       
        const queryNotIn: FindManyOptions<SwipeEntity> = {
            select: {
                to_user: true
            },
            where: {
                from_user: user_id
            }
        } 

        const dataSwipe = await this.swipeEntity.find(queryNotIn)

        return dataSwipe


    }

}
