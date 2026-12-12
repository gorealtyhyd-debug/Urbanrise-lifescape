import BookButton from '@/components/BookButton';
import Clubhouse from '@/components/Clubhouse';
import Compare from '@/components/Compare';
import EnquiryForm from '@/components/EnquiryForm';
import Gallery from '@/components/Gallery';
import Header from '@/components/Header';
import MasterPlan from '@/components/MasterPlan';
import SmoothScroll from '@/components/SmoothScroll';
import Sports from '@/components/Sports';
import Viewer from '@/components/Viewer';
import {Enquire, Footer, Hero, Numbers, Overview, VillaFacts, Wellness} from '@/components/sections';
import {Amenities, FloorPlans, Location} from '@/components/tabbed';
import {Eyebrow, H2} from '@/components/ui';
import {SITE} from '@/lib/site';

// Facts about the project in the format search engines read
const facts = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  url: SITE.url,
  name: SITE.title,
  description: SITE.description,
  inLanguage: 'en-IN',
  primaryImageOfPage: `${SITE.url}/share.jpg`,
  about: {
    '@type': 'GatedResidenceCommunity',
    name: 'Urbanrise The Lifescape',
    description: SITE.description,
    image: `${SITE.url}/share.jpg`,
    address: {'@type': 'PostalAddress', addressLocality: 'Rajendranagar, Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN'},
    amenityFeature: ['Two clubhouses', 'Swimming pool', 'Pickleball courts', 'Tennis court', 'Yoga deck', 'Outdoor gym', "Children's play area"].map(name => ({'@type': 'LocationFeatureSpecification', name, value: true})),
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(facts)}} />
      <Header />
      <main>
        <Hero />
        <Overview />
        <Numbers />
        <section id="villas" className="bg-night py-section text-cream">
          <div className="mb-7 px-page text-center sm:mb-10">
            <Eyebrow light center>The villas</Eyebrow>
            <H2 light className="mt-5">From first light <em className="block">to evening glow.</em></H2>
          </div>
          <Compare />
          <VillaFacts />
        </section>
        <MasterPlan />
        <FloorPlans />
        <Wellness />
        <Clubhouse />
        <Amenities />
        <Sports />
        <Gallery />
        <Location />
        <Enquire />
      </main>
      <Footer />
      <BookButton />
      <EnquiryForm />
      <Viewer />
      <SmoothScroll />
    </>
  );
}
