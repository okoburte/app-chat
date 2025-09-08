export interface ChatMessage {
  pseudo: string;
  status: 0 | 1 | 2;
  message: string;
  at?: number;
}

export interface UserJoined {
  pseudo: string;
  status: 1;
  message: string;
  at?: number;
}

export interface UserLeft {
  pseudo: string;
  status: 2;
  message: string;
  at?: number;
}

export type AnyEvent = ChatMessage | UserJoined | UserLeft;
