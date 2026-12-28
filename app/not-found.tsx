import Link from "next/link";
import { Brand } from "@/components/brand";
export default function NotFound() {
  return (
    <main className="wrap page narrow">
      <Brand />
      <div className="eyebrow" style={{ marginTop: 32 }}>
        404 · PAGE NOT FOUND
      </div>
      <h1>Page not found.</h1>
      <p>The page you are looking for is unavailable.</p>
      <Link className="btn primary" href="/">
        Back to home
      </Link>
    </main>
  );
}
