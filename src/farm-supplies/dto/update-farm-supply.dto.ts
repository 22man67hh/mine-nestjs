import { PartialType } from '@nestjs/mapped-types';
import { CreateFarmSupplyDto } from './create-farm-supply.dto';

export class UpdateFarmSupplyDto extends PartialType(CreateFarmSupplyDto) {}
