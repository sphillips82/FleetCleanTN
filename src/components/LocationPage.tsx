import LocationPageTemplate from './LocationPageTemplate';
import type { LocationData } from '../data/locations';

interface Props {
  location: LocationData;
}

export default function LocationPage({ location }: Props) {
  return <LocationPageTemplate location={location} />;
}
