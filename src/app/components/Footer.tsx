import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#2c2520] text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="heading-font text-2xl mb-4">بن الحسيني</h3>
            <p className="text-white/70 max-w-md">
              Crafting exceptional coffee experiences since 2020. We source the finest beans from around the world and roast them to perfection.
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/70 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-white/70 hover:text-white transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/70 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/70 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Contact</h4>
            <ul className="space-y-2 text-white/70">
              <li>hello@aureliacoffee.com</li>
              <li>+20 12 88889045</li>
              <li>  اكتوبر</li>
              <li>  الحي الثالث محور الكفراوي امام البنك الاهلي سنتر مصر اكتوبر ٣</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © 2026 Aurelia Coffee. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-white/50">
              <button className="hover:text-white transition-colors">Privacy Policy</button>
              <button className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
