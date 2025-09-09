import React, { useState, useEffect, useRef } from 'react';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  // const progressRef = useRef(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    // Function to preload all images and SVGs
    const preloadAssets = () => {
      // Get all img elements and elements with background images
      const images = Array.from(document.querySelectorAll('img'));
      const bgElements = Array.from(document.querySelectorAll('*')).filter(el => {
        const bg = window.getComputedStyle(el).backgroundImage;
        return bg && bg !== 'none' && bg.includes('url');
      });

      // Extract SVG and image URLs
      const assetUrls = new Set();

      images.forEach(img => {
        if (img.src) assetUrls.add(img.src);
      });

      bgElements.forEach(el => {
        const bg = window.getComputedStyle(el).backgroundImage;
        const urls = bg.match(/url\(['"]?([^'"]+)['"]?\)/g);
        if (urls) {
          urls.forEach(url => {
            const cleanUrl = url.match(/url\(['"]?([^'"]+)['"]?\)/)[1];
            assetUrls.add(cleanUrl);
          });
        }
      });

      // Also check for SVGs in the document
      const svgs = Array.from(document.querySelectorAll('svg use'));
      svgs.forEach(use => {
        const href = use.getAttribute('href') || use.getAttribute('xlink:href');
        if (href) assetUrls.add(href);
      });

      return Array.from(assetUrls);
    };

    const loadAssets = async () => {
      const assetUrls = preloadAssets();
      const totalAssets = Math.max(assetUrls.length, 1); // Avoid division by zero
      let loadedAssets = 0;

      // Create loading promises for each asset
      const loadPromises = assetUrls.map(url => {
        return new Promise((resolve, reject) => {
          if (url.endsWith('.svg') || url.includes('data:image/svg')) {
            // Handle SVG loading
            fetch(url)
              .then(response => response.text())
              .then(() => {
                loadedAssets++;
                const newProgress = Math.round((loadedAssets / totalAssets) * 100);
                setProgress(newProgress);
                resolve();
              })
              .catch(() => {
                loadedAssets++;
                const newProgress = Math.round((loadedAssets / totalAssets) * 100);
                setProgress(newProgress);
                resolve(); // Resolve anyway to not block loading
              });
              console.log(reject);
          } else {
            // Handle regular images
            const img = new Image();
            img.onload = () => {
              loadedAssets++;
              const newProgress = Math.round((loadedAssets / totalAssets) * 100);
              setProgress(newProgress);
              resolve();
            };
            img.onerror = () => {
              loadedAssets++;
              const newProgress = Math.round((loadedAssets / totalAssets) * 100);
              setProgress(newProgress);
              resolve(); // Resolve anyway to not block loading
            };
            img.src = url;
          }
        });
      });

      // Wait for all assets to load or timeout after 10 seconds
      try {
        await Promise.race([
          Promise.all(loadPromises),
          new Promise(resolve => setTimeout(resolve, 10000))
        ]);
      } catch (error) {
        console.warn('Some assets failed to load:', error);
      }

      // Ensure we reach 100%
      setProgress(100);

      // Small delay before completing
      setTimeout(() => {
        setIsComplete(true);
        setTimeout(() => {
          onComplete();
        }, 500);
      }, 300);
    };

    // Start loading after a small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      loadAssets();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 bg-white flex items-center justify-center z-50 transition-opacity duration-500 ${isComplete ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="text-center">
        {/* Brand Logo/Name */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
            <div className="w-6 h-6 bg-white rounded-full"></div>
          </div>
          <h1 className="text-3xl font-bold text-black">Positivus</h1>
        </div>

        {/* Loading Animation */}
        <div className="relative w-32 h-32 mb-8 mx-auto">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div
            className="absolute inset-0 border-4 border-black rounded-full border-t-transparent transition-all duration-300 ease-out"
            style={{
              transform: `rotate(${progress * 3.6}deg)`,
            }}
          ></div>
          <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center border border-gray-100">
            <span className="text-black text-xl font-bold">
              {progress}%
            </span>
          </div>
        </div>

        {/* Loading Bar */}
        <div className="w-80 h-3 bg-gray-200 rounded-xl overflow-hidden mx-auto">
          <div
            className="h-full bg-black transition-all duration-300 ease-out rounded-xl"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Loading Text */}
        <p className="text-black mt-6 text-lg font-medium">
          Navigating the digital landscape...
        </p>

        {/* Pulsing Dots */}
        <div className="flex justify-center mt-4 space-x-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 bg-black rounded-full animate-pulse"
              style={{
                animationDelay: `${i * 0.3}s`,
                animationDuration: '1.2s'
              }}
            ></div>
          ))}
        </div>

        {/* Progress percentage at bottom */}
        <div className="mt-8">
          <span className="text-black/60 text-sm font-semibold tracking-wide">
            {progress}% LOADED
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen