import React, { useState, useEffect } from 'react';
import { ShieldCheck, Globe } from 'lucide-react';

function detectInitialLang(): 'en' | 'ar' {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const lang = (params.get('lang') || '').toLowerCase();
  return lang === 'ar' ? 'ar' : 'en';
}

export const PrivacyPolicyContent: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'ar'>(detectInitialLang);
  const isAr = lang === 'ar';

  useEffect(() => {
    const onPopState = () => setLang(detectInitialLang());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const switchLang = (next: 'en' | 'ar') => {
    setLang(next);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('page', 'privacy');
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    }
  };

  return (
    <article
      dir={isAr ? 'rtl' : 'ltr'}
      className={`bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-10 space-y-5 sm:space-y-6 ${
        isAr ? 'font-cairo text-right' : 'text-left'
      }`}
    >
      {/* Header & Language Switcher */}
      <div className="flex items-start justify-between gap-3 sm:gap-4 flex-wrap border-b border-slate-100 pb-5 sm:pb-6">
        <div className="space-y-1.5 min-w-0">
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-[#00C48C] flex-shrink-0" />
            <span>{isAr ? 'سياسة الخصوصية — منصة Bline' : 'Bline — Privacy Policy'}</span>
          </h1>
          <p className="text-sm text-slate-500">
            {isAr ? 'يناير 2027' : 'January 2027'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200">
          <Globe className="w-3.5 h-3.5 text-slate-500 mx-1.5" />
          <button
            type="button"
            onClick={() => switchLang('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              lang === 'en'
                ? 'bg-[#4F008C] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => switchLang('ar')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              lang === 'ar'
                ? 'bg-[#4F008C] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            العربية
          </button>
        </div>
      </div>

      {isAr ? (
        /* ================== ARABIC VERSION ================== */
        <div className="space-y-6 text-sm text-slate-700 leading-8">
          <p className="font-bold text-slate-900">
            بسم الله الرحمن الرحيم
            <br />
            والصلاة والسلام على نبينا محمد
          </p>

          <p>
            نُحن في <strong>مؤسسة سامات</strong> (والمقيدة برقم <strong>123654987</strong> في سجلات
            وزارة التجارة بالمملكة العربية السعودية)، المطورة والمشغلة لمنصة <strong>Bline</strong>{' '}
            الرقمية على الهواتف الذكية وصفحات الويب، نولي خصوصية البيانات الشخصية للمستخدمين
            الأفراد أو جهات العمل أو الآخرين أهمية بالغة ونحرص على حمايتها. لذلك نبين في سياسة
            الخصوصية هذه البيانات الشخصية التي نجمعها ونعالجها، بالإضافة إلى توضيح الحقوق القانونية
            بموجب نظام حماية البيانات الشخصية في المملكة العربية السعودية. كما أن هذه السياسة تُعد
            جزءاً مكملاً للوثائق النظامية الأخرى الخاصة بالتسجيل و/أو استخدام المنصة. وفي حال وجود
            أي تعارض، يُعمل بالأحكام التي توفر حماية أعلى لصاحب البيانات، وفقاً لما يسمح به النظام.
          </p>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              المصطلحات المستخدمة في هذه السياسة
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50 text-slate-900">
                  <tr>
                    <th className="py-2.5 px-4 border-b border-l border-slate-200 font-bold text-right">
                      المصطلح
                    </th>
                    <th className="py-2.5 px-4 border-b border-slate-200 font-bold text-right">
                      المقصود
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-4 border-l border-slate-200 font-semibold">المنصة</td>
                    <td className="py-2.5 px-4">منصة Bline الرقمية</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-l border-slate-200 font-semibold">
                      المسجل / المسجلين
                    </td>
                    <td className="py-2.5 px-4">الأفراد أو جهات العمل المسجلين في منصة Bline الرقمية</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-l border-slate-200 font-semibold">
                      المستخدم / المستخدمين
                    </td>
                    <td className="py-2.5 px-4">الأفراد أو جهات العمل المستخدمين لمنصة Bline الرقمية</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              يسري نطاق سياسة الخصوصية هذه على ما يلي:
            </h2>
            <ul className="list-disc pr-5 space-y-1">
              <li>
                جميع المسجلين في كافة قنوات المنصة التي تشمل التطبيق على الهواتف الذكية و/أو الموقع
                الإلكتروني ومستخدمي الخدمات التي تقدمها، سواء كانوا أفراداً أو جهات عمل.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              أنواع البيانات التي نجمعها وتتم معالجتها:
            </h2>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">بيانات الحساب الأساسية</h3>
              <ul className="list-disc pr-5 space-y-1">
                <li>
                  معلومات الملف التعريفي التي تدخلها عند التسجيل أو استخدام المنصة والتي تشمل
                  (الاسم كامل، رقم الجوال، البريد الإلكتروني، المسمى الوظيفي، جهة العمل إن وجدت،
                  واللغة المفضلة للاستخدام بالإضافة إلى إعدادات المستخدم).
                </li>
              </ul>
              <p className="font-semibold text-slate-800 pt-1">
                الغرض من عملية معالجة بيانات الحساب الأساسية:
              </p>
              <ul className="list-disc pr-5 space-y-1">
                <li>
                  إنشاء الحساب في المنصة وتخصيص تجربة المستخدم (مثل اللغة والإشعارات) بالإضافة إلى
                  التواصل الإداري أو الفني عند الحاجة لذلك.
                </li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">بيانات الاستخدام التقنية</h3>
              <ul className="list-disc pr-5 space-y-1">
                <li>
                  نوع جهاز المستخدم ونظام التشغيل والمتصفح بالإضافة إلى عنوان IP وأوقات ومدة
                  الاستخدام وسجلات الأداء.
                </li>
              </ul>
              <p className="font-semibold text-slate-800 pt-1">
                الغرض من عملية معالجة بيانات الاستخدام التقنية:
              </p>
              <ul className="list-disc pr-5 space-y-1">
                <li>
                  التطوير المستمر لأداء خدمات المنصة وتحسين تجربة المستخدم، بالإضافة إلى استكشاف
                  الأخطاء أو القصور بشكل استباقي والعمل على تفاديها وإصلاحها وحمايتها من الاستخدام
                  غير المشروع. كما يشمل إعداد إحصاءات تقنية عامة. (لا تستخدم هذه البيانات أبداً
                  لأغراض الإعلانات أو تتبع نشاطك خارج المنصة).
                </li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">بيانات الدعم الفني والتواصل</h3>
              <ul className="list-disc pr-5 space-y-1">
                <li>
                  رسائل البريد الإلكتروني والطلبات والاستفسارات بالإضافة إلى البلاغات والملاحظات.
                </li>
              </ul>
              <p className="font-semibold text-slate-800 pt-1">
                الغرض من عملية معالجة بيانات الدعم الفني والتواصل:
              </p>
              <ul className="list-disc pr-5 space-y-1">
                <li>
                  تقديم الدعم التقني والفني المطلوب عند الحاجة بالإضافة إلى متابعة ومعالجة البلاغات
                  والرد على الاستفسارات.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">طرق جمع البيانات</h2>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">
                بيانات تُدخل من قبلك في المنصة عند الحالات التالية:
              </h3>
              <ul className="list-disc pr-5 space-y-1">
                <li>إنشاء الحساب أو تسجيل الدخول للمنصة أو تعديله.</li>
                <li>إدخال أو تحديث إعدادات المستخدم.</li>
                <li>التواصل مع فريق الدعم أو إرسال البلاغات أو الاستفسارات.</li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">
                بيانات تُنتج تلقائياً من استخدامك للمنصة، تشمل ما يلي:
              </h3>
              <ul className="list-disc pr-5 space-y-1">
                <li>سجلات الأداء.</li>
                <li>بيانات الاتصال التقنية.</li>
                <li>
                  إحصاءات عامة حول استخدام الخدمات أو الميزات أو الخصائص الاختيارية (استخدام هذه
                  البيانات تقتصر لمراجعة أداء الخدمة وضمان استقرارها وتطويرها المستمر، كما أننا لا
                  نستخدمها لغرض الإعلانات أو التتبع).
                </li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">
                بيانات من تكامل المنصة مع أنظمة خارجية:
              </h3>
              <p>
                قد تتم عملية معالجة البيانات اللازمة عند تفعيل التكامل من قبلك أو جهة العمل مع أنظمة
                خارجية تزود المنصة بمعلومات أخرى، وتشمل هذه البيانات ما يلي:
              </p>
              <ul className="list-disc pr-5 space-y-1">
                <li>رقم الهوية.</li>
                <li>البريد الإلكتروني.</li>
                <li>المعرّفات التقنية.</li>
                <li>معلومات الربط بين الحسابات.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">استخدام البيانات</h2>
            <p>
              يتم استخدام البيانات بما يلزم فقط لتقديم الخدمة بالشكل الأمثل دون تجاوز ما هو ضروري
              ومشروع، ويشمل الاستخدام الأغراض التالية:
            </p>
            <ul className="list-disc pr-5 space-y-1">
              <li>
                الامتثال للالتزامات النظامية في المملكة العربية السعودية وعند وجود أساس نظامي واضح
                ومحدد.
              </li>
              <li>تشغيل خدمات المنصة مثل مشاركة معلومات تواصل الأعمال أو إدارة جهات التواصل أو غيرها.</li>
              <li>إدارة هوية المستخدم وصلاحية الوصول وذلك لضمان وصول المستخدمين المصرح لهم فقط.</li>
              <li>
                تحسين التجربة العامة وتطوير الميزات بالاعتماد على تحليلات تقنية شاملة وغير مرتبطة
                بمحتوى المستخدم.
              </li>
              <li>
                حماية المنصة من الاستخدام غير المشروع ومحاولات الاختراق باستخدام بيانات تقنية وسجلات
                النظام.
              </li>
            </ul>
            <p className="font-semibold text-slate-800">
              (لا نستخدم البيانات مطلقاً لأغراض تسويقية).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              مشاركة البيانات مع أطراف ثالثة:
            </h2>
            <p>لا تتم مشاركة بيانات المستخدم مع الآخرين إلا في الحدود التالية:</p>
            <ul className="list-disc pr-5 space-y-1">
              <li>
                مزودو الخدمات التقنية اللازمة لتشغيل المنصة مثل الاستضافة السحابية أو تفعيل رسائل
                التحقق النصية (OTP) أو خدمات التحليلات التقنية مع وجود اتفاقيات تعهّد ملزمة بمعالجة
                البيانات مع الحفاظ على سريتها.
              </li>
              <li>عند وجود طلب صريح من جهة حكومية داخل المملكة العربية السعودية مثل أمر قضائي أو نظامي.</li>
              <li>عند وجود طلب صريح وموثق من قبل المستخدم لمشاركة البيانات.</li>
            </ul>
            <p className="font-semibold text-slate-800">
              (لا نقوم ببيع البيانات أو تأجيرها أو استخدامها لأغراض تسويقية مستقلة).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">ملفات تعريف الارتباط (Cookies):</h2>
            <p>
              من الممكن أن يتم استخدام ملفات تعريف الارتباط أو التقنيات المشابهة، كما أن للمستخدم
              إمكانية التحكم في إعدادات ملفات تعريف الارتباط من خلال إعدادات المتصفح أو الجهاز، مع
              العلم أن تعطيل بعض ملفات تعريف الارتباط قد يؤثر على عمل بعض أجزاء الخدمة. يتم الاستخدام
              للأغراض التالية:
            </p>
            <ul className="list-disc pr-5 space-y-1">
              <li>المحافظة على جلسة تسجيل دخول المستخدم في المنصة.</li>
              <li>تذكر تفضيلات المستخدم على سبيل المثال لا الحصر اللغة.</li>
              <li>قياس الأداء وتحليل الأخطاء وتحسين الاستقرار.</li>
            </ul>
            <p className="font-semibold text-slate-800">
              (لا تستخدم ملفات تعريف الارتباط لأغراض الإعلانات أو لتتبع نشاط المستخدم في منصات رقمية
              أو مواقع إلكترونية أخرى).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">أماكن التخزين ومعالجة البيانات:</h2>
            <p>
              يتم تخزين ومعالجة البيانات بالكامل في خوادم داخل المملكة العربية السعودية وذلك عبر
              مزودي خدمات استضافة سحابية معتمدين ومرخصين بما يتوافق مع متطلبات نظام حماية البيانات
              الشخصية ولوائحه التنفيذية. كما أنه لا يتم نقل بيانات المستخدمين إلى خارج المملكة العربية
              السعودية، حيث إن جميع الخدمات يتم تشغيلها ومعالجة البيانات ضمن بنية محلية لضمان أعلى
              معايير الأمان والامتثال. وتطبق عدة إجراءات حماية تشمل ما يلي:
            </p>
            <ul className="list-disc pr-5 space-y-1">
              <li>التشفير أثناء النقل والتخزين للبيانات.</li>
              <li>التحكم الدقيق في صلاحيات الوصول.</li>
              <li>أنظمة مراقبة وحماية متقدمة.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">أمن المعلومات والبيانات:</h2>
            <p>
              نعمل على توفير أعلى مستويات الأمان للمعلومات والبيانات الممكنة، وتهدف هذه الإجراءات
              إلى توفير حماية المعلومات والبيانات من الوصول غير المصرح به أو فقدها أو التعديل غير
              المشروع بما يتناسب مع طبيعة الخدمة ومعايير الأمان المعتمدة داخل المملكة. إلا أنه ورغم
              ذلك لا يمكن لأي نظام تقنية أو منصة رقمية أن يضمن حماية مطلقة لذلك ينصح المستخدم باتخاذ
              احتياطاته الخاصة. تشمل هذه الإجراءات ما يلي:
            </p>
            <ul className="list-disc pr-5 space-y-1">
              <li>استخدام تقنيات تشفير آمنة ومعتمدة أثناء نقل وتخزين المعلومات والبيانات.</li>
              <li>تطبيق ضوابط دقيقة للتحكم في الوصول والصلاحيات.</li>
              <li>النسخ الاحتياطي الدوري.</li>
              <li>اختبارات وتقييمات أمنية منتظمة.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">الاحتفاظ بالبيانات:</h2>
            <p>تحتفظ المنصة بالبيانات بالقدر اللازم والمشروع لتشغيل الخدمة على النحو التالي:</p>
            <ul className="list-disc pr-5 space-y-1">
              <li>
                طوال فترة سريان العلاقة التعاقدية أو استخدام الحساب في المنصة، وفي حالة انتهاء
                الاستخدام يتم حفظ البيانات لفترة محدودة لا تتجاوز 90 يوماً من تاريخ إغلاق الحساب أو
                اكتمال طلب الحذف، ويتم ذلك وفق المتطلبات النظامية واللوائح المعمول بها بالإضافة إلى
                احتياجات الأمن والتدقيق والنسخ الاحتياطي.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              حقوق المستخدم (صاحب البيانات):
            </h2>
            <p>
              وفقاً لنظام حماية البيانات الشخصية ولوائحه التنفيذية في المملكة العربية السعودية، يحق
              للمستخدم ما يلي:
            </p>
            <ul className="list-disc pr-5 space-y-1">
              <li>طلب الاطلاع على بعض بيانات الشخصية للمستخدم المعني التي نحتفظ بها.</li>
              <li>طلب تصحيح البيانات غير الدقيقة أو غير المكتملة.</li>
              <li>
                طلب حذف البيانات في الحالات التي يسمح بها النظام مع عدم وجود حاجة للاستمرار في
                الاحتفاظ بها.
              </li>
              <li>
                طلب تقييد المعالجة أو إيقافها في الحالات التي يسمح بها النظام وعدم تعطل أو تأثر
                تشغيل المنصة.
              </li>
              <li>
                تقديم شكوى إلى الجهة المختصة (هيئة حماية البيانات الشخصية) عند الاعتقاد بوجود إخلال
                بحقوق المستخدم.
              </li>
              <li>التواصل معنا عبر قنوات التواصل الموضحة في هذه السياسة.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">مسؤوليات المستخدم:</h2>
            <p>يعتبر المستخدم المتحكم الرئيسي في البيانات التي يتم إدخالها في المنصة ويتحمل المسؤوليات التالية:</p>
            <ul className="list-disc pr-5 space-y-1">
              <li>الالتزام بسياسة الخصوصية هذه وشروط الاستخدام.</li>
              <li>ضبط الصلاحيات الداخلية وإدارة الحساب.</li>
              <li>عدم إدخال بيانات غير نظامية أو غير مخول بمعالجتها.</li>
              <li>عدم السماح للآخرين باستخدام الحساب الخاص بالمستخدم المعني وعدم مشاركة بيانات الدخول.</li>
              <li>احترام خصوصية المستخدمين الآخرين.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              الذكاء الاصطناعي والمعالجة الآلية:
            </h2>
            <p>من الممكن أن يتم استخدام المنصة لخوارزميات ومعالجة آلية لتحسين تجربة الاستخدام، مثل:</p>
            <ul className="list-disc pr-5 space-y-1">
              <li>تحسين ترتيب المحتوى داخل المنصة.</li>
              <li>اقتراح ميزات وخصائص تناسب استخدام المستخدم للمنصة.</li>
              <li>تحسين الأداء والاستجابة بشكل عام.</li>
            </ul>
            <p>
              (تقتصر أي معالجة آلية على ما يلزم لتشغيل الخدمة وتحسينها داخلياً، وبما يتوافق مع
              الأنظمة المطبقة في المملكة العربية السعودية كما أنها لا تستخدم بيانات شخصية لتدريب
              نماذج ذكاء اصطناعي خارجية).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">حدود الضمان والمسؤولية:</h2>
            <p>
              نبذل جهداً معقولاً ومعتاداً تجارياً لتأمين البيانات والامتثال للأنظمة، إلا أن ذلك لا
              يُعد ضماناً مطلقاً ضد وقوع حوادث أمنية أو أعطال تقنية قد تكون خارج السيطرة المعقولة.
              لذا، لا نتحمل أي مسؤولية عن أي خسائر، أو أضرار مباشرة أو غير مباشرة، أو عرضية أو تبعية
              أو خاصة تنتج عن:
            </p>
            <ul className="list-disc pr-5 space-y-1">
              <li>أي أعطال تقنية أو مشكلات في الخوادم أو شبكات الإنترنت.</li>
              <li>أي وصول غير مصرح به إلى محتوى المستخدم.</li>
              <li>أي تصرف للمستخدم يخالف القوانين أو هذه السياسة.</li>
              <li>أي محتوى يقوم المستخدم بإرساله أو تخزينه أو مشاركته من خلال المنصة.</li>
            </ul>
            <p>
              (حدود مسؤوليتنا عن أي ضرر ناتج عن الإخلال بهذه السياسة أو إجراءات المعالجة للأحكام
              المنصوص عليها في شروط الاستخدام، بما في ذلك القيود الواردة فيها، وبالحد الذي يسمح به
              النظام المعمول به في المملكة العربية السعودية).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">التعويض:</h2>
            <p>
              إلى الحد الذي يسمح به النظام، تُقرأ أحكام التعويض الواردة في شروط الاستخدام مع هذه
              السياسة كوحدة واحدة، وتُطبق على أي مطالبات تنشأ عن:
            </p>
            <ul className="list-disc pr-5 space-y-1">
              <li>استخدام الخدمة بالمخالفة لهذه السياسة.</li>
              <li>إدخال بيانات غير نظامية أو غير مخوّل بمعالجتها.</li>
              <li>أو مخالفة الأنظمة المتعلقة بحماية البيانات الشخصية من قبل المستخدم.</li>
              <li>أي إساءة استخدام للمنصة، أو محاولة اختراق، أو تعطيل، أو التلاعب بالأنظمة.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">التعديلات على سياسة الخصوصية:</h2>
            <p>من الممكن أن يتم تحديث هذه السياسة من وقت لآخر لتعكس ما يلي:</p>
            <ul className="list-disc pr-5 space-y-1">
              <li>تغييرات نظامية أو تنظيمية.</li>
              <li>تحديثات تقنية أو فنية في المنصة.</li>
              <li>تحسينات تؤثر على تجربة الاستخدام.</li>
            </ul>
            <p>
              (في حال إجراء تعديلات جوهرية، سيتم إشعارك عبر المنصة أو البريد الإلكتروني لضمان
              الشفافية، كما أن الاستمرار في الاستخدام بعد تاريخ التعدل تُعد موافقة على النسخة المحدّثة
              من السياسة. وإذا لم توافق، يمكن إيقاف استخدام المنصة وطلب إغلاق الحساب في المنصة).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">القانون الحاكم وتسوية النزاعات:</h2>
            <p>
              تخضع هذه السياسة وتُفسر وفقاً لأحكام الأنظمة المعمول بها في المملكة العربية السعودية،
              وفي حال وجود أي نزاع فإنه تُحال جميع النزاعات إلى التحكيم وفقاً لنظام التحكيم السعودي.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">التواصل:</h2>
            <p>
              للاستفسارات أو الطلبات المتعلقة بهذه السياسة أو بممارسة حقوقك، يمكن التواصل عبر
              القنوات التالية:
            </p>
            <ul className="list-disc pr-5 space-y-1">
              <li>
                <a
                  href="mailto:Support@Bline.sa"
                  dir="ltr"
                  className="text-[#4F008C] font-semibold underline"
                >
                  Support@Bline.sa
                </a>
              </li>
            </ul>
          </section>
        </div>
      ) : (
        /* ================== ENGLISH VERSION ================== */
        <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
          <p className="font-bold text-slate-900">
            In the Name of God, the Most Gracious, the Most Merciful
            <br />
            Peace and blessings be upon our Prophet Muhammad
          </p>

          <p>
            At <strong>Samat Establishment</strong> (Commercial Registration No.{' '}
            <strong>123654987</strong> with the Ministry of Commerce in the Kingdom of Saudi
            Arabia), the developer and operator of the <strong>Bline</strong> digital platform on
            smartphones and web pages, we attach utmost importance to the privacy of the personal
            data of individual users, business entities, and others, and are committed to protecting
            it. Accordingly, this Privacy Policy explains the personal data we collect and process,
            as well as your legal rights under the Personal Data Protection Law (PDPL) in the
            Kingdom of Saudi Arabia. This Policy forms an integral part of the other legal documents
            governing registration and/or use of the Platform. In the event of any conflict, the
            provisions that provide a higher level of protection to the data subject shall prevail,
            to the extent permitted by law.
          </p>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Definitions Used in This Policy
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50 text-slate-900">
                  <tr>
                    <th className="py-2.5 px-4 border-b border-r border-slate-200 font-bold text-left">
                      Term
                    </th>
                    <th className="py-2.5 px-4 border-b border-slate-200 font-bold text-left">
                      Meaning
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200 font-semibold">
                      Platform
                    </td>
                    <td className="py-2.5 px-4">The Bline Digital Platform</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200 font-semibold">
                      Registrant / Registrants
                    </td>
                    <td className="py-2.5 px-4">
                      Individuals or business entities registered on the Bline Digital Platform
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 border-r border-slate-200 font-semibold">
                      User / Users
                    </td>
                    <td className="py-2.5 px-4">
                      Individuals or business entities using the Bline Digital Platform
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Scope of This Privacy Policy
            </h2>
            <p>This Privacy Policy applies to the following:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                All registrants across all Platform channels, including the smartphone application
                and/or website, and all users of its services, whether individuals or business
                entities.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              Types of Data We Collect and Process
            </h2>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">Basic Account Data</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Profile information you enter when registering or using the Platform, including
                  your full name, mobile number, email address, job title, organization/employer (if
                  applicable), preferred language, and user settings.
                </li>
              </ul>
              <p className="font-semibold text-slate-800 pt-1">
                Purpose of processing basic account data:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Creating your Platform account, personalizing the user experience (such as
                  language and notifications), and administrative or technical communication when
                  necessary.
                </li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">Technical Usage Data</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Device type, operating system, browser, IP address, usage timestamps and duration,
                  and performance logs.
                </li>
              </ul>
              <p className="font-semibold text-slate-800 pt-1">
                Purpose of processing technical usage data:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Continuously improving Platform performance and user experience, proactively
                  detecting, preventing, and fixing errors or defects, and protecting against
                  unauthorized use. This also includes generating general technical statistics.
                  (This data is never used for advertising or tracking your activity outside the
                  Platform.)
                </li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">
                Technical Support and Communication Data
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Emails, requests, inquiries, reports, and feedback.</li>
              </ul>
              <p className="font-semibold text-slate-800 pt-1">
                Purpose of processing technical support and communication data:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Providing required technical support when needed, following up on and resolving
                  reports, and responding to inquiries.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">Methods of Data Collection</h2>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">
                Data provided directly by you on the Platform in the following cases:
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Creating, signing into, or editing your Platform account.</li>
                <li>Entering or updating user settings.</li>
                <li>Contacting support or submitting reports or inquiries.</li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">
                Data generated automatically from your use of the Platform, including:
              </h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Performance logs.</li>
                <li>Technical connection data.</li>
                <li>
                  General statistics regarding use of services, features, or optional options
                  (limited strictly to reviewing service performance, ensuring stability, and
                  continuous improvement; never used for advertising or tracking).
                </li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-slate-900">
                Data from integrations with external systems:
              </h3>
              <p>
                Necessary data processing may occur when you or your organization enable
                integrations with external systems that provide additional information to the
                Platform, including:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>ID number.</li>
                <li>Email address.</li>
                <li>Technical identifiers.</li>
                <li>Account-linking information.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">Use of Data</h2>
            <p>
              Data is used solely as necessary to deliver the service optimally without exceeding
              what is essential and lawful, including for the following purposes:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Complying with legal obligations in the Kingdom of Saudi Arabia where a clear and
                specific legal basis exists.
              </li>
              <li>
                Operating Platform services such as sharing business contact details or managing
                contacts.
              </li>
              <li>
                Managing user identity and access permissions to ensure only authorized users gain
                access.
              </li>
              <li>
                Improving the overall experience and developing features based on aggregate
                technical analytics not linked to user content.
              </li>
              <li>
                Protecting the Platform against unlawful use and intrusion attempts using technical
                data and system logs.
              </li>
            </ul>
            <p className="font-semibold text-slate-800">
              (We never use your data for marketing purposes.)
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Sharing Data with Third Parties
            </h2>
            <p>User data is not shared with third parties except within the following limits:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Technical service providers necessary to operate the Platform, such as cloud
                hosting, SMS one-time password (OTP) verification, or technical analytics services,
                bound by data-processing and confidentiality agreements.
              </li>
              <li>
                Upon an explicit request from a government authority within the Kingdom of Saudi
                Arabia, such as a judicial or regulatory order.
              </li>
              <li>Upon an explicit and documented request by the user to share their data.</li>
            </ul>
            <p className="font-semibold text-slate-800">
              (We do not sell, rent, or use data for independent marketing purposes.)
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">Cookies</h2>
            <p>
              Cookies or similar technologies may be used. Users can manage cookie settings through
              their browser or device settings; please note that disabling certain cookies may
              affect the functionality of some parts of the service. Cookies are used for the
              following purposes:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Maintaining your signed-in session on the Platform.</li>
              <li>Remembering user preferences, including but not limited to language.</li>
              <li>Measuring performance, analyzing errors, and improving stability.</li>
            </ul>
            <p className="font-semibold text-slate-800">
              (Cookies are not used for advertising or to track user activity across other digital
              platforms or websites.)
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Data Storage and Processing Locations
            </h2>
            <p>
              All data is stored and processed on servers within the Kingdom of Saudi Arabia through
              certified and licensed cloud hosting providers in compliance with the Personal Data
              Protection Law (PDPL) and its implementing regulations. User data is not transferred
              outside the Kingdom of Saudi Arabia, as all services are operated and processed within
              local infrastructure to ensure the highest standards of security and compliance.
              Protection measures include:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Encryption of data in transit and at rest.</li>
              <li>Strict access control and permissions.</li>
              <li>Advanced monitoring and protection systems.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Information and Data Security
            </h2>
            <p>
              We work to provide the highest feasible level of security for information and data,
              aiming to protect against unauthorized access, loss, or unlawful modification
              commensurate with the nature of the service and approved security standards within the
              Kingdom. Nevertheless, no technical system or digital platform can guarantee absolute
              security, and users are advised to take their own precautions. Security measures
              include:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Approved, secure encryption technologies during transfer and storage.</li>
              <li>Strict access control and permission policies.</li>
              <li>Periodic backups.</li>
              <li>Regular security testing and assessments.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">Data Retention</h2>
            <p>
              The Platform retains data only as necessary and lawful to operate the service, as
              follows:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                For the duration of the contractual relationship or active account use on the
                Platform. Upon termination of use, data is retained for a limited period not
                exceeding 90 days from the date of account closure or completion of a deletion
                request, in accordance with applicable laws and regulations as well as security,
                audit, and backup requirements.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              User Rights (Data Subject Rights)
            </h2>
            <p>
              In accordance with the Personal Data Protection Law (PDPL) and its implementing
              regulations in the Kingdom of Saudi Arabia, users have the right to:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Request access to their personal data held by us.</li>
              <li>Request correction of inaccurate or incomplete data.</li>
              <li>
                Request deletion of data where permitted by law and where there is no continuing need
                to retain it.
              </li>
              <li>
                Request restriction or cessation of processing where permitted by law, provided it
                does not disrupt Platform operations.
              </li>
              <li>
                Submit a complaint to the competent authority (the Personal Data Protection
                Authority / SDAIA) if you believe your rights have been violated.
              </li>
              <li>Contact us through the communication channels listed in this Policy.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">User Responsibilities</h2>
            <p>
              The user is primarily responsible for the data entered into the Platform and bears the
              following responsibilities:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Complying with this Privacy Policy and the Terms of Use.</li>
              <li>Managing internal permissions and their account.</li>
              <li>Not entering unlawful data or data they are not authorized to process.</li>
              <li>
                Not allowing others to use their account and not sharing login credentials.
              </li>
              <li>Respecting the privacy of other users.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Artificial Intelligence and Automated Processing
            </h2>
            <p>
              The Platform may use algorithms and automated processing to enhance the user
              experience, such as:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Improving content ordering within the Platform.</li>
              <li>Suggesting features and capabilities suited to the user&apos;s usage.</li>
              <li>Improving overall performance and responsiveness.</li>
            </ul>
            <p>
              (Any automated processing is limited to what is necessary to operate and improve the
              service internally in compliance with applicable laws in the Kingdom of Saudi Arabia,
              and personal data is never used to train external artificial intelligence models.)
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Disclaimer of Warranty and Limitation of Liability
            </h2>
            <p>
              We exert reasonable, commercially customary effort to secure data and comply with
              regulations; however, this does not constitute an absolute guarantee against security
              incidents or technical failures beyond reasonable control. Accordingly, we accept no
              liability for any losses or direct, indirect, incidental, consequential, or special
              damages resulting from:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Technical failures or issues with servers or internet networks.</li>
              <li>Unauthorized access to user content.</li>
              <li>Any user action that violates applicable laws or this Policy.</li>
              <li>Any content submitted, stored, or shared by the user through the Platform.</li>
            </ul>
            <p>
              (Our liability for any damage resulting from breach of this Policy or processing
              measures is governed by the Terms of Use, including the limitations set forth therein,
              to the extent permitted by applicable law in the Kingdom of Saudi Arabia.)
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">Indemnification</h2>
            <p>
              To the extent permitted by law, the indemnification provisions in the Terms of Use are
              read together with this Policy as a single instrument and apply to any claims arising
              from:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Use of the service in violation of this Policy.</li>
              <li>Submitting unlawful data or data the user is not authorized to process.</li>
              <li>Violation of laws relating to personal data protection by the user.</li>
              <li>
                Any misuse of the Platform, or any attempt to hack, disrupt, or manipulate its
                systems.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Amendments to This Privacy Policy
            </h2>
            <p>This Policy may be updated from time to time to reflect:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Legal or regulatory changes.</li>
              <li>Technical updates to the Platform.</li>
              <li>Improvements affecting the user experience.</li>
            </ul>
            <p>
              (In the event of material changes, you will be notified via the Platform or email to
              ensure transparency. Continued use after the effective date of an amendment
              constitutes acceptance of the updated Policy. If you do not agree, you may stop using
              the Platform and request account closure.)
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Governing Law and Dispute Resolution
            </h2>
            <p>
              This Policy is governed by and construed in accordance with the laws applicable in the
              Kingdom of Saudi Arabia. In the event of any dispute, all disputes shall be referred
              to arbitration in accordance with the Saudi Arbitration Law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">Contact</h2>
            <p>
              For inquiries or requests relating to this Policy or to exercise your rights, you may
              contact us via the following channel:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <a
                  href="mailto:Support@Bline.sa"
                  className="text-[#4F008C] font-semibold underline"
                >
                  Support@Bline.sa
                </a>
              </li>
            </ul>
          </section>
        </div>
      )}
    </article>
  );
};
