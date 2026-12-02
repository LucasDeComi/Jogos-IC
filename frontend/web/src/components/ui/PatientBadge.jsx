import { profileColorValues as colors } from "../../utils/colors"
import ProfilePicture from "./ProfilePicture";

export default function PatientBadge({ patient }) {
    const { id, name } = patient;

    return (
        <div className="flex max-w-full min-w-0 items-center gap-2 rounded-full bg-(--transparent) px-3 py-1.5 sm:gap-2.5 sm:px-4">
            <ProfilePicture
                name={name}
                backgroundColor={colors[(parseInt(id) - 1) % colors.length]}
                textColor="white"
                className="h-6 w-6 font-[Onest] text-[10px]"
            />
            <span className="truncate text-xs font-bold text-(--title) sm:text-sm">{name} ({id})</span>
        </div>
    )
}