/**
 * Admin User Model
 * 
 * Stores administrator accounts for the school website.
 * Includes password hashing, role management, and authentication.
 */

import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * Admin user document interface
 */
export interface IAdmin extends Document {
  name: string;
  email: string;
  password: string;
  role: 'super-admin' | 'admin' | 'staff';
  isActive: boolean;
  lastLogin?: Date;
  loginCount: number;
  createdAt: Date;
  updatedAt: Date;
  
  // Instance methods
  comparePassword(candidatePassword: string): Promise<boolean>;
  markAsLoggedIn(): Promise<void>;
}

/**
 * Admin user schema
 */
const adminSchema = new Schema<IAdmin>(
  {
    name: {
      type: String,
      required: [true, 'Admin name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, // Don't include password in queries by default
    },
    role: {
      type: String,
      enum: ['super-admin', 'admin', 'staff'],
      default: 'admin',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
    },
    loginCount: {
      type: Number,
      default: 0,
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
adminSchema.index({ email: 1 });
adminSchema.index({ role: 1 });
adminSchema.index({ isActive: 1 });

/**
 * Pre-save middleware to hash password
 * Only hashes password if it's new or modified
 */
adminSchema.pre('save', async function(next) {
  // Only hash password if it's modified or new
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    // Generate salt and hash password
    const salt = await bcrypt.genSalt(12); // 12 rounds for production security
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

/**
 * Instance method: Compare candidate password with stored hash
 */
adminSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    console.error('Error comparing passwords:', error);
    return false;
  }
};

/**
 * Instance method: Mark admin as logged in
 * Updates last login timestamp and increments login count
 */
adminSchema.methods.markAsLoggedIn = async function() {
  this.lastLogin = new Date();
  this.loginCount += 1;
  return this.save();
};

/**
 * Static method: Find admin by email and include password
 * By default, password is excluded from queries
 */
adminSchema.statics.findByEmailWithPassword = function(email: string) {
  return this.findOne({ email }).select('+password');
};

/**
 * Static method: Create initial super admin
 * Used for first-time setup
 */
adminSchema.statics.createInitialAdmin = async function(
  name: string,
  email: string,
  password: string
) {
  const existingAdmin = await this.countDocuments();
  
  if (existingAdmin > 0) {
    throw new Error('An admin already exists. Use the admin panel to create additional users.');
  }
  
  const admin = await this.create({
    name,
    email,
    password,
    role: 'super-admin',
    isActive: true,
  });
  
  return admin;
};

/**
 * Static method: Get all active admins
 */
adminSchema.statics.getActiveAdmins = function() {
  return this.find({ isActive: true }).select('-password');
};

/**
 * Static method: Get admin statistics
 */
adminSchema.statics.getStatistics = async function() {
  const total = await this.countDocuments();
  const active = await this.countDocuments({ isActive: true });
  const byRole = await this.aggregate([
    { $group: { _id: '$role', count: { $sum: 1 } } }
  ]);
  
  return {
    total,
    active,
    inactive: total - active,
    byRole: Object.fromEntries(byRole.map((r: any) => [r._id, r.count])),
  };
};

// Create and export the model
const Admin = mongoose.model<IAdmin>('Admin', adminSchema);

export default Admin;
