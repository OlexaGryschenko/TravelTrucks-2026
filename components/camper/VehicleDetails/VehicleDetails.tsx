import { Camper } from '@/types/camper';
import css from './VehicleDetails.module.css';

interface VehicleDetailsProps {
  camper: Camper;
}

const formatFormLabel = (value: string) =>
  value
    ? value.charAt(0).toUpperCase() + value.slice(1).replace(/_/g, ' ')
    : '';

const formatUnit = (value: string) =>
  value ? value.replace(/(\d)([a-zA-Z])/g, '$1 $2') : '';


export default function VehicleDetails({ camper }: VehicleDetailsProps) {
  const amenitiesList = Array.isArray(camper.amenities)
    ? camper.amenities
    : camper.amenities
    ? [camper.amenities]
    : [];

  const specs = [
    { label: 'Form', value: formatFormLabel(camper.form) },
    { label: 'Length', value: formatUnit(camper.length) },
    { label: 'Width', value: formatUnit(camper.width) },
    { label: 'Height', value: formatUnit(camper.height) },
    { label: 'Tank', value: formatUnit(camper.tank) },
    { label: 'Consumption', value: formatUnit(camper.consumption) },
  ];

  return (
    <div className={css.card}>
      <h2 className={css.heading}>Vehicle details</h2>

      <ul className={css.badges}>
        <li className={css.badge}>{formatFormLabel(camper.transmission)}</li>
        <li className={css.badge}>{formatFormLabel(camper.engine)}</li>
        <li className={css.badge}>{formatFormLabel(camper.form)}</li>
        {amenitiesList.slice(0, 3).map((amenity) => (
          <li key={amenity} className={css.badge}>
            {amenity.toLowerCase() === 'ac' ? 'AC' : formatFormLabel(amenity)}
          </li>
        ))}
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