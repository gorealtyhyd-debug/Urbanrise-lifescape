import BookButton from '@/components/BookButton';
import Clubhouse from '@/components/Clubhouse';
import Compare from '@/components/Compare';
import EnquiryForm from '@/components/EnquiryForm';
import FaqSection from '@/components/FaqSection';
import Gallery from '@/components/Gallery';
import Header from '@/components/Header';
import MasterPlan from '@/components/MasterPlan';
import SmoothScroll from '@/components/SmoothScroll';
import Sports from '@/components/Sports';
import Viewer from '@/components/Viewer';
import {Enquire, Footer, Hero, Numbers, Overview, VillaFacts, Wellness} from '@/components/sections';
import {Amenities, FloorPlans, Location} from '@/components/tabbed';
import {Eyebrow, H2} from '@/components/ui';
import {ALL_FAQS} from '@/lib/faqs';
import {SITE} from '@/lib/site';

// Structured data (@graph) for Google Search, Local/Geo SEO, and Generative AI Search (GEO)
const facts = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      alternateName: [
        'Urbanrise Rajendranagar Villas',
        'UrbanriseRajendranagarVillas',
        'urbanriserajendranagarvillas.in',
        'The Lifescape',
        'TheLifescape',
        'Lifescape Villas',
        'The Lifescape Villas',
        'thelifescapevillas.in',
        'Urbanrise Lifescape',
        'Urbanrise Villas Rajendranagar',
      ],
      sameAs: SITE.domains.map(d => `${d}/`),
      description: SITE.description,
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE.url}/#webpage`,
      url: `${SITE.url}/`,
      name: SITE.title,
      description: SITE.description,
      inLanguage: 'en-IN',
      isPartOf: {'@id': `${SITE.url}/#website`},
      about: {'@id': `${SITE.url}/#community`},
      primaryImageOfPage: `${SITE.url}/share.jpg`,
      keywords: SITE.keywords.join(', '),
    },
    {
      '@type': ['GatedResidenceCommunity', 'Place'],
      '@id': `${SITE.url}/#community`,
      name: 'Urbanrise The Lifescape',
      alternateName: [
        'Urbanrise Rajendranagar Villas',
        'Urbanrise Villas in Rajendranagar',
        'Urbanrise Villas Rajendranagar',
        'Urbanrise Sathamrai Villas',
        'urbanriserajendranagarvillas.in',
        'The Lifescape',
        'TheLifescape',
        'Lifescape Villas',
        'The Lifescape Villas',
        'thelifescapevillas.in',
        'Urbanrise Lifescape',
        'The Lifescape Rajendranagar',
      ],
      sameAs: SITE.domains.map(d => `${d}/`),
      brand: {'@type': 'Organization', name: 'Urbanrise'},
      identifier: {'@type': 'PropertyValue', name: 'TG RERA Registration Number', value: SITE.rera},
      url: `${SITE.url}/`,
      description: SITE.description,
      image: `${SITE.url}/share.jpg`,
      numberOfAccommodationUnits: 228,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.geo.street,
        addressLocality: SITE.geo.locality,
        addressRegion: SITE.geo.state,
        postalCode: SITE.geo.postalCode,
        addressCountry: SITE.geo.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE.geo.lat,
        longitude: SITE.geo.lng,
      },
      hasMap: 'https://maps.google.com/?q=17.27559,78.41868',
      areaServed: [
        'Rajendranagar',
        'Pashambanda',
        'Sathamrai',
        'Budvel',
        'Shamshabad',
        'Attapur',
        'Kismathpur',
        'Kismatpur',
        'Bandlaguda Jagir',
        'Aramghar',
        'Shivarampally',
        'Mehdipatnam',
        'Gandipet',
        'Kokapet',
        'Narsingi',
        'Gachibowli',
        'Financial District',
        'South Hyderabad',
        'Hyderabad',
        'Telangana',
      ],
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'INR',
        lowPrice: '80000000',
        availability: 'https://schema.org/PreOrder',
        url: `${SITE.url}/`,
      },
      amenityFeature: [
        'Two clubhouses including Senior Citizen Clubhouse',
        'Cold plunge and whole-body cryotherapy',
        'Swimming pool and pool deck',
        'Four pickleball courts',
        'Full tennis court',
        'Cricket practice nets',
        'Badminton courts',
        'Yoga deck and yoga lawn',
        'Outdoor gym and trim trail',
        'Zen garden and pond',
        'Aroma garden and sensory walk',
        'Organic greenhouse',
        "Children's play area and indoor games",
      ].map(name => ({'@type': 'LocationFeatureSpecification', name, value: true})),
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faq`,
      mainEntity: ALL_FAQS.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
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
        <FaqSection />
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
