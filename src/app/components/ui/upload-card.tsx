import { Upload, Camera } from 'lucide-react';
import { useRef } from 'react';

interface UploadCardProps {
  onImageSelect: (file: File) => void;
}

export function UploadCard({ onImageSelect }: UploadCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
        <div className="space-y-6">
          {/* Upload Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-green-500/30 rounded-xl p-12 cursor-pointer transition-all hover:border-green-500/60 hover:bg-green-500/5 group"
          >
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <Camera className="w-16 h-16 text-green-500/70 group-hover:text-green-500 transition-colors" />
                <Upload className="w-8 h-8 text-cyan-400 absolute -bottom-1 -right-1" />
              </div>

              <div className="text-center">
                <p className="text-white font-medium">
                  Upload or Capture Crop Image
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Click to select from your device
                </p>
              </div>

              <div className="text-xs text-gray-500">
                Supports: JPG, PNG, WEBP
              </div>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Info */}
          <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
            <p className="text-xs text-green-300/80 text-center">
              📸 For best results, capture a clear image of the affected leaf
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
