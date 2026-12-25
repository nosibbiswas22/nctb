import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('about', params);

export default function Page({ params }) {
  return <ContentPage slug="about" params={params} />;
}
