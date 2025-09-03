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
  Version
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
  @Version('1')
  findAll(@Query('page') page: string, @Query('limit') limit: string) {
    const pageNumber = parseInt(page, 10) || 1;
    const limitNumber = parseInt(limit, 10) || 10;
    return this.dgiiRncService.findAll(pageNumber, limitNumber);
  }

  @Get(':id')
  @Version('1')
  findOne(@Param('id') id: number) {
    return this.dgiiRncService.findOne(+id);
  }

  @Post()
  @Version('1')
  create(@Body() data: CreatePersonaDto) {
    return this.dgiiRncService.create(data);
  }

  @Put(':id')
  @Version('1')
  update(@Param('id') id: number, @Body() data: UpdatePersonaDto) {
    return this.dgiiRncService.update(+id, data);
  }

  @Patch(':id')
  @Version('1')
  patch(@Param('id') id: number, @Body() data: PatchPersonaDto) {
    return this.dgiiRncService.patch(+id, data);
  }

  @Delete(':id')
  @Version('1')
  remove(@Param('id') id: number) {
    return this.dgiiRncService.remove(+id);
  }

  @Post('process')
  @Version('1')
  async process(@Body('url') url: string): Promise<{ message: string }> {
    this.logger.log(`Recibida petición para procesar URL: ${url}`);
    await this.dgiiRncService.processFromUrl(url);
    return { message: 'Proceso completado correctamente' };
  }
}
