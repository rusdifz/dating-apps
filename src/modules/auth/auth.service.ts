import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken'

import { LoginDTO, SignupDTO } from './dto/request.dto';
import { ResSignup } from './dto/response.dto';

import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService
    ){}

    async signup(payload: SignupDTO): Promise<ResSignup>{

        const checkUsername = await this.userService.getUserAuth({ username: payload.username })
        
        if(checkUsername){
            throw new HttpException("Username already exist", HttpStatus.BAD_REQUEST);
        }

        const checkEmail = await this.userService.getUserAuth({ email: payload.email })

        if(checkEmail){
            throw new HttpException("Email already exist", HttpStatus.BAD_REQUEST);
        }

        payload.password = await bcrypt.hash(payload.password, 10)

        //save db
        await this.userService.createUser(payload)
    
        return payload
    }

    async login(payload: LoginDTO): Promise<string>{
        
        let user: any

        if(payload.email){
            user = await this.userService.getUserAuth({ email: payload.email })
        }else if(payload.username){
            user = await this.userService.getUserAuth({ username: payload.username })
        }else{
            throw new HttpException("Email or Username must be entered", HttpStatus.BAD_REQUEST);
        }

        if(user){
            const isMatchPassword = await bcrypt.compare(payload.password, user.password);

            if(isMatchPassword){
                delete user.password
                const token = jwt.sign(user, process.env.JWT_KEY)
                return token
            }
        }

        throw new HttpException("Incorrect username or password", HttpStatus.BAD_REQUEST);

    }

}
