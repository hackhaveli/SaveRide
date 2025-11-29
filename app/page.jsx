import Link from 'next/link';
import { AlertTriangle, Car, Upload, Send, Shield, Users, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <section className="py-20 md:py-28 px-6 md:px-16 bg-gradient-to-br from-white to-bg-light">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6 leading-tight">
            Help Make Cameroon's Roads Safer
          </h1>
          <p className="text-lg md:text-xl text-text-light max-w-3xl mx-auto mb-10 leading-relaxed">
            Report traffic infractions and accidents to build a safer driving culture. Your voice matters in creating change.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/report/infraction"
              className="bg-primary text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-primary-dark transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
            >
              Report Infraction
            </Link>
            <Link
              href="/report/accident"
              className="bg-accent-yellow text-text-dark px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-yellow-500 transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
            >
              Report Accident
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 px-6 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-6">Our Mission</h2>
          <p className="text-lg text-text-light leading-relaxed max-w-4xl mx-auto">
            Road accidents are a major issue in Cameroon, mainly caused by reckless driving behaviors such as speeding, overloading, drunk driving, and dangerous overtaking. SaveRide Cameroun is a citizen-led initiative that empowers you to report these incidents, helping authorities identify problem areas and take action. Together, we can build a comprehensive database to advocate for better road safety policies.
          </p>
        </div>
      </section>

      <section className="py-14 px-6 md:px-16 bg-bg-light">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-12 text-center">How It Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-300">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Car className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">Capture the Incident</h3>
              <p className="text-text-light leading-relaxed">
                Witness a traffic infraction or accident? Take photos or videos as evidence. Safety first!
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-300">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">Upload Details</h3>
              <p className="text-text-light leading-relaxed">
                Fill out a simple form with location, vehicle details, and description. Upload your evidence securely.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all duration-300">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                <Send className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">Submit Report</h3>
              <p className="text-text-light leading-relaxed">
                Your report is reviewed and added to our database, contributing to safer roads for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 px-6 md:px-16 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-12 text-center">Why Report?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-9 h-9 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-text-dark mb-2">Protect Lives</h3>
              <p className="text-text-light">
                Your reports help identify dangerous drivers and prevent future accidents.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-9 h-9 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-text-dark mb-2">Build Community</h3>
              <p className="text-text-light">
                Join thousands of citizens working together for safer roads in Cameroon.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-9 h-9 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-text-dark mb-2">Drive Change</h3>
              <p className="text-text-light">
                Data-driven advocacy leads to better policies and enforcement from authorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 px-6 md:px-16 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
          <p className="text-lg mb-8 opacity-90">
            Every report counts. Help us build a comprehensive database to advocate for safer roads.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/report/infraction"
              className="bg-white text-primary px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg"
            >
              Report Infraction
            </Link>
            <Link
              href="/report/accident"
              className="bg-accent-yellow text-text-dark px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-yellow-500 transition-all shadow-lg"
            >
              Report Accident
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
