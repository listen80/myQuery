const base = require("./chain/base");
const on = require("./chain/bind");
const attr = require("./chain/attr");
const klass = require("./chain/klass");
const insert = require("./chain/insert");
const html = require("./chain/html");
const { HTMLCollection } = require("./collection-factory");

HTMLCollection.prototype = {
  ...base,
  ...on,
  ...attr,
  ...klass,
  ...insert,
  ...html,
};

module.exports = { HTMLCollection };
