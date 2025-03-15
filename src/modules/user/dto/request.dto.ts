import { IsOptional, IsString, IsEmail } from "class-validator"
import { PaginationDTO } from "src/common/dto/request.dto"

export class ReqGetOneUser {
    username?: string
    user_id?: string
}

export class ReqGetListProfileDTO  extends PaginationDTO{

    @IsOptional()
    @IsString()
    user_exclude?: string[]

    @IsString()
    username_me: string

}

export class ReqAuthDTO {

    @IsOptional()
    @IsString()
    username?: string

    @IsOptional()
    @IsEmail()
    email?: string

}