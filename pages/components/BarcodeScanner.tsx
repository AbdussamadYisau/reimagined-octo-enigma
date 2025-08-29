import React, { useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";

type ImageBarcodeScannerProps = {
  onDetected: (code: string) => void;
};

export function ImageBarcodeScanner({ onDetected }: ImageBarcodeScannerProps) {
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!event.target.files?.length) return;

    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = async () => {
      if (!reader.result) return;
      try {
        const codeReader = new BrowserMultiFormatReader();
        const decoded = await codeReader.decodeFromImageUrl(
          reader.result as string
        );
        onDetected(decoded.getText());
        setError(null);
      } catch (err) {
        setError("No barcode found in this image.");
      }
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <input
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
      />
      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
}
