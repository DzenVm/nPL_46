export interface ContactState {
  status: "idle" | "success" | "error" | "config-missing";
  message: string;
}

export const initialContactState: ContactState = { status: "idle", message: "" };
