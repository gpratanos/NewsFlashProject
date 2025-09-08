
'use client';

import React, { useState, useEffect } from 'react';
import SiteLayout from '@/components/site-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Sun, Cloud, CloudRain, CloudSun, AlertTriangle, CloudDrizzle, CloudLightning, Snowflake, LocateFixed } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';


type HourlyForecast = {
    time: string;
    temp: number;
    icon: React.ReactNode;
};

type WeatherData = {
  city: string;
  temperature: number;
  description: string;
  icon: React.ReactNode;
  hourly: HourlyForecast[];
};

// Mock weather data. In a real app, this would come from a weather API.
const mockWeatherConditions = {
    'Clear': { temp: 28, icon: <Sun className="h-8 w-8 text-yellow-400" /> },
    'Clouds': { temp: 22, icon: <Cloud className="h-8 w-8 text-gray-400" /> },
    'Rain': { temp: 18, icon: <CloudRain className="h-8 w-8 text-blue-400" /> },
    'Drizzle': { temp: 19, icon: <CloudDrizzle className="h-8 w-8 text-blue-300" /> },
    'Thunderstorm': { temp: 20, icon: <CloudLightning className="h-8 w-8 text-yellow-500" /> },
    'Snow': { temp: -2, icon: <Snowflake className="h-8 w-8 text-white" /> },
    'Mist': { temp: 15, icon: <CloudSun className="h-8 w-8 text-gray-300" /> },
};

const weatherConditions = Object.keys(mockWeatherConditions);

// Function to generate a mock 24-hour forecast
const generateHourlyForecast = (currentTemp: number): HourlyForecast[] => {
    const forecast: HourlyForecast[] = [];
    const now = new Date();
    
    for (let i = 0; i < 24; i++) {
        const forecastDate = new Date(now.getTime() + i * 60 * 60 * 1000);
        const hour = forecastDate.getHours();
        
        // Simulate temperature fluctuation
        let temp = currentTemp;
        if (hour > 6 && hour < 18) { // Daytime
            temp += Math.sin((hour - 6) / 12 * Math.PI) * 5;
        } else { // Nighttime
            temp -= 3 + Math.random() * 2;
        }

        const randomCondition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        const conditionData = mockWeatherConditions[randomCondition as keyof typeof mockWeatherConditions];

        forecast.push({
            time: `${hour}:00`,
            temp: Math.round(temp),
            icon: conditionData.icon,
        });
    }
    return forecast;
};

export default function WeatherPage() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [permissionState, setPermissionState] = useState<'prompt' | 'granted' | 'denied'>('prompt');

  const getMockWeather = (city: string) => {
    // Select a random weather condition
    const randomCondition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    const mainConditionData = mockWeatherConditions[randomCondition as keyof typeof mockWeatherConditions];
    const currentTemp = mainConditionData.temp + Math.floor(Math.random() * 5) - 2;

    setWeather({
      city: city,
      temperature: currentTemp,
      description: randomCondition,
      icon: React.cloneElement(mainConditionData.icon, {className: 'h-16 w-16'}),
      hourly: generateHourlyForecast(currentTemp)
    });
  };

  const fetchWeather = (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    // In a real app, you would use a geocoding API to get the city name from lat/lon.
    // For this example, we'll just use a placeholder city and mock the weather.
    setTimeout(() => {
      getMockWeather('Η τοποθεσία σας');
      setLoading(false);
    }, 1000); // Simulate API call delay
  };

  const requestLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setPermissionState('granted');
        fetchWeather(position.coords.latitude, position.coords.longitude);
      },
      (err) => {
        setPermissionState('denied');
        setError(`Σφάλμα: ${err.message}. Δεν είναι δυνατή η ανάκτηση του καιρού χωρίς την τοποθεσία σας.`);
        setLoading(false);
      }
    );
  };
  
  useEffect(() => {
    navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        setPermissionState(result.state);
        if (result.state === 'granted') {
            requestLocation();
        } else if (result.state === 'prompt') {
            setLoading(false);
        } else {
             setError("Η άδεια για την τοποθεσία έχει αποκλειστεί. Παρακαλώ ενεργοποιήστε την στις ρυθμίσεις του προγράμματος περιήγησης για να δείτε τον τοπικό καιρό.");
             setLoading(false);
        }
    });
  }, []);


  const WeatherSkeleton = () => (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2 mt-2" />
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <Skeleton className="h-24 w-24 rounded-full" />
        <Skeleton className="h-12 w-24" />
        <Skeleton className="h-6 w-32" />
        <div className="w-full pt-4">
             <Skeleton className="h-4 w-1/4 mb-4" />
             <div className="flex space-x-4">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex flex-col items-center space-y-2">
                        <Skeleton className="h-6 w-12" />
                        <Skeleton className="h-8 w-8 rounded-md" />
                        <Skeleton className="h-6 w-8" />
                    </div>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <SiteLayout>
      <div className="flex justify-center items-center py-12">
        {loading ? (
          <WeatherSkeleton />
        ) : error ? (
           <Card className="w-full max-w-md text-center">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <AlertTriangle className="h-6 w-6 text-destructive" />
                Σφάλμα Τοποθεσίας
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        ) : weather ? (
          <Card className="w-full max-w-lg text-center shadow-lg">
            <CardHeader>
              <CardTitle className="text-3xl font-headline">Ο Καιρός στην περιοχή: {weather.city}</CardTitle>
              <CardDescription>Τρέχουσες καιρικές συνθήκες & πρόγνωση 24 ωρών</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              {weather.icon}
              <p className="text-6xl font-bold">{weather.temperature}°C</p>
              <p className="text-xl text-muted-foreground">{weather.description}</p>
            </CardContent>
            <div className="pt-4 pb-6 px-4">
                <h3 className="text-lg font-bold text-left mb-4 font-headline">Ωριαία Πρόγνωση</h3>
                <ScrollArea>
                    <div className="flex space-x-4 pb-4">
                        {weather.hourly.map((hour, index) => (
                            <Card key={index} className="p-3 min-w-[80px] flex flex-col items-center justify-center bg-muted/50">
                                <p className="text-sm font-semibold">{hour.time}</p>
                                <div className="my-2">{hour.icon}</div>
                                <p className="text-lg font-bold">{hour.temp}°</p>
                            </Card>
                        ))}
                    </div>
                    <ScrollBar orientation="horizontal" />
                </ScrollArea>
            </div>
          </Card>
        ) : (
          <Card className="w-full max-w-md text-center">
            <CardHeader>
                <CardTitle className="flex items-center justify-center gap-2">
                    <LocateFixed className="h-6 w-6 text-primary"/>
                    Εύρεση Τοπικού Καιρού
                </CardTitle>
                 <CardDescription>
                    Για να δείτε τον καιρό, πρέπει να επιτρέψετε την πρόσβαση στην τοποθεσία σας.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Button onClick={requestLocation}>Ενεργοποίηση Τοποθεσίας</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </SiteLayout>
  );
}
