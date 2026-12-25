'use client';
import { usePathname } from 'next/navigation';
import { usePrefs } from './Providers';
import { A } from './SmartLink';

const groups = [
  { href: '/books', label: 'পাঠ্যপুস্তক', match: /^(books-\d|books-(class|hsc|pre|secondary)|reader)/ },
  { href: '/curriculum', label: 'শিক্ষাক্রম', match: /^(curriculum-|syllabus|.*assessment|teacher-guide)/ },
  { href: '/notices', label: 'নোটিশ', match: /^(notice-|tenders|jobs|office-orders)/ },
  { href: '/about', label: 'এনসিটিবি', match: /^(history|vision|functions|citizen|officers|organogram|laws|annual)/ },
  { href: '/contact', label: 'যোগাযোগ', match: /^(helpdesk|emergency|eservices)/ },
];

export default function Breadcrumbs({ title }) {
  const { t } = usePrefs();
  const slug = usePathname().slice(1);
  const parent = groups.find((g) => g.match.test(slug));

  return (
    <nav className="crumbs" aria-label="breadcrumb">
      <div className="wrap">
        <ol>
          <li><A href="/">{t('হোম')}</A></li>
          {parent && <li><A href={parent.href}>{t(parent.label)}</A></li>}
          <li aria-current="page">{t(title)}</li>
        </ol>
      </div>
    </nav>
  );
}