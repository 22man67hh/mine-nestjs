import { Module } from '@nestjs/common';
import { FarmSuppliesService } from './farm-supplies.service';
import { FarmSuppliesController } from './farm-supplies.controller';

@Module({
  controllers: [FarmSuppliesController],
  providers: [FarmSuppliesService],
})
export class FarmSuppliesModule {}
