import { faDrupal, faWordpressSimple } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';

export function Announcement() {
  return (
    <div className="relative flex items-center bg-text-main px-6 py-2.5 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10 sm:px-3.5 sm:before:flex-1">
      <div className="inline-flex w-full justify-center font-body text-canvas text-md/6">
        <strong className="font-semibold">
          Latest <span className="hidden sm:inline-block">Releases</span>:
        </strong>
        <Link
          href="https://wordpress.org/plugins/utm-dot-codes/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-3"
        >
          <FontAwesomeIcon icon={faWordpressSimple} size="1x" className="h-4 w-5" aria-hidden="true" />
          <div className="pl-1">
            <span className="hidden pr-1 sm:inline-block">WordPress</span>
            v1.9.3
          </div>
        </Link>
        -
        <Link
          href="https://www.drupal.org/project/utm_dot_codes"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-3"
        >
          <FontAwesomeIcon icon={faDrupal} size="1x" className="h-4 w-5" aria-hidden="true" />
          <div className="pl-1">
            <span className="hidden pr-1 sm:inline-block">Drupal</span>
            v1.0.0
          </div>
        </Link>
      </div>
    </div>
  );
}
