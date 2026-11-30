import { Hero } from '@/components/Hero';
import { Overview } from '@/components/Overview';
import { Journey } from '@/components/Journey';
import { SaudiMap } from '@/components/SaudiMap';
import { Portfolio } from '@/components/Portfolio';
import { Achievements } from '@/components/Achievements';
import { Impact } from '@/components/Impact';
import { Partnerships, Outlook } from '@/components/PartnershipsOutlook';
import { DataTeaser } from '@/components/DataTable';

export default function Home() {
  return (
    <>
      <Hero />
      <Overview />
      <Journey />
      <SaudiMap />
      <Portfolio />
      <Achievements />
      <Impact />
      <Partnerships />
      <Outlook />
      <DataTeaser />
    </>
  );
}
