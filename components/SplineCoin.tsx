'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface SplineCoinProps {
  scene?: string;
  className?: string;
  showOverlay?: boolean;
  overlayText?: string;
}

export function SplineSkeleton() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-48 h-48 md:w-64 md:h-64">
        <div className="absolute inset-0 rounded-full border-2 border-[var(--oro-andino)] opacity-20 animate-pulse"></div>
        <div className="absolute inset-2 rounded-full border border-[var(--oro-andino)] opacity-30"></div>
        <div className="absolute inset-4 rounded-full border border-[var(--oro-andino)] opacity-40"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[var(--oro-andino)] border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
}

function SplineViewer({ url }: { url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!url || !containerRef.current) return;

    const container = containerRef.current;

    const existingViewer = container.querySelector('spline-viewer');
    if (existingViewer) existingViewer.remove();

    const existingScript = document.querySelector(
      'script[src*="spline-viewer"]'
    );

    const createViewer = () => {
      const viewer = document.createElement('spline-viewer');
      viewer.setAttribute('url', url);
      viewer.setAttribute('loading-anim-type', 'spinner-small-dark');
      viewer.setAttribute('background', 'transparent');
      viewer.setAttribute('camera-controls', 'false');
      viewer.setAttribute('disable-zoom', '');
      viewer.style.width = '100%';
      viewer.style.height = '100%';
      container.appendChild(viewer);
      // ✅ agrega estas dos líneas:
      viewer.style.background = 'transparent';
      viewer.style.setProperty('--spline-viewer-background', 'transparent');
    };

    if (existingScript) {
      createViewer();
    } else {
      const script = document.createElement('script');
      script.type = 'module';
      script.src =
        'https://unpkg.com/@splinetool/viewer@1.12.69/build/spline-viewer.js';
      script.onload = createViewer;
      document.head.appendChild(script);
    }

    return () => {
      const viewer = container.querySelector('spline-viewer');
      if (viewer) viewer.remove();
    };
  }, [url]);

  return <div ref={containerRef} className="w-full h-full" />;
}

export default function SplineCoin({
  scene,
  className,
  showOverlay = false,
  overlayText = '',
}: SplineCoinProps) {
  if (!scene) {
    return (
      <div className={cn('relative w-full h-full', className)}>
        <SplineSkeleton />
      </div>
    );
  }

  return (
    <div className={cn('relative w-full h-full', className)}>
      <SplineViewer url={scene} />
      {showOverlay && overlayText && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="bg-[var(--obsidiana)]/80 px-3 py-1 rounded text-[var(--oro-andino)] text-xs font-semibold max-w-[80%] truncate">
            {overlayText}
          </span>
        </div>
      )}
    </div>
  );
}