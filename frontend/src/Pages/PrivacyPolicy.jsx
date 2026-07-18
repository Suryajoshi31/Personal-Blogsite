import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-6 bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
        
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">1. Information We Collect</h2>
            <p>Welcome to BlogSite. We collect information you provide directly to us, such as when you create or modify your account, publish posts, or communicate with us. This includes your name, email address, profile picture (avatar), and any other information you choose to provide.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">2. How We Use Information</h2>
            <p>We use the information we collect to provide, maintain, and improve our services, to develop new ones, and to protect BlogSite and our users. For instance, we use your information to personalize your experience, display your authored posts, and manage your saved and liked blogs.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">3. Sharing of Information</h2>
            <p>We do not share your personal information with companies, organizations, or individuals outside of BlogSite except in the following cases: with your consent, for legal reasons, or to protect our rights and the safety of our users.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">4. Security</h2>
            <p>We work hard to protect BlogSite and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold. We use secure authentication (like JWT tokens and encrypted passwords) to protect your account data.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">5. Your Choices</h2>
            <p>You can review, edit, or delete your personal data at any time from your Profile page. If you wish to delete your account entirely, please contact our support team.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
