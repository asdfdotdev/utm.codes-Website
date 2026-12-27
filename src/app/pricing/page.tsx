import { faBuilding, faUser, faUsers } from '@fortawesome/free-solid-svg-icons';
import { Global } from '@/components/layout/Global';
import { Cards } from '@/components/sections/Cards';
import { createPageMetadata } from '@/utils/metadata';

export const metadata = createPageMetadata({
  title: 'Open Source For All',
  description: 'Whether you are a fan of of WordPress or a fan of Drupal utm.codes is for marketers of all types.',
});

const cardsData = [
  {
    eyebrow: 'Individual',
    title: 'Freelancer',
    subtitles: ['Essential functionality to build better links.'],
    ctas: [
      {
        href: '/download',
        text: 'Download Now',
        variant: 'outline' as const,
      },
    ],
    icon: faUser,
  },
  {
    eyebrow: 'Team',
    title: 'Startup',
    subtitles: ['Link builder that grows with your business.'],
    ctas: [
      {
        href: '/download',
        text: 'Download Now',
        variant: 'outline' as const,
      },
    ],
    icon: faUsers,
  },
  {
    eyebrow: 'Organization',
    title: 'Enterprise',
    subtitles: ['You could pay more, but why?'],
    ctas: [
      {
        href: '/download',
        text: 'Download Now',
        variant: 'solid' as const,
      },
    ],
    icon: faBuilding,
  },
];

export default function Pricing() {
  return (
    <Global>
      <Cards
        sectionLead={true}
        sectionEyebrow="Link Now, Pay Never"
        sectionTitle="The Best Links Money Can't Buy"
        sectionSubtitles={['Monthly? Annually? Either way the bill is $0.']}
        cards={cardsData}
      />
    </Global>
  );
}
