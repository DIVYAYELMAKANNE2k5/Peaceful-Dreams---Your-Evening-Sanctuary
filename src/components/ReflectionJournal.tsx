import React, { useState, useEffect } from 'react';
import { BookOpen, Star, Heart, PlusCircle, Eye, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const reflectionPrompts = [
  "What am I most grateful for today?",
  "What did I learn about myself today?",
  "How did I show kindness today?",
  "What moment brought me the most joy?",
  "What challenge did I overcome today?",
  "How did I grow or improve today?",
  "What are three things that went well today?",
  "What would I tell my past self about today?",
  "How did I make someone else's day better?",
  "What am I looking forward to tomorrow?"
];

interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  prompt?: string;
}

const ReflectionJournal = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState('');
  const [currentTitle, setCurrentTitle] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState('');
  const [viewMode, setViewMode] = useState<'write' | 'read'>('write');
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('journalEntries');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const saveEntry = () => {
    if (!currentEntry.trim()) {
      toast({
        title: "Please write something",
        description: "Add your thoughts before saving your reflection.",
        variant: "destructive"
      });
      return;
    }

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      title: currentTitle.trim() || 'Evening Reflection',
      content: currentEntry.trim(),
      prompt: selectedPrompt || undefined
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));

    toast({
      title: "Reflection saved! ✨",
      description: "Your thoughts have been captured for tonight."
    });

    // Reset form
    setCurrentEntry('');
    setCurrentTitle('');
    setSelectedPrompt('');
  };

  const deleteEntry = (id: string) => {
    const updatedEntries = entries.filter(entry => entry.id !== id);
    setEntries(updatedEntries);
    localStorage.setItem('journalEntries', JSON.stringify(updatedEntries));
    
    toast({
      title: "Entry deleted",
      description: "Your reflection has been removed."
    });
  };

  const getRandomPrompt = () => {
    const randomPrompt = reflectionPrompts[Math.floor(Math.random() * reflectionPrompts.length)];
    setSelectedPrompt(randomPrompt);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header with mode toggle */}
      <Card className="bg-card/40 backdrop-blur-sm border-primary/20 shadow-2xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl font-bold text-card-foreground flex items-center gap-3">
              <div className="p-2 rounded-full bg-primary/20 animate-pulse-soft">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              Evening Reflection
            </CardTitle>
            
            <div className="flex gap-2">
              <Button
                onClick={() => setViewMode('write')}
                variant={viewMode === 'write' ? 'default' : 'outline'}
                size="sm"
                className="flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                Write
              </Button>
              <Button
                onClick={() => setViewMode('read')}
                variant={viewMode === 'read' ? 'default' : 'outline'}
                size="sm"
                className="flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                Read ({entries.length})
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {viewMode === 'write' ? (
            <div className="space-y-6">
              {/* Writing Prompts */}
              <div>
                <h3 className="text-lg font-semibold text-card-foreground mb-4">
                  Need inspiration? Try a reflection prompt:
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {reflectionPrompts.slice(0, 3).map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedPrompt(prompt)}
                      className={`p-2 text-sm rounded-lg border transition-all duration-300 text-left
                        ${selectedPrompt === prompt
                          ? 'border-primary bg-primary/20 text-primary' 
                          : 'border-border hover:border-primary/50 text-muted-foreground hover:text-card-foreground'
                        }`}
                    >
                      {prompt}
                    </button>
                  ))}
                  <Button
                    onClick={getRandomPrompt}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <Star className="w-4 h-4" />
                    Random Prompt
                  </Button>
                </div>
                
                {selectedPrompt && (
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <p className="text-sm text-muted-foreground mb-1">Tonight's Prompt:</p>
                    <p className="text-primary font-medium">{selectedPrompt}</p>
                  </div>
                )}
              </div>

              {/* Title Input */}
              <div>
                <Input
                  placeholder="Give your reflection a title (optional)"
                  value={currentTitle}
                  onChange={(e) => setCurrentTitle(e.target.value)}
                  className="bg-background/50"
                />
              </div>

              {/* Writing Area */}
              <div>
                <Textarea
                  placeholder="Share your thoughts, feelings, gratitudes, or reflections from today. What moments stood out? What are you feeling grateful for? What did you learn about yourself?"
                  value={currentEntry}
                  onChange={(e) => setCurrentEntry(e.target.value)}
                  className="min-h-40 bg-background/50 resize-none"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  {currentEntry.length} characters
                </p>
              </div>

              <Button 
                onClick={saveEntry}
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
                disabled={!currentEntry.trim()}
              >
                Save Reflection
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">
                    No reflections yet
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Start writing your first evening reflection to begin your journey.
                  </p>
                  <Button onClick={() => setViewMode('write')}>
                    Write Your First Reflection
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {entries.map((entry) => (
                    <div key={entry.id} className="p-4 rounded-lg bg-background/30 border border-primary/10">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-card-foreground">{entry.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {formatDate(entry.date)} at {formatTime(entry.date)}
                          </p>
                        </div>
                        <Button
                          onClick={() => deleteEntry(entry.id)}
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      {entry.prompt && (
                        <div className="mb-3 p-2 rounded bg-primary/10">
                          <p className="text-xs text-muted-foreground mb-1">Prompt:</p>
                          <p className="text-sm text-primary italic">{entry.prompt}</p>
                        </div>
                      )}

                      <div className="relative">
                        <p className={`text-card-foreground whitespace-pre-wrap ${
                          expandedEntry === entry.id ? '' : 'line-clamp-3'
                        }`}>
                          {entry.content}
                        </p>
                        
                        {entry.content.length > 150 && (
                          <button
                            onClick={() => setExpandedEntry(
                              expandedEntry === entry.id ? null : entry.id
                            )}
                            className="text-primary text-sm hover:underline mt-2"
                          >
                            {expandedEntry === entry.id ? 'Show less' : 'Read more'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ReflectionJournal;