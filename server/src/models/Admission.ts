/**
 * Admission Enquiry Model
 * 
 * Stores admission enquiries from parents interested in enrolling their children.
 * Includes validation, timestamps, and status tracking.
 */

import mongoose, { Document, Schema } from 'mongoose';

/**
 * Admission enquiry document interface
 */
export interface IAdmission extends Document {
  // Child Information
  childName: string;
  childAge: number;
  childGender: 'Male' | 'Female' | 'Other';
  dateOfBirth: Date;
  
  // Parent/Guardian Information
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  alternatePhone?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  
  // Admission Details
  interestedGrade: string;
  academicYear: string;
  previousSchool?: string;
  howDidYouHear: 'Website' | 'Social Media' | 'Reference' | 'Walk-in' | 'Advertisement' | 'Other';
  referenceName?: string;
  
  // Additional Information
  siblingsInSchool: boolean;
  siblingNames?: string[];
  specialNeeds?: string;
  message?: string;
  
  // Status Tracking
  status: 'New' | 'Contacted' | 'Visit Scheduled' | 'Admitted' | 'Not Interested' | 'Follow-up Required';
  assignedTo?: string; // Admin user ID
  notes?: string;
  
  // Metadata
  ipAddress?: string;
  userAgent?: string;
  source?: string; // UTM parameters
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Admission enquiry schema
 */
const admissionSchema = new Schema<IAdmission>(
  {
    // Child Information
    childName: {
      type: String,
      required: [true, 'Child name is required'],
      trim: true,
      minlength: [2, 'Child name must be at least 2 characters'],
      maxlength: [100, 'Child name cannot exceed 100 characters'],
    },
    childAge: {
      type: Number,
      required: [true, 'Child age is required'],
      min: [2, 'Child must be at least 2 years old'],
      max: [15, 'Child cannot be older than 15 years'],
    },
    childGender: {
      type: String,
      required: [true, 'Child gender is required'],
      enum: ['Male', 'Female', 'Other'],
    },
    dateOfBirth: {
      type: Date,
      required: [true, 'Date of birth is required'],
      validate: {
        validator: function(value: Date) {
          const today = new Date();
          const age = today.getFullYear() - value.getFullYear();
          return age >= 2 && age <= 15;
        },
        message: 'Child must be between 2 and 15 years old',
      },
    },
    
    // Parent/Guardian Information
    parentName: {
      type: String,
      required: [true, 'Parent name is required'],
      trim: true,
      minlength: [2, 'Parent name must be at least 2 characters'],
      maxlength: [100, 'Parent name cannot exceed 100 characters'],
    },
    parentEmail: {
      type: String,
      required: [true, 'Parent email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    parentPhone: {
      type: String,
      required: [true, 'Parent phone number is required'],
      trim: true,
      match: [/^[6-9]\d{9}$/, 'Please provide a valid 10-digit Indian mobile number'],
    },
    alternatePhone: {
      type: String,
      trim: true,
      match: [/^[6-9]\d{9}$/, 'Please provide a valid 10-digit Indian mobile number'],
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
      maxlength: [500, 'Address cannot exceed 500 characters'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
      default: 'Uttar Pradesh',
    },
    pincode: {
      type: String,
      required: [true, 'Pincode is required'],
      trim: true,
      match: [/^\d{6}$/, 'Please provide a valid 6-digit pincode'],
    },
    
    // Admission Details
    interestedGrade: {
      type: String,
      required: [true, 'Interested grade is required'],
      enum: ['Play Group', 'Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'],
    },
    academicYear: {
      type: String,
      required: [true, 'Academic year is required'],
      match: [/^\d{4}-\d{2}$/, 'Please provide academic year in format YYYY-YY (e.g., 2025-26)'],
    },
    previousSchool: {
      type: String,
      trim: true,
    },
    howDidYouHear: {
      type: String,
      required: [true, 'Please tell us how you heard about us'],
      enum: ['Website', 'Social Media', 'Reference', 'Walk-in', 'Advertisement', 'Other'],
    },
    referenceName: {
      type: String,
      trim: true,
    },
    
    // Additional Information
    siblingsInSchool: {
      type: Boolean,
      default: false,
    },
    siblingNames: {
      type: [String],
      default: [],
    },
    specialNeeds: {
      type: String,
      trim: true,
      maxlength: [500, 'Special needs description cannot exceed 500 characters'],
    },
    message: {
      type: String,
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
    },
    
    // Status Tracking
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Visit Scheduled', 'Admitted', 'Not Interested', 'Follow-up Required'],
      default: 'New',
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: 'Admin',
    },
    notes: {
      type: String,
      maxlength: [2000, 'Notes cannot exceed 2000 characters'],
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
    timestamps: true, // Automatically adds createdAt and updatedAt
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

/**
 * Indexes for better query performance
 */
admissionSchema.index({ parentEmail: 1 });
admissionSchema.index({ parentPhone: 1 });
admissionSchema.index({ status: 1 });
admissionSchema.index({ interestedGrade: 1 });
admissionSchema.index({ academicYear: 1 });
admissionSchema.index({ createdAt: -1 });

/**
 * Virtual for child's current age
 */
admissionSchema.virtual('currentAge').get(function() {
  const today = new Date();
  const birthDate = this.dateOfBirth;
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
});

/**
 * Pre-save middleware to sanitize data
 */
admissionSchema.pre('save', function(next) {
  // Trim string fields
  if (this.childName) this.childName = this.childName.trim();
  if (this.parentName) this.parentName = this.parentName.trim();
  if (this.parentEmail) this.parentEmail = this.parentEmail.toLowerCase().trim();
  
  next();
});

/**
 * Static method to find admissions by academic year
 */
admissionSchema.statics.findByAcademicYear = function(academicYear: string) {
  return this.find({ academicYear });
};

/**
 * Static method to get admission statistics
 */
admissionSchema.statics.getStatistics = async function(academicYear?: string) {
  const query = academicYear ? { academicYear } : {};
  
  const total = await this.countDocuments(query);
  const byStatus = await this.aggregate([
    { $match: query },
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);
  
  const byGrade = await this.aggregate([
    { $match: query },
    { $group: { _id: '$interestedGrade', count: { $sum: 1 } } }
  ]);
  
  return {
    total,
    byStatus: Object.fromEntries(byStatus.map((s: any) => [s._id, s.count])),
    byGrade: Object.fromEntries(byGrade.map((g: any) => [g._id, g.count])),
  };
};

// Create and export the model
const Admission = mongoose.model<IAdmission>('Admission', admissionSchema);

export default Admission;
