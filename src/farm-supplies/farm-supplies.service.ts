import { Injectable } from '@nestjs/common';
import { CreateFarmSupplyDto } from './dto/create-farm-supply.dto';
import { UpdateFarmSupplyDto } from './dto/update-farm-supply.dto';

@Injectable()
export class FarmSuppliesService {
  create(createFarmSupplyDto: CreateFarmSupplyDto) {
    return 'This action adds a new farmSupply';
  }

  findAll() {
    return `This action returns all farmSupplies`;
  }

  findOne(id: number) {
    return `This action returns a #${id} farmSupply`;
  }

  update(id: number, updateFarmSupplyDto: UpdateFarmSupplyDto) {
    return `This action updates a #${id} farmSupply`;
  }

  remove(id: number) {
    return `This action removes a #${id} farmSupply`;
  }
}
