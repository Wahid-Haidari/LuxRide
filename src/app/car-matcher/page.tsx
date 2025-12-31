'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { cars, Car } from '@/data/cars';
import CarCard from '@/components/CarCard';

interface Preferences {
  maxPrice: number;
  comfort: number;
  reliability: number;
  gasEfficiency: number;
  performance: number;
  luxury: number;
}

export default function CarMatcherPage() {
  const [preferences, setPreferences] = useState<Preferences>({
    maxPrice: 100000,
    comfort: 5,
    reliability: 5,
    gasEfficiency: 5,
    performance: 5,
    luxury: 5,
  });

  const [showResults, setShowResults] = useState(false);

  // Calculate match score for each car
  const calculateMatchScore = (car: Car): number => {
    // Price penalty: if car is over budget, heavily penalize
    if (car.price > preferences.maxPrice) {
      return 0;
    }

    // Calculate how close the car ratings are to preferences
    // Lower difference = better match
    const comfortMatch = 10 - Math.abs(car.ratings.comfort - preferences.comfort);
    const reliabilityMatch = 10 - Math.abs(car.ratings.reliability - preferences.reliability);
    const gasMatch = 10 - Math.abs(car.ratings.gasEfficiency - preferences.gasEfficiency);
    const performanceMatch = 10 - Math.abs(car.ratings.performance - preferences.performance);
    const luxuryMatch = 10 - Math.abs(car.ratings.luxury - preferences.luxury);

    // Calculate weighted average (all equal weight for now)
    const avgMatch = (comfortMatch + reliabilityMatch + gasMatch + performanceMatch + luxuryMatch) / 5;
    
    // Convert to percentage
    return Math.round(avgMatch * 10);
  };

  const matchedCars = useMemo(() => {
    return cars
      .map(car => ({
        car,
        matchScore: calculateMatchScore(car)
      }))
      .filter(item => item.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [preferences]);

  const handleSliderChange = (key: keyof Preferences, value: number) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
    setShowResults(true);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const PreferenceSlider = ({ 
    label, 
    value, 
    onChange, 
    min = 1, 
    max = 10,
    icon,
    description,
    lowLabel,
    highLabel
  }: { 
    label: string; 
    value: number; 
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    icon: React.ReactNode;
    description: string;
    lowLabel: string;
    highLabel: string;
  }) => (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-slate-900">{label}</h3>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
      </div>
      <div className="mt-4">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
        />
        <div className="flex justify-between mt-2 text-sm text-slate-500">
          <span>{lowLabel}</span>
          <span className="font-bold text-amber-600 text-lg">{value}</span>
          <span>{highLabel}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-amber-500/20 rounded-full mb-6">
            <span className="w-2 h-2 bg-amber-500 rounded-full mr-2 animate-pulse"></span>
            <span className="text-amber-400 text-sm font-medium">Interactive Tool</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Car</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Tell us what matters most to you, and we&apos;ll match you with vehicles from our inventory that fit your preferences.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* How it works */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-4">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Set Your Budget</h3>
              <p className="text-slate-600 text-sm">Choose your maximum price range to filter vehicles within your budget.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-4">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Rate Your Priorities</h3>
              <p className="text-slate-600 text-sm">Adjust sliders for comfort, reliability, fuel efficiency, and more.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-4">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">See Your Matches</h3>
              <p className="text-slate-600 text-sm">Get instant results showing cars that best match your preferences.</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Preferences Section */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Preferences</h2>
            
            {/* Budget Slider */}
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 shadow-lg mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-white">
                  <h3 className="font-bold">Maximum Budget</h3>
                  <p className="text-sm text-white/80">Set your price ceiling</p>
                </div>
              </div>
              <div className="mt-4">
                <input
                  type="range"
                  min={20000}
                  max={200000}
                  step={5000}
                  value={preferences.maxPrice}
                  onChange={(e) => handleSliderChange('maxPrice', parseInt(e.target.value))}
                  className="w-full h-3 bg-white/30 rounded-lg appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between mt-2 text-white">
                  <span className="text-sm">$20K</span>
                  <span className="font-bold text-2xl">{formatPrice(preferences.maxPrice)}</span>
                  <span className="text-sm">$200K</span>
                </div>
              </div>
            </div>

            {/* Other Preference Sliders */}
            <div className="space-y-4">
              <PreferenceSlider
                label="Comfort"
                value={preferences.comfort}
                onChange={(v) => handleSliderChange('comfort', v)}
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                }
                description="How important is ride quality and interior comfort?"
                lowLabel="Basic"
                highLabel="Luxurious"
              />

              <PreferenceSlider
                label="Reliability"
                value={preferences.reliability}
                onChange={(v) => handleSliderChange('reliability', v)}
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                }
                description="How important is dependability and low maintenance?"
                lowLabel="Flexible"
                highLabel="Rock-solid"
              />

              <PreferenceSlider
                label="Fuel Efficiency"
                value={preferences.gasEfficiency}
                onChange={(v) => handleSliderChange('gasEfficiency', v)}
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                }
                description="How important is fuel economy or electric range?"
                lowLabel="Not a priority"
                highLabel="Maximum MPG"
              />

              <PreferenceSlider
                label="Performance"
                value={preferences.performance}
                onChange={(v) => handleSliderChange('performance', v)}
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                }
                description="How important is speed and handling?"
                lowLabel="Casual"
                highLabel="Track-ready"
              />

              <PreferenceSlider
                label="Luxury"
                value={preferences.luxury}
                onChange={(v) => handleSliderChange('luxury', v)}
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                }
                description="How important are premium features and brand prestige?"
                lowLabel="Practical"
                highLabel="Premium"
              />
            </div>
          </div>

          {/* Results Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Your Matches</h2>
              <span className="text-sm text-slate-500">
                {matchedCars.length} vehicles found
              </span>
            </div>

            {!showResults ? (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="w-20 h-20 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Adjust the sliders</h3>
                <p className="text-slate-600">Move any slider to see matching vehicles from our inventory.</p>
              </div>
            ) : matchedCars.length > 0 ? (
              <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
                {matchedCars.slice(0, 10).map(({ car, matchScore }) => (
                  <Link key={car.id} href={`/inventory/${car.id}`} className="block group">
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      <div className="flex">
                        {/* Car Image Placeholder */}
                        <div className="w-32 h-32 bg-gradient-to-br from-slate-100 to-slate-200 flex-shrink-0 flex items-center justify-center">
                          <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                          </svg>
                        </div>
                        {/* Car Info */}
                        <div className="flex-1 p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-xs text-amber-600 font-medium">{car.brand}</p>
                              <h3 className="font-bold text-slate-900 group-hover:text-amber-600 transition-colors">{car.name}</h3>
                              <p className="text-sm text-slate-500">{car.year} • {car.mileage.toLocaleString()} mi</p>
                            </div>
                            <div className="text-right">
                              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
                                matchScore >= 80 ? 'bg-green-100 text-green-700' :
                                matchScore >= 60 ? 'bg-amber-100 text-amber-700' :
                                'bg-slate-100 text-slate-700'
                              }`}>
                                {matchScore}% Match
                              </div>
                              <p className="mt-1 font-bold text-slate-900">{formatPrice(car.price)}</p>
                            </div>
                          </div>
                          {/* Mini Ratings */}
                          <div className="flex gap-4 mt-3 text-xs">
                            <span className="text-slate-500">Comfort: <span className="font-medium text-slate-700">{car.ratings.comfort}/10</span></span>
                            <span className="text-slate-500">Reliability: <span className="font-medium text-slate-700">{car.ratings.reliability}/10</span></span>
                            <span className="text-slate-500">Efficiency: <span className="font-medium text-slate-700">{car.ratings.gasEfficiency}/10</span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No matches found</h3>
                <p className="text-slate-600 mb-4">Try increasing your budget to see more vehicles.</p>
                <button
                  onClick={() => handleSliderChange('maxPrice', 150000)}
                  className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors"
                >
                  Increase Budget
                </button>
              </div>
            )}

            {showResults && matchedCars.length > 0 && (
              <div className="mt-6 text-center">
                <Link
                  href="/inventory"
                  className="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium"
                >
                  View All Inventory
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
