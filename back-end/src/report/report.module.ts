import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ReportController } from './report.controller';
import { DisposalSchema } from '../disposal/disposal.model';
import { DisposalPointSchema } from '../disposal-point/disposal-point.model';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Disposal', schema: DisposalSchema },
      { name: 'DisposalPoint', schema: DisposalPointSchema },
    ]),
  ],
  controllers: [ReportController],
})
export class ReportModule {}
