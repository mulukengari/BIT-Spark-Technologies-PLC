"use client";

import { useMemo, useState } from "react";
import { insightCategories, insights } from "@/lib/insights";

export default function InsightsCatalog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All topics");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return insights.filter((insight) => {
      const matchesCategory = category === "All topics" || insight.category === category;
      const searchableText = `${insight.title} ${insight.category} ${insight.summary}`.toLowerCase();
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [category, query]);

  return (
    <>
      <div className="insight-filters">
        <div className="product-search">
          <label className="sr-only" htmlFor="insight-search">Search technology guides</label>
          <input
            id="insight-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search technology guides"
          />
        </div>
        <div className="product-category">
          <label htmlFor="insight-category">Topic</label>
          <select id="insight-category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All topics</option>
            {insightCategories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>
      {filtered.length ? (
        <div className="content-grid insight-grid">
          {filtered.map(({ title, category: topic, summary }) => (
            <article className="content-card insight-card" key={title}>
              <span className="product-category-label">{topic}</span>
              <h2>{title}</h2>
              <p>{summary}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="catalog-empty" role="status">No guides match your search. Try another term or choose a different topic.</p>
      )}
      <p className="insights-editorial-note">
        These practical guides are evergreen information, not current product announcements or vendor-specific recommendations.
      </p>
    </>
  );
}
