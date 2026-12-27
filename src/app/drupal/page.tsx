import { faCircleDown, faCloud, faComments, faCreditCard, faPenToSquare } from '@fortawesome/free-regular-svg-icons';
import {
  faBook,
  faBullhorn,
  faDatabase,
  faEllipsis,
  faFilter,
  faFlask,
  faLink,
  faMagnifyingGlass,
  faTag,
  faTerminal,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
import { Basic } from '@/components/heros/Basic';
import { Global } from '@/components/layout/Global';
import { Cards } from '@/components/sections/Cards';
import { FeaturesList } from '@/components/sections/FeaturesList';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { JsonLd } from '@/components/utility/JsonLd';
import { siteConfig } from '@/lib/config/site';
import { createPageMetadata } from '@/utils/metadata';

export const metadata = createPageMetadata({
  title: 'Drupal Module',
  description:
    'A Drupal module that makes creating links with utm codes quick and easy. Ditch your spreadsheets and skip the monthly fees.',
});

const featuresData = [
  {
    name: 'Central Link Repository',
    description: 'Manage your marketing links where you manage your marketing content, right in Drupal.',
    icon: faDatabase,
  },
  {
    name: 'Shared Link Administration',
    description:
      'No more sharing a single login for that paid service and no more cloning spreadsheets. Give your team simplified access to your links directly in Drupal.',
    icon: faUsers,
  },
  {
    name: 'Build Unlimited Links',
    description:
      "Because utm.codes is free, open source, and built for growth you don't have to worry about being penalized with link limits, user limits, or usage limits.",
    icon: faCloud,
  },
  {
    name: 'Auto Link Formatting',
    description:
      'Enable optional filters to force lowercase, alphanumeric, and remove spaces from saved UTM parameters.',
    icon: faFlask,
  },
  {
    name: 'Search Links List',
    description: 'Quickly and easily search your links to find exactly the one you need.',
    icon: faMagnifyingGlass,
  },
  {
    name: 'Filter Links List',
    description: 'Apply a variety of filters to your links list for refined browsing.',
    icon: faFilter,
  },
  {
    name: 'Auto Link Shortening',
    description:
      'Shorten links using Rebrandly or Bitly with just a click or add custom support for any shortener using standard Drupal APIs.',
    icon: faEllipsis,
  },
  {
    name: 'Batch Create Social Links',
    description:
      'Select the social sites you need to batch create all link variations quickly and easily. Adding custom options is easy using standard Drupal APIs.',
    icon: faComments,
  },
  {
    name: 'Custom URL Parameters',
    description:
      "Need parameters beyond the usual UTM options? That's no problem with utm.codes, just add your link with any custom parameters you need and leave the UTM params to us.",
    icon: faLink,
  },
  {
    name: 'Link Labels',
    description:
      'Organize your links however makes sense for you using custom labels. Select any available label as a filter option for improved link browsing.',
    icon: faTag,
  },
  {
    name: 'Link Notes',
    description:
      'Save notes with your links for future reference and knowledge sharing. Notes can also be displayed within the link list for easy review.',
    icon: faPenToSquare,
  },
  {
    name: 'Developer Ready',
    description:
      'utm.codes is easy to customize with standard Drupal APIs, and the included test suite can be incorporate into your CI/CD pipeline.',
    icon: faTerminal,
  },
  {
    name: 'No Monthly Fee',
    description: '100% Free and Open Source',
    icon: faCreditCard,
  },
];

const cardsData = [
  {
    eyebrow: 'Get Started',
    title: 'Download for Free',
    subtitles: ['utm.codes is available for download at Drupal.org'],
    ctas: [
      {
        href: 'https://www.drupal.org/project/utm_dot_codes',
        text: 'Visit Drupal.org',
        target: '_blank',
        variant: 'textInset' as const,
      },
    ],
    icon: faCircleDown,
  },
  {
    eyebrow: 'Get Help',
    title: 'Documentation & Support',
    subtitles: [
      'The utm.codes-Drupal project on GitHub has helpful documentation and if you need help you can submit an issue.',
    ],
    ctas: [
      {
        href: 'https://github.com/asdfdotdev/utm.codes-Drupal',
        text: 'Visit GitHub',
        target: '_blank',
        variant: 'textInset' as const,
      },
    ],
    icon: faBook,
  },
  {
    eyebrow: 'Lend a Hand',
    title: 'Tell Your Friends',
    subtitles: ['utm.codes is a labor of love, but you can help us out by letting others know about it.'],
    icon: faBullhorn,
  },
];

export default function Drupal() {
  return (
    <Global>
      <Basic
        title={
          <>
            Drupal with Link Management <span className="utmdc-gradient-punch">Superpowers</span>
          </>
        }
        subtitles={['Power up your Drupal site with utm.codes.']}
      />
      <FeaturesList
        sectionEyebrow="Simplified & Organized"
        sectionTitle="All your links, right in Drupal."
        sectionSubtitles={[
          'What if you could make your job easier, simplify your workflow, and (probably) save money doing it?',
          'With utm.codes, you can.',
        ]}
        features={featuresData}
        image={
          <ResponsiveImage src="screenshots/drupal-profile.webp" alt="utm.codes for Drupal" width={1200} height={450} />
        }
      />
      <Cards
        sectionEyebrow="One Click Away"
        sectionTitle="Drupal Resources"
        sectionSubtitles={['Everything you need to get started.']}
        cards={cardsData}
      />
      <JsonLd data={siteConfig.jsonld.drupal} />
    </Global>
  );
}
