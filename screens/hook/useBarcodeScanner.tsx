import { useEffect } from "react";
import Quagga from "@ericblade/quagga2";

type UseQuaggaScannerProps = {
  onDetected: (code: string) => void;
  inputId?: string; // optional ID for the video container
};

export const useQuaggaScanner = ({
  onDetected,
  inputId = "scanner",
}: UseQuaggaScannerProps) => {
  useEffect(() => {
    Quagga.init(
      {
        inputStream: {
          type: "LiveStream",
          target: document.querySelector(`#${inputId}`), // where video gets rendered
          constraints: {
            facingMode: "environment", // back camera on mobile
          },
        },
        decoder: {
          readers: ["code_128_reader", "ean_reader", "upc_reader"], // choose formats you need
        },
        locate: true,
      },
      (err) => {
        if (err) {
          console.error("Quagga init failed:", err);
          return;
        }
        Quagga.start();
      }
    );

    Quagga.onDetected((result) => {
      if (result?.codeResult?.code) {
        onDetected(result.codeResult.code);
      }
    });

    return () => {
      Quagga.stop();
      Quagga.offDetected(() => {});
    };
  }, [onDetected, inputId]);
};
