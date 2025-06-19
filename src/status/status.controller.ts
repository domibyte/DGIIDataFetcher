import { Controller, Get } from '@nestjs/common';
import {
  HealthCheckService,
  HttpHealthIndicator,
  TypeOrmHealthIndicator,
  MemoryHealthIndicator,
  HealthCheck,
} from '@nestjs/terminus';
import { ApiTags } from '@nestjs/swagger';
import * as os from 'os';

const START_TIME = Date.now();
const APP_VERSION = '1.0.0';
const BUILD_DATE = process.env.BUILD_DATE || new Date().toISOString();

@ApiTags('Status')
@Controller('status')
export class StatusController {
  constructor(
    private health: HealthCheckService,
    private http: HttpHealthIndicator,
    private db: TypeOrmHealthIndicator,
    private memory: MemoryHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  async check() {
    const healthResult = await this.health.check([
      () => this.http.pingCheck('DGII', process.env.DGII_BASE_URL!),
      () => this.db.pingCheck('database'),
      () => this.memory.checkHeap('memory_heap', 300 * 1024 * 1024),
      () => this.memory.checkRSS('memory_rss', 300 * 1024 * 1024),
    ]);

    return {
      ...healthResult,
      metadata: {
        version: APP_VERSION,
        buildDate: BUILD_DATE,
        uptime: this.formatUptime(Date.now() - START_TIME),
        hostname: os.hostname(),
        platform: os.platform(),
      },
    };
  }

  private formatUptime(ms: number): string {
    const seconds = Math.floor(ms / 1000) % 60;
    const minutes = Math.floor(ms / (1000 * 60)) % 60;
    const hours = Math.floor(ms / (1000 * 60 * 60)) % 24;
    const days = Math.floor(ms / (1000 * 60 * 60 * 24));
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }
}
