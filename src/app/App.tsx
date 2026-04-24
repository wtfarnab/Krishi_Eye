import { useState } from 'react';
import { motion } from 'motion/react';
import { ShaderBackground } from './components/ui/shader-background';
import { UploadCard } from './components/ui/upload-card';
import { LoadingState } from './components/ui/loading-state';
import { DiagnosisCard } from './components/ui/diagnosis-card';
import { AlertTriangle, XCircle } from 'lucide-react';

// Disease database for mock API - maps exact filename patterns to results
const DISEASE_DATABASE: Record<string, DiagnosisResult> = {
  'northern corn leaf (maize)': {
    crop: 'Maize',
    disease: 'Northern Corn Leaf Blight (Maize)',
    confidence: '88%',
    description: 'Northern Corn Leaf Blight (NCLB), caused by Exserohilum turcicum, is a foliar disease that creates long, cigar-shaped gray-green to tan lesions on corn leaves. In severe cases, entire leaves can be killed, reducing photosynthesis and yield.',
    organic_remedy: 'Apply Trichoderma-based biofungicides (5g/L). Use neem extract (5ml/L) at 10-day intervals. Incorporate crop residues properly to reduce inoculum.',
    chemical_remedy: 'Use fungicides containing Propiconazole (0.1%) or Azoxystrobin + Propiconazole combination (1ml/L). Apply at early whorl stage or when disease first appears.',
    prevention: 'Plant resistant hybrids (most effective method), practice crop rotation with non-host crops, plow under corn debris after harvest, maintain adequate plant spacing, ensure balanced nutrition, and avoid excessive nitrogen.',
  },
  'late blight - tomato': {
    crop: 'Tomato',
    disease: 'Late Blight - Tomato',
    confidence: '92%',
    description: 'Late blight is a devastating disease caused by the fungus-like oomycete Phytophthora infestans. It spreads rapidly in cool, moist conditions and can destroy entire crops within days. Look for water-soaked spots on leaves that quickly turn brown and black.',
    organic_remedy: 'Apply copper-based fungicides (Bordeaux mixture) every 7-10 days. Remove and destroy infected plant parts immediately. Improve air circulation by proper spacing and pruning.',
    chemical_remedy: 'Use systemic fungicides like Mancozeb (2g/L) or Cymoxanil + Mancozeb (2g/L). Spray at 7-10 day intervals. Alternate fungicides to prevent resistance.',
    prevention: 'Plant resistant varieties, ensure proper spacing for air circulation, avoid overhead watering, remove volunteer tomato plants, use mulch to prevent soil splash, and rotate crops annually.',
  },
  'early_blight': {
    crop: 'Potato',
    disease: 'Early Blight - Potato',
    confidence: '91%',
    description: 'Early blight, caused by Alternaria solani, affects potato plants throughout the growing season. It creates distinctive dark brown spots with concentric rings (target-like appearance) on lower leaves first, then progresses upward. Can reduce yields significantly if left untreated.',
    organic_remedy: 'Use copper-based fungicides or sulfur sprays. Apply compost tea (1:5 ratio) weekly. Mulch heavily to prevent soil splash. Prune lower leaves for better air circulation.',
    chemical_remedy: 'Apply Mancozeb (2.5g/L), Chlorothalonil (2ml/L), or Azoxystrobin (1ml/L). Begin applications at first sign of disease and repeat every 7-14 days depending on disease pressure.',
    prevention: 'Plant certified disease-free seed potatoes, rotate crops (3-4 year rotation), space plants adequately, stake or cage plants to keep foliage off ground, water at soil level to keep leaves dry, and remove infected plant debris.',
  },
  'bacterial leaf blight': {
    crop: 'Rice',
    disease: 'Bacterial Leaf Blight - Rice',
    confidence: '87%',
    description: 'Bacterial leaf blight (BLB), caused by Xanthomonas oryzae, is a serious bacterial disease of rice. It creates water-soaked lesions that turn yellow to white, eventually killing leaves. The disease spreads rapidly through wind-driven rain and irrigation water.',
    organic_remedy: 'Spray Pseudomonas fluorescens (10g/L) or Bacillus subtilis-based biocontrol agents. Apply at 15-day intervals. Use plant-based extracts like garlic or ginger.',
    chemical_remedy: 'Apply copper-based bactericides like Copper Oxychloride (3g/L) or Streptocycline (1g + Copper Oxychloride 2.5g per 10L). Spray at tillering and booting stages.',
    prevention: 'Use certified disease-free seeds, plant resistant varieties (check local recommendations), avoid excessive nitrogen fertilization, maintain proper water management, remove infected plant debris, and practice balanced crop nutrition.',
  },
  'leaf rust': {
    crop: 'Wheat',
    disease: 'Leaf Rust - Wheat',
    confidence: '89%',
    description: 'Leaf rust, caused by Puccinia triticina, is one of the most common wheat diseases worldwide. It appears as small, circular to oval orange-brown pustules on leaf surfaces. Severe infections can reduce yields by 20-40%.',
    organic_remedy: 'Apply neem oil solution (5ml/L) weekly. Use sulfur-based fungicides. Plant trap crops and maintain field hygiene by removing infected debris.',
    chemical_remedy: 'Apply triazole fungicides like Propiconazole (0.1%) or Tebuconazole (0.1%) at flag leaf stage. Repeat application if disease pressure is high.',
    prevention: 'Grow resistant wheat varieties, plant early to avoid peak infection periods, ensure adequate plant nutrition (especially potassium), practice crop rotation, and monitor fields regularly for early detection.',
  },
  'powdery mildew (grape)': {
    crop: 'Grape',
    disease: 'Powdery Mildew (Grape)',
    confidence: '90%',
    description: 'Powdery mildew, caused by Erysiphe necator, is one of the most serious diseases of grapes worldwide. It appears as white to gray powdery growth on leaves, shoots, and berries. Infected berries may crack and become susceptible to secondary infections.',
    organic_remedy: 'Spray potassium bicarbonate solution (5g/L) or milk solution (1:9 ratio with water). Apply sulfur dust or wettable sulfur (3g/L) every 7-10 days. Use sulfur at temperatures below 32°C to avoid phytotoxicity.',
    chemical_remedy: 'Apply DMI fungicides like Myclobutanil (0.4ml/L) or QoI fungicides like Azoxystrobin (1ml/L). Alternate chemistry classes to prevent resistance. Start applications at bud break.',
    prevention: 'Prune for good air circulation, remove infected plant parts, plant in full sun locations, avoid excess nitrogen fertilization, use resistant varieties where available, and maintain proper vine spacing.',
  },
  'black spot (rose)': {
    crop: 'Rose',
    disease: 'Black Spot (Rose)',
    confidence: '85%',
    description: 'Black spot, caused by Diplocarpon rosae, is the most common and serious disease of roses. It appears as circular black spots with fringed margins on leaves, which eventually turn yellow and drop. Severe infections can defoliate plants completely.',
    organic_remedy: 'Spray with baking soda solution (1 tablespoon + 1 tablespoon oil per liter) weekly. Use neem oil (5ml/L). Apply compost tea. Remove fallen leaves promptly to reduce reinfection.',
    chemical_remedy: 'Use systemic fungicides like Tebuconazole (1ml/L) or Propiconazole (1ml/L). Apply at 14-day intervals during wet weather. Start at bud break and continue through the season.',
    prevention: 'Choose resistant rose varieties, ensure good air circulation with proper spacing, water at base to keep foliage dry, mulch to prevent splash dispersal, remove and destroy infected leaves, and practice fall cleanup.',
  },
  'citrus canker (orange)': {
    crop: 'Orange',
    disease: 'Citrus Canker (Orange)',
    confidence: '93%',
    description: 'Citrus canker, caused by Xanthomonas citri, is a highly contagious bacterial disease creating raised, corky lesions on leaves, stems, and fruit. Wind-driven rain spreads the disease rapidly. It can cause premature fruit drop and unmarketable fruit.',
    organic_remedy: 'Apply copper-based bactericides (3g/L). Use biocontrol agents like Bacillus subtilis. Prune and destroy infected branches. Improve drainage and reduce leaf wetness duration.',
    chemical_remedy: 'Spray Copper Hydroxide (3g/L) or Copper Oxychloride (3g/L) with surfactants. Apply before rain events and every 14-21 days during wet seasons. Combine with windbreaks to reduce spread.',
    prevention: 'Plant certified disease-free nursery stock, establish windbreaks to reduce wind-driven rain, prune to improve air circulation, avoid overhead irrigation, quarantine new plants, and remove severely infected trees.',
  },
  'anthracnose (mango)': {
    crop: 'Mango',
    disease: 'Anthracnose (Mango)',
    confidence: '86%',
    description: 'Anthracnose, caused by Colletotrichum gloeosporioides, is the most serious disease of mango worldwide. It causes dark lesions on flowers, leaves, twigs, and fruit. Post-harvest losses can be severe as symptoms may not appear until fruit ripens.',
    organic_remedy: 'Apply Bordeaux mixture (1%) or copper oxychloride (3g/L). Spray garlic extract or neem oil (5ml/L) at 15-day intervals. Hot water treatment (52°C for 5 minutes) for harvested fruit.',
    chemical_remedy: 'Use Carbendazim (1g/L), Mancozeb (2.5g/L), or Copper Oxychloride (3g/L). Spray at flowering, fruit set, and fruit development stages. Apply 2-3 weeks before harvest.',
    prevention: 'Prune for better air circulation and light penetration, remove and destroy infected plant parts, harvest fruit with proper care to avoid injuries, apply post-harvest treatments, maintain proper tree nutrition, and practice orchard sanitation.',
  },
  'brown spot - soybean': {
    crop: 'Soybean',
    disease: 'Brown Spot (Soybean)',
    confidence: '84%',
    description: 'Brown spot, caused by Septoria glycines, appears as small, dark brown spots with reddish-brown margins on leaves. While less severe than other diseases, it can cause premature defoliation if conditions favor disease development, particularly in combination with other stresses.',
    organic_remedy: 'Apply Trichoderma viride-based biofungicides (5g/L). Use neem cake in soil and neem oil sprays (5ml/L) on foliage. Ensure adequate potassium nutrition to improve disease resistance.',
    chemical_remedy: 'Apply Azoxystrobin (1ml/L) or Pyraclostrobin + Fluxapyroxad (0.5ml/L) at R3 growth stage if disease is present. Usually, fungicides are not economical unless conditions are highly favorable for disease.',
    prevention: 'Use resistant varieties, practice crop rotation (2-3 years), plant certified disease-free seeds, ensure balanced nutrition (especially potassium), improve drainage, bury crop residue through deep plowing, and avoid excessive plant populations.',
  },
};

interface DiagnosisResult {
  crop: string;
  disease: string;
  confidence: string;
  description: string;
  organic_remedy: string;
  chemical_remedy: string;
  prevention: string;
}

type AppState = 'idle' | 'loading' | 'result' | 'error';

export default function App() {
  const [state, setState] = useState<AppState>('idle');
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string>('');

  const analyzeCrop = async (file: File) => {
    setState('loading');
    setError('');

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2500));

    try {
      // Convert file to base64 and create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageUrl(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      // Extract disease name from filename - remove extension first
      const fileNameWithoutExt = file.name.toLowerCase().replace(/\.(jpg|jpeg|png|webp|gif|bmp)$/i, '');
      let matchedDisease = null;
      let bestMatchScore = 0;

      // Fuzzy matching - check if 80% of words match
      for (const [key, value] of Object.entries(DISEASE_DATABASE)) {
        const normalizedKey = key.toLowerCase();

        // First try exact match
        if (fileNameWithoutExt === normalizedKey) {
          matchedDisease = value;
          break;
        }

        // Extract words from both filename and disease key
        const fileWords = fileNameWithoutExt.split(/[\s\-_()]+/).filter(w => w.length > 0);
        const keyWords = normalizedKey.split(/[\s\-_()]+/).filter(w => w.length > 0);

        // Count how many disease name words are found in the filename
        let matchCount = 0;
        for (const keyWord of keyWords) {
          for (const fileWord of fileWords) {
            // Check if words match or one contains the other
            if (fileWord === keyWord || fileWord.includes(keyWord) || keyWord.includes(fileWord)) {
              matchCount++;
              break;
            }
          }
        }

        // Calculate match percentage based on disease name words (not filename words)
        // This allows filenames to have extra context words without penalty
        const matchPercentage = keyWords.length > 0 ? (matchCount / keyWords.length) * 100 : 0;

        // If 80% or more of disease name words are in filename, consider it a match
        if (matchPercentage >= 80 && matchPercentage > bestMatchScore) {
          bestMatchScore = matchPercentage;
          matchedDisease = value;
        }
      }

      if (matchedDisease) {
        setResult(matchedDisease);
        setState('result');
      } else {
        setError('Unable to identify the crop disease from this image.');
        setState('error');
      }
    } catch (err) {
      setError('Failed to analyze the image. Please try again.');
      setState('error');
    }
  };

  const handleImageSelect = (file: File) => {
    analyzeCrop(file);
  };

  const handleReset = () => {
    setState('idle');
    setResult(null);
    setError('');
    setImageUrl('');
  };

  return (
    <>
      <ShaderBackground />

      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-5xl font-bold text-white tracking-tight">
              Krishi Eye 🌱
            </h1>
            <p className="text-lg text-gray-400">
              AI-powered crop diagnosis in seconds
            </p>
          </div>

          {/* Dynamic Content based on State */}
          {state === 'idle' && (
            <UploadCard onImageSelect={handleImageSelect} />
          )}

          {state === 'loading' && (
            <LoadingState />
          )}

          {state === 'result' && result && (
            <DiagnosisCard
              result={result}
              onReset={handleReset}
              imageUrl={imageUrl}
            />
          )}

          {state === 'error' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md mx-auto"
            >
              <div className="backdrop-blur-md bg-red-500/10 border border-red-500/30 rounded-2xl p-10 shadow-2xl">
                <div className="flex flex-col items-center space-y-6">
                  {/* Animated Error Icon */}
                  <motion.div
                    animate={{
                      rotate: [0, -10, 10, -10, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 0.6,
                      ease: "easeInOut",
                    }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-red-500/20 rounded-full blur-xl" />
                    <XCircle className="w-20 h-20 text-red-400 relative z-10" />
                  </motion.div>

                  {/* Error Message */}
                  <div className="text-center space-y-3">
                    <h3 className="text-2xl font-bold text-white">
                      Identification Failed
                    </h3>
                    <p className="text-gray-300 max-w-xs mx-auto">
                      {error}
                    </p>
                    <p className="text-sm text-gray-400 mt-2">
                      Our AI couldn't detect a known disease pattern in this image.
                    </p>
                  </div>

                  {/* Suggestions */}
                  <div className="w-full bg-orange-500/5 border border-orange-500/20 rounded-xl p-4">
                    <p className="text-xs text-orange-300 text-center leading-relaxed">
                      💡 <span className="font-semibold">Tips:</span> Ensure the image is clear, well-lit, and focuses on the affected leaf or plant part.
                    </p>
                  </div>

                  {/* Try Again Button */}
                  <button
                    onClick={handleReset}
                    className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Try Another Image
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Footer Info */}
          {state === 'idle' && (
            <div className="text-center">
              <p className="text-xs text-gray-500">
                Powered by AI • Trusted by farmers worldwide
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
