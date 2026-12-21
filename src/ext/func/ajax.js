const { Deferred } = require("../klass/deferred");

function encodeQuery(search) {
  var data = {};
  search = search || location.search;
  if (search[0] === "?") {
    search = search.substr(1);
  }
  search.split("&").forEach(function (value) {
    if (value) {
      var pair = value.split("=", 2);
      data[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1] || "");
    }
  });
  return data;
}

function ajax(options) {
  const deferred = new Deferred(function (resolve, reject) {
    if (!options.url) {
      throw new Error("URL is required for ajax request.");
    }
    var xhr = new XMLHttpRequest();
    var method = options.method || "GET";
    var url = options.url;
    var async = options.async !== undefined ? options.async : true;
    var data = options.data || null;
    var successCallback = options.success || function () {};
    var errorCallback = options.error || function () {};
    var contentType = options.contentType || "application/x-www-form-urlencoded";

    xhr.open(method, url, async);
    xhr.setRequestHeader("Content-Type", contentType);

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(xhr.responseText);
          successCallback(xhr.responseText, xhr);
        } else {
          reject(xhr.statusText);
          errorCallback(xhr.statusText, xhr);
        }
      }
    };

    if (data) {
      if (contentType === "application/json") {
        xhr.send(JSON.stringify(data));
      } else {
        var encodedData = "";
        Object.keys(data).forEach(function (key) {
          if (encodedData !== "") encodedData += "&";
          encodedData +=
            encodeURIComponent(key) + "=" + encodeURIComponent(data[key]);
        });
        xhr.send(encodedData);
      }
    } else {
      xhr.send();
    }
  });

  return deferred;
}

function get(url, data) {
  return ajax({ method: "GET", url, data });
}

module.exports = { ajax, get, encodeQuery };
