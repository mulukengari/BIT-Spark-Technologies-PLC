import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProductCategoryHighlights() {
  return (
    <section className="section product-highlights">
      <div className="container">
        <div className="product-summary">
          <div>
            <span className="kicker">Technology catalog</span>
            <h2>Find technology that fits your requirements</h2>
            <p>Browse categories and share your needs for a tailored quotation.</p>
          </div>
          <Link className="button button-primary" href="/products">
            Browse the catalog <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
