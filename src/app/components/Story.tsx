import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoffee, faTruck, faHeadset } from '@fortawesome/free-solid-svg-icons';


export function Story() {
  const features = [
    { icon: faTruck, title: "توصيل سريع" },
    { icon: faCoffee, title: "جودة عالية" },
    { icon: faHeadset, title: "رد سريع" },
  ];

  

 
const images = [
  'https://images.unsplash.com/photo-1730406928846-86135f34175c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
  'https://images.unsplash.com/photo-1759259639356-7c6e74eed1ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
];
  const [currentImage, setCurrentImage] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000); // تغير الصورة كل 10 ثواني
    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <section className="relative w-full md:h-[300px] h-[300px] overflow-hidden rounded-lg py-20">
  
  {/* الفيديو */}
 <video
  autoPlay
  muted
  loop
  playsInline
  className="absolute top-0 left-0 w-full h-[100] object-cover py-4"
>
  <source src="/pnp.mp4" type="video/mp4" />
</video>

  {/* طبقة تغميق */}
  <div className="absolute inset-0 bg-black/10"></div>

  {/* النص */}
  <div className="relative z-10 flex items-center justify-center h-full">
    <h2 className="text-white text-xl md:text-2xl font-semibold text-center px-4">
      استمتع بأفضل قهوة في الصباح 
    </h2>
  </div>

</section>

      {/* ====== سكشن الثقة ====== */}
      <section className="py-10 bg-[#f2f9f5] border-y">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 gap-6 text-center">
          {features.map((item, index) => (
            <div key={index} className="group flex flex-col items-center gap-4 transition hover:-translate-y-1">
              <FontAwesomeIcon
                icon={item.icon}
                className="text-5xl text-[#5d4037] mb-2 transition-transform duration-300 group-hover:scale-110"
              />
              <h3 className="text-xl font-semibold tracking-wide text-[#5d4037]">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ====== سكشن القصة ====== */}
      <section className="py-6 bg-[#f2f9f5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* صورة متغيرة */}
            <div
              className="h-[500px] bg-cover bg-center rounded-lg transition-all duration-1000"
              style={{ backgroundImage: `url(${images[currentImage]})` }}
            />

            {/* نص القصة بالعربي */}
            <div className="space-y-4">
              <h2 className="heading-font text-4xl text-primary">
                  بن  <span className="text-[#fbb433]">الحسيني</span>
              </h2>

             <p className="text-foreground/80 leading-relaxed">
                منذ بداية بن <span className="text-[#fbb433]">الحسيني</span> كان هدفنا تقديم أفضل تجربة للقهوة. 
                نختار أجود أنواع البن من جميع أنحاء العالم بعناية وحرص.
              

            
                نقوم بتحميص كل دفعة بعناية لإبراز النكهات الفريدة لكل نوع، 
                لنقدم كوب قهوة يجمع بين الجودة والأصالة.
            

              
                في بن <span className="text-[#fbb433]">الحسيني</span> القهوة ليست مجرد مشروب، بل تجربة حقيقية لكل محب للقهوة.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}