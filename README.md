# myQuery

轻量 DOM 操作库，风格类似 jQuery，无运行时依赖，UMD 打包后全局挂载为 `$`。

## 预览

<https://listen80.github.io/myQuery/>

## 安装与引用

浏览器直接引用构建产物：

```html
<script src="dist/myQuery.js"></script>
```

或在 Node / 构建环境中：

```js
const $ = require("myquery");
```

## 快速开始

```js
$("li").css("color", "#1976d2").append("<li>new item</li>");
```

## 链式 API

### 选取与遍历

| 方法 | 说明 |
| --- | --- |
| `$(selector)` | 按 CSS 选择器选取元素，传入 HTML 字符串创建节点，传入函数注册就绪回调 |
| `.find(selector)` | 在集合内后代中查找 |
| `.eq(index)` | 取第 index 个元素（支持负数） |
| `.first()` / `.last()` | 第一个 / 最后一个 |
| `.each(fn)` | 遍历集合，`fn(element, index)` |
| `.map(fn)` | 映射为普通数组 |
| `.children()` | 直接子元素 |
| `.next()` | 下一个元素兄弟节点 |
| `.parent()` | 父节点 |
| `.closest(selector)` | 向上匹配最近祖先 |
| `.index()` | 当前元素在兄弟节点中的位置 |
| `.length` | 集合长度 |

### 内容与属性

| 方法 | 说明 |
| --- | --- |
| `.html([html])` | 读取 / 写入 innerHTML |
| `.text([text])` | 读取 / 写入 textContent |
| `.empty()` | 清空子节点 |
| `.remove()` | 从文档移除元素 |
| `.attr(name)` / `.attr(name, value)` / `.attr(object)` | 读取 / 写入属性 |
| `.removeAttr(name)` | 移除属性 |
| `.prop(name)` / `.prop(name, value)` | 读取 / 写入 DOM 属性 |
| `.val()` / `.val(value)` | 表单取值 / 赋值（兼容 checkbox、radio） |

### Class 与样式

| 方法 | 说明 |
| --- | --- |
| `.hasClass(name)` | 是否包含类名 |
| `.addClass(name)` | 添加类名（支持空格分隔多个） |
| `.removeClass(name)` | 移除类名 |
| `.toggleClass(name)` | 切换类名 |
| `.css(name, value)` / `.css(object)` | 读取 / 写入样式 |
| `.cssText(text)` | 追加 / 清空 cssText |
| `.show()` / `.hide()` | 显示 / 隐藏 |

### 插入

| 方法 | 说明 |
| --- | --- |
| `.append(content)` | 末尾追加 |
| `.prepend(content)` | 头部插入 |
| `.before(content)` | 元素前插入 |
| `.after(content)` | 元素后插入 |
| `.appendTo(target)` | 追加到目标集合 / 元素 |

### 事件

| 方法 | 说明 |
| --- | --- |
| `.on(type, fn)` | 直接绑定事件 |
| `.on(type, selector, fn)` | 事件委托 |
| `.off(type, fn?)` | 解绑事件 |
| `.one(type, fn)` / `.one(type, selector, fn)` | 只触发一次 |

## 静态方法

| 方法 | 说明 |
| --- | --- |
| `$.ajax(options)` | 返回 Deferred（Promise），支持 `url / method / data / contentType / success / error` |
| `$.get(url, data)` | GET 请求 |
| `$.encodeQuery(search)` | 解析 location.search 为对象 |
| `$.cookie(name)` / `$.cookie(name, value, days)` | 读写 Cookie |
| `$.trim(str)` | 去首尾空白 |
| `$.extend(target, object)` | 浅拷贝对象 |
| `$.type(value)` | 类型判断（`array`、`null`、`string`…） |
| `$.EventBus` | 事件总线，`on / off / fire` |
| `$.Deferred` | 手写 Promise 实现 |
| `$.noConflict()` | 释放全局 `$` |

## 示例

* [DOM 操作](examples/dom.html)
* [属性操作](examples/attr.html)
* [事件监听](examples/event.html)
* [Ajax 请求](examples/ajax.html)
* [Cookie 操作](examples/cookie.html)

## 开发

```bash
yarn install     # 安装依赖
yarn build       # 构建 dist/myQuery.js
yarn test        # 运行 jsdom 单元测试
```

源码位于 `src/`，测试位于 `test/`。
