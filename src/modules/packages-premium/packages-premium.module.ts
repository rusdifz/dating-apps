import { Module } from '@nestjs/common';

import { PackageEntity } from './entity/package.entity';
import { PurchaseEntity } from './entity/purchase.entity';

import { PackagesPremiumService } from './packages-premium.service';
import { PackagesPremiumController } from './packages-premium.controller';

@Module({
  providers: [PackagesPremiumService],
  controllers: [PackagesPremiumController]
})
export class PackagesPremiumModule {}
