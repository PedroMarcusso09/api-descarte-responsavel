import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DisposalPoint } from './disposal-point.model';

@Injectable()
export class DisposalPointService {
  constructor(
    @InjectModel('DisposalPoint')
    private readonly disposalPointModel: Model<DisposalPoint>,
  ) {}

async createPoint(point: DisposalPoint) {
  const newPoint = new this.disposalPointModel({
    name: point.name,
    neighborhood: point.neighborhood,
    placeType: point.placeType,
    wasteCategories: point.wasteCategories,
    latitude: point.latitude,
    longitude: point.longitude,
  });

  const result = await newPoint.save();
  return result.id as string;
}

  async findAll() {
    return this.disposalPointModel.find().exec();
  }
}
