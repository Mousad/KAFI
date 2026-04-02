import { useEffect, useState } from "react";

export function About() {
  const images = [
    "https://instagram.fcai25-1.fna.fbcdn.net/v/t51.82787-15/619221192_18086807162031119_6603098090389846945_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MjQ5MDE5Mjc3OTU0NjY2MTUwMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTMwNy5zZHIuQzMifQ%3D%3D&_nc_ohc=ZaWihc7Syl0Q7kNvwHCssbH&_nc_oc=AdqPnjwjtJIIb1Lzg6Sr_l_yyxn--4Q3m7JspIBqplwToSlJngZT0urLEhruqdx-Q3s&_nc_ad=z-m&_nc_cid=1035&_nc_zt=23&_nc_ht=instagram.fcai25-1.fna&_nc_gid=CzhtyE_5O11x5phkLuYkGA&_nc_ss=7a32e&oh=00_AfzHOWrw3U4gzrlIcZ07_lX-QAqOidz0TrfONYFhjV3QCQ&oe=69D1E403",
    "https://images.unsplash.com/photo-1551786823-c2ac053a1bd6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  const stories = [
    {
      type: "image",
      src: "https://i.pinimg.com/736x/95/ce/2a/95ce2a2f9532e48186907d9bec2c5cb1.jpg",
    },
    {
      type: "image",
      src: "https://i.pinimg.com/736x/96/44/b9/9644b911d6fce4c37b8c101f9fdf42e0.jpg",
    },
    {
      type: "image",
      src: "https://i.pinimg.com/736x/ea/2c/09/ea2c09f4459e7c9e5345d028e01f42e5.jpg",
    },
    {
      type: "image",
      src: "https://i.pinimg.com/736x/d3/74/16/d37416706ff4349d25983027fc7157fc.jpg",
    },
    {
      type: "image",
      src: "https://instagram.fcai25-1.fna.fbcdn.net/v/t51.82787-15/621522580_18085547507276907_1588417037050127220_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=MzgxNjMxMDg3MzE4MzMwMzM0OA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyMDB4MTIwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=-SvooKH1ozMQ7kNvwHl3DIt&_nc_oc=AdrfgllwJA8MaoJHyE1U2MyRqZTjCLj7oHT1Cwi6uc1lyjTc4UhE3MwPNonO5bcRwNY&_nc_ad=z-m&_nc_cid=1035&_nc_zt=23&_nc_ht=instagram.fcai25-1.fna&_nc_gid=qitg4b5QTOOtQFcGVZqs6w&_nc_ss=7a32e&oh=00_AfxLD6Z1_VMHaciKwv5FRjDeE300DPLTQstZNvhhJ3Nkng&oe=69D1C87A",
    },
   
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(false);
  const [activeStory, setActiveStory] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setFade(false);
      }, 1000);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const additionalSections = [
    { title: "فلسفتنا", content: "نحرص على اختيار أفضل أنواع البن بعناية..." },
    { title: "عملية التحميص", content: "نحميص البن بطريقة صغيرة لتسليط الضوء على النكهات..." },
    { title: "التزامنا بالجودة", content: "نسعى لتقديم أفضل تجربة بن لكل عميل..." },
    { title: "الاستدامة", content: "ندعم المزارعين والمجتمعات المحلية..." },
  ];

  return (
    <div className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-12">
        <h1 className="heading-font text-5xl text-primary mb-8 text-center">
          قصة بن الحسيني
        </h1>

        <p className="text-lg text-foreground/80 leading-relaxed">
          تأسس بن الحسيني في عام 2021، انطلاقاً من شغفنا بالقهوة الحقيقية وتجربة الطعم الأصيل.
          هدفنا هو تقديم أجود أنواع البن من المزارع مباشرة إلى كوبك، مع الحفاظ على الجودة والاستدامة.
          منذ اليوم الأول، سعينا لتقديم تجربة بن متكاملة تجمع بين الطعم الغني والرائحة المميزة والخبرة العميقة.
        </p>

        {/* الصورة المتغيرة تلقائيًا */}
        <div
          className={`w-full h-96 bg-cover bg-center rounded-lg transition-all duration-1000 transform ${fade ? "opacity-0 scale-110" : "opacity-100 scale-100"}`}
          style={{ backgroundImage: `url(${images[currentIndex]})` }}
        />

        {/* السكشنات الإضافية */}
        {additionalSections.map((section, index) => (
          <div key={index} className="space-y-4">
            <h2 className="heading-font text-3xl text-primary mt-8 mb-2">
              {section.title}
            </h2>
            <p className="text-foreground/80">{section.content}</p>
          </div>
        ))}

        {/* سكشن الاستوري على شكل دايرة */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4 text-center">استوري بن الحسيني</h2>
          <div className="flex gap-4 justify-center">
            {stories.map((story, index) => (
              <div
                key={index}
                onClick={() => setActiveStory(story)}
                className="w-18 h-18 rounded-full p-1 bg-gradient-to-tr from-pink-500 via-yellow-500 to-purple-500 cursor-pointer hover:scale-105 transition-transform"
              >
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-white">
                  {story.type === "image" ? (
                    <img src={story.src} alt={`story-${index}`} className="w-full h-full object-cover" />
                  ) : (
                    <video src={story.src} className="w-full h-full object-cover" muted loop />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* المودال لعرض الصورة أو الفيديو كامل */}
        {activeStory && (
          <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
            <button
              onClick={() => setActiveStory(null)}
              className="absolute top-5 right-5 text-white text-3xl font-bold"
            >
              ✕
            </button>
            <div className="max-w-[80%] max-h-[90%]">
              {activeStory.type === "image" ? (
                <img src={activeStory.src} alt="active story" className="w-full h-full object-contain rounded-lg" />
              ) : (
                <video src={activeStory.src} className="w-full h-full object-contain rounded-lg" controls autoPlay />
              )}
            </div>
          </div>
        )}
      </div>
        <section className="relative w-full h-[700px] md:h-[600px] py-9">
      {/* الصورة الخلفية */}
      <img
        src="https://i.pinimg.com/736x/8f/4b/2a/8f4b2ada63ae30ebef5bc5bff2475b20.jpg"
        alt="Hero"
        className="w-full h-full object-cover"
      />

      {/* تظليل خفيف على الصورة */}
      <div className="absolute inset-0 bg-black-20 bg-opacity-30"></div>

      {/* النص والزر في منتصف الصورة */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">
          مرحباً بكم في بن الحسيني
        </h1>
        <p className="text-white text-lg md:text-xl mb-6 max-w-2xl">
          اكتشف أفضل أنواع البن من المزارع مباشرة إلى كوبك مع الحفاظ على الجودة والاستدامة.
        </p>
        <button className="bg-yellow-500 text-black font-semibold px-6 py-3 rounded-lg hover:bg-yellow-600 transition">
          اكتشف الآن
        </button>
      </div>
    </section>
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
        <section className="relative w-full  md:h-[600px] py-9">
      {/* الصورة الخلفية */}
       <div className="col-span-full mt-10">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
            alt="coffee banner"
            className="w-full h-[190px] object-cover rounded-lg hover:scale-[1.02] transition duration-500"
          />
        </div>

    
      
    </section>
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
src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d502.21688662397383!2d30.93962461271771!3d29.954450507436743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145857a0c17c3a6b%3A0xd57d027b2895b3f4!2z2KjZhiDYp9mE2K3Ys9mK2YbZiQ!5e1!3m2!1sar!2seg!4v1775058204800!5m2!1sar!2seg"      width="100%"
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
  );
}