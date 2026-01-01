import { useState, useEffect } from 'react';

interface PaymobPaymentProps {
  orderId: string;
  gameVersion: 'PS4' | 'PS5' | 'PS5 Enhanced';
  onPaymentSuccess: () => void;
  onPaymentFailure: (message: string) => void;
}

export default function PaymobPayment({ 
  orderId, 
  gameVersion, 
  onPaymentSuccess, 
  onPaymentFailure 
}: PaymobPaymentProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [paymentLink, setPaymentLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // إنشاء رابط الدفع
  const createPaymentLink = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/payments/paymob', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId,
          gameVersion
        }),
      });

      const data = await response.json();

      if (data.success) {
        setPaymentLink(data.paymentLink);
        // فتح رابط الدفع في نافذة جديدة
        window.open(data.paymentLink, '_blank');

        // التحقق من حالة الدفع بشكل دوري
        checkPaymentStatus();
      } else {
        setError(data.error || 'فشل إنشاء رابط الدفع');
        onPaymentFailure(data.error || 'فشل إنشاء رابط الدفع');
      }
    } catch (err) {
      const errorMessage = 'حدث خطأ أثناء إنشاء رابط الدفع';
      setError(errorMessage);
      onPaymentFailure(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // التحقق من حالة الدفع
  const checkPaymentStatus = async () => {
    // التحقق من حالة الدفع كل 5 ثواني
    const intervalId = setInterval(async () => {
      try {
        const response = await fetch(`/api/orders/${orderId}`);
        const data = await response.json();

        if (data.success && data.order.paymentStatus) {
          if (data.order.paymentStatus === 'SUCCESS') {
            clearInterval(intervalId);
            onPaymentSuccess();
          } else if (data.order.paymentStatus === 'FAILED') {
            clearInterval(intervalId);
            const errorMessage = 'فشلت عملية الدفع، يرجى المحاولة مرة أخرى';
            setError(errorMessage);
            onPaymentFailure(errorMessage);
          }
        }
      } catch (err) {
        console.error('Error checking payment status:', err);
      }
    }, 5000);

    // إيقاف التحقق بعد 5 دقائق
    setTimeout(() => {
      clearInterval(intervalId);
      if (!paymentLink) {
        const errorMessage = 'انتهت مهلة الدفع، يرجى المحاولة مرة أخرى';
        setError(errorMessage);
        onPaymentFailure(errorMessage);
      }
    }, 300000); // 5 دقائق
  };

  return (
    <div className="text-center py-8">
      <h3 className="text-xl font-bold mb-4">الدفع بالفيزا</h3>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p>{error}</p>
        </div>
      )}

      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <p className="mb-2">سيتم توجيهك إلى بوابة الدفع الآمنة لإدخال بيانات بطاقتك</p>
        <p className="text-sm text-gray-600">جميع المعاملات مشفرة وآمنة</p>
      </div>

      <button
        className={`gta-button ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={createPaymentLink}
        disabled={isLoading}
      >
        {isLoading ? 'جاري إنشاء رابط الدفع...' : 'الدفع بالفيزا'}
      </button>

      {paymentLink && (
        <div className="mt-4">
          <p className="text-sm text-gray-600 mb-2">
            إذا لم يتم فتح نافذة الدفع تلقائياً، 
            <a 
              href={paymentLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gta-blue underline"
            >
              اضغط هنا
            </a>
          </p>
          <p className="text-xs text-gray-500">
            ننتظر تأكيد الدفع... (قد يستغرق هذا بضع دقائق)
          </p>
        </div>
      )}
    </div>
  );
}