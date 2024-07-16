import { Controller, Post, Body } from '@nestjs/common';

import { SwipeService } from './swipe.service';
import { ReqCreateSwipeDTO } from './dto/request.dto';

@Controller('swipe')
export class SwipeController {
    constructor(
        private readonly service: SwipeService
    ){}

    @Post('right')
    async Signup(@Body() payload: ReqCreateSwipeDTO){
        return await this.service.swipeProfileRight(payload)
    }

    @Post('left')
    async Login(@Body() payload: ReqCreateSwipeDTO){
        return await this.service.swipeProfileLeft(payload)
    }

}
