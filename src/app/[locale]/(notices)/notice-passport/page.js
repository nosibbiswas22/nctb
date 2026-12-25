import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('notice-passport', params);

export default function Page({ params }) {
  return <ContentPage slug="notice-passport" params={params} />;
}
