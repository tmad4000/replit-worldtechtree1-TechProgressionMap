import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ZoomIn, ZoomOut, Maximize, RotateCcw } from 'lucide-react';

interface ZoomControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
  onReset: () => void;
  zoomLevel: number;
}

export default function ZoomControls({
  onZoomIn,
  onZoomOut, 
  onFitView,
  onReset,
  zoomLevel
}: ZoomControlsProps) {
  return (
    <Card className="fixed top-4 right-4 z-10 p-2 bg-card/95 backdrop-blur">
      <div className="flex flex-col gap-1">
        <Button
          size="icon"
          variant="ghost"
          onClick={onZoomIn}
          data-testid="button-zoom-in"
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={onZoomOut}
          data-testid="button-zoom-out"
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={onFitView}
          data-testid="button-fit-view"
        >
          <Maximize className="h-4 w-4" />
        </Button>
        
        <Button
          size="icon"
          variant="ghost"
          onClick={onReset}
          data-testid="button-reset-view"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        
        <div className="text-xs text-muted-foreground text-center py-1 border-t mt-1">
          {Math.round(zoomLevel * 100)}%
        </div>
      </div>
    </Card>
  );
}