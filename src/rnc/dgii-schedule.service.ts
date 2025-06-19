import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { DgiiRncService } from './dgii-rnc.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from './dgii-rnc.entity';

@Injectable()
export class DgiiScheduler {
  constructor(
    private readonly dgiiScrappingService: DgiiRncService,
    @InjectRepository(Persona)
    private readonly personaRepository: Repository<Persona>,
  ) {}

  @Cron('0 0 * * *') // Todos los días a medianoche
  async handleCron() {
    const url = process.env.DGII_RNC_TARGET_URL;
    if (!url) {
      throw new Error(
        'DGII_RNC_TARGET_URL environment variable is not defined',
      );
    }

    //  Borrar toda la tabla Persona antes de procesar (solo funciona si Sincronize esta true)
    await this.personaRepository.clear(); // Hace TRUNCATE

    //  Ejecutar scraping
    await this.dgiiScrappingService.processFromUrl(url);
  }
}
