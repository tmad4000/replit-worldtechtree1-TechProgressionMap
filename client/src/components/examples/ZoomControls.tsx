import { useState } from 'react';
import ZoomControls from '../ZoomControls';

export default function ZoomControlsExample() {
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.1, 3));
    console.log('Zoom in triggered');
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.1, 0.1));
    console.log('Zoom out triggered');
  };

  const handleFitView = () => {
    setZoomLevel(1);
    console.log('Fit view triggered');
  };

  const handleReset = () => {
    setZoomLevel(1);
    console.log('Reset view triggered');
  };

  return (
    <div className="relative h-96 bg-background">
      <ZoomControls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitView={handleFitView}
        onReset={handleReset}
        zoomLevel={zoomLevel}
      />
    </div>
  );
}