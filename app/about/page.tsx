export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-10 text-pink-600">About BhetGhat</h1>

      <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
        <p className="text-gray-700 mb-4">
          BhetGhat was born from the desire to create a safe, culturally sensitive dating platform
          specifically for the Nepali community. We understand the unique challenges and joys of
          connecting with someone who shares your heritage, language, and traditions.
        </p>
        <p className="text-gray-700 mb-4">
          Our name "BhetGhat" comes from Nepali, meaning "meeting place" - a space where hearts
          come together. We believe in fostering genuine connections that respect cultural values
          while embracing modern dating.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-700">
          To provide a trustworthy platform where Nepali singles can find meaningful relationships,
          build lasting connections, and celebrate love within their community.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">What Makes Us Different</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Culturally aware matching algorithms</li>
          <li>Verified profiles for safety</li>
          <li>Support for multiple languages</li>
          <li>Community-focused features</li>
          <li>Respect for traditional values</li>
        </ul>
      </div>
    </div>
  );
}