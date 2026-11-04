export type LessonContent =
  | TextContent
  | ImageContent
  | VideoContent
  | PdfContent
  | AudioContent
  | FlashcardsContent
  | TabsContent;

export interface BaseContent {
  id: string;
  type: string;
  order: number;
}

export interface TextContent extends BaseContent {
  type: "TEXT";
  title?: string;
  body: string;
}

export interface ImageContent extends BaseContent {
  type: "IMAGE";
  url: string;
  alt: string;
  caption?: string;
}

export interface VideoContent extends BaseContent {
  type: "VIDEO";
  url: string;
  thumbnailUrl?: string;
  title?: string;
}

export interface PdfContent extends BaseContent {
  type: "PDF";
  url: string;
  title: string;
}

export interface AudioContent extends BaseContent {
  type: "AUDIO";
  url: string;
  title: string;
}

export interface FlashcardsContent extends BaseContent {
  type: "FLASHCARD";
  cards: Array<{ front: string; back: string }>;
}

export interface TabsContent extends BaseContent {
  type: "TABS";
  tabs: Array<{ title: string; content: string }>;
}
