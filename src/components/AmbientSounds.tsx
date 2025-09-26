import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

// Since we can't include actual audio files, we'll simulate the sounds
const ambientSounds = [
  { id: 'rain', name: 'Gentle Rain', description: 'Soft rainfall sounds', duration: 'white-noise' },
  { id: 'waves', name: 'Ocean Waves', description: 'Peaceful ocean sounds', duration: 'white-noise' },
  { id: 'forest', name: 'Forest Night', description: 'Crickets and gentle breeze', duration: 'white-noise' },
  { id: 'fireplace', name: 'Fireplace', description: 'Crackling fire sounds', duration: 'white-noise' },
  { id: 'piano', name: 'Soft Piano', description: 'Gentle piano melodies', duration: '10 min' },
  { id: 'meditation', name: 'Meditation Bell', description: 'Tibetan singing bowls', duration: '15 min' }
];

const AmbientSounds = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSound, setCurrentSound] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([50]);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Create a simple oscillator-based ambient sound generator
  const createAmbientSound = (type: string) => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    let oscillator: OscillatorNode;
    let gainNode: GainNode;
    let noiseBuffer: AudioBuffer;

    switch (type) {
      case 'rain':
        // Create white noise for rain sound
        noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < audioContext.sampleRate * 2; i++) {
          output[i] = Math.random() * 0.3 - 0.15;
        }
        break;
      
      case 'waves':
        // Create a low frequency oscillation for wave sounds
        oscillator = audioContext.createOscillator();
        gainNode = audioContext.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        break;
        
      default:
        // Simple low-frequency oscillator for other sounds
        oscillator = audioContext.createOscillator();
        gainNode = audioContext.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
    }

    return { audioContext, oscillator, gainNode, noiseBuffer };
  };

  const playSound = (soundId: string) => {
    if (currentSound === soundId && isPlaying) {
      setIsPlaying(false);
      setCurrentSound(null);
    } else {
      setCurrentSound(soundId);
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    // In a real implementation, you would handle actual audio playback here
    // For now, we'll just simulate the audio state
  }, [currentSound, isPlaying, volume, isMuted]);

  const currentSoundData = ambientSounds.find(sound => sound.id === currentSound);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon"
          className={`relative ${isPlaying ? 'text-primary' : 'text-muted-foreground'} hover:text-primary`}
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5" />
          ) : (
            <VolumeX className="w-5 h-5" />
          )}
          {isPlaying && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse" />
          )}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-80 p-4" align="end">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-card-foreground">Ambient Sounds</h3>
            {currentSoundData && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Playing: {currentSoundData.name}
              </div>
            )}
          </div>

          {/* Volume Control */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-card-foreground">Volume</label>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleMute}
                className="p-1"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </Button>
            </div>
            <Slider
              value={isMuted ? [0] : volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="w-full"
              disabled={isMuted}
            />
            <div className="text-xs text-muted-foreground text-right">
              {isMuted ? 'Muted' : `${volume[0]}%`}
            </div>
          </div>

          {/* Sound Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-card-foreground">Choose a sound:</label>
            <div className="grid grid-cols-2 gap-2">
              {ambientSounds.map((sound) => {
                const isCurrentSound = currentSound === sound.id;
                const isCurrentlyPlaying = isCurrentSound && isPlaying;
                
                return (
                  <button
                    key={sound.id}
                    onClick={() => playSound(sound.id)}
                    className={`p-3 text-left rounded-lg border transition-all duration-300 
                      ${isCurrentSound 
                        ? 'border-primary bg-primary/20' 
                        : 'border-border hover:border-primary/50 hover:bg-primary/5'
                      }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm font-medium ${
                        isCurrentSound ? 'text-primary' : 'text-card-foreground'
                      }`}>
                        {sound.name}
                      </span>
                      {isCurrentlyPlaying ? (
                        <Pause className="w-4 h-4 text-primary" />
                      ) : (
                        <Play className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{sound.description}</p>
                    <p className="text-xs text-muted-foreground font-medium mt-1">
                      {sound.duration}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Playing Info */}
          {currentSoundData && isPlaying && (
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-sm font-medium text-primary">
                  Now Playing: {currentSoundData.name}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {currentSoundData.description}
              </p>
              <div className="flex items-center gap-2 mt-3">
                <Button
                  onClick={() => setIsPlaying(false)}
                  variant="secondary"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Pause className="w-3 h-3" />
                  Pause
                </Button>
                <div className="text-xs text-muted-foreground">
                  Volume: {isMuted ? '0' : volume[0]}%
                </div>
              </div>
            </div>
          )}

          <div className="text-xs text-muted-foreground text-center pt-2 border-t">
            Let peaceful sounds guide you to restful sleep
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default AmbientSounds;