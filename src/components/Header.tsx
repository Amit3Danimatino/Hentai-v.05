import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onSearch: (term: string) => void;
  onNavigateHome: () => void;
  currentSearch: string;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

export default function Header({ 
  onSearch, 
  onNavigateHome, 
  currentSearch,
  activeSection,
  onNavigateSection
}: HeaderProps) {
  const [inputText, setInputText] = useState(currentSearch);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setInputText(currentSearch);
  }, [currentSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(inputText);
  };

  const handleClear = () => {
    setInputText("");
    onSearch("");
  };

  const handleNavItemClick = (sectionId: string) => {
    onNavigateSection(sectionId);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: "home", label: "Home", target: "hero-video-section" },
    { id: "about", label: "About", target: "about-section" },
    { id: "popular", label: "Popular", target: "popular-section" },
    { id: "trending", label: "Trending", target: "trending-section" },
  ];

  return (
    <header 
      className="relative z-50 w-full bg-transparent py-4 font-sans max-w-[1800px] mx-auto text-white px-3 md:px-6 lg:px-8"
      style={{ 
        borderRadius: "0px",
        borderWidth: "0px",
        marginLeft: "auto",
        marginRight: "auto",
        marginTop: "-1px",
        marginBottom: "0px",
        borderColor: "#010c20"
      }}
    >
      <div className="flex items-center justify-between gap-4 w-full">
        {/* Logo */}
        <div className="flex items-center">
          <a
            href="#"
            id="logo-link"
            onClick={(e) => {
              e.preventDefault();
              handleClear();
              onNavigateHome();
            }}
            className="inline-block hover:no-underline font-sans"
          >
            <div className="flex items-center" style={{ userSelect: "none" }}>
              <svg
                viewBox="0 0 320 85"
                width="190"
                height="50"
                xmlns="http://www.w3.org/2000/svg"
                className="block"
              >
                {/* Custom Stylized G & Male/Gender Arrow symbol representing G in GREEN */}
                <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="white">
                  {/* Outer circle of G */}
                  <path d="M 42,48 A 18,18 0 1,1 50,33" />
                  {/* Arrow shaft pointing top-right */}
                  <path d="M 48,35 L 60,23" fill="none" />
                  {/* Arrow head */}
                  <path d="M 51,23 L 60,23 L 60,32" fill="none" />
                  {/* Inner loop/horizontal bar creating G character */}
                  <path d="M 48,48 L 36,48" fill="none" />
                </g>

                {/* Japanese subtitle */}
                <text
                  x="74"
                  y="26"
                  fontFamily="'Helvetica Neue', Arial, sans-serif"
                  fontSize="12.5"
                  fontWeight="900"
                  fill="#ffffff"
                  letterSpacing="2.8"
                >
                  オフィシャル サイト
                </text>

                {/* Main letter styling for REEN BUNNY */}
                <text
                  x="72"
                  y="65"
                  fontFamily="'Arial Black', 'Impact', sans-serif"
                  fontSize="33"
                  fontWeight="950"
                  fill="white"
                  stroke="#1e293b"
                  strokeWidth="5.5"
                  paintOrder="stroke fill"
                  strokeLinejoin="round"
                  letterSpacing="-0.5"
                >
                  REEN BUNNY
                </text>
              </svg>
            </div>
          </a>
        </div>

        {/* Navigation & Search elements */}
        <div className="flex items-center gap-4 md:gap-7">
          {/* Desktop Navigation Menu (hidden below 992px, shown on >= 992px) */}
          <nav className="hidden min-[992px]:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection(item.target);
                  }}
                  className={`relative py-1 text-xs font-bold tracking-widest font-sans transition-all duration-200 uppercase select-none ${
                    isActive 
                      ? "text-blue-400 font-extrabold" 
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span 
                      layoutId="activeUnderline"
                      className="absolute bottom-[-4px] left-0 right-0 h-[2.5px] bg-blue-500 rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Tablet & Desktop Search Bar (hidden on mobile < 640px) */}
          <div className="hidden sm:block">
            <form onSubmit={handleSubmit} className="flex gap-1.5" id="header-search-form">
              <input
                type="text"
                placeholder="Search videos..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="bg-purple-secondary border border-purple-accent/65 text-white rounded-md font-sans text-xs px-3 py-1.5 outline-none w-44 md:w-56 focus:border-purple-accent transition-all duration-155 placeholder-zinc-400"
              />
              <button
                type="submit"
                className="bg-purple-accent hover:bg-purple-accent/80 active:bg-purple-accent text-white border border-purple-accent/40 rounded-md px-3.5 py-1.5 font-sans text-xs font-bold cursor-pointer transition-colors duration-150 whitespace-nowrap"
              >
                Search
              </button>
              {currentSearch && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="bg-purple-accent/40 hover:bg-purple-accent/60 border border-purple-accent/50 rounded-md px-2.5 py-1.5 font-sans text-xs font-bold cursor-pointer transition-colors duration-150 text-zinc-300"
                >
                  Clear
                </button>
              )}
            </form>
          </div>

          {/* Hamburger Menu Toggle Button (visible below 992px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex min-[992px]:hidden text-zinc-300 hover:text-white p-2 rounded-md hover:bg-purple-secondary focus:outline-none focus:ring-1 focus:ring-purple-accent"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar Row (only visible < 640px) */}
      <div className="block sm:hidden mt-3 px-1">
        <form onSubmit={handleSubmit} className="flex gap-1.5 w-full" id="header-search-form-mobile">
          <input
            type="text"
            placeholder="Search videos..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="bg-purple-secondary border border-purple-accent/65 text-white rounded-md font-sans text-xs px-3 py-2 outline-none grow placeholder-zinc-400 focus:border-purple-accent"
          />
          <button
            type="submit"
            className="bg-purple-accent hover:bg-purple-accent/80 active:bg-purple-accent text-white border border-purple-accent/40 rounded-md px-4 py-2 font-sans text-xs font-bold cursor-pointer transition-colors duration-150"
          >
            Search
          </button>
          {currentSearch && (
            <button
              type="button"
              onClick={handleClear}
              className="bg-purple-accent/40 hover:bg-purple-accent/60 border border-purple-accent/50 rounded-md px-3 py-2 font-sans text-xs font-bold cursor-pointer transition-colors duration-150 text-zinc-300"
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {/* Mobile Menu Panel with Slide-down smooth animations */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="min-[992px]:hidden overflow-hidden bg-purple-secondary border border-purple-accent/60 mt-3 rounded-lg shadow-xl"
          >
            <div className="flex flex-col p-3 gap-2.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavItemClick(item.target);
                    }}
                    className={`text-xs font-bold tracking-widest font-sans uppercase py-2 px-3 rounded-md transition-all duration-150 ${
                      isActive 
                        ? "w-full text-blue-400 border-l-2 border-blue-500 pl-2 bg-purple-accent/40" 
                        : "text-zinc-300 hover:text-white hover:bg-purple-accent/20"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
