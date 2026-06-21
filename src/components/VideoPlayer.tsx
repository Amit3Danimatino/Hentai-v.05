import React, { useRef, useEffect } from "react";
import { Video } from "../types";

interface VideoPlayerProps {
  video: Video;
}

export default function VideoPlayer({ video }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [video.id]);

  return (
    <div className="w-full bg-purple-secondary border border-purple-accent/60 rounded overflow-hidden" id="video-player-container">
      <video
        ref={videoRef}
        src={video.url}
        controls
        playsInline
        className="w-full aspect-video object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
