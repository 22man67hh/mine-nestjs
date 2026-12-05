import { Module } from '@nestjs/common';
import { FarmSuppliesService } from './farm-supplies.service';
import { FarmSuppliesController } from './farm-supplies.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  controllers: [FarmSuppliesController],
  imports:[DatabaseModule],
  providers: [FarmSuppliesService],
})
export class FarmSuppliesModule {}
