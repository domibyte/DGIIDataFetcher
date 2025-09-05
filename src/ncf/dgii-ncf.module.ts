import { Module } from '@nestjs/common';
import { DgiiNcfController } from './dgii-ncf.controller';
import { DgiiNcfService } from './dgii-ncf.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [DgiiNcfController],
  providers: [DgiiNcfService],
  exports: [DgiiNcfService],
})
export class DgiiNcfModule {}
