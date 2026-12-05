import { Module } from '@nestjs/common';
import { CropExpensesService } from './crop-expenses.service';
import { CropExpensesController } from './crop-expenses.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  controllers: [CropExpensesController],
  imports:[DatabaseModule],
  providers: [CropExpensesService],
})
export class CropExpensesModule {}
