'use client';

import { useState } from 'react';
import PaymentMethodSelection from './PaymentMethodSelection';
import PaymentProcessing from './PaymentProcessing';
import PaymentConfirmation from './PaymentConfirmation';
import PaymentProof from './PaymentProof';
import OrderDetails from './OrderDetails';
import OrderCompletion from './OrderCompletion';
import PaymobPayment from './PaymobPayment';

export type CheckoutStep = 'payment-method' | 'payment-processing' | 'payment-confirmation' | 'payment-proof' | 'order-details' | 'order-completion';

export type PaymentMethod = 'cash-wallet' | 'instapay' | 'visa';

export interface OrderData {
  paymentMethod: PaymentMethod | null;
  paymentConfirmed: boolean;
  proofUploaded: boolean;
  email: string;
  password: string;
  gameVersion: 'PS4' | 'PS5' | 'PS5 Enhanced';
}

export default function CheckoutFlow() {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('payment-method');
  const [orderData, setOrderData] = useState<OrderData>({
    paymentMethod: null,
    paymentConfirmed: false,
    proofUploaded: false,
    email: '',
    password: '',
    gameVersion: 'PS4'
  });

  const updateOrderData = (updates: Partial<OrderData>) => {
    setOrderData(prev => ({ ...prev, ...updates }));
  };

  const moveToNextStep = () => {
    switch (currentStep) {
      case 'payment-method':
        setCurrentStep('payment-processing');
        break;
      case 'payment-processing':
        // إذا كانت طريقة الدفع هي Visa، لا ننتقل لخطوة التأكيد
        // لأن PaymobPayment سيتعامل مع عملية الدفع والتأكيد
        if (orderData.paymentMethod !== 'visa') {
          setCurrentStep('payment-confirmation');
        }
        break;
      case 'payment-confirmation':
        if (orderData.paymentMethod === 'visa') {
          setCurrentStep('order-details');
        } else {
          setCurrentStep('payment-proof');
        }
        break;
      case 'payment-proof':
        setCurrentStep('order-details');
        break;
      case 'order-details':
        setCurrentStep('order-completion');
        break;
      default:
        break;
    }
  };

  const resetCheckout = () => {
    setCurrentStep('payment-method');
    setOrderData({
      paymentMethod: null,
      paymentConfirmed: false,
      proofUploaded: false,
      email: '',
      password: '',
      gameVersion: 'PS4'
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'payment-method':
        return (
          <PaymentMethodSelection
            selectedMethod={orderData.paymentMethod}
            onSelect={(method) => updateOrderData({ paymentMethod: method })}
            onNext={moveToNextStep}
          />
        );
      case 'payment-processing':
        // إذا كانت طريقة الدفع هي Visa، استخدم PaymobPayment
        if (orderData.paymentMethod === 'visa') {
          return (
            <PaymobPayment
              orderId={orderData.id || 'temp-order-id'} // سيتم تحديثه عند إنشاء الطلب
              gameVersion={orderData.gameVersion}
              onPaymentSuccess={() => {
                updateOrderData({ paymentConfirmed: true });
                moveToNextStep();
              }}
              onPaymentFailure={(message) => {
                console.error('Payment failed:', message);
                // لا ننتقل للخطوة التالية عند فشل الدفع
              }}
            />
          );
        } else {
          // للطرق الأخرى، استخدم المكون القديم
          return (
            <PaymentProcessing
              paymentMethod={orderData.paymentMethod}
              onComplete={moveToNextStep}
            />
          );
        }
      case 'payment-confirmation':
        return (
          <PaymentConfirmation
            paymentMethod={orderData.paymentMethod}
            onConfirmed={() => {
              updateOrderData({ paymentConfirmed: true });
              moveToNextStep();
            }}
          />
        );
      case 'payment-proof':
        return (
          <PaymentProof
            onProofUploaded={() => {
              updateOrderData({ proofUploaded: true });
              moveToNextStep();
            }}
          />
        );
      case 'order-details':
        return (
          <OrderDetails
            orderData={orderData}
            updateOrderData={updateOrderData}
            onComplete={moveToNextStep}
          />
        );
      case 'order-completion':
        return (
          <OrderCompletion
            orderData={orderData}
            onReset={resetCheckout}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="gta-card">
      <h2 className="text-2xl font-bold mb-6 text-center text-gta-dark">إتمام عملية الشراء</h2>

      <div className="step-indicator">
        <div className={`step ${currentStep === 'payment-method' ? 'active' : currentStep !== 'payment-method' ? 'completed' : ''}`}>
          <div className="step-number">1</div>
          <div className="step-label">اختيار طريقة الدفع</div>
        </div>

        <div className={`step ${currentStep === 'payment-processing' || (currentStep === 'payment-confirmation' && orderData.paymentMethod !== 'visa') ? 'active' : currentStep !== 'payment-method' && currentStep !== 'payment-processing' && (currentStep !== 'payment-confirmation' || orderData.paymentMethod === 'visa') ? 'completed' : 'inactive'}`}>
          <div className="step-number">2</div>
          <div className="step-label">الدفع والتأكيد</div>
        </div>

        <div className={`step ${currentStep === 'payment-proof' ? 'active' : currentStep !== 'payment-method' && currentStep !== 'payment-processing' && currentStep !== 'payment-confirmation' && currentStep !== 'payment-proof' ? 'completed' : 'inactive'}`}>
          <div className="step-number">3</div>
          <div className="step-label">{orderData.paymentMethod === 'visa' ? 'تفاصيل الطلب' : 'إثبات الدفع'}</div>
        </div>

        <div className={`step ${currentStep === 'order-details' ? 'active' : currentStep === 'order-completion' ? 'completed' : 'inactive'}`}>
          <div className="step-number">4</div>
          <div className="step-label">بيانات الطلب</div>
        </div>

        <div className={`step ${currentStep === 'order-completion' ? 'active' : 'inactive'}`}>
          <div className="step-number">5</div>
          <div className="step-label">إتمام الطلب</div>
        </div>
      </div>

      <div className="mt-8">
        {renderStep()}
      </div>
    </div>
  );
}