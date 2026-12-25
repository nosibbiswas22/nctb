import { useTranslations } from 'next-intl';
import { PageShell } from '@/components/layout/Layout';

export default function NotFound() {
  const t = useTranslations('ui');
  return <PageShell title={t('notFound')} crumb={false} />;
}
