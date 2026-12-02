import getInitials from "./getInitials";

export default class User {
    constructor(_name) {
        this.name = _name;
    }

    getInitials() {
        return getInitials(this.name);
    }

    getName() {
        const nameSplit = this.name.split(" ");
        if(nameSplit.length <= 1) return this.name;
        
        const firstName = nameSplit[0];
        const lastName = nameSplit.at(-1);

        return `${firstName} ${lastName}`;
    }
}