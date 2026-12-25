import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('teacher-guide', params);

export default function Page({ params }) {
  return <ContentPage slug="teacher-guide" params={params} />;
}
