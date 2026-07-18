import React from 'react';

const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-6 bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Terms of Service</h1>
        
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using BlogSite, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">2. Content and Conduct</h2>
            <p>As a blogging platform, we allow users to post content. You are entirely responsible for all content that you upload, post, or otherwise make available via the service. We reserve the right to remove any content that violates these Terms, including spam, offensive material, or copyrighted content without authorization.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">3. User Accounts</h2>
            <p>To use certain features of the service, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">4. Intellectual Property</h2>
            <p>You retain your rights to any content you submit, post or display on or through the services. By submitting, posting or displaying content on or through the services, you grant us a worldwide, non-exclusive, royalty-free license to use, copy, reproduce, process, adapt, modify, publish, transmit, display and distribute such content.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">5. Termination</h2>
            <p>We may terminate or suspend access to our service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
