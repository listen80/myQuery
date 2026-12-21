const test = require("node:test");
const assert = require("node:assert");
const { JSDOM } = require("jsdom");

const $ = require("../src/index.js");

const BASE_HTML =
  '<body><div id="app">' +
  '<p class="item" data-role="a">one</p>' +
  '<p class="item" data-role="b">two</p>' +
  '<span class="item">three</span>' +
  '</div>' +
  '<ul><li>x</li><li>y</li></ul>' +
  '<input id="name" value="hello" type="text" />' +
  '<input id="agree" type="checkbox" checked /></body>';

function mount(html) {
  const dom = new JSDOM(html || BASE_HTML);
  global.window = dom.window;
  global.document = dom.window.document;
  global.Node = dom.window.Node;
  global.navigator = dom.window.navigator;
  return dom.window.document;
}

test("选择器：标签 / 类 / id / find / eq", () => {
  mount();
  assert.equal($("p").length, 2);
  assert.equal($(".item").length, 3);
  assert.equal($("#app").length, 1);
  assert.equal($("#app").find(".item").length, 3);
  assert.equal($(".item").eq(1).text(), "two");
  assert.equal($(".item").first().text(), "one");
  assert.equal($(".item").last().text(), "three");
});

test("内容与属性：html / text / attr / val / prop", () => {
  mount();
  const $p = $("p").first();
  assert.equal($p.attr("data-role"), "a");
  $p.attr("data-role", "z");
  assert.equal($p.attr("data-role"), "z");
  $p.attr({ title: "t" });
  assert.equal($p.attr("title"), "t");

  assert.equal($("#name").val(), "hello");
  $("#name").val("world");
  assert.equal($("#name").val(), "world");

  assert.equal($("#agree").val(), true);
  $("#agree").val(false);
  assert.equal($("#agree").val(), false);

  const $app = $("#app");
  $app.html("<section>x</section>");
  assert.equal($app.find("section").text(), "x");
});

test("class：hasClass / addClass / removeClass / toggleClass", () => {
  mount();
  const $p = $("p").first();
  assert.ok($p.hasClass("item"));
  $p.addClass("active bold");
  assert.ok($p.hasClass("active"));
  assert.ok($p.hasClass("bold"));
  $p.removeClass("active");
  assert.ok(!$p.hasClass("active"));
  $p.toggleClass("on");
  assert.ok($p.hasClass("on"));
  $p.toggleClass("on");
  assert.ok(!$p.hasClass("on"));
});

test("样式：css 取值 / 对象赋值", () => {
  mount();
  $("p").css("color", "rgb(1, 2, 3)");
  assert.equal($("p").first().css("color"), "rgb(1, 2, 3)");
  $("#app").css({ backgroundColor: "red", padding: "4px" });
  const el = document.getElementById("app");
  assert.equal(el.style.backgroundColor, "red");
  assert.equal(el.style.padding, "4px");
});

test("插入：append / prepend / before / after / appendTo", () => {
  mount();
  const $ul = $("ul");
  $ul.append("<li>appended</li>");
  assert.equal($ul.find("li").last().text(), "appended");
  $ul.prepend("<li>prepended</li>");
  assert.equal($ul.find("li").first().text(), "prepended");

  $ul.find("li").first().before("<li>before</li>");
  assert.equal($ul.find("li").first().text(), "before");

  $("<li>after</li>").appendTo($ul);
  assert.equal($ul.find("li").last().text(), "after");
});

test("遍历：each / map / children / next / parent / index", () => {
  mount();
  const texts = [];
  $("p").each((el) => texts.push(el.textContent));
  assert.deepEqual(texts, ["one", "two"]);

  const uppercased = $("p").map((el) => el.textContent.toUpperCase());
  assert.deepEqual(uppercased, ["ONE", "TWO"]);

  assert.equal($("#app").children().length, 3);
  assert.equal($("li").first().next().text(), "y");
  assert.equal($("li").first().parent().prop("tagName"), "UL");
  assert.equal($("li").eq(1).index(), 1);
});

test("事件：直接绑定与委托", () => {
  mount();
  let direct = 0;
  let delegated = 0;
  const $app = $("#app");
  $app.on("click", ".item", () => { delegated++; });
  $app.on("click", () => { direct++; });

  document.querySelector('.item[data-role="b"]').click();
  assert.equal(delegated, 1);
  assert.equal(direct, 1);
});

test("静态方法：trim / extend / type / EventBus", () => {
  mount();
  assert.equal($.trim("  x  "), "x");
  const target = { a: 1 };
  $.extend(target, { b: 2, c: { d: 3 } });
  assert.deepEqual(target, { a: 1, b: 2, c: { d: 3 } });
  assert.equal($.type([]), "array");
  assert.equal($.type(null), "null");

  const bus = new $.EventBus();
  let payload = null;
  bus.on((data) => { payload = data; });
  bus.fire({ hello: 1 });
  assert.deepEqual(payload, { hello: 1 });
});
