import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services: { type: ServiceType; name: string; icon: string; description: string; color: string }[] = [
    {
      type: 'arabic-chef',
      name: 'طباخ عربي',
      icon: '🍖',
      description: 'أطباق عربية تقليدية وأصيلة',
      color: 'from-amber-500 to-orange-600'
    },
    {
      type: 'international-chef',
      name: 'طباخ عالمي',
      icon: '🌍',
      description: 'مطابخ عالمية متنوعة',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      type: 'pastry-chef',
      name: 'طباخ حلويات',
      icon: '🍰',
      description: 'حلويات شرقية وغربية فاخرة',
      color: 'from-pink-500 to-rose-600'
    },
    {
      type: 'bbq-chef',
      name: 'طباخ شواء',
      icon: '🔥',
      description: 'مشاوي لذيذة ومتنوعة',
      color: 'from-red-500 to-orange-600'
    },
    {
      type: 'healthy-chef',
      name: 'طباخ صحي',
      icon: '🥗',
      description: 'وجبات صحية ومتوازنة',
      color: 'from-green-500 to-teal-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="inline-block bg-gradient-to-br from-orange-500 to-red-600 rounded-full p-4 mb-4 shadow-lg">
          <span className="text-5xl">👨‍🍳</span>
        </div>
        <h2 className="text-gray-800 mb-2">اختر نوع الطباخ</h2>
        <p className="text-gray-600 text-sm">حدد نوع المطبخ المفضل لديك</p>
      </div>

      {/* Services Grid */}
      <div className="space-y-4 max-w-md mx-auto">
        {services.map((service) => (
          <button
            key={service.type}
            onClick={() => onSelectService(service.type)}
            className="w-full group"
          >
            <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-orange-200 active:scale-98">
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className={`bg-gradient-to-br ${service.color} rounded-2xl w-16 h-16 flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl filter drop-shadow-sm">{service.icon}</span>
                </div>
                
                {/* Content */}
                <div className="flex-1 text-right">
                  <h3 className="text-gray-800 mb-1 group-hover:text-orange-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-orange-600">⭐ 4.8</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">متوفر الآن</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-orange-100 group-hover:bg-orange-200 flex items-center justify-center transition-colors">
                    <span className="text-orange-600">←</span>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Info Box */}
      <div className="mt-6 max-w-md mx-auto bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-5 border border-orange-200">
        <div className="flex items-start gap-3">
          <div className="bg-orange-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">💡</span>
          </div>
          <div>
            <h4 className="text-gray-800 mb-2">معلومة مهمة</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>جميع الطباخين معتمدين ومؤهلين</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>يمكنك طلب قائمة مخصصة حسب رغبتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>المكونات عالية الجودة مضمونة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600 mt-0.5">•</span>
                <span>الدفع نقداً بعد انتهاء الخدمة</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Popular Combinations */}
      <div className="mt-6 max-w-md mx-auto">
        <h3 className="text-gray-800 mb-3 text-center">توصيات المناسبات</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🎉</span>
            <p className="text-xs text-gray-800 mb-0.5">حفلات العائلة</p>
            <p className="text-xs text-gray-500">طباخ عربي</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">💼</span>
            <p className="text-xs text-gray-800 mb-0.5">اجتماعات العمل</p>
            <p className="text-xs text-gray-500">طباخ عالمي</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🎂</span>
            <p className="text-xs text-gray-800 mb-0.5">أعياد الميلاد</p>
            <p className="text-xs text-gray-500">طباخ حلويات</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🏕️</span>
            <p className="text-xs text-gray-800 mb-0.5">رحلات البر</p>
            <p className="text-xs text-gray-500">طباخ شواء</p>
          </div>
        </div>
      </div>
    </div>
  );
}
