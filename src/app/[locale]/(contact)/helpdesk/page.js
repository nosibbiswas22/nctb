import ContentPage, { contentMetadata } from '@/components/content/ContentPage';

export const generateMetadata = ({ params }) => contentMetadata('helpdesk', params);

export default function Page({ params }) {
  return <ContentPage slug="helpdesk" params={params} />;
}
