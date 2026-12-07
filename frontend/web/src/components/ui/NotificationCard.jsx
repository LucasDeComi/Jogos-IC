import Panel from "./Panel"
import Icon from "./Icon"
import checkIcon from "../../assets/icons/check.svg"

export default function NotificationCard({ title, description, status }) {
  return (
    <Panel className="flex shrink-0 items-center gap-3 p-4 shadow-sm">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--transparent)">
        <Icon src={checkIcon} size={18} color="var(--link)" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <h3 className="w-full truncate text-sm font-bold text-(--text)">
          {title}
        </h3>
        <p className="line-clamp-2 text-sm leading-5 text-(--secondary)">
          {description}
        </p>
        <span className="mt-1 inline-flex rounded-full bg-(--transparent) px-3 py-1 text-xs font-semibold text-(--primary)">
          {status}
        </span>
      </div>
    </Panel>
  )
}
