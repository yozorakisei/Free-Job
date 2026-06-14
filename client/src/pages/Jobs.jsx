import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X, Briefcase } from "lucide-react";
import api from "../api/client.js";
import JobCard, { JobCardSkeleton } from "../components/JobCard.jsx";
import EmptyState from "../components/EmptyState.jsx";

const CATEGORIES = [
  "Web Development",
  "Mobile Development",
  "Design & Creative",
  "Writing",
  "Marketing",
  "Data Science",
  "DevOps",
  "Other",
];
const LEVELS = [
  ["entry", "Entry"],
  ["intermediate", "Intermediate"],
  ["expert", "Expert"],
];
const SORTS = [
  ["newest", "Newest"],
  ["budget_high", "Budget: High to Low"],
  ["budget_low", "Budget: Low to High"],
  ["oldest", "Oldest"],
];

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(params.get("search") || "");
  const [showFilters, setShowFilters] = useState(false);

  const category = params.get("category") || "";
  const budgetType = params.get("budgetType") || "";
  const experienceLevel = params.get("experienceLevel") || "";
  const sort = params.get("sort") || "newest";
  const page = Number(params.get("page") || 1);

  const update = useCallback(
    (patch) => {
      const next = new URLSearchParams(params);
      Object.entries(patch).forEach(([k, v]) => {
        if (v) next.set(k, v);
        else next.delete(k);
      });
      if (!("page" in patch)) next.delete("page");
      setParams(next);
    },
    [params, setParams]
  );

  useEffect(() => {
    setLoading(true);
    api
      .get("/jobs", { params: Object.fromEntries(params) })
      .then(({ data }) => {
        setJobs(data.jobs);
        setMeta({ page: data.page, pages: data.pages, total: data.total });
      })
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, [params]);

  const submitSearch = (e) => {
    e.preventDefault();
    update({ search: searchInput });
  };

  const activeFilters = [category, budgetType, experienceLevel].filter(Boolean).length;

  return (
    <div className="container-app py-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
          Find your next project
        </h1>
        <p className="mt-2 text-ink-500">
          {loading ? "Searching…" : `${meta.total} open job${meta.total === 1 ? "" : "s"} available`}
        </p>
      </header>

      <form onSubmit={submitSearch} className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100">
          <Search size={18} className="text-ink-400" />
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search jobs by title, skill or keyword"
            className="w-full bg-transparent py-3 text-sm focus:outline-none"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                update({ search: "" });
              }}
            >
              <X size={16} className="text-ink-400 hover:text-ink-700" />
            </button>
          )}
        </div>
        <button type="submit" className="btn-primary btn-md">Search</button>
        <button
          type="button"
          onClick={() => setShowFilters((s) => !s)}
          className="btn-outline btn-md lg:hidden"
        >
          <SlidersHorizontal size={16} /> Filters
          {activeFilters > 0 && (
            <span className="ml-1 rounded-full bg-brand-500 px-1.5 text-xs text-white">
              {activeFilters}
            </span>
          )}
        </button>
      </form>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filters sidebar */}
        <aside className={`${showFilters ? "block" : "hidden"} lg:block`}>
          <div className="card sticky top-20 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-ink-900">Filters</h3>
              {activeFilters > 0 && (
                <button
                  onClick={() =>
                    update({ category: "", budgetType: "", experienceLevel: "" })
                  }
                  className="text-xs font-semibold text-brand-600 hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            <FilterGroup label="Category">
              <select
                value={category}
                onChange={(e) => update({ category: e.target.value })}
                className="input"
              >
                <option value="">All categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </FilterGroup>

            <FilterGroup label="Budget type">
              <div className="flex flex-wrap gap-2">
                {[["", "Any"], ["fixed", "Fixed"], ["hourly", "Hourly"]].map(
                  ([val, lbl]) => (
                    <Pill
                      key={lbl}
                      active={budgetType === val}
                      onClick={() => update({ budgetType: val })}
                    >
                      {lbl}
                    </Pill>
                  )
                )}
              </div>
            </FilterGroup>

            <FilterGroup label="Experience level">
              <div className="flex flex-col gap-1.5">
                {[["", "Any level"], ...LEVELS].map(([val, lbl]) => (
                  <label
                    key={lbl}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-ink-700 hover:bg-ink-50"
                  >
                    <input
                      type="radio"
                      name="level"
                      checked={experienceLevel === val}
                      onChange={() => update({ experienceLevel: val })}
                      className="accent-brand-500"
                    />
                    {lbl}
                  </label>
                ))}
              </div>
            </FilterGroup>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-ink-500">
              {!loading && `Showing ${jobs.length} of ${meta.total}`}
            </p>
            <select
              value={sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
            >
              {SORTS.map(([val, lbl]) => (
                <option key={val} value={val}>{lbl}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <JobCardSkeleton key={i} />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <EmptyState
              icon={Briefcase}
              title="No jobs found"
              subtitle="Try adjusting your search or filters to see more results."
            />
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                {jobs.map((job, i) => (
                  <JobCard key={job._id} job={job} index={i} />
                ))}
              </div>

              {meta.pages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => update({ page: String(page - 1) })}
                    className="btn-outline btn-sm"
                  >
                    Previous
                  </button>
                  {Array.from({ length: meta.pages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => update({ page: String(i + 1) })}
                      className={`h-9 w-9 rounded-lg text-sm font-semibold transition ${
                        page === i + 1
                          ? "bg-brand-500 text-white"
                          : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    disabled={page >= meta.pages}
                    onClick={() => update({ page: String(page + 1) })}
                    className="btn-outline btn-sm"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }) {
  return (
    <div className="mt-5 border-t border-ink-100 pt-4 first:mt-4">
      <p className="mb-2 text-sm font-semibold text-ink-800">{label}</p>
      {children}
    </div>
  );
}

function Pill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
        active
          ? "bg-brand-500 text-white"
          : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"
      }`}
    >
      {children}
    </button>
  );
}
