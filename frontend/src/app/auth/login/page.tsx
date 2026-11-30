'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { ROUTES } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('GA_language');
    if (savedLanguage === 'ar' || savedLanguage === 'en') setLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    const direction = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language]);

  const changeLanguage = (nextLanguage: 'en' | 'ar') => {
    setLanguage(nextLanguage);
    localStorage.setItem('GA_language', nextLanguage);
  };
  const t = language === 'ar' ? {
    system: 'نظام إدارة الرعاية الصحية', transform: 'حوّل إدارة الرعاية الصحية إلى تجربة أذكى',
    description: 'بسّط رعاية المرضى، وأدر المواعيد، وحسّن عمليات الرعاية الصحية عبر منصتنا المتكاملة.',
    records: 'إدارة سجلات المرضى', appointments: 'جدولة المواعيد', billing: 'الفواتير والمدفوعات', analytics: 'التحليلات والتقارير',
    patients: 'مريض', doctors: 'طبيب', uptime: 'وقت التشغيل', welcome: 'مرحبًا بعودتك',
    signInPrompt: 'سجّل الدخول إلى حسابك للمتابعة', username: 'اسم المستخدم', usernamePlaceholder: 'أدخل اسم المستخدم',
    password: 'كلمة المرور', passwordPlaceholder: 'أدخل كلمة المرور', signingIn: 'جارٍ تسجيل الدخول...', signIn: 'تسجيل الدخول',
    demo: 'بيانات تجريبية', admin: 'المسؤول', doctor: 'الطبيب', staff: 'الموظف',
    welcomeToast: 'مرحبًا بك في GA Tervina Nursing!', loginError: 'تعذّر تسجيل الدخول. يُرجى المحاولة مرة أخرى.',
  } : {
    system: 'Healthcare Management System', transform: 'Transform Healthcare Management',
    description: 'Streamline patient care, manage appointments, and optimize your healthcare operations with our comprehensive platform.',
    records: 'Patient Records Management', appointments: 'Appointment Scheduling', billing: 'Billing & Payments', analytics: 'Analytics & Reports',
    patients: 'Patients', doctors: 'Doctors', uptime: 'Uptime', welcome: 'Welcome Back',
    signInPrompt: 'Sign in to your account to continue', username: 'Username', usernamePlaceholder: 'Enter your username',
    password: 'Password', passwordPlaceholder: 'Enter your password', signingIn: 'Signing in...', signIn: 'Sign In',
    demo: 'Demo Credentials', admin: 'Admin', doctor: 'Doctor', staff: 'Staff',
    welcomeToast: 'Welcome to GA Tervina Nursing!', loginError: 'Login failed. Please try again.',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(username, password);
      toast.success(t.welcomeToast);
      router.replace(ROUTES.DASHBOARD);
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || t.loginError;
      toast.error(errorMessage);
      localStorage.removeItem('access_token');
      localStorage.removeItem('user_data');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'} lang={language} className="min-h-screen flex">
      {/* Left Side - Content */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 py-12 text-white">
          {/* Logo */}
          <div className="mb-8">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
              <span className="text-white font-bold text-2xl">V</span>
            </div>
            <h1 className="text-4xl font-bold mb-2">GA Tervina Nursing</h1>
            <p className="text-blue-100 text-lg">{t.system}</p>
          </div>

          {/* Features */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold">{t.transform}</h2>
              <p className="text-blue-100 text-lg leading-relaxed">
                {t.description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-blue-100">{t.records}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-blue-100">{t.appointments}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <span className="text-blue-100">{t.billing}</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <span className="text-blue-100">{t.analytics}</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-blue-200 text-sm">{t.patients}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">50+</div>
              <div className="text-blue-200 text-sm">{t.doctors}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">99.9%</div>
              <div className="text-blue-200 text-sm">{t.uptime}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-gray-50">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center space-y-3">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-gray-900">GA Tervina Nursing</h1>
              <p className="text-gray-600 text-sm">{t.system}</p>
            </div>
          </div>

          {/* Login Form */}
          <div className="flex justify-end">
            <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1 shadow-sm" aria-label="Language">
              <button type="button" onClick={() => changeLanguage('en')} aria-pressed={language === 'en'} className={`rounded-md px-3 py-1.5 text-sm font-medium ${language === 'en' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>English</button>
              <button type="button" onClick={() => changeLanguage('ar')} aria-pressed={language === 'ar'} className={`rounded-md px-3 py-1.5 text-sm font-medium ${language === 'ar' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>العربية</button>
            </div>
          </div>
          <Card className="border-0 shadow-xl bg-white">
            <CardHeader className="space-y-1 pb-6">
              <CardTitle className="text-2xl font-bold text-gray-900 text-center">{t.welcome}</CardTitle>
              <CardDescription className="text-center text-gray-600">
                {t.signInPrompt}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">{t.username}</label>
                  <Input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={t.usernamePlaceholder}
                    required
                    disabled={isLoading}
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">{t.password}</label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.passwordPlaceholder}
                    required
                    disabled={isLoading}
                    className="h-12 text-base"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>{t.signingIn}</span>
                    </div>
                  ) : (
                    t.signIn
                  )}
                </Button>
              </form>

              {/* Demo Credentials */}
              <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                  <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {t.demo}
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">{t.admin}:</span>
                    <code className="px-2 py-1 bg-white rounded text-gray-800 font-mono text-xs">admin / admin123</code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">{t.doctor}:</span>
                    <code className="px-2 py-1 bg-white rounded text-gray-800 font-mono text-xs">doctor / doctor123</code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">{t.staff}:</span>
                    <code className="px-2 py-1 bg-white rounded text-gray-800 font-mono text-xs">staff / staff123</code>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center">
            <p className="text-xs text-gray-500">© 2027 GA Healthcare Management System</p>
          </div>
        </div>
      </div>
    </div>
  );
}
