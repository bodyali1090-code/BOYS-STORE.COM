import { OrderData } from './CheckoutFlow';

interface OrderDetailsProps {
  orderData: OrderData;
  updateOrderData: (updates: Partial<OrderData>) => void;
  onComplete: () => void;
}

export default function OrderDetails({ orderData, updateOrderData, onComplete }: OrderDetailsProps) {
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      email: '',
      password: ''
    };

    if (!orderData.email) {
      newErrors.email = 'يرجى إدخال البريد الإلكتروني';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(orderData.email)) {
      newErrors.email = 'يرجى إدخال بريد إلكتروني صحيح';
      isValid = false;
    }

    if (!orderData.password) {
      newErrors.password = 'يرجى إدخال كلمة المرور';
      isValid = false;
    } else if (orderData.password.length < 6) {
      newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onComplete();
    }
  };

  return (
    <div className="py-8">
      <h3 className="text-xl font-bold mb-6">بيانات حساب PlayStation</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="form-label" htmlFor="email">
            البريد الإلكتروني لحساب PlayStation
          </label>
          <input
            type="email"
            id="email"
            className={`form-input ${errors.email ? 'border-red-500' : ''}`}
            value={orderData.email}
            onChange={(e) => updateOrderData({ email: e.target.value })}
            placeholder="example@playstation.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div className="mb-6">
          <label className="form-label" htmlFor="password">
            كلمة مرور حساب PlayStation
          </label>
          <input
            type="password"
            id="password"
            className={`form-input ${errors.password ? 'border-red-500' : ''}`}
            value={orderData.password}
            onChange={(e) => updateOrderData({ password: e.target.value })}
            placeholder="أدخل كلمة المرور"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <div className="mb-6">
          <label className="form-label">اختر نسخة اللعبة</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="gameVersion"
                value="PS4"
                checked={orderData.gameVersion === 'PS4'}
                onChange={(e) => updateOrderData({ gameVersion: e.target.value as 'PS4' | 'PS5' | 'PS5 Enhanced' })}
                className="ml-2"
              />
              <span>PS4</span>
            </label>
            <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="gameVersion"
                value="PS5"
                checked={orderData.gameVersion === 'PS5'}
                onChange={(e) => updateOrderData({ gameVersion: e.target.value as 'PS4' | 'PS5' | 'PS5 Enhanced' })}
                className="ml-2"
              />
              <span>PS5</span>
            </label>
            <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="gameVersion"
                value="PS5 Enhanced"
                checked={orderData.gameVersion === 'PS5 Enhanced'}
                onChange={(e) => updateOrderData({ gameVersion: e.target.value as 'PS4' | 'PS5' | 'PS5 Enhanced' })}
                className="ml-2"
              />
              <span>PS5 Enhanced</span>
            </label>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
            <strong>ملاحظة:</strong> بياناتك يتم تشفيرها وحفظها بشكل آمن. لن يتم مشاركتها مع أي طرف ثالث.
          </p>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="gta-button">
            إتمام الطلب
          </button>
        </div>
      </form>
    </div>
  );
}