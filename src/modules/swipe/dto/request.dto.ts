import { Transform } from "class-transformer"
import { IsOptional, IsNumber, IsBoolean, IsNotEmpty, IsString, IsEmail, IsStrongPassword, IsUUID } from "class-validator"
import { PaginationDTO } from "src/common/dto/request.dto"

export class ReqGetListDTO extends PaginationDTO {

    @IsOptional()
    @IsString()
    from_user: string

    @IsOptional()
    @IsString()
    to_user?: string

    @IsOptional()
    @IsString()
    created_at?: string

}

export class ReqCreateSwipeDTO {

    @IsNotEmpty()
    @IsString()
    from_user: string
    
    @IsNotEmpty()
    @IsString()
    to_user: string

}