import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('notice-hsc', params);

export default function Page({ params }) {
  return <ContentPage slug="notice-hsc" params={params} />;
}
