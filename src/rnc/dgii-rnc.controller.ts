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
  Version,
  UseGuards
} from '@nestjs/common';
import { DgiiRncService } from './dgii-rnc.service';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';
import { PatchPersonaDto } from './dto/patch-persona.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('RNC')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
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

  @Get(':rnc')
  @Version('1')
  findOne(@Param('rnc') rnc: string) {
    return this.dgiiRncService.findOne(rnc);
  }

  @Post()
  @Version('1')
  create(@Body() data: CreatePersonaDto) {
    return this.dgiiRncService.create(data);
  }

  @Put(':rnc')
  @Version('1')
  update(@Param('rnc') rnc: string, @Body() data: UpdatePersonaDto) {
    return this.dgiiRncService.update(rnc, data);
  }

  @Patch(':rnc')
  @Version('1')
  patch(@Param('rnc') rnc: string, @Body() data: PatchPersonaDto) {
    return this.dgiiRncService.patch(rnc, data);
  }

  @Delete(':rnc')
  @Version('1')
  remove(@Param('rnc') rnc: string) {
    return this.dgiiRncService.remove(rnc);
  }

  @Post('process')
  @Version('1')
  async process(@Body('url') url: string): Promise<{ message: string }> {
    this.logger.log(`Recibida petición para procesar URL: ${url}`);
    await this.dgiiRncService.processFromUrl(url);
    return { message: 'Proceso completado correctamente' };
  }
}
