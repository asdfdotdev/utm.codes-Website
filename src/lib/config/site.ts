export const siteConfig = {
  nav: {
    main: [
      { name: 'Home', href: '/' },
      { name: 'WordPress', href: '/wordpress' },
      { name: 'Drupal', href: '/drupal' },
      { name: 'Pricing', href: '/pricing' },
    ],
    main_ctas: [{ name: 'Download Now', href: '/download' }],
  },
  url: 'https://utm.codes',
  name: 'utm.codes',
  description:
    'A CMS add-on that makes creating links with UTM codes quick and easy. Ditch your spreadsheets and skip the monthly fees.',
  jsonld: {
    default: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'utm.codes',
      url: 'https://utm.codes',
      sameAs: [
        'https://wordpress.org/plugins/utm-dot-codes/',
        'https://www.drupal.org/project/utm_dot_codes',
        'https://github.com/asdfdotdev/utm.codes-WordPress',
        'https://github.com/asdfdotdev/utm.codes-Drupal',
        'https://github.com/asdfdotdev/utm.codes-Website',
      ],
    },
    wordpress: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'utm.codes for WordPress',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      inLanguage: 'en',
      url: 'https://utm.codes/wordpress',
      description: 'utm.codes is a WordPress plugin that makes building analytics friendly links quick and easy.',
      publisher: {
        '@type': 'Organization',
        name: 'asdf.dev',
        url: 'https://asdf.dev',
      },
      brand: {
        '@type': 'Brand',
        name: 'utm.codes',
      },
      sameAs: ['https://wordpress.org/plugins/utm-dot-codes/', 'https://github.com/asdfdotdev/utm.codes-WordPress'],
    },
    drupal: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'utm.codes for Drupal',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      inLanguage: 'en',
      url: 'https://utm.codes/drupal',
      description: 'utm.codes is a Drupal module that makes building analytics friendly links quick and easy.',
      publisher: {
        '@type': 'Organization',
        name: 'asdf.dev',
        url: 'https://asdf.dev',
      },
      brand: {
        '@type': 'Brand',
        name: 'utm.codes',
      },
      sameAs: ['https://www.drupal.org/project/utm_dot_codes', 'https://github.com/asdfdotdev/utm.codes-Drupal'],
    },
  },
};
