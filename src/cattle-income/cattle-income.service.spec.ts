import { Test, TestingModule } from '@nestjs/testing';
import { CattleIncomeService } from './cattle-income.service';

describe('CattleIncomeService', () => {
  let service: CattleIncomeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CattleIncomeService],
    }).compile();

    service = module.get<CattleIncomeService>(CattleIncomeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
