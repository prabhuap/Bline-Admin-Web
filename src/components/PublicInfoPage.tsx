import React from 'react';
import { ShieldCheck, LifeBuoy, ArrowLeft, Mail, Trash2, AlertCircle, FileText } from 'lucide-react';

interface PublicInfoPageProps {
  page: 'privacy' | 'terms' | 'support';
  onBackToAdmin: () => void;
  onSwitchPage: (page: 'privacy' | 'terms' | 'support') => void;
}

export const PublicInfoPage: React.FC<PublicInfoPageProps> = ({
  page,
  onBackToAdmin,
  onSwitchPage,
}) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F008C] to-[#7311D4] text-white font-extrabold flex items-center justify-center text-sm shadow-xs">
              B
            </div>
            <div>
              <div className="font-extrabold text-slate-900 tracking-tight leading-none">
                Bline KSA
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {page === 'privacy'
                  ? 'Privacy Policy'
                  : page === 'terms'
                  ? 'Terms & Conditions'
                  : 'App Support'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSwitchPage('privacy')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                page === 'privacy'
                  ? 'bg-[#4F008C] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onSwitchPage('terms')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                page === 'terms'
                  ? 'bg-[#4F008C] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Terms
            </button>
            <button
              onClick={() => onSwitchPage('support')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                page === 'support'
                  ? 'bg-[#4F008C] text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Support
            </button>
            <button
              onClick={onBackToAdmin}
              className="ml-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
        {page === 'privacy' ? (
          <article className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between gap-4 flex-wrap border-b border-slate-100 pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 mb-3">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Placeholder — Update with final legal text before App Store release
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
                  <ShieldCheck className="w-7 h-7 text-[#00C48C]" />
                  <span>Bline KSA — Privacy Policy</span>
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Last Updated: December 2026
                </p>
              </div>
            </div>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">1. Overview</h2>
              <p>
                [Placeholder] This Privacy Policy explains how Bline KSA collects, uses, and
                protects personal information when you use the Bline mobile application and
                related services, in accordance with applicable Saudi Personal Data Protection Law
                (PDPL) requirements.
              </p>
            </section>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">2. Information We Collect</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Phone Number:</strong> Used for one-time password (OTP) authentication
                  via Firebase Authentication.
                </li>
                <li>
                  <strong>Digital Business Card &amp; Profile Details:</strong> Name, job title,
                  company, email, WhatsApp, website, and availability status that you optionally
                  enter and save to your account.
                </li>
                <li>
                  <strong>Misinformation Reports:</strong> Details you submit when reporting
                  inaccurate directory contact information.
                </li>
              </ul>
            </section>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">3. How We Use Information</h2>
              <p>
                [Placeholder] Your information is used solely to authenticate your account, sync
                your digital business card and availability status across your devices, and review
                directory accuracy reports. We do not sell your personal data to third parties.
              </p>
            </section>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">
                4. Data Retention &amp; Account Deletion
              </h2>
              <p>
                [Placeholder] You may permanently delete your account and associated profile data at
                any time directly inside the Bline app under{' '}
                <strong>More → Delete Account</strong>.
              </p>
            </section>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">5. Contact Us</h2>
              <p>
                [Placeholder] For privacy questions or data requests, please contact:{' '}
                <a
                  href="mailto:support@bline.sa"
                  className="text-[#4F008C] font-semibold underline"
                >
                  support@bline.sa
                </a>
                .
              </p>
            </section>
          </article>
        ) : page === 'terms' ? (
          <article className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between gap-4 flex-wrap border-b border-slate-100 pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 mb-3">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Placeholder — Update with final legal text before App Store release
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
                  <FileText className="w-7 h-7 text-[#4F008C]" />
                  <span>Bline KSA — Terms &amp; Conditions</span>
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Last Updated: December 2026
                </p>
              </div>
            </div>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
              <p>
                [Placeholder] By accessing or using the Bline KSA mobile application, you agree to
                be bound by these Terms &amp; Conditions and our Privacy Policy.
              </p>
            </section>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">2. Directory Information &amp; Accuracy</h2>
              <p>
                [Placeholder] Bline provides public contact numbers, working hours, and important
                dates for convenience. While we strive to keep directory details accurate,
                organizations may update their contact details at any time. For emergencies, always
                verify directly with official authorities.
              </p>
            </section>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">3. User Accounts &amp; Acceptable Use</h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>You are responsible for maintaining accurate details on your Digital Business Card.</li>
                <li>You agree not to submit false, abusive, or spam misinformation reports.</li>
                <li>
                  You may delete your account at any time inside the app via{' '}
                  <strong>More → Delete Account</strong>.
                </li>
              </ul>
            </section>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">4. Governing Law</h2>
              <p>
                [Placeholder] These Terms &amp; Conditions are governed by the laws and regulations
                of the Kingdom of Saudi Arabia.
              </p>
            </section>

            <section className="space-y-2 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">5. Contact</h2>
              <p>
                [Placeholder] For questions regarding these Terms, contact:{' '}
                <a
                  href="mailto:support@bline.sa"
                  className="text-[#4F008C] font-semibold underline"
                >
                  support@bline.sa
                </a>
                .
              </p>
            </section>
          </article>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-10 space-y-6">
            <div className="border-b border-slate-100 pb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
                <LifeBuoy className="w-7 h-7 text-[#4F008C]" />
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
