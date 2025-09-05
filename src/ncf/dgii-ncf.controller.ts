import { Controller, Get, Query, Version, UseGuards } from '@nestjs/common';
import { DgiiNcfService, ConsultarNCFResult } from './dgii-ncf.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('NFC')
@ApiBearerAuth('access-token')
@Controller('ncf')
export class DgiiNcfController {
  constructor(private readonly dgiiNcfService: DgiiNcfService) {}
  @UseGuards(JwtAuthGuard)
  @Get()
  @Version('1')
  async consultarNCF(
    @Query('rnc') rnc: string,
    @Query('ncf') ncf: string,
  ): Promise<{ datos: ConsultarNCFResult }> {
    const datos = await this.dgiiNcfService.consultarNCF(rnc, ncf);
    return { datos };
  }
}
