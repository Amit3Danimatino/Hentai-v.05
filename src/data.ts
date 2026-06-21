import { Video } from "./types";

export const CATEGORIES = [
  "All Categories",
  "Comedy & Memes",
  "Flash Animations",
  "Music AMVs",
  "Gadgets & Gaming",
  "Personal Vlogs"
];

export const INITIAL_VIDEOS: Video[] = [
  {
    id: "numa-numa-2004",
    title: "Muzik Numa Numa Dance (HI-SPEED DIAL UP FRIENDLY)",
    description: "me dancing to my favorite romanian song in my room. recorded with my new web-cam 320x240, 15fps. pleze do not flame me inside comments! very funny song, download with kazaa!! dragostea din tei style. raw footage.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnailColor: "#DCE6F1",
    thumbnailEmoji: "🕺",
    uploadedBy: "O-Zone_Fan_XoXo",
    views: 1240500,
    ratingsCount: 450,
    starsAverage: 4.8,
    category: "Comedy & Memes",
    uploadDate: "Dec 12, 2004",
    duration: "01:02",
    comments: [
      { id: "c1", username: "LinkinParkX", text: "ROFL!! this is some classic web video right here. awesome. 5 stars!", date: "Dec 15, 2004 03:22 PM" },
      { id: "c2", username: "NokiaPower", text: "what webcam did u use? the quality is so clear relative to mine.", date: "Dec 18, 2004 11:15 AM" },
      { id: "c3", username: "dial_up_surfer", text: "took 30 mins to buffer but it was worth it. raw emotion!!", date: "Jan 03, 2005 08:45 PM" }
    ]
  },
  {
    id: "linkin-park-amv",
    title: "Naruto vs Sasuke - In The End (AMV Linkin_Park_InTheEnd.avi)",
    description: "ULTIMATE ANIME AMV!!!! My second Naruto AMV edit. Music is In The End by Linkin Park. Pls rate five stars and subscribe. Created using Windows Movie Maker 2.0 with transitions. Sasuke and Naruto fight on the water tower scene!! rip mp3 from limewire.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    thumbnailColor: "#F4CCCC",
    thumbnailEmoji: "🍥",
    uploadedBy: "AnimeAMVMaster99",
    views: 524090,
    ratingsCount: 890,
    starsAverage: 4.9,
    category: "Music AMVs",
    uploadDate: "Mar 15, 2003",
    duration: "03:36",
    comments: [
      { id: "c4", username: "dbz_fan_92", text: "Linkin Park fits Naruto perfectly. Bro can you make one with Crawling and Dragon Ball Z?", date: "Mar 16, 2003 12:44 PM" },
      { id: "c5", username: "Neo_Neo", text: "How did you output this avi with no watermark? Windows Movie Maker is cool.", date: "Apr 01, 2003 01:23 AM" },
      { id: "c6", username: "xX_dark_shinobi_Xx", text: "Sasuke was so cool. Awesome job packing those cuts together! In The End is the best song.", date: "Jun 12, 2003 06:12 PM" }
    ]
  },
  {
    id: "big-buck-bunny",
    title: "Big Buck Bunny (HIGH QUALITY DivX codec needed)",
    description: "A giant rabbit whose day is ruined by three mischievous rodents. He decides to take mechanical and physical revenge. Full cinematic experience, looks amazing on CRT monitors. 2005 CGI, very smooth 24 frames per second rendering.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailColor: "#D9EAD3",
    thumbnailEmoji: "🐰",
    uploadedBy: "BlenderNet",
    views: 893120,
    ratingsCount: 310,
    starsAverage: 4.2,
    category: "Flash Animations",
    uploadDate: "Jan 10, 2005",
    duration: "09:56",
    comments: [
      { id: "c7", username: "IE_Surfer", text: "Wow, the graphics look better than Toy Story! 3D rendering is the path forward standard.", date: "Jan 12, 2005 02:40 PM" },
      { id: "c8", username: "mac_OSX_user", text: "The squirrel is so annoying lol. My G5 mac plays this smoothly.", date: "Jan 15, 2005 09:12 AM" }
    ]
  },
  {
    id: "nokia-3300-review",
    title: "Unreal Nokia 3310 vs Nokia 5110 Snake Game Battle Review",
    description: "Checking out the awesome features of the legendary 3310! It has SPACE IMPACT and custom composer rings. Look at the indestructible casing. Then comparing to 5110 snake gameplay. Recorded using my parents sony handy-cam recorder. Heavy review, very premium gadget.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnailColor: "#FFF2CC",
    thumbnailEmoji: "📱",
    uploadedBy: "TechWizard_2004",
    views: 312040,
    ratingsCount: 140,
    starsAverage: 4.6,
    category: "Gadgets & Gaming",
    uploadDate: "Nov 02, 2000",
    duration: "02:15",
    comments: [
      { id: "c9", username: "snake_champion", text: "My high score in Snake II on 3310 is 4104! Beat that!! Great video.", date: "Nov 04, 2000 05:30 PM" },
      { id: "c10", username: "MatrixNerd", text: "Nokia 8110 banana phone from Matrix is the real cool one, but 3310 is a tank. Nice review.", date: "Nov 12, 2000 09:10 PM" }
    ]
  },
  {
    id: "elephant-dream",
    title: "Elephants Dream - Original 3D CGI Movie (2006 test build)",
    description: "The world's first open-source professional computer animated movie. A surreal trip through a mechanical machine world with two central characters: Proog and Emo. Mind bending plot. High-tech rendering demo.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnailColor: "#FCE5CD",
    thumbnailEmoji: "🐘",
    uploadedBy: "Proog_The_Elder",
    views: 452100,
    ratingsCount: 198,
    starsAverage: 3.9,
    category: "Flash Animations",
    uploadDate: "May 24, 2005",
    duration: "10:53",
    comments: [
      { id: "c11", username: "surrealist99", text: "Such a weird and beautiful plot. Emo stands out.", date: "Jun 01, 2005 04:12 PM" }
    ]
  },
  {
    id: "cs16-lan-frag",
    title: "Counter-Strike 1.6 LAN Frag video: WCG_Qualifiers_2004.wmv",
    description: "SK.Swe vs NoA epic match in de_dust2 and de_inferno! Unreal 1.6 awp wallbangs, deagle headshots, silent walks. Substituted custom high-hype heavy metal soundtrack (In Flames - Trigger). Please download original file for full 60fps quality because flash players are muddy.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    thumbnailColor: "#D0E0E3",
    thumbnailEmoji: "🔫",
    uploadedBy: "HeadshotKingX",
    views: 981300,
    ratingsCount: 1102,
    starsAverage: 4.9,
    category: "Gadgets & Gaming",
    uploadDate: "Oct 28, 2004",
    duration: "03:11",
    comments: [
      { id: "c12", username: "HeatoN_Fan_1", text: "OMG the desert eagle spray down at B site was completely nuts!!! 5/5 stars right here", date: "Oct 29, 2004 01:20 AM" },
      { id: "c13", username: "claner_03", text: "what is the song name? the riffs are killer match with the frag sequence", date: "Nov 02, 2004 07:11 PM" }
    ]
  },
  {
    id: "my-first-vlog",
    title: "My first webcam video (talking about high school and ipod mini)",
    description: "Just got this new logitech quickcam express as an early xmas present. explaining what classes i am taking this year. also showing off my new blue colored apple ipod mini with clicking scroll wheel! very fancy 4GB disc capacity. holds 1000 mp3s inside.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnailColor: "#EAD1DC",
    thumbnailEmoji: "🎙️",
    uploadedBy: "BubbleGumGirl05",
    views: 94030,
    ratingsCount: 88,
    starsAverage: 4.1,
    category: "Personal Vlogs",
    uploadDate: "Sep 18, 2004",
    duration: "02:24",
    comments: [
      { id: "c14", username: "WebCamPete", text: "logitech quickcam is a life saver, default setting colors are pretty good. i have the green mini ipod. great times!!", date: "Sep 19, 2004 02:20 PM" },
      { id: "c15", username: "AIM_me_pls", text: "add me on AIM messenger my screen name is skater_dude_2004!", date: "Oct 01, 2004 10:15 AM" }
    ]
  },
  {
    id: "sintel-preview",
    title: "Sintel - Durian Project Retro Cinematic Trailer (VBR avi)",
    description: "Sintel is an epic fantasy story about a girl who searches for her baby dragon named Scales. She battles ancient giant beasts, wanders the windy desert sands, and faces incredible heartbreak. High quality soundtrack integration.",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    thumbnailColor: "#D5D5D5",
    thumbnailEmoji: "🐉",
    uploadedBy: "DurianCGI",
    views: 672010,
    ratingsCount: 301,
    starsAverage: 4.5,
    category: "Flash Animations",
    uploadDate: "Feb 05, 2005",
    duration: "04:48",
    comments: [
      { id: "c16", username: "fantasy_lover_99", text: "the landscape renders are beautiful! scales is so cute.", date: "Feb 06, 2005 08:34 PM" }
    ]
  }
];
