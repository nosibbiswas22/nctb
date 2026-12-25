import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('notice-leave', params);

export default function Page({ params }) {
  return <ContentPage slug="notice-leave" params={params} />;
}
