import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCattleDto } from './dto/create-cattle.dto';
import { UpdateCattleDto } from './dto/update-cattle.dto';
import { DatabaseService } from 'src/database/database.service';
import { Prisma } from '@prisma/client';
import { FindCattQueryDto } from './dto/find-cattle.dto';

@Injectable()
export class CattleService {
  constructor(private readonly prisma: DatabaseService) {}
  async create(userId: number, createCattleDto: CreateCattleDto) {
    return this.prisma.cattle.create({
      data: {
        ...createCattleDto,
        userId,
      },
    });
  }

  async findAll(userId: number, query: FindCattQueryDto) {
    const { page = 1, limit = 1, cattleType } = query;
    const skip = (page - 1) * limit;
    const where: Prisma.CattleWhereInput = {
      userId: userId,
      ...(cattleType && { cattleType: cattleType }),
    };
    const [total, cattle] = await this.prisma.$transaction([
      this.prisma.cattle.count({ where }),
      this.prisma.cattle.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);
    const totalPages = Math.ceil(total / limit);
    return {
      cattle,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
  }

  findOne(id: number) {
    return this.prisma.cattle.findUnique({ where: { id } });
  }

  async update(id: number, updateCattleDto: UpdateCattleDto, userId: number) {
    const cattle = await this.prisma.cattle.findUnique({
      where: { id },
    });

    if (!cattle) {
      throw new NotFoundException('cattle not found');
    }

    if (cattle.userId !== userId) {
      throw new ForbiddenException('you are not allowed to update this cattle');
    }

    return this.prisma.cattle.update({
      where: { id },
      data: updateCattleDto,
      include: {
        user: true,
      },
    });
  }

  async remove(id: number, userId: number) {
    const cattle = await this.prisma.cattle.findUnique({
      where: { id },
      select: { userId: true },
    });
    if (!cattle) {
      throw new NotFoundException('cattle not found');
    }
    if (cattle.userId !== userId) {
      throw new ForbiddenException('you are not allowed to delete this cattle');
    }
    return this.prisma.cattle.delete({ where: { id } });
  }
}
