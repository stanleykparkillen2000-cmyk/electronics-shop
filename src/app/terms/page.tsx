export const metadata = { title: 'Terms of Service — ElectroShop' };

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
        <p className="text-muted-foreground mb-12">Last updated: January 1, 2025</p>

        <div className="space-y-8">
          {[
            {
              title: '1. Acceptance of Terms',
              content: 'By accessing and using ElectroShop, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.',
            },
            {
              title: '2. Use of the Service',
              content: 'You agree to use ElectroShop only for lawful purposes and in a way that does not infringe the rights of others. You must not use our service to transmit any harmful, offensive, or illegal content.',
            },
            {
              title: '3. Account Registration',
              content: 'To access certain features, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.',
            },
            {
              title: '4. Products and Pricing',
              content: 'We reserve the right to modify product descriptions, prices, and availability at any time without notice. We are not responsible for typographical errors in pricing or product descriptions.',
            },
            {
              title: '5. Orders and Payment',
              content: 'By placing an order, you represent that you are authorized to use the payment method provided. All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order.',
            },
            {
              title: '6. Returns and Refunds',
              content: 'We offer a 30-day return policy for most products. Items must be in original condition and packaging. Refunds will be processed within 5-10 business days after we receive the returned item.',
            },
            {
              title: '7. Limitation of Liability',
              content: 'ElectroShop shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.',
            },
            {
              title: '8. Contact',
              content: 'For questions about these Terms, contact us at legal@electroshop.com.',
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
