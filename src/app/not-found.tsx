import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-forest px-6 text-center text-ivory">
      <div>
        <p className="font-script text-6xl text-gold">Oops</p>
        <h1 className="mt-4 text-5xl sm:text-6xl">This page has wandered off</h1>
        <p className="mt-4 text-ivory/65">The page you are looking for doesn&apos;t exist.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-ivory">Back to Home</Link>
          <Link href="/products" className="btn-outline-light">View Products</Link>
        </div>
      </div>
    </section>
  );
}
