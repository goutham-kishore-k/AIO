import mongoose, { Document, Schema } from 'mongoose';

interface IUser extends Document {
  username: string;
  email: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  auth0Id?: string; // Auth0 subject ID
  displayName?: string;
  avatar?: string;
  profilePicture?: string;
  coverPhoto?: string;
  bio?: string;
  location?: string;
  friends?: mongoose.Types.ObjectId[];
  preferences?: {
    favoriteGenres: string[];
    favoriteMovies: string[];
    favoriteShows: string[];
    favoriteMusic: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: false }, // Optional for Auth0 users
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    auth0Id: { type: String, unique: true, sparse: true }, // Auth0 subject ID
    displayName: String,
    avatar: String,
    profilePicture: String,
    coverPhoto: String,
    bio: String,
    location: String,
    friends: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    preferences: {
      favoriteGenres: [String],
      favoriteMovies: [String],
      favoriteShows: [String],
      favoriteMusic: [String]
    }
  },
  {
    timestamps: true,
  }
);

export const User = mongoose.model<IUser>('User', UserSchema);
