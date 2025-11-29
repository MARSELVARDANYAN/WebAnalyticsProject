import { z } from 'zod';

// 1. Schema for an individual rrweb/custom event
export const singleEventSchema = z.object({
  type: z.union([z.number(), z.string()]), 
  timestamp: z.number().optional(),
  data: z.any().optional(),
  name: z.string().optional(), 
});

// 2. Schema for the complete payload (when events are an array)
export const trackingPayloadSchema = z.object({
  sessionId: z.string().min(3).max(100),
  events: z.array(singleEventSchema), 
  device_info: z.any().optional(),
  screen_resolution: z.string().optional(),
});


export function validateTrackPayload(req, res, next) {
  try {
    const body = req.body;
    
    if (body.sessionId && Array.isArray(body.events)) {
      trackingPayloadSchema.parse(body);
      return next();
    }

    // 2. Support for an array of events format (where the body itself is the array)
    if (Array.isArray(body)) {      
      body.forEach((ev) => singleEventSchema.parse(ev));
      return next();
    }

    // 3. Single object payload (e.g., one event)
    singleEventSchema.parse(body);
    return next();
    
  } catch (err) {
    return res.status(400).json({ error: "Invalid tracking payload", details: err.errors || err.message });
  }
}