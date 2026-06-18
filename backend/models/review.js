import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  code: { type: String, required: true },
  analysis: {
    workingBefore: { type: Number, default: 50 }, // Score out of 100
    workingAfter: { type: Number, default: 90 },
    problem: { type: String, required: true },
    solution: { type: String, required: true }
  }
}, { timestamps: true });

export default mongoose.model('Review', reviewSchema);