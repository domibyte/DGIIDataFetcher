import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import axios from 'axios';
import * as AdmZip from 'adm-zip';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from './dgii-rnc.entity';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';
import { PatchPersonaDto } from './dto/patch-persona.dto';

@Injectable()
export class DgiiRncService {
  private readonly logger = new Logger(DgiiRncService.name);

  constructor(
    @InjectRepository(Persona)
    private readonly personaRepository: Repository<Persona>,
  ) {}

  async findAll(
    page = 1,
    limit = 10,
  ): Promise<{
    data: Persona[];
    total: number;
    page: number;
    limit: number;
  }> {
    const [data, total] = await this.personaRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'ASC' },
    });

    return { data, total, page, limit };
  }

  async findOne(rnc: string): Promise<Persona> {
    const persona = await this.personaRepository.findOneBy({ rnc });
    if (!persona)
      throw new NotFoundException(`Persona con rnc ${rnc} no encontrada`);
    return persona;
  }

  create(data: CreatePersonaDto): Promise<Persona> {
    const persona = this.personaRepository.create(data);
    return this.personaRepository.save(persona);
  }

  async update(rnc: string, data: UpdatePersonaDto): Promise<Persona> {
    await this.personaRepository.update({rnc}, data);
    return this.findOne(rnc);
  }

  async patch(rnc: string, data: PatchPersonaDto): Promise<Persona> {
    await this.personaRepository.update({rnc}, data);
    return this.findOne(rnc);
  }

  async remove(rnc: string): Promise<void> {
    await this.personaRepository.delete({rnc});
  }

  async processFromUrl(url: string): Promise<void> {
    this.logger.log(`Iniciando descarga del archivo desde: ${url}`);

    const response = await axios.get(url, { responseType: 'arraybuffer' });
    this.logger.log('Archivo ZIP descargado en memoria');

    const zipBuffer = Buffer.from(response.data);
    const zip = new AdmZip(zipBuffer);
    const entries = zip.getEntries();

    this.logger.log(`Total de entradas en el ZIP: ${entries.length}`);

    const dgiiEntry = entries.find(
      (entry) => entry.entryName.toUpperCase() === 'TMP/DGII_RNC.TXT',
    );

    if (!dgiiEntry) {
      this.logger.error('Archivo TMP/DGII_RNC.TXT no encontrado en el ZIP');
      throw new Error('Archivo TMP/DGII_RNC.TXT no encontrado en el ZIP');
    }

    this.logger.log('Archivo DGII_RNC.TXT encontrado, leyendo contenido');

    const content = dgiiEntry.getData().toString('utf8');
    const lines = content.split('\n').filter((line) => line.trim() !== '');

    this.logger.log(
      `${new Date().toISOString()} - Total de líneas encontradas: ${lines.length}`,
    );

    const personas: Persona[] = [];

    for (const [index, line] of lines.entries()) {
      const parts = line.split('|');

      const rnc = parts[0]?.trim() || '';
      const name = parts[1]?.trim() || '';
      const area = parts[2]?.trim() || '';
      const businessName = parts[3]?.trim() || '';

      if (rnc && name) {
        const persona = this.personaRepository.create({
          rnc,
          name,
          area,
          businessName,
        });
        personas.push(persona);
      } else {
        this.logger.warn(
          `(${index + 1}) Línea inválida o incompleta: "${line}"`,
        );
      }
    }

    const chunkSize = 1000;
    for (let i = 0; i < personas.length; i += chunkSize) {
      const chunk = personas.slice(i, i + chunkSize);
      await this.personaRepository.save(chunk);
      this.logger.log(
        `Insertado lote ${i / chunkSize + 1} de ${chunk.length} personas`,
      );
    }

    this.logger.log(
      `${new Date().toISOString()} - Procesamiento completado. Total insertadas: ${personas.length}`,
    );
  }
}
