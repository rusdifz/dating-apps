import { Injectable } from '@nestjs/common';

import { ReqBuyPackageDTO, ReqGetListPackageDTO } from './dto/request.dto';

import { PackagesPremiumRepository } from './packages-premium.repository';
import { RespBuyPackage, RespPackageList } from './dto/response.dto';
import { mapDbToResp } from './mappings/packages-premium.mapping';
import { SubscriptionType } from 'src/common/enums/package.enum';
import { dayjs } from 'src/common/helpers/date.helper';

@Injectable()
export class PackagesPremiumService {
    constructor(
        private readonly repository: PackagesPremiumRepository
    ){}

    async buyPackage(body: ReqBuyPackageDTO): Promise<RespBuyPackage>{

        const getDetail = await this.repository.getPackage(body.package_id)

        const expiryDate = getDetail.subscription_type == SubscriptionType.MONTH ? dayjs().add(1, 'month').format('YYYY-MM-DD') :  dayjs().add(1, 'year').format('YYYY-MM-DD')

        const payload = {
            package_id: body.package_id, 
            username: body.username, 
            expiry_date: expiryDate
        }

        const saveData = await this.repository.saveBuyPackage(payload)
        
        return saveData

    }

    async listPackages(props: ReqGetListPackageDTO): Promise<{data: RespPackageList[], count: number}>{

        const searchData = await this.repository.getListPackages(props)

        const mapData = searchData.data.length > 0 ? await mapDbToResp(searchData.data) : []

        return { data: mapData, count: searchData.count}

    }   

}
