# Web Analytics & Session Replay Tracker

A full-featured web analytics and session replay system to track user interactions (clicks, scrolls, inputs, navigations) and replay them in a visual player.  
This tracker captures enriched metadata and provides a frontend player to visualize user sessions.

---

## **Features**

- Track **clicks**, **scrolls**, **inputs**, **navigations**, and **custom events**
- Enrich events with DOM information, coordinates, and timestamps
- Replay sessions with a **visual timeline**
- Highlight events with **colored markers** by type
- **Rate limiting** and **bot detection**
- Minified tracker bundle (`tracker.min.js`) for production
- CORS handling and error logging

---

## **Setup Instructions**

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/web-analytics-tracker.git
cd web-analytics-tracker

### 2. Install backend dependencies
cd backend
npm install

### 3. Configure environment
```Create a .env file in backend:
MONGO_URI=your_mongodb_connection_string
PORT=5000

### 4. Start backend
npm run dev

### 5. Build tracker bundle
cd tracker
npm install
npm run build

This will generate tracker.min.js in tracker/dist.

### 6. Include tracker in your website
<script src="http://localhost:5000/tracker/v1/my_app/tracker.js"></script>
<script>
  WebAnalyticsTracker.init({
    endpoint: "http://localhost:5000/api/sessions/track"
  });
</script>



## **Usage Examples**

This section demonstrates how to use the Web Analytics & Session Replay tracking system in a real application. The examples below show how to install the tracking script, capture user activity, send events to the backend, and replay sessions in the viewer UI.


### 1. Embed the Tracking Script

To start tracking user behavior, include the script tag on any front-end page you want to monitor:

<script src="https://your-server.com/tracker/v1/my_app/tracker.js"></script>
<script>
  WebAnalyticsTracker.init({
    endpoint: "https://your-server.com/api/sessions/track"
  });
</script>

The tracker will automatically begin capturing:
Clicks
Scroll behavior
Text input
Page navigations
Visibility changes
Custom events (optional)



### 2. Tracking Automatic Events

Once initialized, the tracker records events automatically.
No additional configuration is needed.

Examples of what gets captured by default:

Clicks
{
  "type": "click",
  "timestamp": 1689001233000,
  "meta": {
    "tag": "BUTTON",
    "id": "submit",
    "text": "Submit"
  }
}

Scroll Depth
{
  "type": "scroll",
  "depth": 62,
  "direction": "down",
  "timestamp": 1689001234150
}

Inputs
{
  "type": "input",
  "value": "john.doe@gmail.com",
  "target": "input[type=email]"
}


### 3. Sending Batched Events to the Server

The tracker automatically batches events and sends them to:
POST /api/sessions/track
You don’t need to manually send anything — batching and retry logic is built-in.

Example request payload:
{
  "session_id": "abc123",
  "events": [
    {
      "type": "click",
      "timestamp": 1689001233000,
      "data": { ... }
    },
    {
      "type": "scroll",
      "timestamp": 1689001234100,
      "data": { ... }
    }
  ]
}


### 4. Fetching Session List

To display all recorded sessions:
GET /api/sessions?limit=10&offset=0

Example response:
{
  "total": 53,
  "sessions": [
    {
      "_id": "abc123",
      "start_time": "2025-01-12T10:30:00Z",
      "event_count": 182,
      "device_info": {
        "platform": "Linux",
        "browser": "Chrome"
      }
    }
  ]
}


### 5. Fetching Session Details

To fetch metadata about a single session:
GET /api/sessions/:sessionId

Example:
{
  "_id": "abc123",
  "start_time": "...",
  "device_info": {
    "platform": "Linux",
    "browser": "Chrome"
  }
}


### 6. Replay a Full Session

To load all events for playback:
GET /api/sessions/:sessionId/replay

The frontend replay UI uses rrweb-player to render:
import rrwebPlayer from "rrweb-player";

new rrwebPlayer({
  target: document.getElementById("player"),
  props: {
    events: replayEvents
  }
});


### 7. Using Custom Events (Optional)

Your application can manually send custom events:

WebAnalyticsTracker.emitCustomEvent("add_to_cart", {
  product_id: 123,
  price: 49.99
});

Example recorded event:
{
  "type": "custom",
  "name": "add_to_cart",
  "timestamp": 1689001235000,
  "data": {
    "product_id": 123,
    "price": 49.99
  }
}

