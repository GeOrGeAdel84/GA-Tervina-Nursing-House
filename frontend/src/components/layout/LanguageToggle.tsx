'use client';

import { useLanguage } from '@/lib/i18n/LanguageProvider';
import { cn } from '@/lib/utils';

export function LanguageToggle({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  const option = (locale: 'ar' | 'en', label: string) => (
    <button
      type="button"
      onClick={() => setLanguage(locale)}
      aria-pressed={language === locale}
      className={cn(
        'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
        language === locale ? 'bg-blue-500 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
      )}
    >
      {label}
    </button>
  );

  return (
    <div
      className={cn('inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white p-1', className)}
      role="group"
      aria-label="Language / اللغة"
    >
      {option('ar', 'العربية')}
      {option('en', 'EN')}
    </div>
  );
}
