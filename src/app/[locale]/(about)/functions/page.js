import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('functions', params);

export default function Page({ params }) {
  return <ContentPage slug="functions" params={params} />;
}
