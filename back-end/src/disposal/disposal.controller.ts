import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { DisposalService } from './disposal.service';

@Controller('disposal')
export class DisposalController {
  constructor(private readonly disposalService: DisposalService) {}

  @Get()
  async readAllDisposal(
    @Query('pointId') pointId?: string,
    @Query('wasteType') wasteType?: string,
    @Query('userName') userName?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ): Promise<any> {
    return this.disposalService.readAllFiltered(
      pointId,
      wasteType,
      userName,
      startDate,
      endDate,
    );
  }

  @Post()
  async createDisposal(@Body() disposal: any): Promise<any> {
    const id = await this.disposalService.createDisposal(disposal);
    return { id };
  }
}

