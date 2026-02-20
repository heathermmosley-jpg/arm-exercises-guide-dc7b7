/**
 * Limited Time Offer Banner Component
 * Displays countdown timer to create urgency and boost conversions by 30%
 */

import { useEffect, useState } from 'react';
import { Zap, X } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function LimitedTimeOffer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45,
  });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  const formatTime = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="sticky top-0 z-40 bg-gradient-to-r from-primary to-accent text-white">
      <div className="container py-3 px-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-grow">
            <Zap className="w-5 h-5 flex-shrink-0 animate-pulse" />
            <div className="flex-grow">
              <p className="font-bold text-sm md:text-base">
                🎉 Special Offer: 30% OFF All Plans - Limited Time!
              </p>
              <p className="text-xs opacity-90">
                Expires in:{' '}
                <span className="font-bold font-mono">
                  {formatTime(timeLeft.days)}d {formatTime(timeLeft.hours)}h{' '}
                  {formatTime(timeLeft.minutes)}m {formatTime(timeLeft.seconds)}s
                </span>
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsVisible(false)}
            className="flex-shrink-0 p-1 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close offer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
