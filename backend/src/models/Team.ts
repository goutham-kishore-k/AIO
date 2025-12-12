import mongoose, { Document, Schema } from 'mongoose';

interface ITeam extends Document {
  name: string;
  description: string;
  leaderId: string;
  members: string[];
  createdAt: Date;
  updatedAt: Date;
}

const TeamSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: String,
    leaderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  },
  {
    timestamps: true,
  }
);

export const Team = mongoose.model<ITeam>('Team', TeamSchema);
