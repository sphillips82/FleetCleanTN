import { useParams, Navigate } from 'react-router';
import ServicePageTemplate from './ServicePageTemplate';
import { getService } from '../data/services';

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug.replace(/\/$/, '')) : undefined;

  if (!service) {
    return <Navigate to="/" replace />;
  }

  return <ServicePageTemplate service={service} />;
}
