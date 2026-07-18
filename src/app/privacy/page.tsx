export const metadata = { title: 'Privacy Policy — ElectroShop' };

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">Last updated: January 1, 2025</p>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
          {[
            {
              title: '1. Information We Collect',
              content: 'We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This includes your name, email address, phone number, shipping address, and payment information.',
            },
            {
              title: '2. How We Use Your Information',
              content: 'We use the information we collect to process transactions, send order confirmations and updates, provide customer support, send promotional communications (with your consent), improve our services, and comply with legal obligations.',
            },
            {
              title: '3. Information Sharing',
              content: 'We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.',
            },
            {
              title: '4. Data Security',
              content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All payment information is encrypted using SSL technology.',
            },
            {
              title: '5. Cookies',
              content: 'We use cookies and similar tracking technologies to track activity on our website and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.',
            },
            {
              title: '6. Your Rights',
              content: 'You have the right to access, update, or delete your personal information at any time. You may also opt out of receiving promotional communications from us by following the unsubscribe instructions in those messages.',
            },
            {
              title: '7. Contact Us',
              content: 'If you have any questions about this Privacy Policy, please contact us at privacy@electroshop.com or through our Contact page.',
            },
          ].map(({ title, content }) => (
            <section key={title}>
              <h2 className="text-2xl font-semibold mb-3">{title}</h2>
              <p className="text-muted-foreground leading-relaxed">{content}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
