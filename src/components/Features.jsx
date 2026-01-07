export default function Features() {
  return (
    <section className="py-20 px-8 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-12">Why Ryze?</h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-xl font-semibold">AI Optimization</h3>
          <p className="mt-3 text-gray-600">
            Automatically improves campaign performance using AI insights.
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-xl font-semibold">Smart Analytics</h3>
          <p className="mt-3 text-gray-600">
            Real-time dashboards that highlight what’s working.
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-xl font-semibold">Time Saving</h3>
          <p className="mt-3 text-gray-600">
            Reduce manual work and focus on scaling faster.
          </p>
        </div>
      </div>
    </section>
  );
}
