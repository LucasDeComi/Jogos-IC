export default function getInitials(name) {
    const nameSplit = name.split(" ");
    if (nameSplit.length <= 1) return name[0].toUpperCase();

    const firstName = nameSplit[0];
    const lastName = nameSplit.at(-1);
    const initials = `${firstName[0]}${lastName[0]}`;

    return initials.toUpperCase();
}
