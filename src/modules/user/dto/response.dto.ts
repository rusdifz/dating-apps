import { Gender } from "src/common/enums/user.enum"

export class RespUser {
    username: string
    email: string
    fullname: string
    is_verified: boolean
    is_premium?: boolean
    bio: string
    profile_picture?: string = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png"
    age?: number 
    gender?: Gender
    city?: string   
    province?: string
}

export class RespUserAuth {
    username: string
    email: string
    password: string
    is_verified: boolean
    is_premium?: boolean
}