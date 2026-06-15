'use client';

import { useState, useRef } from 'react';
import { Upload, Download } from 'lucide-react';

function fmtSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageCompressorTool() {
  const [original, setOriginal] = useState<{ file: File; preview: string; size: number } | null>(null);
  const [compressed, setCompressed] = useState<{ url: string; size: number } | null>(null);
  const [quality, setQuality] = useState(70);
  const [compressing, setCompressing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => setOriginal({ file, preview: e.target?.result as string, size: file.size });
    reader.readAsDataURL(file);
    setCompressed(null);
  }

  async function compress() {
    if (!original) return;
    setCompressing(true);
    try {
      const imageCompression = (await import('browser-image-compression')).default;
      const opts = {
        maxSizeMB: original.size / (1024 * 1024) * (quality / 100),
        maxWidthOrHeight: 4096,
        useWebWorker: true,
        initialQuality: quality / 100,
      };
      const result = await imageCompression(original.file, opts);
      const url = URL.createObjectURL(result);
      setCompressed({ url, size: result.size });
    } catch {
      alert('Compression failed. Please try another image.');
    }
    setCompressing(false);
  }

  const savings = original && compressed ? ((1 - compressed.size / original.size) * 100).toFixed(1) : null;

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
        onClick={() => inputRef.current?.click()} onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }} data-testid="dropzone-compress">
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} data-testid="input-compress-file" />
        {original ? (
          <div className="space-y-2">
            <img src={original.preview} alt="Original" className="max-h-40 mx-auto rounded-lg object-contain" />
            <p className="text-sm text-muted-foreground">Original: {fmtSize(original.size)}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <Upload className="w-10 h-10 text-muted-foreground mx-auto" />
            <p className="text-sm text-muted-foreground">Click or drag an image to compress</p>
          </div>
        )}
      </div>
      {original && (
        <>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Quality: {quality}%</label>
            <input type="range" min={10} max={95} value={quality} onChange={(e) => setQuality(+e.target.value)} className="w-full accent-primary" data-testid="input-compress-quality" />
            <div className="flex justify-between text-xs text-muted-foreground mt-1"><span>Smaller file</span><span>Higher quality</span></div>
          </div>
          <button onClick={compress} disabled={compressing}
            className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-colors" data-testid="button-compress">
            {compressing ? 'Compressing...' : 'Compress Image'}
          </button>
        </>
      )}
      {compressed && original && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Original', value: fmtSize(original.size), color: '' },
              { label: 'Compressed', value: fmtSize(compressed.size), color: 'text-primary' },
              { label: 'Saved', value: `${savings}%`, color: 'text-green-500' },
            ].map(({ label, value, color }) => (
              <div key={label} className="p-3 rounded-xl bg-muted">
                <div className={`text-lg font-bold ${color || 'text-foreground'}`}>{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
          <a href={compressed.url} download={`compressed-${original.file.name}`}
            className="w-full py-2.5 rounded-lg bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2" data-testid="link-download-compressed">
            <Download className="w-4 h-4" /> Download Compressed Image
          </a>
        </div>
      )}
    </div>
  );
}
