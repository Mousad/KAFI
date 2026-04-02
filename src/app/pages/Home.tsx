import { Hero } from '../components/Hero';
import { Story } from '../components/Story'; 
import { FeaturedProducts } from '../components/FeaturedProducts';
import { Newsletter } from '../components/Newsletter';

export function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Story />
      <Newsletter />
    </>
  );
}
