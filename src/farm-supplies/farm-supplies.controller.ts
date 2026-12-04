import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { FarmSuppliesService } from './farm-supplies.service';
import { CreateFarmSupplyDto } from './dto/create-farm-supply.dto';
import { UpdateFarmSupplyDto } from './dto/update-farm-supply.dto';

@Controller('farm-supplies')
export class FarmSuppliesController {
  constructor(private readonly farmSuppliesService: FarmSuppliesService) {}

  @Post()
  create(@Body() createFarmSupplyDto: CreateFarmSupplyDto) {
    return this.farmSuppliesService.create(createFarmSupplyDto);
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
