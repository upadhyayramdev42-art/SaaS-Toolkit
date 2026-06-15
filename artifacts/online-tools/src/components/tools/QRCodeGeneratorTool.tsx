'use client';

import { useState, useRef, useEffect } from 'react';
import { Download, QrCode } from 'lucide-react';
import { cn } from '@/lib/utils';

const sizes = [128, 256, 512] as const;

export default function QRCodeGeneratorTool() {
  const [text, setText] = useState('');
  const [size, setSize] = useState<128 | 256 | 512>(256);
  const [generated, setGenerated] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  async function generate() {
    if (!text.trim() || !canvasRef.current) return;
    try {
      const QRCode = (await import('qrcode')).default;
      await QRCode.toCanvas(canvasRef.current, text, {
        width: size,
        margin: 2,
        color: { dark: '#000000', light: '#ffffff' },
      });
      setGenerated(true);
    } catch {
      alert('Failed to generate QR code. Please try again.');
    }
  }

  function download() {
    if (!canvasRef.current) return;
    const a = document.createElement('a');
    a.href = canvasRef.current.toDataURL('image/png');
    a.download = 'qrcode.png';
    a.click();
  }

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Text or URL</label>
        <textarea
          value={text}
          onChange={(e) => { setText(e.target.value); setGenerated(false); }}
          placeholder="https://example.com or any text..."
          rows={3}
          className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none text-sm"
          data-testid="textarea-qr-text"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Size</label>
        <div className="flex gap-2">
          {sizes.map((s) => (
            <button key={s} onClick={() => setSize(s)}
              className={cn('flex-1 py-2 rounded-lg text-sm font-medium transition-colors border', size === s ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent')}
              data-testid={`button-qr-size-${s}`}>
              {s}px
            </button>
          ))}
        </div>
      </div>
      <button onClick={generate} disabled={!text.trim()}
        className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-50 transition-colors"
        data-testid="button-generate-qr">
        Generate QR Code
      </button>
      <div className="flex flex-col items-center gap-4">
        <div className={cn('p-4 rounded-xl border border-border bg-white', !generated && 'opacity-30')}>
          <canvas ref={canvasRef} width={size} height={size} className="block" data-testid="canvas-qr" />
        </div>
        {!generated && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <QrCode className="w-16 h-16 text-muted-foreground/30" />
          </div>
        )}
        {generated && (
          <button onClick={download}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors"
            data-testid="button-download-qr">
            <Download className="w-4 h-4" /> Download PNG
          </button>
        )}
      </div>
    </div>
  );
}
