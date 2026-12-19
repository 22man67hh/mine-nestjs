import { Test, TestingModule } from '@nestjs/testing';
import { CropIncomeService } from './crop-income.service';

describe('CropIncomeService', () => {
  let service: CropIncomeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CropIncomeService],
    }).compile();

    service = module.get<CropIncomeService>(CropIncomeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
