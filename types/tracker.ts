export interface TrackerActivity {
  id: string;
  title: string;
  date: string;
  duration: number;
}

export interface TrackerStreak {
  currentStreak: number;
  longestStreak: number;
}