import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';
import { configIndex } from './config';
import { DbModule } from './config/db/db.module';

import { AuthModule } from './modules/auth/auth.module';
import { SwipeModule } from './modules/swipe/swipe.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot(configIndex), 
    DbModule,
    AuthModule, 
    SwipeModule, 
    UserModule
  ]
})
export class AppModule {}
