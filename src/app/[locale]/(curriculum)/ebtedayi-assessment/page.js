import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('ebtedayi-assessment', params);

export default function Page({ params }) {
  return <ContentPage slug="ebtedayi-assessment" params={params} />;
}
