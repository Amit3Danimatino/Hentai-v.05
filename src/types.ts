export interface Comment {
  id: string;
  username: string;
  text: string;
  date: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnailColor: string;
  thumbnailEmoji: string;
  uploadedBy: string;
  views: number;
  ratingsCount: number;
  starsAverage: number;
  category: string;
  uploadDate: string;
  duration: string;
  comments: Comment[];
}
