import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Minus, Plus, X } from 'lucide-react';

export function Cart() {
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="py-20 bg-background min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-font text-4xl text-primary mb-4">Your Cart is Empty</h1>
          <p className="text-foreground/70 mb-8">Add some coffee to get started</p>
          <Link
            to="/shop"
            className="inline-block bg-primary text-primary-foreground px-8 py-3 hover:bg-primary/90 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="heading-font text-5xl text-primary mb-12 text-center">Shopping Cart</h1>

        <div className="space-y-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-card p-6 rounded-lg shadow-sm flex flex-col md:flex-row gap-6"
            >
              <div
                className="w-full md:w-32 h-32 bg-cover bg-center rounded flex-shrink-0"
                style={{ backgroundImage: `url(${item.image})` }}
              />

              <div className="flex-1 space-y-2">
                <h3 className="heading-font text-xl text-primary">{item.name}</h3>
                <p className="text-sm text-foreground/60">{item.description}</p>
                <div className="flex gap-4 text-xs text-foreground/70">
                  <span>Origin: {item.origin}</span>
                  <span>Roast: {item.roast}</span>
                </div>
              </div>

              <div className="flex md:flex-col items-center md:items-end justify-between gap-4">
                <div className="flex items-center gap-3 bg-muted rounded-lg p-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-xl text-primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm text-destructive hover:text-destructive/80 transition-colors flex items-center gap-1 mt-2"
                  >
                    <X className="w-4 h-4" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-card p-8 rounded-lg shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <span className="heading-font text-2xl text-primary">Total</span>
            <span className="heading-font text-3xl text-primary">
              ${getTotalPrice().toFixed(2)}
            </span>
          </div>
          <button className="w-full bg-primary text-primary-foreground py-4 hover:bg-primary/90 transition-colors">
            Proceed to Checkout
          </button>
          <Link
            to="/shop"
            className="block text-center mt-4 text-foreground/70 hover:text-primary transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
