import { Body, Controller, Get, Post } from '@nestjs/common';
import { DisposalPointService } from './disposal-point.service';

@Controller('points')
export class DisposalPointController {
  constructor(
    private readonly disposalPointService: DisposalPointService,
  ) {}

  @Post()
  async createPoint(@Body() point: any): Promise<any> {
    const id = await this.disposalPointService.createPoint(point);
    return { id };
  }

  @Get()
  async getAllPoints(): Promise<any> {
    return this.disposalPointService.findAll();
  }
}
