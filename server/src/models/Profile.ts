import mongoose, { Document, Schema } from 'mongoose';

export interface IProfileStat {
  value: string;
  label: string;
  icon: string;
}

export interface IServiceArea {
  title: string;
  description: string;
  icon: string;
}

export interface IEducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface ICertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface IProfile extends Document {
  name: string;
  initials: string;
  headline: string;
  roles: string[];
  tagline: string;
  availabilityText: string;
  bio: string[];
  currentFocus: string;
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl?: string;
  resumeUrl: string;
  heroTechStack: string[];
  stats: IProfileStat[];
  whatIDo: IServiceArea[];
  education: IEducationItem[];
  certifications: ICertificationItem[];
  createdAt: Date;
  updatedAt: Date;
}

const profileSchema = new Schema<IProfile>(
  {
    name: { type: String, required: true, trim: true },
    initials: { type: String, required: true, trim: true },
    headline: { type: String, required: true, trim: true },
    roles: { type: [String], default: [] },
    tagline: { type: String, required: true, trim: true },
    availabilityText: { type: String, default: 'Available for opportunities' },
    bio: { type: [String], default: [] },
    currentFocus: { type: String, default: '' },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    githubUrl: { type: String, default: '' },
    linkedinUrl: { type: String, default: '' },
    twitterUrl: { type: String, default: '' },
    resumeUrl: { type: String, default: '/resume.pdf' },
    heroTechStack: { type: [String], default: [] },
    stats: [
      {
        value: { type: String, required: true },
        label: { type: String, required: true },
        icon: { type: String, default: 'code' },
      },
    ],
    whatIDo: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        icon: { type: String, default: 'code' },
      },
    ],
    education: [
      {
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        period: { type: String, required: true },
        detail: { type: String, default: '' },
      },
    ],
    certifications: [
      {
        title: { type: String, required: true },
        issuer: { type: String, required: true },
        year: { type: String, required: true },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Profile = mongoose.model<IProfile>('Profile', profileSchema);
