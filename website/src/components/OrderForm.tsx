import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    numberOfGuests: 4,
    mealType: '',
    specialRequests: '',
    ingredients: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'arabic-chef' ? 'طباخ عربي' : 
    serviceType === 'international-chef' ? 'طباخ عالمي' : 
    serviceType === 'pastry-chef' ? 'طباخ حلويات' :
    serviceType === 'bbq-chef' ? 'طباخ شواء' :
    'طباخ صحي';

  const serviceIcon = 
    serviceType === 'arabic-chef' ? '🍖' : 
    serviceType === 'international-chef' ? '🌍' : 
    serviceType === 'pastry-chef' ? '🍰' :
    serviceType === 'bbq-chef' ? '🔥' :
    '🥗';

  const mealTypes = ['إفطار', 'غداء', 'عشاء', 'حلويات', 'مناسبة خاصة'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    // السعر الأساسي حسب نوع الطباخ
    if (serviceType === 'arabic-chef') {
      basePrice = formData.numberOfGuests <= 5 ? 350 : 
                  formData.numberOfGuests <= 10 ? 450 : 550;
    } else if (serviceType === 'international-chef') {
      basePrice = formData.numberOfGuests <= 5 ? 450 : 
                  formData.numberOfGuests <= 10 ? 550 : 650;
    } else if (serviceType === 'pastry-chef') {
      basePrice = formData.numberOfGuests <= 5 ? 250 : 
                  formData.numberOfGuests <= 10 ? 320 : 400;
    } else if (serviceType === 'bbq-chef') {
      basePrice = formData.numberOfGuests <= 5 ? 300 : 
                  formData.numberOfGuests <= 10 ? 380 : 480;
    } else if (serviceType === 'healthy-chef') {
      basePrice = formData.numberOfGuests <= 5 ? 280 : 
                  formData.numberOfGuests <= 10 ? 350 : 450;
    }
    
    setFormData({ ...formData, price: Math.round(basePrice) });
  };

  // حساب السعر عند تغيير عدد الضيوف
  useEffect(() => {
    if (formData.numberOfGuests > 0) {
      calculatePrice();
    }
  }, [formData.numberOfGuests, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.address || !formData.mealType) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.numberOfGuests < 1) {
      alert('يجب أن يكون عدد الضيوف على الأقل 1');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      details: formData.details || `${serviceName} - ${formData.mealType} - ${formData.numberOfGuests} ضيف`,
      numberOfGuests: formData.numberOfGuests,
      mealType: formData.mealType,
      specialRequests: formData.specialRequests,
      ingredients: formData.ingredients,
      price: formData.price
    });
  };

  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2">
        <button
          onClick={onCancel}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>→</span>
          رجوع
        </button>
        
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl w-16 h-16 flex items-center justify-center">
            <span className="text-4xl">{serviceIcon}</span>
          </div>
          <div>
            <h2 className="text-gray-800">{serviceName}</h2>
            <p className="text-gray-600 text-sm">املأ تفاصيل الطلب</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* عدد الضيوف */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">عدد الضيوف *</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, numberOfGuests: Math.max(1, formData.numberOfGuests - 1) })}
              className="w-12 h-12 bg-orange-100 hover:bg-orange-200 rounded-xl flex items-center justify-center transition-colors text-orange-700"
            >
              <span className="text-xl">-</span>
            </button>
            <input
              type="number"
              min="1"
              required
              value={formData.numberOfGuests}
              onChange={(e) => setFormData({ ...formData, numberOfGuests: parseInt(e.target.value) || 1 })}
              className="flex-1 text-center bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none text-lg"
            />
            <button
              type="button"
              onClick={() => setFormData({ ...formData, numberOfGuests: formData.numberOfGuests + 1 })}
              className="w-12 h-12 bg-orange-100 hover:bg-orange-200 rounded-xl flex items-center justify-center transition-colors text-orange-700"
            >
              <span className="text-xl">+</span>
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">👥 عدد الأشخاص المتوقعين للوجبة</p>
        </div>

        {/* نوع الوجبة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">نوع الوجبة *</label>
          <select
            required
            value={formData.mealType}
            onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none"
          >
            <option value="">اختر نوع الوجبة</option>
            {mealTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* التاريخ والوقت */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">📅 التاريخ *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">⏰ الوقت *</label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        {/* العنوان */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">📍 العنوان *</label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="مثال: حي النرجس، الرياض"
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none"
          />
        </div>

        {/* المكونات المفضلة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">🍽️ المكونات المفضلة (اختياري)</label>
          <textarea
            value={formData.ingredients}
            onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
            placeholder="مثال: كبسة لحم، سلطات، شوربة، حلى..."
            rows={2}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none resize-none"
          />
        </div>

        {/* طلبات خاصة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">📝 طلبات خاصة (اختياري)</label>
          <textarea
            value={formData.specialRequests}
            onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
            placeholder="مثال: بدون بهارات حارة، نظام كيتو، لدينا أطفال، حساسية من المكسرات..."
            rows={3}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-orange-500 focus:outline-none resize-none"
          />
        </div>

        {/* ملخص السعر */}
        {formData.price > 0 && (
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-200 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💰</span>
              <h3 className="text-gray-800">ملخص الطلب</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">عدد الضيوف:</span>
                <span className="text-gray-800 font-medium">{formData.numberOfGuests} ضيف</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">نوع الطباخ:</span>
                <span className="text-gray-800 font-medium">{serviceName}</span>
              </div>
              {formData.mealType && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700">نوع الوجبة:</span>
                  <span className="text-gray-800 font-medium">{formData.mealType}</span>
                </div>
              )}
              <div className="border-t-2 border-orange-300 pt-3 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-800">الإجمالي:</span>
                  <span className="text-orange-700 text-2xl font-medium">{formData.price} ر.س</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2 bg-white/50 rounded-lg p-2">
                * السعر يشمل: خدمة الطباخ، المكونات الطازجة، الأدوات والمعدات، والنظافة
              </p>
            </div>
          </div>
        )}

        {/* أزرار الإجراءات */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={!formData.mealType || formData.price === 0}
            className={`flex-1 rounded-xl py-4 transition-all ${
              formData.mealType && formData.price > 0
                ? 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            تأكيد الطلب
          </button>
        </div>

        {/* ملاحظة الدفع */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">💳</span>
            <div>
              <p className="text-sm text-gray-700">
                <strong>طريقة الدفع:</strong> نقداً بعد انتهاء الخدمة
              </p>
              <p className="text-xs text-gray-600 mt-1">
                الدفع للطباخ مباشرة بعد الانتهاء من إعداد الوجبة وتقديمها
              </p>
            </div>
          </div>
        </div>

        {/* معلومة إضافية */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">ℹ️</span>
            <div>
              <p className="text-sm text-gray-700 mb-1">
                <strong>يرجى التأكد من:</strong>
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• توفير مطبخ نظيف ومجهز</li>
                <li>• ذكر أي حساسية غذائية</li>
                <li>• الحجز قبل 24 ساعة على الأقل</li>
              </ul>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
