import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

interface TimelineScrubberProps {
  currentYear: number;
  minYear: number;
  maxYear: number;
  onYearChange: (year: number) => void;
  isPlaying: boolean;
  onPlayPause: () => void;
}

export default function TimelineScrubber({
  currentYear,
  minYear,
  maxYear,
  onYearChange,
  isPlaying,
  onPlayPause
}: TimelineScrubberProps) {
  const handleSliderChange = (values: number[]) => {
    onYearChange(values[0]);
  };

  const jumpToEra = (year: number) => {
    onYearChange(year);
  };

  const majorEras = [
    { year: -3000, label: 'Bronze Age' },
    { year: 500, label: 'Classical' },
    { year: 1500, label: 'Renaissance' },
    { year: 1800, label: 'Industrial' },
    { year: 1950, label: 'Modern' },
    { year: 2000, label: 'Digital' },
    { year: 2030, label: 'Future' }
  ];

  return (
    <Card className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-10 p-4 bg-card/95 backdrop-blur min-w-96">
      <div className="space-y-4">
        {/* Timeline Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{minYear} CE</span>
            <span className="font-mono font-semibold">
              {currentYear > 0 ? `${currentYear} CE` : `${Math.abs(currentYear)} BCE`}
            </span>
            <span className="text-muted-foreground">{maxYear} CE</span>
          </div>
          
          <Slider
            value={[currentYear]}
            onValueChange={handleSliderChange}
            min={minYear}
            max={maxYear}
            step={10}
            className="w-full"
            data-testid="slider-timeline"
          />
        </div>

        {/* Era Markers */}
        <div className="flex justify-between text-xs">
          {majorEras.map((era) => (
            <Button
              key={era.year}
              variant="ghost"
              size="sm"
              onClick={() => jumpToEra(era.year)}
              className="text-xs px-2 py-1 h-auto"
              data-testid={`button-era-${era.label.toLowerCase()}`}
            >
              {era.label}
            </Button>
          ))}
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => jumpToEra(Math.max(minYear, currentYear - 100))}
            data-testid="button-skip-back"
          >
            <SkipBack className="h-4 w-4" />
          </Button>
          
          <Button
            size="icon"
            variant="default"
            onClick={onPlayPause}
            data-testid="button-play-pause"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          
          <Button
            size="icon"
            variant="ghost"
            onClick={() => jumpToEra(Math.min(maxYear, currentYear + 100))}
            data-testid="button-skip-forward"
          >
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}