import { Injectable } from '@nestjs/common';
import { CreateCropExpenseDto } from './dto/create-crop-expense.dto';
import { UpdateCropExpenseDto } from './dto/update-crop-expense.dto';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class CropExpensesService {
  constructor(private prisma: DatabaseService) {}
  create(createCropExpenseDto: CreateCropExpenseDto) {
    return this.prisma.cropExpenses.create({
      data: {
        ...createCropExpenseDto,
        expenseDate: new Date(createCropExpenseDto.expenseDate),
      },
    });
  }

  findAll() {
    return `This action returns all cropExpenses`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cropExpense`;
  }

  update(id: number, updateCropExpenseDto: UpdateCropExpenseDto) {
    return this.prisma.cropExpenses.update({
      where: {
        id,
      },
      data: updateCropExpenseDto,
    });
  }

  remove(id: number) {
    return `This action removes a #${id} cropExpense`;
  }


}
