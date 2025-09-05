import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Persona } from './dgii-rnc.entity';
import { DgiiRncService } from './dgii-rnc.service';
import { DgiiRncController } from './dgii-rnc.controller';
import { DgiiScheduler } from './dgii-schedule.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Persona]), AuthModule],
  providers: [DgiiRncService, DgiiScheduler],
  controllers: [DgiiRncController],
  exports: [DgiiRncService],
})
export class DgiiScrappingModule {}
