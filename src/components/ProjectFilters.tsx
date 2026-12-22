import FilterTabs from "@/components/FilterTabs";
import Icon from "@/components/Icon";
import { projectFilters } from "@/data/portfolio-data";
import type { useProjectFilter } from "@/hooks/use-project-filter";

const ProjectFilters = ({ domain, setDomain, query, setQuery, matches, total }: ReturnType<typeof useProjectFilter>) => (
  <div className="flex flex-col gap-4 border-b pb-6 xl:flex-row xl:items-center xl:justify-between">
    <FilterTabs
      label="Project categories"
      options={projectFilters.map((filter) =>
        filter.id === "all" ? { ...filter, label: `${filter.label} (${total})` } : filter
      )}
      value={domain}
      onChange={(id) => setDomain(id)}
    />
    <div className="flex flex-wrap items-center gap-4">
      <label className="relative block w-64 max-w-full">
        <span className="sr-only">Filter projects by technology or keyword</span>
        <Icon name="search" className="absolute left-3 top-2 text-foreground" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter by stack or keyword..."
          className="label-mono panel h-9 w-full pl-9 pr-3 placeholder:text-muted-foreground/70"
        />
      </label>
      <p role="status" className="label-mono uppercase text-sky">
        Showing {matches.length} / {total}
      </p>
    </div>
  </div>
);

export default ProjectFilters;
