import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, Query, ParseIntPipe } from '@nestjs/common';
import { CattleService } from './cattle.service';
import { CreateCattleDto } from './dto/create-cattle.dto';
import { UpdateCattleDto } from './dto/update-cattle.dto';
import { CurrentUser } from 'src/auth/decoraters/current-user.decoraters';
import { FindCattQueryDto } from './dto/find-cattle.dto';

@Controller('cattle')
export class CattleController {
  constructor(private readonly cattleService: CattleService) {}

  @Post()
  create( @CurrentUser('id') userId: number, @Body() createCattleDto: CreateCattleDto) {
    return this.cattleService.create(userId, createCattleDto);
  }

  @Get()
  findAll(@CurrentUser('id') userId: number, @Query(new ValidationPipe({ transform: true })) query: FindCattQueryDto) {
    return this.cattleService.findAll(userId, query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cattleService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id',ParseIntPipe) id: number, @CurrentUser('id') userId: number, @Body() updateCattleDto: UpdateCattleDto) {
    return this.cattleService.update(id, updateCattleDto, userId);
  }

  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: number, @CurrentUser('id') userId: number) {
    return this.cattleService.remove(id, userId);
  }
}
