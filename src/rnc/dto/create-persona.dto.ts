// src/rnc-query/dto/create-persona.dto.ts
import { IsOptional, IsString } from 'class-validator';

export class CreatePersonaDto {
  @IsOptional()
  @IsString()
  rnc?: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  area?: string;

  @IsOptional()
  @IsString()
  businessName?: string;
}
