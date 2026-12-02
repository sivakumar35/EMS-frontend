import React from 'react';
import {
  Wrench,
  Zap,
  Snowflake,
  Sparkles,
  Hammer,
  Paintbrush,
  Bug,
  Droplets,
  Tv,
  Thermometer,
  Disc,
  Building2,
  Flower2,
  Leaf,
  HardHat,
  Truck,
} from 'lucide-react';

const ICON_MAP = {
  wrench: Wrench,
  zap: Zap,
  snowflake: Snowflake,
  sparkles: Sparkles,
  hammer: Hammer,
  paintbrush: Paintbrush,
  bug: Bug,
  droplets: Droplets,
  tv: Tv,
  thermometer: Thermometer,
  disc: Disc,
  building: Building2,
  flower: Flower2,
  leaf: Leaf,
  hardhat: HardHat,
  truck: Truck,
};

export default function CategoryIcon({ iconKey, className = 'w-6 h-6' }) {
  const IconComponent = ICON_MAP[iconKey] || Wrench;
  return <IconComponent className={className} />;
}
