import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col justify-center pt-28 pb-20">
      <p className="label text-steel-500">404</p>
      <h1 className="display mt-4 text-[44px] text-navy-900 sm:text-[64px]">Page not found.</h1>
      <div className="mt-8 flex gap-3">
        <Link href="/products" className="btn btn-dark">Browse products</Link>
        <Link href="/" className="btn btn-outline">Home</Link>
      </div>
    </section>
  );
}
