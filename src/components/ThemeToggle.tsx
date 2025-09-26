import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true); // Default to dark mode for bedtime app

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
    
    // Apply theme on mount
    updateTheme(savedTheme === 'dark' ? true : isDark);
  }, []);

  const updateTheme = (darkMode: boolean) => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const toggleTheme = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    updateTheme(newDarkMode);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="text-muted-foreground hover:text-primary transition-all duration-300 relative group"
    >
      <div className="relative">
        {isDark ? (
          <Moon className="w-5 h-5 transition-all duration-300 rotate-0 scale-100" />
        ) : (
          <Sun className="w-5 h-5 transition-all duration-300 rotate-0 scale-100" />
        )}
        
        {/* Glow effect for dark mode */}
        {isDark && (
          <div className="absolute inset-0 w-5 h-5 bg-primary/20 rounded-full blur-sm group-hover:blur-md transition-all duration-300" />
        )}
      </div>
      
      <span className="sr-only">
        {isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      </span>
    </Button>
  );
};

export default ThemeToggle;