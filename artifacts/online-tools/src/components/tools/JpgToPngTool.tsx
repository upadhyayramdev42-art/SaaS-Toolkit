'use client';

import { useState, useRef } from 'react';
import { Upload, Download, ImageIcon } from 'lucide-react';

export default function JpgToPngTool() {
  const [preview, setPreview] = useState<string | null>(null);
  const [output, setOutput] = useState<string | null>(null);
  const [filename, setFilename] = useState('');
  const [converting, setConverting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    if (!file.type.includes('jpeg') && !file.type.includes('jpg')) {
      alert('Please select a JPG/JPEG file.');
      return;
    }
    setFilename(file.name.replace(/\.(jpg|jpeg)$/i, '.png'));
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
    setOutput(null);
  }

  function convert() {
    if (!preview) return;
    setConverting(true);
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      setOutput(canvas.toDataURL('image/png'));
      setConverting(false);
    };
    img.src = preview;
  }

  function download() {
    if (!output) return;
    const a = document.createElement('a');
    a.href = output;
    a.download = filename;
    a.click();
  }

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div
        className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
        data-testid="dropzone-jpg"
      >
        <input ref={inputRef} type="file" accept=".jpg,.jpeg" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} data-testid="input-jpg-file" />
        {preview ? (
          <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" />
        ) : (
          <div className="space-y-2">
            <Upload className="w-10 h-10 text-muted-foreground mx-auto" />
            <p className="text-sm text-muted-foreground">Click or drag a JPG/JPEG file here</p>
          </div>
        )}
      </div>
      {preview && (
        <button onClick={convert} disabled={converting}
          className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-colors" data-testid="button-convert-jpg">
          {converting ? 'Converting...' : 'Convert to PNG'}
        </button>
      )}
      {output && (
        <div className="space-y-3">
          <div className="p-3 rounded-xl border border-border bg-muted">
            <img src={output} alt="PNG output" className="max-h-48 mx-auto rounded-lg object-contain" />
          </div>
          <button onClick={download} className="w-full py-2.5 rounded-lg bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2" data-testid="button-download-png">
            <Download className="w-4 h-4" /> Download PNG
          </button>
        </div>
      )}
    </div>
  );
}
