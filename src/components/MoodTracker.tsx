import React, { useState, useEffect } from 'react';
import { Smile, Meh, Frown, Heart, Star, Cloud, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const moodOptions = [
  { 
    id: 'joyful', 
    label: 'Joyful', 
    icon: Sun, 
    color: 'text-sunrise-start',
    bg: 'bg-sunrise-start/20',
    description: 'Feeling happy and energetic'
  },
  { 
    id: 'content', 
    label: 'Content', 
    icon: Smile, 
    color: 'text-primary',
    bg: 'bg-primary/20',
    description: 'Peaceful and satisfied'
  },
  { 
    id: 'calm', 
    label: 'Calm', 
    icon: Heart, 
    color: 'text-calm-blue',
    bg: 'bg-calm-blue/20',
    description: 'Relaxed and centered'
  },
  { 
    id: 'neutral', 
    label: 'Neutral', 
    icon: Meh, 
    color: 'text-muted-foreground',
    bg: 'bg-muted/20',
    description: 'Balanced and steady'
  },
  { 
    id: 'tired', 
    label: 'Tired', 
    icon: Cloud, 
    color: 'text-calm-gray',
    bg: 'bg-calm-gray/20',
    description: 'Feeling weary or drained'
  },
  { 
    id: 'stressed', 
    label: 'Stressed', 
    icon: Frown, 
    color: 'text-destructive',
    bg: 'bg-destructive/20',
    description: 'Overwhelmed or anxious'
  }
];

const sleepQualityOptions = [
  { id: 1, label: 'Poor', color: 'text-destructive' },
  { id: 2, label: 'Fair', color: 'text-calm-gray' },
  { id: 3, label: 'Good', color: 'text-primary' },
  { id: 4, label: 'Great', color: 'text-calm-blue' },
  { id: 5, label: 'Excellent', color: 'text-sunrise-start' }
];

interface MoodEntry {
  date: string;
  mood: string;
  sleepQuality: number;
  notes: string;
}

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [selectedSleepQuality, setSelectedSleepQuality] = useState<number>(0);
  const [notes, setNotes] = useState('');
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Load mood history from localStorage
    const saved = localStorage.getItem('moodHistory');
    if (saved) {
      setMoodHistory(JSON.parse(saved));
    }
  }, []);

  const saveMoodEntry = () => {
    if (!selectedMood) {
      toast({
        title: "Please select your mood",
        description: "Choose how you're feeling right now to track your mood.",
        variant: "destructive"
      });
      return;
    }

    const newEntry: MoodEntry = {
      date: new Date().toISOString().split('T')[0],
      mood: selectedMood,
      sleepQuality: selectedSleepQuality,
      notes: notes.trim()
    };

    const updatedHistory = [newEntry, ...moodHistory.filter(entry => entry.date !== newEntry.date)];
    setMoodHistory(updatedHistory);
    localStorage.setItem('moodHistory', JSON.stringify(updatedHistory));

    toast({
      title: "Mood saved! 🌙",
      description: "Your evening reflection has been recorded. Sweet dreams!"
    });

    // Reset form
    setSelectedMood('');
    setSelectedSleepQuality(0);
    setNotes('');
  };

  const getWeeklyMoodSummary = () => {
    const lastWeek = moodHistory.slice(0, 7);
    const moodCounts = lastWeek.reduce((acc, entry) => {
      acc[entry.mood] = (acc[entry.mood] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const mostCommonMood = Object.entries(moodCounts).sort(([,a], [,b]) => b - a)[0];
    return mostCommonMood ? mostCommonMood[0] : null;
  };

  const getAverageSleepQuality = () => {
    if (moodHistory.length === 0) return 0;
    const validEntries = moodHistory.filter(entry => entry.sleepQuality > 0);
    if (validEntries.length === 0) return 0;
    
    const sum = validEntries.reduce((acc, entry) => acc + entry.sleepQuality, 0);
    return Math.round((sum / validEntries.length) * 10) / 10;
  };

  const todaysEntry = moodHistory.find(entry => entry.date === new Date().toISOString().split('T')[0]);
  const weeklyMood = getWeeklyMoodSummary();
  const avgSleep = getAverageSleepQuality();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Today's Mood Entry */}
      <Card className="bg-card/40 backdrop-blur-sm border-primary/20 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-card-foreground flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/20 animate-pulse-soft">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            How are you feeling tonight?
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {todaysEntry ? (
            <div className="text-center p-6 rounded-lg bg-primary/10 border border-primary/20">
              <Star className="w-12 h-12 text-primary mx-auto mb-3" />
              <p className="text-lg font-semibold text-card-foreground mb-2">
                You've already logged your mood for today!
              </p>
              <p className="text-muted-foreground">
                Mood: {moodOptions.find(m => m.id === todaysEntry.mood)?.label} | 
                Sleep Quality: {todaysEntry.sleepQuality > 0 ? sleepQualityOptions.find(s => s.id === todaysEntry.sleepQuality)?.label : 'Not rated'}
              </p>
            </div>
          ) : (
            <>
              {/* Mood Selection */}
              <div>
                <h3 className="text-lg font-semibold text-card-foreground mb-4">Select your mood:</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {moodOptions.map((mood) => {
                    const IconComponent = mood.icon;
                    const isSelected = selectedMood === mood.id;
                    
                    return (
                      <button
                        key={mood.id}
                        onClick={() => setSelectedMood(mood.id)}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 text-left
                          ${isSelected 
                            ? `border-primary ${mood.bg} scale-105` 
                            : 'border-border hover:border-primary/50 hover:bg-primary/5'
                          }`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <IconComponent className={`w-6 h-6 ${mood.color}`} />
                          <span className={`font-semibold ${isSelected ? 'text-card-foreground' : 'text-muted-foreground'}`}>
                            {mood.label}
                          </span>
                        </div>
                        <p className={`text-sm ${isSelected ? 'text-card-foreground/80' : 'text-muted-foreground'}`}>
                          {mood.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sleep Quality */}
              <div>
                <h3 className="text-lg font-semibold text-card-foreground mb-4">
                  How was your sleep last night? (Optional)
                </h3>
                <div className="flex gap-2 justify-center">
                  {sleepQualityOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedSleepQuality(option.id)}
                      className={`px-4 py-2 rounded-lg border transition-all duration-300
                        ${selectedSleepQuality === option.id
                          ? 'border-primary bg-primary/20 text-primary' 
                          : 'border-border hover:border-primary/50'
                        }`}
                    >
                      <div className="text-center">
                        <div className={`text-lg font-bold ${selectedSleepQuality === option.id ? 'text-primary' : 'text-muted-foreground'}`}>
                          {option.id}
                        </div>
                        <div className={`text-xs ${selectedSleepQuality === option.id ? 'text-primary' : 'text-muted-foreground'}`}>
                          {option.label}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <h3 className="text-lg font-semibold text-card-foreground mb-4">
                  Evening thoughts (Optional)
                </h3>
                <Textarea
                  placeholder="What's on your mind tonight? Any reflections on your day..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-20 bg-background/50"
                />
              </div>

              <Button 
                onClick={saveMoodEntry}
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
              >
                Save Tonight's Reflection
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* Mood History & Insights */}
      {moodHistory.length > 0 && (
        <Card className="bg-card/40 backdrop-blur-sm border-primary/20 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-card-foreground">Your Wellness Journey</CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Weekly Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-primary/10">
                <h4 className="font-semibold text-card-foreground mb-2">This Week's Mood</h4>
                {weeklyMood ? (
                  <div className="flex items-center gap-2">
                    {(() => {
                      const mood = moodOptions.find(m => m.id === weeklyMood);
                      const IconComponent = mood?.icon || Heart;
                      return (
                        <>
                          <IconComponent className={`w-5 h-5 ${mood?.color}`} />
                          <span className="text-primary font-medium">{mood?.label}</span>
                        </>
                      );
                    })()}
                  </div>
                ) : (
                  <span className="text-muted-foreground">Not enough data yet</span>
                )}
              </div>
              
              <div className="p-4 rounded-lg bg-primary/10">
                <h4 className="font-semibold text-card-foreground mb-2">Average Sleep Quality</h4>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-sunrise-start" />
                  <span className="text-primary font-medium">
                    {avgSleep > 0 ? `${avgSleep}/5` : 'No data yet'}
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Entries */}
            <div>
              <h4 className="font-semibold text-card-foreground mb-3">Recent Entries</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {moodHistory.slice(0, 5).map((entry, index) => {
                  const mood = moodOptions.find(m => m.id === entry.mood);
                  const IconComponent = mood?.icon || Heart;
                  
                  return (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background/30">
                      <div className="flex items-center gap-3">
                        <IconComponent className={`w-4 h-4 ${mood?.color}`} />
                        <span className="text-sm font-medium text-card-foreground">
                          {new Date(entry.date).toLocaleDateString()}
                        </span>
                        <span className="text-sm text-muted-foreground">{mood?.label}</span>
                      </div>
                      {entry.sleepQuality > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-sunrise-start" />
                          <span className="text-xs text-muted-foreground">{entry.sleepQuality}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MoodTracker;