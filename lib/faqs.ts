/* Structured FAQ data for Urbanrise The Lifescape, organized into 7 buyer-focused categories.
   All questions & answers are rendered visibly in the FAQ section and mirrored 1:1 in FAQPage JSON-LD. */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  link?: {label: string; href: string};
}

export interface FaqCategory {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  cta: {label: string; enquire: string};
  secondaryLink?: {label: string; href: string};
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'faq-about-project',
    number: '01',
    shortTitle: 'About the project',
    title: 'About Urbanrise The Lifescape',
    subtitle: 'Scale, TG RERA registration, low-density planning and current launch status.',
    cta: {label: 'Download Brochure', enquire: 'Download The Lifescape brochure'},
    secondaryLink: {label: 'View 28-acre overview', href: '#overview'},
    items: [
      {
        id: 'what-is-lifescape',
        question: 'What is Urbanrise The Lifescape?',
        answer:
          'Urbanrise The Lifescape is a large-format gated luxury villa community by Urbanrise spread across 28 acres at Pashambanda, Shamshabad mandal (near Sathamrai and Rajendranagar) in South Hyderabad. It is planned for 228 G+2 4 & 5 BHK villas with two clubhouses and 46 wellness and lifestyle zones.',
        link: {label: 'Explore the 28-acre overview', href: '#overview'},
      },
      {
        id: 'tg-rera-registration',
        question: 'Is Urbanrise The Lifescape RERA registered?',
        answer:
          'Yes. Urbanrise The Lifescape is registered with Telangana RERA (TG RERA) under registration number P02400011453 (Survey Nos. 2 and 29, Pashambanda village, Shamshabad mandal, Ranga Reddy district, Telangana 500052). Buyers can independently verify the registration on the official TG RERA portal at rerait.telangana.gov.in.',
      },
      {
        id: 'how-big-how-many-villas',
        question: 'How big is the project and how many villas are planned?',
        answer:
          'The community spans 28 acres and is planned for 228 villas — roughly eight villas per acre — creating a low-density gated neighbourhood with wide internal avenues, landscaped parks, walking trails and open green buffers.',
        link: {label: 'Inspect the interactive master plan', href: '#plans'},
      },
      {
        id: 'villa-or-apartment',
        question: 'Is Urbanrise The Lifescape a villa or an apartment project?',
        answer:
          'It is exclusively a villa project. Every residence is planned as a standalone G+2 (ground plus two upper floors) 4 or 5 BHK villa with planted balconies and a private garden space.',
        link: {label: 'See the villa showcase', href: '#villas'},
      },
      {
        id: 'is-gated-community',
        question: 'Is Urbanrise The Lifescape a gated community?',
        answer:
          'Yes. It is planned as a secure gated villa community featuring a controlled entrance boulevard, perimeter security and 24/7 CCTV surveillance. Specific visitor-verification protocols are confirmed by the developer at launch.',
      },
      {
        id: 'project-stage-launch-date',
        question: 'What is the current stage and official launch date of the project?',
        answer:
          'Urbanrise The Lifescape is currently in its early launch / Expression of Interest (EOI) stage, with 302 and 400 sq. yd model villas open for guided visits. Detailed unit-wise releases, final price lists and formal launch schedules are confirmed directly by Urbanrise; register your interest to receive official updates as soon as they are released.',
      },
      {
        id: 'possession-timeline',
        question: 'What is the expected possession or completion date?',
        answer:
          'The project completion date filed with TG RERA is September 2031. Exact handover schedules for individual villa units are confirmed in the official allotment letter and registered Agreement of Sale provided by Urbanrise at booking—always verify the date in writing on your unit agreement.',
      },
    ],
  },
  {
    id: 'faq-villas-plans',
    number: '02',
    shortTitle: 'Villas & floor plans',
    title: 'Villas, Configurations & Floor Plans',
    subtitle: '4 & 5 BHK triplex layouts, indicative plot and built-up ranges, and plan verification.',
    cta: {label: 'Request Floor Plans', enquire: 'Request villa floor plans'},
    secondaryLink: {label: 'Explore Villa Floor Plans', href: '#floor-plans'},
    items: [
      {
        id: 'villa-configurations',
        question: 'What villa configurations are offered at Urbanrise The Lifescape?',
        answer:
          'Urbanrise The Lifescape offers luxury 4 BHK and 5 BHK triplex villas, each planned across ground plus two upper floors (G+2). Final configuration details and unit-specific layouts are confirmed in the sanctioned plans shared by the developer.',
        link: {label: 'Explore villa floor plans', href: '#floor-plans'},
      },
      {
        id: 'plot-and-builtup-sizes',
        question: 'What are the indicative plot sizes and built-up areas?',
        answer:
          'Indicative plot sizes range from 267 to 650 sq. yds (including 267, 302, 400 and 650 sq. yd villa plots), with tentative built-up areas spanning roughly 4,600 to 9,100 sq. ft. (early pre-launch references cited ~4,650 to 7,276 sq. ft. for core typologies). Exact dimensions for each plot and villa type are confirmed on the official developer plans at launch.',
      },
      {
        id: 'how-many-floors',
        question: 'How many floors does each villa have?',
        answer:
          'Each villa is designed as a G+2 residence—three full living levels (ground, first and second floor) with planted balconies and evening terraces. Final structural specifications remain subject to the sanctioned building plans.',
      },
      {
        id: 'private-garden',
        question: 'Do the villas come with a private garden?',
        answer:
          'Yes. Each villa is planned with its own private garden area in addition to the community’s landscaped green zones. Exact garden dimensions vary by plot size and orientation and are shown on the individual villa plot plan.',
      },
      {
        id: 'carpet-vs-super-area',
        question: 'Are the mentioned villa sizes carpet area or super built-up area?',
        answer:
          'The indicative built-up / super built-up figures (4,600 to 9,100 sq. ft.) represent overall built-up area, not carpet area. RERA carpet area—the usable floor area inside the walls—is always smaller; buyers should review both carpet area and plot area on the sanctioned plan for the specific villa they select.',
      },
      {
        id: 'split-4bhk-5bhk',
        question: 'How many 4 BHK and 5 BHK villas are available?',
        answer:
          'The exact unit split between 4 BHK and 5 BHK villas across the 228 plots—along with facing options and corner-plot availability—is released by Urbanrise with the official launch inventory and site plan.',
      },
      {
        id: 'when-floor-plans-released',
        question: 'How can I receive the detailed villa floor plans?',
        answer:
          'You can preview the 302, 400 and 650 sq. yd G+2 floor levels in the Floor Plans section on this website and request the complete dimension-marked brochures and confirmed launch layouts through our enquiry form.',
        link: {label: 'Jump to Floor Plans', href: '#floor-plans'},
      },
    ],
  },
  {
    id: 'faq-pricing-loans',
    number: '03',
    shortTitle: 'Pricing & loans',
    title: 'Pricing, Payment Plans & Home Loans',
    subtitle: 'Indicative launch pricing, cost-sheet breakdown, taxes and home-loan norms.',
    cta: {label: 'Request Latest Price List', enquire: 'Request latest price list'},
    items: [
      {
        id: 'villa-price',
        question: 'What is the price of villas at Urbanrise The Lifescape?',
        answer:
          'Villas are indicatively launching from ₹8 Cr onwards, with an early Expression of Interest (EOI) benefit of up to ₹50 lakhs (indicative and subject to developer terms). The official unit-wise price list—varying by plot size, built-up area and location—is confirmed by Urbanrise at launch.',
      },
      {
        id: 'price-per-sqft',
        question: 'What is the price per sq. ft. at Urbanrise The Lifescape?',
        answer:
          'No single fixed base rate per sq. ft. has been officially published yet. The final per-sq.-ft. rate is released in the official launch price list—be sure to confirm whether the quoted rate applies to built-up/super area, plot area or both.',
      },
      {
        id: 'cost-sheet-includes',
        question: 'What does an Urbanrise The Lifescape cost sheet typically include?',
        answer:
          'A standard developer cost sheet itemises the basic villa price, preferred-location charges (PLC) where applicable, car-parking charges if levied separately, clubhouse or infrastructure/amenities charges, utility connections and deposits, advance corpus/maintenance, applicable GST, and estimated stamp duty and registration.',
      },
      {
        id: 'gst-applicable',
        question: 'Is GST applicable on Urbanrise The Lifescape villas?',
        answer:
          'Yes, for an under-construction villa outside the affordable-housing category, GST is generally levied at 5% without input tax credit, as per prevailing tax rules. A completed villa purchased after the Occupancy / Completion Certificate is issued attracts no GST. Confirm exact tax applicability on your official cost sheet.',
      },
      {
        id: 'stamp-duty-registration',
        question: 'Are stamp duty and registration charges included in the villa price?',
        answer:
          'No. Stamp duty, transfer duty and registration fees are payable directly to the Telangana State Government at the time of sale-deed registration, calculated at the statutory rates in force on the date of registration.',
      },
      {
        id: 'home-loan-eligibility',
        question: 'How much home loan can I avail for an Urbanrise The Lifescape villa?',
        answer:
          'Under RBI lending guidelines, for residential loans above ₹75 lakh, banks and housing finance companies can typically finance up to 75% of the agreement value (excluding stamp duty and registration). Final loan approval and quantum depend on the buyer’s income profile and the lending bank’s valuation.',
      },
      {
        id: 'payment-plan',
        question: 'What is the payment plan for booking a villa?',
        answer:
          'The official construction-linked or milestone payment schedule is released alongside the unit-wise price list at launch. Register your interest to receive the latest payment plan and cost sheet as soon as it is issued.',
      },
    ],
  },
  {
    id: 'faq-location',
    number: '04',
    shortTitle: 'Location',
    title: 'Location & Connectivity',
    subtitle: 'Pashambanda & Rajendranagar corridor, airport access, roads, schools and hospitals.',
    cta: {label: 'Schedule a Site Visit', enquire: 'Schedule a site visit'},
    secondaryLink: {label: 'View interactive map', href: '#location'},
    items: [
      {
        id: 'exact-location',
        question: 'Where is Urbanrise The Lifescape located?',
        answer:
          'Urbanrise The Lifescape is located at Pashambanda village, Shamshabad mandal (near Sathamrai Colony and Rajendranagar) in South-West Hyderabad, Telangana 500052, just east of NH 44. From Pashambanda, NH 44 is roughly 1 km away, Shamshabad about 4 km and Rajendranagar about 6.5 km by road.',
        link: {label: 'See location map & nearby landmarks', href: '#location'},
      },
      {
        id: 'distance-airport',
        question: 'How far is Rajiv Gandhi International Airport from the project?',
        answer:
          'Rajiv Gandhi International Airport (Shamshabad) is approximately 12 km away by road via Shamshabad / NH 44 or the Outer Ring Road, making travel quick and predictable for frequent flyers.',
      },
      {
        id: 'nh44-orr-pvnr',
        question: 'How is connectivity to NH 44, Outer Ring Road (ORR) and PVNR Expressway?',
        answer:
          'NH 44 (near Gagan Pahad) is about 1.1 km away by road, providing swift access to the Outer Ring Road (ORR) for West Hyderabad and the airport. Aramghar Junction, where the PV Narasimha Rao Expressway starts towards Mehdipatnam, is approximately 6.5 km away.',
      },
      {
        id: 'distance-financial-district',
        question: 'How far are Financial District, Kokapet, Gachibowli and HITEC City?',
        answer:
          'Via the Outer Ring Road corridor, Kokapet is approximately 19.5 km away, Financial District about 22.5 km, Gachibowli about 25.4 km and HITEC City roughly 27.5 km by road (actual drive times depend on traffic conditions).',
      },
      {
        id: 'schools-hospitals-nearby',
        question: 'Which schools, institutes and hospitals are near Urbanrise The Lifescape?',
        answer:
          'Nearby educational institutions include Gateway International High School, Hyderabad Millennium Schools, Sri Narayana School (Katedan, ~4.5 km), Spring Field High School (Rajendranagar, ~6 km), PJTSAU and NIRDPR. Healthcare options nearby include Indira Hospital (Shamshabad, ~4 km), LIMS Hospital (~5 km), Germanten Hospital (Attapur) and major hospitals in Mehdipatnam.',
      },
      {
        id: 'metro-connectivity',
        question: 'Is there a Hyderabad Metro station near Urbanrise The Lifescape?',
        answer:
          'There is no operational Metro station at Pashambanda today. Hyderabad Metro’s proposed Phase II airport corridor (from Nagole via Aramghar and along NH 44 towards Shamshabad) awaits final Government of India approvals, so exact station locations and timelines are not yet final.',
      },
      {
        id: 'railway-stations',
        question: 'Which railway stations are closest to the project?',
        answer:
          'Budvel MMTS / railway station is roughly 2.7 km away by road, and Umdanagar railway station at Shamshabad is approximately 4 km away.',
      },
    ],
  },
  {
    id: 'faq-amenities',
    number: '05',
    shortTitle: 'Amenities',
    title: 'Amenities & Lifestyle',
    subtitle: 'Two clubhouses, longevity wellness spaces, outdoor sports courts and gated security.',
    cta: {label: 'Download Brochure', enquire: 'Download amenities brochure'},
    secondaryLink: {label: 'Browse all amenities', href: '#amenities'},
    items: [
      {
        id: 'planned-amenities',
        question: 'What amenities and lifestyle zones are planned at Urbanrise The Lifescape?',
        answer:
          'The 28-acre master plan integrates 46 wellness and lifestyle zones—including two clubhouses, a swimming pool deck, cold plunge and cryotherapy, yoga deck and lawn, outdoor gym, trim trail, four pickleball courts, a full tennis court, cricket practice nets, badminton courts, Zen garden and pond, aroma garden, sensory walk, organic greenhouse, banquet and great lawns, children’s play areas and 24/7 CCTV gated security.',
        link: {label: 'Explore amenities by mood', href: '#amenities'},
      },
      {
        id: 'clubhouses',
        question: 'Does Urbanrise The Lifescape have a clubhouse?',
        answer:
          'Yes—the master plan features two clubhouses: a landmark Main Clubhouse (with pool deck, gymnasium, indoor games and gathering spaces) and a dedicated Senior Citizen Clubhouse set beside quieter rock gardens. Final built-up areas and room specifications are confirmed by Urbanrise at launch.',
        link: {label: 'See a day at the clubhouses', href: '#clubhouse'},
      },
      {
        id: 'swimming-pool-wellness',
        question: 'Is there a swimming pool and wellness zone?',
        answer:
          'Yes. The community is planned with a swimming pool and pool deck alongside longevity-focused recovery amenities such as cold plunges, whole-body cryotherapy, a yoga deck and yoga lawn. Final pool dimensions and whether a separate kids’ pool is included are confirmed in the final developer specifications.',
        link: {label: 'Explore longevity living', href: '#wellness'},
      },
      {
        id: 'sports-facilities',
        question: 'Which sports and fitness facilities can residents enjoy?',
        answer:
          'Planned outdoor and indoor sports include four pickleball courts beside the main clubhouse, a full tennis court, cricket practice nets, badminton courts, a trim trail with an infinity walk, an outdoor gym, a clubhouse gymnasium and indoor games. Exact court finishes and layouts are subject to final sanctioned plans.',
        link: {label: 'View outdoor sports facilities', href: '#sports'},
      },
      {
        id: 'security-measures',
        question: 'What security features are planned for residents?',
        answer:
          'Urbanrise The Lifescape is planned as a fully gated villa enclave with a grand controlled entry gate and 24/7 CCTV monitoring across common zones. Detailed visitor-management and smart-access systems are confirmed by the developer at launch.',
      },
      {
        id: 'clubhouse-charges',
        question: 'Is there a separate clubhouse or amenities charge?',
        answer:
          'Whether a one-time clubhouse membership or amenities charge applies—and the exact amount—is detailed transparently in the official developer cost sheet issued at launch.',
      },
    ],
  },
  {
    id: 'faq-booking-visits',
    number: '06',
    shortTitle: 'Booking & visits',
    title: 'Booking & Site Visits',
    subtitle: 'Visiting the model villas, registering interest and how direct developer booking works.',
    cta: {label: 'Schedule a Site Visit', enquire: 'Schedule a site visit'},
    items: [
      {
        id: 'visit-site-model-villas',
        question: 'Can I visit the site and see the model villas?',
        answer:
          'Yes. Guided site visits are open by appointment—you can inspect the 28-acre land parcel, approach roads from NH 44 / ORR, actual drive times and the open 302 and 400 sq. yd model villas. Use the enquiry form to pick a preferred day and time.',
      },
      {
        id: 'register-interest-eoi',
        question: 'How do I register interest or submit an EOI for Urbanrise The Lifescape?',
        answer:
          'Click any enquiry button on this page and submit your name and 10-digit phone number (email, preferred plot size and budget are optional). Our property advisor will call you with the latest availability, EOI process, brochure and site-visit slots.',
      },
      {
        id: 'how-to-book-villa',
        question: 'How do I book a villa at Urbanrise The Lifescape?',
        answer:
          'Once you visit the site and select your preferred villa plot on the master plan, review the official unit cost sheet and pay the booking amount directly to Urbanrise (by cheque, RTGS or bank transfer) against an official receipt issued in your name.',
      },
      {
        id: 'does-website-take-payments',
        question: 'Does this website accept online bookings or payments?',
        answer:
          'No. This website is operated by an authorised channel partner purely for project information and enquiry registration. We never collect booking amounts or payments—all payments are made directly to the developer.',
      },
      {
        id: 'what-to-verify-before-booking',
        question: 'What documents should buyers check before booking a villa?',
        answer:
          'Before booking, verify the TG RERA registration (P02400011453) on rerait.telangana.gov.in, review the sanctioned layout and villa floor plan (noting both plot area and RERA carpet area), examine the complete all-inclusive cost sheet, and check the possession date and terms in the draft Agreement of Sale.',
      },
    ],
  },
  {
    id: 'faq-developer',
    number: '07',
    shortTitle: 'About Urbanrise',
    title: 'About Urbanrise Developer',
    subtitle: 'Track record, head office, prior villa communities and leadership.',
    cta: {label: 'Talk to Our Property Advisor', enquire: 'Talk to our property advisor'},
    items: [
      {
        id: 'who-is-developer',
        question: 'Who is the developer behind Urbanrise The Lifescape?',
        answer:
          'Urbanrise is a prominent South Indian real estate developer headquartered in Hyderabad. As of December 2026, the group reports over 81 million sq. ft. of residential development executed and more than 24,000 customers across Hyderabad, Chennai and Bengaluru.',
      },
      {
        id: 'urbanrise-head-office',
        question: 'Where is Urbanrise’s head office located?',
        answer:
          'Urbanrise’s head office is located at Plot No. 68 & 69, Jubilee Heights, Jubilee Enclave, Madhapur, Hyderabad 500081. The company also operates offices in HSR Layout (Bengaluru), Kotturpuram (Chennai) and Dubai.',
      },
      {
        id: 'prior-villa-communities',
        question: 'Has Urbanrise built villa communities before?',
        answer:
          'Yes. Urbanrise’s villa portfolio includes Paradise On Earth off Kanakapura Road in Bengaluru (4 BHK villas of 2,473 to 2,982 sq. ft.) and Alliance Humming Gardens on OMR at Kelambakkam, Chennai (a completed 3 & 4 BHK villa community), along with plotted development at Galleria Gardens, Shadnagar.',
      },
      {
        id: 'urbanrise-hyderabad-projects',
        question: 'Which other Urbanrise projects are in Hyderabad?',
        answer:
          'In Hyderabad, Urbanrise’s portfolio includes Codename Sky Habitat (Miyapur), Opulence (Nizampet), Oncloud 33 (Bachupally) and Galleria Gardens (Shadnagar), alongside completed developments such as The Happening Heights (Bachupally Extension) and Spring Is In The Air (Ameenpur).',
      },
      {
        id: 'who-leads-urbanrise',
        question: 'Who leads Urbanrise?',
        answer:
          'Urbanrise is led by founder Manoj Namburu as Chairman and Managing Director, Suneel Bommireddy as Vice Chairman, and P. Chandrasekhar Reddy as Joint Managing Director.',
      },
      {
        id: 'who-runs-this-website',
        question: 'Who operates this website?',
        answer:
          'This website is operated by an authorised channel partner to share project information and arrange guided visits for Urbanrise The Lifescape. It is not the official corporate website of Urbanrise (www.urbanrise.in). All images are artistic impressions, and specifications, prices and plans remain indicative and subject to developer confirmation.',
      },
    ],
  },
];

export const ALL_FAQS: FaqItem[] = FAQ_CATEGORIES.flatMap(category => category.items);
