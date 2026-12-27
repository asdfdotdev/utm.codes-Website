import { faCircleInfo } from '@fortawesome/free-solid-svg-icons';
import { Basic } from '@/components/heros/Basic';
import { Global } from '@/components/layout/Global';
import { CallToAction } from '@/components/sections/CallToAction';
import { FeaturesComparisonTable } from '@/components/sections/FeaturesComparisonTable';
import { FrequentlyAskedQuestions } from '@/components/sections/FrequentlyAskedQuestions';
import { JsonLd } from '@/components/utility/JsonLd';
import { siteConfig } from '@/lib/config/site';

const featureTableData = [
  {
    description: {
      eyebrow: 'Easy to Use',
      title: 'Consistent Link Creation',
      subtitle:
        'Say goodbye to spreadsheets! Fill out a simple form with your link details and utm.codes creates ready-to-use links with the correct UTM parameters.',
    },
    platformOne: {
      label: 'WordPress',
      src: 'screenshots/wordpress/add-link.webp',
      alt: 'utm.codes link creation in WordPress',
    },
    platformTwo: {
      label: 'Drupal',
      src: 'screenshots/drupal/add-link.webp',
      alt: 'utm.codes link creation in Drupal',
    },
    zoom: true,
  },
  {
    description: {
      eyebrow: 'Team Player',
      title: 'Central Link Repository',
      subtitle:
        'Keep your links organized and together. utm.codes lets you browse, filter, search, and find links with ease. Best of all, because your links are managed in your CMS your entire team can easily and securely work together.',
    },
    platformOne: {
      label: 'WordPress',
      src: 'screenshots/wordpress/link-list.webp',
      alt: 'utm.codes link list in WordPress',
    },
    platformTwo: {
      label: 'Drupal',
      src: 'screenshots/drupal/link-list.webp',
      alt: 'utm.codes link list in Drupal',
    },
    zoom: true,
  },
  {
    description: {
      eyebrow: 'Set it and forget it',
      title: 'Automated Link Formatting',
      subtitle:
        'Consistency is the key to good data. utm.codes makes it easy with build-in filters for alphanumeric, lowercase, and space characters in UTM parameters. Need more control? Add your own filters with native WordPress & Drupal APIs.',
    },
    platformOne: {
      label: 'WordPress',
      src: 'screenshots/wordpress/link-filters.webp',
      alt: 'utm.codes link filter settings in WordPress',
    },
    platformTwo: {
      label: 'Drupal',
      src: 'screenshots/drupal/link-filters.webp',
      alt: 'utm.codes link filter settings in Drupal',
    },
    zoom: true,
  },
  {
    description: {
      eyebrow: 'Small Link, Big Sharing',
      title: 'Integrated Link Shortener',
      subtitle:
        'utm.codes integrates Rebrandly and Bitly so you can shorten links when saving them. Both full and short links can be easily copied directly from the link list. Easily add support for any other shortener using native WordPress & Drupal APIs.',
    },
    platformOne: {
      label: 'WordPress',
      src: 'screenshots/wordpress/short-link.webp',
      alt: 'utm.codes link copy options in WordPress',
    },
    platformTwo: {
      label: 'Drupal',
      src: 'screenshots/drupal/short-link.webp',
      alt: 'utm.codes link copy options in Drupal',
    },
    zoom: false,
  },
  {
    description: {
      eyebrow: 'Build With One Click',
      title: 'Batch Social Link Creation',
      subtitle:
        'Create unique links for all your social channels with a single click. Configure only the social channels you need and easily add custom channels with native WordPress & Drupal APIs.',
    },
    platformOne: {
      label: 'WordPress',
      src: 'screenshots/wordpress/add-social-link.webp',
      alt: 'utm.codes link batch creation in WordPress',
    },
    platformTwo: {
      label: 'Drupal',
      src: 'screenshots/drupal/add-social-link.webp',
      alt: 'utm.codes link batch creation in Drupal',
    },
    zoom: true,
  },
  {
    description: {
      eyebrow: 'Write It Down',
      title: 'Notes For Any Link',
      subtitle:
        'Save helpful contextual notes with links to reference later or to share with the team. Notes can be displayed within the link browser for reference right in your link list.',
    },
    platformOne: {
      label: 'WordPress',
      src: 'screenshots/wordpress/link-list.webp',
      alt: 'utm.codes link list with notes in WordPress',
    },
    platformTwo: {
      label: 'Drupal',
      src: 'screenshots/drupal/link-list.webp',
      alt: 'utm.codes link list with notes in Drupal',
    },
    zoom: true,
  },
];

const faqData = [
  {
    question: 'What platforms is utm.codes compatible with?',
    answer: ['utm.codes is available for both WordPress and Drupal.'],
  },
  {
    question: 'How do I install utm.codes?',
    answer: [
      'utm.codes supports standard installation methods for both WordPress and Drupal. Detailed instructions are available in our documentation.',
    ],
    links: [
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-WordPress/wiki/Installation',
        text: 'Click here for WordPress installation instructions.',
      },
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-Drupal/wiki/Installation',
        text: 'Click here for Drupal installation instructions.',
      },
    ],
  },
  {
    question: 'How much does utm.codes cost?',
    answer: [
      'Nothing. Both the WordPress plugin and Drupal module are made available under GNU General Public License and we charge no fees for utm.codes, which means it is free as in beer and speech.',
    ],
    links: [
      {
        href: 'https://unix.stackexchange.com/questions/3289/free-as-in-speech-vs-free-as-in-beer',
        text: "If you're curious about the difference, click here to read more.",
      },
    ],
  },
  {
    question: 'Can I use a link shortener other than Rebrandly or Bitly with utm.codes?',
    answer: [
      "Yes! You can use standard WordPress and Drupal APIs to customize your copy of utm.codes to use any shortener you'd like.",
    ],
    links: [
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-WordPress/wiki/Custom-Shortener',
        text: 'Click here for WordPress customization instructions.',
      },
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-Drupal/wiki/Custom-Shortener',
        text: 'Click here for Drupal customization instructions.',
      },
    ],
  },
  {
    question: "What if I need to create batch social links for sites utm.codes doesn't support?",
    answer: [
      'utm.codes makes it easy to add your own custom options. You can use standard WordPress and Drupal APIs to customize your copy of utm.codes to use any social option you like.',
    ],
    links: [
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-WordPress/wiki/Social-Networks',
        text: 'Click here for WordPress customization instructions.',
      },
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-Drupal/wiki/Social-Options',
        text: 'Click here for Drupal customization instructions.',
      },
    ],
  },
  {
    question: 'Why is my utm.codes missing the shorten link checkbox when I try to create a link?',
    answer: [
      "To shorten links when saving you'll need to configure an active shortener under your utm.codes settings.",
    ],
    links: [
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-WordPress/wiki/Setup-&-Config',
        text: 'Click here for WordPress config instructions.',
      },
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-Drupal/wiki/Setup-&-Config',
        text: 'Click here for Drupal config instructions.',
      },
    ],
  },
  {
    question: 'Why is my utm.codes missing the batch social link creation checkbox when I try to create a link?',
    answer: [
      "To create social links in batch when saving you'll need to configure one or more active social options under your utm.codes settings.",
    ],
    links: [
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-WordPress/wiki/Setup-&-Config',
        text: 'Click here for WordPress config instructions.',
      },
      {
        icon: faCircleInfo,
        href: 'https://github.com/asdfdotdev/utm.codes-Drupal/wiki/Setup-&-Config',
        text: 'Click here for Drupal config instructions.',
      },
    ],
  },
  {
    question: 'Does utm.codes support custom link parameters?',
    answer: [
      'Yes! Just include the custom parameters in your link URL and utm.codes will append the standard UTM parameters to the end of your link alongside the custom parameter(s) in your link.',
    ],
  },
  {
    question: 'I love utm.codes',
    answer: ["That isn't a question, but thank you!"],
  },
];

export default function Home() {
  return (
    <Global>
      <Basic
        title={
          <>
            Give your CMS Link Management <span className="utmdc-gradient-punch">Superpowers</span>
          </>
        }
        subtitles={[
          'utm.codes is a better way to create and manage campaign marketing links.',
          'Available now for both WordPress and Drupal!',
        ]}
        ctas={[
          {
            href: '/download',
            text: 'Download Now',
            variant: 'outline' as const,
          },
          {
            href: '#features',
            text: 'Learn More',
            variant: 'text' as const,
          },
        ]}
      />
      <FeaturesComparisonTable sectionId="features" tableTitle="Key Features" rows={featureTableData} />
      <FrequentlyAskedQuestions title="Frequently Asked Questions" items={faqData} />
      <CallToAction
        title="Say Hello to Better Links"
        subtitle="WordPress? Drupal? Either way utm.codes has you covered."
        ctas={[
          {
            href: '/wordpress',
            text: 'WordPress Sites',
            variant: 'solid' as const,
          },
          {
            href: '/drupal',
            text: 'Drupal Sites',
            variant: 'solid' as const,
          },
        ]}
      />
      <JsonLd data={siteConfig.jsonld.default} />
    </Global>
  );
}
