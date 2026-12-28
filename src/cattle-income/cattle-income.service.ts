import { Injectable } from '@nestjs/common';
import { CreateCattleIncomeDto } from './dto/create-cattle-income.dto';
import { UpdateCattleIncomeDto } from './dto/update-cattle-income.dto';

@Injectable()
export class CattleIncomeService {
  create(createCattleIncomeDto: CreateCattleIncomeDto) {
    return 'This action adds a new cattleIncome';
  }

  findAll() {
    return `This action returns all cattleIncome`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cattleIncome`;
  }

  update(id: number, updateCattleIncomeDto: UpdateCattleIncomeDto) {
    return `This action updates a #${id} cattleIncome`;
  }

  remove(id: number) {
    return `This action removes a #${id} cattleIncome`;
  }
}
