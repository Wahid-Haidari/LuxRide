import { notFound } from 'next/navigation';
import Link from 'next/link';
import { cars, getCarById } from '@/data/cars';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return cars.map((car) => ({
    id: car.id,
  }));
}

export default async function CarDetailPage({ params }: PageProps) {
  const { id } = await params;
  const car = getCarById(id);

  if (!car) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const RatingBar = ({ label, value, color }: { label: string; value: number; color: string }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className="text-sm font-medium text-slate-900">{value}/10</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full ${color}`}
          style={{ width: `${value * 10}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-slate-500 hover:text-amber-600">Home</Link>
            <span className="text-slate-300">/</span>
            <Link href="/inventory" className="text-slate-500 hover:text-amber-600">Inventory</Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-medium">{car.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-48 h-48 mx-auto bg-gradient-to-br from-slate-300 to-slate-400 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-24 h-24 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                </div>
                <p className="text-slate-600 font-medium">{car.brand} {car.model}</p>
                <p className="text-slate-400 text-sm">{car.color}</p>
              </div>
            </div>
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mt-4">
              {car.fuelType === 'Electric' && (
                <span className="px-4 py-2 bg-green-100 text-green-700 text-sm font-semibold rounded-full">
                  ⚡ Electric Vehicle
                </span>
              )}
              {car.fuelType === 'Hybrid' && (
                <span className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full">
                  🍃 Hybrid
                </span>
              )}
              {car.mileage < 5000 && (
                <span className="px-4 py-2 bg-amber-100 text-amber-700 text-sm font-semibold rounded-full">
                  ✨ Low Mileage
                </span>
              )}
              <span className="px-4 py-2 bg-slate-100 text-slate-700 text-sm font-semibold rounded-full">
                {car.bodyType}
              </span>
            </div>
          </div>

          {/* Car Info */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="mb-2">
                <span className="text-amber-600 font-medium">{car.brand}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{car.name}</h1>
              <p className="text-slate-600 mb-6">{car.description}</p>

              <div className="flex items-baseline gap-4 mb-8 pb-8 border-b">
                <span className="text-4xl font-bold text-slate-900">{formatPrice(car.price)}</span>
                <span className="text-slate-500">or finance from $1,299/mo</span>
              </div>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Year</p>
                  <p className="text-lg font-bold text-slate-900">{car.year}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Mileage</p>
                  <p className="text-lg font-bold text-slate-900">{car.mileage.toLocaleString()}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Transmission</p>
                  <p className="text-lg font-bold text-slate-900">{car.transmission === 'Automatic' ? 'Auto' : 'Manual'}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Horsepower</p>
                  <p className="text-lg font-bold text-slate-900">{car.horsepower} HP</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="flex-1 inline-flex items-center justify-center px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl transition-all duration-200"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Schedule Test Drive
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 inline-flex items-center justify-center px-8 py-4 border-2 border-slate-200 hover:border-amber-500 text-slate-700 hover:text-amber-600 font-semibold rounded-xl transition-all duration-200"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Specifications */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Specifications</h2>
            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Engine</span>
                <span className="font-medium text-slate-900">{car.engine}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Horsepower</span>
                <span className="font-medium text-slate-900">{car.horsepower} HP</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Transmission</span>
                <span className="font-medium text-slate-900">{car.transmission}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Fuel Type</span>
                <span className="font-medium text-slate-900">{car.fuelType}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Body Type</span>
                <span className="font-medium text-slate-900">{car.bodyType}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Seats</span>
                <span className="font-medium text-slate-900">{car.seats}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-slate-500">Exterior Color</span>
                <span className="font-medium text-slate-900">{car.color}</span>
              </div>
            </div>
          </div>

          {/* Ratings */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Ratings</h2>
            <RatingBar label="Comfort" value={car.ratings.comfort} color="bg-amber-500" />
            <RatingBar label="Reliability" value={car.ratings.reliability} color="bg-green-500" />
            <RatingBar label="Fuel Efficiency" value={car.ratings.gasEfficiency} color="bg-blue-500" />
            <RatingBar label="Luxury" value={car.ratings.luxury} color="bg-purple-500" />
            <RatingBar label="Performance" value={car.ratings.performance} color="bg-red-500" />
            <RatingBar label="Safety" value={car.ratings.safety} color="bg-teal-500" />
          </div>

          {/* Features */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Features</h2>
            <ul className="space-y-3">
              {car.features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Back to Inventory */}
        <div className="mt-12 text-center">
          <Link
            href="/inventory"
            className="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to Inventory
          </Link>
        </div>
      </div>
    </div>
  );
}
