import type { ArchetypeId } from "@/components/command-style-test/data";

export interface CommandStyleState {
  result: ArchetypeId | null;
  answeredCount: number;
  error: string | null;
}

export const initialCommandStyleState: CommandStyleState = {
  result: null,
  answeredCount: 0,
  error: null,
};
