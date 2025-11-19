import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DisposalController } from './disposal.controller';
import { DisposalService } from './disposal.service';
import { DisposalSchema } from './disposal.model';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Disposal', schema: DisposalSchema }]),
  ],
  controllers: [DisposalController],
  providers: [DisposalService],
  exports: [DisposalService], 
})
export class DisposalModule {}
