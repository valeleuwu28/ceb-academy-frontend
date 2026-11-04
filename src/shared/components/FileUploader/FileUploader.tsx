import { useRef, useState, type DragEvent } from "react";
import { Upload, Link as LinkIcon, X, Loader2 } from "lucide-react";
import { Button } from "@shared/components/Button";
import { Input } from "@shared/components/Input";
import { apiAdminRepository } from "@features/admin/infrastructure/ApiAdminRepository";
import styles from "./FileUploader.module.css";

interface FileUploaderProps {
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  label?: string;
  helperText?: string;
  placeholder?: string;
}

export function FileUploader({
  value,
  onChange,
  accept = "image/*",
  label = "Archivo",
  helperText,
  placeholder = "/uploads/... o https://...",
}: FileUploaderProps) {
  const [mode, setMode] = useState<"url" | "upload">("url");
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setIsUploading(true);
    try {
      const result = await apiAdminRepository.uploadFile(file);
      onChange(result.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al subir");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${mode === "url" ? styles.tabActive : ""}`}
          onClick={() => setMode("url")}
        >
          <LinkIcon size={14} /> Pegar URL
        </button>
        <button
          type="button"
          className={`${styles.tab} ${mode === "upload" ? styles.tabActive : ""}`}
          onClick={() => setMode("upload")}
        >
          <Upload size={14} /> Subir archivo
        </button>
      </div>

      {mode === "url" ? (
        <Input
          label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          fullWidth
        />
      ) : (
        <div
          className={`${styles.dropzone} ${dragActive ? styles.dropzoneActive : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          {isUploading ? (
            <>
              <Loader2 size={24} className={styles.spin} />
              <p>Subiendo...</p>
            </>
          ) : (
            <>
              <Upload size={24} />
              <p>
                Arrastra un archivo aquí o <strong>haz click</strong>
              </p>
              <span className={styles.smallText}>Máximo 200 MB</span>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
            hidden
          />
        </div>
      )}

      {value && (
        <div className={styles.preview}>
          <span className={styles.url}>{value}</span>
          <button
            type="button"
            onClick={() => onChange("")}
            className={styles.clearButton}
            aria-label="Limpiar"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {helperText && !error && <p className={styles.helper}>{helperText}</p>}
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
