import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('jobs', params);

export default function Page({ params }) {
  return <ContentPage slug="jobs" params={params} />;
}
