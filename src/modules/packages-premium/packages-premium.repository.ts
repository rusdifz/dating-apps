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

import { PackageEntity } from './entity/package.entity';
import { PurchaseEntity } from './entity/purchase.entity';

import { 
    ReqGetListPackageDTO, 
    SaveDBBuyPackageDTO
} from './dto/request.dto';

@Injectable()
export class PackagesPremiumRepository{
    constructor(
        private readonly dataSource: DataSource,
        @InjectRepository(PackageEntity) private readonly packageEntity: Repository<PackageEntity>,
        @InjectRepository(PurchaseEntity) private readonly purchaseEntity: Repository<PurchaseEntity>
    ){}

    async getListPackages(props: ReqGetListPackageDTO): Promise<{data: PackageEntity[], count: number}>{

        const query:FindManyOptions<PackageEntity> = {
            take: props.limit, 
            skip: (props.page-1)*props.limit
        }

        const data = await this.packageEntity.findAndCount(query)

        return { data: data[0], count: data[1]}
    }

    async getPackage(pacakge_id: string): Promise<PackageEntity>{

        const query: FindOneOptions<PackageEntity> = {
            where: {
                ID: pacakge_id
            }
        }

        return await this.packageEntity.findOne(query)

    }

    async saveBuyPackage(payload: SaveDBBuyPackageDTO): Promise<PurchaseEntity> {

        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();

        try {
            
            // start transaction using query runner
            await queryRunner.startTransaction();

            const saveData = await queryRunner.manager.save(PurchaseEntity, payload)
           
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
