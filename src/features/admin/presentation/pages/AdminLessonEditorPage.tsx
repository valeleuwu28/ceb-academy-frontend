import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Image as ImageIcon,
  Video,
  Music,
  FileType,
  Layers,
  Columns,
} from "lucide-react";
import { Spinner } from "@shared/components/Spinner";
import { Card } from "@shared/components/Card";
import { apiAdminRepository } from "../../infrastructure/ApiAdminRepository";
import { buildRoute } from "@shared/constants/routes";
import type {
  ContentBlockDetail,
  BlockType,
} from "@core/ports/AdminRepository";
import { BlockCard } from "../components/blocks/BlockCard";
import { BlockTypeSelector } from "../components/blocks/BlockTypeSelector";
import { InsertBlockButton } from "../components/blocks/InsertBlockButton";
import { TextBlockForm } from "../components/blocks/TextBlockForm";
import { ImageBlockForm } from "../components/blocks/ImageBlockForm";
import { VideoBlockForm } from "../components/blocks/VideoBlockForm";
import { PdfBlockForm } from "../components/blocks/PdfBlockForm";
import { FlashcardsBlockForm } from "../components/blocks/FlashcardsBlockForm";
import { TabsBlockForm } from "../components/blocks/TabsBlockForm";
import styles from "./AdminLessonEditorPage.module.css";
import { AudioBlockForm } from "../components/blocks/AudioBlockForm";
const blockMeta: Record<BlockType, { label: string; icon: any }> = {
  TEXT: { label: "Texto", icon: FileText },
  IMAGE: { label: "Imagen", icon: ImageIcon },
  VIDEO: { label: "Video", icon: Video },
  AUDIO: { label: "Audio", icon: Music },
  PDF: { label: "PDF", icon: FileType },
  FLASHCARD: { label: "Flashcards", icon: Layers },
  TABS: { label: "Pestañas", icon: Columns },
};

export function AdminLessonEditorPage() {
  const { courseId, lessonId } = useParams<{
    courseId: string;
    lessonId: string;
  }>();

  const [blocks, setBlocks] = useState<ContentBlockDetail[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const [insertAtIndex, setInsertAtIndex] = useState<number | null>(null);

  const loadBlocks = async () => {
    if (!lessonId) return;
    try {
      const result = await apiAdminRepository.getLessonBlocks(lessonId);
      setBlocks(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBlocks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const handleOpenInsert = (index: number) => {
    setInsertAtIndex(index);
    setShowTypeSelector(true);
  };

  const handleSelectType = async (type: BlockType) => {
    if (!lessonId) return;
    const orderNumber =
      insertAtIndex !== null && insertAtIndex < blocks.length
        ? blocks[insertAtIndex].orderNumber
        : undefined;

    try {
      await apiAdminRepository.createBlock(lessonId, type, orderNumber);
      await loadBlocks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear bloque");
    }
  };

  const handleMove = async (index: number, direction: "up" | "down") => {
    if (!lessonId) return;
    const newBlocks = [...blocks];
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= newBlocks.length) return;

    [newBlocks[index], newBlocks[target]] = [
      newBlocks[target],
      newBlocks[index],
    ];

    // Optimistic update
    setBlocks(newBlocks);

    try {
      await apiAdminRepository.reorderBlocks(
        lessonId,
        newBlocks.map((b) => b.id),
      );
      await loadBlocks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al reordenar");
    }
  };

  const handleDelete = async (blockId: string) => {
    if (!confirm("¿Eliminar este bloque y su contenido?")) return;
    try {
      await apiAdminRepository.deleteBlock(blockId);
      await loadBlocks();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar");
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loadingWrapper}>
        <Spinner size="lg" label="Cargando bloques..." />
      </div>
    );
  }

  if (!courseId) {
    return <p>Lección no encontrada.</p>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to={buildRoute.adminCourseModules(courseId)}>
          <ArrowLeft size={16} /> Volver al curso
        </Link>
      </div>

      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Editor de lección</h1>
          <p className={styles.subtitle}>
            {blocks.length} bloque{blocks.length !== 1 ? "s" : ""} de contenido
          </p>
        </div>
      </header>

      {error && <p className={styles.error}>{error}</p>}

      <Card padding="lg" className={styles.editorCard}>
        <div className={styles.blocksList}>
          <InsertBlockButton onClick={() => handleOpenInsert(0)} />

          {blocks.map((block, index) => {
            const meta = blockMeta[block.blockType];
            const Icon = meta.icon;

            return (
              <div key={block.id} className={styles.blockWrapper}>
                <BlockCard
                  block={block}
                  index={index}
                  total={blocks.length}
                  label={meta.label}
                  icon={<Icon size={16} />}
                  onMoveUp={() => handleMove(index, "up")}
                  onMoveDown={() => handleMove(index, "down")}
                  onDelete={() => handleDelete(block.id)}
                >
                  {block.blockType === "TEXT" && (
                    <TextBlockForm block={block} onSaved={loadBlocks} />
                  )}
                  {block.blockType === "IMAGE" && (
                    <ImageBlockForm block={block} onSaved={loadBlocks} />
                  )}
                  {block.blockType === "VIDEO" && (
                    <VideoBlockForm block={block} onSaved={loadBlocks} />
                  )}
                  {block.blockType === "PDF" && (
                    <PdfBlockForm block={block} onSaved={loadBlocks} />
                  )}
                  {block.blockType === "FLASHCARD" && (
                    <FlashcardsBlockForm block={block} onSaved={loadBlocks} />
                  )}
                  {block.blockType === "TABS" && (
                    <TabsBlockForm block={block} onSaved={loadBlocks} />
                  )}
                  {block.blockType === "AUDIO" && (
                    <AudioBlockForm block={block} onSaved={loadBlocks} />
                  )}
                </BlockCard>

                <InsertBlockButton
                  onClick={() => handleOpenInsert(index + 1)}
                />
              </div>
            );
          })}

          {blocks.length === 0 && (
            <div className={styles.emptyState}>
              <p>Esta lección aún no tiene contenido.</p>
              <p className={styles.hint}>
                Haz click en "Agregar bloque aquí" para empezar.
              </p>
            </div>
          )}
        </div>
      </Card>

      <BlockTypeSelector
        isOpen={showTypeSelector}
        onClose={() => setShowTypeSelector(false)}
        onSelect={handleSelectType}
      />
    </div>
  );
}
