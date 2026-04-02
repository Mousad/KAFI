import { useState } from 'react';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="heading-font text-5xl text-primary mb-8 text-center">Get in Touch</h1>
        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Have a question about our coffee? Want to learn more about wholesale options? We'd love to hear from you.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <h3 className="heading-font text-2xl text-primary mb-4">Visit Us</h3>
              <p className="text-foreground/80">
                123 Coffee Street<br />
                Portland, OR 97201<br />
                United States
              </p>
            </div>

            <div>
              <h3 className="heading-font text-2xl text-primary mb-4">Contact</h3>
              <p className="text-foreground/80">
                Email: hello@aureliacoffee.com<br />
                Phone: +1 (555) 123-4567
              </p>
            </div>

            <div>
              <h3 className="heading-font text-2xl text-primary mb-4">Hours</h3>
              <p className="text-foreground/80">
                Monday - Friday: 8am - 6pm<br />
                Saturday: 9am - 5pm<br />
                Sunday: 10am - 4pm
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block mb-2 text-foreground/80">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-foreground/80">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-foreground/80">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 hover:bg-primary/90 transition-colors"
            >
              {submitted ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
