const array = require("./utils/array");
const object = require("./utils/object");
const string = require("./utils/string");
const type = require("./utils/type");
const ajax = require("./ext/func/ajax");
const cookie = require("./ext/func/cookie");
const { myQuery } = require("./myQuery");
const { HTMLCollection } = require("./Collection");
const { EventBus } = require("./ext/klass/event");
const { Deferred } = require("./ext/klass/deferred");

Object.assign(myQuery, array, object, string, type, ajax, cookie, {
  version: "0.1.0",
  fn: HTMLCollection.prototype,
  EventBus,
  Deferred,
  noConflict: function () {
    var old = window.$;
    window.$ = undefined;
    return old;
  },
});

module.exports = myQuery;
