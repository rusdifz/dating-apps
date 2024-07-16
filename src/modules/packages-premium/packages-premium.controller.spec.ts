import { Test, TestingModule } from '@nestjs/testing';
import { PackagesPremiumController } from './packages-premium.controller';

describe('PackagesPremiumController', () => {
  let controller: PackagesPremiumController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PackagesPremiumController],
    }).compile();

    controller = module.get<PackagesPremiumController>(PackagesPremiumController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
