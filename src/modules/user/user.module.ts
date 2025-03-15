import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from "@nestjs/config";
import { ElasticsearchModule } from "@nestjs/elasticsearch";


import { UsersEntity } from './entity/user.entity';
import { SwipeEntity } from '../swipe/entity/swipe.entity';

import { UserRepository } from './repository/user.sql.repository';
import { UserESRepository } from './repository/user.elasticsearch.repository';
import { UserController } from './user.controller';
import { UserService } from './user.service';

import { SwipeModule } from '../swipe/swipe.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UsersEntity,
      SwipeEntity
    ]),
    ElasticsearchModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => (config.get('es_config')),
      inject: [ConfigService]
    }),
    forwardRef(()=> SwipeModule)
  ],
  providers: [
    UserRepository,
    UserESRepository,
    UserService
  ],
  controllers: [ UserController ],
  exports: [ UserService ]
})

export class UserModule {}
