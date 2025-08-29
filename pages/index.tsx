import React, { useState } from "react";
import { ImageBarcodeScanner } from "../screen/components/BarcodeScanner";

export default function PackingPage() {
  const [lastCode, setLastCode] = useState<string | null>(null);

  return (
    <div>
      <h1>Scan Barcode</h1>
      <ImageBarcodeScanner onDetected={setLastCode} />
      {lastCode && (
        <p className="mt-4">
          ✅ Last scanned code: <strong>{lastCode}</strong>
        </p>
      )}
    </div>
  );
}
