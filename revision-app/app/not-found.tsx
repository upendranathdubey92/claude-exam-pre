import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <p className="eyebrow">404</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">Nothing here</h1>
      <p className="mt-4 text-muted">
        That page does not exist.{" "}
        <Link href="/" className="text-accent underline">
          Back to the domains
        </Link>
        .
      </p>
    </>
  );
}
