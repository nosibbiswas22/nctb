import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('office-orders', params);

export default function Page({ params }) {
  return <ContentPage slug="office-orders" params={params} />;
}
