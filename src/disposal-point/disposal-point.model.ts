import * as mongoose from 'mongoose';

export const DisposalPointSchema = new mongoose.Schema({
  name: { type: String, required: true },
  neighborhood: { type: String, required: true },
  placeType: { type: String, required: true },
  wasteCategories: { type: [String], required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
});

export interface DisposalPoint {
  id: string;
  name: string;
  neighborhood: string;
  placeType: string;
  wasteCategories: string[];
  latitude: number;
  longitude: number;
}
