import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('laws', params);

export default function Page({ params }) {
  return <ContentPage slug="laws" params={params} />;
}
