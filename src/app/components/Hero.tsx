import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const heroImages = [
  'https://images.unsplash.com/photo-1730406928846-86135f34175c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
  'https://images.unsplash.com/photo-1759259639356-7c6e74eed1ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
];

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[810px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div className="grid grid-cols-2 h-full">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImages[currentImageIndex]})` }}
            />
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImages[(currentImageIndex + 1) % heroImages.length]})` }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex items-center justify-center text-center">
  <div className="max-w-3xl px-6">
    
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="heading-font text-5xl md:text-6xl text-white mb-6"
    >
      اكتشف فن القهوة مع بن <span className="text-[#fbb433]">الحسيني</span>
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="text-xl text-white/90 mb-8 leading-relaxed"
    >
      أجود أنواع البن المحمّص بعناية لنقدّم لك تجربة قهوة فاخرة تليق بذوقك.  
      مع بن <span className="text-[#fbb433]">الحسيني</span>، كل كوب هو حكاية من الطعم الأصيل.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
    >
      <Link
        to="/shop"
        className="inline-block bg-[#fbb433] text-black px-8 py-3 hover:bg-[#e0a52e] transition-colors font-semibold rounded-md"
      >
        تسوّق الآن
      </Link>
    </motion.div>

  </div>
</div>

      
      
    </section>
    
  );
}
