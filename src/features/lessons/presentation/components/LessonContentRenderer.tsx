import type { LessonContent } from "@core/domain/entities/LessonContent";
import { TextBlock } from "./TextBlock";
import { ImageBlock } from "./ImageBlock";
import { VideoContent } from "./VideoContent";
import { PdfContent } from "./PdfContent";
import { InteractiveTabs } from "./InteractiveTabs";
import { Flashcards } from "./Flashcards";
import { AudioBlock } from "./AudioBlock"; // <-- IMPORTANTE

interface LessonContentRendererProps {
  contents: LessonContent[];
}

export function LessonContentRenderer({
  contents,
}: LessonContentRendererProps) {
  const sorted = [...contents].sort((a, b) => a.order - b.order);

  console.log("BLOQUES RECIBIDOS:", sorted);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "3rem",
        width: "100%",
      }}
    >
      {sorted.map((content) => {
        switch (content.type) {
          case "TEXT":
            return <TextBlock key={content.id} content={content} />;
          case "IMAGE":
            return <ImageBlock key={content.id} content={content} />;
          case "VIDEO":
            return <VideoContent key={content.id} content={content} />;
          case "AUDIO":
            return <AudioBlock key={content.id} content={content} />;
          case "PDF":
            return <PdfContent key={content.id} content={content} />;
          case "TABS":
            return <InteractiveTabs key={content.id} content={content} />;
          case "FLASHCARD":
            return <Flashcards key={content.id} content={content} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
