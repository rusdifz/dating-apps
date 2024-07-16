import { Test, TestingModule } from '@nestjs/testing';
import { PackagesPremiumService } from './packages-premium.service';

describe('PackagesPremiumService', () => {
  let service: PackagesPremiumService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PackagesPremiumService],
    }).compile();

    service = module.get<PackagesPremiumService>(PackagesPremiumService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
