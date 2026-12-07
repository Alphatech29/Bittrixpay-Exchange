// A brand drawn as a physical gift card. Selecting it loads the brand into the rate calculator.
export default function GiftCardTile({ brand, topRate, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Check the ${brand.name} gift card rate`}
      className="group relative isolate flex aspect-[1.586] w-full flex-col justify-between overflow-hidden rounded-2xl bg-white p-4 text-left ring-1 ring-black/6 shadow-[0_1px_2px_rgb(28_64_46/0.06),0_12px_28px_-18px_rgb(28_64_46/0.35)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_2px_4px_rgb(28_64_46/0.06),0_26px_44px_-22px_rgb(28_64_46/0.5)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary sm:p-5 dark:ring-white/10 dark:focus-visible:outline-accent"
    >
      <span aria-hidden="true" className="absolute -top-16 -right-16 -z-10 size-40 rounded-full border-[14px] border-everglade/[0.035]" />
      <span aria-hidden="true" className="absolute -top-8 -right-8 -z-10 size-24 rounded-full border-[10px] border-everglade/[0.035]" />
      <span
        aria-hidden="true"
        className="absolute inset-y-0 -left-1/2 -z-10 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-golden-dream/18 to-transparent opacity-0 transition-all duration-700 group-hover:left-full group-hover:opacity-100 motion-reduce:hidden"
      />

      <span className="flex items-start justify-between gap-2">
        {brand.src ? (
          <img src={brand.src} alt="" loading="lazy" className="h-7 max-w-[62%] object-contain object-left sm:h-8" />
        ) : (
          <span className="grid h-7 min-w-10 place-items-center rounded-lg bg-everglade px-2 text-[12px] font-bold text-golden-dream sm:h-8">
            {brand.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase()}
          </span>
        )}
        {topRate && (
          <span className="rounded-full bg-golden-dream/30 px-2 py-0.5 text-[10.5px] font-semibold whitespace-nowrap text-everglade">
            {topRate}
          </span>
        )}
      </span>

      <span className="flex items-end justify-between gap-2">
        <span className="min-w-0">
          <span className="block text-[9.5px] font-semibold tracking-[0.2em] text-everglade/45 uppercase">Gift card</span>
          <span className="mt-0.5 block truncate text-[14.5px] font-semibold text-everglade">{brand.name}</span>
        </span>
        <span className="shrink-0 text-[10.5px] font-medium text-everglade/45">{brand.category}</span>
      </span>

      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.75 bg-linear-to-r from-everglade via-golden-dream to-everglade opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </button>
  )
}
