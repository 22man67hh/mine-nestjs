import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCropExpenseDto } from './dto/create-crop-expense.dto';
import { UpdateCropExpenseDto } from './dto/update-crop-expense.dto';
import { DatabaseService } from 'src/database/database.service';
import { FindExpenseQueryDto } from './dto/find-expense-query.dto';

@Injectable()
export class CropExpensesService {
  constructor(private prisma: DatabaseService) {}
  async create(createCropExpenseDto: CreateCropExpenseDto) {
    if (!createCropExpenseDto.cropId) {
      const crop = await this.prisma.crop.findUnique({
        where: {
          id: createCropExpenseDto.cropId,
        },
      });

      if (!crop) {
        throw new NotFoundException('Crop not found');
      }
    }
    return this.prisma.cropExpenses.create({
      data: {
        ...createCropExpenseDto,
        expenseDate: new Date(createCropExpenseDto.expenseDate),
      },
    } as any);
  }
async findAll(query: FindExpenseQueryDto, userId: number) {
  const { page, limit, cropId, expenseDate } = query;

  return this.prisma.cropExpenses.findMany({
    where: {
      crop: {
        userId,
      },
      cropId,
      expenseDate,
    },
    include: {
      crop: true,
    },
    skip: (page - 1) * limit,
    take: limit,
    orderBy: {
      id: 'desc',
    },
  });
}

  findOne(id: number) {
    return `This action returns a #${id} cropExpense`;
  }

  async update(id: number, updateCropExpenseDto: UpdateCropExpenseDto) {
    const cropExpense = await this.prisma.cropExpenses.findUnique({
      where: {
        id,
      },
    });

    if (!cropExpense) {
      throw new NotFoundException('Crop expense not found');
    }
    const cropId = cropExpense.cropId;
    if (cropId !== updateCropExpenseDto.cropId) {
      throw new ForbiddenException(
        'you are not allowed to update this crop expense',
      );
    }

    return this.prisma.cropExpenses.update({
      where: {
        id,
      },
      data: updateCropExpenseDto,
    });
  }

  async remove(id: number, userId: number) {
    const cropExpense = await this.prisma.cropExpenses.findUnique({
      where: {
        id,
      },
      include: {
        crop: true,
      },
    });

    if (!cropExpense) {
      throw new NotFoundException('Crop expense not found');
    }
    if (cropExpense.crop?.userId !== userId) {
      throw new ForbiddenException(
        'you are not allowed to remove this crop expense',
      );
    }
    return this.prisma.cropExpenses.delete({
      where: {
        id,
      },
    });
  }
}
