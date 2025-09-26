import React, { useState } from 'react';
import { Moon, Sun, Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MotivationalMessage from '@/components/MotivationalMessage';
import BreathingRitual from '@/components/BreathingRitual';
import MoodTracker from '@/components/MoodTracker';
import ReflectionJournal from '@/components/ReflectionJournal';
import AmbientSounds from '@/components/AmbientSounds';
import ThemeToggle from '@/components/ThemeToggle';
import peacefulTwilight from '@/assets/peaceful-twilight.jpg';

const Index = () => {
  const [activeTab, setActiveTab] = useState('message');
  
  return (
    <div className="min-h-screen bg-gradient-twilight relative overflow-hidden transition-all duration-700">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 dark:opacity-10"
        style={{ backgroundImage: `url(${peacefulTwilight})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/80" />
      
      <div className="relative min-h-screen">
        {/* Header */}
        <header className="relative z-10 flex items-center justify-between p-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/20 animate-pulse-soft">
              <Moon className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-primary-foreground">Peaceful Dreams</h1>
          </div>
          <div className="flex items-center gap-4">
            <AmbientSounds />
            <ThemeToggle />
          </div>
        </header>

        {/* Hero Section */}
        <section className="relative z-10 text-center py-12 px-6 animate-fade-in">
          <div className="max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Your Evening Sanctuary</span>
            </div>
            <h2 className="text-5xl font-bold text-primary-foreground mb-6 leading-tight">
              End Your Day with
              <span className="block bg-gradient-sunrise bg-clip-text text-transparent">
                Peace & Gratitude
              </span>
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Transform your bedtime routine with personalized messages, calming rituals, 
              and peaceful reflection to prepare your mind for restful sleep.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <main className="relative z-10 max-w-6xl mx-auto px-6 pb-12">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-card/60 backdrop-blur-sm">
              <TabsTrigger 
                value="message" 
                className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">Message</span>
              </TabsTrigger>
              <TabsTrigger 
                value="ritual" 
                className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <div className="w-4 h-4 rounded-full bg-current animate-breathe" />
                <span className="hidden sm:inline">Ritual</span>
              </TabsTrigger>
              <TabsTrigger 
                value="mood" 
                className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Sun className="w-4 h-4" />
                <span className="hidden sm:inline">Mood</span>
              </TabsTrigger>
              <TabsTrigger 
                value="reflect" 
                className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Sparkles className="w-4 h-4" />
                <span className="hidden sm:inline">Reflect</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="message" className="animate-fade-in">
              <MotivationalMessage />
            </TabsContent>

            <TabsContent value="ritual" className="animate-fade-in">
              <BreathingRitual />
            </TabsContent>

            <TabsContent value="mood" className="animate-fade-in">
              <MoodTracker />
            </TabsContent>

            <TabsContent value="reflect" className="animate-fade-in">
              <ReflectionJournal />
            </TabsContent>
          </Tabs>
        </main>

        {/* Footer */}
        <footer className="relative z-10 text-center py-8 px-6 text-primary-foreground/60">
          <p className="text-sm">
            Sweet dreams await. Take a moment to breathe, reflect, and let go of the day.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;