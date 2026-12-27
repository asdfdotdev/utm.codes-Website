import { Basic } from '@/components/heros/Basic';
import { Global } from '@/components/layout/Global';

export default function NotFound() {
  return (
    <Global>
      <Basic
        title={<>utm_source=404</>}
        subtitles={['utm_term=right+this+way']}
        ctas={[
          {
            href: '/',
            text: 'Go Home',
            variant: 'solid' as const,
          },
        ]}
      />
    </Global>
  );
}
