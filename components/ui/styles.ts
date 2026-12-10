// Shared Tailwind utility strings; all component styling stays in utilities.
export const container =
  "mx-auto w-[min(1240px,calc(100%_-_96px))] min-[1600px]:w-[min(1300px,calc(100%_-_128px))] max-[1180px]:w-[calc(100%_-_80px)] max-[1000px]:w-[calc(100%_-_64px)] max-[540px]:w-[calc(100%_-_48px)] max-[360px]:w-[calc(100%_-_36px)]";
export const section =
  "py-[104px] max-[1000px]:py-[84px] max-[540px]:py-[66px]";
export const focus =
  "focus-visible:outline-3 focus-visible:outline-brand/60 focus-visible:outline-offset-4";
const buttonFrame =
  "inline-flex items-center justify-center gap-3 rounded-lg border font-semibold leading-[1.4] whitespace-nowrap transition-[background,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none " +
  focus;
export const buttonBase =
  buttonFrame +
  " min-h-[52px] px-[25px] py-[15px] text-sm max-[540px]:min-h-12 max-[540px]:px-[21px] max-[540px]:py-3.5 max-[540px]:text-[13px]";
export const buttonCompact = buttonFrame + " min-h-11 px-6 py-3 text-[13px]";
export const buttonPrimary =
  "border-brand bg-brand text-white hover:border-[#164fce] hover:bg-[#164fce] hover:shadow-[0_8px_22px_#2463eb24]";
export const buttonSecondary =
  "border-[#cdd6e1] bg-transparent text-ink hover:border-[#adbfd5] hover:bg-[#f0f4fa]";
export const buttonGroup = "flex flex-wrap items-center gap-3";
export const eyebrow =
  "mb-[22px] flex items-center gap-3 text-[11px] leading-[1.6] font-bold tracking-[0.16em] text-brand uppercase max-[540px]:mb-[19px] max-[540px]:text-[9px] max-[540px]:tracking-[0.13em]";
export const heading =
  "text-[clamp(34px,3.8vw,52px)] leading-[1.13] font-semibold tracking-[-0.045em] max-[540px]:text-[35px]";
export const editorial =
  "font-display text-[1.14em] font-normal tracking-[-0.025em] text-brand italic";
export const iconBox =
  "inline-flex shrink-0 items-center justify-center rounded-[14px] border border-[#e2ebfd] bg-[#edf3fe] text-brand";
export const textLink =
  "inline-flex items-center gap-2.5 text-sm font-semibold text-brand [&_svg]:w-[17px] [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-1 motion-reduce:[&_svg]:transition-none " +
  focus;
export const field =
  "mt-[9px] block w-full rounded-lg border border-[#e0e7f0] bg-[#fafbfd] px-4 py-[15px] text-sm font-normal text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-[#a0adbe] hover:border-[#aabfdf] focus:border-[#7198d9] focus:bg-white focus:shadow-[0_0_0_3px_#2463eb0b] focus:outline-none max-[540px]:px-3.5 max-[540px]:text-base";
export const selectWrap =
  "relative block after:pointer-events-none after:absolute after:top-[23px] after:right-[17px] after:size-1.5 after:rotate-45 after:border-r after:border-b after:border-[#7891b2] after:content-[''] max-[540px]:after:top-[26px]";
export const fieldLabel =
  "text-xs font-semibold text-[#4c607b] max-[540px]:text-[13px]";
export const formPanel =
  "rounded-[18px] border border-line bg-white p-[42px] shadow-[0_12px_40px_#10243c08] max-[1180px]:p-[34px] max-[540px]:rounded-[14px] max-[540px]:px-6 max-[540px]:py-7";
export const demoCaption = "mt-5 text-center text-[10px] text-[#919baa]";
