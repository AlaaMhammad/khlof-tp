interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 sticky top-0 z-10 shadow-md">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-3">
          <button onClick={onBack} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
            <span className="text-xl">→</span>
          </button>
          <h2 className="text-white flex-1">سياسة الخصوصية</h2>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-full w-20 h-20 flex items-center justify-center shadow-lg">
            <span className="text-4xl">🔒</span>
          </div>
        </div>

        {/* Last Updated */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6 text-center">
          <p className="text-sm text-gray-700">
            آخر تحديث: ديسمبر 2024
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📝</span>
              <span>المقدمة</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              نحن في Khlof TP نلتزم بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمعنا لمعلوماتك الشخصية واستخدامها وحمايتها عند استخدامك لخدماتنا في طلب الطباخين الخاصين.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📊</span>
              <span>المعلومات التي نجمعها</span>
            </h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div>
                <p className="font-medium mb-1">معلومات الحساب:</p>
                <ul className="list-disc list-inside space-y-1 mr-4 text-gray-600">
                  <li>الاسم الكامل</li>
                  <li>البريد الإلكتروني</li>
                  <li>رقم الهاتف</li>
                  <li>العنوان</li>
                </ul>
              </div>
              <div>
                <p className="font-medium mb-1">معلومات الطلبات:</p>
                <ul className="list-disc list-inside space-y-1 mr-4 text-gray-600">
                  <li>تفاصيل الطلبات (نوع الطباخ، عدد الضيوف، التاريخ، إلخ)</li>
                  <li>التفضيلات الغذائية والطلبات الخاصة</li>
                  <li>تاريخ الطلبات السابقة</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🎯</span>
              <span>كيف نستخدم معلوماتك</span>
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>تقديم خدمات طلب الطباخين الخاصين</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>معالجة وإدارة طلباتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>التواصل معك بخصوص الطلبات</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>تحسين جودة خدماتنا</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>إرسال إشعارات مهمة متعلقة بالخدمة</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🔐</span>
              <span>حماية معلوماتك</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              نحن نتخذ إجراءات أمنية صارمة لحماية معلوماتك الشخصية:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>تشفير البيانات أثناء النقل والتخزين</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>خوادم آمنة ومحمية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>وصول محدود للموظفين المصرح لهم فقط</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>مراجعة دورية للإجراءات الأمنية</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🤝</span>
              <span>مشاركة المعلومات</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط مع:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>الطباخين المعتمدين لتنفيذ طلباتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>مقدمي الخدمات التقنية للمساعدة في تشغيل التطبيق</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>السلطات القانونية إذا لزم الأمر قانوناً</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              <span>حقوقك</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              لديك الحقوق التالية فيما يتعلق بمعلوماتك الشخصية:
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>الوصول إلى معلوماتك الشخصية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>تصحيح المعلومات غير الدقيقة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>حذف معلوماتك (وفقاً للقوانين المعمول بها)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>الاعتراض على استخدام معيّن لمعلوماتك</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🍪</span>
              <span>ملفات تعريف الارتباط (Cookies)</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              نستخدم ملفات تعريف الارتباط لتحسين تجربتك في استخدام التطبيق وتذكر تفضيلاتك. يمكنك التحكم في ملفات تعريف الارتباط من خلال إعدادات المتصفح الخاص بك.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">👶</span>
              <span>خصوصية الأطفال</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              خدماتنا غير موجهة للأطفال دون سن 18 عاماً. نحن لا نجمع عن قصد معلومات شخصية من الأطفال. إذا اكتشفنا أننا جمعنا معلومات من طفل، سنحذفها فوراً.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">🔄</span>
              <span>التحديثات على السياسة</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات مهمة عبر البريد الإلكتروني أو إشعار في التطبيق. استمرار استخدامك للخدمة بعد التحديثات يعني موافقتك على السياسة المحدثة.
            </p>
          </section>

          <section className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📧</span>
              <span>اتصل بنا</span>
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا:
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-700">
                <span>📧</span>
                <a href="mailto:privacy@khloftp.shop" className="text-orange-600 hover:text-orange-700">
                  privacy@khloftp.shop
                </a>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <span>🌐</span>
                <a href="https://khloftp.shop" className="text-orange-600 hover:text-orange-700">
                  khloftp.shop
                </a>
              </div>
            </div>
          </section>

          {/* Important Notice */}
          <div className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-xl p-5">
            <div className="flex items-start gap-3">
              <div className="bg-orange-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
                <span className="text-xl">⚠️</span>
              </div>
              <div>
                <h4 className="text-gray-800 mb-2">تنويه هام</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  هذا التطبيق غير مخصص لجمع المعلومات الشخصية الحساسة. نحن نجمع فقط المعلومات الضرورية لتقديم خدمة طلب الطباخين الخاصين بشكل فعال.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
