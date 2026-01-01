import { PaymentMethod } from './CheckoutFlow';
import { useState, useEffect } from 'react';

interface PaymentConfirmationProps {
  paymentMethod: PaymentMethod | null;
  onConfirmed: () => void;
}

export default function PaymentConfirmation({ paymentMethod, onConfirmed }: PaymentConfirmationProps) {
  const [isProcessing, setIsProcessing] = useState(true);
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    // محاكاة عملية التحقق من الدفع
    const timer = setTimeout(() => {
      setIsProcessing(false);
      setIsConfirmed(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleConfirm = () => {
    onConfirmed();
  };

  if (isProcessing) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gta-blue mb-4"></div>
        <p className="text-lg">جاري التحقق من عملية الدفع...</p>
        <p className="text-sm text-gray-600 mt-2">
          {paymentMethod === 'visa' 
            ? 'نؤكد عملية الدفع بالبطاقة البنكية' 
            : 'ننتظر تأكيد التحويل'}
        </p>
      </div>
    );
  }

  return (
    <div className="text-center py-8">
      <div className="text-green-500 text-5xl mb-4">✓</div>
      <h3 className="text-xl font-bold mb-4">تمت العملية بنجاح</h3>
      <p className="mb-6">
        {paymentMethod === 'visa' 
          ? 'تم التحقق من عملية الدفع بنجاح.' 
          : 'تم التحقق من التحويل بنجاح.'}
      </p>
      <button className="gta-button" onClick={handleConfirm}>
        متابعة
      </button>
    </div>
  );
}