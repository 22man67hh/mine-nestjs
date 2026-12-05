import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe } from '@nestjs/common';
import { FarmSuppliesService } from './farm-supplies.service';
import { CreateFarmSupplyDto } from './dto/create-farm-supply.dto';
import { UpdateFarmSupplyDto } from './dto/update-farm-supply.dto';
import { CurrentUser } from 'src/auth/decoraters/current-user.decoraters';

@Controller('farm-supplies')
export class FarmSuppliesController {
  constructor(private readonly farmSuppliesService: FarmSuppliesService) {}

  @Post()
  create(@Body(ValidationPipe) createFarmSupplyDto: CreateFarmSupplyDto,@CurrentUser() userId: number) {
    return this.farmSuppliesService.create(createFarmSupplyDto,userId);
  }

  @Get()
  findAll() {
    return this.farmSuppliesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.farmSuppliesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFarmSupplyDto: UpdateFarmSupplyDto) {
    return this.farmSuppliesService.update(+id, updateFarmSupplyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.farmSuppliesService.remove(+id);
  }
}
