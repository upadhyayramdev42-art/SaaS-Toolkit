'use client';

import { useState, useRef } from 'react';
import { Upload, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

type Fmt = 'image/png' | 'image/jpeg' | 'image/webp';
const formats: { label: string; value: Fmt; ext: string }[] = [
  { label: 'PNG', value: 'image/png', ext: 'png' },
  { label: 'JPG', value: 'image/jpeg', ext: 'jpg' },
  { label: 'WebP', value: 'image/webp', ext: 'webp' },
];

export default function ImageConverterTool() {
  const [preview, setPreview] = useState<string | null>(null);
  const [origName, setOrigName] = useState('');
  const [output, setOutput] = useState<string | null>(null);
  const [format, setFormat] = useState<Fmt>('image/png');
  const [quality, setQuality] = useState(90);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    setOrigName(file.name.replace(/\.[^.]+$/, ''));
    const reader = new FileReader();
    reader.onload = (e) => { setPreview(e.target?.result as string); setOutput(null); };
    reader.readAsDataURL(file);
  }

  function convert() {
    if (!preview) return;
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d')!;
      if (format === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); }
      ctx.drawImage(img, 0, 0);
      setOutput(canvas.toDataURL(format, quality / 100));
    };
    img.src = preview;
  }

  const ext = formats.find((f) => f.value === format)?.ext || 'png';

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
        onClick={() => inputRef.current?.click()} onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }} data-testid="dropzone-image">
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} data-testid="input-image-file" />
        {preview ? <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" />
          : <div className="space-y-2"><Upload className="w-10 h-10 text-muted-foreground mx-auto" /><p className="text-sm text-muted-foreground">Click or drag any image here</p></div>}
      </div>
      {preview && (
        <>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Convert to</label>
            <div className="flex gap-2">
              {formats.map((f) => (
                <button key={f.value} onClick={() => setFormat(f.value)}
                  className={cn('flex-1 py-2 rounded-lg text-sm font-medium transition-colors border', format === f.value ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent')}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          {format !== 'image/png' && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Quality: {quality}%</label>
              <input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(+e.target.value)} className="w-full accent-primary" data-testid="input-image-quality" />
            </div>
          )}
          <button onClick={convert} className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors" data-testid="button-convert-image">
            Convert Image
          </button>
        </>
      )}
      {output && (
        <div className="space-y-3">
          <img src={output} alt="Converted" className="max-h-48 mx-auto rounded-lg object-contain border border-border" />
          <a href={output} download={`${origName}.${ext}`}
            className="w-full py-2.5 rounded-lg bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2" data-testid="link-download-converted">
            <Download className="w-4 h-4" /> Download {ext.toUpperCase()}
          </a>
        </div>
      )}
    </div>
  );
}
