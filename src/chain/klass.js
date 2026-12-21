const { trim } = require("../utils/string");

function splitClasses(className) {
  return trim(className).split(/\s+/).filter(Boolean);
}

function classReg(className) {
  return new RegExp("\\b" + className + "\\b");
}

module.exports = {
  hasClass: function (className) {
    if (this[0] == null) return false;
    return className == null
      ? !!this[0].className
      : splitClasses(className).every(function (cls) {
          return classReg(cls).test(this[0].className);
        }.bind(this));
  },

  addClass: function (className) {
    return this.each(function (element) {
      splitClasses(className).forEach(function (cls) {
        if (!classReg(cls).test(element.className)) {
          element.className = trim((element.className + " " + cls).replace(/\s+/g, " "));
        }
      });
    });
  },

  removeClass: function (className) {
    if (null == className) {
      return this.each(function (element) {
        element.className = "";
      });
    }
    return this.each(function (element) {
      splitClasses(className).forEach(function (cls) {
        element.className = trim(
          element.className.replace(classReg(cls), "").replace(/\s+/g, " ")
        );
      });
    });
  },

  toggleClass: function (className) {
    return this.each(function (element) {
      splitClasses(className).forEach(function (cls) {
        if (classReg(cls).test(element.className)) {
          element.className = trim(
            element.className.replace(classReg(cls), "").replace(/\s+/g, " ")
          );
        } else {
          element.className = trim((element.className + " " + cls).replace(/\s+/g, " "));
        }
      });
    });
  },
};
