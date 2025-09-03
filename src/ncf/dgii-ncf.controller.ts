import { Controller, Get, Query, Version } from '@nestjs/common';
import { DgiiNcfService, ConsultarNCFResult } from './dgii-ncf.service';

@Controller('ncf')
export class DgiiNcfController {
  constructor(private readonly dgiiNcfService: DgiiNcfService) {}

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
