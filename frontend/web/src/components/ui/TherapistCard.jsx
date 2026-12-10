import { Link } from "react-router-dom";
import nextPageIcon from "../../assets/icons/nextPage.svg";
import Icon from "./Icon";
import Panel from "./Panel";
import ProfilePicture from "./ProfilePicture";

export default function TherapistCard({ therapist, tags = [], onClick }) {
  const isClickable = typeof onClick === "function"

  return (
    <Panel
      onClick={onClick}
      className={`flex items-center justify-between gap-4 p-4.5 ${
        isClickable ? "cursor-pointer transition-colors hover:bg-(--input)" : ""
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <ProfilePicture
          name={therapist.name}
          image={therapist.image}
          className="h-12 w-12 text-sm"
        />
        <div className="flex min-w-0 flex-col gap-2">
          <h3 className="truncate text-sm font-bold text-(--text)">
            {therapist.name}
          </h3>
          <p className="text-xs font-medium text-(--secondary) md:text-sm">
            {tags.join(" · ")}
          </p>
        </div>
      </div>
      <Link
        to="/app/therapist"
        onClick={(event) => event.stopPropagation()}
        aria-label={`Ver perfil de ${therapist.name}`}
        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-(--link) hover:underline"
      >
        Ver perfil
        <Icon src={nextPageIcon} size={12} color="var(--link)" />
      </Link>
    </Panel>
  );
}
