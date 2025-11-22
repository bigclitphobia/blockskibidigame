import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const UnityGameFrame = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const unityInstanceRef = useRef(null);

  // R2 Bucket URL - set this in your .env file
  const UNITY_BUILD_URL = import.meta.env.VITE_UNITY_BUILD_URL || 'https://your-r2-bucket.r2.dev';

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `${UNITY_BUILD_URL}/Build/Game.loader.js`;
    
    script.onload = () => {
      const canvas = document.querySelector("#unity-canvas");
      
      createUnityInstance(canvas, {
        dataUrl: `${UNITY_BUILD_URL}/Build/Game.data`,
        frameworkUrl: `${UNITY_BUILD_URL}/Build/Game.framework.js`,
        codeUrl: `${UNITY_BUILD_URL}/Build/Game.wasm`,
        streamingAssetsUrl: `${UNITY_BUILD_URL}/StreamingAssets`,
        companyName: "BIG BLOCK CREW",
        productName: "BLOCK SKIBIDI",
        productVersion: "1.0.5",
      }, (progress) => {
        setLoadingProgress(Math.round(progress * 100));
      }).then((unityInstance) => {
        unityInstanceRef.current = unityInstance;
        setIsLoading(false);
        console.log("✅ Unity loaded from R2!");
      }).catch((error) => {
        console.error("❌ Unity loading error:", error);
        setIsLoading(false);
      });
    };

    script.onerror = () => {
      console.error("❌ Failed to load Unity loader from R2");
      setIsLoading(false);
    };

    document.body.appendChild(script);

    return () => {
      if (unityInstanceRef.current) {
        unityInstanceRef.current.Quit();
      }
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [UNITY_BUILD_URL]);

  return (
    <div className="relative rounded-xl overflow-hidden bg-minecraft-coal">
      {/* Loading Screen */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-minecraft-coal z-10"
          style={{ width: '960px', height: '600px' }}
        >
          <div className="text-center space-y-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="text-5xl"
            >
              🚤
            </motion.div>
            
            <h3 className="text-lg text-minecraft-gold">Loading Game...</h3>
            
            <div className="w-64">
              <div className="stat-bar h-4">
                <motion.div
                  animate={{ width: `${loadingProgress}%` }}
                  className="stat-bar-fill bg-minecraft-emerald"
                />
              </div>
              <p className="text-xs text-minecraft-iron mt-2">{loadingProgress}%</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Unity Canvas - Fixed 960x600 */}
      <canvas 
        id="unity-canvas"
        width="960"
        height="600"
        style={{ 
          display: 'block',
          maxWidth: '100%',
          height: 'auto',
        }}
      />
    </div>
  );
};

export default UnityGameFrame;
