import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CropExpensesService } from './crop-expenses.service';
import { CreateCropExpenseDto } from './dto/create-crop-expense.dto';
import { UpdateCropExpenseDto } from './dto/update-crop-expense.dto';

@Controller('crop-expenses')
export class CropExpensesController {
  constructor(private readonly cropExpensesService: CropExpensesService) {}

  @Post()
  create(@Body() createCropExpenseDto: CreateCropExpenseDto) {
    return this.cropExpensesService.create(createCropExpenseDto);
  }

  @Get()
  findAll() {
    return this.cropExpensesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cropExpensesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCropExpenseDto: UpdateCropExpenseDto) {
    return this.cropExpensesService.update(+id, updateCropExpenseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cropExpensesService.remove(+id);
  }
}
