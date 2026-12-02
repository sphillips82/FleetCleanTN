import ServicePageTemplate from './ServicePageTemplate';
import type { ServiceData } from '../data/services';

interface Props {
  service: ServiceData;
}

export default function ServicePage({ service }: Props) {
  return <ServicePageTemplate service={service} />;
}
