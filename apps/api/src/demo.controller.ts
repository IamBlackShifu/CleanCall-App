import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { findDemoCleaners } from './demo.service';

@Controller('v1/demo')
export class DemoController {
  @Get('cleaners')
  findAll(@Query('postcode') postcode?: string) {
    try {
      return findDemoCleaners(postcode);
    } catch (error) {
      if (error instanceof Error) throw new BadRequestException(error.message);
      throw error;
    }
  }
}
