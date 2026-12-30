import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { InvalidPostcodeError } from '@cleancall/contracts';
import { findDemoCleaners } from './demo.service';

@Controller('v1/demo')
export class DemoController {
  @Get('cleaners')
  findAll(@Query() query: Record<string, unknown>) {
    try {
      if (Object.keys(query).some((key) => key !== 'postcode')) {
        throw new InvalidPostcodeError();
      }
      return findDemoCleaners(query.postcode);
    } catch (error) {
      if (error instanceof InvalidPostcodeError) throw new BadRequestException(error.message);
      throw error;
    }
  }
}
