import { Module } from '@nestjs/common';
import { CattleIncomeService } from './cattle-income.service';
import { CattleIncomeController } from './cattle-income.controller';

@Module({
  controllers: [CattleIncomeController],
  providers: [CattleIncomeService],
})
export class CattleIncomeModule {}
