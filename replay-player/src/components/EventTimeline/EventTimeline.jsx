const EventTimeline = ({ events, currentEventIndex, onSelect }) => {
  return (
    <div className="flex items-end gap-[5px] mt-2 w-full overflow-x-auto py-2">
      {events.map((e, idx) => {
        let color = "bg-gray-400";
        if (e.event_type === "click") color = "bg-blue-500";
        else if (e.event_type === "scroll") color = "bg-green-500";
        else if (e.event_type === "input") color = "bg-orange-500";
        else if (e.event_type === "navigation") color = "bg-purple-500";
        else if (e.event_type === "visibility") color = "bg-yellow-500";
        // else if (e.event_type === "network") color = "bg-pink-500";
        else if (e.event_type === "error") color = "bg-red-500";

        const isActive = currentEventIndex === idx;

        return (
          <div
            key={idx}
            onClick={() => onSelect(idx)}
            className={`
  ${color}
  cursor-pointer rounded-full transition-all duration-200 
  flex items-center justify-center shadow-sm
  ${
    isActive
      ? "h-8 w-8 shadow-lg ring-2 ring-white"
      : "h-5 w-5 hover:h-6 hover:w-6"
  }
`}
            title={`${e.event_type} • ${new Date(
              e.timestamp
            ).toLocaleTimeString()}`}
          >
            {e.event_type[0].toUpperCase()}
          </div>
        );
      })}
    </div>
  );
};

export default EventTimeline;
