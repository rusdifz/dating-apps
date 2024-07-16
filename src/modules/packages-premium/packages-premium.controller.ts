import { 
    Controller, 
    Post, 
    Body,
    Get, 
    Query
} from '@nestjs/common';

import { PackagesPremiumService } from './packages-premium.service';
import { ReqBuyPackageDTO, ReqGetListPackageDTO } from './dto/request.dto';

@Controller('packages-premium')
export class PackagesPremiumController {
    constructor(
        private readonly service: PackagesPremiumService
    ){}

    @Post('buy')
    async buyPackage(@Body() body: ReqBuyPackageDTO){
        return await this.service.buyPackage(body)
    }

    @Get('list')
    async getListPackage(@Query() query: ReqGetListPackageDTO){
        return await this.service.listPackages(query)
    }

}
