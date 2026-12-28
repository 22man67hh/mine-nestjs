import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CropIncomeService } from './crop-income.service';
import { CreateCropIncomeDto } from './dto/create-crop-income.dto';
import { UpdateCropIncomeDto } from './dto/update-crop-income.dto';
import { CurrentUser } from 'src/auth/decoraters/current-user.decoraters';
import type { User } from '@prisma/client';

@Controller('crop-income')
export class CropIncomeController {
  constructor(private readonly cropIncomeService: CropIncomeService) {}

  @Post()
  create(@Body() createCropIncomeDto: CreateCropIncomeDto,@CurrentUser() user: User) {
    return this.cropIncomeService.create(createCropIncomeDto,user.id);
  }

  @Get()
  findAll() {
    return this.cropIncomeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cropIncomeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCropIncomeDto: UpdateCropIncomeDto,@CurrentUser() user: User) {
    return this.cropIncomeService.update(+id, updateCropIncomeDto,user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cropIncomeService.remove(+id);
  }
}
