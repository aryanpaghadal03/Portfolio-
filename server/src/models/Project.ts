import mongoose, { Document, Schema } from 'mongoose';

export type ProjectCategory = 'web' | 'mobile' | 'desktop' | 'api' | 'other';

export interface IProject extends Document {
  title: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  category: ProjectCategory;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
  images?: string[];
  featured: boolean;
  order: number;
  startDate?: Date;
  endDate?: Date;
  isOngoing: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
      maxlength: [260, 'Short description cannot exceed 260 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    technologies: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      enum: ['web', 'mobile', 'desktop', 'api', 'other'],
      default: 'web',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    images: {
      type: [String],
      default: [],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    startDate: {
      type: Date,
    },
    endDate: {
      type: Date,
    },
    isOngoing: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ featured: -1, order: 1, createdAt: -1 });
projectSchema.index({ category: 1 });
projectSchema.index({ title: 'text', description: 'text', shortDescription: 'text' });

export const Project = mongoose.model<IProject>('Project', projectSchema);
