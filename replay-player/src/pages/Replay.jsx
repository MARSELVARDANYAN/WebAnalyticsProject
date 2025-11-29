// Replay.jsx
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { fetchSessionReplay } from "../api/api";
import PlayerControls from "../components/PlayerControls/PlayerControls";
import EventTimeline from "../components/EventTimeline/EventTimeline";
import EventDetails from "../components/EventDetails/EventDetails";
import DOMPlayer from "../components/DOMPlayer/DOMPlayer";
import { EventType } from "rrweb";

const Replay = () => {
  const { sessionId } = useParams();
  const [events, setEvents] = useState([]);
  const [domEvents, setDomEvents] = useState([]);
  const [currentEventIndex, setCurrentEventIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    fetchSessionReplay(sessionId).then((allEvents) => {
      setDomEvents(allEvents);

      const filtered = allEvents.filter((e) => {
        return e.type === EventType.Custom;
      });

      const mapped = filtered.map((e) => {
        let event_type = "";

        if (e.name === "click") event_type = "click";
        else if (e.name === "scroll") event_type = "scroll";
        else if (e.name === "input") event_type = "input";
        else if (e.name === "navigation") event_type = "navigation";
        else if (e.name === "visibility") event_type = "visibility";
        else if (e.name === "network") event_type = "network";
        else if (e.name === "error") event_type = "error";

        return { ...e, event_type };
      });

      setEvents(mapped);
    });
  }, [sessionId]);

  // Play / Pause logic
  useEffect(() => {
    if (isPlaying && events.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentEventIndex((prev) => {
          if (prev >= events.length - 1) {
            clearInterval(intervalRef.current);
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 500);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, events]);

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);
  const handleSeek = (percent) => {
    if (!events || events.length === 0) return;
    const idx = Math.floor((percent / 100) * (events.length - 1));
    setCurrentEventIndex(idx);
  };

  const currentEvent = events[currentEventIndex] || null;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        gap: 20,
        width: "100%",
      }}
    >
      <DOMPlayer events={domEvents} />
      <div className="w-full bg-white rounded-xl p-6 shadow-lg border border-gray-200">
        <PlayerControls
          onPlay={handlePlay}
          onPause={handlePause}
          onSeek={handleSeek}
          currentIndex={currentEventIndex}
          totalEvents={events.length}
        />

        <EventTimeline
          events={events}
          currentEventIndex={currentEventIndex}
          onSelect={setCurrentEventIndex}
        />

        <EventDetails event={currentEvent} />
      </div>
    </div>
  );
};

export default Replay;
