export type AIResponseType =
  | "chat"
  | "generate"
  | "image"
  | "vision";

export type AIResponse =
  {
    type: "chat";
    messages: any[];
  }
  | {
    type: "generate";
    text: string;
  }
  | {
    type: "image";
    images: string[];
  }
  | {
    type: "vision";
    result: string;
  };