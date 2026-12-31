import React, { useState, useEffect } from 'react';
import { LifeBuoy, Mail, Trash2, FileText, Globe } from 'lucide-react';
import { PrivacyPolicyContent } from './PrivacyPolicyContent';

interface PublicInfoPageProps {
  page: 'privacy' | 'terms' | 'support';
  onSwitchPage: (page: 'privacy' | 'terms' | 'support') => void;
}

function detectInitialLang(): 'en' | 'ar' {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  return (params.get('lang') || '').toLowerCase() === 'ar' ? 'ar' : 'en';
}

export const PublicInfoPage: React.FC<PublicInfoPageProps> = ({
  page,
  onSwitchPage,
}) => {
  const [termsLang, setTermsLang] = useState<'en' | 'ar'>(detectInitialLang);
  const isTermsAr = termsLang === 'ar';

  useEffect(() => {
    const onPopState = () => setTermsLang(detectInitialLang());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const switchTermsLang = (next: 'en' | 'ar') => {
    setTermsLang(next);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('page', 'terms');
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 pt-[env(safe-area-inset-top,0px)]">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-2.5 sm:py-0 sm:min-h-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#4F008C] to-[#7311D4] text-white font-extrabold flex items-center justify-center text-sm shadow-xs shrink-0">
              B
            </div>
            <div className="min-w-0">
              <div className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight leading-none">
                Bline KSA
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                {page === 'privacy'
                  ? 'Privacy Policy'
                  : page === 'terms'
                  ? 'Terms & Conditions'
                  : 'App Support'}
              </div>
            </div>
          </div>

          <nav
            aria-label="Legal & Support pages"
            className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto no-scrollbar"
          >
            <button
              onClick={() => onSwitchPage('privacy')}
              aria-current={page === 'privacy' ? 'page' : undefined}
              className={`px-3 py-2 sm:py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                page === 'privacy'
                  ? 'bg-[#4F008C] text-white'
                  : 'text-slate-600 bg-slate-100 sm:bg-transparent hover:bg-slate-100'
              }`}
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onSwitchPage('terms')}
              aria-current={page === 'terms' ? 'page' : undefined}
              className={`px-3 py-2 sm:py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                page === 'terms'
                  ? 'bg-[#4F008C] text-white'
                  : 'text-slate-600 bg-slate-100 sm:bg-transparent hover:bg-slate-100'
              }`}
            >
              Terms
            </button>
            <button
              onClick={() => onSwitchPage('support')}
              aria-current={page === 'support' ? 'page' : undefined}
              className={`px-3 py-2 sm:py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${
                page === 'support'
                  ? 'bg-[#4F008C] text-white'
                  : 'text-slate-600 bg-slate-100 sm:bg-transparent hover:bg-slate-100'
              }`}
            >
              Support
            </button>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8 pb-[max(2rem,env(safe-area-inset-bottom,0px))]">
        {page === 'privacy' ? (
          <PrivacyPolicyContent />
        ) : page === 'terms' ? (
          <article
            dir={isTermsAr ? 'rtl' : 'ltr'}
            className={`bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-10 space-y-5 sm:space-y-6 ${
              isTermsAr ? 'font-cairo text-right' : 'text-left'
            }`}
          >
            <div className="flex items-start justify-between gap-3 sm:gap-4 flex-wrap border-b border-slate-100 pb-5 sm:pb-6">
              <div className="min-w-0 space-y-1.5">
                <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
                  <FileText className="w-6 h-6 sm:w-7 sm:h-7 text-[#4F008C] shrink-0" />
                  <span>
                    {isTermsAr
                      ? 'الشروط والأحكام — منصة Bline'
                      : 'Bline KSA — Terms & Conditions'}
                  </span>
                </h1>
                <p className="text-sm text-slate-500">
                  {isTermsAr ? 'آخر تحديث: ديسمبر 2026' : 'Last Updated: December 2026'}
                </p>
              </div>

              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
                <Globe className="w-3.5 h-3.5 text-slate-500 mx-1.5" />
                <button
                  type="button"
                  onClick={() => switchTermsLang('en')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    termsLang === 'en'
                      ? 'bg-[#4F008C] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => switchTermsLang('ar')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    termsLang === 'ar'
                      ? 'bg-[#4F008C] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>

            {isTermsAr ? (
              <div className="space-y-5 text-sm text-slate-700 leading-8">
                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">1. الموافقة على الشروط</h2>
                  <p>
                    بوصولك إلى تطبيق <strong>Bline KSA</strong> أو استخدامه، فإنك توافق على الالتزام
                    بهذه الشروط والأحكام وبسياسة الخصوصية الخاصة بالمنصة. إذا كنت لا توافق على أي
                    بند، يرجى التوقف عن استخدام التطبيق.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    2. طبيعة الخدمة واستقلالية الدليل
                  </h2>
                  <p>
                    تُعد منصة Bline دليلاً رقمياً مستقلاً يسهّل الوصول إلى بيانات التواصل المنشورة
                    للعموم للجهات الحكومية والطوارئ والقطاع التجاري والخاص وغير الربحي في المملكة
                    العربية السعودية، إضافةً إلى الفعاليات والمناسبات المهمة وبطاقة الأعمال الرقمية.
                    لا يتبع التطبيق أي جهة حكومية ولا يمثلها ولا يحظى باعتماد رسمي منها.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    3. دقة معلومات الدليل والإبلاغ
                  </h2>
                  <p>
                    نبذل عناية معقولة لتحديث أرقام الاتصال وأوقات العمل والمواقع الرسمية، غير أن
                    الجهات قد تعدّل بياناتها في أي وقت. في حالات الطوارئ، يجب دائماً التحقق والتواصل
                    مباشرةً مع الجهات الرسمية المختصة. يمكنك الإبلاغ عن أي بيانات غير دقيقة مباشرةً
                    من صفحة تفاصيل الجهة داخل التطبيق لمراجعتها وتحديثها.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    4. حسابات المستخدمين والاستخدام المقبول
                  </h2>
                  <ul className="list-disc pr-5 space-y-1">
                    <li>
                      يتم تسجيل الدخول باستخدام رقم جوال سعودي (+966) ورمز التحقق (OTP)؛ وتتحمل
                      مسؤولية الحفاظ على سرية جهازك وحسابك.
                    </li>
                    <li>
                      أنت مسؤول عن دقة البيانات التي تضيفها أو تشاركها عبر بطاقة الأعمال الرقمية.
                    </li>
                    <li>
                      يُحظر إرسال بلاغات مضللة أو مسيئة أو متكررة بقصد الإزعاج أو إساءة استخدام
                      الخدمة.
                    </li>
                    <li>
                      يمكنك حذف حسابك وبيانات ملفك الشخصي نهائياً في أي وقت من داخل التطبيق عبر{' '}
                      <strong>المزيد ← حذف الحساب</strong>.
                    </li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    5. الملكية الفكرية والروابط الخارجية
                  </h2>
                  <p>
                    جميع حقوق تصميم التطبيق وعلامة Bline ومحتوى المنصة محفوظة لمشغّليها. قد يتضمن
                    التطبيق روابط لمواقع أو تطبيقات خارجية (مثل المواقع الرسمية ومنصات التواصل
                    وواتساب)، ولا نتحمل مسؤولية محتواها أو سياسات الخصوصية الخاصة بها.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">6. حدود المسؤولية</h2>
                  <p>
                    يُقدَّم التطبيق «كما هو» دون أي ضمانات صريحة أو ضمنية بشأن استمرارية الخدمة أو
                    خلو البيانات من أي تحديث متأخر. وبالقدر الذي يسمح به النظام، لا نتحمل مسؤولية أي
                    أضرار غير مباشرة ناتجة عن الاعتماد على البيانات المنشورة أو الروابط الخارجية.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    7. النظام الحاكم والتعديلات
                  </h2>
                  <p>
                    تخضع هذه الشروط والأحكام لأنظمة ولوائح المملكة العربية السعودية وتُفسَّر وفقاً
                    لها. قد نقوم بتحديث هذه الشروط من وقت لآخر، ويُعد استمرارك في استخدام التطبيق بعد
                    نشر التعديلات موافقةً عليها.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">8. التواصل</h2>
                  <p>
                    للاستفسارات المتعلقة بهذه الشروط والأحكام، يمكنك التواصل معنا عبر البريد
                    الإلكتروني:{' '}
                    <a
                      href="mailto:support@bline.sa"
                      className="text-[#4F008C] font-semibold underline"
                    >
                      support@bline.sa
                    </a>
                    .
                  </p>
                </section>
              </div>
            ) : (
              <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
                  <p>
                    By accessing or using the <strong>Bline KSA</strong> mobile application, you
                    agree to be bound by these Terms &amp; Conditions and our Privacy Policy. If you
                    do not agree with any part of these Terms, please discontinue use of the app.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    2. Service Overview &amp; Independent Directory Notice
                  </h2>
                  <p>
                    Bline is an independent digital utility providing convenient access to publicly
                    available customer-service contact details for government, emergency, commercial,
                    and non-profit organizations in the Kingdom of Saudi Arabia, along with major
                    events, important dates, and a personal Digital Business Card. Bline is not
                    affiliated with, endorsed by, or representing any government agency.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    3. Directory Information &amp; Accuracy
                  </h2>
                  <p>
                    We make reasonable efforts to keep contact numbers, working hours, and official
                    links up to date; however, organizations may change their details at any time.
                    For emergencies, always verify and contact official authorities directly. If you
                    spot an inaccuracy, please use the in-app{' '}
                    <strong>Report Incorrect Information</strong> option so our team can review and
                    update the listing.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    4. User Accounts &amp; Acceptable Use
                  </h2>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      Sign-in uses Saudi (+966) phone OTP verification. You are responsible for
                      maintaining the security of your device and account.
                    </li>
                    <li>
                      You are responsible for keeping the information you add to and share from your
                      Digital Business Card accurate.
                    </li>
                    <li>
                      You agree not to submit false, abusive, unlawful, or spam misinformation
                      reports.
                    </li>
                    <li>
                      You may permanently delete your account and profile data at any time inside
                      the app via <strong>More → Delete Account</strong>.
                    </li>
                  </ul>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    5. Intellectual Property &amp; Third-Party Links
                  </h2>
                  <p>
                    The Bline brand, app design, and original platform content remain the property
                    of the platform operators. The app may link to external websites or services
                    (such as official organization portals, social media profiles, or WhatsApp); we
                    are not responsible for the content or privacy practices of third-party sites.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">6. Limitation of Liability</h2>
                  <p>
                    Bline is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
                    without warranties of uninterrupted availability or error-free listings. To the
                    fullest extent permitted by law, we are not liable for any indirect or
                    consequential damages arising from your use of the app or reliance on external
                    links or directory details.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">
                    7. Governing Law &amp; Updates
                  </h2>
                  <p>
                    These Terms &amp; Conditions are governed by and construed in accordance with
                    the laws and regulations of the Kingdom of Saudi Arabia. We may update these
                    Terms from time to time; continued use of the app after updates are published
                    constitutes acceptance of the revised Terms.
                  </p>
                </section>

                <section className="space-y-2">
                  <h2 className="text-base font-bold text-slate-900">8. Contact</h2>
                  <p>
                    For questions regarding these Terms &amp; Conditions, please contact us at{' '}
                    <a
                      href="mailto:support@bline.sa"
                      className="text-[#4F008C] font-semibold underline"
                    >
                      support@bline.sa
                    </a>
                    .
                  </p>
                </section>
              </div>
            )}
          </article>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-10 space-y-5 sm:space-y-6">
            <div className="border-b border-slate-100 pb-5 sm:pb-6">
              <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
                <LifeBuoy className="w-6 h-6 sm:w-7 sm:h-7 text-[#4F008C] shrink-0" />
                <span>Bline KSA — Support</span>
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Help with login, directory updates, digital business cards, and account deletion.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 p-5 bg-slate-50/70 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                  <Mail className="w-4 h-4 text-[#00C48C]" />
                  <span>Contact Support</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  For account assistance, directory corrections, or feedback, reach our team at:
                </p>
                <a
                  href="mailto:support@bline.sa"
                  className="inline-block text-sm font-bold text-[#4F008C] underline"
                >
                  support@bline.sa
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 p-5 bg-slate-50/70 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                  <Trash2 className="w-4 h-4 text-rose-600" />
                  <span>Account &amp; Data Deletion</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Open the Bline app, go to <strong>More → Delete Account</strong>, and confirm to
                  permanently delete your account and saved profile.
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-700 pt-2">
              <h2 className="text-base font-bold text-slate-900">Frequently Asked Questions</h2>
              <div>
                <div className="font-semibold text-slate-900">
                  How do I report incorrect contact details in the directory?
                </div>
                <p className="text-slate-600 text-xs mt-0.5">
                  Open any contact in the Directory tab and tap <strong>Report Misinformation</strong>{' '}
                  at the bottom of the contact sheet.
                </p>
              </div>
              <div>
                <div className="font-semibold text-slate-900">
                  How do I update my Digital Business Card?
                </div>
                <p className="text-slate-600 text-xs mt-0.5">
                  Tap the edit icon on your profile card on the Home screen or go to{' '}
                  <strong>More → Edit Profile</strong>.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
