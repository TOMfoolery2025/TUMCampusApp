import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

const CAMPUS_ID_REGEX = /^[0-9]{2}[A-Za-z][0-9]{7}$/;

// Same labels as on the screen
export enum StudyProgram {
    MDS = 'Management & Data Science',
    IE = 'Information Engineering',
    MANAGEMENT = 'Management',
    MDT = 'Management & Digital Technology',
    BUSINESS_INFORMATICS = 'Business Informatics',
    COMPUTER_SCIENCE = 'Computer Science',
    DATA_SCIENCE = 'Data Science',
    AI = 'Artificial Intelligence',
    SOFTWARE_ENGINEERING = 'Software Engineering',
    ELECTRICAL_ENGINEERING = 'Electrical Engineering',
    MECHANICAL_ENGINEERING = 'Mechanical Engineering',
    CIVIL_ENGINEERING = 'Civil Engineering',
    INDUSTRIAL_ENGINEERING = 'Industrial Engineering',
    ECONOMICS = 'Economics',
    BUSINESS_ADMINISTRATION = 'Business Administration',
    PSYCHOLOGY = 'Psychology',
    MATHEMATICS = 'Mathematics',
    PHYSICS = 'Physics',
    CHEMISTRY = 'Chemistry',
    BIOLOGY = 'Biology',
    MEDICINE = 'Medicine',
    ARCHITECTURE = 'Architecture',
    DESIGN = 'Design',
    LAW = 'Law',
    OTHER = 'Other',
}

@Schema({ timestamps: true })
export class User {
    @Prop({
        required: true,
        unique: true,
        match: CAMPUS_ID_REGEX,
    })
    campusId: string;

    @Prop({ required: true })
    firstName: string;

    @Prop({ required: true })
    lastName: string;

    @Prop({ required: true })
    passwordHash: string;

    @Prop()
    profilePictureUrl?: string;

    @Prop({ default: '' })
    bio: string;

    // NEW: degree level stored exactly as on the screen
    @Prop({
        type: String,
        enum: ['B.Sc.', 'M.Sc.'],
        default: null,
    })
    degreeLevel: string | null;

    // NEW: dual degree boolean
    @Prop({ default: false })
    dualDegree: boolean;

    // Study programs in the same format as the screen
    @Prop({
        type: [String],
        enum: Object.values(StudyProgram),
        default: [],
    })
    studyPrograms: StudyProgram[];
}

export const UserSchema = SchemaFactory.createForClass(User);