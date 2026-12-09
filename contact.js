"use strict";

const contacts = [
    "1|Scott|scott@murach.com|1-559-555-5555",
    "2|Joel|joel@murach.com|1-409-555-5555",
    "3|Mike|mike@murach.com|1-363-555-5555"
];

const menuString = "COMMAND MENU\n" +
    "list - List all contacts\n" +
    "get # - Get contact with the specified number\n" +
    "exit - Exit program";
while (true) {
    const input = prompt(menuString);

    if (input === null || input.trim().toLowerCase() === "exit") {
        break;
    }

    const command = input.trim().toLowerCase();

    if (command === "list") {
        let list = "";

        for (const contact of contacts) {
            const data = contact.split("|");
            list += data[0] + " - " + data[1] + "\n";
        }

        alert(list);

    } else if (/^get\s+\d+$/.test(command)) {
        const id = Number(command.split(/\s+/)[1]);
        let found = false;

        for (const contact of contacts) {
            const data = contact.split("|");

            if (Number(data[0]) === id) {
                alert(
                    "Name: " + data[1] +
                    "\nEmail: " + data[2] +
                    "\nPhone: " + data[3]
                );
                found = true;
                break;
            }
        }

        if (!found) {
            alert("Contact not found.");
        }

    } else {
        alert("Invalid command.");
    }
}