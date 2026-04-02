import { Link } from "react-router-dom";
import { ProductCard } from "./ProductCard";
import { products } from "../data/products";

export function FeaturedProducts() {
  const featuredProducts = products.slice(0, 8);

  return (
    <section className="py-0 bg-background">
      <div className="max-w-7xl mx-auto px-0">
       {/* ====== شريط العروض ====== */}
<section className="w-full bg-[#5d4037] overflow-hidden py-4">
  <div className="whitespace-nowrap animate-marquee text-white text-sm md:text-base font-medium">
    
    {[...Array(4)].map((_, i) => (
      <span key={i}>
        <span className="mx-1"> اشتري كيلو أو أكتر واحصل على شحن مجاني </span>
        <span className="mx-5">  بن الحسيني</span>
        <span className="mx-5"> أفضل قهوة مختصة في مصر</span>
        <span className="mx-5 text-[#b11511]"> خصومات حصرية لفترة محدودة</span>
        <span className="mx-5"> طعم يخليك ترجع تاني</span>
        <span className="mx-5"> افضل انواع البن  </span>
      </span>
    ))}

  </div>
</section>
        {/* ===== قسم القهوة - بن محوج / بن سادة ===== */}
        <section className="py-10 bg-background py-10">
        <div className="max-w-7xl mx-auto px-2 md:px-6 px-10-">

    {/* العنوان الرئيسي للسكشن */}
    <div className="text-center mb-8">
      <h2 className="heading-font text-3xl md:text-4xl font-bold text-primary">
        أقسام القهوة
      </h2>
      <p className="text-foreground/70 max-w-2xl mx-auto mt-2">
        استعرض تشكيلاتنا المختلفة من القهوة بعناية
      </p>
    </div>

    {/* الأقسام */}
    <div className="grid grid-cols-2 gap-1">
  {/* قسم بن محوج */}
  <div className="relative group overflow-hidden cursor-pointer">
    <Link to="/shop" className="block">
      <img
        src="https://images.unsplash.com/photo-1596253420615-f54837f5141f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
        alt="بن محوج"
        className="w-full h-50 md:h-86 object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/25">
        <h3 className="text-white text-2xl md:text-3xl font-bold">
          بن محوج
        </h3>
      </div>
    </Link>
  </div>

  {/* قسم بن سادة */}
  <div className="relative group overflow-hidden cursor-pointer">
    <Link to="/shop" className="block">
      <img
        src="https://images.unsplash.com/photo-1551786823-c2ac053a1bd6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
        alt="بن سادة"
        className="w-full h-50 md:h-96 object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/25">
        <h3 className="text-white text-2xl md:text-3xl font-bold">
          بن سادة
        </h3>
      </div>
    </Link>
  </div>
</div>
  </div>
</section>

        {/* ===== العنوان + النص ===== */}
        <div className="text-center mb-12">
          <h2 className="heading-font text-4xl text-primary mb-4">تشكيلات مميزة</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            تم اختيار هذه الأصناف بعناية من تشكيلتنا لتجسيد التنوع والجودة التي نفخر بها في بن الحسيني.
          </p>
        </div>

        {/* ===== المنتجات ===== */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 px-3 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* ===== زر الانتقال للمتجر ===== */}
        <div className="text-center">
          <Link
            to="/shop"
            className="inline-block border-2 border-primary text-primary px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            عرض جميع المنتجات
          </Link>
        </div>

      </div>
    </section>
  );
}