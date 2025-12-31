import Link from 'next/link';
import { Car } from '@/data/cars';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link href={`/inventory/${car.id}`} className="group">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
        {/* Image Container */}
        <div className="relative h-56 bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-slate-300 to-slate-400 rounded-full flex items-center justify-center">
                <svg className="w-16 h-16 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <p className="mt-2 text-slate-500 text-sm">{car.brand} {car.model}</p>
            </div>
          </div>
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {car.fuelType === 'Electric' && (
              <span className="px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full">
                ⚡ Electric
              </span>
            )}
            {car.fuelType === 'Hybrid' && (
              <span className="px-3 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
                🍃 Hybrid
              </span>
            )}
            {car.mileage < 5000 && (
              <span className="px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">
                Low Miles
              </span>
            )}
          </div>
          {/* Body Type Badge */}
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-slate-900/80 text-white text-xs font-medium rounded-full">
              {car.bodyType}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-2">
            <span className="text-amber-600 text-sm font-medium">{car.brand}</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-amber-600 transition-colors">
            {car.name}
          </h3>
          <p className="text-slate-500 text-sm mb-4 line-clamp-2">{car.description}</p>

          {/* Specs Grid */}
          <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-t border-b border-slate-100">
            <div className="text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wide">Year</p>
              <p className="font-semibold text-slate-700">{car.year}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wide">Miles</p>
              <p className="font-semibold text-slate-700">{car.mileage.toLocaleString()}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wide">Trans</p>
              <p className="font-semibold text-slate-700">{car.transmission === 'Automatic' ? 'Auto' : 'Manual'}</p>
            </div>
          </div>

          {/* Ratings */}
          <div className="flex justify-between text-xs mb-4">
            <div className="flex items-center gap-1">
              <span className="text-slate-400">Comfort:</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.round(car.ratings.comfort / 2) ? 'text-amber-400' : 'text-slate-200'}>★</span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-slate-400">Reliability:</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.round(car.ratings.reliability / 2) ? 'text-green-500' : 'text-slate-200'}>★</span>
                ))}
              </div>
            </div>
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-slate-900">{formatPrice(car.price)}</p>
            </div>
            <span className="inline-flex items-center text-amber-600 font-medium group-hover:translate-x-1 transition-transform">
              View Details
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
