const { HTMLCollection } = require("./Collection");
const { querySelectorAll, resolveSelector } = require("./utils/query");
const { parseHTML } = require("./utils/html");

function myQuery(selector) {
    if (selector == null) {
        selector = [];
    } else if (typeof selector === "string" && selector[0] === "<") {
        selector = parseHTML(selector);
    } else if (typeof selector === "function") {
        var ready = function () { selector(myQuery); };
        return document.readyState === "complete"
            ? ready()
            : myQuery(document).on("DOMContentLoaded", ready);
    } else {
        selector = resolveSelector(selector);
    }
    return new HTMLCollection(selector);
}

module.exports = { myQuery };
