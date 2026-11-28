import { Module } from '@nestjs/common';
import { CropsService } from './crops.service';
import { CropsController } from './crops.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  controllers: [CropsController],
  imports:[DatabaseModule],
  providers: [CropsService],
})
export class CropsModule {}
