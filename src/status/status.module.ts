import { Module } from '@nestjs/common';
import { TerminusModule } from '@nestjs/terminus';
import { HttpModule } from '@nestjs/axios';
import { StatusController } from './status.controller';

@Module({
  imports: [TerminusModule, HttpModule],
  controllers: [StatusController],
})
export class StatusModule {}
