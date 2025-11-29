import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
  session_id: { type: String, required: true },
  event: { type: Object, required: true }, 
  timestamp: { type: Number, required: true }
});


EventSchema.index({ session_id: 1 });
EventSchema.index({ rrweb_timestamp: 1 }); 
EventSchema.index({ rrweb_type: 1, session_id: 1 }); 

export default mongoose.model('Event', EventSchema);