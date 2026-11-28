import { Module } from '@nestjs/common';
import { CattleService } from './cattle.service';
import { CattleController } from './cattle.controller';
import { DatabaseModule } from 'src/database/database.module';

@Module({
  controllers: [CattleController],
  imports:[DatabaseModule],
  providers: [CattleService],
})
export class CattleModule {}
