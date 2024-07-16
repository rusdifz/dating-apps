
import { IsNotEmpty, IsString, IsEmpty } from "class-validator"

import { PaginationDTO } from "../../../common/dto/request.dto"

export class ReqBuyPackageDTO {

    @IsNotEmpty()
    @IsString()
    package_id: string

    @IsNotEmpty()
    @IsEmpty()   
    username: string

}

export class SaveDBBuyPackageDTO extends ReqBuyPackageDTO {
    @IsNotEmpty()
    expiry_date: string
}

export class ReqGetListPackageDTO extends PaginationDTO {}