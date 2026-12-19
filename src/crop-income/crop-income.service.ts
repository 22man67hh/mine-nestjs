import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCropIncomeDto } from './dto/create-crop-income.dto';
import { UpdateCropIncomeDto } from './dto/update-crop-income.dto';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CropIncomeService {
  constructor(private prisma: DatabaseService) {}
  create(createCropIncomeDto: CreateCropIncomeDto, userId: number) {
    const { cropId, quantity, pricePerUnit, totalAmount, ...rest } =
      createCropIncomeDto;
    const crop = this.prisma.crop.findUnique({
      where: {
        id: cropId,
        userId,
      },
    });
    if (!crop) {
      throw new NotFoundException('Crop not found');
    }
    const calculatedAmount =
      quantity != null && pricePerUnit != null
        ? new Prisma.Decimal(quantity).mul(pricePerUnit).toDecimalPlaces(2)
        : totalAmount;
    if (!calculatedAmount) {
      throw new NotFoundException('Total amount not found');
    }
    return this.prisma.cropIncome.create({
      data: {
        ...rest,
        cropId,
        quantity,
        pricePerUnit,
        totalAmount: calculatedAmount,
      },
    });
  }

  findAll() {
    return this.prisma.cropIncome.findMany({
      include: {
        crop: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.cropIncome.findFirst({
      where: {
        id,
      },
      include: {
        crop: true,
      },
    });
  }

  async update(
    id: number,
    updateCropIncomeDto: UpdateCropIncomeDto,
    userId: number,
  ) {
    const cropIncome = await this.prisma.cropIncome.findFirst({
      where: {
        id,
        crop: {
          userId,
        },
      },
    });
    if (!cropIncome) {
      throw new NotFoundException('Crop income not found');
    }

    return this.prisma.cropIncome.update({
      where: {
        id,
      },
      data: {
        ...updateCropIncomeDto,
      },
    });
  }

  remove(id: number) {
    return `This action removes a #${id} cropIncome`;
  }
}
