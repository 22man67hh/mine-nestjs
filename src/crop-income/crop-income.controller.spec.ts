import { Test, TestingModule } from '@nestjs/testing';
import { CropIncomeController } from './crop-income.controller';
import { CropIncomeService } from './crop-income.service';

describe('CropIncomeController', () => {
  let controller: CropIncomeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CropIncomeController],
      providers: [CropIncomeService],
    }).compile();

    controller = module.get<CropIncomeController>(CropIncomeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
