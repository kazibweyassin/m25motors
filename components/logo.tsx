import { siteConfig } from "@/lib/site";

function TyreMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="15" fill="none" stroke="#f4f4f5" strokeWidth="7" />
      <circle
        cx="24"
        cy="24"
        r="15"
        fill="none"
        stroke="#09090b"
        strokeWidth="7"
        strokeDasharray="4.2 7.58"
        transform="rotate(12 24 24)"
      />
      <circle cx="24" cy="24" r="6.6" fill="none" stroke="#dc2626" strokeWidth="1.8" />
      <circle cx="24" cy="24" r="4.4" fill="#09090b" />
    </svg>
  );
}

export function Logo({ labelled = true, className = "" }: { labelled?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} role={labelled ? "img" : undefined} aria-label={labelled ? siteConfig.businessName : undefined} aria-hidden={labelled ? undefined : true}>
      <TyreMark className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="min-w-0 leading-none">
        <span className="block pr-0.5 text-[0.92rem] font-extrabold italic leading-none tracking-[0.12em] text-white sm:text-[1.02rem]">UK TYRES</span>
        <span className="mt-1.5 block h-0.5 w-7 bg-red-600" />
        <span className="mt-1.5 block whitespace-nowrap text-[0.56rem] font-bold leading-none tracking-[0.12em] text-red-100 sm:text-[0.62rem]">& MOTOR REPAIRS LTD</span>
      </span>
    </span>
  );
}
