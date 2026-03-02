import { useState, useEffect } from 'react';

/**
 * Countdown timer hook.
 * @param {number} initialSeconds - Total seconds to count down from
 * @returns {{ hours, minutes, seconds, isExpired }}
 */
const useTimer = (initialSeconds = 3600 * 4) => {
    const [timeLeft, setTimeLeft] = useState(initialSeconds);

    useEffect(() => {
        if (timeLeft <= 0) return;
        const id = setInterval(() => setTimeLeft(t => Math.max(0, t - 1)), 1000);
        return () => clearInterval(id);
    }, [timeLeft]);

    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;

    return {
        hours,
        minutes,
        seconds,
        isExpired: timeLeft === 0,
        formatted: {
            hours: String(hours).padStart(2, '0'),
            minutes: String(minutes).padStart(2, '0'),
            seconds: String(seconds).padStart(2, '0'),
        },
    };
};

export default useTimer;
