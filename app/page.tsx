import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg mx-4 mb-10">
        <h1 className="text-5xl font-bold mb-4">Welcome to BhetGhat</h1>
        <p className="text-xl mb-8">Find your perfect match in the Nepali community</p>
        <div className="space-x-4">
          <Link href="/register" className="bg-white text-pink-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Get Started
          </Link>
          <Link href="/login" className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-pink-600 transition-colors">
            Login
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <h2 className="text-3xl font-bold mb-10">Why Choose BhetGhat?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">💕</div>
            <h3 className="text-xl font-semibold mb-2">Nepali Focused</h3>
            <p>Connect with people who share your culture and values.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
            <p>Your privacy and safety are our top priorities.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
            <p>Simple and intuitive interface for finding love.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white rounded-lg mx-4">
        <h2 className="text-3xl font-bold mb-4">Ready to Find Love?</h2>
        <p className="text-lg mb-8">Join thousands of Nepali singles already on BhetGhat.</p>
        <Link href="/register" className="bg-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-pink-700 transition-colors">
          Create Your Profile
        </Link>
      </section>
    </div>
  );
}
