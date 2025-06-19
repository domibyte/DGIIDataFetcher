import { Module } from '@nestjs/common';
import { DgiiNcfController } from './dgii-ncf.controller';
import { DgiiNcfService } from './dgii-ncf.service';

@Module({
  controllers: [DgiiNcfController],
  providers: [DgiiNcfService],
  exports: [DgiiNcfService],
})
export class DgiiNcfModule {}
