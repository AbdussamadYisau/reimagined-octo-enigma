import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader, IScannerControls } from "@zxing/browser";

export function useBarcodeScanner(onResult: (code: string) => void) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [scanning, setScanning] = useState(false);
  const controlsRef = useRef<IScannerControls | null>(null);

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();

    if (videoRef.current) {
      setScanning(true);
      codeReader
        .decodeFromVideoDevice(
          undefined, // auto-select back camera
          videoRef.current,
          (result, error, controls) => {
            controlsRef.current = controls;
            if (result) {
              onResult(result.getText());
            }
            // error is often just "no code found in this frame", so ignore
          }
        )
        .catch((err) => {
          console.error("Error starting barcode scan", err);
          setScanning(false);
        });
    }

    return () => {
      controlsRef.current?.stop();
      setScanning(false);
    };
  }, [onResult]);

  return { videoRef, scanning };
}
