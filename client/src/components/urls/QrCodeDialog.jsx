import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { QrCode, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const QrCodeDialog = ({ url }) => {
  const [qrCode, setQrCode] = useState("");

  const shortUrl =
    `${import.meta.env.VITE_SHORT_URL}/${url.shortCode}`;

  useEffect(() => {
    const generateQrCode = async () => {
      try {
        const qrDataUrl = await QRCode.toDataURL(shortUrl, {
          width: 300,
          margin: 2,
        });

        setQrCode(qrDataUrl);
      } catch (error) {
        console.error("QR generation failed:", error);
      }
    };

    generateQrCode();
  }, [shortUrl]);

  const handleDownload = () => {
    if (!qrCode) return;

    const link = document.createElement("a");

    link.href = qrCode;
    link.download = `${url.shortCode}-qr.png`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          title="View QR Code"
        >
          <QrCode size={16} />
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>QR Code</DialogTitle>

          <DialogDescription>
            Scan this QR code to open your shortened URL.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4">

          {qrCode && (
            <img
              src={qrCode}
              alt={`QR code for ${shortUrl}`}
              className="w-64 h-64 rounded-md border"
            />
          )}

          <p className="text-sm text-muted-foreground break-all text-center">
            {shortUrl}
          </p>

          <Button
            onClick={handleDownload}
            disabled={!qrCode}
            className="w-full"
          >
            <Download size={16} />
            Download QR
          </Button>

        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QrCodeDialog;