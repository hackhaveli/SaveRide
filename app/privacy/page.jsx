export default function Privacy() {
  return (
    <div className="py-14 px-6 md:px-16 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-text-dark mb-6">Privacy Policy</h1>
        <p className="text-text-light mb-10">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-8 text-text-dark">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
            <p className="leading-relaxed">
              SaveRide Cameroun is committed to protecting the privacy of users who contribute to road safety by reporting traffic infractions and accidents. This Privacy Policy explains how we collect, use, store, and protect your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
            <p className="leading-relaxed mb-3">We collect the following types of information when you submit a report:</p>

            <h3 className="text-lg font-semibold mt-4 mb-2">Required Information:</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Type of incident (infraction or accident)</li>
              <li>Date, time, and location of the incident</li>
              <li>Vehicle details (license plate, type, agency, route)</li>
              <li>Description of the incident</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2">Optional Information:</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>GPS coordinates</li>
              <li>Photos and videos as evidence</li>
              <li>Contact information (phone or email)</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4 mb-2">Automatically Collected Information:</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>IP address and device information</li>
              <li>Browser type and version</li>
              <li>Submission timestamp</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
            <p className="leading-relaxed mb-3">The information collected is used for the following purposes:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Building a database of road safety incidents in Cameroon</li>
              <li>Generating statistics and reports for advocacy purposes</li>
              <li>Identifying patterns and high-risk areas for road accidents</li>
              <li>Supporting evidence-based policy recommendations</li>
              <li>Verifying reports and following up when necessary</li>
              <li>Sharing aggregated data with authorities and road safety organizations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Sharing and Disclosure</h2>
            <p className="leading-relaxed mb-3">We may share your information in the following circumstances:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>With Authorities:</strong> Aggregated or specific reports may be shared with government agencies, police, and transport authorities to support enforcement and policy-making</li>
              <li><strong>With Researchers:</strong> Anonymized data may be shared with academic institutions and researchers studying road safety</li>
              <li><strong>With Advocacy Partners:</strong> Data may be shared with road safety organizations for advocacy campaigns</li>
              <li><strong>Legal Requirements:</strong> We may disclose information if required by law or in response to valid legal requests</li>
            </ul>
            <p className="leading-relaxed mt-3">
              Personal contact information is never shared without your explicit consent, except when legally required.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
            <p className="leading-relaxed">
              We implement appropriate technical and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Data Retention</h2>
            <p className="leading-relaxed">
              Reports submitted to SaveRide Cameroun will be retained indefinitely for statistical analysis and advocacy purposes. Personal contact information may be deleted upon request, but incident reports will remain in the database as they contribute to public safety research.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
            <p className="leading-relaxed mb-3">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Access the information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal contact information</li>
              <li>Withdraw consent for data processing (where applicable)</li>
              <li>File a complaint with relevant data protection authorities</li>
            </ul>
            <p className="leading-relaxed mt-3">
              To exercise these rights, please contact us at contact@saveride.cm
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Children's Privacy</h2>
            <p className="leading-relaxed">
              SaveRide Cameroun is not intended for use by individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that a child has provided us with personal information, we will take steps to delete it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Cookies and Tracking</h2>
            <p className="leading-relaxed">
              Our platform may use cookies and similar technologies to improve user experience and analyze platform usage. You can control cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Changes to This Privacy Policy</h2>
            <p className="leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. Continued use of the platform after changes constitutes acceptance of the revised policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact Us</h2>
            <p className="leading-relaxed">
              If you have any questions or concerns about this Privacy Policy or how your information is handled, please contact us at:
            </p>
            <p className="leading-relaxed mt-3">
              Email: contact@saveride.cm<br />
              Phone: +237 6XX XXX XXX
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
