import { RespUser, RespUserAuth } from "../dto/response.dto";
import { UsersEntity } from "../entity/user.entity";

export async function mapDbToResp(payload:UsersEntity): Promise<RespUser> {
    return {
        username: payload.username, 
        email: payload.email, 
        fullname: payload.first_name+' '+payload.last_name,
        is_verified: payload.is_verified,
        is_premium: payload.is_premium,
        bio: payload.bio,
        profile_picture: payload.profile_picture != '' || null ? '' : payload.profile_picture,
        age: payload.age, 
        gender: payload.gender,
        city: payload.city,
        province: payload.province
    }
}

export async function mapDbToRespList(payload:UsersEntity[]): Promise<RespUser[]>{
    
    const mapData = payload.map( dt => {
        return {
            username: dt.username, 
            email: dt.email, 
            fullname: dt.first_name+' '+dt.last_name,
            is_verified: dt.is_verified,
            is_premium: dt.is_premium,
            bio: dt.bio,
            profile_picture: dt.profile_picture != '' || null ? '' : dt.profile_picture,
            age: dt.age, 
            gender: dt.gender,
            city: dt.city,
            province: dt.province
        }
    })

    return mapData

}

export async function mapDbToRespAuth(payload: UsersEntity): Promise<RespUserAuth>{
    return {
        username: payload.username, 
        email: payload.email, 
        password: payload.password, 
        is_premium: payload.is_premium, 
        is_verified: payload.is_verified
    }
}