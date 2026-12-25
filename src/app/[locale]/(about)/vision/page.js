import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('vision', params);

export default function Page({ params }) {
  return <ContentPage slug="vision" params={params} />;
}
