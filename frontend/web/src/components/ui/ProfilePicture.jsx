import getInitials from "../../utils/getInitials";

export default function ProfilePicture({
    name,
    image,
    backgroundColor = "var(--transparent)",
    textColor = "var(--primary)",
    className = "",
}) {
    return (
        <span
            className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold ${className}`}
            style={{ backgroundColor, color: textColor }}
        >
            {image
                ? <img src={image} alt={name} className="h-full w-full object-cover" />
                : getInitials(name)}
        </span>
    );
}
