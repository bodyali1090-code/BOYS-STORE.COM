import CheckoutFlow from '@/components/CheckoutFlow';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gta-dark text-white py-6">
        <div className="gta-container">
          <h1 className="text-3xl font-bold">GTA Online Store - PS4/PS5</h1>
          <p className="text-lg mt-2">شحن حسابك في GTA Online للسوق المصري</p>
        </div>
      </header>

      <main className="gta-container py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <ProductCard
            title="GTA Online - PS4"
            price="150"
            description="شحن حساب GTA الخاص بك على منصة PS4"
            image="/ps4-cover.jpg"
          />
          <ProductCard
            title="GTA Online - PS5"
            price="200"
            description="شحن حساب GTA الخاص بك على منصة PS5"
            image="/ps5-cover.jpg"
          />
          <ProductCard
            title="GTA Online - PS5 Enhanced"
            price="250"
            description="شحن حساب GTA الخاص بك على منصة PS5 مع إضافات حصرية"
            image="/ps5-enhanced-cover.jpg"
          />
        </div>

        <CheckoutFlow />
      </main>

      <footer className="bg-gta-dark text-white py-6 mt-12">
        <div className="gta-container text-center">
          <p>&copy; {new Date().getFullYear()} GTA Online Store. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}