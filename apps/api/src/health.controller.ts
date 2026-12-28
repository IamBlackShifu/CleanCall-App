import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'ok',
      service: 'cleancall-api',
      environment: 'development-demo',
      timestamp: new Date().toISOString()
    };
  }
}
