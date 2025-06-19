import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getStatus(): string {
    return 'Service is running';
  }
  getVersion(): string {
    return '1.0.0';
  }
  getHealth(): string {
    return 'Service is healthy';
  }
  getDocs(): string {
    return 'Documentation is available at /docs';
  }
}
