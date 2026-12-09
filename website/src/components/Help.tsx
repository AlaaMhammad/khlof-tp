interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const faqs = [
    {
      question: 'كيف يمكنني طلب طباخ؟',
      answer: 'اختر نوع الطباخ المطلوب، ثم حدد التفاصيل مثل عدد الضيوف والتاريخ والوقت والعنوان. سيتم تأكيد الطلب خلال دقائق.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع نقداً فقط عند انتهاء الخدمة. جميع الأسعار تشمل ضريبة القيمة المضافة ولا توجد رسوم خفية.'
    },
    {
      question: 'هل يمكنني إلغاء الطلب؟',
      answer: 'نعم، يمكنك إلغاء الطلب مجاناً قبل 24 ساعة من موعد الطلب. الإلغاء بعد ذلك قد يترتب عليه رسوم.'
    },
    {
      question: 'هل الطباخين معتمدين؟',
      answer: 'نعم، جميع الطباخين لدينا معتمدين ولديهم خبرة عالية في مجالاتهم. نحن نتحقق من مهاراتهم والتزامهم بمعايير النظافة والسلامة.'
    },
    {
      question: 'من يوفر المكونات؟',
      answer: 'الطباخ يوفر جميع المكونات الطازجة عالية الجودة. يمكنك طلب قائمة مخصصة حسب رغبتك.'
    },
    {
      question: 'كم تستغرق الخدمة؟',
      answer: 'تعتمد المدة على نوع الطلب وعدد الضيوف. في المتوسط، تستغرق الخدمة من 2 إلى 4 ساعات شاملة التحضير والطبخ والتقديم.'
    },
    {
      question: 'هل يمكنني طلب وجبات خاصة؟',
      answer: 'نعم، يمكنك طلب وجبات مخصصة أو نظام غذائي معين (كيتو، نباتي، خالي من الجلوتين، إلخ). أضف ملاحظاتك في الطلبات الخاصة.'
    },
    {
      question: 'ما هي مناطق التغطية؟',
      answer: 'نغطي حالياً جميع أحياء الرياض. نعمل على توسيع خدماتنا لتشمل مدن أخرى قريباً.'
    },
    {
      question: 'كيف أتواصل مع الطباخ؟',
      answer: 'بعد تأكيد الطلب، ستتلقى رقم الطباخ للتواصل المباشر وتنسيق التفاصيل.'
    },
    {
      question: 'ماذا لو لم أكن راضياً عن الخدمة؟',
      answer: 'رضاك هو أولويتنا. يمكنك التواصل مع دعم العملاء مباشرة وسنعمل على حل أي مشكلة فوراً.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={onBack} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
            <span className="text-xl">→</span>
          </button>
          <h2 className="text-white flex-1">المساعدة والأسئلة الشائعة</h2>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 mb-6 text-center border border-orange-200">
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 shadow-md">
            <span className="text-3xl">❓</span>
          </div>
          <h3 className="text-gray-800 mb-2">كيف يمكننا مساعدتك؟</h3>
          <p className="text-sm text-gray-600">نحن هنا للإجابة على جميع استفساراتك</p>
        </div>

        {/* Contact Support */}
        <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-xl">📞</span>
            <span>تواصل معنا</span>
          </h3>
          <div className="space-y-3">
            <a href="mailto:support@khloftp.shop" className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors">
              <div className="bg-orange-200 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg">📧</span>
              </div>
              <div>
                <p className="text-sm text-gray-800">البريد الإلكتروني</p>
                <p className="text-xs text-gray-600">support@khloftp.shop</p>
              </div>
            </a>
            <a href="tel:+966500000000" className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors">
              <div className="bg-orange-200 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg">📱</span>
              </div>
              <div>
                <p className="text-sm text-gray-800">الهاتف</p>
                <p className="text-xs text-gray-600" dir="ltr">+966 50 000 0000</p>
              </div>
            </a>
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
              <div className="bg-orange-200 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-lg">⏰</span>
              </div>
              <div>
                <p className="text-sm text-gray-800">أوقات العمل</p>
                <p className="text-xs text-gray-600">24/7 - على مدار الساعة</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-3">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          {faqs.map((faq, index) => (
            <details key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
              <summary className="px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors flex items-center justify-between">
                <span className="text-gray-800 flex-1">{faq.question}</span>
                <span className="text-orange-600 text-xl group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-5 pb-4 pt-2 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        {/* Quick Tips */}
        <div className="mt-6 bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-5 border border-green-200">
          <div className="flex items-start gap-3 mb-3">
            <div className="bg-green-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <span className="text-lg">💡</span>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">نصائح سريعة</h4>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>احجز مبكراً لضمان توفر الطباخ المفضل لديك</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>تأكد من توفير مطبخ نظيف ومجهز</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>اذكر أي حساسية غذائية في الطلبات الخاصة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <span>قيّم تجربتك لمساعدتنا على التحسين</span>
            </li>
          </ul>
        </div>

        {/* App Info */}
        <div className="mt-6 text-center">
          <div className="inline-block bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <span className="text-3xl mb-2 block">👨‍🍳</span>
            <p className="text-sm text-gray-800 mb-1">Khlof TP</p>
            <p className="text-xs text-gray-500">الإصدار 1.0.0</p>
            <p className="text-xs text-gray-500 mt-2">khloftp.shop</p>
          </div>
        </div>
      </div>
    </div>
  );
}
