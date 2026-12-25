import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('curriculum-secondary', params);

export default function Page({ params }) {
  return <ContentPage slug="curriculum-secondary" params={params} />;
}
