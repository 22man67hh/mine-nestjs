import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { MailServiceService } from './mail-service/mail-service.service';
import { MailModule } from './mail/mail.module';
import { CropsModule } from './crops/crops.module';
import { CattleModule } from './cattle/cattle.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { CropExpensesModule } from './crop-expenses/crop-expenses.module';
import { FarmSuppliesModule } from './farm-supplies/farm-supplies.module';
import { CropIncomeModule } from './crop-income/crop-income.module';
import { CattleIncomeModule } from './cattle-income/cattle-income.module';

@Module({
  imports: [
    
    
    UserModule, AuthModule,ConfigModule.forRoot({
    isGlobal:true
  }),
  ServeStaticModule.forRoot({
    rootPath: join(
        process.env.UPLOAD_DIR || './uploads',
      ),    
      serveRoot: '/uploads',  }),
  
  DatabaseModule, MailModule, CropsModule, CattleModule, CropExpensesModule, FarmSuppliesModule, CropIncomeModule, CattleIncomeModule],
  controllers: [AppController],
  providers: [AppService, MailServiceService],
})
export class AppModule {}
