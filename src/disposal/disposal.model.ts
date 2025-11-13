import * as mongoose from 'mongoose';

export const DisposalSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  pointId: { type: mongoose.Types.ObjectId, ref: 'DisposalPoint', required: true },
  wasteType: { type: String, required: true },
  disposalDate: { type: Date, required: true },
});

export interface Disposal {
  id: string;
  userName: string;
  pointId: string;
  wasteType: string;
  disposalDate: Date;
}
