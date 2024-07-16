import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';

import { UserService } from '../user/user.service';

import { SwipeRepository } from './swipe.repository';
import { dayjs } from 'src/common/helpers/date.helper';
import { ReqCreateSwipeDTO } from './dto/request.dto';
import { Swipe } from 'src/common/enums/swipe.enum';

@Injectable()
export class SwipeService {
    constructor(
        private readonly userService: UserService,
        private readonly repository: SwipeRepository
    ){}

    async swipeProfileRight(payload: ReqCreateSwipeDTO){

        const user = await this.userService.getProfile(payload.from_user)

        if(user){
          
            if(!user.is_premium){

                const isReached = await this.checkSwipeQuota(payload.from_user)

                if(!isReached){
                    throw new BadRequestException("You're out of swipes for today! Upgrade to premium to enjoy unlimited swipes and more exclusive features. Get Premium now to continue swiping and find your perfect match!")
                }

            }

            const payloadSave = {
                from_user: payload.from_user, 
                to_user: payload.to_user, 
                swipe_type: Swipe.RIGHT
            }

            const createSwipe = await this.repository.createSwipe(payloadSave)

            return createSwipe

        }

        throw new NotFoundException("User not found")

    }

    async swipeProfileLeft(payload: ReqCreateSwipeDTO){
       
        const user = await this.userService.getProfile(payload.from_user)

        if(user){
          
            if(!user.is_premium){

                const isReached = await this.checkSwipeQuota(payload.from_user)

                if(!isReached){
                    throw new BadRequestException("You're out of swipes for today! Upgrade to premium to enjoy unlimited swipes and more exclusive features. Get Premium now to continue swiping and find your perfect match!")
                }

            }

            const payloadSave = {
                from_user: payload.from_user, 
                to_user: payload.to_user, 
                swipe_type: Swipe.LEFT
            }

            const createSwipe = await this.repository.createSwipe(payloadSave)

            return createSwipe

        }

        throw new NotFoundException("User not found")

    }

    private async checkSwipeQuota(username: string){

        const getSwipe = await this.repository.getList({ from_user: username, created_at: dayjs().format('YYYY-MM-DD') })

        if(getSwipe.data.length > 10){
            return false
        }

        return true
    }

}
