import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User, type UserDocument } from './entities/user.entities.js';
import { CreateUserDto } from './dto/create-user.dto.js';

const MONGO_DUPLICATE_KEY = 11000;

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const { confirmPassword, ...userData } = createUserDto;

    if (userData.password !== confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    const email = userData.email.toLowerCase();
    const username = userData.username.toLowerCase();

    const existingUser = await this.userModel
      .findOne({ $or: [{ email }, { username }] })
      .exec();
    if (existingUser) {
      throw new ConflictException(
        existingUser.email === email
          ? 'Email is already registered'
          : 'Username is already taken',
      );
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    try {
      const newUser = await this.userModel.create({
        ...userData,
        email,
        username,
        password: hashedPassword,
      });

      const { password: _password, ...safeUser } = newUser.toObject();
      return safeUser;
    } catch (error) {
      // Two sign-ups with the same email or username at the same moment.
      if ((error as { code?: number }).code === MONGO_DUPLICATE_KEY) {
        throw new ConflictException('Email or username is already taken');
      }
      throw error;
    }
  }
}
