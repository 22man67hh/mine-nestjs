import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CattleIncomeService } from './cattle-income.service';
import { CreateCattleIncomeDto } from './dto/create-cattle-income.dto';
import { UpdateCattleIncomeDto } from './dto/update-cattle-income.dto';

@Controller('cattle-income')
export class CattleIncomeController {
  constructor(private readonly cattleIncomeService: CattleIncomeService) {}

  @Post()
  create(@Body() createCattleIncomeDto: CreateCattleIncomeDto) {
    return this.cattleIncomeService.create(createCattleIncomeDto);
  }

  @Get()
  findAll() {
    return this.cattleIncomeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cattleIncomeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCattleIncomeDto: UpdateCattleIncomeDto) {
    return this.cattleIncomeService.update(+id, updateCattleIncomeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cattleIncomeService.remove(+id);
  }
}
