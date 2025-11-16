// i18n/routing.ts 

import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['fa', 'en'],
  defaultLocale: 'fa',
  localePrefix: 'as-needed' 
});

// Navigation exports...
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);