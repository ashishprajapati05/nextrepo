import { Upload, Image as ImageIcon, X } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  selectedFile?: File | null;
  isAnalyzing?: boolean;
}

export function UploadZone({ onFileSelect, selectedFile, isAnalyzing }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setPreview(null); // Reset preview before loading new image
      onFileSelect(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(null); // Reset preview before loading new image
      onFileSelect(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [onFileSelect]);

  const handleClear = useCallback(() => {
    setPreview(null);
    onFileSelect(null as any);
  }, [onFileSelect]);

  if (preview && selectedFile) {
    return (
      <Card className="relative overflow-hidden">
        <img
          src={preview}
          alt="Selected leaf"
          className="w-full h-96 object-cover"
          data-testid="img-preview"
        />
        {!isAnalyzing && (
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-4 right-4"
            onClick={handleClear}
            data-testid="button-clear-image"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
          <p className="text-white text-sm font-medium" data-testid="text-filename">
            {selectedFile.name}
          </p>
          <p className="text-white/80 text-xs">
            {(selectedFile.size / 1024).toFixed(1)} KB
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative border-2 border-dashed rounded-lg transition-all duration-300
        ${isDragging ? "border-primary bg-accent" : "border-border hover:border-primary/50"}
      `}
      data-testid="dropzone-upload"
      role="button"
      tabIndex={0}
      aria-label="Upload leaf image by dragging and dropping or clicking to browse"
    >
      <label htmlFor="file-upload" className="flex flex-col items-center justify-center min-h-96 cursor-pointer p-8">
        <div className={`
          w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors
          ${isDragging ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}
        `}>
          <Upload className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-semibold mb-2 text-foreground">
          {isDragging ? "Drop your image here" : "Upload Leaf Image"}
        </h3>
        <p className="text-muted-foreground text-center mb-4 max-w-sm">
          Drag and drop a leaf image here, or click to browse your files
        </p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
          <ImageIcon className="w-4 h-4" />
          <span>Supports: JPG, PNG, WebP • Max 10MB</span>
        </div>
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="sr-only"
          data-testid="input-file"
          aria-label="Choose a leaf image file"
        />
      </label>
    </div>
  );
}
