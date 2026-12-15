import Link from "next/link";
import { Container } from "@/shared/layout/Container";
import { RECENT_JOBS } from "@/content/recent-jobs";
import { brands } from "@/content/brands";
import type { RecentJob, Service } from "@/types";
import ArrowIcon from "@/shared/icons/right-arrow.svg";

type Props = { service: Service };

const MAX_JOBS = 6;

const brandName = (id?: string) => {
  if (!id) return undefined;
  const brand = brands.find((b) => b.id === id);
  return brand ? brand.name : id.charAt(0).toUpperCase() + id.slice(1);
};

// Newest first: a job's own update date, else the day the repair was done.
const sortKey = (job: RecentJob) =>
  job.updated ?? (job.date ? job.date.split(".").reverse().join("-") : "");

/**
 * Real jobs for this appliance, each naming the brand and the city. They are
 * the service page's evidence that the work is done across the area, and
 * their links carry "service + city" relevance to the job pages, which link
 * on to the city pages. Hidden when there is no job for the appliance yet.
 */
export function ServiceJobs({ service }: Props) {
  const jobs = RECENT_JOBS.filter((job) => job.service === service.title)
    .sort((a, b) => sortKey(b).localeCompare(sortKey(a)))
    .slice(0, MAX_JOBS);

  if (jobs.length === 0) return null;

  return (
    <section className="bg-white pb-8 lg:pb-16">
      <Container>
        <h2 className="font-work-sans font-bold text-dark text-[18px] leading-6 lg:text-[24px] lg:leading-8 mb-4 lg:mb-6">
          Recent {service.title} Jobs Across Greater Cleveland
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {jobs.map((job) => {
            const label = [brandName(job.brand), job.location]
              .filter(Boolean)
              .join(" · ");
            return (
              <Link
                key={job.id}
                href={`/jobs/${job.slug}`}
                className="bg-[#F6F6F6] rounded-2xl p-4 lg:p-6 hover:bg-brand/5 transition-colors"
              >
                {label && (
                  <p className="font-manrope font-semibold text-xs uppercase tracking-wide text-brand mb-1">
                    {label}
                  </p>
                )}
                <h3 className="font-work-sans font-bold text-dark text-[16px] leading-5.5 mb-1">
                  {job.problem}
                </h3>
                <span className="inline-flex items-center gap-1 font-manrope text-xs font-semibold text-brand">
                  See the repair
                  <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
