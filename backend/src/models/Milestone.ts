import mongoose, { Document, Schema } from 'mongoose';

interface IMilestone extends Document {
  userId: string;
  title: string;
  description: string;
  targetDate: Date;
  status: 'pending' | 'in-progress' | 'completed';
  pointsReward: number;
  createdAt: Date;
  updatedAt: Date;
}

const MilestoneSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: String,
    targetDate: Date,
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed'],
      default: 'pending',
    },
    pointsReward: { type: Number, default: 100 },
  },
  {
    timestamps: true,
  }
);

export const Milestone = mongoose.model<IMilestone>('Milestone', MilestoneSchema);
