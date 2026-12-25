import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('question-bank', params);

export default function Page({ params }) {
  return <ContentPage slug="question-bank" params={params} />;
}
