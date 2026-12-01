import { PartialType } from '@nestjs/mapped-types';
import { CreateCropExpenseDto } from './create-crop-expense.dto';

export class UpdateCropExpenseDto extends PartialType(CreateCropExpenseDto) {}
