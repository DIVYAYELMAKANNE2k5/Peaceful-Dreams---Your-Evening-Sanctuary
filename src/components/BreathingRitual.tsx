import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const breathingPatterns = {
  '4-4-4': { inhale: 4, hold: 4, exhale: 4, name: 'Equal Breathing' },
  '4-7-8': { inhale: 4, hold: 7, exhale: 8, name: 'Relaxing Breath' },
  '6-2-6': { inhale: 6, hold: 2, exhale: 6, name: 'Calm Focus' },
  '3-3-3': { inhale: 3, hold: 3, exhale: 3, name: 'Quick Calm' }
};

type BreathingPhase = 'inhale' | 'hold' | 'exhale';

const BreathingRitual = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<BreathingPhase>('inhale');
  const [timer, setTimer] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [selectedPattern, setSelectedPattern] = useState('4-4-4');
  const [totalTime, setTotalTime] = useState(0);

  const pattern = breathingPatterns[selectedPattern as keyof typeof breathingPatterns];

  const phaseInstructions = {
    inhale: 'Breathe In',
    hold: 'Hold',
    exhale: 'Breathe Out'
  };

  const phaseColors = {
    inhale: 'from-sunrise-start to-sunrise-end',
    hold: 'from-calm-blue to-calm-purple',
    exhale: 'from-twilight-mid to-twilight-end'
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive) {
      interval = setInterval(() => {
        setTimer((prevTimer) => {
          const newTimer = prevTimer + 1;
          setTotalTime(prev => prev + 1);

          // Determine current phase based on pattern
          const inhaleTime = pattern.inhale;
          const holdTime = pattern.hold;
          const exhaleTime = pattern.exhale;
          const cycleTime = inhaleTime + holdTime + exhaleTime;
          
          const positionInCycle = newTimer % cycleTime;
          
          if (positionInCycle <= inhaleTime) {
            setCurrentPhase('inhale');
          } else if (positionInCycle <= inhaleTime + holdTime) {
            setCurrentPhase('hold');
          } else {
            setCurrentPhase('exhale');
          }

          // Update cycle count
          if (positionInCycle === 0 && newTimer > 0) {
            setCycle(prev => prev + 1);
          }

          return newTimer;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, pattern]);

  const startBreathing = () => {
    setIsActive(true);
  };

  const pauseBreathing = () => {
    setIsActive(false);
  };

  const resetBreathing = () => {
    setIsActive(false);
    setTimer(0);
    setCycle(0);
    setTotalTime(0);
    setCurrentPhase('inhale');
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getPhaseProgress = () => {
    const inhaleTime = pattern.inhale;
    const holdTime = pattern.hold;
    const exhaleTime = pattern.exhale;
    const cycleTime = inhaleTime + holdTime + exhaleTime;
    const positionInCycle = timer % cycleTime;

    switch (currentPhase) {
      case 'inhale':
        return (positionInCycle / inhaleTime) * 100;
      case 'hold':
        return ((positionInCycle - inhaleTime) / holdTime) * 100;
      case 'exhale':
        return ((positionInCycle - inhaleTime - holdTime) / exhaleTime) * 100;
      default:
        return 0;
    }
  };

  return (
    <Card className="max-w-4xl mx-auto bg-card/40 backdrop-blur-sm border-primary/20 shadow-2xl">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-card-foreground flex items-center justify-center gap-3">
          <div className="p-2 rounded-full bg-primary/20">
            <div className="w-6 h-6 rounded-full bg-primary animate-breathe" />
          </div>
          Breathing Ritual
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-8">
        {/* Pattern Selector */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <label className="text-sm font-medium text-card-foreground">
            Breathing Pattern:
          </label>
          <Select value={selectedPattern} onValueChange={setSelectedPattern} disabled={isActive}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(breathingPatterns).map(([key, pattern]) => (
                <SelectItem key={key} value={key}>
                  {pattern.name} ({key})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Breathing Circle */}
        <div className="flex justify-center">
          <div className="relative">
            <div 
              className={`w-48 h-48 rounded-full bg-gradient-to-r ${phaseColors[currentPhase]} 
                         flex items-center justify-center shadow-2xl transition-all duration-1000 
                         ${isActive ? 'animate-breathe' : ''}`}
            >
              <div className="w-32 h-32 rounded-full bg-background/20 backdrop-blur-sm 
                            flex flex-col items-center justify-center text-center">
                <p className="text-2xl font-bold text-white mb-1">
                  {phaseInstructions[currentPhase]}
                </p>
                <p className="text-sm text-white/80">
                  {Math.ceil(pattern[currentPhase] - (getPhaseProgress() / 100 * pattern[currentPhase]))}s
                </p>
              </div>
            </div>
            
            {/* Progress Ring */}
            <div className="absolute inset-0 w-48 h-48">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="2"
                  fill="none"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  stroke="rgba(255,255,255,0.8)"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 46}`}
                  strokeDashoffset={`${2 * Math.PI * 46 * (1 - getPhaseProgress() / 100)}`}
                  className="transition-all duration-1000 ease-in-out"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-4 rounded-lg bg-primary/10">
            <p className="text-sm text-muted-foreground">Cycles</p>
            <p className="text-2xl font-bold text-primary">{cycle}</p>
          </div>
          <div className="p-4 rounded-lg bg-primary/10">
            <p className="text-sm text-muted-foreground">Total Time</p>
            <p className="text-2xl font-bold text-primary">{formatTime(totalTime)}</p>
          </div>
          <div className="p-4 rounded-lg bg-primary/10">
            <p className="text-sm text-muted-foreground">Pattern</p>
            <p className="text-lg font-bold text-primary">{selectedPattern}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {!isActive ? (
            <Button 
              onClick={startBreathing}
              size="lg"
              className="flex items-center gap-2 bg-primary hover:bg-primary/90"
            >
              <Play className="w-5 h-5" />
              Start Breathing
            </Button>
          ) : (
            <Button 
              onClick={pauseBreathing}
              size="lg"
              variant="secondary"
              className="flex items-center gap-2"
            >
              <Pause className="w-5 h-5" />
              Pause
            </Button>
          )}
          
          <Button 
            onClick={resetBreathing}
            size="lg"
            variant="outline"
            className="flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </Button>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>Find a comfortable position and breathe naturally with the rhythm.</p>
          <p className="mt-1">Focus on the circle and let your mind find peace.</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default BreathingRitual;