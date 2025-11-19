import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, FilterQuery } from 'mongoose';
import { Disposal } from './disposal.model';

@Injectable()
export class DisposalService {
  constructor(
    @InjectModel('Disposal')
    private readonly disposalModel: Model<Disposal>,
  ) {}

  async createDisposal(disposal: Disposal) {
    const newDisposal = new this.disposalModel({
      userName: disposal.userName,
      pointId: disposal.pointId,
      wasteType: disposal.wasteType,
      disposalDate: disposal.disposalDate,
    });

    const result = await newDisposal.save();
    return result.id as string;
  }

  async readAllFiltered(
    pointId?: string,
    wasteType?: string,
    userName?: string,
    startDate?: string,
    endDate?: string,
  ) {
    const filter: FilterQuery<Disposal> = {};

    if (pointId) filter.pointId = pointId;
    if (wasteType) filter.wasteType = wasteType;
    if (userName) filter.userName = userName;
    if (startDate || endDate) {
      filter.disposalDate = {};
      if (startDate) filter.disposalDate.$gte = new Date(startDate);
      if (endDate) filter.disposalDate.$lte = new Date(endDate);
    }

    return this.disposalModel.find(filter).exec();
  }

  async findAll() {
    return this.disposalModel.find().exec();
  }
}
