import mongoose, { Document, Schema } from 'mongoose';

export interface IAvatar {
  skinColor: string;
  hairStyle: string;
  hairColor: string;
  topClothing: string;
  bottomClothing: string;
  shoes: string;
  accessories: string[];
}

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  avatar: IAvatar;
  createdAt: Date;
  updatedAt: Date;
}

const AvatarSchema = new Schema<IAvatar>({
  skinColor: { type: String, default: '#FFD1A1' },
  hairStyle: { type: String, default: 'short' },
  hairColor: { type: String, default: '#3D2314' },
  topClothing: { type: String, default: 'tshirt' },
  bottomClothing: { type: String, default: 'jeans' },
  shoes: { type: String, default: 'sneakers' },
  accessories: { type: [String], default: [] }
});

const UserSchema = new Schema<IUser>({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  avatar: {
    type: AvatarSchema,
    default: () => ({})
  }
}, {
  timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);
