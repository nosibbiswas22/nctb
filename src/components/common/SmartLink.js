'use client';
import useContentText from '@/i18n/useContentText';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Bell, BookOpen, Briefcase, ClipboardList, FileText, Gavel, GraduationCap, Mail, Printer, School, Scale, ShieldCheck, UserCog, Users } from 'lucide-react';
import { usePrefs } from '@/components/common/Providers';

const icons = [[/মুদ্রণকারী|প্রেস|প্রিন্ট/, Printer], [/ইনস্টিটিউট/, School], [/শিক্ষা অফিসার/, GraduationCap], [/অফিসার/, UserCog], [/এডমিন/, ShieldCheck], [/নোটিশ/, Bell], [/টেন্ডার/, Gavel], [/চাকুরি/, Briefcase], [/মেইল/, Mail], [/কর্মকর্তা/, Users], [/আইন/, Scale], [/পাঠ্যসূচি|মূল্যায়ন|শিক্ষাক্রম/, ClipboardList], [/পুস্তক|শিক্ষাবর্ষ/, BookOpen]];

export function A({ href = '#', children, ...rest }) {
  return href.startsWith('/') && !href.startsWith('/docs')
    ? <Link href={href} {...rest}>{children}</Link>
    : <a href={href} {...rest}>{children}</a>;
}

export function LinkGrid({ links }) {
  const t = useTranslations('ui');
  const tc = useContentText();
  return (
    <div className="grid">
      {links.map(({ title, url }) => {
        const Icon = icons.find(([r]) => r.test(title))?.[1] || FileText;
        return <A key={title} className="link" href={url}><Icon />{tc(title)}</A>;
      })}
    </div>
  );
}
