import Icon from "./Icon";
import CountBadge from "./CountBadge";

export default function Subtitle({ icon = null, small = false, children, count = null, className = "" }) {
  return (
    <h2
      className={`inline-flex items-center ${count !== null ? "gap-2.5" : "gap-2"} font-bold text-(--title) ${small ? "text-sm sm:text-[16px]" : "text-base sm:text-lg"} ${className}`}
      style={{ fontFamily: '"Onest", "Inter", sans-serif' }}
    >
      <span className="inline-flex items-center gap-2">
        { icon && <Icon src={icon} size={small ? 16 : 18} color="var(--title)" /> }
        <span>{ children }</span>
      </span>
      {count !== null && <CountBadge count={count} />}
    </h2>
  )
}