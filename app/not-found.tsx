import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function NotFound() {
  return (
    <div className="shell subpage">
      <div className="page-intro">
        <div className="eyebrow">404</div>
        <h1>Page not found.</h1>
        <p>This address doesn’t match an entry in the atlas.</p>
      </div>
      <Link className="btn btn-primary" href="/#library">
        Return to the library <ArrowRight size={15} />
      </Link>
    </div>
  );
}
