import Session from '../models/Session.js';
import Event from '../models/Event.js';

export const getSessions = async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const offset = parseInt(req.query.offset) || 0;

  console.log(`Fetching sessions with limit=${limit} and offset=${offset}`);

  try {

    const total = await Session.countDocuments();
    const sessions = await Session.find()
      .skip(offset)
      .limit(limit)
      .sort({ start_time: -1 });

    res.json({sessions,  total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

export const getSessionDetails = async (req, res) => {
  const { sessionId } = req.params;
  try {
    const session = await Session.findById(sessionId);
    if (!session) return res.status(404).json({ success: false, message: 'Session not found' });

    const events = await Event.find({ session_id: sessionId }).sort({ timestamp: 1 });
    res.json({ session, events });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};


export const trackEvents = async (req, res) => {

  const payload = req.body;
  console.log(payload)
  try {
    let session = await Session.findById(payload.sessionId);
    if (!session) {
      session = new Session({
        _id: payload.sessionId,
        user_agent: req.headers['user-agent'],
        device_info: payload.device_info,
        screen_resolution: payload.screen_resolution,
      });
      const firstEvent = payload.events.find(e => e.type === 2) || payload.events[0];
      if (firstEvent) {
         session.start_time = new Date(firstEvent.timestamp);
      }
      await session.save();
    }
    
    const eventsToInsert = payload.events.map(ev => ({
      session_id: payload.sessionId,
      event: ev,
      timestamp: ev.timestamp
    }));
    
    if (eventsToInsert.length === 0) {
        return res.status(200).json({ success: true, message: "No events to insert" });
    }

    await Event.insertMany(eventsToInsert); 
    
    session.event_count += eventsToInsert.length;
    session.end_time = new Date();
    await session.save();

    return res.json({ success: true });

  } catch (err) {
    console.error("❌ trackEvents error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


export const getSessionReplay = async (req, res) => {
  const { sessionId } = req.params;
  try {
    const docs = await Event.find({ session_id: sessionId }).sort({ timestamp: 1 });
    console.log(`Fetched ${docs} events for session ${sessionId}`);
    const events = docs.map(d => d.event);
    return res.json(events);
    
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

