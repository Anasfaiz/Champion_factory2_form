import Image from "next/image";
import { event, organiser } from "@/config/event";
import { formatLongDate } from "@/lib/date";

export const FormHeader = () => (
  <header>
    <div className="flex items-center justify-between gap-4 bg-white px-4 py-2.5 sm:px-6">
      <Image
        src="/images/brand/ars-kreed-logo.png"
        alt="ARS Kreed"
        width={900}
        height={467}
        loading="eager"
        sizes="112px"
        className="h-auto w-21 shrink-0 sm:w-28"
      />
      <address className="text-right text-sm leading-snug not-italic">
        <strong className="block font-heading text-[15px] sm:text-lg">{organiser.name}</strong>
        <span className="hidden sm:block">{organiser.address}</span>
        <a href={`tel:${organiser.phone.replace(/\s/g, "")}`} className="inline-block py-1 font-semibold text-olive-700 underline-offset-4 hover:underline">
          {organiser.phone}
        </a>
      </address>
    </div>

    <div className="group relative overflow-hidden bg-black px-4 py-4 text-white sm:px-6">
      <span aria-hidden="true" className="doodles absolute inset-y-0 right-0 left-1/2" />
      <span aria-hidden="true" className="runner group-hover:runner-again absolute top-2 -right-5 aspect-[176/98] w-33 sm:right-4 sm:w-44" />
      <div className="relative">
        <p className="font-heading text-[27px] leading-none font-extrabold tracking-tight [font-stretch:112%] sm:text-4xl">
          {event.name}
        </p>
        <p className="mt-1 font-heading text-lg leading-tight font-bold text-gold-500 sm:text-xl">{event.edition}</p>
        <p className="mt-2 text-sm leading-snug">
          <span className="block">{event.venue}</span>
          <span className="font-semibold text-gold-300">
            {formatLongDate(event.dates.start)} to {formatLongDate(event.dates.end)}
          </span>
        </p>
      </div>
    </div>

    <div className="flex bg-olive-700">
      <h1 className="slant-end bg-gold-500 py-2.5 pr-9 pl-4 font-heading text-lg leading-tight font-bold sm:pl-6 sm:text-xl">
        Player Registration Form
      </h1>
      <span aria-hidden="true" className="slant-both -ml-2 w-8 bg-gold-500" />
      <span aria-hidden="true" className="slant-both -ml-2 w-6 bg-black" />
    </div>
  </header>
);
