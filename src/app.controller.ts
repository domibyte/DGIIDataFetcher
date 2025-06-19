import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { applyDecorators } from '@nestjs/common';
import { ApiExcludeController as SwaggerApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller('app')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('status')
  getStatus(): string {
    return this.appService.getStatus();
  }
}
function ApiExcludeController(): ClassDecorator {
  return applyDecorators(SwaggerApiExcludeController());
}
