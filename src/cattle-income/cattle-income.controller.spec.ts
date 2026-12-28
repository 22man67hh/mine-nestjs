import { Test, TestingModule } from '@nestjs/testing';
import { CattleIncomeController } from './cattle-income.controller';
import { CattleIncomeService } from './cattle-income.service';

describe('CattleIncomeController', () => {
  let controller: CattleIncomeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CattleIncomeController],
      providers: [CattleIncomeService],
    }).compile();

    controller = module.get<CattleIncomeController>(CattleIncomeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
