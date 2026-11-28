import {
  BsDiagram3,
  BsFuelPump,
  BsWind,
  BsCupHot,
  BsBroadcast,
  BsDroplet,
  BsTv,
  BsSnow,
  BsFire,
  BsCheckCircle,
} from 'react-icons/bs';
import { FaCar } from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import { Camper } from '@/types/camper';
import css from './VehicleDetails.module.css';

interface VehicleDetailsProps {
  camper: Camper;
}

const AMENITY_ICONS: Record<string, IconType> = {
  ac: BsWind,
  bathroom: BsDroplet,
  kitchen: BsCupHot,
  tv: BsTv,
  radio: BsBroadcast,
  refrigerator: BsSnow,
  microwave: BsFire,
  gas: BsFuelPump,
  water: BsDroplet,
};

export default function VehicleDetails({ camper }: VehicleDetailsProps) {
  const amenitiesList = Array.isArray(camper.amenities)
    ? camper.amenities
    : camper.amenities
    ? [camper.amenities]
    : [];

  const specs = [
    { label: 'Form', value: camper.form },
    { label: 'Length', value: camper.length },
    { label: 'Width', value: camper.width },
    { label: 'Height', value: camper.height },
    { label: 'Tank', value: camper.tank },
    { label: 'Consumption', value: camper.consumption },
  ];

  return (
    <div className={css.card}>
      <h2 className={css.heading}>Vehicle details</h2>

      <ul className={css.badges}>
        <li className={css.badge}>
          <BsDiagram3 size={20} aria-hidden="true" />
          <span>{camper.transmission}</span>
        </li>
        <li className={css.badge}>
          <BsFuelPump size={20} aria-hidden="true" />
          <span>{camper.engine}</span>
        </li>
        <li className={css.badge}>
          <FaCar size={20} aria-hidden="true" />
          <span>{camper.form}</span>
        </li>
        {amenitiesList.map((amenity) => {
          const Icon = AMENITY_ICONS[amenity.toLowerCase()] || BsCheckCircle;
          return (
            <li key={amenity} className={css.badge}>
              <Icon size={20} aria-hidden="true" />
              <span>{amenity === 'ac' ? 'AC' : amenity}</span>
            </li>
          );
        })}
      </ul>

      <dl className={css.specsList}>
        {specs.map((spec) => (
          <div key={spec.label} className={css.specRow}>
            <dt className={css.specLabel}>{spec.label}</dt>
            <dd className={css.specValue}>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}