// update-profile.dto.ts
import { IsOptional, IsString, IsArray, IsEnum, IsBoolean } from 'class-validator';
import { StudyProgram } from '../schemas/user.schema';

export class UpdateProfileDto {
    @IsOptional()
    @IsString()
    firstName?: string;

    @IsOptional()
    @IsString()
    lastName?: string;

    @IsOptional()
    @IsString()
    bio?: string;

    @IsOptional()
    @IsString()
    profilePictureUrl?: string;

    @IsOptional()
    @IsString()
    degreeLevel?: 'B.Sc.' | 'M.Sc.';

    @IsOptional()
    @IsBoolean()
    dualDegree?: boolean;

    @IsOptional()
    @IsArray()
    @IsEnum(StudyProgram, { each: true })
    studyPrograms?: StudyProgram[];
}