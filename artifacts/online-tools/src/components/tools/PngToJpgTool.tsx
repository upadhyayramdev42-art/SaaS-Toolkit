'use client';

import { useState, useRef } from 'react';
import { Upload, Download } from 'lucide-react';

export default function PngToJpgTool() {
  const [preview, setPreview] = useState<string | null>(null);
  const [output, setOutput] = useState<string | null>(null);
  const [filename, setFilename] = useState('');
  const [quality, setQuality] = useState(90);
  const [converting, setConverting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    if (!file.type.includes('png')) { alert('Please select a PNG file.'); return; }
    setFilename(file.name.replace(/\.png$/i, '.jpg'));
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
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      setOutput(canvas.toDataURL('image/jpeg', quality / 100));
      setConverting(false);
    };
    img.src = preview;
  }

  function download() {
    if (!output) return;
    const a = document.createElement('a');
    a.href = output; a.download = filename; a.click();
  }

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
        onClick={() => inputRef.current?.click()} onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }} data-testid="dropzone-png">
        <input ref={inputRef} type="file" accept=".png" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} data-testid="input-png-file" />
        {preview ? <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" />
          : <div className="space-y-2"><Upload className="w-10 h-10 text-muted-foreground mx-auto" /><p className="text-sm text-muted-foreground">Click or drag a PNG file here</p></div>}
      </div>
      {preview && (
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Quality: {quality}%</label>
          <input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(+e.target.value)} className="w-full accent-primary" data-testid="input-jpg-quality" />
        </div>
      )}
      {preview && (
        <button onClick={convert} disabled={converting}
          className="w-full py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 disabled:opacity-60 transition-colors" data-testid="button-convert-png">
          {converting ? 'Converting...' : 'Convert to JPG'}
        </button>
      )}
      {output && (
        <div className="space-y-3">
          <img src={output} alt="JPG output" className="max-h-48 mx-auto rounded-lg object-contain border border-border" />
          <button onClick={download} className="w-full py-2.5 rounded-lg bg-green-600 text-white font-semibold text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2" data-testid="button-download-jpg">
            <Download className="w-4 h-4" /> Download JPG
          </button>
        </div>
      )}
    </div>
  );
}
