"use client";

import { useState } from "react";
import Link from "next/link";
import { assetPath } from "../lib/assetPath";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  { id: 1, name: "Classic 2 Piece Suit", category: "clothing - Millennium Studio", price: "N480,000", image: assetPath("https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/3rd-pic.jpg") },
  { id: 2, name: "Essential Brown Suit", category: "clothing - Millennium Studio", price: "N320,000", image: assetPath("https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/1st-pic.jpg") },
  { id: 3, name: "Modern Hoodie", category: "clothing - Millennium Studio", price: "N68,000", image: assetPath("https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80") },
  { id: 4, name: "Street Sneakers", category: "footwear - Millennium Studio", price: "N95,000", image: assetPath("https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80") },
  { id: 5, name: "White Trainers", category: "footwear - Millennium Studio", price: "N110,000", image: assetPath("https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80") },
  { id: 6, name: "Leather Boots", category: "footwear - Millennium Studio", price: "N100,000", image: assetPath("https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80") },
  { id: 7, name: "Everyday Watch", category: "accessories - Millennium Studio", price: "N125,000", image: assetPath("https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80") },
  { id: 8, name: "Classic Sunglasses", category: "accessories - Millennium Studio", price: "N25,000", image: assetPath("https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80") },
  { id: 9, name: "Exclusive Accessories", category: "accessories - Millennium Studio", price: "N60,000", image: assetPath("https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/7th-pic.jpg") },
  { id: 10, name: "Designer's Shoe", category: "Footwear - Millennium Studio", price: "N85,000", image: assetPath("https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/5th-pic.jpg") },
  { id: 11, name: "Quality Footwear", category: "Footwear - Millennium Studio", price: "N95,000", image: assetPath("https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/8th-pic.jpg") },
  { id: 12, name: "Exclusive Viena", category: "Footwear - Millennium Studio", price: "N90,000", image: assetPath("https://fpvhibczsrfsiliwpxhh.supabase.co/storage/v1/object/public/Pictures/9th-pic.jpg") },
];

export default function Page() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts = (activeCategory === "all"
    ? products
    : products.filter((product) => product.category.startsWith(activeCategory)
    )).slice(0, 12);

  return (
    <main className="w-full overflow-x-hidden">
      <Navbar />
      <div>
        <div className="container mx-auto px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
          <p className="text-sm font-semibold text-teal-500 sm:text-base">MILLENNIUM</p>
          <h1 className="break-words font-serif text-3xl font-bold sm:text-5xl lg:text-7xl">All Products</h1>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">{filteredProducts.length} items</p>
        </div>
        <hr />

        <div className="container mx-auto px-4 py-5 sm:px-6 sm:py-6 lg:px-10">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <input
              type="text"
              placeholder="search products"
              className="w-full min-w-0 rounded border px-4 py-3 text-base sm:flex-1 sm:px-6 sm:py-4 sm:text-lg"
            />
            <select className="w-full min-w-0 rounded border px-4 py-3 text-base sm:w-auto sm:shrink-0 sm:py-4 sm:text-lg" defaultValue="Featured">
              <option value="Featured">Featured</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 sm:mt-6 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:pb-0">
            {["all", "clothing", "footwear", "accessories"].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 border px-4 py-2 text-sm uppercase transition-all duration-300 sm:px-5 sm:text-base ${
                  activeCategory === category
                    ? "bg-teal-500 text-white border-teal-500 shadow-md"
                    : "bg-white hover:bg-teal-500 hover:text-white hover:border-teal-500 hover:shadow-md"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4 pb-10 sm:px-6 sm:pb-16 lg:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group flex min-w-0 flex-col overflow-hidden rounded-lg border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-500 hover:shadow-xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex min-w-0 flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-3">
                    <div className="min-w-0">
                      <p className="break-words text-xs capitalize text-gray-500 sm:text-sm">{product.category}</p>
                      <h2 className="break-words text-base font-bold sm:text-lg">{product.name}</h2>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-teal-600 sm:text-base">{product.price}</p>
                  </div>
                  <Link
                    href="/checkout"
                    className="mt-auto mt-4 block w-full rounded bg-teal-500 px-4 py-3 text-center font-semibold text-white transition hover:bg-teal-600"
                  >
                    Add to Cart
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <hr className="h-px border-0 bg-blue-800" />
      <Footer />
    </main>
  )
}
