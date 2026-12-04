import Image from "next/image";
import Navbar from "../components/Navbar";                                                                                                                                                                            
import Footer from "../components/Footer";
import { assetPath } from "../lib/assetPath";
import Pics3 from "../components/Pics3";
export default function Page() {
  return (
    <main className="overflow-hidden">
      <Navbar />

      <div className="relative mb-8 h-[260px] w-full overflow-hidden rounded-lg sm:h-[350px]">
        <Image
          src="https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/13th-pic.png"
          alt="Millennium menswear"
          width={1600}
          height={900}
          priority
          className="h-full w-full rounded-lg object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <p className="mb-2 text-sm font-semibold tracking-widest text-teal-300 sm:text-base">OUR PURPOSE</p>
          <h1 className="font-serif text-4xl font-bold sm:text-7xl lg:text-9xl">What we</h1>
          <h1 className="mt-1 font-serif text-4xl font-bold text-teal-300 sm:mt-3 sm:text-7xl lg:text-9xl">Stand for</h1>
        </div>
      </div>

      <section className="mx-4 mt-10 rounded-lg border border-blue-200 sm:mx-6 lg:mx-auto lg:max-w-6xl">
        <div className="px-4 py-6 sm:px-8 sm:py-10">
          <h1 className="my-4 font-serif text-4xl font-bold text-teal-100 sm:text-5xl">01</h1>
          <p className="my-4 text-teal-500">OUR MISSION</p>
          <h1 className="my-4 font-serif text-3xl font-bold sm:text-5xl">Fashion that moves with you</h1>
          <p className="my-4 max-w-4xl leading-relaxed">
            We are there for every man to dress with intention through distinctive, dependable menswear that balances
            modern style, lasting quality, and honest value. We make confidence easier to wear—from everyday moments to
            defining occasions.
          </p>
        </div>

        <hr />

        <div className="relative h-[520px] w-full overflow-hidden rounded-b-lg sm:h-[700px] lg:h-[900px]">
          <Image
            src="https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/14th-pic.jpg"
            alt="Accessories"
            width={1600}
            height={900}
            className="h-full w-full rounded-b-lg object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/35 to-transparent px-4 py-6 text-white sm:px-8 sm:py-10">
            <h1 className="font-serif text-4xl font-bold opacity-50 sm:text-5xl">02</h1>
            <p className="my-3 text-teal-300 sm:my-4">OUR VISION</p>
            <h1 className="my-3 max-w-4xl font-serif text-3xl font-bold sm:my-4 sm:text-5xl">
              To shape the future of African menswear.
            </h1>
            <p className="mb-2 max-w-4xl leading-relaxed sm:my-4">
              We envision Millenium as the most trusted destination for contemporary menswear—setting a
              standard where thoughtful design, personal service, and accessible style inspire men everywhere to show up
              with confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="my-16 bg-blue-200 py-10 sm:my-24 sm:py-14">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-6xl sm:w-[calc(100%-3rem)]">
          <h6 className="py-3 text-sm font-semibold text-teal-500 sm:py-5">WHAT WE STAND FOR</h6>
          <h1 className="my-4 font-serif text-4xl font-bold sm:text-5xl">Our Values</h1>
          <div className="grid gap-8 py-5 text-lg sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            <article>
              <hr />
              <p className="py-3 text-3xl font-bold text-teal-100">01</p>
              <p className="py-2 font-bold">Quality Without Compromise</p>
              <p className="py-2 leading-relaxed">Every piece in our catalog meets a strict quality bar. We source carefully, inspect thoroughly, and only offer what we'd wear ourselves.</p>
            </article>
            <article>
              <hr />
              <p className="py-3 text-3xl font-bold text-teal-100">02</p>
              <p className="py-2 font-bold">Accessible Style</p>
              <p className="py-2 leading-relaxed">Great fashion shouldn't require a luxury budget. We price honestly so more people can build wardrobes they're proud of.</p>
            </article>
            <article className="sm:col-span-2 lg:col-span-1">
              <hr />
              <p className="py-3 text-3xl font-bold text-teal-100">03</p>
              <p className="py-2 font-bold">Customer First</p>
              <p className="py-2 leading-relaxed">From first click to front door, your experience is our obsession. Responsive support, easy returns, and fast delivery are non-negotiable.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="my-12 px-4 sm:my-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="my-4 text-teal-500">BEHIND THE BRAND</p>
          <h1 className="mb-6 font-serif text-4xl font-bold sm:text-5xl">The Team</h1>
          <Pics3 />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-y-10 bg-blue-200 px-4 py-16 text-center sm:grid-cols-4 sm:px-6 sm:py-20 lg:py-24">
        <div>
          <h1 className="font-serif text-4xl font-bold text-teal-500 sm:text-5xl lg:text-7xl">Nationwide</h1>
          <p className="mt-2 text-sm">DELIVERY</p>
        </div>
        <div>
          <h1 className="font-serif text-4xl font-bold text-teal-500 sm:text-5xl lg:text-7xl">5K+</h1>
          <p className="mt-2 text-sm">HAPPY CUSTOMERS</p>
        </div>
        <div>
          <h1 className="font-serif text-4xl font-bold text-teal-500 sm:text-5xl lg:text-7xl">200+</h1>
          <p className="mt-2 text-sm">PRODUCTS</p>
        </div>
        <div>
          <h1 className="font-serif text-4xl font-bold text-teal-500 sm:text-5xl lg:text-7xl">99.5%</h1>
          <p className="mt-2 text-sm">UPTIME GOAL</p>
        </div>
      </section>

      <hr />
      <Footer />
    </main>
  );
}
