import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { User, UserDocument } from './schemas/user.schema';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class AuthService {
  constructor(
    // 👇 This token is created by MongooseModule.forFeature in AuthModule
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
  ) {}

  // 🔹 Helper: strip "Bearer " and verify JWT
  private extractTokenFromHeader(authHeader: string): string {
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header missing');
    }
    if (authHeader.startsWith('Bearer ')) {
      return authHeader.slice(7);
    }
    return authHeader;
  }

  private async getUserFromAuthHeader(authHeader: string): Promise<UserDocument> {
    const token = this.extractTokenFromHeader(authHeader);
    const payload = this.jwtService.verify(token);
    const user = await this.userModel.findById(payload.sub).exec();

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }

    private buildPublicUser(user: UserDocument) {
        return {
            id: user._id,
            campusId: user.campusId,
            firstName: user.firstName,
            lastName: user.lastName,
            fullName: `${user.firstName} ${user.lastName}`,
            bio: user.bio ?? '',
            profilePictureUrl: user.profilePictureUrl ?? null,
            degreeLevel: user.degreeLevel ?? null,
            dualDegree: user.dualDegree ?? false,
            studyPrograms: user.studyPrograms ?? [],
        };
    }

    async signup(signupDto: SignupDto) {
        const { campusId, firstName, lastName, password } = signupDto;

        const existing = await this.userModel.findOne({ campusId }).exec();
        if (existing) {
            throw new BadRequestException('Campus ID already registered');
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await this.userModel.create({
            campusId,
            firstName,
            lastName,
            passwordHash,
            bio: '',
            profilePictureUrl: null,
            degreeLevel: null,
            dualDegree: false,
            studyPrograms: [],
        });

        const token = this.createToken(user);

        return {
            message: 'Signup successful',
            token,
            user: this.buildPublicUser(user),
        };
    }

  async login(loginDto: LoginDto) {
    const { firstName, lastName, password } = loginDto;

    const user = await this.userModel.findOne({ firstName, lastName }).exec();
    if (!user) {
      throw new UnauthorizedException('Invalid name or password');
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Invalid name or password');
    }

    const token = this.createToken(user);

    return {
      message: 'Login successful',
      token,
      user: this.buildPublicUser(user),

    };
  }

  async getMeFromToken(token: string) {
    try {
      // Remove "Bearer " prefix if present
      if (token.startsWith('Bearer ')) {
        token = token.slice(7);
      }

      const payload = this.jwtService.verify(token);
      const userId = payload.sub;

      const user = await this.userModel.findById(userId).exec();
      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      return this.buildPublicUser(user);
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  private createToken(user: UserDocument) {
    const payload = {
      sub: user._id.toString(),
      campusId: user.campusId,
      name: `${user.firstName} ${user.lastName}`,
    };

    return this.jwtService.sign(payload);
  }

    async updateProfile(authHeader: string, dto: UpdateProfileDto) {
        const user = await this.getUserFromAuthHeader(authHeader);

        if (dto.firstName !== undefined) {
            user.firstName = dto.firstName;
        }
        if (dto.lastName !== undefined) {
            user.lastName = dto.lastName;
        }
        if (dto.bio !== undefined) {
            user.bio = dto.bio;
        }
        if (dto.profilePictureUrl !== undefined) {
            user.profilePictureUrl = dto.profilePictureUrl;
        }
        if (dto.degreeLevel !== undefined) {
            user.degreeLevel = dto.degreeLevel as any; // "B.Sc." | "M.Sc."
        }
        if (dto.dualDegree !== undefined) {
            user.dualDegree = dto.dualDegree;
        }
        if (dto.studyPrograms !== undefined) {
            user.studyPrograms = dto.studyPrograms as any; // same labels as screen
        }

        await user.save();

        return this.buildPublicUser(user);
    }
}
