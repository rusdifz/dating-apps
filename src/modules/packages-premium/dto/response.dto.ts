import { PackageType } from "../../../common/enums/package.enum"
import { PurchaseEntity } from "../entity/purchase.entity"

export interface RespPackageList {
    id: string
    package_name: PackageType
    description: string
    price: number
}

export class RespBuyPackage extends PurchaseEntity {}