const values = [
  {
    name: 'Integrity',
    text: 'Upholding the highest ethical standards in all our operations and interactions, ensuring transparency and honesty in every aspect of our business.',
  },
  {
    name: 'Innovation',
    text: 'Constantly pursuing new technologies and methodologies to improve the efficacy of our products and services, pushing the boundaries of healthcare.',
  },
  {
    name: 'Customer-Centric Approach',
    text: 'Placing our clients at the centre of our operations, striving to understand and fulfil their needs with dedication and care.',
  },
  {
    name: 'Excellence',
    text: 'Striving for excellence in customer service to maintain the highest quality standards in everything we do.',
  },
];

export default function Values() {
  return (
    <section id="values" className="bg-navy text-white">
      <div className="wrap py-16 lg:py-24">
        <h2 className="text-4xl leading-tight font-bold">Our Values</h2>
        <dl className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.name}>
              <dt className="font-display text-xl font-bold text-sky">{value.name}</dt>
              <dd className="mt-2 leading-relaxed">{value.text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 border-t border-white/30 pt-10">
          <h3 className="font-display text-xl font-bold text-sky">Products &amp; Services</h3>
          <p className="mt-2 max-w-3xl leading-relaxed">
            <strong>Medical Devices:</strong> Providing cutting-edge medical devices, catering to the needs of hospitals and healthcare professionals.
          </p>
        </div>
      </div>
    </section>
  );
}
