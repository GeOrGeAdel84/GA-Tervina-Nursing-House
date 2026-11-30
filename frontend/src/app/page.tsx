'use client'

import { clearAuthStorage } from '@/lib/auth-storage'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ROUTES } from '@/lib/constants'
import { TervinaLogo } from '@/components/brand/TervinaLogo';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageProvider';

export default function HomePage() {
  const router = useRouter()
  const { language } = useLanguage()
  const isAr = language === 'ar'

  // Handle authentication and redirection
  useEffect(() => {
    const checkAuthAndRedirect = async () => {
      try {
        const token = localStorage.getItem('access_token');
        const userData = localStorage.getItem('user_data');
        
        // Clear partial auth states
        if (!token || !userData) {
          clearAuthStorage();
          return;
        }
        
        // Validate stored user data
        try {
          const parsedUser = JSON.parse(userData);
          if (!parsedUser?.id || !parsedUser?.username) {
            throw new Error('Invalid user data');
          }
          router.replace(ROUTES.DASHBOARD);
        } catch (error) {
          console.error('Invalid user data:', error);
          clearAuthStorage();
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        clearAuthStorage();
      }
    };
    
    checkAuthAndRedirect();
  }, [router]);

  return (
    <main dir={isAr ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col md:flex-row">
      <section className="order-2 md:order-1 flex-1 flex flex-col justify-center px-8 py-12 md:px-16 lg:px-24 bg-white text-center md:text-start">
        <h1 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-snug">
          {isAr ? <>نظام إدارة<br />دار تيرڤينا لرعاية المسنين</> : <>Care Management System<br />Tervina Elderly Care Home</>}
        </h1>
        <p className="mt-4 text-base lg:text-xl text-gray-500">
          {isAr ? 'رعاية أفضل لكل نزيل، ومتابعة أسهل لفريقك.' : 'Better care for every resident, easier follow-up for your team.'}
        </p>
        <div className="mt-8">
          <Link
            href={ROUTES.LOGIN}
            className="inline-block rounded-xl bg-blue-600 px-10 py-3.5 text-lg font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            {isAr ? 'تسجيل الدخول' : 'Sign In'}
          </Link>
        </div>
      </section>
      <section className="order-1 md:order-2 flex-1 flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-700 px-6 py-10 md:py-0">
        <div className="rounded-3xl bg-white p-8 md:p-10 shadow-2xl">
          <TervinaLogo width={240} priority className="h-auto w-[180px] md:w-[240px]" />
        </div>
      </section>
    </main>
  )
}
