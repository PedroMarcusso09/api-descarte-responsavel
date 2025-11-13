import { Controller, Get } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Disposal } from '../disposal/disposal.model';
import { DisposalPoint } from '../disposal-point/disposal-point.model';

@Controller()
export class ReportController {
  constructor(
    @InjectModel('Disposal')
    private readonly disposalModel: Model<Disposal>,
    @InjectModel('DisposalPoint')
    private readonly disposalPointModel: Model<DisposalPoint>,
  ) {}

  @Get('report')
  async getReport() {
    const now = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(now.getDate() - 30);

    const sixtyDaysAgo = new Date();
    sixtyDaysAgo.setDate(now.getDate() - 60);

    const disposalsLast30 = await this.disposalModel
      .find({ disposalDate: { $gte: thirtyDaysAgo } })
      .exec();

    const disposalsPrev30 = await this.disposalModel
      .find({
        disposalDate: { $gte: sixtyDaysAgo, $lt: thirtyDaysAgo },
      })
      .exec();

    const totalPoints = await this.disposalPointModel.countDocuments().exec();
    const totalDisposals = await this.disposalModel.countDocuments().exec();

    const aggByPoint = await this.disposalModel
      .aggregate([
        { $group: { _id: '$pointId', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 },
      ])
      .exec();

    let topPoint: any = null;

    if (aggByPoint.length > 0) {
      const point = await this.disposalPointModel
        .findById(aggByPoint[0]._id)
        .exec();
      topPoint = {
        pointId: aggByPoint[0]._id,
        name: point?.name ?? 'N/A',
        totalDisposals: aggByPoint[0].count,
      };
    }

    const aggByWasteType = await this.disposalModel
      .aggregate([
        { $group: { _id: '$wasteType', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 },
      ])
      .exec();

    const mostFrequentWasteType =
      aggByWasteType.length > 0 ? aggByWasteType[0]._id : null;

    const avgPerDay =
      disposalsLast30.length > 0 ? disposalsLast30.length / 30 : 0;

    const distinctUsers = await this.disposalModel.distinct('userName').exec();
    const totalUsers = distinctUsers.length;

    const currentTotal = disposalsLast30.length;
    const prevTotal = disposalsPrev30.length;
    let growthPercent = 0;

    if (prevTotal > 0) {
      growthPercent = ((currentTotal - prevTotal) / prevTotal) * 100;
    } else if (currentTotal > 0) {
      growthPercent = 100;
    }

    return {
      topDisposalPoint: topPoint,
      mostFrequentWasteType,
      averageDisposalsPerDayLast30Days: avgPerDay,
      totalUsers,
      totalDisposalPoints: totalPoints,
      totalDisposals,
      growthPercentLast30Days: growthPercent,
    };
  }
}

