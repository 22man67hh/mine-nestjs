import { Module } from '@nestjs/common';
import { CropIncomeService } from './crop-income.service';
import { CropIncomeController } from './crop-income.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  controllers: [CropIncomeController],
  imports: [DatabaseModule],
  providers: [CropIncomeService],
})
export class CropIncomeModule {}
