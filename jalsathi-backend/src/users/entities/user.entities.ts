import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

export const JALSATHI_ROLES = ['resident', 'repair', 'admin'] as const;
export type JalSathiRole = (typeof JALSATHI_ROLES)[number];

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, trim: true, lowercase: true })
  email: string;

  @Prop({ required: true, unique: true, trim: true, lowercase: true })
  username: string;

  @Prop({ required: true, select: false })
  password: string;

  @Prop({ required: true, trim: true })
  phoneNumber: string;

  @Prop({ default: 'default-profile.png' })
  profilePicture: string;

  @Prop({ enum: JALSATHI_ROLES, default: 'resident' })
  role: JalSathiRole;
}

export const UserSchema = SchemaFactory.createForClass(User);

