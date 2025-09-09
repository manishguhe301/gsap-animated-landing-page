import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const logoRef = useRef(null);
  const circleRef = useRef(null);
  const barRef = useRef(null);
  const screenRef = useRef(null);

  useEffect(() => {
    gsap.from(logoRef.current, {
      scale: 0,
      opacity: 0,
      duration: 1,
      ease: "elastic.out(1, 0.5)",
    });
  }, []);

  useEffect(() => {
    gsap.to(circleRef.current, {
      rotation: progress * 3.6,
      ease: "power2.out",
      duration: 0.3,
    });

    gsap.to(barRef.current, {
      width: `${progress}%`,
      ease: "power3.out",
      duration: 0.3,
    });

    if (progress === 100) {
      setTimeout(() => {
        setIsComplete(true);
        gsap.to(screenRef.current, {
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
          ease: "power3.inOut",
          onComplete,
        });
      }, 500);
    }
  }, [progress, onComplete]);

  useEffect(() => {
    const preloadAssets = () => {
      const images = Array.from(document.querySelectorAll("img"));
      const assetUrls = new Set();

      images.forEach((img) => {
        if (img.src) assetUrls.add(img.src);
      });

      return Array.from(assetUrls);
    };

    const loadAssets = async () => {
      const assetUrls = preloadAssets();
      const totalAssets = Math.max(assetUrls.length, 1);
      let loadedAssets = 0;

      const loadPromises = assetUrls.map(
        (url) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              loadedAssets++;
              setProgress(Math.round((loadedAssets / totalAssets) * 100));
              resolve();
            };
            img.onerror = () => {
              loadedAssets++;
              setProgress(Math.round((loadedAssets / totalAssets) * 100));
              resolve();
            };
            img.src = url;
          })
      );

      await Promise.race([
        Promise.all(loadPromises),
        new Promise((resolve) => setTimeout(resolve, 10000)),
      ]);

      setProgress(100);
    };

    loadAssets();
  }, []);

  return (
    <div
      ref={screenRef}
      className={`fixed inset-0 bg-white flex items-center justify-center z-50 ${isComplete ? "pointer-events-none" : ""
        }`}
    >
      <div className="text-center">
        <div className="w-80 h-3 bg-gray-200 rounded-xl overflow-hidden mx-auto">
          <div
            ref={barRef}
            className="h-full bg-black rounded-xl"
            style={{ width: "0%" }}
          ></div>
        </div>

        <p className="text-black mt-6 text-lg font-medium">
          Navigating the digital landscape...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
