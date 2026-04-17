export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Al Rashdan Tours & Travels
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Your trusted partner for spiritual journeys since 2010
          </p>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Our Story
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Al Rashdan Tours & Travels has been dedicated to providing exceptional Umrah services for over a decade.
              Founded with a vision to make spiritual journeys accessible and comfortable for Muslims worldwide,
              we have successfully served thousands of pilgrims from across the globe.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              To facilitate meaningful and spiritually enriching Umrah experiences by providing comprehensive,
              reliable, and high-quality travel services. We strive to ensure that every pilgrim can focus
              on their worship without worrying about logistics and arrangements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Why Choose Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-emerald-600 mb-2">Experienced Team</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Our team consists of experienced professionals with deep knowledge of Umrah procedures and Saudi regulations.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-emerald-600 mb-2">Licensed & Certified</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Fully licensed by Saudi authorities with all necessary certifications for Umrah operations.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-emerald-600 mb-2">24/7 Support</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Round-the-clock assistance throughout your journey, from booking to return home.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-emerald-600 mb-2">Trusted Partners</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Partnerships with reputable hotels, airlines, and transportation providers in Saudi Arabia.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li><strong>Integrity:</strong> Transparent pricing and honest service</li>
              <li><strong>Excellence:</strong> Commitment to the highest standards of service</li>
              <li><strong>Compassion:</strong> Understanding and respecting the spiritual nature of Umrah</li>
              <li><strong>Reliability:</strong> Consistent and dependable service delivery</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}