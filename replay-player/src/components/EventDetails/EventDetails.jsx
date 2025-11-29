import { useState } from "react";

const EventDetails = ({ event }) => {
  const [showJson, setShowJson] = useState(false);

  if (!event)
    return <div className="text-gray-500 text-sm mt-3">Select an event</div>;

  return (
    <div className="mt-4 bg-white shadow-lg border border-gray-200 rounded-xl p-6">
      <h4 className="text-lg font-semibold mb-3 text-gray-700">
        Event Details
      </h4>
      <div className="space-y-1 text-sm text-gray-700">
        <p>
          <span className="font-medium">Type:</span> {event.event_type}
        </p>
        <p>
          <span className="font-medium">Time:</span>{" "}
          {new Date(event.timestamp).toLocaleString()}
        </p>
        {event.event_type === "click" && (
          <p>
            <span className="font-medium">Target:</span>{" "}
            {event.data?.enriched_meta?.tag || "Unknown"}
          </p>
        )}
      </div>

      <button
        onClick={() => setShowJson((prev) => !prev)}
        className="mt-4 bg-gray-800 hover:bg-gray-700 transition text-white text-sm px-4 py-2 rounded-md"
      >
        {showJson ? "Hide JSON" : "Show JSON"}
      </button>

      {showJson && (
        <pre className="mt-4 bg-black text-green-300 text-xs p-4 rounded-lg overflow-auto max-h-64">
          {JSON.stringify(event, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default EventDetails;
