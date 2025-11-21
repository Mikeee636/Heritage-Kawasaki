export interface Motor {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  engine: string;
  power: string;
  torque: string;
  transmission: string;
  fuelCapacity: string;
  weight: string;
  topSpeed: string;
  description: string;
  features: string[];
}

export const motors: Motor[] = [
  {
    id: "z1000",
    name: "Z1000",
    brand: "Kawasaki",
    image: "/images/Z1000.jpg",
    price: 245000000,
    engine: "1.043cc, 4-stroke, Inline-4, DOHC, 16-valve",
    power: "142 PS @ 10,000 rpm",
    torque: "111 Nm @ 7,300 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "17 liter",
    weight: "221 kg",
    topSpeed: "240+ km/h",
    description: "Kawasaki Z1000 adalah naked bike yang powerful dengan desain agresif dan performa tinggi. Motor ini menggabungkan teknologi canggih dengan kenyamanan berkendara yang luar biasa.",
    features: [
      "Digital Instrumentation",
      "ABS (Anti-lock Braking System)",
      "LED Lighting",
      "Traction Control",
      "Sport Rider Position"
    ]
  },
  {
    id: "zx10r",
    name: "ZX-10R",
    brand: "Kawasaki",
    image: "/images/ZX10R.jpg",
    price: 385000000,
    engine: "998cc, 4-stroke, Inline-4, DOHC, 16-valve",
    power: "203 PS @ 13,500 rpm",
    torque: "114.9 Nm @ 11,200 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "17 liter",
    weight: "207 kg",
    topSpeed: "299 km/h",
    description: "Kawasaki ZX-10R adalah supersport bike yang didesain untuk track dengan teknologi racing yang diambil langsung dari motoGP. Motor terdepan untuk pengendara yang mencari performa maksimal.",
    features: [
      "Kawasaki Traction Control (KTRC)",
      "Launch Control Mode",
      "Quick Shifter",
      "Cornering Management Function",
      "Race ABS"
    ]
  },
  {
    id: "zx4rr",
    name: "ZX-4RR",
    brand: "Kawasaki",
    image: "/images/ZX4RR.jpg",
    price: 195000000,
    engine: "399cc, 4-stroke, Inline-4, DOHC, 16-valve",
    power: "77 PS @ 14,500 rpm",
    torque: "38 Nm @ 13,000 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "15 liter",
    weight: "188 kg",
    topSpeed: "200+ km/h",
    description: "Kawasaki ZX-4RR adalah supersport compact yang menghadirkan sensasi riding motor 400cc dengan karakteristik high-revving engine. Sempurna untuk pengendara yang suka dengan high RPM performance.",
    features: [
      "Ram Air System",
      "Kawasaki Traction Control",
      "Quick Shifter (Up/Down)",
      "ABS",
      "LED Headlight"
    ]
  },
  {
    id: "zx636",
    name: "ZX-6R",
    brand: "Kawasaki",
    image: "/images/ZX636.jpg",
    price: 285000000,
    engine: "636cc, 4-stroke, Inline-4, DOHC, 16-valve",
    power: "128 PS @ 13,500 rpm",
    torque: "70.8 Nm @ 11,500 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "17 liter",
    weight: "196 kg",
    topSpeed: "250+ km/h",
    description: "Kawasaki ZX-6R adalah middleweight supersport yang powerful dengan balans sempurna antara performa dan kenyamanan. Motor ini menawarkan pengalaman riding yang seru baik di track maupun jalanan.",
    features: [
      "Kawasaki Traction Control",
      "Quick Shifter",
      "Power Mode Selection",
      "ABS",
      "LED Position Lights"
    ]
  },
  {
    id: "ninja650",
    name: "Ninja 650",
    brand: "Kawasaki",
    image: "/images/ninja650.png",
    price: 155000000,
    engine: "649cc, 4-stroke, Parallel Twin, DOHC, 8-valve",
    power: "68 PS @ 8,000 rpm",
    torque: "64 Nm @ 6,700 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "15 liter",
    weight: "193 kg",
    topSpeed: "200+ km/h",
    description: "Kawasaki Ninja 650 adalah sport bike yang ideal untuk pengendara yang mencari keseimbangan antara performa dan kenyamanan harian. Desain yang modern dan performa yang cukup untuk track maupun touring.",
    features: [
      "LED Headlight",
      "Digital Instrumentation",
      "ABS",
      "Slip & Assist Clutch",
      "Ergonomic Design"
    ]
  },
  {
    id: "z650",
    name: "Z650",
    brand: "Kawasaki",
    image: "/images/Z650.png",
    price: 145000000,
    engine: "649cc, 4-stroke, Parallel Twin, DOHC, 8-valve",
    power: "68 PS @ 8,000 rpm",
    torque: "64 Nm @ 6,700 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "15 liter",
    weight: "188 kg",
    topSpeed: "200+ km/h",
    description: "Kawasaki Z650 adalah naked bike yang menggabungkan performa dan kenyamanan dalam paket yang compact. Sempurna untuk berkendara di kota maupun touring ringan.",
    features: [
      "LED Lighting",
      "Digital Instrumentation",
      "ABS",
      "Slip & Assist Clutch",
      "Upright Riding Position"
    ]
  },
  {
    id: "versys650",
    name: "Versys 650",
    brand: "Kawasaki",
    image: "/images/Versys 650.png",
    price: 165000000,
    engine: "649cc, 4-stroke, Parallel Twin, DOHC, 8-valve",
    power: "69 PS @ 8,500 rpm",
    torque: "61 Nm @ 7,000 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "21 liter",
    weight: "216 kg",
    topSpeed: "190+ km/h",
    description: "Kawasaki Versys 650 adalah adventure touring bike yang versatile untuk berbagai medan. Dilengkapi dengan suspensi yang dapat diatur dan posisi duduk yang nyaman untuk perjalanan jauh.",
    features: [
      "Adventure Styling",
      "Adjustable Suspension",
      "ABS",
      "Windscreen Protection",
      "Long Range Fuel Tank"
    ]
  },
  {
    id: "ninja400",
    name: "Ninja 400",
    brand: "Kawasaki",
    image: "/images/ninja400.png",
    price: 89500000,
    engine: "399cc, 4-stroke, Parallel Twin, DOHC, 8-valve",
    power: "45 PS @ 10,000 rpm",
    torque: "38 Nm @ 8,000 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "14 liter",
    weight: "168 kg",
    topSpeed: "180+ km/h",
    description: "Kawasaki Ninja 400 adalah entry-level sport bike yang sempurna untuk pemula dan pengendara yang mencari motor sport yang mudah dikendarai namun tetap menyenangkan.",
    features: [
      "Sporty Design",
      "ABS",
      "Lightweight",
      "User Friendly",
      "Digital Instrumentation"
    ]
  },
  {
    id: "klx250",
    name: "KLX 250",
    brand: "Kawasaki",
    image: "/images/klx250.png",
    price: 65000000,
    engine: "249cc, 4-stroke, Single Cylinder, DOHC, 4-valve",
    power: "26 PS @ 9,500 rpm",
    torque: "24 Nm @ 7,500 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "7.5 liter",
    weight: "139 kg",
    topSpeed: "130+ km/h",
    description: "Kawasaki KLX 250 adalah dual-sport bike yang ideal untuk off-road dan on-road. Sempurna untuk pengendara yang suka menjelajahi medan yang menantang.",
    features: [
      "Off-Road Capability",
      "Lightweight Design",
      "Long Travel Suspension",
      "Knobby Tires",
      "High Ground Clearance"
    ]
  },
  {
    id: "w800",
    name: "W800",
    brand: "Kawasaki",
    image: "/images/W800.png",
    price: 245000000,
    engine: "773cc, 4-stroke, Vertical Twin, SOHC, 4-valve",
    power: "48 PS @ 6,500 rpm",
    torque: "62.9 Nm @ 4,800 rpm",
    transmission: "5-speed, return shift",
    fuelCapacity: "15 liter",
    weight: "221 kg",
    topSpeed: "165+ km/h",
    description: "Kawasaki W800 adalah retro classic bike yang menghadirkan nuansa klasik dengan teknologi modern. Sempurna untuk pengendara yang menyukai gaya vintage namun tetap modern.",
    features: [
      "Retro Design",
      "Classic Styling",
      "Vertical Twin Engine",
      "Drum Style Wheels",
      "Classic Instrumentation"
    ]
  },
  {
    id: "h2",
    name: "H2",
    brand: "Kawasaki",
    image: "/images/H2.png",
    price: 750000000,
    engine: "998cc, 4-stroke, Inline-4, DOHC, 16-valve, Supercharged",
    power: "231 PS @ 11,500 rpm",
    torque: "141 Nm @ 10,500 rpm",
    transmission: "6-speed, return shift",
    fuelCapacity: "17 liter",
    weight: "238 kg",
    topSpeed: "300+ km/h",
    description: "Kawasaki H2 adalah hyperbike supercharged yang merupakan puncak teknologi Kawasaki. Motor dengan supercharger pertama di dunia yang menghasilkan power luar biasa.",
    features: [
      "Supercharger Technology",
      "Kawasaki Traction Control",
      "Launch Control",
      "Quick Shifter",
      "Premium Components"
    ]
  }
];

export function getMotorById(id: string): Motor | undefined {
  return motors.find(motor => motor.id === id);
}

