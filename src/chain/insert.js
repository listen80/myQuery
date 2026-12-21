const { each } = require("../utils/array");
const { parseHTML } = require("../utils/html");
const { resolveSelector } = require("../utils/query");

function toNodes(content) {
  if (content == null) return [];
  if (typeof content === "string") {
    return /^\s*<[\s\S]*>/.test(content)
      ? Array.prototype.slice.call(parseHTML(content))
      : [document.createTextNode(content)];
  }
  if (content.nodeType) return [content];
  if (typeof content.length === "number") {
    return Array.prototype.slice.call(content);
  }
  return [];
}

module.exports = {
  before: function (content) {
    var nodes = toNodes(content);
    return this.each(function (element) {
      var parent = element.parentNode;
      if (!parent) return;
      nodes.forEach(function (node) {
        parent.insertBefore(node, element);
      });
    });
  },

  after: function (content) {
    var nodes = toNodes(content);
    return this.each(function (element) {
      var parent = element.parentNode;
      if (!parent) return;
      nodes.forEach(function (node) {
        parent.insertBefore(node, element.nextSibling);
      });
    });
  },

  insertAfter: function (content) {
    return this.after(content);
  },

  append: function (content) {
    var nodes = toNodes(content);
    return this.each(function (element) {
      nodes.forEach(function (node) {
        element.appendChild(node);
      });
    });
  },

  prepend: function (content) {
    var nodes = toNodes(content);
    return this.each(function (element) {
      nodes.forEach(function (node) {
        element.insertBefore(node, element.firstChild);
      });
    });
  },

  appendTo: function (selector) {
    var dist = resolveSelector(selector)[0];
    if (dist) {
      each(this, function (element) {
        dist.appendChild(element);
      });
    }
    return this;
  },
};
