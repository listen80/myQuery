const { each } = require("../../utils/array");

function EventBus() {
  this.lists = [];
}

EventBus.prototype.fire = function (data) {
  each(this.lists, function (callback) {
    callback(data);
  });
};

EventBus.prototype.on = function (callback) {
  this.lists.push(callback);
};

EventBus.prototype.off = function (callback) {
  if (!callback) {
    this.lists = [];
    return;
  }
  this.lists = this.lists.filter(function (item) {
    return item !== callback;
  });
};

module.exports = { EventBus };
