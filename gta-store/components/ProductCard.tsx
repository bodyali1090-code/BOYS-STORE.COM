interface ProductCardProps {
  title: string;
  price: string;
  description: string;
  image: string;
}

export default function ProductCard({ title, price, description, image }: ProductCardProps) {
  return (
    <div className="gta-card hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://via.placeholder.com/400x200?text=GTA+Online";
          }}
        />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-gta-blue">{price} ج.م</span>
      </div>
    </div>
  );
}