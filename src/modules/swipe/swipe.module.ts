import { forwardRef, Inject, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SwipeEntity } from './entity/swipe.entity';

import { SwipeRepository } from './swipe.repository';
import { SwipeController } from './swipe.controller';
import { SwipeService } from './swipe.service';

import { UserModule } from '../user/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SwipeEntity
    ]),
    forwardRef(()=> UserModule)
  ],
  providers: [ 
    SwipeRepository, 
    SwipeService
  ],
  controllers: [ SwipeController ],
  exports: [ SwipeService ]
})

export class SwipeModule {}
