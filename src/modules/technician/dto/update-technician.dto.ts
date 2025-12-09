import { PartialType } from '@nestjs/swagger';
import { CreateTechnicianDto } from './assing-technician.dto';

export class UpdateTechnicianDto extends PartialType(CreateTechnicianDto) {}
