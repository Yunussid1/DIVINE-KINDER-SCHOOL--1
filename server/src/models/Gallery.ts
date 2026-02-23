/**
 * Gallery Image Model
 * 
 * Stores gallery images for the school website.
 * Includes metadata, categories, and display ordering.
 */

import mongoose, { Document, Schema } from 'mongoose';

/**
 * Gallery image document interface
 */
export interface IGallery extends Document {
  title: string;
  description?: string;
  imageUrl: string;
  thumbnailUrl?: string;
  category: 'Events' | 'Activities' | 'Classroom' | 'Facilities' | 'Sports' | 'Arts' | 'Other';
  tags: string[];
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
  uploadedBy: string; // Admin user ID
  fileSize: number; // In bytes
  dimensions?: {
    width: number;
    height: number;
  };
  altText: string; // For accessibility
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Gallery image schema
 */
const gallerySchema = new Schema<IGallery>(
  {
    title: {
      type: String,
      required: [true, 'Image title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    thumbnailUrl: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Events', 'Activities', 'Classroom', 'Facilities', 'Sports', 'Arts', 'Other'],
      default: 'Other',
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: function(tags: string[]) {
          return tags.length <= 10;
        },
        message: 'Maximum 10 tags allowed per image',
      },
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },
    fileSize: {
      type: Number,
      required: true,
    },
    dimensions: {
      width: {
        type: Number,
      },
      height: {
        type: Number,
      },
    },
    altText: {
      type: String,
      required: [true, 'Alt text is required for accessibility'],
      trim: true,
      maxlength: [200, 'Alt text cannot exceed 200 characters'],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

/**
 * Indexes for better query performance
 */
gallerySchema.index({ category: 1 });
gallerySchema.index({ isFeatured: 1 });
gallerySchema.index({ isActive: 1 });
gallerySchema.index({ displayOrder: 1 });
gallerySchema.index({ createdAt: -1 });
gallerySchema.index({ tags: 1 });

/**
 * Compound index for optimized queries
 */
gallerySchema.index({ category: 1, isActive: 1, displayOrder: 1 });

/**
 * Pre-save middleware to set default alt text if not provided
 */
gallerySchema.pre('save', function(next) {
  if (!this.altText && this.title) {
    this.altText = this.title;
  }
  next();
});

/**
 * Static method: Get all active images
 */
gallerySchema.statics.getActiveImages = function(category?: string) {
  const query: any = { isActive: true };
  
  if (category) {
    query.category = category;
  }
  
  return this.find(query)
    .sort({ displayOrder: 1, createdAt: -1 })
    .select('-__v');
};

/**
 * Static method: Get featured images
 */
gallerySchema.statics.getFeaturedImages = function(limit = 6) {
  return this.find({ isActive: true, isFeatured: true })
    .sort({ displayOrder: 1, createdAt: -1 })
    .limit(limit)
    .select('-__v');
};

/**
 * Static method: Get images by category
 */
gallerySchema.statics.getByCategory = function(category: string, limit?: number) {
  const query = this.find({ isActive: true, category })
    .sort({ displayOrder: 1, createdAt: -1 })
    .select('-__v');
  
  if (limit) {
    query.limit(limit);
  }
  
  return query;
};

/**
 * Static method: Search images by tags or title
 */
gallerySchema.statics.search = function(query: string) {
  const searchRegex = new RegExp(query, 'i');
  
  return this.find({
    isActive: true,
    $or: [
      { title: searchRegex },
      { description: searchRegex },
      { tags: searchRegex },
    ],
  })
    .sort({ displayOrder: 1, createdAt: -1 })
    .select('-__v');
};

/**
 * Static method: Get all categories with counts
 */
gallerySchema.statics.getCategoriesWithCounts = async function() {
  const result = await this.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  
  return result.map((item: any) => ({
    category: item._id,
    count: item.count,
  }));
};

/**
 * Static method: Get gallery statistics
 */
gallerySchema.statics.getStatistics = async function() {
  const total = await this.countDocuments();
  const active = await this.countDocuments({ isActive: true });
  const featured = await this.countDocuments({ isActive: true, isFeatured: true });
  
  const byCategory = await this.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: '$category', count: { $sum: 1 } } }
  ]);
  
  return {
    total,
    active,
    inactive: total - active,
    featured,
    byCategory: Object.fromEntries(byCategory.map((c: any) => [c._id, c.count])),
  };
};

// Create and export the model
const Gallery = mongoose.model<IGallery>('Gallery', gallerySchema);

export default Gallery;
