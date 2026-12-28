import { PartialType } from '@nestjs/mapped-types';
import { CreateCattleIncomeDto } from './create-cattle-income.dto';

export class UpdateCattleIncomeDto extends PartialType(CreateCattleIncomeDto) {}
