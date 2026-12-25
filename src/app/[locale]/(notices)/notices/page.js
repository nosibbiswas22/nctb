import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('notices', params);

export default function Page({ params }) {
  return <ContentPage slug="notices" params={params} />;
}
