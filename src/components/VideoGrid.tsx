import React from "react";
import { Video } from "../types";

interface VideoGridProps {
  videos: Video[];
  onSelectVideo: (videoId: string) => void;
}

export default function VideoGrid({ videos, onSelectVideo }: VideoGridProps) {
  if (videos.length === 0) {
    return (
      <div className="bg-purple-secondary p-12 text-center text-sm font-sans text-zinc-400 rounded-md border border-purple-accent/60">
        No videos found matching your query.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 max-w-[1600px] mx-auto" id="video-grid">
      {videos.map((video, idx) => {
        // Statically determine "NEW" label for visual balance if views are lower
        const isNew = video.views < 600000 || idx % 3 === 0;

        return (
          <div 
            key={video.id} 
            className="group cursor-pointer select-none bg-transparent transition-all duration-200"
            onClick={() => onSelectVideo(video.id)}
          >
            {/* Thumbnail Box in 16:9 aspect ratio */}
            <div className="relative aspect-[16/9] w-full rounded bg-purple-secondary overflow-hidden border border-purple-accent/40">
              {/* Inner Zoom Container */}
              <div 
                className="w-full h-full flex items-center justify-center transition-all duration-300 ease-out transform group-hover:scale-105 group-hover:brightness-110"
                style={{ 
                  backgroundColor: video.thumbnailColor || "#4e2a5a",
                }}
              >
                {/* Lazy-loaded icon/emoji representational thumbnail */}
                <span className="text-4xl md:text-5xl drop-shadow select-none">
                  {video.thumbnailEmoji}
                </span>
              </div>

              {/* Slight dark gradient overlay for text readability & premium streaming look */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 z-10 pointer-events-none" />

              {/* Optional "NEW" Badge in top-right */}
              {isNew && (
                <div className="absolute top-1.5 right-1.5 bg-[#cc0000]/90 border border-red-500/30 text-white font-sans text-[8px] md:text-[9px] font-black px-1.5 py-0.5 rounded-sm uppercase tracking-wider z-20 pointer-events-none shadow-md">
                  NEW
                </div>
              )}

              {/* Video Duration Badge bottom-right */}
              <div className="absolute bottom-1.5 right-1.5 bg-black/80 backdrop-blur-sm text-white font-mono text-[9px] md:text-[10px] font-semibold px-1.5 py-0.5 rounded-sm z-20 pointer-events-none">
                {video.duration}
              </div>
            </div>

            {/* Content Details Below Thumbnail */}
            <div className="mt-2 px-1">
              <h3 className="font-sans text-xs md:text-sm font-extrabold uppercase text-white tracking-wide line-clamp-1 group-hover:text-amber-500 transition-colors duration-150 leading-snug">
                {video.title}
              </h3>
              <p className="text-[10px] md:text-xs text-zinc-400 font-sans mt-0.5 font-medium line-clamp-1">
                {video.category || "General"} &bull; {video.uploadedBy || "Anonymous"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
