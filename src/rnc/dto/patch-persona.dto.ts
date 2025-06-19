// src/rnc-query/dto/patch-persona.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePersonaDto } from './create-persona.dto';

export class PatchPersonaDto extends PartialType(CreatePersonaDto) {}
