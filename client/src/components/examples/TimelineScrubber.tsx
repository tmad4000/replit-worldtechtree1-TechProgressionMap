import { useState } from 'react';
import TimelineScrubber from '../TimelineScrubber';

export default function TimelineScrubberExample() {
  const [currentYear, setCurrentYear] = useState(2024);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleYearChange = (year: number) => {
    setCurrentYear(year);
    console.log('Year changed to:', year);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    console.log('Play/Pause toggled:', !isPlaying);
  };

  return (
    <div className="relative h-96 bg-background">
      <TimelineScrubber
        currentYear={currentYear}
        minYear={-3000}
        maxYear={2050}
        onYearChange={handleYearChange}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
      />
    </div>
  );
}