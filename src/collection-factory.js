function HTMLCollection(source) {
  for (var x = 0, len = source.length; x < len; x++) {
    this[x] = source[x];
  }
  this.length = len;
  return this;
}

module.exports = { HTMLCollection };
