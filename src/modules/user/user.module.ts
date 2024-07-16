import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersEntity } from './entity/user.entity';
import { SwipeEntity } from '../swipe/entity/swipe.entity';

import { UsersRepository } from './user.repository';
import { UserController } from './user.controller';
import { UserService } from './user.service';

7689
@Module({
  imports: [
    TypeOrmModule.forFeature([
      UsersEntity,
      SwipeEntity
    ])
  ],
  providers: [
    UsersRepository,
    UserService
  ],
  controllers: [ UserController ],
  exports: [ UserService ]
})

export class UserModule {}
