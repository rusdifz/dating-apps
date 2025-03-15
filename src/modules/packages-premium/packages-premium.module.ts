import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PackageEntity } from './entity/package.entity';

import { PackagesPremiumRepository } from './packages-premium.repository';
import { PackagesPremiumService } from './packages-premium.service';
import { PackagesPremiumController } from './packages-premium.controller';


@Module({
  imports: [
    TypeOrmModule.forFeature([
      PackageEntity
    ])
  ],
  providers: [
    PackagesPremiumRepository,
    PackagesPremiumService
  ],
  controllers: [PackagesPremiumController]
})
export class PackagesPremiumModule {}
