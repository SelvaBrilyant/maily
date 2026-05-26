import { useCallback } from 'react';

type TranslationValue = string | { [key: string]: TranslationValue };

const translations: Record<string, TranslationValue> = {
  adminSidebar: {
    header: {
      title: 'Super Admin',
      subtitle: 'Control Panel',
    },
    group: {
      label: 'System Administration',
    },
    nav: {
      overview: 'Overview',
      tenants: 'Tenants',
      users: 'Users',
      settings: 'Settings',
    },
    footer: {
      accountLabel: 'Super Admin Account',
      signOut: 'Sign out',
    },
  },
  appSidebar: {
    header: {
      title: 'MailWave',
      subtitle: 'Workspace',
    },
    group: {
      label: 'Workspace',
    },
    nav: {
      dashboard: 'Dashboard',
      campaigns: 'Campaigns',
      contacts: 'Contacts',
      templates: 'Templates',
      analytics: 'Analytics',
      settings: 'Settings',
    },
    footer: {
      signedInAs: 'Signed in as',
      signOut: 'Sign out',
    },
  },
};

export function useTranslation() {
  const t = useCallback((key: string) => {
    const parts = key.split('.');
    let current: TranslationValue = translations as TranslationValue;
    for (const part of parts) {
      if (typeof current === 'object' && current !== null && part in current) {
        current = current[part as keyof typeof current];
      } else {
        return key;
      }
    }
    return typeof current === 'string' ? current : key;
  }, []);

  return { t };
}
