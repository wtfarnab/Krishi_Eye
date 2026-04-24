import { motion } from 'motion/react';
import { Loader2, Leaf } from 'lucide-react';

export function LoadingState() {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-12 shadow-2xl">
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Animated Icons */}
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 className="w-16 h-16 text-green-500" />
            </motion.div>

            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Leaf className="w-8 h-8 text-cyan-400" />
            </motion.div>
          </div>

          {/* Loading Text */}
          <div className="text-center space-y-2">
            <h3 className="text-xl font-semibold text-white">
              Krishi Eye is analyzing your crop...
            </h3>
            <p className="text-sm text-gray-400">
              Detecting diseases with AI precision
            </p>
          </div>

          {/* Progress Dots */}
          <div className="flex space-x-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="w-2 h-2 bg-green-500 rounded-full"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
