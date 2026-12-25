import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('contact', params);

export default function Page({ params }) {
  return <ContentPage slug="contact" params={params} />;
}
