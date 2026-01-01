import { PaymentMethod } from './CheckoutFlow';
import { useState, useEffect } from 'react';

interface PaymentProcessingProps {
  paymentMethod: PaymentMethod | null;
  onComplete: () => void;
}

export default function PaymentProcessing({ paymentMethod, onComplete }: PaymentProcessingProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (paymentMethod === 'visa') {
      // محاكاة عملية الدفع بالفيزا
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      // للدفعات الأخرى، ننتظر المستخدم
      setIsLoading(false);
    }
  }, [paymentMethod]);

  useEffect(() => {
    if (!isLoading && paymentMethod !== 'visa') {
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            onComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isLoading, paymentMethod, onComplete]);

  const handleContinue = () => {
    onComplete();
  };

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gta-blue mb-4"></div>
        <p className="text-lg">جاري معالجة الدفع...</p>
      </div>
    );
  }

  if (paymentMethod === 'visa') {
    return (
      <div className="text-center py-8">
        <div className="text-green-500 text-5xl mb-4">✓</div>
        <h3 className="text-xl font-bold mb-4">تمت عملية الدفع بنجاح!</h3>
        <p className="mb-6">تم خصم المبلغ من بطاقتك بنجاح.</p>
        <button className="gta-button" onClick={handleContinue}>
          متابعة
        </button>
      </div>
    );
  }

  return (
    <div className="text-center py-8">
      <h3 className="text-xl font-bold mb-4">
        {paymentMethod === 'cash-wallet' ? 'تحويل عبر محفظة كاش' : 'تحويل عبر InstaPay'}
      </h3>

      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <p className="mb-2">يرجى تحويل المبلغ إلى:</p>
        <p className="font-bold">01012345678</p>
        <p className="text-sm text-gray-600 mt-2">
          {paymentMethod === 'cash-wallet' ? 'محفظة كاش' : 'InstaPay'}
        </p>
      </div>

      <p className="mb-4">
        بعد إتمام التحويل، سيتم الانتقال تلقائياً لخطوة التأكيد خلال 
        <span className="font-bold"> {countdown} </span> 
        ثوانٍ
      </p>

      <button className="gta-button" onClick={handleContinue}>
        أكملت التحويل
      </button>
    </div>
  );
}