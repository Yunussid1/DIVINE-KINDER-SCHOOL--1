/**
 * Contact Message Model
 * 
 * Stores contact form submissions from website visitors.
 * Includes validation, timestamps, and read status tracking.
 */

import mongoose, { Document, Schema } from 'mongoose';

/**
 * Contact message document interface
 */
export interface IContact extends Document {
  // Contact Information
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  
  // Status Tracking
  isRead: boolean;
  isReplied: boolean;
  repliedAt?: Date;
  repliedBy?: string; // Admin user ID
  adminNotes?: string;
  
  // Metadata
  ipAddress?: string;
  userAgent?: string;
  source?: string;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Contact message schema
 */
const contactSchema = new Schema<IContact>(
  {
    // Contact Information
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
      match: [/^[6-9]\d{9}$/, 'Please provide a valid 10-digit Indian mobile number'],
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
      minlength: [3, 'Subject must be at least 3 characters'],
      maxlength: [200, 'Subject cannot exceed 200 characters'],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters'],
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
    },
    
    // Status Tracking
    isRead: {
      type: Boolean,
      default: false,
    },
    isReplied: {
      type: Boolean,
      default: false,
    },
    repliedAt: {
      type: Date,
    },
    repliedBy: {
      type: Schema.Types.ObjectId,
      ref: 'Admin',
    },
    adminNotes: {
      type: String,
      maxlength: [1000, 'Admin notes cannot exceed 1000 characters'],
    },
    
    // Metadata
    ipAddress: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    source: {
      type: String,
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
contactSchema.index({ email: 1 });
contactSchema.index({ isRead: 1 });
contactSchema.index({ isReplied: 1 });
contactSchema.index({ createdAt: -1 });

/**
 * Pre-save middleware to sanitize data
 */
contactSchema.pre('save', function(next) {
  if (this.name) this.name = this.name.trim();
  if (this.email) this.email = this.email.toLowerCase().trim();
  if (this.subject) this.subject = this.subject.trim();
  
  next();
});

/**
 * Method to mark message as read
 */
contactSchema.methods.markAsRead = async function() {
  this.isRead = true;
  return this.save();
};

/**
 * Method to mark message as replied
 */
contactSchema.methods.markAsReplied = async function(adminId: string) {
  this.isReplied = true;
  this.repliedAt = new Date();
  this.repliedBy = adminId;
  return this.save();
};

/**
 * Static method to get unread count
 */
contactSchema.statics.getUnreadCount = function() {
  return this.countDocuments({ isRead: false });
};

/**
 * Static method to get statistics
 */
contactSchema.statics.getStatistics = async function() {
  const total = await this.countDocuments();
  const unread = await this.countDocuments({ isRead: false });
  const replied = await this.countDocuments({ isReplied: true });
  
  // Messages per day (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const last7Days = await this.aggregate([
    {
      $match: {
        createdAt: { $gte: sevenDaysAgo }
      }
    },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
          day: { $dayOfMonth: '$createdAt' }
        },
        count: { $sum: 1 }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 }
    }
  ]);
  
  return {
    total,
    unread,
    replied,
    replyRate: total > 0 ? ((replied / total) * 100).toFixed(2) : 0,
    last7Days: last7Days.map((day: any) => ({
      date: new Date(day._id.year, day._id.month - 1, day._id.day),
      count: day.count
    }))
  };
};

// Create and export the model
const Contact = mongoose.model<IContact>('Contact', contactSchema);

export default Contact;
