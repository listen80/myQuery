const { trim } = require("../utils/string");
const { AnalysisCss, checkElementCssChain } = require("../utils/query");

function parseDelegation(selector) {
  return trim(selector)
    .split(/\s+/)
    .reverse()
    .map(AnalysisCss);
}

module.exports = {
  on: function (type, selector, callback) {
    var delegated = typeof selector !== "function";
    if (!delegated) {
      callback = selector;
    }
    var chain = delegated ? parseDelegation(selector) : null;

    return this.each(function (element) {
      var handler = function (e) {
        if (!delegated) {
          callback.call(element, e);
          return;
        }
        var target = e.target || e.srcElement;
        var current = target;
        while (current && current !== element) {
          if (checkElementCssChain(current, chain, element)) {
            callback.call(current, e, current);
            return;
          }
          current = current.parentNode;
        }
      };

      element.__myQueryHandlers = element.__myQueryHandlers || {};
      var bucket = (element.__myQueryHandlers[type] =
        element.__myQueryHandlers[type] || []);
      bucket.push({ handler, callback, selector: delegated ? selector : null });
      element.addEventListener(type, handler);
    });
  },

  off: function (type, callback) {
    return this.each(function (element) {
      var store = element.__myQueryHandlers;
      if (!store || !store[type]) return;
      var kept = [];
      store[type].forEach(function (item) {
        var match = !callback || item.callback === callback;
        if (match) {
          element.removeEventListener(type, item.handler);
        } else {
          kept.push(item);
        }
      });
      store[type] = kept;
    });
  },

  one: function (type, selector, callback) {
    var delegated = typeof selector !== "function";
    if (!delegated) callback = selector;
    var self = this;
    var wrapper = function (e, target) {
      self.off(type, wrapper);
      delegated ? callback.call(target, e, target) : callback.call(e.currentTarget, e);
    };
    return delegated ? this.on(type, selector, wrapper) : this.on(type, wrapper);
  },
};
