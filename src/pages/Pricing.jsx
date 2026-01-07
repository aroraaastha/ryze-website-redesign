import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Pricing() {
  return (
    <>
      <Navbar />

      <section className="py-20 px-8 bg-gray-50 text-center">
        <h1 className="text-5xl font-bold mb-6">Pricing</h1>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-semibold">Starter</h3>
            <p className="text-3xl font-bold mt-4">Free</p>
          </div>

          <div className="bg-white p-6 rounded shadow border-2 border-black">
            <h3 className="text-xl font-semibold">Pro</h3>
            <p className="text-3xl font-bold mt-4">₹999 / mo</p>
          </div>

          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-semibold">Enterprise</h3>
            <p className="text-3xl font-bold mt-4">Custom</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
