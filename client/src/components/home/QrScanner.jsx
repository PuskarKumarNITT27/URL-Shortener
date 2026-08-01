import { useEffect, useRef, useState } from "react";
import { Camera, X } from "lucide-react";
import { toast } from "sonner";

const QrScanner = ({ onScan }) => {
  const [open, setOpen] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    let stream;
    let timer;
    let stopped = false;

    const start = async () => {
      if (!("BarcodeDetector" in window)) {
        toast.error("QR scanning is not supported by this browser. Use Chrome or Edge.");
        setOpen(false);
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        timer = window.setInterval(async () => {
          if (stopped || !videoRef.current?.videoWidth) return;
          const codes = await detector.detect(videoRef.current);
          if (codes[0]?.rawValue) {
            stopped = true;
            onScan(codes[0].rawValue);
            setOpen(false);
          }
        }, 500);
      } catch {
        toast.error("Camera permission is required to scan a QR code.");
        setOpen(false);
      }
    };

    start();
    return () => {
      stopped = true;
      if (timer) clearInterval(timer);
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [open, onScan]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600">
        <Camera className="h-4 w-4" /> Scan QR code
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between"><p className="font-semibold">Scan QR code</p><button onClick={() => setOpen(false)} className="icon-button"><X className="h-5 w-5" /></button></div>
            <video ref={videoRef} muted playsInline className="aspect-square w-full rounded-xl bg-black object-cover" />
            <p className="mt-3 text-center text-xs text-slate-500">Point the camera at a Shortify QR code.</p>
          </div>
        </div>
      )}
    </>
  );
};

export default QrScanner;
