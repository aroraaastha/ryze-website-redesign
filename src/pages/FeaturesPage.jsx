import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function FeaturesPage() {
  return (
    <>
      <Navbar />

      <section className="py-20 px-8 max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">Features</h1>
        <p className="text-gray-600 mb-10">
          Ryze provides end-to-end AI optimization for ad campaigns.
        </p>

        <ul className="space-y-4 text-lg">
          <li>✔ AI campaign audits</li>
          <li>✔ Budget optimization</li>
          <li>✔ Creative performance insights</li>
          <li>✔ Multi-platform support</li>
        </ul>
      </section>

      <Footer />
    </>
  );
}
