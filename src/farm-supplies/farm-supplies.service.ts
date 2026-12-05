import { Injectable } from '@nestjs/common';
import { CreateFarmSupplyDto } from './dto/create-farm-supply.dto';
import { UpdateFarmSupplyDto } from './dto/update-farm-supply.dto';
import { CurrentUser } from 'src/auth/decoraters/current-user.decoraters';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class FarmSuppliesService {
    constructor(private readonly prisma: DatabaseService) {}
  
 async create(createFarmSupplyDto: CreateFarmSupplyDto,userId:number) {
    
const data={
      ...createFarmSupplyDto,
      userId,
}

return this.prisma.farmSupply.create({
      data,
});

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
