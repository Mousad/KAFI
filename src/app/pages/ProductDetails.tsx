import { Product } from "../context/CartContext";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-[#f2f9f5] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      {/* الصورة كـ رابط لصفحة التفاصيل */}
      <Link to={`/product/${product.id}`} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-44 object-cover transition duration-500 hover:scale-110"
        />
      </Link>

      {/* المحتوى */}
      <div className="p-3 space-y-2">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-sm text-primary font-medium">{product.name}</h3>
        </Link>

        <div className="flex items-center justify-between pt-3 border-t">
          <span className="text-lg text-primary">${product.price}</span>

          {/* زر الإضافة للسلة */}
          <button
            onClick={() => addToCart(product)}
            className="p-2 rounded-full hover:bg-black hover:text-white transition"
            aria-label="Add to Cart"
          >
            <FontAwesomeIcon icon={faCartPlus} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}