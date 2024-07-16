import { RespPackageList } from "../dto/response.dto"
import { PackageEntity } from "../entity/package.entity"

export async function mapDbToResp(data: PackageEntity[]): Promise<RespPackageList[]> {
    const mapData = data.map( (dt:PackageEntity) => {
        return {
            id: dt.ID,
            package_name: dt.package_name,
            description: dt.description,
            price: dt.price
        }
    })

    return mapData
}