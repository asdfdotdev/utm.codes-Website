import { faDrupal, faWordpress } from '@fortawesome/free-brands-svg-icons';
import { Global } from '@/components/layout/Global';
import { Cards } from '@/components/sections/Cards';
import { createPageMetadata } from '@/utils/metadata';

export const metadata = createPageMetadata({
  title: 'Download Free',
  description:
    'A WordPress plugin and Drupal module that makes creating marketing links quick and easy. Ditch your spreadsheets and skip the monthly fees.',
});

const cardsData = [
  {
    eyebrow: 'WordPress.org',
    title: 'WordPress',
    subtitles: [
      'The utm.codes plugin for Drupal is available for download now from WordPress.org.',
      'If you would like to learn more about utm.codes for WordPress please visit our WordPress page.',
    ],
    ctas: [
      {
        href: 'https://wordpress.org/plugins/utm-dot-codes/',
        text: 'Download Now',
        target: '_blank',
        variant: 'outline' as const,
      },
      {
        href: '/wordpress',
        text: 'Learn More',
        variant: 'text' as const,
      },
    ],
    icon: faWordpress,
  },
  {
    eyebrow: 'Drupal.org',
    title: 'Drupal',
    subtitles: [
      'The utm.codes module for Drupal is available for download now from Drupal.org',
      'If you would like to learn more about utm.codes for Drupal please visit our Drupal page.',
    ],
    ctas: [
      {
        href: 'https://www.drupal.org/project/utm_dot_codes',
        text: 'Download Now',
        target: '_blank',
        variant: 'outline' as const,
      },
      {
        href: '/drupal',
        text: 'Learn More',
        variant: 'text' as const,
      },
    ],
    icon: faDrupal,
  },
];

export default function Download() {
  return (
    <Global>
      <Cards
        sectionLead={true}
        sectionEyebrow="Choose Your Platform"
        sectionTitle="Download utm.codes"
        sectionSubtitles={['WordPress or Drupal...or both!']}
        cards={cardsData}
      ></Cards>
    </Global>
  );
}
