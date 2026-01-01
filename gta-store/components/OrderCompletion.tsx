import { OrderData } from './CheckoutFlow';

interface OrderCompletionProps {
  orderData: OrderData;
  onReset: () => void;
}

export default function OrderCompletion({ orderData, onReset }: OrderCompletionProps) {
  const getOrderPrice = () => {
    switch (orderData.gameVersion) {
      case 'PS4':
        return '150';
      case 'PS5':
        return '200';
      case 'PS5 Enhanced':
        return '250';
      default:
        return '150';
    }
  };

  const getPaymentMethodName = () => {
    switch (orderData.paymentMethod) {
      case 'cash-wallet':
        return 'محفظة كاش';
      case 'instapay':
        return 'InstaPay';
      case 'visa':
        return 'Visa';
      default:
        return '';
    }
  };

  return (
    <div className="text-center py-8">
      <div className="text-green-500 text-5xl mb-4">✓</div>
      <h3 className="text-2xl font-bold mb-4">تم إتمام طلبك بنجاح!</h3>

      <div className="bg-gray-50 rounded-lg p-6 mb-6 text-right">
        <h4 className="font-bold mb-4">تفاصيل الطلب:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-gray-600">رقم الطلب:</p>
            <p className="font-bold">#GT{Math.floor(Math.random() * 10000) + 1000}</p>
          </div>
          <div>
            <p className="text-gray-600">البريد الإلكتروني:</p>
            <p className="font-bold">{orderData.email}</p>
          </div>
          <div>
            <p className="text-gray-600">نسخة اللعبة:</p>
            <p className="font-bold">{orderData.gameVersion}</p>
          </div>
          <div>
            <p className="text-gray-600">طريقة الدفع:</p>
            <p className="font-bold">{getPaymentMethodName()}</p>
          </div>
          <div>
            <p className="text-gray-600">السعر:</p>
            <p className="font-bold text-gta-blue">{getOrderPrice()} ج.م</p>
          </div>
          <div>
            <p className="text-gray-600">حالة الطلب:</p>
            <p className="font-bold text-green-600">قيد المعالجة</p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-yellow-800">
          <strong>ملاحظة هامة:</strong> سيتم شحن حسابك خلال 24 ساعة من الآن. سيتم إشعارك عبر البريد الإلكتروني عند اكتمال العملية.
        </p>
      </div>

      <button className="gta-button" onClick={onReset}>
        طلب جديد
      </button>
    </div>
  );
}