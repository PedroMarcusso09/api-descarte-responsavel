import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DisposalPointController } from './disposal-point.controller';
import { DisposalPointService } from './disposal-point.service';
import { DisposalPointSchema } from './disposal-point.model';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'DisposalPoint', schema: DisposalPointSchema },
    ]),
  ],
  controllers: [DisposalPointController],
  providers: [DisposalPointService],
  exports: [DisposalPointService],
})
export class DisposalPointModule {}
