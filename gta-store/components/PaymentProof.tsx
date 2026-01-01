import { useState, useRef } from 'react';

interface PaymentProofProps {
  onProofUploaded: () => void;
}

export default function PaymentProof({ onProofUploaded }: PaymentProofProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setUploadComplete(false);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);

    // محاكاة عملية رفع الملف
    setTimeout(() => {
      setIsUploading(false);
      setUploadComplete(true);
    }, 2000);
  };

  const handleContinue = () => {
    onProofUploaded();
  };

  return (
    <div className="py-8">
      <h3 className="text-xl font-bold mb-4">إثبات الدفع</h3>
      <p className="text-gray-600 mb-6">
        يرجى رفع صورة لإثبات عملية الدفع (صورة من التطبيق أو إيصال التحويل)
      </p>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-6">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {selectedFile ? (
          <div>
            <div className="text-3xl mb-2">📷</div>
            <p className="font-bold mb-2">{selectedFile.name}</p>
            <p className="text-sm text-gray-600 mb-4">
              {(selectedFile.size / 1024).toFixed(2)} KB
            </p>
            <button 
              className="gta-button-secondary mr-2" 
              onClick={() => {
                setSelectedFile(null);
                setUploadComplete(false);
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
            >
              إلغاء
            </button>
            {!uploadComplete ? (
              <button 
                className="gta-button" 
                onClick={handleUpload}
                disabled={isUploading}
              >
                {isUploading ? 'جاري الرفع...' : 'رفع الصورة'}
              </button>
            ) : (
              <button 
                className="gta-button" 
                onClick={handleContinue}
              >
                متابعة
              </button>
            )}
          </div>
        ) : (
          <div>
            <div className="text-3xl mb-2">📤</div>
            <p className="mb-4">اسحب وأفلت الصورة هنا أو</p>
            <button 
              className="gta-button" 
              onClick={() => fileInputRef.current?.click()}
            >
              اختر ملف
            </button>
          </div>
        )}
      </div>

      {uploadComplete && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          <div className="flex items-center">
            <div className="text-green-500 text-xl mr-2">✓</div>
            <div>
              <p className="font-bold">تم رفع الصورة بنجاح!</p>
              <p className="text-sm">سيتم مراجعة إثبات الدفع وتأكيد طلبه قريباً</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}