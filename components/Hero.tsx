import LabIllustration from '@/components/LabIllustration';

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-maroon text-white">
      <div className="wrap grid gap-x-10 lg:grid-cols-2">
        <div className="self-center pt-14 pb-10 lg:py-24">
          <h1 className="text-5xl leading-[1.08] font-bold md:text-6xl">Our Mission</h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            To deliver reliable, cost-effective, and advanced healthcare solutions that contribute to the well-being and longevity of individuals, fostering a healthier and happier society.
          </p>
        </div>
        <LabIllustration className="block w-full max-w-xl self-end justify-self-center lg:max-w-none" />
      </div>
    </section>
  );
}
