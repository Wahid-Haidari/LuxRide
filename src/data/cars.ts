export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Gasoline' | 'Diesel' | 'Hybrid' | 'Electric';
  transmission: 'Automatic' | 'Manual';
  bodyType: 'Sedan' | 'SUV' | 'Coupe' | 'Truck' | 'Convertible' | 'Hatchback';
  color: string;
  engine: string;
  horsepower: number;
  seats: number;
  features: string[];
  images: string[];
  description: string;
  // Ratings out of 10 for the matching tool
  ratings: {
    comfort: number;      // 1-10: How comfortable is the ride
    reliability: number;  // 1-10: How reliable/dependable
    gasEfficiency: number; // 1-10: Fuel economy (10 = best MPG / electric)
    luxury: number;       // 1-10: Luxury level
    performance: number;  // 1-10: Speed and handling
    safety: number;       // 1-10: Safety rating
  };
  inStock: boolean;
}

export const cars: Car[] = [
  {
    id: "1",
    name: "2024 Mercedes-Benz S-Class",
    brand: "Mercedes-Benz",
    model: "S-Class S580",
    year: 2024,
    price: 118900,
    mileage: 1200,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Obsidian Black",
    engine: "4.0L V8 Biturbo",
    horsepower: 496,
    seats: 5,
    features: ["Heated & Ventilated Seats", "Burmester Sound System", "Head-Up Display", "Night Vision", "Massage Seats", "Air Suspension", "360° Camera"],
    images: ["/cars/mercedes-s-class.jpg"],
    description: "The epitome of luxury sedans, the S-Class offers unmatched comfort, cutting-edge technology, and refined performance.",
    ratings: {
      comfort: 10,
      reliability: 8,
      gasEfficiency: 5,
      luxury: 10,
      performance: 9,
      safety: 10
    },
    inStock: true
  },
  {
    id: "2",
    name: "2024 BMW 7 Series",
    brand: "BMW",
    model: "740i xDrive",
    year: 2024,
    price: 95700,
    mileage: 3500,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Alpine White",
    engine: "3.0L Inline-6 Turbo",
    horsepower: 375,
    seats: 5,
    features: ["Executive Lounge Seating", "Sky Lounge Panoramic Roof", "Bowers & Wilkins Sound", "Gesture Control", "Parking Assistant Pro"],
    images: ["/cars/bmw-7-series.jpg"],
    description: "BMW's flagship sedan combines athletic handling with exceptional luxury and the latest in automotive technology.",
    ratings: {
      comfort: 9,
      reliability: 8,
      gasEfficiency: 6,
      luxury: 9,
      performance: 9,
      safety: 9
    },
    inStock: true
  },
  {
    id: "3",
    name: "2024 Tesla Model S",
    brand: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    price: 89990,
    mileage: 500,
    fuelType: "Electric",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Pearl White",
    engine: "Tri Motor Electric",
    horsepower: 1020,
    seats: 5,
    features: ["Autopilot", "17\" Cinematic Display", "Yoke Steering", "Gaming Computer", "Premium Audio", "Glass Roof", "Wireless Charging"],
    images: ["/cars/tesla-model-s.jpg"],
    description: "The quickest production car ever made, combining ludicrous performance with zero emissions and cutting-edge tech.",
    ratings: {
      comfort: 8,
      reliability: 7,
      gasEfficiency: 10,
      luxury: 8,
      performance: 10,
      safety: 10
    },
    inStock: true
  },
  {
    id: "4",
    name: "2024 Lexus ES 350",
    brand: "Lexus",
    model: "ES 350 F Sport",
    year: 2024,
    price: 48550,
    mileage: 8200,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Caviar Black",
    engine: "3.5L V6",
    horsepower: 302,
    seats: 5,
    features: ["Mark Levinson Audio", "Heated/Ventilated Seats", "Panoramic Roof", "Blind Spot Monitor", "Adaptive Cruise Control"],
    images: ["/cars/lexus-es.jpg"],
    description: "Japanese luxury at its finest - exceptionally reliable, whisper-quiet, and supremely comfortable.",
    ratings: {
      comfort: 9,
      reliability: 10,
      gasEfficiency: 7,
      luxury: 8,
      performance: 7,
      safety: 9
    },
    inStock: true
  },
  {
    id: "5",
    name: "2024 Toyota Camry Hybrid",
    brand: "Toyota",
    model: "Camry XLE Hybrid",
    year: 2024,
    price: 35495,
    mileage: 12000,
    fuelType: "Hybrid",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Celestial Silver",
    engine: "2.5L 4-Cyl Hybrid",
    horsepower: 225,
    seats: 5,
    features: ["JBL Audio", "Wireless CarPlay", "Heated Seats", "Safety Sense 3.0", "Digital Rearview Mirror"],
    images: ["/cars/toyota-camry.jpg"],
    description: "The benchmark for reliability meets exceptional fuel efficiency. A smart choice for the practical buyer.",
    ratings: {
      comfort: 7,
      reliability: 10,
      gasEfficiency: 9,
      luxury: 6,
      performance: 6,
      safety: 9
    },
    inStock: true
  },
  {
    id: "6",
    name: "2024 Porsche Cayenne",
    brand: "Porsche",
    model: "Cayenne S",
    year: 2024,
    price: 92150,
    mileage: 4800,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "SUV",
    color: "Carrara White",
    engine: "4.0L V8 Twin-Turbo",
    horsepower: 468,
    seats: 5,
    features: ["Sport Chrono Package", "PASM Air Suspension", "Bose Surround Sound", "Panoramic Roof", "21\" Wheels", "Matrix LED Headlights"],
    images: ["/cars/porsche-cayenne.jpg"],
    description: "The sports car of SUVs. Porsche DNA in a practical package that doesn't compromise on performance.",
    ratings: {
      comfort: 8,
      reliability: 8,
      gasEfficiency: 4,
      luxury: 9,
      performance: 10,
      safety: 9
    },
    inStock: true
  },
  {
    id: "7",
    name: "2024 Range Rover Sport",
    brand: "Land Rover",
    model: "Range Rover Sport HSE",
    year: 2024,
    price: 86800,
    mileage: 6200,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "SUV",
    color: "Santorini Black",
    engine: "3.0L Inline-6 Mild Hybrid",
    horsepower: 395,
    seats: 5,
    features: ["Meridian Sound", "Terrain Response 2", "Air Suspension", "Head-Up Display", "Heated Steering Wheel", "Pixel LED Headlights"],
    images: ["/cars/range-rover-sport.jpg"],
    description: "Unmistakable presence combined with legendary off-road capability and refined on-road luxury.",
    ratings: {
      comfort: 9,
      reliability: 6,
      gasEfficiency: 5,
      luxury: 10,
      performance: 8,
      safety: 8
    },
    inStock: true
  },
  {
    id: "8",
    name: "2024 Honda CR-V Hybrid",
    brand: "Honda",
    model: "CR-V Hybrid Touring",
    year: 2024,
    price: 41550,
    mileage: 9500,
    fuelType: "Hybrid",
    transmission: "Automatic",
    bodyType: "SUV",
    color: "Urban Gray Pearl",
    engine: "2.0L 4-Cyl Hybrid",
    horsepower: 204,
    seats: 5,
    features: ["Bose Audio", "Wireless CarPlay", "Heated Seats", "Honda Sensing", "Wireless Phone Charger", "Hands-Free Liftgate"],
    images: ["/cars/honda-crv.jpg"],
    description: "America's favorite SUV now with hybrid efficiency. Practical, reliable, and fuel-efficient.",
    ratings: {
      comfort: 7,
      reliability: 10,
      gasEfficiency: 9,
      luxury: 6,
      performance: 6,
      safety: 9
    },
    inStock: true
  },
  {
    id: "9",
    name: "2024 Audi Q8 e-tron",
    brand: "Audi",
    model: "Q8 e-tron Premium Plus",
    year: 2024,
    price: 79800,
    mileage: 2100,
    fuelType: "Electric",
    transmission: "Automatic",
    bodyType: "SUV",
    color: "Chronos Grey",
    engine: "Dual Motor Electric",
    horsepower: 402,
    seats: 5,
    features: ["Virtual Mirrors", "Bang & Olufsen 3D Sound", "Air Suspension", "Matrix LED Headlights", "Heated Everything", "Massage Seats"],
    images: ["/cars/audi-q8-etron.jpg"],
    description: "Audi's flagship electric SUV. Silent luxury with impressive range and trademark quattro grip.",
    ratings: {
      comfort: 9,
      reliability: 8,
      gasEfficiency: 10,
      luxury: 9,
      performance: 8,
      safety: 10
    },
    inStock: true
  },
  {
    id: "10",
    name: "2024 Ford Mustang GT",
    brand: "Ford",
    model: "Mustang GT Premium",
    year: 2024,
    price: 55920,
    mileage: 3200,
    fuelType: "Gasoline",
    transmission: "Manual",
    bodyType: "Coupe",
    color: "Race Red",
    engine: "5.0L Coyote V8",
    horsepower: 486,
    seats: 4,
    features: ["B&O Sound System", "Digital Cluster", "MagneRide Suspension", "Rev Matching", "Launch Control", "Track Apps"],
    images: ["/cars/ford-mustang.jpg"],
    description: "American muscle at its finest. The iconic pony car with modern tech and old-school V8 thrills.",
    ratings: {
      comfort: 6,
      reliability: 8,
      gasEfficiency: 4,
      luxury: 6,
      performance: 9,
      safety: 7
    },
    inStock: true
  },
  {
    id: "11",
    name: "2024 Chevrolet Corvette",
    brand: "Chevrolet",
    model: "Corvette Stingray 3LT",
    year: 2024,
    price: 79995,
    mileage: 1800,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Coupe",
    color: "Torch Red",
    engine: "6.2L V8",
    horsepower: 495,
    seats: 2,
    features: ["Performance Data Recorder", "Magnetic Ride Control", "Bose Audio", "Head-Up Display", "Z51 Performance Package", "GT2 Seats"],
    images: ["/cars/chevrolet-corvette.jpg"],
    description: "Mid-engine supercar performance at a fraction of the exotic price. A true American hero.",
    ratings: {
      comfort: 6,
      reliability: 8,
      gasEfficiency: 4,
      luxury: 7,
      performance: 10,
      safety: 7
    },
    inStock: true
  },
  {
    id: "12",
    name: "2024 Ford F-150 Lightning",
    brand: "Ford",
    model: "F-150 Lightning Platinum",
    year: 2024,
    price: 91995,
    mileage: 4500,
    fuelType: "Electric",
    transmission: "Automatic",
    bodyType: "Truck",
    color: "Antimatter Blue",
    engine: "Dual Motor Electric",
    horsepower: 580,
    seats: 5,
    features: ["Pro Power Onboard", "Mega Power Frunk", "BlueCruise", "Max Recline Seats", "B&O Sound", "360° Camera"],
    images: ["/cars/ford-f150-lightning.jpg"],
    description: "The electric revolution meets America's best-selling truck. Work hard, charge easy.",
    ratings: {
      comfort: 8,
      reliability: 8,
      gasEfficiency: 10,
      luxury: 8,
      performance: 9,
      safety: 9
    },
    inStock: true
  },
  {
    id: "13",
    name: "2024 RAM 1500 Limited",
    brand: "RAM",
    model: "1500 Limited Longhorn",
    year: 2024,
    price: 76450,
    mileage: 7800,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Truck",
    color: "Diamond Black",
    engine: "5.7L HEMI V8",
    horsepower: 395,
    seats: 5,
    features: ["Uconnect 5", "Air Suspension", "Harman Kardon Audio", "Multifunction Tailgate", "Head-Up Display", "Night Edition"],
    images: ["/cars/ram-1500.jpg"],
    description: "The most luxurious truck on the market. Cathedral-like interior meets serious capability.",
    ratings: {
      comfort: 9,
      reliability: 7,
      gasEfficiency: 4,
      luxury: 9,
      performance: 8,
      safety: 8
    },
    inStock: true
  },
  {
    id: "14",
    name: "2024 Mazda MX-5 Miata",
    brand: "Mazda",
    model: "MX-5 Miata RF Grand Touring",
    year: 2024,
    price: 40740,
    mileage: 5600,
    fuelType: "Gasoline",
    transmission: "Manual",
    bodyType: "Convertible",
    color: "Soul Red Crystal",
    engine: "2.0L 4-Cyl",
    horsepower: 181,
    seats: 2,
    features: ["Retractable Fastback Roof", "Bose Audio", "Apple CarPlay", "Heated Seats", "Blind Spot Monitoring", "BBS Forged Wheels"],
    images: ["/cars/mazda-miata.jpg"],
    description: "Pure driving joy in a beautiful package. The world's best-selling roadster for good reason.",
    ratings: {
      comfort: 5,
      reliability: 9,
      gasEfficiency: 8,
      luxury: 6,
      performance: 8,
      safety: 7
    },
    inStock: true
  },
  {
    id: "15",
    name: "2024 Porsche 911 Carrera",
    brand: "Porsche",
    model: "911 Carrera S",
    year: 2024,
    price: 137400,
    mileage: 2900,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Coupe",
    color: "GT Silver Metallic",
    engine: "3.0L Flat-6 Twin-Turbo",
    horsepower: 443,
    seats: 4,
    features: ["Sport Chrono Package", "PASM Sport Suspension", "Burmester Audio", "Sport Exhaust", "Ceramic Brakes", "Full Bucket Seats"],
    images: ["/cars/porsche-911.jpg"],
    description: "The benchmark sports car. Six decades of evolution has created the ultimate daily-drivable supercar.",
    ratings: {
      comfort: 7,
      reliability: 8,
      gasEfficiency: 5,
      luxury: 9,
      performance: 10,
      safety: 8
    },
    inStock: true
  },
  {
    id: "16",
    name: "2023 Honda Accord",
    brand: "Honda",
    model: "Accord Sport Hybrid",
    year: 2023,
    price: 33990,
    mileage: 18500,
    fuelType: "Hybrid",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Platinum White Pearl",
    engine: "2.0L 4-Cyl Hybrid",
    horsepower: 204,
    seats: 5,
    features: ["Google Built-In", "Wireless CarPlay", "Heated Seats", "Honda Sensing", "Wireless Charger", "LED Headlights"],
    images: ["/cars/honda-accord.jpg"],
    description: "The gold standard for midsize sedans. Spacious, efficient, and incredibly reliable.",
    ratings: {
      comfort: 8,
      reliability: 10,
      gasEfficiency: 9,
      luxury: 6,
      performance: 7,
      safety: 9
    },
    inStock: true
  },
  {
    id: "17",
    name: "2024 Volkswagen Golf GTI",
    brand: "Volkswagen",
    model: "Golf GTI Autobahn",
    year: 2024,
    price: 38200,
    mileage: 6800,
    fuelType: "Gasoline",
    transmission: "Manual",
    bodyType: "Hatchback",
    color: "Tornado Red",
    engine: "2.0L Turbo 4-Cyl",
    horsepower: 241,
    seats: 5,
    features: ["Digital Cockpit Pro", "Harman Kardon Audio", "DCC Adaptive Chassis", "Heated Seats", "Sunroof", "IQ.DRIVE"],
    images: ["/cars/vw-gti.jpg"],
    description: "The original hot hatch. Perfect balance of practicality and performance that's truly fun to drive.",
    ratings: {
      comfort: 7,
      reliability: 8,
      gasEfficiency: 7,
      luxury: 7,
      performance: 8,
      safety: 8
    },
    inStock: true
  },
  {
    id: "18",
    name: "2024 Hyundai Ioniq 6",
    brand: "Hyundai",
    model: "Ioniq 6 Limited",
    year: 2024,
    price: 54500,
    mileage: 3200,
    fuelType: "Electric",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Gravity Gold Matte",
    engine: "Dual Motor Electric",
    horsepower: 320,
    seats: 5,
    features: ["Vehicle-to-Load", "Relaxation Seats", "Bose Audio", "Digital Side Mirrors", "Ambient Lighting", "Highway Driving Assist 2"],
    images: ["/cars/hyundai-ioniq6.jpg"],
    description: "Aerodynamic electric sedan with stunning design and incredible 360-mile range.",
    ratings: {
      comfort: 8,
      reliability: 8,
      gasEfficiency: 10,
      luxury: 8,
      performance: 8,
      safety: 9
    },
    inStock: true
  },
  {
    id: "19",
    name: "2024 Genesis G90",
    brand: "Genesis",
    model: "G90 3.5T e-SC",
    year: 2024,
    price: 98850,
    mileage: 1500,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "Sedan",
    color: "Vik Black",
    engine: "3.5L V6 Twin-Turbo Hybrid",
    horsepower: 409,
    seats: 5,
    features: ["Ergo Motion Seats", "Bang & Olufsen 3D Audio", "Road Preview Suspension", "Rear Seat Entertainment", "Remote Parking", "Fingerprint Start"],
    images: ["/cars/genesis-g90.jpg"],
    description: "Korean luxury redefined. S-Class comfort and features at a fraction of the price.",
    ratings: {
      comfort: 10,
      reliability: 9,
      gasEfficiency: 6,
      luxury: 10,
      performance: 8,
      safety: 10
    },
    inStock: true
  },
  {
    id: "20",
    name: "2024 Subaru Outback",
    brand: "Subaru",
    model: "Outback Touring XT",
    year: 2024,
    price: 44995,
    mileage: 11200,
    fuelType: "Gasoline",
    transmission: "Automatic",
    bodyType: "SUV",
    color: "Autumn Green",
    engine: "2.4L Turbo Flat-4",
    horsepower: 260,
    seats: 5,
    features: ["EyeSight Driver Assist", "Harman Kardon Audio", "Nappa Leather", "DriverFocus", "Starlink", "X-Mode"],
    images: ["/cars/subaru-outback.jpg"],
    description: "Go anywhere capability with wagon practicality. The ultimate adventure companion.",
    ratings: {
      comfort: 7,
      reliability: 9,
      gasEfficiency: 6,
      luxury: 7,
      performance: 7,
      safety: 10
    },
    inStock: true
  }
];

// Helper function to get car by ID
export const getCarById = (id: string): Car | undefined => {
  return cars.find(car => car.id === id);
};

// Helper function to filter cars by criteria
export const filterCars = (filters: {
  minPrice?: number;
  maxPrice?: number;
  brands?: string[];
  bodyTypes?: string[];
  fuelTypes?: string[];
  minComfort?: number;
  minReliability?: number;
  minGasEfficiency?: number;
}): Car[] => {
  return cars.filter(car => {
    if (filters.minPrice && car.price < filters.minPrice) return false;
    if (filters.maxPrice && car.price > filters.maxPrice) return false;
    if (filters.brands?.length && !filters.brands.includes(car.brand)) return false;
    if (filters.bodyTypes?.length && !filters.bodyTypes.includes(car.bodyType)) return false;
    if (filters.fuelTypes?.length && !filters.fuelTypes.includes(car.fuelType)) return false;
    if (filters.minComfort && car.ratings.comfort < filters.minComfort) return false;
    if (filters.minReliability && car.ratings.reliability < filters.minReliability) return false;
    if (filters.minGasEfficiency && car.ratings.gasEfficiency < filters.minGasEfficiency) return false;
    return true;
  });
};

// Get unique values for filters
export const getUniqueBrands = (): string[] => [...new Set(cars.map(car => car.brand))];
export const getUniqueBodyTypes = (): string[] => [...new Set(cars.map(car => car.bodyType))];
export const getUniqueFuelTypes = (): string[] => [...new Set(cars.map(car => car.fuelType))];
