module.exports = {
  attr: function (attrName, attrValue) {
    if (attrName == null) {
      return this[0] ? this[0].attributes : null;
    }
    if (typeof attrName === "object") {
      return this.each(function (element) {
        Object.keys(attrName).forEach(function (key) {
          element.setAttribute(key, attrName[key]);
        });
      });
    }
    if (attrValue == null) {
      return this[0] ? this[0].getAttribute(attrName) : null;
    }
    return this.each(function (element) {
      element.setAttribute(attrName, attrValue);
    });
  },

  removeAttr: function (attrName) {
    return this.each(function (element) {
      element.removeAttribute(attrName);
    });
  },

  prop: function (propName, propValue) {
    if (propValue == null) {
      return this[0] ? this[0][propName] : undefined;
    }
    return this.each(function (element) {
      element[propName] = propValue;
    });
  },

  val: function (value) {
    if (value == null) {
      var el = this[0];
      if (!el) return undefined;
      if (el.type === "checkbox" || el.type === "radio") return el.checked;
      return el.value;
    }
    return this.each(function (element) {
      if (element.type === "checkbox" || element.type === "radio") {
        element.checked = !!value;
      } else {
        element.value = value;
      }
    });
  },
};
