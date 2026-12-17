export type TargetFrequency = "daily" | "weekly";

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  target_frequency: TargetFrequency;
  created_at: string;
}
