export default function Terms() {
  return (
    <div className="py-14 px-6 md:px-16 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-text-dark mb-6">Terms of Use</h1>
        <p className="text-text-light mb-10">Last updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-8 text-text-dark">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="leading-relaxed">
              By accessing and using the SaveRide Cameroun platform, you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use this platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Purpose of the Platform</h2>
            <p className="leading-relaxed">
              SaveRide Cameroun is a citizen-led initiative designed to improve road safety in Cameroon through participative reporting of traffic infractions and accidents. The platform collects data to support advocacy efforts and inform policy decisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. User Responsibilities</h2>
            <p className="leading-relaxed mb-3">When submitting a report, you agree to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide truthful and accurate information</li>
              <li>Not submit false, misleading, or defamatory reports</li>
              <li>Respect the privacy and safety of others</li>
              <li>Not use the platform for any illegal or malicious purposes</li>
              <li>Only upload media that you have the right to share</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Collection and Use</h2>
            <p className="leading-relaxed">
              Information submitted through this platform will be collected, stored, and analyzed for road safety purposes. Data may be shared with authorities, researchers, and advocacy organizations to support road safety initiatives. For more details, please refer to our Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Anonymity and Privacy</h2>
            <p className="leading-relaxed">
              Contact information is optional. Reports can be submitted anonymously. However, providing contact details may help with verification and follow-up. All personal information will be handled in accordance with our Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Content Moderation</h2>
            <p className="leading-relaxed">
              SaveRide Cameroun reserves the right to review, validate, or reject any report submitted through the platform. Reports containing false information, inappropriate content, or violating these terms may be removed without notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Limitation of Liability</h2>
            <p className="leading-relaxed">
              SaveRide Cameroun is a reporting platform and does not guarantee any specific action or outcome from submitted reports. We are not responsible for any disputes, legal consequences, or damages arising from the use of this platform.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Intellectual Property</h2>
            <p className="leading-relaxed">
              By uploading media to the platform, you grant SaveRide Cameroun a non-exclusive license to use, reproduce, and display the content for road safety advocacy purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Changes to Terms</h2>
            <p className="leading-relaxed">
              SaveRide Cameroun reserves the right to modify these Terms of Use at any time. Continued use of the platform after changes constitutes acceptance of the revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Governing Law</h2>
            <p className="leading-relaxed">
              These Terms of Use are governed by the laws of the Republic of Cameroon. Any disputes arising from the use of this platform shall be resolved in accordance with Cameroonian law.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Contact Information</h2>
            <p className="leading-relaxed">
              For questions or concerns regarding these Terms of Use, please contact us at contact@saveride.cm
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
