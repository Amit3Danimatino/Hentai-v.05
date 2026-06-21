import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { INITIAL_VIDEOS } from "./data";
import { Video, Comment } from "./types";
import Header from "./components/Header";
import VideoGrid from "./components/VideoGrid";
import VideoPlayer from "./components/VideoPlayer";

const ITEMS_PER_PAGE = 6;

export default function App() {
  // Load and store videos list in localStorage
  const [videos, setVideos] = useState<Video[]>(() => {
    const saved = localStorage.getItem("videoshare_videos");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved videos, loading initial", e);
      }
    }
    return INITIAL_VIDEOS;
  });

  // Nav states
  const [currentPage, setCurrentPage] = useState<"home" | "watch">("home");
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);

  // Search & Pagination states
  const [searchTerm, setSearchTerm] = useState("");
  const [latestPageNum, setLatestPageNum] = useState(1);
  const [searchPageNum, setSearchPageNum] = useState(1);

  // Comment form states
  const [commentName, setCommentName] = useState("Surfer_04");
  const [commentText, setCommentText] = useState("");

  // Featured hero video state
  const [featuredVideo, setFeaturedVideo] = useState<Video | null>(null);

  // Parallax Coordinates for Hero hover effect
  const [heroCoords, setHeroCoords] = useState({ x: 0, y: 0 });
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroCoords({ x: x * 20, y: y * 20 });
  };
  const handleHeroMouseLeave = () => {
    setHeroCoords({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (videos.length === 0) return;
    const getRandomVideo = () => {
      const randomIndex = Math.floor(Math.random() * videos.length);
      setFeaturedVideo(videos[randomIndex]);
    };
    getRandomVideo();

    // Rotate periodically (every 30 seconds)
    const interval = setInterval(getRandomVideo, 30000);
    return () => clearInterval(interval);
  }, [videos.length]);

  // Sync videos list to localStorage when changed
  useEffect(() => {
    localStorage.setItem("videoshare_videos", JSON.stringify(videos));
  }, [videos]);

  // Retrieve currently playing video object
  const activeVideo = videos.find((v) => v.id === currentVideoId) || null;

  // Filter videos based on search term
  const getFilteredVideos = () => {
    if (!searchTerm.trim()) {
      return videos;
    }
    const q = searchTerm.toLowerCase();
    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.uploadedBy.toLowerCase().includes(q)
    );
  };

  const filteredVideos = getFilteredVideos();

  // Sort helper: chronological for latest videos
  const latestVideos = [...videos].sort(
    (a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
  );

  // Sort helper: popularity based on views
  const popularVideos = [...videos]
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);

  // Sort helper: trending list based on ratings/average stars
  const trendingVideos = [...videos]
    .sort((a, b) => b.starsAverage - a.starsAverage)
    .slice(0, 6);

  // Navigation track for highlighting active header sections
  const [activeSection, setActiveSection] = useState("home");

  // Hook to track user scroll position and light up the correct section link in the header
  useEffect(() => {
    if (currentPage !== "home") {
      setActiveSection("");
      return;
    }

    const sections = ["hero-video-section", "about-section", "popular-section", "trending-section"];
    
    // Modern intersection observer setup with adjusted root margins
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px",
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          if (id === "hero-video-section") setActiveSection("home");
          else if (id === "about-section") setActiveSection("about");
          else if (id === "popular-section") setActiveSection("popular");
          else if (id === "trending-section") setActiveSection("trending");
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [currentPage]);

  // Premium scroll linking callback
  const handleNavigateSection = (sectionId: string) => {
    // Stop searching to display target section properly
    if (searchTerm.trim() !== "") {
      setSearchTerm("");
    }

    if (currentPage !== "home") {
      setCurrentPage("home");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  // Pagination for search results
  const searchTotalPages = Math.ceil(filteredVideos.length / ITEMS_PER_PAGE);
  const paginatedSearchVideos = filteredVideos.slice(
    (searchPageNum - 1) * ITEMS_PER_PAGE,
    searchPageNum * ITEMS_PER_PAGE
  );

  // Pagination for latest videos list
  const latestTotalPages = Math.ceil(latestVideos.length / ITEMS_PER_PAGE);
  const paginatedLatestVideos = latestVideos.slice(
    (latestPageNum - 1) * ITEMS_PER_PAGE,
    latestPageNum * ITEMS_PER_PAGE
  );

  // Navigation callbacks
  const handleSelectVideo = (videoId: string) => {
    // Tick views count by 1 (simulated view)
    setVideos((prev) =>
      prev.map((v) => {
        if (v.id === videoId) {
          return { ...v, views: v.views + 1 };
        }
        return v;
      })
    );
    setCurrentVideoId(videoId);
    setCurrentPage("watch");
    window.scrollTo(0, 0);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setSearchPageNum(1);
    setCurrentPage("home");
    window.scrollTo(0, 0);
  };

  // Navigating Previous / Next buttons on Watch Page
  const handleNavigateSibling = (direction: "prev" | "next") => {
    if (videos.length <= 1) return;

    const currentIndex = videos.findIndex((v) => v.id === currentVideoId);
    if (currentIndex === -1) return;

    let destIdx = direction === "next" ? currentIndex + 1 : currentIndex - 1;
    if (destIdx >= videos.length) destIdx = 0;
    if (destIdx < 0) destIdx = videos.length - 1;

    handleSelectVideo(videos[destIdx].id);
  };

  // Related videos recommendation on Watch Page (excluding current video, limited to 5)
  const getRelatedVideos = () => {
    if (!activeVideo) return [];
    return videos
      .filter((v) => v.id !== activeVideo.id)
      .slice(0, 5);
  };

  const relatedVideos = getRelatedVideos();

  // Handle posting a comment
  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !commentName.trim() || !currentVideoId) {
      return;
    }

    const newComment: Comment = {
      id: "comment-" + Date.now(),
      username: commentName.trim(),
      text: commentText.trim(),
      date: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };

    setVideos((prev) =>
      prev.map((v) => {
        if (v.id === currentVideoId) {
          return {
            ...v,
            comments: [newComment, ...v.comments],
          };
        }
        return v;
      })
    );

    setCommentText("");
  };

  return (
    <div 
      className="min-h-screen bg-purple-primary select-text text-white w-full overflow-x-hidden"
      style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif' }}
    >
      {/* Sticky Header component with proper responsive padding constraints */}
      <div className="max-w-[1800px] w-full mx-auto px-4 sm:px-6 md:px-8 pt-4">
        <Header 
          onSearch={handleSearch} 
          onNavigateHome={() => {
            setCurrentPage("home");
            setSearchTerm("");
            setLatestPageNum(1);
          }}
          currentSearch={searchTerm}
          activeSection={activeSection}
          onNavigateSection={handleNavigateSection}
        />
      </div>

      {/* Dynamic content rendering according to current page state */}
      <main className="w-full mt-4">
        
        {/* HOME PAGE */}
        {currentPage === "home" && (
          <div className="w-full">
              {searchTerm.trim() !== "" ? (
                <div className="max-w-[1800px] w-full mx-auto px-4 sm:px-6 md:px-8 space-y-8">
                  <h2 className="text-base font-bold text-white border-b border-purple-accent pb-1.5 mb-4 font-sans uppercase tracking-wider">
                    Search Results for: "{searchTerm}"
                  </h2>
                  <VideoGrid videos={paginatedSearchVideos} onSelectVideo={handleSelectVideo} />
                  
                  {/* Search Results Pagination */}
                  {searchTotalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-6">
                      <button
                        disabled={searchPageNum === 1}
                        onClick={() => setSearchPageNum((p) => Math.max(1, p - 1))}
                        className="bg-purple-secondary border border-purple-accent text-white hover:bg-purple-accent/60 font-bold font-sans text-xs px-3 py-2 disabled:opacity-30 cursor-pointer rounded transition-colors"
                      >
                        ◀ Previous
                      </button>
                      <span className="font-sans text-xs text-zinc-300">
                        Page {searchPageNum} of {searchTotalPages}
                      </span>
                      <button
                        disabled={searchPageNum === searchTotalPages}
                        onClick={() => setSearchPageNum((p) => Math.min(searchTotalPages, p + 1))}
                        className="bg-purple-secondary border border-purple-accent text-white hover:bg-purple-accent/60 font-bold font-sans text-xs px-3 py-2 disabled:opacity-30 cursor-pointer rounded transition-colors"
                      >
                        Next ▶
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Hero Video Section (NEW) - FULL EDGE-TO-EDGE WITH ZERO MARGINS/PADDING */}
                  {featuredVideo && (
                    <div 
                      onClick={() => handleSelectVideo(featuredVideo.id)}
                      onMouseMove={handleHeroMouseMove}
                      onMouseLeave={handleHeroMouseLeave}
                      className="group relative w-full h-[350px] md:h-[480px] lg:h-[580px] bg-purple-secondary overflow-hidden cursor-pointer flex items-center justify-center mb-8 border-b border-purple-accent/30 shadow-2xl transition-all duration-500"
                      id="hero-video-section"
                    >
                      {/* Subtle Ambient Soft Glow Auras (Floating to add luxury feel) */}
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.08, 1],
                          opacity: [0.12, 0.22, 0.12],
                          x: [0, 8, 0],
                          y: [0, -12, 0]
                        }}
                        transition={{ 
                          duration: 7,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute top-1/4 left-1/4 w-[240px] h-[240px] rounded-full bg-purple-accent/35 blur-[70px] pointer-events-none z-10"
                      />
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.12, 1],
                          opacity: [0.08, 0.18, 0.08],
                          x: [0, -10, 0],
                          y: [0, 8, 0]
                        }}
                        transition={{ 
                          duration: 9,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1.5
                        }}
                        className="absolute bottom-1/4 right-1/4 w-[220px] h-[220px] rounded-full bg-blue-500/15 blur-[70px] pointer-events-none z-10"
                      />

                      {/* Natural Background View with Parallax */}
                      <div 
                        className="absolute inset-0 w-full h-full z-0 pointer-events-none transition-transform duration-300 ease-out"
                        style={{
                          transform: `translate3d(${heroCoords.x}px, ${heroCoords.y}px, 0) scale(1.04)`,
                        }}
                      >
                        {/* Fallback Thumbnail / Emoji Background Overlay */}
                        <div 
                          className="absolute inset-0 flex items-center justify-center opacity-10 select-none pointer-events-none"
                          style={{ backgroundColor: featuredVideo.thumbnailColor || "#26102D" }}
                        >
                          <span className="text-[120px] md:text-[180px]">{featuredVideo.thumbnailEmoji}</span>
                        </div>

                        {/* Video Background Autoplay Preview */}
                        <video
                          src={featuredVideo.url}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover brightness-90 group-hover:brightness-95 transition-all duration-500"
                        />
                      </div>

                      {/* Subtle clear overlays replacing the heavy purple color overlays/gradients */}
                      {/* 15% clear dark layer overlay for elegant text contrast & readability */}
                      <div className="absolute inset-0 bg-black/15 pointer-events-none z-10" />
                      {/* Top & Bottom radial gradients for smooth fade edge effects */}
                      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/30 to-transparent pointer-events-none z-10" />
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/25 to-transparent pointer-events-none z-10" />

                      {/* Centered Premium Content Container */}
                      <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="relative z-20 w-full max-w-[1800px] mx-auto px-6 sm:px-10 md:px-16 text-center text-white select-text flex flex-col items-center justify-center font-sans h-full"
                      >
                        {/* Small premium subtitle/tagline */}
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.22, duration: 0.8 }}
                          className="flex items-center gap-2 mb-3.5 font-mono text-[10px] md:text-xs uppercase tracking-[0.24em] text-zinc-300 font-bold"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                          <span>Featured Episode</span>
                          <span className="text-zinc-500">•</span>
                          <span>{featuredVideo.duration}</span>
                        </motion.div>
                        
                        {/* Short and elegant title (3-5 words maximum) */}
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-black tracking-tight leading-tight mb-6 max-w-3xl text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.55)]">
                          {featuredVideo.title.split(" ").slice(0, 4).join(" ")}
                        </h2>
                        
                        {/* Modern Glassmorphic Watch Button with backdrop blur & thin white border */}
                        <motion.button
                          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 255, 255, 0.18)" }}
                          whileTap={{ scale: 0.98 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectVideo(featuredVideo.id);
                          }}
                          className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white border border-white/20 hover:border-white/40 backdrop-blur-md px-8 py-3.5 rounded-full font-sans text-[11px] md:text-xs font-black uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer"
                        >
                          <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>Watch Episode</span>
                        </motion.button>
                      </motion.div>
                    </div>
                  )}

                  {/* Wrapper for home layout sections (Latest & Popular Video Grids) */}
                  <div className="max-w-[1800px] w-full mx-auto px-4 sm:px-6 md:px-8 space-y-8">
                  <div className="mt-4">
                    <h2 className="text-base font-bold text-white border-b border-purple-accent pb-1.5 mb-4 font-sans uppercase tracking-wider">
                      Latest Videos
                    </h2>
                    <VideoGrid videos={paginatedLatestVideos} onSelectVideo={handleSelectVideo} />
                    
                    {/* Latest Videos Pagination */}
                    {latestTotalPages > 1 && (
                      <div className="flex items-center justify-center gap-2 mt-6">
                        <button
                          disabled={latestPageNum === 1}
                          onClick={() => setLatestPageNum((p) => Math.max(1, p - 1))}
                          className="bg-purple-secondary border border-purple-accent text-white hover:bg-purple-accent/60 font-bold font-sans text-xs px-3 py-2 disabled:opacity-30 disabled:hover:bg-purple-secondary cursor-pointer rounded transition-colors"
                        >
                          ◀ Previous
                        </button>
                        <span className="font-sans text-xs text-zinc-300">
                          Page {latestPageNum} of {latestTotalPages}
                        </span>
                        <button
                          disabled={latestPageNum === latestTotalPages}
                          onClick={() => setLatestPageNum((p) => Math.min(latestTotalPages, p + 1))}
                          className="bg-purple-secondary border border-purple-accent text-white hover:bg-purple-accent/60 font-bold font-sans text-xs px-3 py-2 disabled:opacity-30 disabled:hover:bg-purple-secondary cursor-pointer rounded transition-colors"
                        >
                          Next ▶
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Popular Videos Section */}
                  <div className="mt-8" id="popular-section">
                    <h2 className="text-base font-bold text-white border-b border-purple-accent pb-1.5 mb-4 font-sans uppercase tracking-wider">
                      Popular Videos
                    </h2>
                    <VideoGrid videos={popularVideos} onSelectVideo={handleSelectVideo} />
                  </div>

                  {/* Trending Videos Section */}
                  <div className="mt-8 pt-2" id="trending-section">
                    <h2 className="text-base font-bold text-white border-b border-purple-accent pb-1.5 mb-4 font-sans uppercase tracking-wider">
                      Trending Videos
                    </h2>
                    <VideoGrid videos={trendingVideos} onSelectVideo={handleSelectVideo} />
                  </div>

                  {/* About Section */}
                  <div id="about-section" className="mt-12 bg-purple-secondary/55 border border-purple-accent/60 rounded-xl p-6 sm:p-8 md:p-10 backdrop-blur-md shadow-2xl transition-all duration-300 hover:border-purple-accent">
                    <span className="text-blue-400 font-sans text-[10px] md:text-xs font-black uppercase tracking-widest block mb-1">
                      About REEN BUNNY
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-sans font-black tracking-tight text-white uppercase mb-4">
                      The Archive of Vintage & Retro Stream Culture
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-xs sm:text-sm text-zinc-300">
                      <div>
                        <p className="leading-relaxed">
                          Welcome to REEN BUNNY, the ultimate destination built to archive and celebrate the early internet culture's golden age. Relive legendary flash animations, memorable Windows Movie Maker anime AMVs, rare vlogs, and classic gadget battles — served in full cinematic modern frame rates.
                        </p>
                      </div>
                      <div>
                        <p className="leading-relaxed mb-4">
                          Enjoy high-contrast layouts, retro catalog features, community comment archives, and streamlined playback optimized for the modern web with clean distraction-free styling.
                        </p>
                        <div className="flex gap-4 border-t border-purple-accent/40 pt-3 text-[10px] sm:text-xs text-zinc-400 font-mono">
                          <div>STATUS: ARCHIVE LIVE</div>
                          <div>FEED: COMPLIANT</div>
                          <div>REV: 2026</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

          {/* WATCH PAGE */}
          {currentPage === "watch" && activeVideo && (
            <div className="max-w-[1800px] w-full mx-auto px-4 sm:px-6 md:px-8 space-y-6">
              
              {/* Back & Sibling navigation */}
              <div className="border border-purple-accent/60 p-2.5 flex justify-between items-center text-xs font-sans bg-purple-secondary rounded">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage("home");
                  }}
                  className="text-amber-500 font-bold hover:text-amber-400 hover:underline"
                >
                  « Back to Directory
                </a>

                <div className="flex gap-4">
                  <button
                    onClick={() => handleNavigateSibling("prev")}
                    className="text-amber-500 font-bold bg-none border-none cursor-pointer p-0 hover:text-amber-400 hover:underline"
                  >
                    ◀ Previous Video
                  </button>
                  <span className="text-zinc-600">|</span>
                  <button
                    onClick={() => handleNavigateSibling("next")}
                    className="text-amber-500 font-bold bg-none border-none cursor-pointer p-0 hover:text-amber-400 hover:underline"
                  >
                    Next Video ▶
                  </button>
                </div>
              </div>

              {/* Native HTLM5 Video Player wrapper */}
              <VideoPlayer video={activeVideo} />

              {/* Title, Views, Specs & Description */}
              <div className="border border-purple-accent/60 bg-purple-secondary p-4 font-sans select-text rounded">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-purple-accent/40 pb-2.5 mb-3 gap-2">
                  <h1 className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-white">
                    {activeVideo.title}
                  </h1>
                  <div className="text-xs text-zinc-300 font-mono whitespace-nowrap bg-purple-accent/50 border border-purple-accent/40 px-2 py-0.5 rounded">
                    Views: <span className="font-bold text-white">{activeVideo.views.toLocaleString()}</span>
                  </div>
                </div>

                <div className="text-[11px] text-zinc-400 mb-3 flex flex-wrap gap-x-4 gap-y-1 font-medium">
                  <div>Uploaded by: <span className="font-bold text-zinc-300">{activeVideo.uploadedBy}</span></div>
                  <div>Added: <span className="text-zinc-400">{activeVideo.uploadDate}</span></div>
                  <div>Duration: <span className="text-zinc-400">{activeVideo.duration}</span></div>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed bg-purple-primary border border-purple-accent/45 p-3 rounded whitespace-pre-wrap">
                  {activeVideo.description || "No description provided."}
                </p>
              </div>

              {/* Related Videos grid list block below the video details */}
              <div className="border border-purple-accent/60 bg-purple-secondary p-4 rounded">
                <h3 className="text-xs font-bold text-white border-b border-purple-accent/40 pb-1.5 mb-4 font-sans uppercase tracking-wider">
                  Related Videos
                </h3>
                {relatedVideos.length === 0 ? (
                  <p className="text-xs text-zinc-400 italic font-sans animate-pulse">No other uploaded video files currently available.</p>
                ) : (
                  <VideoGrid videos={relatedVideos} onSelectVideo={handleSelectVideo} />
                )}
              </div>

              {/* Simple Comments Area */}
              <div className="border border-purple-accent/60 bg-purple-secondary p-4 rounded animate-fade-in-up">
                <h3 className="text-xs font-bold text-white border-b border-purple-accent/40 pb-1.5 mb-4 font-sans uppercase tracking-wider">
                  Comments ({activeVideo.comments.length})
                </h3>
                
                {/* Add new Comment form field */}
                <form onSubmit={handlePostComment} className="space-y-3 mb-6 max-w-md bg-purple-primary border border-purple-accent/45 p-3 rounded animate-fade-in" id="watch-comment-form">
                  <span className="font-bold text-zinc-100 block text-xs">Add a comment:</span>
                  <div>
                    <label className="block text-[10px] text-zinc-400 font-bold mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      className="w-full bg-purple-secondary border border-purple-accent/50 rounded p-1.5 text-xs text-white outline-none font-sans focus:border-purple-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-zinc-400 font-bold mb-1">Comment</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Share your thoughts on this video..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="w-full bg-purple-secondary border border-purple-accent/50 rounded p-1.5 text-xs text-white outline-none font-sans focus:border-purple-accent"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-purple-accent hover:bg-purple-accent/80 active:bg-purple-accent/90 text-white border-0 font-sans text-xs font-bold px-4 py-2 rounded cursor-pointer transition-all duration-150"
                  >
                    Post Comment
                  </button>
                </form>

                {/* Listing of comments */}
                <div className="space-y-3 pt-2">
                  {activeVideo.comments.length === 0 ? (
                    <p className="text-xs text-zinc-400 italic font-sans py-2">No comments yet. Write the first comment!</p>
                  ) : (
                    activeVideo.comments.map((comment) => (
                      <div key={comment.id} className="p-3 bg-purple-primary border border-purple-accent/45 text-xs text-zinc-300 rounded">
                        <div className="flex justify-between items-center mb-1 bg-purple-secondary p-1 px-1.5 border-b border-purple-accent/45 text-[11px]">
                          <span className="font-bold text-amber-500">{comment.username}</span>
                          <span className="text-[10px] text-zinc-400 font-mono">{comment.date}</span>
                        </div>
                        <p className="pl-2 border-l-2 border-amber-500 leading-relaxed font-sans text-zinc-200 pt-1 mt-1">{comment.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>
          )}

      </main>

      {/* Global Simplified Footer aligns with margins */}
      <div className="max-w-[1800px] w-full mx-auto px-4 sm:px-6 md:px-8">
        <footer className="w-full border-t border-purple-accent/40 mt-8 pt-6 text-center pb-8 font-sans text-xs text-zinc-300">
          <p>© 2026 REEN BUNNY. All rights reserved.</p>
          <p className="mt-1 font-mono text-[10px]">Fast, responsive, and distraction-free video catalog.</p>
        </footer>
      </div>
    </div>
  );
}
