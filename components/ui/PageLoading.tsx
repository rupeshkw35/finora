import { container } from "./styles";
export function PageLoading() {
  return (
    <div
      className={`${container} min-h-[650px] py-20`}
      role="status"
      aria-live="polite"
    >
      <span className="text-[13px] text-muted">
        Preparing your next perspective…
      </span>
      <div className="mt-[25px] h-12 w-1/2 rounded-xl bg-[#f0f4fa] motion-safe:animate-pulse" />
      <div className="mt-5 h-[18px] w-[65%] rounded-xl bg-[#f0f4fa] motion-safe:animate-pulse" />
      <div className="mt-[45px] grid grid-cols-2 gap-[35px] max-[540px]:grid-cols-1">
        <div className="h-[280px] rounded-xl bg-[#f0f4fa] motion-safe:animate-pulse" />
        <div className="h-[280px] rounded-xl bg-[#f0f4fa] motion-safe:animate-pulse max-[540px]:hidden" />
      </div>
    </div>
  );
}
