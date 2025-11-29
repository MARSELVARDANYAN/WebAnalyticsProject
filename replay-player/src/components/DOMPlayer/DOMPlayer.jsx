import React, { useEffect, useRef, forwardRef } from "react";
import rrwebPlayer from "rrweb-player";
import "rrweb-player/dist/style.css";

const DOMPlayer = forwardRef(
  ({ events = [], width = "1870", height = 600 }, ref) => {
    const containerRef = useRef(null);
    const playerRef = useRef(null);

    useEffect(() => {
      if (!events || events.length < 2 || !containerRef.current) {
        console.warn("Not enough events to replay or container missing.");
        return;
      }

      playerRef.current?.destroy?.();
      playerRef.current = null;
      containerRef.current.innerHTML = "";

      try {
        playerRef.current = new rrwebPlayer({
          target: containerRef.current,
          props: {
            events,
            width,
            height,
            autoPlay: false,
            speed: 1,
            skipShadowDom: true,
            UNSAFE_replayCanvas: true,
          },
        });
      } catch (err) {
        console.error("rrweb-player initialization error:", err);
      }

      return () => {
        playerRef.current?.destroy?.();
        playerRef.current = null;
        containerRef.innerHTML = "";
      };
    }, [events, width, height]);

    return (
      <div
        ref={containerRef}
        className="pt-14 w-full rounded-xl overflow-hidden shadow-lg border border-gray-200 bg-black"
        data-rrweb-block="true"
      />
    );
  }
);

export default DOMPlayer;
