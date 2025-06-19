import {
  Controller,
  Post,
  Body,
  Logger,
  Query,
  Get,
  Patch,
  Put,
  Delete,
  Param,
} from '@nestjs/common';
import { DgiiRncService } from './dgii-rnc.service';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';
import { PatchPersonaDto } from './dto/patch-persona.dto';

@Controller('rnc')
export class DgiiRncController {
  private readonly logger = new Logger(DgiiRncController.name);

  constructor(private readonly dgiiRncService: DgiiRncService) {}

  @Get()
  findAll(@Query('page') page: string, @Query('limit') limit: string) {
    const pageNumber = parseInt(page, 10) || 1;
    const limitNumber = parseInt(limit, 10) || 10;
    return this.dgiiRncService.findAll(pageNumber, limitNumber);
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.dgiiRncService.findOne(+id);
  }

  @Post()
  create(@Body() data: CreatePersonaDto) {
    return this.dgiiRncService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: UpdatePersonaDto) {
    return this.dgiiRncService.update(+id, data);
  }

  @Patch(':id')
  patch(@Param('id') id: number, @Body() data: PatchPersonaDto) {
    return this.dgiiRncService.patch(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.dgiiRncService.remove(+id);
  }

  @Post('process')
  async process(@Body('url') url: string): Promise<{ message: string }> {
    this.logger.log(`Recibida petición para procesar URL: ${url}`);
    await this.dgiiRncService.processFromUrl(url);
    return { message: 'Proceso completado correctamente' };
  }
}
