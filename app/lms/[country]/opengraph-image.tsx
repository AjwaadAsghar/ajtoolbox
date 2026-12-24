import { cityList, COUNTRY_PAGES, countryPage } from "@/lib/countries";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "An LMS for tuition centres in the Gulf, by AJ Toolbox";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => COUNTRY_PAGES.map((c) => ({ country: c.slug }));

export default async function Image({ params }: { params: Promise<{ country: string }> }) {
  const c = countryPage((await params).country)!;
  return renderOg({
    eyebrow: `ajtoolbox.com/lms/${c.slug}`,
    title: `An LMS for tuition centres in ${c.name}.`,
    subtitle: `${cityList(c.cities)}. Live classes, recordings, tests, fees in ${c.currency} and parents, on your own domain.`,
  });
}
