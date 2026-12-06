"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { productCategories, productTypes } from "@/lib/products";

export default function ProductCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [productType, setProductType] = useState("All product types");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return productCategories.filter((product) => {
      const matchesCategory = category === "All categories" || product.title === category;
      const matchesType = productType === "All product types" || product.productType === productType;
      const searchableText = `${product.title} ${product.description} ${product.productType}`.toLowerCase();
      const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);

      return matchesCategory && matchesType && matchesQuery;
    });
  }, [category, productType, query]);

  return (
    <>
      <div className="product-filters" aria-label="Product category filters">
        <div className="product-search">
          <Search size={17} aria-hidden="true" />
          <label className="sr-only" htmlFor="product-search">Search the catalog</label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Category, description or type"
          />
        </div>
        <div className="product-category">
          <label htmlFor="product-category">Category</label>
          <select id="product-category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All categories</option>
            {productCategories.map(({ title }) => <option key={title}>{title}</option>)}
          </select>
        </div>
        <div className="product-category">
          <label htmlFor="product-type">Product type</label>
          <select id="product-type" value={productType} onChange={(event) => setProductType(event.target.value)}>
            <option>All product types</option>
            {productTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </div>
      </div>
      <p className="catalog-note">
        Categories are not live inventory. We confirm configuration and availability for each enquiry.
      </p>
      {filtered.length > 0 ? (
        <div className="content-grid product-catalog-grid">
          {filtered.map(({ id, title, productType: type, description, icon: Icon }) => (
            <article className="content-card product-card" id={id} key={id}>
              <div className="product-card-icon"><Icon size={24} aria-hidden="true" /></div>
              <span className="product-category-label">{type}</span>
              <h2>{title}</h2>
              <p>{description}</p>
              <Link className="text-link" href={`/request-quote?product=${id}`}>
                Ask about this category <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-empty" role="status">
          <h2>No categories match those filters.</h2>
          <p>Clear a filter or tell us what your organization needs.</p>
          <Link className="button button-primary" href="/request-quote">Request product sourcing</Link>
        </div>
      )}
    </>
  );
}
