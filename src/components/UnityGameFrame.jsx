import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const UnityGameFrame = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const unityInstanceRef = useRef(null);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    const script = document.createElement('script');
    script.src = '/Build/Game.loader.js';
    
    script.onload = () => {
      const canvas = document.querySelector("#unity-canvas");
      
      createUnityInstance(canvas, {
        dataUrl: "/Build/Game.data",
        frameworkUrl: "/Build/Game.framework.js",
        codeUrl: "/Build/Game.wasm",
        streamingAssetsUrl: "StreamingAssets",
        companyName: "BIG BLOCK CREW",
        productName: "BLOCK SKIBIDI",
        productVersion: "1.0.5",
      }).then((unityInstance) => {
        unityInstanceRef.current = unityInstance;
        setIsLoading(false);
        clearInterval(interval);
      }).catch((error) => {
        console.error("Unity loading error:", error);
        setIsLoading(false);
        clearInterval(interval);
      });
    };

    script.onerror = () => {
      console.error("Failed to load Unity loader");
      setIsLoading(false);
      clearInterval(interval);
    };

    document.body.appendChild(script);

    return () => {
      if (unityInstanceRef.current) {
        unityInstanceRef.current.Quit();
      }
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
      clearInterval(interval);
    };
  }, []);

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