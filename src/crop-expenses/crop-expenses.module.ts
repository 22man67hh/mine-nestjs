import { Module } from '@nestjs/common';
import { CropExpensesService } from './crop-expenses.service';
import { CropExpensesController } from './crop-expenses.controller';

@Module({
  controllers: [CropExpensesController],
  providers: [CropExpensesService],
})
export class CropExpensesModule {}
