import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100svh-20rem)] items-center justify-center py-20">
      <div className="px-4 text-center">
        <p className="mb-4 font-bold text-6xl text-accent-text">404</p>
        <h1 className="mb-2 font-bold text-2xl">Page not found</h1>
        <p className="mb-8 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-medium text-white transition-colors hover:bg-accent-hover"
          href="/"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
