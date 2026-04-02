import { useState } from "react";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";

export function Shop() {
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;
  const totalPages = Math.ceil(products.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = products.slice(
    startIndex,
    startIndex + productsPerPage
  );

  return (
    <div className="py-20 bg-[#f2f9f5]">
      <div className="max-w-7xl mx-auto px-6">

        {/* العنوان */}
       <div className="text-center mb-12">
  <h1 className="heading-font text-5xl text-primary mb-4">
    تشكيلتنا
  </h1>
  <p className="text-foreground/70 max-w-2xl mx-auto">
    استكشف تشكيلتنا المختارة بعناية من أجود أنواع البن من مختلف أنحاء العالم.
  </p>
</div>

        {/* المنتجات */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {currentProducts.map((product, index) => (
            <>

              <ProductCard key={product.id} product={product} />

              {/* ===== صورة بعد المنتج رقم 6 ===== */}
              {index === 3 && currentPage === 1 && (
                <div className="col-span-full relative rounded-lg overflow-hidden">

                  <img
                    src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
                    alt="coffee banner"
                    className="w-full h-[150px] object-cover"
                  />

                  <div className="absolute inset-0 bg-black/40"></div>

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                    <h2 className="text-lg md:text-2xl font-semibold">
                      اكتشف نكهة القهوة الحقيقية
                    </h2>
                    <p className="text-xs md:text-sm mt-1 opacity-90">
                      أجود أنواع البن المختارة بعناية لعشاق القهوة
                    </p>
                  </div>

                </div>
              )}

            </>
          ))}

        </div>

        {/* ===== Pagination ===== */}
        <div className="flex justify-center mt-10 gap-3">

         

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-10 h-10 rounded-full border transition 
                ${
                  currentPage === i + 1
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-gray-200"
                }`}
            >
              {i + 1}
            </button>
          ))}

         

        </div>

        {/* ===== الصورة الأخيرة تحت الأرقام ===== */}
        <div className="col-span-full mt-10">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
            alt="coffee banner"
            className="w-full h-[190px] object-cover rounded-lg hover:scale-[1.02] transition duration-500"
          />
        </div>

        {/* ===== صور السوشيال ===== */}
<div className="mt-12">
  {/* ===== العنوان + نص تسويقي ===== */}
  <div className="text-center mb-6">
    <h2 className="text-2xl font-semibold text-primary">تواصل معنا</h2>
    <p className="text-sm text-foreground/70 mt-2">
      تابعنا على منصات التواصل الاجتماعي وكن أول من يعرف أحدث العروض
    </p>
  </div>

  {/* ===== صور التواصل ===== */}
  <div className="grid grid-cols-3 gap-4 mt-6">

    {/* ===== صورة Instagram ===== */}
    <div className="relative group overflow-hidden rounded-lg">
      <img
        src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
        className="w-full h-32 object-cover"
        alt=""
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/30 transition"></div>

      {/* الايقونة الكبيرة في المنتصف */}
      <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition">
        <i className="fab fa-instagram text-pink-500 text-4xl"></i>
      </div>
    </div>

    {/* ===== صورة WhatsApp ===== */}
    <div className="relative group overflow-hidden rounded-lg">
      <img
        src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
        className="w-full h-32 object-cover"
        alt=""
      />

      <div className="absolute inset-0 bg-black/70 group-hover:bg-black/60 transition"></div>

      <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition">
        <i className="fab fa-whatsapp text-green-500 text-4xl"></i>
      </div>
    </div>

    {/* ===== صورة Facebook ===== */}
    <div className="relative group overflow-hidden rounded-lg">
      <img
        src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
        className="w-full h-32 object-cover"
        alt=""
      />

      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/30 transition"></div>

      <div className="absolute inset-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition">
        <i className="fab fa-facebook text-blue-600 text-4xl"></i>
      </div>
    </div>

  </div>
</div>

<div className="mt-12">
  {/* ===== عنوان الخريطة ===== */}
  <div className="text-center mb-6">
    <h2 className="text-2xl font-semibold text-primary">موقعنا</h2>
    <p className="text-sm text-foreground/70 mt-2">
      تعرف على مكاننا على الخريطة وتواصل معنا بسهولة
    </p>
  </div>

  {/* ===== الخريطة ===== */}
  <div className="w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-md">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.1234567890123!2d31.2345678!3d30.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145837123456789%3A0xabcdef123456789!2sYour%20Store%20Name!5e0!3m2!1sen!2seg!4v1690000000000!5m2!1sen!2seg"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen={false}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="موقعنا"
    ></iframe>
  </div>
</div>

      </div>
    </div>
  );
}