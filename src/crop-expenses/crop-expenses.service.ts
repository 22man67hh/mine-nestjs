import { Injectable } from '@nestjs/common';
import { CreateCropExpenseDto } from './dto/create-crop-expense.dto';
import { UpdateCropExpenseDto } from './dto/update-crop-expense.dto';

@Injectable()
export class CropExpensesService {
  create(createCropExpenseDto: CreateCropExpenseDto) {
    return 'This action adds a new cropExpense';
  }

  findAll() {
    return `This action returns all cropExpenses`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cropExpense`;
  }

  update(id: number, updateCropExpenseDto: UpdateCropExpenseDto) {
    return `This action updates a #${id} cropExpense`;
  }

  remove(id: number) {
    return `This action removes a #${id} cropExpense`;
  }
}
