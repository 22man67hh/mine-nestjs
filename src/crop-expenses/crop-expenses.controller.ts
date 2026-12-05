import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, UseGuards } from '@nestjs/common';
import { CropExpensesService } from './crop-expenses.service';
import { CreateCropExpenseDto } from './dto/create-crop-expense.dto';
import { UpdateCropExpenseDto } from './dto/update-crop-expense.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('crop-expenses')
@UseGuards(JwtAuthGuard)

export class CropExpensesController {
  constructor(private readonly cropExpensesService: CropExpensesService) {}

  @Post()
  @HttpCode(201)
  create(@Body() createCropExpenseDto: CreateCropExpenseDto) {
    return this.cropExpensesService.create(createCropExpenseDto);
  }

  @Get()
  findAll() {
    return this.cropExpensesService.findAll();
  }

  @Get(':id')
  @HttpCode(200)
  findOne(@Param('id') id: string) {
    return this.cropExpensesService.findOne(+id);
  }

  @Patch(':id')
  @HttpCode(200)
  update(@Param('id') id: string, @Body() updateCropExpenseDto: UpdateCropExpenseDto) {
    return this.cropExpensesService.update(+id, updateCropExpenseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cropExpensesService.remove(+id);
  }
}
