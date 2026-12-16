import { Type } from "class-transformer";
import { IsDate, IsInt, IsOptional, IsPositive } from "class-validator";
import { PaginationDto } from "src/global/pagination.dto";

export class FindExpenseQueryDto extends PaginationDto {


@IsOptional()
@Type(() => Date)
@IsDate()
expenseDate?: Date;


@IsOptional()
@Type(() => Number)
@IsInt()
@IsPositive()
  cropId?: number;
}