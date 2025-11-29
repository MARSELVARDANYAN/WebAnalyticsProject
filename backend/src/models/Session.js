import mongoose from 'mongoose';

const SessionSchema = new mongoose.Schema({
  _id: { type: String }, 
  start_time: { type: Date, default: Date.now },
  end_time: { type: Date },
  event_count: { type: Number, default: 0 },
  user_agent: { type: String },
  device_info: { type: Object },
  screen_resolution: { type: String },
}, { timestamps: true });

export default mongoose.model('Session', SessionSchema);
