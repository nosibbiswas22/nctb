import { PageShell } from '@/components/Layout';
import Officers from '@/components/Officers';

export const metadata = { title: 'কর্মকর্তাবৃন্দ' };
export default function Page() {
  return <PageShell title="কর্মকর্তাবৃন্দ" intro="নাম, পদবি, শাখা বা নম্বর দিয়ে খুঁজুন"><Officers /></PageShell>;
}
