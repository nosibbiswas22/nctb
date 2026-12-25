import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('curriculum-primary', params);

export default function Page({ params }) {
  return <ContentPage slug="curriculum-primary" params={params} />;
}
