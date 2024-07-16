
import { Transform } from "class-transformer"
import { IsOptional, IsNumber } from "class-validator"
    
export class PaginationDTO {

    @IsOptional()
    @IsNumber()
    @Transform(({value}) => parseInt(value))
    limit?: number = 10

    @IsOptional()
    @IsNumber()
    @Transform(({value}) => parseInt(value))
    page?: number = 1
}


   

    
