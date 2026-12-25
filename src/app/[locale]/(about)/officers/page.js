import { PageShell } from '@/components/layout/Layout';
import Officers from '@/components/officers/Officers';
import { getOfficers } from '@/repositories/officers';

export default async function Page() {
  return <PageShell title="কর্মকর্তাবৃন্দ" intro="নাম, পদবি, শাখা বা নম্বর দিয়ে খুঁজুন"><Officers officers={await getOfficers()} /></PageShell>;
}
