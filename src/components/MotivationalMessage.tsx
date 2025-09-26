import React, { useState, useEffect } from 'react';
import { RefreshCw, Heart, Star, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const motivationalMessages = [
  {
    category: "Gratitude",
    icon: Heart,
    message: "Today brought you experiences that shaped you, challenges that strengthened you, and moments that filled you with joy. Rest now knowing you've done your best.",
    affirmation: "I am grateful for all that today has taught me."
  },
  {
    category: "Peace",
    icon: Star,
    message: "As the stars appear in the darkening sky, let your worries fade away. Tomorrow is a fresh canvas waiting for your unique brushstrokes of possibility.",
    affirmation: "I release today's stress and welcome peaceful rest."
  },
  {
    category: "Growth",
    icon: BookOpen,
    message: "Every sunset marks not an ending, but a beautiful pause before a new beginning. You've grown today in ways both seen and unseen.",
    affirmation: "I celebrate my progress and trust my journey."
  },
  {
    category: "Calm",
    icon: Heart,
    message: "Like a gentle river flowing to the sea, let your thoughts find their natural rhythm. Peace lives within you, waiting to be discovered in stillness.",
    affirmation: "I am at peace with who I am becoming."
  },
  {
    category: "Hope",
    icon: Star,
    message: "The moon rises each night as a reminder that even in darkness, there is light. Your dreams are the stars guiding you toward tomorrow's possibilities.",
    affirmation: "I trust in the beauty of my dreams and aspirations."
  },
  {
    category: "Self-Love",
    icon: Heart,
    message: "You are worthy of rest, worthy of peace, and worthy of all the good things coming your way. Sleep knowing you are enough, exactly as you are.",
    affirmation: "I am worthy of love, rest, and all good things."
  }
];

const MotivationalMessage = () => {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextMessage = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentMessage((prev) => (prev + 1) % motivationalMessages.length);
      setIsAnimating(false);
    }, 300);
  };

  const randomMessage = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * motivationalMessages.length);
      setCurrentMessage(randomIndex);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    // Rotate through messages every 30 seconds
    const interval = setInterval(() => {
      nextMessage();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const message = motivationalMessages[currentMessage];
  const IconComponent = message.icon;

  return (
    <Card className="max-w-4xl mx-auto bg-card/40 backdrop-blur-sm border-primary/20 shadow-2xl">
      <CardHeader className="text-center pb-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 rounded-full bg-primary/20 animate-pulse-soft">
            <IconComponent className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold text-card-foreground">
            Today's Message: {message.category}
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-8">
        <div className={`text-center transition-all duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <blockquote className="text-xl md:text-2xl leading-relaxed text-card-foreground font-medium mb-6 italic">
            "{message.message}"
          </blockquote>
          
          <div className="p-6 rounded-xl bg-gradient-peaceful/20 border border-primary/20">
            <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
              Tonight's Affirmation
            </p>
            <p className="text-lg font-semibold text-primary">
              {message.affirmation}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={nextMessage}
            variant="secondary"
            className="flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Next Message
          </Button>
          <Button 
            onClick={randomMessage}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Star className="w-4 h-4" />
            Inspire Me
          </Button>
        </div>

        <div className="flex justify-center">
          <div className="flex gap-2">
            {motivationalMessages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentMessage(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentMessage 
                    ? 'bg-primary w-6' 
                    : 'bg-primary/30 hover:bg-primary/50'
                }`}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MotivationalMessage;