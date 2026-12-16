import Link from "next/link";
export default function NotFound() {
  return (
    <div className="shell not-found">
      <h1>Page not found</h1>
      <p>This page does not exist.</p>
      <Link className="text-link" href="/">
        Back to DataBridge
      </Link>
    </div>
  );
}
