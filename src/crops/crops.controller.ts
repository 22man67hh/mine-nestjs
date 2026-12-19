import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  ValidationPipe,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';
import { CropsService } from './crops.service';
import { CreateCropDto } from './dto/create-crop.dto';
import { UpdateCropDto } from './dto/update-crop.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CurrentUser } from 'src/auth/decoraters/current-user.decoraters';
import { FindCropsQueryDto } from './dto/find-crops-query.dto/find-crops-query.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';
import { mkdirSync } from 'fs';
import { extname, join } from 'path';
import { Max } from 'class-validator';
import type { User } from '@prisma/client';
@Controller('crops')
@UseGuards(JwtAuthGuard)
export class CropsController {
  constructor(private readonly cropsService: CropsService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const uploadDir = join(
            process.env.UPLOAD_DIR || './uploads',
            'crops',
          );

          mkdirSync(uploadDir, { recursive: true });

          cb(null, uploadDir);
        },

        filename: (req, file, cb) => {
          const uniqueName =
            randomUUID() + extname(file.originalname) + new Date().getTime();

          cb(null, uniqueName);
        },
      }),
    }),
  )
  create(
    @CurrentUser('id') userId: number,

    @Body() createCropDto: CreateCropDto,

    @UploadedFile(
      new ParseFilePipe({
        fileIsRequired: false,
        validators: [
          new MaxFileSizeValidator({
            maxSize: 5 * 1024 * 1024, // 5 MB
          }),
          // new FileTypeValidator({
          //   fileType: /^image\/(jpeg|png|webp)$/,
          // }),
        ],
      }),
    )
    file?: Express.Multer.File,
  ) {
    const imagePath = file ? `/uploads/crops/${file.filename}` : undefined;

    return this.cropsService.create(userId, createCropDto, imagePath);
  }

  @Get()
  findAll(
    @CurrentUser() user: User,
    @Query(new ValidationPipe({ transform: true })) query: FindCropsQueryDto,
  ) {
    return this.cropsService.findAll(user.id, query);
  }
  @Get('recent')
  getCropRecentActivities(@CurrentUser() user: User) {
    return this.cropsService.getRecentCropActivities(user.id);
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cropsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: any,
    @Body() updateCropDto: UpdateCropDto,
  ) {
    return this.cropsService.update(id, user.userId, updateCropDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser('id') userId: number) {
    return this.cropsService.remove(+id, userId);
  }


}
