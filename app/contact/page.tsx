import Image from "next/image"
import { assetPath } from "../lib/assetPath";
import Navbar from "../components/Navbar";                                                                                                                                                                            
import Footer from "../components/Footer";

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 md:px-10 md:py-12">
        <p className="text-teal-500">GET IN TOUCH</p>
        <h1 className="font-serif text-4xl font-bold sm:text-5xl md:text-7xl">Contact Us</h1>
       <hr/>
       <div className="my-8 md:my-15">
         <h1 className="text-xl font-bold sm:text-2xl">We'd love to hear from you.</h1>
         <p className="mt-2 max-w-3xl leading-relaxed"> Whether you have a question about your order, need help finding
         the right size, or just want to say hello — our team is here for you.
          Reach us through any of the channels below.</p>
       </div>
       <div className="my-6 flex items-start gap-4 sm:my-10 sm:gap-5">
         <Image
            src="https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/icons8-location-32.png"
            alt="Phone"
            width={50}
            height={100}
            className="h-[50px] w-[50px] shrink-0 rounded-lg border-2 border-black p-2"
          />
         <span>
           <h1>PHONE</h1>
           <p className="break-words">08030929606</p>
         </span>
       </div>
       <div className="my-6 flex items-start gap-4 sm:my-10 sm:gap-5">
         <Image
            src="https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/icons8-gmail-32.png"
            alt="Email"
            width={50}
            height={100}
            className="h-[50px] w-[50px] shrink-0 rounded-lg border-2 border-black p-2"
          />
         <span className="min-w-0">
           <h1 className="font-bold">E-MAIL</h1>
           <p className="break-all">titoizunobi@gmail.com</p>
         </span>
       </div>
       <div className="mb-12 mt-6 flex items-start gap-4 sm:mb-16 sm:mt-10 sm:gap-5 md:mb-25">
         <Image
           src="https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/icons8-location-32.png"
           alt="Location"
           width={50}
           height={100}
           className="h-[50px] w-[50px] shrink-0 rounded-lg border-2 border-black p-2"
          />
         <span className="min-w-0">
           <h1 className="font-bold">ADDRESS</h1>
           <p>14 Adeola Odeku Street, Victoria Island, Lagos, Nigeria</p>
         </span>
       </div>
       <hr/>
       <h1 className="mt-8 font-bold md:mt-10">FOLLOW US</h1>
       <div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:gap-10">
        <button className="block rounded border-2 border-black px-4 py-3 text-left transition hover:border-teal-600 hover:text-teal-600"> <p className="font-bold">INSTAGRAM</p> <p className="break-all">@ millennium.ng</p></button>
        <button className="block rounded border-2 border-black px-4 py-3 text-left transition hover:border-teal-600 hover:text-teal-600"> <p className="font-bold">FACEBOOK</p> <p>Millennium Nigeria</p> </button>
        <button className="block rounded border-2 border-black px-4 py-3 text-left transition hover:border-teal-600 hover:text-teal-600 sm:col-span-2 md:col-span-1">  <p className="font-bold">LINKEDIN</p> <p>Millennium Fashion</p> </button>
       </div>
      <div>
        <form>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-bold">Name</span>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                className="w-full rounded border border-gray-400 px-4 py-3"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-bold">Email</span>
              <input
                type="email"
                name="email"
                placeholder="Your email"
                className="w-full rounded border border-gray-400 px-4 py-3"
              />
            </label>
          </div>
          <label className="mt-5 flex flex-col gap-2">
            <span className="font-bold">Subject</span>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full rounded border border-gray-400 px-4 py-3"
            />
          </label>
          <label className="mt-5 flex flex-col gap-2">
            <span className="font-bold">Message</span>
            <textarea
              name="message"
              placeholder="Write your message" 
              rows={7}
              className="w-full resize-y rounded border border-gray-400 px-4 py-3"
            />
          </label>
        <button className="mt-8 w-full rounded bg-teal-400 px-4 py-4 text-xl font-bold transition hover:bg-teal-500 sm:mt-10 sm:py-5 sm:text-2xl"> SEND MESSAGE</button>
        </form>
      </div>
      </div>
      <hr />
      <Footer />
   </main>
  )
}
