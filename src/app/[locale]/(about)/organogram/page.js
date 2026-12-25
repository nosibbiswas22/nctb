import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('organogram', params);

export default function Page({ params }) {
  return <ContentPage slug="organogram" params={params} />;
}
