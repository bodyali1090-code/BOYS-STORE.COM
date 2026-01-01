import { PaymentMethod } from './CheckoutFlow';

interface PaymentMethodSelectionProps {
  selectedMethod: PaymentMethod | null;
  onSelect: (method: PaymentMethod) => void;
  onNext: () => void;
}

export default function PaymentMethodSelection({ selectedMethod, onSelect, onNext }: PaymentMethodSelectionProps) {
  const paymentMethods = [
    { 
      id: 'cash-wallet' as PaymentMethod, 
      name: 'محفظة كاش', 
      icon: '💵',
      description: 'الدفع عبر محفظة كاش'
    },
    { 
      id: 'instapay' as PaymentMethod, 
      name: 'InstaPay', 
      icon: '📱',
      description: 'الدفع عبر تطبيق InstaPay'
    },
    { 
      id: 'visa' as PaymentMethod, 
      name: 'الدفع بالفيزا', 
      icon: '💳',
      description: 'الدفع المباشر بالبطاقة البنكية عبر Paymob'
    }
  ];

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">اختر طريقة الدفع المناسبة لك</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {paymentMethods.map(method => (
          <div
            key={method.id}
            className={`payment-method ${selectedMethod === method.id ? 'selected' : ''}`}
            onClick={() => onSelect(method.id)}
          >
            <div className="text-3xl mb-2 text-center">{method.icon}</div>
            <h4 className="font-bold text-center">{method.name}</h4>
            <p className="text-sm text-gray-600 text-center mt-1">{method.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          className={`gta-button ${!selectedMethod ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={onNext}
          disabled={!selectedMethod}
        >
          التالي
        </button>
      </div>
    </div>
  );
}