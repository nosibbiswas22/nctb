'use client';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import routes from '@/config/routes.json';
import useContentText from '@/i18n/useContentText';

// Builds the trail by following each route's parent in src/config/routes.json
export default function Breadcrumbs({ title }) {
  const tn = useTranslations('nav');
  const tc = useContentText();
  const path = usePathname();
  const parents = [];
  for (let href = routes[path]?.parent; href && href !== '/'; href = routes[href]?.parent) parents.unshift(href);

  return (
    <nav className="crumbs" aria-label="breadcrumb">
      <div className="wrap">
        <ol>
          <li><Link href="/">{tn('home')}</Link></li>
          {parents.map((href) => <li key={href}><Link href={href}>{tc(routes[href].title)}</Link></li>)}
          <li aria-current="page">{tc(title)}</li>
        </ol>
      </div>
    </nav>
  );
}
