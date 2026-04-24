import { AlertCircle, Leaf, Droplet, Shield, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface DiagnosisResult {
  crop: string;
  disease: string;
  confidence: string;
  description: string;
  organic_remedy: string;
  chemical_remedy: string;
  prevention: string;
}

interface DiagnosisCardProps {
  result: DiagnosisResult;
  onReset: () => void;
  imageUrl?: string;
}

export function DiagnosisCard({ result, onReset, imageUrl }: DiagnosisCardProps) {
  const confidenceNum = parseInt(result.confidence);
  const confidenceColor = confidenceNum >= 80 ? 'bg-green-500' : confidenceNum >= 60 ? 'bg-yellow-500' : 'bg-orange-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600/20 to-cyan-600/20 border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-1">
                {result.crop}
              </h2>
              <div className="flex items-center space-x-3">
                <p className="text-xl text-red-400 font-medium">
                  {result.disease}
                </p>
                <span className={`px-3 py-1 ${confidenceColor} rounded-full text-xs font-semibold text-white`}>
                  {result.confidence} AI Estimate
                </span>
              </div>
            </div>
            {imageUrl && (
              <div className="ml-4">
                <img
                  src={imageUrl}
                  alt="Analyzed crop"
                  className="w-20 h-20 rounded-lg object-cover border-2 border-white/20"
                />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <AlertCircle className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-semibold text-white">About This Disease</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {result.description}
            </p>
          </div>

          <div className="border-t border-white/10" />

          {/* Remedies */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Organic Remedy */}
            <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Leaf className="w-5 h-5 text-green-400" />
                <h3 className="font-semibold text-green-300">Organic Remedy</h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                {result.organic_remedy}
              </p>
            </div>

            {/* Chemical Remedy */}
            <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Droplet className="w-5 h-5 text-cyan-400" />
                <h3 className="font-semibold text-cyan-300">Chemical Remedy</h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                {result.chemical_remedy}
              </p>
            </div>
          </div>

          <div className="border-t border-white/10" />

          {/* Prevention */}
          <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Shield className="w-5 h-5 text-blue-400" />
              <h3 className="font-semibold text-blue-300">Prevention Tips</h3>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {result.prevention}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white/5 border-t border-white/10 p-4">
          <button
            onClick={onReset}
            className="w-full bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 text-white font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center space-x-2"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Analyze Another Crop</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
