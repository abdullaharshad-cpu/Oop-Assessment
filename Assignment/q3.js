class User {
    constructor(name, xmlData) {
        this.name = name;
        this.xmlData = xmlData;
    }
}


class DisplayService {

    static instance = null;

    constructor() {

        if (DisplayService.instance) {
            return DisplayService.instance;
        }

        DisplayService.instance = this;
    }

    print(data) {
        console.log("Printing:");
        console.log(data);
    }
}

class XMLToJSONAdapter {

    constructor(user) {
        this.user = user;
    }

    getJSON() {

        const xml = this.user.xmlData;

        const start = xml.indexOf("<age>") + 5;
        const end = xml.indexOf("</age>");

        const age = xml.substring(start, end);

        return {
            name: this.user.name,
            age: age
        };
    }
}





const user = new User(
    "Abdullah",
    "<user><age>21</age></user>"
);

const adapter = new XMLToJSONAdapter(user);

const jsonData = adapter.getJSON();

const printer1 = new DisplayService();
const printer2 = new DisplayService();

console.log(printer1 === printer2); 

printer1.print(jsonData);