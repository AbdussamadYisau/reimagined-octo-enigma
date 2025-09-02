import { useState } from "react";
import { useQuaggaScanner } from "../screens/hook/useBarcodeScanner";

export default function QuaggaScanner() {
  const [lastCode, setLastCode] = useState<string | null>(null);

  useQuaggaScanner({
    onDetected: (code) => setLastCode(code),
    inputId: "scanner",
  });

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-lg font-bold">📷 Scan a Barcode</h1>
      <div
        id="scanner"
        style={{ width: "100%", height: "300px", border: "2px solid #ddd" }}
      />
      {lastCode && (
        <p className="mt-4">
          ✅ Last scanned: <strong>{lastCode}</strong>
        </p>
      )}
    </div>
  );
}
