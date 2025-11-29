import express from 'express';
import { trackEvents, getSessions, getSessionDetails, getSessionReplay } from '../controllers/sessionController.js';
import { trackLimiter, viewerLimiter } from '../security/rateLimiters.js';
import { validateTrackPayload } from '../security/validatePayload.js';

const router = express.Router();

router.post('/track', validateTrackPayload, trackLimiter, trackEvents);
router.get('/', getSessions);
router.get('/:sessionId', viewerLimiter, getSessionDetails);
router.get('/:sessionId/replay', getSessionReplay);

export default router;
