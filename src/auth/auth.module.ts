    import { Module } from '@nestjs/common';                                                                                                                                                            
    import { JwtModule } from '@nestjs/jwt';                                                                                                                                                            
    import { ConfigModule, ConfigService } from '@nestjs/config';                                                                                                                                       
    import { PassportModule } from '@nestjs/passport';                                                                                                                                                  
    import { UserModule } from 'src/user/user.module';                                                                                                                                                  
    import { AuthController } from './auth.controller';                                                                                                                                                 
    import { AuthService } from './auth.service';                                                                                                                                                       
    import { LocalStrategy } from './strategies/local.strategy';                                                                                                                                        
    import { StringValue } from 'ms';                                                                                                                                                                   
import { JwtStrategy } from './strategies/jwt.strategy';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
                                                                                                                                                                                                        
    @Module({                                                                                                                                                                                           
      imports: [                                                                                                                                                                                        
        UserModule,                                                                                                                                                                                     
        PassportModule,                                                                                                                                                                                 
        JwtModule.registerAsync({                                                                                                                                                                       
          imports: [ConfigModule],                                                                                                                                                                      
          inject: [ConfigService],                                                                                                                                                                      
          useFactory: async (configService: ConfigService) => ({                                                                                                                                        
            secret: configService.getOrThrow<string>('JWT_SECRET'),                                                                                                                                     
            signOptions: {                                                                                                                                                                              
              expiresIn: configService.get<string>('JWT_EXPIRES_IN', '20h') as StringValue,                                                                                                             
              algorithm: 'HS256',                                                                                                                                                                       
            },                                                                                                                                                                                          
          }),                                                                                                                                                                                           
        }),                                                                                                                                                                                             
      ],                                                                                                                                                                                                
      controllers: [AuthController],                                                                                                                                                                    
      providers: [AuthService, LocalStrategy, JwtAuthGuard,JwtStrategy],                                                                                                                                                          
      exports: [AuthService],                                                                                                                                                                           
    })                                                                                                                                                                                                  
    export class AuthModule {}       