"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/@logseq/libs/dist/lsplugin.user.js
  var require_lsplugin_user = __commonJS({
    "node_modules/@logseq/libs/dist/lsplugin.user.js"(exports, module) {
      !(function(t, e) {
        "object" == typeof exports && "object" == typeof module ? module.exports = e() : "function" == typeof define && define.amd ? define([], e) : "object" == typeof exports ? exports.LSPluginEntry = e() : t.LSPluginEntry = e();
      })(self, (() => (() => {
        var t = { 227: (t2, e2, n2) => {
          var r2 = n2(155);
          e2.formatArgs = function(e3) {
            if (e3[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + e3[0] + (this.useColors ? "%c " : " ") + "+" + t2.exports.humanize(this.diff), !this.useColors) return;
            const n3 = "color: " + this.color;
            e3.splice(1, 0, n3, "color: inherit");
            let r3 = 0, o2 = 0;
            e3[0].replace(/%[a-zA-Z%]/g, ((t3) => {
              "%%" !== t3 && (r3++, "%c" === t3 && (o2 = r3));
            })), e3.splice(o2, 0, n3);
          }, e2.save = function(t3) {
            try {
              t3 ? e2.storage.setItem("debug", t3) : e2.storage.removeItem("debug");
            } catch (t4) {
            }
          }, e2.load = function() {
            let t3;
            try {
              t3 = e2.storage.getItem("debug");
            } catch (t4) {
            }
            !t3 && void 0 !== r2 && "env" in r2 && (t3 = r2.env.DEBUG);
            return t3;
          }, e2.useColors = function() {
            if ("undefined" != typeof window && window.process && ("renderer" === window.process.type || window.process.__nwjs)) return true;
            if ("undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) return false;
            return "undefined" != typeof document && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || "undefined" != typeof window && window.console && (window.console.firebug || window.console.exception && window.console.table) || "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || "undefined" != typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
          }, e2.storage = (function() {
            try {
              return localStorage;
            } catch (t3) {
            }
          })(), e2.destroy = /* @__PURE__ */ (() => {
            let t3 = false;
            return () => {
              t3 || (t3 = true, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
            };
          })(), e2.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"], e2.log = console.debug || console.log || (() => {
          }), t2.exports = n2(447)(e2);
          const { formatters: o } = t2.exports;
          o.j = function(t3) {
            try {
              return JSON.stringify(t3);
            } catch (t4) {
              return "[UnexpectedJSONParseError]: " + t4.message;
            }
          };
        }, 447: (t2, e2, n2) => {
          t2.exports = function(t3) {
            function e3(t4) {
              let n3, o2, i, s = null;
              function a(...t5) {
                if (!a.enabled) return;
                const r3 = a, o3 = Number(/* @__PURE__ */ new Date()), i2 = o3 - (n3 || o3);
                r3.diff = i2, r3.prev = n3, r3.curr = o3, n3 = o3, t5[0] = e3.coerce(t5[0]), "string" != typeof t5[0] && t5.unshift("%O");
                let s2 = 0;
                t5[0] = t5[0].replace(/%([a-zA-Z%])/g, ((n4, o4) => {
                  if ("%%" === n4) return "%";
                  s2++;
                  const i3 = e3.formatters[o4];
                  if ("function" == typeof i3) {
                    const e4 = t5[s2];
                    n4 = i3.call(r3, e4), t5.splice(s2, 1), s2--;
                  }
                  return n4;
                })), e3.formatArgs.call(r3, t5);
                (r3.log || e3.log).apply(r3, t5);
              }
              return a.namespace = t4, a.useColors = e3.useColors(), a.color = e3.selectColor(t4), a.extend = r2, a.destroy = e3.destroy, Object.defineProperty(a, "enabled", { enumerable: true, configurable: false, get: () => null !== s ? s : (o2 !== e3.namespaces && (o2 = e3.namespaces, i = e3.enabled(t4)), i), set: (t5) => {
                s = t5;
              } }), "function" == typeof e3.init && e3.init(a), a;
            }
            function r2(t4, n3) {
              const r3 = e3(this.namespace + (void 0 === n3 ? ":" : n3) + t4);
              return r3.log = this.log, r3;
            }
            function o(t4) {
              return t4.toString().substring(2, t4.toString().length - 2).replace(/\.\*\?$/, "*");
            }
            return e3.debug = e3, e3.default = e3, e3.coerce = function(t4) {
              if (t4 instanceof Error) return t4.stack || t4.message;
              return t4;
            }, e3.disable = function() {
              const t4 = [...e3.names.map(o), ...e3.skips.map(o).map(((t5) => "-" + t5))].join(",");
              return e3.enable(""), t4;
            }, e3.enable = function(t4) {
              let n3;
              e3.save(t4), e3.namespaces = t4, e3.names = [], e3.skips = [];
              const r3 = ("string" == typeof t4 ? t4 : "").split(/[\s,]+/), o2 = r3.length;
              for (n3 = 0; n3 < o2; n3++) r3[n3] && ("-" === (t4 = r3[n3].replace(/\*/g, ".*?"))[0] ? e3.skips.push(new RegExp("^" + t4.slice(1) + "$")) : e3.names.push(new RegExp("^" + t4 + "$")));
            }, e3.enabled = function(t4) {
              if ("*" === t4[t4.length - 1]) return true;
              let n3, r3;
              for (n3 = 0, r3 = e3.skips.length; n3 < r3; n3++) if (e3.skips[n3].test(t4)) return false;
              for (n3 = 0, r3 = e3.names.length; n3 < r3; n3++) if (e3.names[n3].test(t4)) return true;
              return false;
            }, e3.humanize = n2(824), e3.destroy = function() {
              console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
            }, Object.keys(t3).forEach(((n3) => {
              e3[n3] = t3[n3];
            })), e3.names = [], e3.skips = [], e3.formatters = {}, e3.selectColor = function(t4) {
              let n3 = 0;
              for (let e4 = 0; e4 < t4.length; e4++) n3 = (n3 << 5) - n3 + t4.charCodeAt(e4), n3 |= 0;
              return e3.colors[Math.abs(n3) % e3.colors.length];
            }, e3.enable(e3.load()), e3;
          };
        }, 856: function(t2) {
          t2.exports = (function() {
            "use strict";
            function t3(e3) {
              return t3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t4) {
                return typeof t4;
              } : function(t4) {
                return t4 && "function" == typeof Symbol && t4.constructor === Symbol && t4 !== Symbol.prototype ? "symbol" : typeof t4;
              }, t3(e3);
            }
            function e2(t4, n3) {
              return e2 = Object.setPrototypeOf || function(t5, e3) {
                return t5.__proto__ = e3, t5;
              }, e2(t4, n3);
            }
            function n2() {
              if ("undefined" == typeof Reflect || !Reflect.construct) return false;
              if (Reflect.construct.sham) return false;
              if ("function" == typeof Proxy) return true;
              try {
                return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
                }))), true;
              } catch (t4) {
                return false;
              }
            }
            function r2(t4, o2, i2) {
              return r2 = n2() ? Reflect.construct : function(t5, n3, r3) {
                var o3 = [null];
                o3.push.apply(o3, n3);
                var i3 = new (Function.bind.apply(t5, o3))();
                return r3 && e2(i3, r3.prototype), i3;
              }, r2.apply(null, arguments);
            }
            function o(t4) {
              return i(t4) || s(t4) || a(t4) || l();
            }
            function i(t4) {
              if (Array.isArray(t4)) return c(t4);
            }
            function s(t4) {
              if ("undefined" != typeof Symbol && null != t4[Symbol.iterator] || null != t4["@@iterator"]) return Array.from(t4);
            }
            function a(t4, e3) {
              if (t4) {
                if ("string" == typeof t4) return c(t4, e3);
                var n3 = Object.prototype.toString.call(t4).slice(8, -1);
                return "Object" === n3 && t4.constructor && (n3 = t4.constructor.name), "Map" === n3 || "Set" === n3 ? Array.from(t4) : "Arguments" === n3 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n3) ? c(t4, e3) : void 0;
              }
            }
            function c(t4, e3) {
              (null == e3 || e3 > t4.length) && (e3 = t4.length);
              for (var n3 = 0, r3 = new Array(e3); n3 < e3; n3++) r3[n3] = t4[n3];
              return r3;
            }
            function l() {
              throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
            }
            var u = Object.hasOwnProperty, f = Object.setPrototypeOf, p = Object.isFrozen, d = Object.getPrototypeOf, h = Object.getOwnPropertyDescriptor, m = Object.freeze, g = Object.seal, v = Object.create, y = "undefined" != typeof Reflect && Reflect, b = y.apply, _ = y.construct;
            b || (b = function(t4, e3, n3) {
              return t4.apply(e3, n3);
            }), m || (m = function(t4) {
              return t4;
            }), g || (g = function(t4) {
              return t4;
            }), _ || (_ = function(t4, e3) {
              return r2(t4, o(e3));
            });
            var w = I(Array.prototype.forEach), x = I(Array.prototype.pop), C = I(Array.prototype.push), O = I(String.prototype.toLowerCase), S = I(String.prototype.match), j = I(String.prototype.replace), A = I(String.prototype.indexOf), k = I(String.prototype.trim), E = I(RegExp.prototype.test), T = F(TypeError);
            function I(t4) {
              return function(e3) {
                for (var n3 = arguments.length, r3 = new Array(n3 > 1 ? n3 - 1 : 0), o2 = 1; o2 < n3; o2++) r3[o2 - 1] = arguments[o2];
                return b(t4, e3, r3);
              };
            }
            function F(t4) {
              return function() {
                for (var e3 = arguments.length, n3 = new Array(e3), r3 = 0; r3 < e3; r3++) n3[r3] = arguments[r3];
                return _(t4, n3);
              };
            }
            function L(t4, e3) {
              f && f(t4, null);
              for (var n3 = e3.length; n3--; ) {
                var r3 = e3[n3];
                if ("string" == typeof r3) {
                  var o2 = O(r3);
                  o2 !== r3 && (p(e3) || (e3[n3] = o2), r3 = o2);
                }
                t4[r3] = true;
              }
              return t4;
            }
            function N(t4) {
              var e3, n3 = v(null);
              for (e3 in t4) b(u, t4, [e3]) && (n3[e3] = t4[e3]);
              return n3;
            }
            function M(t4, e3) {
              for (; null !== t4; ) {
                var n3 = h(t4, e3);
                if (n3) {
                  if (n3.get) return I(n3.get);
                  if ("function" == typeof n3.value) return I(n3.value);
                }
                t4 = d(t4);
              }
              function r3(t5) {
                return console.warn("fallback value for", t5), null;
              }
              return r3;
            }
            var P = m(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), R = m(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), D = m(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), U = m(["animate", "color-profile", "cursor", "discard", "fedropshadow", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), $ = m(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover"]), z = m(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), H = m(["#text"]), B = m(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "xmlns", "slot"]), q = m(["accent-height", "accumulate", "additive", "alignment-baseline", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), W = m(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), G = m(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), J = g(/\{\{[\w\W]*|[\w\W]*\}\}/gm), Z = g(/<%[\w\W]*|[\w\W]*%>/gm), V = g(/^data-[\-\w.\u00B7-\uFFFF]/), K = g(/^aria-[\-\w]+$/), Y = g(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Q = g(/^(?:\w+script|data):/i), X = g(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), tt = g(/^html$/i), et = function() {
              return "undefined" == typeof window ? null : window;
            }, nt = function(e3, n3) {
              if ("object" !== t3(e3) || "function" != typeof e3.createPolicy) return null;
              var r3 = null, o2 = "data-tt-policy-suffix";
              n3.currentScript && n3.currentScript.hasAttribute(o2) && (r3 = n3.currentScript.getAttribute(o2));
              var i2 = "dompurify" + (r3 ? "#" + r3 : "");
              try {
                return e3.createPolicy(i2, { createHTML: function(t4) {
                  return t4;
                } });
              } catch (t4) {
                return console.warn("TrustedTypes policy " + i2 + " could not be created."), null;
              }
            };
            function rt() {
              var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : et(), n3 = function(t4) {
                return rt(t4);
              };
              if (n3.version = "2.3.8", n3.removed = [], !e3 || !e3.document || 9 !== e3.document.nodeType) return n3.isSupported = false, n3;
              var r3 = e3.document, i2 = e3.document, s2 = e3.DocumentFragment, a2 = e3.HTMLTemplateElement, c2 = e3.Node, l2 = e3.Element, u2 = e3.NodeFilter, f2 = e3.NamedNodeMap, p2 = void 0 === f2 ? e3.NamedNodeMap || e3.MozNamedAttrMap : f2, d2 = e3.HTMLFormElement, h2 = e3.DOMParser, g2 = e3.trustedTypes, v2 = l2.prototype, y2 = M(v2, "cloneNode"), b2 = M(v2, "nextSibling"), _2 = M(v2, "childNodes"), I2 = M(v2, "parentNode");
              if ("function" == typeof a2) {
                var F2 = i2.createElement("template");
                F2.content && F2.content.ownerDocument && (i2 = F2.content.ownerDocument);
              }
              var ot = nt(g2, r3), it = ot ? ot.createHTML("") : "", st = i2, at = st.implementation, ct = st.createNodeIterator, lt = st.createDocumentFragment, ut = st.getElementsByTagName, ft = r3.importNode, pt = {};
              try {
                pt = N(i2).documentMode ? i2.documentMode : {};
              } catch (t4) {
              }
              var dt = {};
              n3.isSupported = "function" == typeof I2 && at && void 0 !== at.createHTMLDocument && 9 !== pt;
              var ht, mt, gt = J, vt = Z, yt = V, bt = K, _t = Q, wt = X, xt = Y, Ct = null, Ot = L({}, [].concat(o(P), o(R), o(D), o($), o(H))), St = null, jt = L({}, [].concat(o(B), o(q), o(W), o(G))), At = Object.seal(Object.create(null, { tagNameCheck: { writable: true, configurable: false, enumerable: true, value: null }, attributeNameCheck: { writable: true, configurable: false, enumerable: true, value: null }, allowCustomizedBuiltInElements: { writable: true, configurable: false, enumerable: true, value: false } })), kt = null, Et = null, Tt = true, It = true, Ft = false, Lt = false, Nt = false, Mt = false, Pt = false, Rt = false, Dt = false, Ut = false, $t = true, zt = true, Ht = false, Bt = {}, qt = null, Wt = L({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]), Gt = null, Jt = L({}, ["audio", "video", "img", "source", "image", "track"]), Zt = null, Vt = L({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), Kt = "http://www.w3.org/1998/Math/MathML", Yt = "http://www.w3.org/2000/svg", Qt = "http://www.w3.org/1999/xhtml", Xt = Qt, te = false, ee = ["application/xhtml+xml", "text/html"], ne = "text/html", re = null, oe = i2.createElement("form"), ie = function(t4) {
                return t4 instanceof RegExp || t4 instanceof Function;
              }, se = function(e4) {
                re && re === e4 || (e4 && "object" === t3(e4) || (e4 = {}), e4 = N(e4), Ct = "ALLOWED_TAGS" in e4 ? L({}, e4.ALLOWED_TAGS) : Ot, St = "ALLOWED_ATTR" in e4 ? L({}, e4.ALLOWED_ATTR) : jt, Zt = "ADD_URI_SAFE_ATTR" in e4 ? L(N(Vt), e4.ADD_URI_SAFE_ATTR) : Vt, Gt = "ADD_DATA_URI_TAGS" in e4 ? L(N(Jt), e4.ADD_DATA_URI_TAGS) : Jt, qt = "FORBID_CONTENTS" in e4 ? L({}, e4.FORBID_CONTENTS) : Wt, kt = "FORBID_TAGS" in e4 ? L({}, e4.FORBID_TAGS) : {}, Et = "FORBID_ATTR" in e4 ? L({}, e4.FORBID_ATTR) : {}, Bt = "USE_PROFILES" in e4 && e4.USE_PROFILES, Tt = false !== e4.ALLOW_ARIA_ATTR, It = false !== e4.ALLOW_DATA_ATTR, Ft = e4.ALLOW_UNKNOWN_PROTOCOLS || false, Lt = e4.SAFE_FOR_TEMPLATES || false, Nt = e4.WHOLE_DOCUMENT || false, Rt = e4.RETURN_DOM || false, Dt = e4.RETURN_DOM_FRAGMENT || false, Ut = e4.RETURN_TRUSTED_TYPE || false, Pt = e4.FORCE_BODY || false, $t = false !== e4.SANITIZE_DOM, zt = false !== e4.KEEP_CONTENT, Ht = e4.IN_PLACE || false, xt = e4.ALLOWED_URI_REGEXP || xt, Xt = e4.NAMESPACE || Qt, e4.CUSTOM_ELEMENT_HANDLING && ie(e4.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (At.tagNameCheck = e4.CUSTOM_ELEMENT_HANDLING.tagNameCheck), e4.CUSTOM_ELEMENT_HANDLING && ie(e4.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (At.attributeNameCheck = e4.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), e4.CUSTOM_ELEMENT_HANDLING && "boolean" == typeof e4.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && (At.allowCustomizedBuiltInElements = e4.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), ht = ht = -1 === ee.indexOf(e4.PARSER_MEDIA_TYPE) ? ne : e4.PARSER_MEDIA_TYPE, mt = "application/xhtml+xml" === ht ? function(t4) {
                  return t4;
                } : O, Lt && (It = false), Dt && (Rt = true), Bt && (Ct = L({}, o(H)), St = [], true === Bt.html && (L(Ct, P), L(St, B)), true === Bt.svg && (L(Ct, R), L(St, q), L(St, G)), true === Bt.svgFilters && (L(Ct, D), L(St, q), L(St, G)), true === Bt.mathMl && (L(Ct, $), L(St, W), L(St, G))), e4.ADD_TAGS && (Ct === Ot && (Ct = N(Ct)), L(Ct, e4.ADD_TAGS)), e4.ADD_ATTR && (St === jt && (St = N(St)), L(St, e4.ADD_ATTR)), e4.ADD_URI_SAFE_ATTR && L(Zt, e4.ADD_URI_SAFE_ATTR), e4.FORBID_CONTENTS && (qt === Wt && (qt = N(qt)), L(qt, e4.FORBID_CONTENTS)), zt && (Ct["#text"] = true), Nt && L(Ct, ["html", "head", "body"]), Ct.table && (L(Ct, ["tbody"]), delete kt.tbody), m && m(e4), re = e4);
              }, ae = L({}, ["mi", "mo", "mn", "ms", "mtext"]), ce = L({}, ["foreignobject", "desc", "title", "annotation-xml"]), le = L({}, ["title", "style", "font", "a", "script"]), ue = L({}, R);
              L(ue, D), L(ue, U);
              var fe = L({}, $);
              L(fe, z);
              var pe = function(t4) {
                var e4 = I2(t4);
                e4 && e4.tagName || (e4 = { namespaceURI: Qt, tagName: "template" });
                var n4 = O(t4.tagName), r4 = O(e4.tagName);
                return t4.namespaceURI === Yt ? e4.namespaceURI === Qt ? "svg" === n4 : e4.namespaceURI === Kt ? "svg" === n4 && ("annotation-xml" === r4 || ae[r4]) : Boolean(ue[n4]) : t4.namespaceURI === Kt ? e4.namespaceURI === Qt ? "math" === n4 : e4.namespaceURI === Yt ? "math" === n4 && ce[r4] : Boolean(fe[n4]) : t4.namespaceURI === Qt && !(e4.namespaceURI === Yt && !ce[r4]) && !(e4.namespaceURI === Kt && !ae[r4]) && !fe[n4] && (le[n4] || !ue[n4]);
              }, de = function(t4) {
                C(n3.removed, { element: t4 });
                try {
                  t4.parentNode.removeChild(t4);
                } catch (e4) {
                  try {
                    t4.outerHTML = it;
                  } catch (e5) {
                    t4.remove();
                  }
                }
              }, he = function(t4, e4) {
                try {
                  C(n3.removed, { attribute: e4.getAttributeNode(t4), from: e4 });
                } catch (t5) {
                  C(n3.removed, { attribute: null, from: e4 });
                }
                if (e4.removeAttribute(t4), "is" === t4 && !St[t4]) if (Rt || Dt) try {
                  de(e4);
                } catch (t5) {
                }
                else try {
                  e4.setAttribute(t4, "");
                } catch (t5) {
                }
              }, me = function(t4) {
                var e4, n4;
                if (Pt) t4 = "<remove></remove>" + t4;
                else {
                  var r4 = S(t4, /^[\r\n\t ]+/);
                  n4 = r4 && r4[0];
                }
                "application/xhtml+xml" === ht && (t4 = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + t4 + "</body></html>");
                var o2 = ot ? ot.createHTML(t4) : t4;
                if (Xt === Qt) try {
                  e4 = new h2().parseFromString(o2, ht);
                } catch (t5) {
                }
                if (!e4 || !e4.documentElement) {
                  e4 = at.createDocument(Xt, "template", null);
                  try {
                    e4.documentElement.innerHTML = te ? "" : o2;
                  } catch (t5) {
                  }
                }
                var s3 = e4.body || e4.documentElement;
                return t4 && n4 && s3.insertBefore(i2.createTextNode(n4), s3.childNodes[0] || null), Xt === Qt ? ut.call(e4, Nt ? "html" : "body")[0] : Nt ? e4.documentElement : s3;
              }, ge = function(t4) {
                return ct.call(t4.ownerDocument || t4, t4, u2.SHOW_ELEMENT | u2.SHOW_COMMENT | u2.SHOW_TEXT, null, false);
              }, ve = function(t4) {
                return t4 instanceof d2 && ("string" != typeof t4.nodeName || "string" != typeof t4.textContent || "function" != typeof t4.removeChild || !(t4.attributes instanceof p2) || "function" != typeof t4.removeAttribute || "function" != typeof t4.setAttribute || "string" != typeof t4.namespaceURI || "function" != typeof t4.insertBefore);
              }, ye = function(e4) {
                return "object" === t3(c2) ? e4 instanceof c2 : e4 && "object" === t3(e4) && "number" == typeof e4.nodeType && "string" == typeof e4.nodeName;
              }, be = function(t4, e4, r4) {
                dt[t4] && w(dt[t4], (function(t5) {
                  t5.call(n3, e4, r4, re);
                }));
              }, _e = function(t4) {
                var e4;
                if (be("beforeSanitizeElements", t4, null), ve(t4)) return de(t4), true;
                if (E(/[\u0080-\uFFFF]/, t4.nodeName)) return de(t4), true;
                var r4 = mt(t4.nodeName);
                if (be("uponSanitizeElement", t4, { tagName: r4, allowedTags: Ct }), t4.hasChildNodes() && !ye(t4.firstElementChild) && (!ye(t4.content) || !ye(t4.content.firstElementChild)) && E(/<[/\w]/g, t4.innerHTML) && E(/<[/\w]/g, t4.textContent)) return de(t4), true;
                if ("select" === r4 && E(/<template/i, t4.innerHTML)) return de(t4), true;
                if (!Ct[r4] || kt[r4]) {
                  if (!kt[r4] && xe(r4)) {
                    if (At.tagNameCheck instanceof RegExp && E(At.tagNameCheck, r4)) return false;
                    if (At.tagNameCheck instanceof Function && At.tagNameCheck(r4)) return false;
                  }
                  if (zt && !qt[r4]) {
                    var o2 = I2(t4) || t4.parentNode, i3 = _2(t4) || t4.childNodes;
                    if (i3 && o2) for (var s3 = i3.length - 1; s3 >= 0; --s3) o2.insertBefore(y2(i3[s3], true), b2(t4));
                  }
                  return de(t4), true;
                }
                return t4 instanceof l2 && !pe(t4) ? (de(t4), true) : "noscript" !== r4 && "noembed" !== r4 || !E(/<\/no(script|embed)/i, t4.innerHTML) ? (Lt && 3 === t4.nodeType && (e4 = t4.textContent, e4 = j(e4, gt, " "), e4 = j(e4, vt, " "), t4.textContent !== e4 && (C(n3.removed, { element: t4.cloneNode() }), t4.textContent = e4)), be("afterSanitizeElements", t4, null), false) : (de(t4), true);
              }, we = function(t4, e4, n4) {
                if ($t && ("id" === e4 || "name" === e4) && (n4 in i2 || n4 in oe)) return false;
                if (It && !Et[e4] && E(yt, e4)) ;
                else if (Tt && E(bt, e4)) ;
                else if (!St[e4] || Et[e4]) {
                  if (!(xe(t4) && (At.tagNameCheck instanceof RegExp && E(At.tagNameCheck, t4) || At.tagNameCheck instanceof Function && At.tagNameCheck(t4)) && (At.attributeNameCheck instanceof RegExp && E(At.attributeNameCheck, e4) || At.attributeNameCheck instanceof Function && At.attributeNameCheck(e4)) || "is" === e4 && At.allowCustomizedBuiltInElements && (At.tagNameCheck instanceof RegExp && E(At.tagNameCheck, n4) || At.tagNameCheck instanceof Function && At.tagNameCheck(n4)))) return false;
                } else if (Zt[e4]) ;
                else if (E(xt, j(n4, wt, ""))) ;
                else if ("src" !== e4 && "xlink:href" !== e4 && "href" !== e4 || "script" === t4 || 0 !== A(n4, "data:") || !Gt[t4]) {
                  if (Ft && !E(_t, j(n4, wt, ""))) ;
                  else if (n4) return false;
                }
                return true;
              }, xe = function(t4) {
                return t4.indexOf("-") > 0;
              }, Ce = function(t4) {
                var e4, r4, o2, i3;
                be("beforeSanitizeAttributes", t4, null);
                var s3 = t4.attributes;
                if (s3) {
                  var a3 = { attrName: "", attrValue: "", keepAttr: true, allowedAttributes: St };
                  for (i3 = s3.length; i3--; ) {
                    var c3 = e4 = s3[i3], l3 = c3.name, u3 = c3.namespaceURI;
                    if (r4 = "value" === l3 ? e4.value : k(e4.value), o2 = mt(l3), a3.attrName = o2, a3.attrValue = r4, a3.keepAttr = true, a3.forceKeepAttr = void 0, be("uponSanitizeAttribute", t4, a3), r4 = a3.attrValue, !a3.forceKeepAttr && (he(l3, t4), a3.keepAttr)) if (E(/\/>/i, r4)) he(l3, t4);
                    else {
                      Lt && (r4 = j(r4, gt, " "), r4 = j(r4, vt, " "));
                      var f3 = mt(t4.nodeName);
                      if (we(f3, o2, r4)) try {
                        u3 ? t4.setAttributeNS(u3, l3, r4) : t4.setAttribute(l3, r4), x(n3.removed);
                      } catch (t5) {
                      }
                    }
                  }
                  be("afterSanitizeAttributes", t4, null);
                }
              }, Oe = function t4(e4) {
                var n4, r4 = ge(e4);
                for (be("beforeSanitizeShadowDOM", e4, null); n4 = r4.nextNode(); ) be("uponSanitizeShadowNode", n4, null), _e(n4) || (n4.content instanceof s2 && t4(n4.content), Ce(n4));
                be("afterSanitizeShadowDOM", e4, null);
              };
              return n3.sanitize = function(o2, i3) {
                var a3, l3, u3, f3, p3;
                if ((te = !o2) && (o2 = "<!-->"), "string" != typeof o2 && !ye(o2)) {
                  if ("function" != typeof o2.toString) throw T("toString is not a function");
                  if ("string" != typeof (o2 = o2.toString())) throw T("dirty is not a string, aborting");
                }
                if (!n3.isSupported) {
                  if ("object" === t3(e3.toStaticHTML) || "function" == typeof e3.toStaticHTML) {
                    if ("string" == typeof o2) return e3.toStaticHTML(o2);
                    if (ye(o2)) return e3.toStaticHTML(o2.outerHTML);
                  }
                  return o2;
                }
                if (Mt || se(i3), n3.removed = [], "string" == typeof o2 && (Ht = false), Ht) {
                  if (o2.nodeName) {
                    var d3 = mt(o2.nodeName);
                    if (!Ct[d3] || kt[d3]) throw T("root node is forbidden and cannot be sanitized in-place");
                  }
                } else if (o2 instanceof c2) 1 === (l3 = (a3 = me("<!---->")).ownerDocument.importNode(o2, true)).nodeType && "BODY" === l3.nodeName || "HTML" === l3.nodeName ? a3 = l3 : a3.appendChild(l3);
                else {
                  if (!Rt && !Lt && !Nt && -1 === o2.indexOf("<")) return ot && Ut ? ot.createHTML(o2) : o2;
                  if (!(a3 = me(o2))) return Rt ? null : Ut ? it : "";
                }
                a3 && Pt && de(a3.firstChild);
                for (var h3 = ge(Ht ? o2 : a3); u3 = h3.nextNode(); ) 3 === u3.nodeType && u3 === f3 || _e(u3) || (u3.content instanceof s2 && Oe(u3.content), Ce(u3), f3 = u3);
                if (f3 = null, Ht) return o2;
                if (Rt) {
                  if (Dt) for (p3 = lt.call(a3.ownerDocument); a3.firstChild; ) p3.appendChild(a3.firstChild);
                  else p3 = a3;
                  return St.shadowroot && (p3 = ft.call(r3, p3, true)), p3;
                }
                var m2 = Nt ? a3.outerHTML : a3.innerHTML;
                return Nt && Ct["!doctype"] && a3.ownerDocument && a3.ownerDocument.doctype && a3.ownerDocument.doctype.name && E(tt, a3.ownerDocument.doctype.name) && (m2 = "<!DOCTYPE " + a3.ownerDocument.doctype.name + ">\n" + m2), Lt && (m2 = j(m2, gt, " "), m2 = j(m2, vt, " ")), ot && Ut ? ot.createHTML(m2) : m2;
              }, n3.setConfig = function(t4) {
                se(t4), Mt = true;
              }, n3.clearConfig = function() {
                re = null, Mt = false;
              }, n3.isValidAttribute = function(t4, e4, n4) {
                re || se({});
                var r4 = mt(t4), o2 = mt(e4);
                return we(r4, o2, n4);
              }, n3.addHook = function(t4, e4) {
                "function" == typeof e4 && (dt[t4] = dt[t4] || [], C(dt[t4], e4));
              }, n3.removeHook = function(t4) {
                if (dt[t4]) return x(dt[t4]);
              }, n3.removeHooks = function(t4) {
                dt[t4] && (dt[t4] = []);
              }, n3.removeAllHooks = function() {
                dt = {};
              }, n3;
            }
            return rt();
          })();
        }, 729: (t2) => {
          "use strict";
          var e2 = Object.prototype.hasOwnProperty, n2 = "~";
          function r2() {
          }
          function o(t3, e3, n3) {
            this.fn = t3, this.context = e3, this.once = n3 || false;
          }
          function i(t3, e3, r3, i2, s2) {
            if ("function" != typeof r3) throw new TypeError("The listener must be a function");
            var a2 = new o(r3, i2 || t3, s2), c = n2 ? n2 + e3 : e3;
            return t3._events[c] ? t3._events[c].fn ? t3._events[c] = [t3._events[c], a2] : t3._events[c].push(a2) : (t3._events[c] = a2, t3._eventsCount++), t3;
          }
          function s(t3, e3) {
            0 == --t3._eventsCount ? t3._events = new r2() : delete t3._events[e3];
          }
          function a() {
            this._events = new r2(), this._eventsCount = 0;
          }
          Object.create && (r2.prototype = /* @__PURE__ */ Object.create(null), new r2().__proto__ || (n2 = false)), a.prototype.eventNames = function() {
            var t3, r3, o2 = [];
            if (0 === this._eventsCount) return o2;
            for (r3 in t3 = this._events) e2.call(t3, r3) && o2.push(n2 ? r3.slice(1) : r3);
            return Object.getOwnPropertySymbols ? o2.concat(Object.getOwnPropertySymbols(t3)) : o2;
          }, a.prototype.listeners = function(t3) {
            var e3 = n2 ? n2 + t3 : t3, r3 = this._events[e3];
            if (!r3) return [];
            if (r3.fn) return [r3.fn];
            for (var o2 = 0, i2 = r3.length, s2 = new Array(i2); o2 < i2; o2++) s2[o2] = r3[o2].fn;
            return s2;
          }, a.prototype.listenerCount = function(t3) {
            var e3 = n2 ? n2 + t3 : t3, r3 = this._events[e3];
            return r3 ? r3.fn ? 1 : r3.length : 0;
          }, a.prototype.emit = function(t3, e3, r3, o2, i2, s2) {
            var a2 = n2 ? n2 + t3 : t3;
            if (!this._events[a2]) return false;
            var c, l, u = this._events[a2], f = arguments.length;
            if (u.fn) {
              switch (u.once && this.removeListener(t3, u.fn, void 0, true), f) {
                case 1:
                  return u.fn.call(u.context), true;
                case 2:
                  return u.fn.call(u.context, e3), true;
                case 3:
                  return u.fn.call(u.context, e3, r3), true;
                case 4:
                  return u.fn.call(u.context, e3, r3, o2), true;
                case 5:
                  return u.fn.call(u.context, e3, r3, o2, i2), true;
                case 6:
                  return u.fn.call(u.context, e3, r3, o2, i2, s2), true;
              }
              for (l = 1, c = new Array(f - 1); l < f; l++) c[l - 1] = arguments[l];
              u.fn.apply(u.context, c);
            } else {
              var p, d = u.length;
              for (l = 0; l < d; l++) switch (u[l].once && this.removeListener(t3, u[l].fn, void 0, true), f) {
                case 1:
                  u[l].fn.call(u[l].context);
                  break;
                case 2:
                  u[l].fn.call(u[l].context, e3);
                  break;
                case 3:
                  u[l].fn.call(u[l].context, e3, r3);
                  break;
                case 4:
                  u[l].fn.call(u[l].context, e3, r3, o2);
                  break;
                default:
                  if (!c) for (p = 1, c = new Array(f - 1); p < f; p++) c[p - 1] = arguments[p];
                  u[l].fn.apply(u[l].context, c);
              }
            }
            return true;
          }, a.prototype.on = function(t3, e3, n3) {
            return i(this, t3, e3, n3, false);
          }, a.prototype.once = function(t3, e3, n3) {
            return i(this, t3, e3, n3, true);
          }, a.prototype.removeListener = function(t3, e3, r3, o2) {
            var i2 = n2 ? n2 + t3 : t3;
            if (!this._events[i2]) return this;
            if (!e3) return s(this, i2), this;
            var a2 = this._events[i2];
            if (a2.fn) a2.fn !== e3 || o2 && !a2.once || r3 && a2.context !== r3 || s(this, i2);
            else {
              for (var c = 0, l = [], u = a2.length; c < u; c++) (a2[c].fn !== e3 || o2 && !a2[c].once || r3 && a2[c].context !== r3) && l.push(a2[c]);
              l.length ? this._events[i2] = 1 === l.length ? l[0] : l : s(this, i2);
            }
            return this;
          }, a.prototype.removeAllListeners = function(t3) {
            var e3;
            return t3 ? (e3 = n2 ? n2 + t3 : t3, this._events[e3] && s(this, e3)) : (this._events = new r2(), this._eventsCount = 0), this;
          }, a.prototype.off = a.prototype.removeListener, a.prototype.addListener = a.prototype.on, a.prefixed = n2, a.EventEmitter = a, t2.exports = a;
        }, 717: (t2) => {
          "function" == typeof Object.create ? t2.exports = function(t3, e2) {
            t3.super_ = e2, t3.prototype = Object.create(e2.prototype, { constructor: { value: t3, enumerable: false, writable: true, configurable: true } });
          } : t2.exports = function(t3, e2) {
            t3.super_ = e2;
            var n2 = function() {
            };
            n2.prototype = e2.prototype, t3.prototype = new n2(), t3.prototype.constructor = t3;
          };
        }, 824: (t2) => {
          var e2 = 1e3, n2 = 60 * e2, r2 = 60 * n2, o = 24 * r2, i = 7 * o, s = 365.25 * o;
          function a(t3, e3, n3, r3) {
            var o2 = e3 >= 1.5 * n3;
            return Math.round(t3 / n3) + " " + r3 + (o2 ? "s" : "");
          }
          t2.exports = function(t3, c) {
            c = c || {};
            var l = typeof t3;
            if ("string" === l && t3.length > 0) return (function(t4) {
              if ((t4 = String(t4)).length > 100) return;
              var a2 = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(t4);
              if (!a2) return;
              var c2 = parseFloat(a2[1]);
              switch ((a2[2] || "ms").toLowerCase()) {
                case "years":
                case "year":
                case "yrs":
                case "yr":
                case "y":
                  return c2 * s;
                case "weeks":
                case "week":
                case "w":
                  return c2 * i;
                case "days":
                case "day":
                case "d":
                  return c2 * o;
                case "hours":
                case "hour":
                case "hrs":
                case "hr":
                case "h":
                  return c2 * r2;
                case "minutes":
                case "minute":
                case "mins":
                case "min":
                case "m":
                  return c2 * n2;
                case "seconds":
                case "second":
                case "secs":
                case "sec":
                case "s":
                  return c2 * e2;
                case "milliseconds":
                case "millisecond":
                case "msecs":
                case "msec":
                case "ms":
                  return c2;
                default:
                  return;
              }
            })(t3);
            if ("number" === l && isFinite(t3)) return c.long ? (function(t4) {
              var i2 = Math.abs(t4);
              if (i2 >= o) return a(t4, i2, o, "day");
              if (i2 >= r2) return a(t4, i2, r2, "hour");
              if (i2 >= n2) return a(t4, i2, n2, "minute");
              if (i2 >= e2) return a(t4, i2, e2, "second");
              return t4 + " ms";
            })(t3) : (function(t4) {
              var i2 = Math.abs(t4);
              if (i2 >= o) return Math.round(t4 / o) + "d";
              if (i2 >= r2) return Math.round(t4 / r2) + "h";
              if (i2 >= n2) return Math.round(t4 / n2) + "m";
              if (i2 >= e2) return Math.round(t4 / e2) + "s";
              return t4 + "ms";
            })(t3);
            throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(t3));
          };
        }, 520: (t2, e2, n2) => {
          "use strict";
          var r2 = n2(155), o = "win32" === r2.platform, i = n2(539);
          function s(t3, e3) {
            for (var n3 = [], r3 = 0; r3 < t3.length; r3++) {
              var o2 = t3[r3];
              o2 && "." !== o2 && (".." === o2 ? n3.length && ".." !== n3[n3.length - 1] ? n3.pop() : e3 && n3.push("..") : n3.push(o2));
            }
            return n3;
          }
          function a(t3) {
            for (var e3 = t3.length - 1, n3 = 0; n3 <= e3 && !t3[n3]; n3++) ;
            for (var r3 = e3; r3 >= 0 && !t3[r3]; r3--) ;
            return 0 === n3 && r3 === e3 ? t3 : n3 > r3 ? [] : t3.slice(n3, r3 + 1);
          }
          var c = /^([a-zA-Z]:|[\\\/]{2}[^\\\/]+[\\\/]+[^\\\/]+)?([\\\/])?([\s\S]*?)$/, l = /^([\s\S]*?)((?:\.{1,2}|[^\\\/]+?|)(\.[^.\/\\]*|))(?:[\\\/]*)$/, u = {};
          function f(t3) {
            var e3 = c.exec(t3), n3 = (e3[1] || "") + (e3[2] || ""), r3 = e3[3] || "", o2 = l.exec(r3);
            return [n3, o2[1], o2[2], o2[3]];
          }
          function p(t3) {
            var e3 = c.exec(t3), n3 = e3[1] || "", r3 = !!n3 && ":" !== n3[1];
            return { device: n3, isUnc: r3, isAbsolute: r3 || !!e3[2], tail: e3[3] };
          }
          function d(t3) {
            return "\\\\" + t3.replace(/^[\\\/]+/, "").replace(/[\\\/]+/g, "\\");
          }
          u.resolve = function() {
            for (var t3 = "", e3 = "", n3 = false, o2 = arguments.length - 1; o2 >= -1; o2--) {
              var a2;
              if (o2 >= 0 ? a2 = arguments[o2] : t3 ? (a2 = r2.env["=" + t3]) && a2.substr(0, 3).toLowerCase() === t3.toLowerCase() + "\\" || (a2 = t3 + "\\") : a2 = r2.cwd(), !i.isString(a2)) throw new TypeError("Arguments to path.resolve must be strings");
              if (a2) {
                var c2 = p(a2), l2 = c2.device, u2 = c2.isUnc, f2 = c2.isAbsolute, h2 = c2.tail;
                if ((!l2 || !t3 || l2.toLowerCase() === t3.toLowerCase()) && (t3 || (t3 = l2), n3 || (e3 = h2 + "\\" + e3, n3 = f2), t3 && n3)) break;
              }
            }
            return u2 && (t3 = d(t3)), t3 + (n3 ? "\\" : "") + (e3 = s(e3.split(/[\\\/]+/), !n3).join("\\")) || ".";
          }, u.normalize = function(t3) {
            var e3 = p(t3), n3 = e3.device, r3 = e3.isUnc, o2 = e3.isAbsolute, i2 = e3.tail, a2 = /[\\\/]$/.test(i2);
            return (i2 = s(i2.split(/[\\\/]+/), !o2).join("\\")) || o2 || (i2 = "."), i2 && a2 && (i2 += "\\"), r3 && (n3 = d(n3)), n3 + (o2 ? "\\" : "") + i2;
          }, u.isAbsolute = function(t3) {
            return p(t3).isAbsolute;
          }, u.join = function() {
            for (var t3 = [], e3 = 0; e3 < arguments.length; e3++) {
              var n3 = arguments[e3];
              if (!i.isString(n3)) throw new TypeError("Arguments to path.join must be strings");
              n3 && t3.push(n3);
            }
            var r3 = t3.join("\\");
            return /^[\\\/]{2}[^\\\/]/.test(t3[0]) || (r3 = r3.replace(/^[\\\/]{2,}/, "\\")), u.normalize(r3);
          }, u.relative = function(t3, e3) {
            t3 = u.resolve(t3), e3 = u.resolve(e3);
            for (var n3 = t3.toLowerCase(), r3 = e3.toLowerCase(), o2 = a(e3.split("\\")), i2 = a(n3.split("\\")), s2 = a(r3.split("\\")), c2 = Math.min(i2.length, s2.length), l2 = c2, f2 = 0; f2 < c2; f2++) if (i2[f2] !== s2[f2]) {
              l2 = f2;
              break;
            }
            if (0 == l2) return e3;
            var p2 = [];
            for (f2 = l2; f2 < i2.length; f2++) p2.push("..");
            return (p2 = p2.concat(o2.slice(l2))).join("\\");
          }, u._makeLong = function(t3) {
            if (!i.isString(t3)) return t3;
            if (!t3) return "";
            var e3 = u.resolve(t3);
            return /^[a-zA-Z]\:\\/.test(e3) ? "\\\\?\\" + e3 : /^\\\\[^?.]/.test(e3) ? "\\\\?\\UNC\\" + e3.substring(2) : t3;
          }, u.dirname = function(t3) {
            var e3 = f(t3), n3 = e3[0], r3 = e3[1];
            return n3 || r3 ? (r3 && (r3 = r3.substr(0, r3.length - 1)), n3 + r3) : ".";
          }, u.basename = function(t3, e3) {
            var n3 = f(t3)[2];
            return e3 && n3.substr(-1 * e3.length) === e3 && (n3 = n3.substr(0, n3.length - e3.length)), n3;
          }, u.extname = function(t3) {
            return f(t3)[3];
          }, u.format = function(t3) {
            if (!i.isObject(t3)) throw new TypeError("Parameter 'pathObject' must be an object, not " + typeof t3);
            var e3 = t3.root || "";
            if (!i.isString(e3)) throw new TypeError("'pathObject.root' must be a string or undefined, not " + typeof t3.root);
            var n3 = t3.dir, r3 = t3.base || "";
            return n3 ? n3[n3.length - 1] === u.sep ? n3 + r3 : n3 + u.sep + r3 : r3;
          }, u.parse = function(t3) {
            if (!i.isString(t3)) throw new TypeError("Parameter 'pathString' must be a string, not " + typeof t3);
            var e3 = f(t3);
            if (!e3 || 4 !== e3.length) throw new TypeError("Invalid path '" + t3 + "'");
            return { root: e3[0], dir: e3[0] + e3[1].slice(0, -1), base: e3[2], ext: e3[3], name: e3[2].slice(0, e3[2].length - e3[3].length) };
          }, u.sep = "\\", u.delimiter = ";";
          var h = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/, m = {};
          function g(t3) {
            return h.exec(t3).slice(1);
          }
          m.resolve = function() {
            for (var t3 = "", e3 = false, n3 = arguments.length - 1; n3 >= -1 && !e3; n3--) {
              var o2 = n3 >= 0 ? arguments[n3] : r2.cwd();
              if (!i.isString(o2)) throw new TypeError("Arguments to path.resolve must be strings");
              o2 && (t3 = o2 + "/" + t3, e3 = "/" === o2[0]);
            }
            return (e3 ? "/" : "") + (t3 = s(t3.split("/"), !e3).join("/")) || ".";
          }, m.normalize = function(t3) {
            var e3 = m.isAbsolute(t3), n3 = t3 && "/" === t3[t3.length - 1];
            return (t3 = s(t3.split("/"), !e3).join("/")) || e3 || (t3 = "."), t3 && n3 && (t3 += "/"), (e3 ? "/" : "") + t3;
          }, m.isAbsolute = function(t3) {
            return "/" === t3.charAt(0);
          }, m.join = function() {
            for (var t3 = "", e3 = 0; e3 < arguments.length; e3++) {
              var n3 = arguments[e3];
              if (!i.isString(n3)) throw new TypeError("Arguments to path.join must be strings");
              n3 && (t3 += t3 ? "/" + n3 : n3);
            }
            return m.normalize(t3);
          }, m.relative = function(t3, e3) {
            t3 = m.resolve(t3).substr(1), e3 = m.resolve(e3).substr(1);
            for (var n3 = a(t3.split("/")), r3 = a(e3.split("/")), o2 = Math.min(n3.length, r3.length), i2 = o2, s2 = 0; s2 < o2; s2++) if (n3[s2] !== r3[s2]) {
              i2 = s2;
              break;
            }
            var c2 = [];
            for (s2 = i2; s2 < n3.length; s2++) c2.push("..");
            return (c2 = c2.concat(r3.slice(i2))).join("/");
          }, m._makeLong = function(t3) {
            return t3;
          }, m.dirname = function(t3) {
            var e3 = g(t3), n3 = e3[0], r3 = e3[1];
            return n3 || r3 ? (r3 && (r3 = r3.substr(0, r3.length - 1)), n3 + r3) : ".";
          }, m.basename = function(t3, e3) {
            var n3 = g(t3)[2];
            return e3 && n3.substr(-1 * e3.length) === e3 && (n3 = n3.substr(0, n3.length - e3.length)), n3;
          }, m.extname = function(t3) {
            return g(t3)[3];
          }, m.format = function(t3) {
            if (!i.isObject(t3)) throw new TypeError("Parameter 'pathObject' must be an object, not " + typeof t3);
            var e3 = t3.root || "";
            if (!i.isString(e3)) throw new TypeError("'pathObject.root' must be a string or undefined, not " + typeof t3.root);
            return (t3.dir ? t3.dir + m.sep : "") + (t3.base || "");
          }, m.parse = function(t3) {
            if (!i.isString(t3)) throw new TypeError("Parameter 'pathString' must be a string, not " + typeof t3);
            var e3 = g(t3);
            if (!e3 || 4 !== e3.length) throw new TypeError("Invalid path '" + t3 + "'");
            return e3[1] = e3[1] || "", e3[2] = e3[2] || "", e3[3] = e3[3] || "", { root: e3[0], dir: e3[0] + e3[1].slice(0, -1), base: e3[2], ext: e3[3], name: e3[2].slice(0, e3[2].length - e3[3].length) };
          }, m.sep = "/", m.delimiter = ":", t2.exports = o ? u : m, t2.exports.posix = m, t2.exports.win32 = u;
        }, 155: (t2) => {
          var e2, n2, r2 = t2.exports = {};
          function o() {
            throw new Error("setTimeout has not been defined");
          }
          function i() {
            throw new Error("clearTimeout has not been defined");
          }
          function s(t3) {
            if (e2 === setTimeout) return setTimeout(t3, 0);
            if ((e2 === o || !e2) && setTimeout) return e2 = setTimeout, setTimeout(t3, 0);
            try {
              return e2(t3, 0);
            } catch (n3) {
              try {
                return e2.call(null, t3, 0);
              } catch (n4) {
                return e2.call(this, t3, 0);
              }
            }
          }
          !(function() {
            try {
              e2 = "function" == typeof setTimeout ? setTimeout : o;
            } catch (t3) {
              e2 = o;
            }
            try {
              n2 = "function" == typeof clearTimeout ? clearTimeout : i;
            } catch (t3) {
              n2 = i;
            }
          })();
          var a, c = [], l = false, u = -1;
          function f() {
            l && a && (l = false, a.length ? c = a.concat(c) : u = -1, c.length && p());
          }
          function p() {
            if (!l) {
              var t3 = s(f);
              l = true;
              for (var e3 = c.length; e3; ) {
                for (a = c, c = []; ++u < e3; ) a && a[u].run();
                u = -1, e3 = c.length;
              }
              a = null, l = false, (function(t4) {
                if (n2 === clearTimeout) return clearTimeout(t4);
                if ((n2 === i || !n2) && clearTimeout) return n2 = clearTimeout, clearTimeout(t4);
                try {
                  n2(t4);
                } catch (e4) {
                  try {
                    return n2.call(null, t4);
                  } catch (e5) {
                    return n2.call(this, t4);
                  }
                }
              })(t3);
            }
          }
          function d(t3, e3) {
            this.fun = t3, this.array = e3;
          }
          function h() {
          }
          r2.nextTick = function(t3) {
            var e3 = new Array(arguments.length - 1);
            if (arguments.length > 1) for (var n3 = 1; n3 < arguments.length; n3++) e3[n3 - 1] = arguments[n3];
            c.push(new d(t3, e3)), 1 !== c.length || l || s(p);
          }, d.prototype.run = function() {
            this.fun.apply(null, this.array);
          }, r2.title = "browser", r2.browser = true, r2.env = {}, r2.argv = [], r2.version = "", r2.versions = {}, r2.on = h, r2.addListener = h, r2.once = h, r2.off = h, r2.removeListener = h, r2.removeAllListeners = h, r2.emit = h, r2.prependListener = h, r2.prependOnceListener = h, r2.listeners = function(t3) {
            return [];
          }, r2.binding = function(t3) {
            throw new Error("process.binding is not supported");
          }, r2.cwd = function() {
            return "/";
          }, r2.chdir = function(t3) {
            throw new Error("process.chdir is not supported");
          }, r2.umask = function() {
            return 0;
          };
        }, 384: (t2) => {
          t2.exports = function(t3) {
            return t3 && "object" == typeof t3 && "function" == typeof t3.copy && "function" == typeof t3.fill && "function" == typeof t3.readUInt8;
          };
        }, 539: (t2, e2, n2) => {
          var r2 = n2(155), o = /%[sdj%]/g;
          e2.format = function(t3) {
            if (!v(t3)) {
              for (var e3 = [], n3 = 0; n3 < arguments.length; n3++) e3.push(a(arguments[n3]));
              return e3.join(" ");
            }
            n3 = 1;
            for (var r3 = arguments, i2 = r3.length, s2 = String(t3).replace(o, (function(t4) {
              if ("%%" === t4) return "%";
              if (n3 >= i2) return t4;
              switch (t4) {
                case "%s":
                  return String(r3[n3++]);
                case "%d":
                  return Number(r3[n3++]);
                case "%j":
                  try {
                    return JSON.stringify(r3[n3++]);
                  } catch (t5) {
                    return "[Circular]";
                  }
                default:
                  return t4;
              }
            })), c2 = r3[n3]; n3 < i2; c2 = r3[++n3]) m(c2) || !_(c2) ? s2 += " " + c2 : s2 += " " + a(c2);
            return s2;
          }, e2.deprecate = function(t3, o2) {
            if (y(n2.g.process)) return function() {
              return e2.deprecate(t3, o2).apply(this, arguments);
            };
            if (true === r2.noDeprecation) return t3;
            var i2 = false;
            return function() {
              if (!i2) {
                if (r2.throwDeprecation) throw new Error(o2);
                r2.traceDeprecation ? console.trace(o2) : console.error(o2), i2 = true;
              }
              return t3.apply(this, arguments);
            };
          };
          var i, s = {};
          function a(t3, n3) {
            var r3 = { seen: [], stylize: l };
            return arguments.length >= 3 && (r3.depth = arguments[2]), arguments.length >= 4 && (r3.colors = arguments[3]), h(n3) ? r3.showHidden = n3 : n3 && e2._extend(r3, n3), y(r3.showHidden) && (r3.showHidden = false), y(r3.depth) && (r3.depth = 2), y(r3.colors) && (r3.colors = false), y(r3.customInspect) && (r3.customInspect = true), r3.colors && (r3.stylize = c), u(r3, t3, r3.depth);
          }
          function c(t3, e3) {
            var n3 = a.styles[e3];
            return n3 ? "\x1B[" + a.colors[n3][0] + "m" + t3 + "\x1B[" + a.colors[n3][1] + "m" : t3;
          }
          function l(t3, e3) {
            return t3;
          }
          function u(t3, n3, r3) {
            if (t3.customInspect && n3 && C(n3.inspect) && n3.inspect !== e2.inspect && (!n3.constructor || n3.constructor.prototype !== n3)) {
              var o2 = n3.inspect(r3, t3);
              return v(o2) || (o2 = u(t3, o2, r3)), o2;
            }
            var i2 = (function(t4, e3) {
              if (y(e3)) return t4.stylize("undefined", "undefined");
              if (v(e3)) {
                var n4 = "'" + JSON.stringify(e3).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
                return t4.stylize(n4, "string");
              }
              if (g(e3)) return t4.stylize("" + e3, "number");
              if (h(e3)) return t4.stylize("" + e3, "boolean");
              if (m(e3)) return t4.stylize("null", "null");
            })(t3, n3);
            if (i2) return i2;
            var s2 = Object.keys(n3), a2 = (function(t4) {
              var e3 = {};
              return t4.forEach((function(t5, n4) {
                e3[t5] = true;
              })), e3;
            })(s2);
            if (t3.showHidden && (s2 = Object.getOwnPropertyNames(n3)), x(n3) && (s2.indexOf("message") >= 0 || s2.indexOf("description") >= 0)) return f(n3);
            if (0 === s2.length) {
              if (C(n3)) {
                var c2 = n3.name ? ": " + n3.name : "";
                return t3.stylize("[Function" + c2 + "]", "special");
              }
              if (b(n3)) return t3.stylize(RegExp.prototype.toString.call(n3), "regexp");
              if (w(n3)) return t3.stylize(Date.prototype.toString.call(n3), "date");
              if (x(n3)) return f(n3);
            }
            var l2, _2 = "", O2 = false, S2 = ["{", "}"];
            (d(n3) && (O2 = true, S2 = ["[", "]"]), C(n3)) && (_2 = " [Function" + (n3.name ? ": " + n3.name : "") + "]");
            return b(n3) && (_2 = " " + RegExp.prototype.toString.call(n3)), w(n3) && (_2 = " " + Date.prototype.toUTCString.call(n3)), x(n3) && (_2 = " " + f(n3)), 0 !== s2.length || O2 && 0 != n3.length ? r3 < 0 ? b(n3) ? t3.stylize(RegExp.prototype.toString.call(n3), "regexp") : t3.stylize("[Object]", "special") : (t3.seen.push(n3), l2 = O2 ? (function(t4, e3, n4, r4, o3) {
              for (var i3 = [], s3 = 0, a3 = e3.length; s3 < a3; ++s3) k(e3, String(s3)) ? i3.push(p(t4, e3, n4, r4, String(s3), true)) : i3.push("");
              return o3.forEach((function(o4) {
                o4.match(/^\d+$/) || i3.push(p(t4, e3, n4, r4, o4, true));
              })), i3;
            })(t3, n3, r3, a2, s2) : s2.map((function(e3) {
              return p(t3, n3, r3, a2, e3, O2);
            })), t3.seen.pop(), (function(t4, e3, n4) {
              if (t4.reduce((function(t5, e4) {
                return e4.indexOf("\n") >= 0 && 0, t5 + e4.replace(/\u001b\[\d\d?m/g, "").length + 1;
              }), 0) > 60) return n4[0] + ("" === e3 ? "" : e3 + "\n ") + " " + t4.join(",\n  ") + " " + n4[1];
              return n4[0] + e3 + " " + t4.join(", ") + " " + n4[1];
            })(l2, _2, S2)) : S2[0] + _2 + S2[1];
          }
          function f(t3) {
            return "[" + Error.prototype.toString.call(t3) + "]";
          }
          function p(t3, e3, n3, r3, o2, i2) {
            var s2, a2, c2;
            if ((c2 = Object.getOwnPropertyDescriptor(e3, o2) || { value: e3[o2] }).get ? a2 = c2.set ? t3.stylize("[Getter/Setter]", "special") : t3.stylize("[Getter]", "special") : c2.set && (a2 = t3.stylize("[Setter]", "special")), k(r3, o2) || (s2 = "[" + o2 + "]"), a2 || (t3.seen.indexOf(c2.value) < 0 ? (a2 = m(n3) ? u(t3, c2.value, null) : u(t3, c2.value, n3 - 1)).indexOf("\n") > -1 && (a2 = i2 ? a2.split("\n").map((function(t4) {
              return "  " + t4;
            })).join("\n").substr(2) : "\n" + a2.split("\n").map((function(t4) {
              return "   " + t4;
            })).join("\n")) : a2 = t3.stylize("[Circular]", "special")), y(s2)) {
              if (i2 && o2.match(/^\d+$/)) return a2;
              (s2 = JSON.stringify("" + o2)).match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (s2 = s2.substr(1, s2.length - 2), s2 = t3.stylize(s2, "name")) : (s2 = s2.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"), s2 = t3.stylize(s2, "string"));
            }
            return s2 + ": " + a2;
          }
          function d(t3) {
            return Array.isArray(t3);
          }
          function h(t3) {
            return "boolean" == typeof t3;
          }
          function m(t3) {
            return null === t3;
          }
          function g(t3) {
            return "number" == typeof t3;
          }
          function v(t3) {
            return "string" == typeof t3;
          }
          function y(t3) {
            return void 0 === t3;
          }
          function b(t3) {
            return _(t3) && "[object RegExp]" === O(t3);
          }
          function _(t3) {
            return "object" == typeof t3 && null !== t3;
          }
          function w(t3) {
            return _(t3) && "[object Date]" === O(t3);
          }
          function x(t3) {
            return _(t3) && ("[object Error]" === O(t3) || t3 instanceof Error);
          }
          function C(t3) {
            return "function" == typeof t3;
          }
          function O(t3) {
            return Object.prototype.toString.call(t3);
          }
          function S(t3) {
            return t3 < 10 ? "0" + t3.toString(10) : t3.toString(10);
          }
          e2.debuglog = function(t3) {
            if (y(i) && (i = r2.env.NODE_DEBUG || ""), t3 = t3.toUpperCase(), !s[t3]) if (new RegExp("\\b" + t3 + "\\b", "i").test(i)) {
              var n3 = r2.pid;
              s[t3] = function() {
                var r3 = e2.format.apply(e2, arguments);
                console.error("%s %d: %s", t3, n3, r3);
              };
            } else s[t3] = function() {
            };
            return s[t3];
          }, e2.inspect = a, a.colors = { bold: [1, 22], italic: [3, 23], underline: [4, 24], inverse: [7, 27], white: [37, 39], grey: [90, 39], black: [30, 39], blue: [34, 39], cyan: [36, 39], green: [32, 39], magenta: [35, 39], red: [31, 39], yellow: [33, 39] }, a.styles = { special: "cyan", number: "yellow", boolean: "yellow", undefined: "grey", null: "bold", string: "green", date: "magenta", regexp: "red" }, e2.isArray = d, e2.isBoolean = h, e2.isNull = m, e2.isNullOrUndefined = function(t3) {
            return null == t3;
          }, e2.isNumber = g, e2.isString = v, e2.isSymbol = function(t3) {
            return "symbol" == typeof t3;
          }, e2.isUndefined = y, e2.isRegExp = b, e2.isObject = _, e2.isDate = w, e2.isError = x, e2.isFunction = C, e2.isPrimitive = function(t3) {
            return null === t3 || "boolean" == typeof t3 || "number" == typeof t3 || "string" == typeof t3 || "symbol" == typeof t3 || void 0 === t3;
          }, e2.isBuffer = n2(384);
          var j = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          function A() {
            var t3 = /* @__PURE__ */ new Date(), e3 = [S(t3.getHours()), S(t3.getMinutes()), S(t3.getSeconds())].join(":");
            return [t3.getDate(), j[t3.getMonth()], e3].join(" ");
          }
          function k(t3, e3) {
            return Object.prototype.hasOwnProperty.call(t3, e3);
          }
          e2.log = function() {
            console.log("%s - %s", A(), e2.format.apply(e2, arguments));
          }, e2.inherits = n2(717), e2._extend = function(t3, e3) {
            if (!e3 || !_(e3)) return t3;
            for (var n3 = Object.keys(e3), r3 = n3.length; r3--; ) t3[n3[r3]] = e3[n3[r3]];
            return t3;
          };
        } }, e = {};
        function n(r2) {
          var o = e[r2];
          if (void 0 !== o) return o.exports;
          var i = e[r2] = { exports: {} };
          return t[r2].call(i.exports, i, i.exports, n), i.exports;
        }
        n.n = (t2) => {
          var e2 = t2 && t2.__esModule ? () => t2.default : () => t2;
          return n.d(e2, { a: e2 }), e2;
        }, n.d = (t2, e2) => {
          for (var r2 in e2) n.o(e2, r2) && !n.o(t2, r2) && Object.defineProperty(t2, r2, { enumerable: true, get: e2[r2] });
        }, n.g = (function() {
          if ("object" == typeof globalThis) return globalThis;
          try {
            return this || new Function("return this")();
          } catch (t2) {
            if ("object" == typeof window) return window;
          }
        })(), n.o = (t2, e2) => Object.prototype.hasOwnProperty.call(t2, e2), n.r = (t2) => {
          "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(t2, "__esModule", { value: true });
        };
        var r = {};
        return (() => {
          "use strict";
          n.r(r), n.d(r, { LSPluginUser: () => Co, setupPluginUserInstance: () => Oo });
          var t2 = n(520);
          n(856);
          const e2 = function() {
            this.__data__ = [], this.size = 0;
          };
          const o = function(t3, e3) {
            return t3 === e3 || t3 != t3 && e3 != e3;
          };
          const i = function(t3, e3) {
            for (var n2 = t3.length; n2--; ) if (o(t3[n2][0], e3)) return n2;
            return -1;
          };
          var s = Array.prototype.splice;
          const a = function(t3) {
            var e3 = this.__data__, n2 = i(e3, t3);
            return !(n2 < 0) && (n2 == e3.length - 1 ? e3.pop() : s.call(e3, n2, 1), --this.size, true);
          };
          const c = function(t3) {
            var e3 = this.__data__, n2 = i(e3, t3);
            return n2 < 0 ? void 0 : e3[n2][1];
          };
          const l = function(t3) {
            return i(this.__data__, t3) > -1;
          };
          const u = function(t3, e3) {
            var n2 = this.__data__, r2 = i(n2, t3);
            return r2 < 0 ? (++this.size, n2.push([t3, e3])) : n2[r2][1] = e3, this;
          };
          function f(t3) {
            var e3 = -1, n2 = null == t3 ? 0 : t3.length;
            for (this.clear(); ++e3 < n2; ) {
              var r2 = t3[e3];
              this.set(r2[0], r2[1]);
            }
          }
          f.prototype.clear = e2, f.prototype.delete = a, f.prototype.get = c, f.prototype.has = l, f.prototype.set = u;
          const p = f;
          const d = function() {
            this.__data__ = new p(), this.size = 0;
          };
          const h = function(t3) {
            var e3 = this.__data__, n2 = e3.delete(t3);
            return this.size = e3.size, n2;
          };
          const m = function(t3) {
            return this.__data__.get(t3);
          };
          const g = function(t3) {
            return this.__data__.has(t3);
          };
          const v = "object" == typeof global && global && global.Object === Object && global;
          var y = "object" == typeof self && self && self.Object === Object && self;
          const b = v || y || Function("return this")();
          const _ = b.Symbol;
          var w = Object.prototype, x = w.hasOwnProperty, C = w.toString, O = _ ? _.toStringTag : void 0;
          const S = function(t3) {
            var e3 = x.call(t3, O), n2 = t3[O];
            try {
              t3[O] = void 0;
              var r2 = true;
            } catch (t4) {
            }
            var o2 = C.call(t3);
            return r2 && (e3 ? t3[O] = n2 : delete t3[O]), o2;
          };
          var j = Object.prototype.toString;
          const A = function(t3) {
            return j.call(t3);
          };
          var k = _ ? _.toStringTag : void 0;
          const E = function(t3) {
            return null == t3 ? void 0 === t3 ? "[object Undefined]" : "[object Null]" : k && k in Object(t3) ? S(t3) : A(t3);
          };
          const T = function(t3) {
            var e3 = typeof t3;
            return null != t3 && ("object" == e3 || "function" == e3);
          };
          const I = function(t3) {
            if (!T(t3)) return false;
            var e3 = E(t3);
            return "[object Function]" == e3 || "[object GeneratorFunction]" == e3 || "[object AsyncFunction]" == e3 || "[object Proxy]" == e3;
          };
          const F = b["__core-js_shared__"];
          var L, N = (L = /[^.]+$/.exec(F && F.keys && F.keys.IE_PROTO || "")) ? "Symbol(src)_1." + L : "";
          const M = function(t3) {
            return !!N && N in t3;
          };
          var P = Function.prototype.toString;
          const R = function(t3) {
            if (null != t3) {
              try {
                return P.call(t3);
              } catch (t4) {
              }
              try {
                return t3 + "";
              } catch (t4) {
              }
            }
            return "";
          };
          var D = /^\[object .+?Constructor\]$/, U = Function.prototype, $ = Object.prototype, z = U.toString, H = $.hasOwnProperty, B = RegExp("^" + z.call(H).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
          const q = function(t3) {
            return !(!T(t3) || M(t3)) && (I(t3) ? B : D).test(R(t3));
          };
          const W = function(t3, e3) {
            return null == t3 ? void 0 : t3[e3];
          };
          const G = function(t3, e3) {
            var n2 = W(t3, e3);
            return q(n2) ? n2 : void 0;
          };
          const J = G(b, "Map");
          const Z = G(Object, "create");
          const V = function() {
            this.__data__ = Z ? Z(null) : {}, this.size = 0;
          };
          const K = function(t3) {
            var e3 = this.has(t3) && delete this.__data__[t3];
            return this.size -= e3 ? 1 : 0, e3;
          };
          var Y = Object.prototype.hasOwnProperty;
          const Q = function(t3) {
            var e3 = this.__data__;
            if (Z) {
              var n2 = e3[t3];
              return "__lodash_hash_undefined__" === n2 ? void 0 : n2;
            }
            return Y.call(e3, t3) ? e3[t3] : void 0;
          };
          var X = Object.prototype.hasOwnProperty;
          const tt = function(t3) {
            var e3 = this.__data__;
            return Z ? void 0 !== e3[t3] : X.call(e3, t3);
          };
          const et = function(t3, e3) {
            var n2 = this.__data__;
            return this.size += this.has(t3) ? 0 : 1, n2[t3] = Z && void 0 === e3 ? "__lodash_hash_undefined__" : e3, this;
          };
          function nt(t3) {
            var e3 = -1, n2 = null == t3 ? 0 : t3.length;
            for (this.clear(); ++e3 < n2; ) {
              var r2 = t3[e3];
              this.set(r2[0], r2[1]);
            }
          }
          nt.prototype.clear = V, nt.prototype.delete = K, nt.prototype.get = Q, nt.prototype.has = tt, nt.prototype.set = et;
          const rt = nt;
          const ot = function() {
            this.size = 0, this.__data__ = { hash: new rt(), map: new (J || p)(), string: new rt() };
          };
          const it = function(t3) {
            var e3 = typeof t3;
            return "string" == e3 || "number" == e3 || "symbol" == e3 || "boolean" == e3 ? "__proto__" !== t3 : null === t3;
          };
          const st = function(t3, e3) {
            var n2 = t3.__data__;
            return it(e3) ? n2["string" == typeof e3 ? "string" : "hash"] : n2.map;
          };
          const at = function(t3) {
            var e3 = st(this, t3).delete(t3);
            return this.size -= e3 ? 1 : 0, e3;
          };
          const ct = function(t3) {
            return st(this, t3).get(t3);
          };
          const lt = function(t3) {
            return st(this, t3).has(t3);
          };
          const ut = function(t3, e3) {
            var n2 = st(this, t3), r2 = n2.size;
            return n2.set(t3, e3), this.size += n2.size == r2 ? 0 : 1, this;
          };
          function ft(t3) {
            var e3 = -1, n2 = null == t3 ? 0 : t3.length;
            for (this.clear(); ++e3 < n2; ) {
              var r2 = t3[e3];
              this.set(r2[0], r2[1]);
            }
          }
          ft.prototype.clear = ot, ft.prototype.delete = at, ft.prototype.get = ct, ft.prototype.has = lt, ft.prototype.set = ut;
          const pt = ft;
          const dt = function(t3, e3) {
            var n2 = this.__data__;
            if (n2 instanceof p) {
              var r2 = n2.__data__;
              if (!J || r2.length < 199) return r2.push([t3, e3]), this.size = ++n2.size, this;
              n2 = this.__data__ = new pt(r2);
            }
            return n2.set(t3, e3), this.size = n2.size, this;
          };
          function ht(t3) {
            var e3 = this.__data__ = new p(t3);
            this.size = e3.size;
          }
          ht.prototype.clear = d, ht.prototype.delete = h, ht.prototype.get = m, ht.prototype.has = g, ht.prototype.set = dt;
          const mt = ht;
          const gt = (function() {
            try {
              var t3 = G(Object, "defineProperty");
              return t3({}, "", {}), t3;
            } catch (t4) {
            }
          })();
          const vt = function(t3, e3, n2) {
            "__proto__" == e3 && gt ? gt(t3, e3, { configurable: true, enumerable: true, value: n2, writable: true }) : t3[e3] = n2;
          };
          const yt = function(t3, e3, n2) {
            (void 0 !== n2 && !o(t3[e3], n2) || void 0 === n2 && !(e3 in t3)) && vt(t3, e3, n2);
          };
          const bt = /* @__PURE__ */ (function(t3) {
            return function(e3, n2, r2) {
              for (var o2 = -1, i2 = Object(e3), s2 = r2(e3), a2 = s2.length; a2--; ) {
                var c2 = s2[t3 ? a2 : ++o2];
                if (false === n2(i2[c2], c2, i2)) break;
              }
              return e3;
            };
          })();
          var _t = "object" == typeof exports && exports && !exports.nodeType && exports, wt = _t && "object" == typeof module && module && !module.nodeType && module, xt = wt && wt.exports === _t ? b.Buffer : void 0, Ct = xt ? xt.allocUnsafe : void 0;
          const Ot = function(t3, e3) {
            if (e3) return t3.slice();
            var n2 = t3.length, r2 = Ct ? Ct(n2) : new t3.constructor(n2);
            return t3.copy(r2), r2;
          };
          const St = b.Uint8Array;
          const jt = function(t3) {
            var e3 = new t3.constructor(t3.byteLength);
            return new St(e3).set(new St(t3)), e3;
          };
          const At = function(t3, e3) {
            var n2 = e3 ? jt(t3.buffer) : t3.buffer;
            return new t3.constructor(n2, t3.byteOffset, t3.length);
          };
          const kt = function(t3, e3) {
            var n2 = -1, r2 = t3.length;
            for (e3 || (e3 = Array(r2)); ++n2 < r2; ) e3[n2] = t3[n2];
            return e3;
          };
          var Et = Object.create;
          const Tt = /* @__PURE__ */ (function() {
            function t3() {
            }
            return function(e3) {
              if (!T(e3)) return {};
              if (Et) return Et(e3);
              t3.prototype = e3;
              var n2 = new t3();
              return t3.prototype = void 0, n2;
            };
          })();
          const It = function(t3, e3) {
            return function(n2) {
              return t3(e3(n2));
            };
          };
          const Ft = It(Object.getPrototypeOf, Object);
          var Lt = Object.prototype;
          const Nt = function(t3) {
            var e3 = t3 && t3.constructor;
            return t3 === ("function" == typeof e3 && e3.prototype || Lt);
          };
          const Mt = function(t3) {
            return "function" != typeof t3.constructor || Nt(t3) ? {} : Tt(Ft(t3));
          };
          const Pt = function(t3) {
            return null != t3 && "object" == typeof t3;
          };
          const Rt = function(t3) {
            return Pt(t3) && "[object Arguments]" == E(t3);
          };
          var Dt = Object.prototype, Ut = Dt.hasOwnProperty, $t = Dt.propertyIsEnumerable;
          const zt = Rt(/* @__PURE__ */ (function() {
            return arguments;
          })()) ? Rt : function(t3) {
            return Pt(t3) && Ut.call(t3, "callee") && !$t.call(t3, "callee");
          };
          const Ht = Array.isArray;
          const Bt = function(t3) {
            return "number" == typeof t3 && t3 > -1 && t3 % 1 == 0 && t3 <= 9007199254740991;
          };
          const qt = function(t3) {
            return null != t3 && Bt(t3.length) && !I(t3);
          };
          const Wt = function(t3) {
            return Pt(t3) && qt(t3);
          };
          const Gt = function() {
            return false;
          };
          var Jt = "object" == typeof exports && exports && !exports.nodeType && exports, Zt = Jt && "object" == typeof module && module && !module.nodeType && module, Vt = Zt && Zt.exports === Jt ? b.Buffer : void 0;
          const Kt = (Vt ? Vt.isBuffer : void 0) || Gt;
          var Yt = Function.prototype, Qt = Object.prototype, Xt = Yt.toString, te = Qt.hasOwnProperty, ee = Xt.call(Object);
          const ne = function(t3) {
            if (!Pt(t3) || "[object Object]" != E(t3)) return false;
            var e3 = Ft(t3);
            if (null === e3) return true;
            var n2 = te.call(e3, "constructor") && e3.constructor;
            return "function" == typeof n2 && n2 instanceof n2 && Xt.call(n2) == ee;
          };
          var re = {};
          re["[object Float32Array]"] = re["[object Float64Array]"] = re["[object Int8Array]"] = re["[object Int16Array]"] = re["[object Int32Array]"] = re["[object Uint8Array]"] = re["[object Uint8ClampedArray]"] = re["[object Uint16Array]"] = re["[object Uint32Array]"] = true, re["[object Arguments]"] = re["[object Array]"] = re["[object ArrayBuffer]"] = re["[object Boolean]"] = re["[object DataView]"] = re["[object Date]"] = re["[object Error]"] = re["[object Function]"] = re["[object Map]"] = re["[object Number]"] = re["[object Object]"] = re["[object RegExp]"] = re["[object Set]"] = re["[object String]"] = re["[object WeakMap]"] = false;
          const oe = function(t3) {
            return Pt(t3) && Bt(t3.length) && !!re[E(t3)];
          };
          const ie = function(t3) {
            return function(e3) {
              return t3(e3);
            };
          };
          var se = "object" == typeof exports && exports && !exports.nodeType && exports, ae = se && "object" == typeof module && module && !module.nodeType && module, ce = ae && ae.exports === se && v.process, le = (function() {
            try {
              var t3 = ae && ae.require && ae.require("util").types;
              return t3 || ce && ce.binding && ce.binding("util");
            } catch (t4) {
            }
          })();
          var ue = le && le.isTypedArray;
          const fe = ue ? ie(ue) : oe;
          const pe = function(t3, e3) {
            if (("constructor" !== e3 || "function" != typeof t3[e3]) && "__proto__" != e3) return t3[e3];
          };
          var de = Object.prototype.hasOwnProperty;
          const he = function(t3, e3, n2) {
            var r2 = t3[e3];
            de.call(t3, e3) && o(r2, n2) && (void 0 !== n2 || e3 in t3) || vt(t3, e3, n2);
          };
          const me = function(t3, e3, n2, r2) {
            var o2 = !n2;
            n2 || (n2 = {});
            for (var i2 = -1, s2 = e3.length; ++i2 < s2; ) {
              var a2 = e3[i2], c2 = r2 ? r2(n2[a2], t3[a2], a2, n2, t3) : void 0;
              void 0 === c2 && (c2 = t3[a2]), o2 ? vt(n2, a2, c2) : he(n2, a2, c2);
            }
            return n2;
          };
          const ge = function(t3, e3) {
            for (var n2 = -1, r2 = Array(t3); ++n2 < t3; ) r2[n2] = e3(n2);
            return r2;
          };
          var ve = /^(?:0|[1-9]\d*)$/;
          const ye = function(t3, e3) {
            var n2 = typeof t3;
            return !!(e3 = null == e3 ? 9007199254740991 : e3) && ("number" == n2 || "symbol" != n2 && ve.test(t3)) && t3 > -1 && t3 % 1 == 0 && t3 < e3;
          };
          var be = Object.prototype.hasOwnProperty;
          const _e = function(t3, e3) {
            var n2 = Ht(t3), r2 = !n2 && zt(t3), o2 = !n2 && !r2 && Kt(t3), i2 = !n2 && !r2 && !o2 && fe(t3), s2 = n2 || r2 || o2 || i2, a2 = s2 ? ge(t3.length, String) : [], c2 = a2.length;
            for (var l2 in t3) !e3 && !be.call(t3, l2) || s2 && ("length" == l2 || o2 && ("offset" == l2 || "parent" == l2) || i2 && ("buffer" == l2 || "byteLength" == l2 || "byteOffset" == l2) || ye(l2, c2)) || a2.push(l2);
            return a2;
          };
          const we = function(t3) {
            var e3 = [];
            if (null != t3) for (var n2 in Object(t3)) e3.push(n2);
            return e3;
          };
          var xe = Object.prototype.hasOwnProperty;
          const Ce = function(t3) {
            if (!T(t3)) return we(t3);
            var e3 = Nt(t3), n2 = [];
            for (var r2 in t3) ("constructor" != r2 || !e3 && xe.call(t3, r2)) && n2.push(r2);
            return n2;
          };
          const Oe = function(t3) {
            return qt(t3) ? _e(t3, true) : Ce(t3);
          };
          const Se = function(t3) {
            return me(t3, Oe(t3));
          };
          const je = function(t3, e3, n2, r2, o2, i2, s2) {
            var a2 = pe(t3, n2), c2 = pe(e3, n2), l2 = s2.get(c2);
            if (l2) yt(t3, n2, l2);
            else {
              var u2 = i2 ? i2(a2, c2, n2 + "", t3, e3, s2) : void 0, f2 = void 0 === u2;
              if (f2) {
                var p2 = Ht(c2), d2 = !p2 && Kt(c2), h2 = !p2 && !d2 && fe(c2);
                u2 = c2, p2 || d2 || h2 ? Ht(a2) ? u2 = a2 : Wt(a2) ? u2 = kt(a2) : d2 ? (f2 = false, u2 = Ot(c2, true)) : h2 ? (f2 = false, u2 = At(c2, true)) : u2 = [] : ne(c2) || zt(c2) ? (u2 = a2, zt(a2) ? u2 = Se(a2) : T(a2) && !I(a2) || (u2 = Mt(c2))) : f2 = false;
              }
              f2 && (s2.set(c2, u2), o2(u2, c2, r2, i2, s2), s2.delete(c2)), yt(t3, n2, u2);
            }
          };
          const Ae = function t3(e3, n2, r2, o2, i2) {
            e3 !== n2 && bt(n2, (function(s2, a2) {
              if (i2 || (i2 = new mt()), T(s2)) je(e3, n2, a2, r2, t3, o2, i2);
              else {
                var c2 = o2 ? o2(pe(e3, a2), s2, a2 + "", e3, n2, i2) : void 0;
                void 0 === c2 && (c2 = s2), yt(e3, a2, c2);
              }
            }), Oe);
          };
          const ke = function(t3) {
            return t3;
          };
          const Ee = function(t3, e3, n2) {
            switch (n2.length) {
              case 0:
                return t3.call(e3);
              case 1:
                return t3.call(e3, n2[0]);
              case 2:
                return t3.call(e3, n2[0], n2[1]);
              case 3:
                return t3.call(e3, n2[0], n2[1], n2[2]);
            }
            return t3.apply(e3, n2);
          };
          var Te = Math.max;
          const Ie = function(t3, e3, n2) {
            return e3 = Te(void 0 === e3 ? t3.length - 1 : e3, 0), function() {
              for (var r2 = arguments, o2 = -1, i2 = Te(r2.length - e3, 0), s2 = Array(i2); ++o2 < i2; ) s2[o2] = r2[e3 + o2];
              o2 = -1;
              for (var a2 = Array(e3 + 1); ++o2 < e3; ) a2[o2] = r2[o2];
              return a2[e3] = n2(s2), Ee(t3, this, a2);
            };
          };
          const Fe = function(t3) {
            return function() {
              return t3;
            };
          };
          const Le = gt ? function(t3, e3) {
            return gt(t3, "toString", { configurable: true, enumerable: false, value: Fe(e3), writable: true });
          } : ke;
          var Ne = Date.now;
          const Me = /* @__PURE__ */ (function(t3) {
            var e3 = 0, n2 = 0;
            return function() {
              var r2 = Ne(), o2 = 16 - (r2 - n2);
              if (n2 = r2, o2 > 0) {
                if (++e3 >= 800) return arguments[0];
              } else e3 = 0;
              return t3.apply(void 0, arguments);
            };
          })(Le);
          const Pe = function(t3, e3) {
            return Me(Ie(t3, e3, ke), t3 + "");
          };
          const Re = function(t3, e3, n2) {
            if (!T(n2)) return false;
            var r2 = typeof e3;
            return !!("number" == r2 ? qt(n2) && ye(e3, n2.length) : "string" == r2 && e3 in n2) && o(n2[e3], t3);
          };
          const De = (function(t3) {
            return Pe((function(e3, n2) {
              var r2 = -1, o2 = n2.length, i2 = o2 > 1 ? n2[o2 - 1] : void 0, s2 = o2 > 2 ? n2[2] : void 0;
              for (i2 = t3.length > 3 && "function" == typeof i2 ? (o2--, i2) : void 0, s2 && Re(n2[0], n2[1], s2) && (i2 = o2 < 3 ? void 0 : i2, o2 = 1), e3 = Object(e3); ++r2 < o2; ) {
                var a2 = n2[r2];
                a2 && t3(e3, a2, r2, i2);
              }
              return e3;
            }));
          })((function(t3, e3, n2) {
            Ae(t3, e3, n2);
          }));
          var Ue = function() {
            return Ue = Object.assign || function(t3) {
              for (var e3, n2 = 1, r2 = arguments.length; n2 < r2; n2++) for (var o2 in e3 = arguments[n2]) Object.prototype.hasOwnProperty.call(e3, o2) && (t3[o2] = e3[o2]);
              return t3;
            }, Ue.apply(this, arguments);
          };
          Object.create;
          Object.create;
          function $e(t3) {
            return t3.toLowerCase();
          }
          var ze = [/([a-z0-9])([A-Z])/g, /([A-Z])([A-Z][a-z])/g], He = /[^A-Z0-9]+/gi;
          function Be(t3, e3, n2) {
            return e3 instanceof RegExp ? t3.replace(e3, n2) : e3.reduce((function(t4, e4) {
              return t4.replace(e4, n2);
            }), t3);
          }
          function qe(t3, e3) {
            return void 0 === e3 && (e3 = {}), (function(t4, e4) {
              void 0 === e4 && (e4 = {});
              for (var n2 = e4.splitRegexp, r2 = void 0 === n2 ? ze : n2, o2 = e4.stripRegexp, i2 = void 0 === o2 ? He : o2, s2 = e4.transform, a2 = void 0 === s2 ? $e : s2, c2 = e4.delimiter, l2 = void 0 === c2 ? " " : c2, u2 = Be(Be(t4, r2, "$1\0$2"), i2, "\0"), f2 = 0, p2 = u2.length; "\0" === u2.charAt(f2); ) f2++;
              for (; "\0" === u2.charAt(p2 - 1); ) p2--;
              return u2.slice(f2, p2).split("\0").map(a2).join(l2);
            })(t3, Ue({ delimiter: "." }, e3));
          }
          var We = n(729), Ge = n.n(We);
          function Je(t3, e3, n2) {
            return e3 in t3 ? Object.defineProperty(t3, e3, { value: n2, enumerable: true, configurable: true, writable: true }) : t3[e3] = n2, t3;
          }
          const Ze = "win32" === navigator.platform.toLowerCase() ? t2.win32 : t2.posix;
          const Ve = function(t3, e3) {
            return void 0 === e3 && (e3 = {}), qe(t3, Ue({ delimiter: "_" }, e3));
          };
          const Ke = De;
          class Ye extends Ge() {
            constructor(t3, e3) {
              super(), Je(this, "_tag", void 0), Je(this, "_opts", void 0), Je(this, "_logs", []), this._tag = t3, this._opts = e3;
            }
            write(t3, e3, n2) {
              var r2;
              null != e3 && e3.length && true === e3[e3.length - 1] && (n2 = true, e3.pop());
              const o2 = e3.reduce(((t4, e4) => (e4 && e4 instanceof Error ? t4 += `${e4.message} ${e4.stack}` : t4 += e4.toString(), t4)), `[${this._tag}][${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] `);
              var i2;
              (this._logs.push([t3, o2]), n2 || null !== (r2 = this._opts) && void 0 !== r2 && r2.console) && (null === (i2 = console) || void 0 === i2 || i2["ERROR" === t3 ? "error" : "debug"](`${t3}: ${o2}`));
              this.emit("change");
            }
            clear() {
              this._logs = [], this.emit("change");
            }
            info(...t3) {
              this.write("INFO", t3);
            }
            error(...t3) {
              this.write("ERROR", t3);
            }
            warn(...t3) {
              this.write("WARN", t3);
            }
            setTag(t3) {
              this._tag = t3;
            }
            toJSON() {
              return this._logs;
            }
          }
          function Qe(t3, ...e3) {
            try {
              const n2 = new URL(t3);
              if (!n2.origin) throw new Error(null);
              const r2 = Ze.join(t3.substr(n2.origin.length), ...e3);
              return n2.origin + r2;
            } catch (n2) {
              return Ze.join(t3, ...e3);
            }
          }
          function Xe(t3, e3) {
            let n2, r2, o2 = false;
            const i2 = (e4) => (n3) => {
              t3 && clearTimeout(t3), e4(n3), o2 = true;
            }, s2 = new Promise(((o3, s3) => {
              n2 = i2(o3), r2 = i2(s3), t3 && (t3 = setTimeout((() => r2(new Error(`[deferred timeout] ${e3}`))), t3));
            }));
            return { created: Date.now(), setTag: (t4) => e3 = t4, resolve: n2, reject: r2, promise: s2, get settled() {
              return o2;
            } };
          }
          const tn = /* @__PURE__ */ new Map();
          window.__injectedUIEffects = tn;
          var en = n(227), nn = n.n(en);
          function rn(t3, e3, n2) {
            return e3 in t3 ? Object.defineProperty(t3, e3, { value: n2, enumerable: true, configurable: true, writable: true }) : t3[e3] = n2, t3;
          }
          const on = "application/x-postmate-v1+json";
          let sn = 0;
          const an = { handshake: 1, "handshake-reply": 1, call: 1, emit: 1, reply: 1, request: 1 }, cn = (t3, e3) => ("string" != typeof e3 || t3.origin === e3) && (!!t3.data && (("object" != typeof t3.data || "postmate" in t3.data) && (t3.data.type === on && !!an[t3.data.postmate])));
          class ln {
            constructor(t3) {
              rn(this, "parent", void 0), rn(this, "frame", void 0), rn(this, "child", void 0), rn(this, "events", {}), rn(this, "childOrigin", void 0), rn(this, "listener", void 0), this.parent = t3.parent, this.frame = t3.frame, this.child = t3.child, this.childOrigin = t3.childOrigin, this.listener = (t4) => {
                if (!cn(t4, this.childOrigin)) return false;
                const { data: e3, name: n2 } = ((t4 || {}).data || {}).value || {};
                "emit" === t4.data.postmate && n2 in this.events && this.events[n2].forEach(((t5) => {
                  t5.call(this, e3);
                }));
              }, this.parent.addEventListener("message", this.listener, false);
            }
            get(t3, ...e3) {
              return new Promise(((n2) => {
                const r2 = ++sn, o2 = (t4) => {
                  t4.data.uid === r2 && "reply" === t4.data.postmate && (this.parent.removeEventListener("message", o2, false), n2(t4.data.value));
                };
                this.parent.addEventListener("message", o2, false), this.child.postMessage({ postmate: "request", type: on, property: t3, args: e3, uid: r2 }, this.childOrigin);
              }));
            }
            call(t3, e3) {
              this.child.postMessage({ postmate: "call", type: on, property: t3, data: e3 }, this.childOrigin);
            }
            on(t3, e3) {
              this.events[t3] || (this.events[t3] = []), this.events[t3].push(e3);
            }
            destroy() {
              window.removeEventListener("message", this.listener, false), this.frame.parentNode.removeChild(this.frame);
            }
          }
          class un {
            constructor(t3) {
              rn(this, "model", void 0), rn(this, "parent", void 0), rn(this, "parentOrigin", void 0), rn(this, "child", void 0), this.model = t3.model, this.parent = t3.parent, this.parentOrigin = t3.parentOrigin, this.child = t3.child, this.child.addEventListener("message", ((t4) => {
                if (!cn(t4, this.parentOrigin)) return;
                const { property: e3, uid: n2, data: r2, args: o2 } = t4.data;
                "call" !== t4.data.postmate ? ((t5, e4, n3) => {
                  const r3 = "function" == typeof t5[e4] ? t5[e4].apply(null, n3) : t5[e4];
                  return Promise.resolve(r3);
                })(this.model, e3, o2).then(((r3) => {
                  t4.source.postMessage({ property: e3, postmate: "reply", type: on, uid: n2, value: r3 }, t4.origin);
                })) : e3 in this.model && "function" == typeof this.model[e3] && this.model[e3](r2);
              }));
            }
            emit(t3, e3) {
              this.parent.postMessage({ postmate: "emit", type: on, value: { name: t3, data: e3 } }, this.parentOrigin);
            }
          }
          class fn {
            constructor(t3) {
              rn(this, "container", void 0), rn(this, "parent", void 0), rn(this, "frame", void 0), rn(this, "child", void 0), rn(this, "childOrigin", void 0), rn(this, "url", void 0), rn(this, "model", void 0), this.container = t3.container, this.url = t3.url, this.parent = window, this.frame = document.createElement("iframe"), t3.id && (this.frame.id = t3.id), t3.name && (this.frame.name = t3.name), this.frame.classList.add.apply(this.frame.classList, t3.classListArray || []), this.container.appendChild(this.frame), this.child = this.frame.contentWindow, this.model = t3.model || {};
            }
            sendHandshake(t3) {
              const e3 = ((t4) => {
                const e4 = document.createElement("a");
                e4.href = t4;
                const n3 = e4.protocol.length > 4 ? e4.protocol : window.location.protocol, r3 = e4.host.length ? "80" === e4.port || "443" === e4.port ? e4.hostname : e4.host : window.location.host;
                return e4.origin || `${n3}//${r3}`;
              })(t3 = t3 || this.url);
              let n2, r2 = 0;
              return new Promise(((o2, i2) => {
                const s2 = (t4) => !!cn(t4, e3) && ("handshake-reply" === t4.data.postmate ? (clearInterval(n2), this.parent.removeEventListener("message", s2, false), this.childOrigin = t4.origin, o2(new ln(this))) : i2("Failed handshake"));
                this.parent.addEventListener("message", s2, false);
                const a2 = () => {
                  r2++, this.child.postMessage({ postmate: "handshake", type: on, model: this.model }, e3), 5 === r2 && clearInterval(n2);
                };
                this.frame.addEventListener("load", (() => {
                  a2(), n2 = setInterval(a2, 500);
                })), this.frame.src = t3;
              }));
            }
            destroy() {
              this.frame.parentNode.removeChild(this.frame);
            }
          }
          rn(fn, "debug", false), rn(fn, "Model", void 0);
          class pn {
            constructor(t3) {
              rn(this, "child", void 0), rn(this, "model", void 0), rn(this, "parent", void 0), rn(this, "parentOrigin", void 0), this.child = window, this.model = t3, this.parent = this.child.parent;
            }
            sendHandshakeReply() {
              return new Promise(((t3, e3) => {
                const n2 = (r2) => {
                  if (r2.data.postmate) {
                    if ("handshake" === r2.data.postmate) {
                      0, this.child.removeEventListener("message", n2, false), r2.source.postMessage({ postmate: "handshake-reply", type: on }, r2.origin), this.parentOrigin = r2.origin;
                      const e4 = r2.data.model;
                      return e4 && Object.keys(e4).forEach(((t4) => {
                        this.model[t4] = e4[t4];
                      })), t3(new un(this));
                    }
                    return e3("Handshake Reply Failed");
                  }
                };
                this.child.addEventListener("message", n2, false);
              }));
            }
          }
          function dn(t3, e3, n2) {
            return e3 in t3 ? Object.defineProperty(t3, e3, { value: n2, enumerable: true, configurable: true, writable: true }) : t3[e3] = n2, t3;
          }
          const { importHTML: hn, createSandboxContainer: mn } = window.QSandbox || {};
          function gn(t3, e3) {
            return t3.startsWith("http") ? fetch(t3, e3) : (t3 = t3.replace("file://", ""), new Promise((async (e4, n2) => {
              try {
                const n3 = await window.apis.doAction(["readFile", t3]);
                e4({ text: () => n3 });
              } catch (t4) {
                console.error(t4), n2(t4);
              }
            })));
          }
          class vn extends Ge() {
            constructor(t3) {
              super(), dn(this, "_pluginLocal", void 0), dn(this, "_frame", void 0), dn(this, "_root", void 0), dn(this, "_loaded", false), dn(this, "_unmountFns", []), this._pluginLocal = t3, t3._dispose((() => {
                this._unmount();
              }));
            }
            async load() {
              const { name: t3, entry: e3 } = this._pluginLocal.options;
              if (this.loaded || !e3) return;
              const { template: n2, execScripts: r2 } = await hn(e3, { fetch: gn });
              this._mount(n2, document.body);
              const o2 = mn(t3, { elementGetter: () => {
                var t4;
                return null === (t4 = this._root) || void 0 === t4 ? void 0 : t4.firstChild;
              } }).instance.proxy;
              o2.__shadow_mode__ = true, o2.LSPluginLocal = this._pluginLocal, o2.LSPluginShadow = this, o2.LSPluginUser = o2.logseq = new Co(this._pluginLocal.toJSON(), this._pluginLocal.caller);
              const i2 = await r2(o2, true);
              this._unmountFns.push(i2.unmount), this._loaded = true;
            }
            _mount(t3, e3) {
              const n2 = this._frame = document.createElement("div");
              n2.classList.add("lsp-shadow-sandbox"), n2.id = this._pluginLocal.id, this._root = n2.attachShadow({ mode: "open" }), this._root.innerHTML = `<div>${t3}</div>`, e3.appendChild(n2), this.emit("mounted");
            }
            _unmount() {
              for (const t3 of this._unmountFns) t3 && t3.call(null);
            }
            destroy() {
              var t3, e3;
              null === (t3 = this.frame) || void 0 === t3 || null === (e3 = t3.parentNode) || void 0 === e3 || e3.removeChild(this.frame);
            }
            get loaded() {
              return this._loaded;
            }
            get document() {
              var t3;
              return null === (t3 = this._root) || void 0 === t3 ? void 0 : t3.firstChild;
            }
            get frame() {
              return this._frame;
            }
          }
          function yn(t3, e3, n2) {
            return e3 in t3 ? Object.defineProperty(t3, e3, { value: n2, enumerable: true, configurable: true, writable: true }) : t3[e3] = n2, t3;
          }
          const bn = nn()("LSPlugin:caller"), _n = "#await#response#", wn = "#lspmsg#", xn = "#lspmsg#error#", Cn = (t3) => `#lspmsg#${t3}`;
          class On extends Ge() {
            constructor(t3) {
              super(), yn(this, "_pluginLocal", void 0), yn(this, "_connected", false), yn(this, "_parent", void 0), yn(this, "_child", void 0), yn(this, "_shadow", void 0), yn(this, "_status", void 0), yn(this, "_userModel", {}), yn(this, "_call", void 0), yn(this, "_callUserModel", void 0), yn(this, "_debugTag", ""), this._pluginLocal = t3, t3 && (this._debugTag = t3.debugTag);
            }
            async connectToChild() {
              if (this._connected) return;
              const { shadow: t3 } = this._pluginLocal;
              t3 ? await this._setupShadowSandbox() : await this._setupIframeSandbox();
            }
            async connectToParent(t3 = {}) {
              if (this._connected) return;
              const e3 = this, n2 = null != this._pluginLocal;
              let r2 = 0, o2 = 0;
              const i2 = /* @__PURE__ */ new Map(), s2 = Xe(6e4), a2 = this._extendUserModel(__spreadValues({ "#lspmsg#ready#": async (t4) => {
                a2[Cn(null == t4 ? void 0 : t4.pid)] = ({ type: t5, payload: n3 }) => {
                  bn(`[host (_call) -> *user] ${this._debugTag}`, t5, n3), e3.emit(t5, n3);
                }, await s2.resolve();
              }, "#lspmsg#beforeunload#": async (t4) => {
                const n3 = Xe(1e4);
                e3.emit("beforeunload", Object.assign({ actor: n3 }, t4)), await n3.promise;
              }, "#lspmsg#settings#": async ({ type: t4, payload: n3 }) => {
                e3.emit("settings:changed", n3);
              }, [wn]: async ({ ns: t4, type: n3, payload: r3 }) => {
                bn(`[host (async) -> *user] ${this._debugTag} ns=${t4} type=${n3}`, r3), t4 && t4.startsWith("hook") ? e3.emit(`${t4}:${n3}`, r3) : e3.emit(n3, r3);
              }, "#lspmsg#reply#": ({ _sync: t4, result: e4 }) => {
                if (bn(`[sync host -> *user] #${t4}`, e4), i2.has(t4)) {
                  const n3 = i2.get(t4);
                  n3 && (null != e4 && e4.hasOwnProperty(xn) ? n3.reject(e4[xn]) : n3.resolve(e4), i2.delete(t4));
                }
              } }, t3));
              var c2;
              if (n2) return await s2.promise, JSON.parse(JSON.stringify(null === (c2 = this._pluginLocal) || void 0 === c2 ? void 0 : c2.toJSON()));
              const l2 = new pn(a2).sendHandshakeReply();
              return this._status = "pending", await l2.then(((t4) => {
                this._child = t4, this._connected = true, this._call = async (e4, n3 = {}, r3) => {
                  if (r3) {
                    const t5 = ++o2;
                    i2.set(t5, r3), n3._sync = t5, r3.setTag(`async call #${t5}`), bn(`async call #${t5}`);
                  }
                  return t4.emit(Cn(a2.baseInfo.id), { type: e4, payload: n3 }), null == r3 ? void 0 : r3.promise;
                }, this._callUserModel = async (t5, e4) => {
                  try {
                    a2[t5](e4);
                  } catch (e5) {
                    bn(`[model method] #${t5} not existed`);
                  }
                }, r2 = setInterval((() => {
                  if (i2.size > 100) for (const [t5, e4] of i2) e4.settled && i2.delete(t5);
                }), 18e5);
              })).finally((() => {
                this._status = void 0;
              })), await s2.promise, a2.baseInfo;
            }
            async call(t3, e3 = {}) {
              var n2;
              return null === (n2 = this._call) || void 0 === n2 ? void 0 : n2.call(this, t3, e3);
            }
            async callAsync(t3, e3 = {}) {
              var n2;
              const r2 = Xe(1e4);
              return null === (n2 = this._call) || void 0 === n2 ? void 0 : n2.call(this, t3, e3, r2);
            }
            async callUserModel(t3, ...e3) {
              var n2;
              return null === (n2 = this._callUserModel) || void 0 === n2 ? void 0 : n2.apply(this, [t3, ...e3]);
            }
            async callUserModelAsync(t3, ...e3) {
              var n2;
              return t3 = `${_n}${t3}`, null === (n2 = this._callUserModel) || void 0 === n2 ? void 0 : n2.apply(this, [t3, ...e3]);
            }
            async _setupIframeSandbox() {
              const t3 = this._pluginLocal, e3 = t3.id, n2 = `${e3}_lsp_main`, r2 = new URL(t3.options.entry);
              r2.searchParams.set("__v__", t3.options.version);
              const o2 = document.querySelector(`#${n2}`);
              o2 && o2.parentElement.removeChild(o2);
              const i2 = document.createElement("div");
              i2.classList.add("lsp-iframe-sandbox-container"), i2.id = n2, i2.dataset.pid = e3;
              try {
                var s2;
                const t4 = null === (s2 = await this._pluginLocal._loadLayoutsData()) || void 0 === s2 ? void 0 : s2.$$0;
                if (t4) {
                  i2.dataset.inited_layout = "true";
                  let { width: e4, height: n3, left: r3, top: o3, vw: s3, vh: a3 } = t4;
                  r3 = Math.max(r3, 0), r3 = "number" == typeof s3 ? `${Math.min(100 * r3 / s3, 99)}%` : `${r3}px`, o3 = Math.max(o3, 45), o3 = "number" == typeof a3 ? `${Math.min(100 * o3 / a3, 99)}%` : `${o3}px`, Object.assign(i2.style, { width: e4 + "px", height: n3 + "px", left: r3, top: o3 });
                }
              } catch (t4) {
                console.error("[Restore Layout Error]", t4);
              }
              document.body.appendChild(i2);
              const a2 = new fn({ id: e3 + "_iframe", container: i2, url: r2.href, classListArray: ["lsp-iframe-sandbox"], model: { baseInfo: JSON.parse(JSON.stringify(t3.toJSON())) } });
              let c2, l2 = a2.sendHandshake();
              return this._status = "pending", new Promise(((e4, n3) => {
                c2 = setTimeout((() => {
                  n3(new Error("handshake Timeout")), a2.destroy();
                }), 4e3), l2.then(((n4) => {
                  this._parent = n4, this._connected = true, this.emit("connected"), n4.on(Cn(t3.id), (({ type: t4, payload: e5 }) => {
                    var n5, r3;
                    bn("[user -> *host] ", t4, e5), null === (n5 = this._pluginLocal) || void 0 === n5 || n5.emit(t4, e5 || {}), null === (r3 = this._pluginLocal) || void 0 === r3 || r3.caller.emit(t4, e5 || {});
                  })), this._call = async (...e5) => {
                    await n4.call(Cn(t3.id), { type: e5[0], payload: Object.assign(e5[1] || {}, { $$pid: t3.id }) });
                  }, this._callUserModel = async (t4, ...e5) => {
                    if (t4.startsWith(_n)) return await n4.get(t4.replace(_n, ""), ...e5);
                    n4.call(t4, null == e5 ? void 0 : e5[0]);
                  }, e4(null);
                })).catch(((t4) => {
                  n3(t4);
                })).finally((() => {
                  clearTimeout(c2);
                }));
              })).catch(((t4) => {
                throw bn("[iframe sandbox] error", t4), t4;
              })).finally((() => {
                this._status = void 0;
              }));
            }
            async _setupShadowSandbox() {
              const t3 = this._pluginLocal, e3 = this._shadow = new vn(t3);
              try {
                this._status = "pending", await e3.load(), this._connected = true, this.emit("connected"), this._call = async (e4, n2 = {}, r2) => {
                  var o2;
                  return r2 && (n2.actor = r2), null === (o2 = this._pluginLocal) || void 0 === o2 || o2.emit(e4, Object.assign(n2, { $$pid: t3.id })), null == r2 ? void 0 : r2.promise;
                }, this._callUserModel = async (...t4) => {
                  var e4;
                  let n2 = t4[0];
                  null !== (e4 = n2) && void 0 !== e4 && e4.startsWith(_n) && (n2 = n2.replace(_n, ""));
                  const r2 = t4[1] || {}, o2 = this._userModel[n2];
                  "function" == typeof o2 && await o2.call(null, r2);
                };
              } catch (t4) {
                throw bn("[shadow sandbox] error", t4), t4;
              } finally {
                this._status = void 0;
              }
            }
            _extendUserModel(t3) {
              return Object.assign(this._userModel, t3);
            }
            _getSandboxIframeContainer() {
              var t3;
              return null === (t3 = this._parent) || void 0 === t3 ? void 0 : t3.frame.parentNode;
            }
            _getSandboxShadowContainer() {
              var t3;
              return null === (t3 = this._shadow) || void 0 === t3 ? void 0 : t3.frame.parentNode;
            }
            _getSandboxIframeRoot() {
              var t3;
              return null === (t3 = this._parent) || void 0 === t3 ? void 0 : t3.frame;
            }
            _getSandboxShadowRoot() {
              var t3;
              return null === (t3 = this._shadow) || void 0 === t3 ? void 0 : t3.frame;
            }
            set debugTag(t3) {
              this._debugTag = t3;
            }
            async destroy() {
              var t3;
              let e3 = null;
              this._parent && (e3 = this._getSandboxIframeContainer(), await this._parent.destroy()), this._shadow && (e3 = this._getSandboxShadowContainer(), this._shadow.destroy()), null === (t3 = e3) || void 0 === t3 || t3.parentNode.removeChild(e3);
            }
          }
          function Sn(t3, e3, n2) {
            return e3 in t3 ? Object.defineProperty(t3, e3, { value: n2, enumerable: true, configurable: true, writable: true }) : t3[e3] = n2, t3;
          }
          class jn {
            constructor(t3, e3) {
              Sn(this, "ctx", void 0), Sn(this, "opts", void 0), this.ctx = t3, this.opts = e3;
            }
            get ctxId() {
              return this.ctx.baseInfo.id;
            }
            setItem(t3, e3) {
              var n2;
              return this.ctx.caller.callAsync("api:call", { method: "write-plugin-storage-file", args: [this.ctxId, t3, e3, null === (n2 = this.opts) || void 0 === n2 ? void 0 : n2.assets] });
            }
            getItem(t3) {
              var e3;
              return this.ctx.caller.callAsync("api:call", { method: "read-plugin-storage-file", args: [this.ctxId, t3, null === (e3 = this.opts) || void 0 === e3 ? void 0 : e3.assets] });
            }
            removeItem(t3) {
              var e3;
              return this.ctx.caller.call("api:call", { method: "unlink-plugin-storage-file", args: [this.ctxId, t3, null === (e3 = this.opts) || void 0 === e3 ? void 0 : e3.assets] });
            }
            allKeys() {
              var t3;
              return this.ctx.caller.callAsync("api:call", { method: "list-plugin-storage-files", args: [this.ctxId, null === (t3 = this.opts) || void 0 === t3 ? void 0 : t3.assets] });
            }
            clear() {
              var t3;
              return this.ctx.caller.call("api:call", { method: "clear-plugin-storage-files", args: [this.ctxId, null === (t3 = this.opts) || void 0 === t3 ? void 0 : t3.assets] });
            }
            hasItem(t3) {
              var e3;
              return this.ctx.caller.callAsync("api:call", { method: "exist-plugin-storage-file", args: [this.ctxId, t3, null === (e3 = this.opts) || void 0 === e3 ? void 0 : e3.assets] });
            }
          }
          class An {
            constructor(t3) {
              var e3, n2, r2;
              r2 = void 0, (n2 = "ctx") in (e3 = this) ? Object.defineProperty(e3, n2, { value: r2, enumerable: true, configurable: true, writable: true }) : e3[n2] = r2, this.ctx = t3;
            }
            get React() {
              return this.ensureHostScope().React;
            }
            get ReactDOM() {
              return this.ensureHostScope().ReactDOM;
            }
            get pluginLocal() {
              return this.ensureHostScope().LSPluginCore.ensurePlugin(this.ctx.baseInfo.id);
            }
            invokeExperMethod(t3, ...e3) {
              var n2, r2;
              const o2 = this.ensureHostScope();
              return t3 = null === (n2 = Ve(t3)) || void 0 === n2 ? void 0 : n2.toLowerCase(), null === (r2 = o2.logseq.api["exper_" + t3]) || void 0 === r2 ? void 0 : r2.apply(o2, e3);
            }
            async loadScripts(...t3) {
              (t3 = t3.map(((t4) => null != t4 && t4.startsWith("http") ? t4 : this.ctx.resolveResourceFullUrl(t4)))).unshift(this.ctx.baseInfo.id), await this.invokeExperMethod("loadScripts", ...t3);
            }
            registerFencedCodeRenderer(t3, e3) {
              return this.ensureHostScope().logseq.api.exper_register_fenced_code_renderer(this.ctx.baseInfo.id, t3, e3);
            }
            registerExtensionsEnhancer(t3, e3) {
              const n2 = this.ensureHostScope();
              if ("katex" === t3) n2.katex && e3(n2.katex).catch(console.error);
              return n2.logseq.api.exper_register_extensions_enhancer(this.ctx.baseInfo.id, t3, e3);
            }
            ensureHostScope() {
              if (window === top) throw new Error("Can not access host scope!");
              return top;
            }
          }
          function kn(t3, e3, n2) {
            return e3 in t3 ? Object.defineProperty(t3, e3, { value: n2, enumerable: true, configurable: true, writable: true }) : t3[e3] = n2, t3;
          }
          const En = (t3) => `task_callback_${t3}`;
          class Tn {
            constructor(t3, e3, n2 = {}) {
              kn(this, "_client", void 0), kn(this, "_requestId", void 0), kn(this, "_requestOptions", void 0), kn(this, "_promise", void 0), kn(this, "_aborted", false), this._client = t3, this._requestId = e3, this._requestOptions = n2, this._promise = new Promise(((t4, e4) => {
                if (!this._requestId) return e4(null);
                this._client.once(En(this._requestId), ((n3) => {
                  n3 && n3 instanceof Error ? e4(n3) : t4(n3);
                }));
              }));
              const { success: r2, fail: o2, final: i2 } = this._requestOptions;
              this._promise.then(((t4) => {
                null == r2 || r2(t4);
              })).catch(((t4) => {
                null == o2 || o2(t4);
              })).finally((() => {
                null == i2 || i2();
              }));
            }
            abort() {
              this._requestOptions.abortable && !this._aborted && (this._client.ctx._execCallableAPI("http_request_abort", this._requestId), this._aborted = true);
            }
            get promise() {
              return this._promise;
            }
            get client() {
              return this._client;
            }
            get requestId() {
              return this._requestId;
            }
          }
          class In extends We.EventEmitter {
            constructor(t3) {
              super(), kn(this, "_ctx", void 0), this._ctx = t3, this.ctx.caller.on("#lsp#request#callback", ((t4) => {
                const e3 = null == t4 ? void 0 : t4.requestId;
                e3 && this.emit(En(e3), null == t4 ? void 0 : t4.payload);
              }));
            }
            static createRequestTask(t3, e3, n2) {
              return new Tn(t3, e3, n2);
            }
            async _request(t3) {
              const e3 = this.ctx.baseInfo.id, _a = t3, { success: n2, fail: r2, final: o2 } = _a, i2 = __objRest(_a, ["success", "fail", "final"]), s2 = this.ctx.Experiments.invokeExperMethod("request", e3, i2), a2 = In.createRequestTask(this.ctx.Request, s2, t3);
              return i2.abortable ? a2 : a2.promise;
            }
            get ctx() {
              return this._ctx;
            }
          }
          const Fn = It(Object.keys, Object);
          var Ln = Object.prototype.hasOwnProperty;
          const Nn = function(t3) {
            if (!Nt(t3)) return Fn(t3);
            var e3 = [];
            for (var n2 in Object(t3)) Ln.call(t3, n2) && "constructor" != n2 && e3.push(n2);
            return e3;
          };
          const Mn = function(t3) {
            return qt(t3) ? _e(t3) : Nn(t3);
          };
          const Pn = function(t3, e3) {
            return t3 && bt(t3, e3, Mn);
          };
          const Rn = function(t3) {
            return this.__data__.set(t3, "__lodash_hash_undefined__"), this;
          };
          const Dn = function(t3) {
            return this.__data__.has(t3);
          };
          function Un(t3) {
            var e3 = -1, n2 = null == t3 ? 0 : t3.length;
            for (this.__data__ = new pt(); ++e3 < n2; ) this.add(t3[e3]);
          }
          Un.prototype.add = Un.prototype.push = Rn, Un.prototype.has = Dn;
          const $n = Un;
          const zn = function(t3, e3) {
            for (var n2 = -1, r2 = null == t3 ? 0 : t3.length; ++n2 < r2; ) if (e3(t3[n2], n2, t3)) return true;
            return false;
          };
          const Hn = function(t3, e3) {
            return t3.has(e3);
          };
          const Bn = function(t3, e3, n2, r2, o2, i2) {
            var s2 = 1 & n2, a2 = t3.length, c2 = e3.length;
            if (a2 != c2 && !(s2 && c2 > a2)) return false;
            var l2 = i2.get(t3), u2 = i2.get(e3);
            if (l2 && u2) return l2 == e3 && u2 == t3;
            var f2 = -1, p2 = true, d2 = 2 & n2 ? new $n() : void 0;
            for (i2.set(t3, e3), i2.set(e3, t3); ++f2 < a2; ) {
              var h2 = t3[f2], m2 = e3[f2];
              if (r2) var g2 = s2 ? r2(m2, h2, f2, e3, t3, i2) : r2(h2, m2, f2, t3, e3, i2);
              if (void 0 !== g2) {
                if (g2) continue;
                p2 = false;
                break;
              }
              if (d2) {
                if (!zn(e3, (function(t4, e4) {
                  if (!Hn(d2, e4) && (h2 === t4 || o2(h2, t4, n2, r2, i2))) return d2.push(e4);
                }))) {
                  p2 = false;
                  break;
                }
              } else if (h2 !== m2 && !o2(h2, m2, n2, r2, i2)) {
                p2 = false;
                break;
              }
            }
            return i2.delete(t3), i2.delete(e3), p2;
          };
          const qn = function(t3) {
            var e3 = -1, n2 = Array(t3.size);
            return t3.forEach((function(t4, r2) {
              n2[++e3] = [r2, t4];
            })), n2;
          };
          const Wn = function(t3) {
            var e3 = -1, n2 = Array(t3.size);
            return t3.forEach((function(t4) {
              n2[++e3] = t4;
            })), n2;
          };
          var Gn = _ ? _.prototype : void 0, Jn = Gn ? Gn.valueOf : void 0;
          const Zn = function(t3, e3, n2, r2, i2, s2, a2) {
            switch (n2) {
              case "[object DataView]":
                if (t3.byteLength != e3.byteLength || t3.byteOffset != e3.byteOffset) return false;
                t3 = t3.buffer, e3 = e3.buffer;
              case "[object ArrayBuffer]":
                return !(t3.byteLength != e3.byteLength || !s2(new St(t3), new St(e3)));
              case "[object Boolean]":
              case "[object Date]":
              case "[object Number]":
                return o(+t3, +e3);
              case "[object Error]":
                return t3.name == e3.name && t3.message == e3.message;
              case "[object RegExp]":
              case "[object String]":
                return t3 == e3 + "";
              case "[object Map]":
                var c2 = qn;
              case "[object Set]":
                var l2 = 1 & r2;
                if (c2 || (c2 = Wn), t3.size != e3.size && !l2) return false;
                var u2 = a2.get(t3);
                if (u2) return u2 == e3;
                r2 |= 2, a2.set(t3, e3);
                var f2 = Bn(c2(t3), c2(e3), r2, i2, s2, a2);
                return a2.delete(t3), f2;
              case "[object Symbol]":
                if (Jn) return Jn.call(t3) == Jn.call(e3);
            }
            return false;
          };
          const Vn = function(t3, e3) {
            for (var n2 = -1, r2 = e3.length, o2 = t3.length; ++n2 < r2; ) t3[o2 + n2] = e3[n2];
            return t3;
          };
          const Kn = function(t3, e3, n2) {
            var r2 = e3(t3);
            return Ht(t3) ? r2 : Vn(r2, n2(t3));
          };
          const Yn = function(t3, e3) {
            for (var n2 = -1, r2 = null == t3 ? 0 : t3.length, o2 = 0, i2 = []; ++n2 < r2; ) {
              var s2 = t3[n2];
              e3(s2, n2, t3) && (i2[o2++] = s2);
            }
            return i2;
          };
          const Qn = function() {
            return [];
          };
          var Xn = Object.prototype.propertyIsEnumerable, tr = Object.getOwnPropertySymbols;
          const er = tr ? function(t3) {
            return null == t3 ? [] : (t3 = Object(t3), Yn(tr(t3), (function(e3) {
              return Xn.call(t3, e3);
            })));
          } : Qn;
          const nr = function(t3) {
            return Kn(t3, Mn, er);
          };
          var rr = Object.prototype.hasOwnProperty;
          const or = function(t3, e3, n2, r2, o2, i2) {
            var s2 = 1 & n2, a2 = nr(t3), c2 = a2.length;
            if (c2 != nr(e3).length && !s2) return false;
            for (var l2 = c2; l2--; ) {
              var u2 = a2[l2];
              if (!(s2 ? u2 in e3 : rr.call(e3, u2))) return false;
            }
            var f2 = i2.get(t3), p2 = i2.get(e3);
            if (f2 && p2) return f2 == e3 && p2 == t3;
            var d2 = true;
            i2.set(t3, e3), i2.set(e3, t3);
            for (var h2 = s2; ++l2 < c2; ) {
              var m2 = t3[u2 = a2[l2]], g2 = e3[u2];
              if (r2) var v2 = s2 ? r2(g2, m2, u2, e3, t3, i2) : r2(m2, g2, u2, t3, e3, i2);
              if (!(void 0 === v2 ? m2 === g2 || o2(m2, g2, n2, r2, i2) : v2)) {
                d2 = false;
                break;
              }
              h2 || (h2 = "constructor" == u2);
            }
            if (d2 && !h2) {
              var y2 = t3.constructor, b2 = e3.constructor;
              y2 == b2 || !("constructor" in t3) || !("constructor" in e3) || "function" == typeof y2 && y2 instanceof y2 && "function" == typeof b2 && b2 instanceof b2 || (d2 = false);
            }
            return i2.delete(t3), i2.delete(e3), d2;
          };
          const ir = G(b, "DataView");
          const sr = G(b, "Promise");
          const ar = G(b, "Set");
          const cr = G(b, "WeakMap");
          var lr = "[object Map]", ur = "[object Promise]", fr = "[object Set]", pr = "[object WeakMap]", dr = "[object DataView]", hr = R(ir), mr = R(J), gr = R(sr), vr = R(ar), yr = R(cr), br = E;
          (ir && br(new ir(new ArrayBuffer(1))) != dr || J && br(new J()) != lr || sr && br(sr.resolve()) != ur || ar && br(new ar()) != fr || cr && br(new cr()) != pr) && (br = function(t3) {
            var e3 = E(t3), n2 = "[object Object]" == e3 ? t3.constructor : void 0, r2 = n2 ? R(n2) : "";
            if (r2) switch (r2) {
              case hr:
                return dr;
              case mr:
                return lr;
              case gr:
                return ur;
              case vr:
                return fr;
              case yr:
                return pr;
            }
            return e3;
          });
          const _r = br;
          var wr = "[object Arguments]", xr = "[object Array]", Cr = "[object Object]", Or = Object.prototype.hasOwnProperty;
          const Sr = function(t3, e3, n2, r2, o2, i2) {
            var s2 = Ht(t3), a2 = Ht(e3), c2 = s2 ? xr : _r(t3), l2 = a2 ? xr : _r(e3), u2 = (c2 = c2 == wr ? Cr : c2) == Cr, f2 = (l2 = l2 == wr ? Cr : l2) == Cr, p2 = c2 == l2;
            if (p2 && Kt(t3)) {
              if (!Kt(e3)) return false;
              s2 = true, u2 = false;
            }
            if (p2 && !u2) return i2 || (i2 = new mt()), s2 || fe(t3) ? Bn(t3, e3, n2, r2, o2, i2) : Zn(t3, e3, c2, n2, r2, o2, i2);
            if (!(1 & n2)) {
              var d2 = u2 && Or.call(t3, "__wrapped__"), h2 = f2 && Or.call(e3, "__wrapped__");
              if (d2 || h2) {
                var m2 = d2 ? t3.value() : t3, g2 = h2 ? e3.value() : e3;
                return i2 || (i2 = new mt()), o2(m2, g2, n2, r2, i2);
              }
            }
            return !!p2 && (i2 || (i2 = new mt()), or(t3, e3, n2, r2, o2, i2));
          };
          const jr = function t3(e3, n2, r2, o2, i2) {
            return e3 === n2 || (null == e3 || null == n2 || !Pt(e3) && !Pt(n2) ? e3 != e3 && n2 != n2 : Sr(e3, n2, r2, o2, t3, i2));
          };
          const Ar = function(t3, e3, n2, r2) {
            var o2 = n2.length, i2 = o2, s2 = !r2;
            if (null == t3) return !i2;
            for (t3 = Object(t3); o2--; ) {
              var a2 = n2[o2];
              if (s2 && a2[2] ? a2[1] !== t3[a2[0]] : !(a2[0] in t3)) return false;
            }
            for (; ++o2 < i2; ) {
              var c2 = (a2 = n2[o2])[0], l2 = t3[c2], u2 = a2[1];
              if (s2 && a2[2]) {
                if (void 0 === l2 && !(c2 in t3)) return false;
              } else {
                var f2 = new mt();
                if (r2) var p2 = r2(l2, u2, c2, t3, e3, f2);
                if (!(void 0 === p2 ? jr(u2, l2, 3, r2, f2) : p2)) return false;
              }
            }
            return true;
          };
          const kr = function(t3) {
            return t3 == t3 && !T(t3);
          };
          const Er = function(t3) {
            for (var e3 = Mn(t3), n2 = e3.length; n2--; ) {
              var r2 = e3[n2], o2 = t3[r2];
              e3[n2] = [r2, o2, kr(o2)];
            }
            return e3;
          };
          const Tr = function(t3, e3) {
            return function(n2) {
              return null != n2 && (n2[t3] === e3 && (void 0 !== e3 || t3 in Object(n2)));
            };
          };
          const Ir = function(t3) {
            var e3 = Er(t3);
            return 1 == e3.length && e3[0][2] ? Tr(e3[0][0], e3[0][1]) : function(n2) {
              return n2 === t3 || Ar(n2, t3, e3);
            };
          };
          const Fr = function(t3) {
            return "symbol" == typeof t3 || Pt(t3) && "[object Symbol]" == E(t3);
          };
          var Lr = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Nr = /^\w*$/;
          const Mr = function(t3, e3) {
            if (Ht(t3)) return false;
            var n2 = typeof t3;
            return !("number" != n2 && "symbol" != n2 && "boolean" != n2 && null != t3 && !Fr(t3)) || (Nr.test(t3) || !Lr.test(t3) || null != e3 && t3 in Object(e3));
          };
          function Pr(t3, e3) {
            if ("function" != typeof t3 || null != e3 && "function" != typeof e3) throw new TypeError("Expected a function");
            var n2 = function() {
              var r2 = arguments, o2 = e3 ? e3.apply(this, r2) : r2[0], i2 = n2.cache;
              if (i2.has(o2)) return i2.get(o2);
              var s2 = t3.apply(this, r2);
              return n2.cache = i2.set(o2, s2) || i2, s2;
            };
            return n2.cache = new (Pr.Cache || pt)(), n2;
          }
          Pr.Cache = pt;
          const Rr = Pr;
          var Dr = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Ur = /\\(\\)?/g;
          const $r = (function(t3) {
            var e3 = Rr(t3, (function(t4) {
              return 500 === n2.size && n2.clear(), t4;
            })), n2 = e3.cache;
            return e3;
          })((function(t3) {
            var e3 = [];
            return 46 === t3.charCodeAt(0) && e3.push(""), t3.replace(Dr, (function(t4, n2, r2, o2) {
              e3.push(r2 ? o2.replace(Ur, "$1") : n2 || t4);
            })), e3;
          }));
          const zr = function(t3, e3) {
            for (var n2 = -1, r2 = null == t3 ? 0 : t3.length, o2 = Array(r2); ++n2 < r2; ) o2[n2] = e3(t3[n2], n2, t3);
            return o2;
          };
          var Hr = _ ? _.prototype : void 0, Br = Hr ? Hr.toString : void 0;
          const qr = function t3(e3) {
            if ("string" == typeof e3) return e3;
            if (Ht(e3)) return zr(e3, t3) + "";
            if (Fr(e3)) return Br ? Br.call(e3) : "";
            var n2 = e3 + "";
            return "0" == n2 && 1 / e3 == -Infinity ? "-0" : n2;
          };
          const Wr = function(t3) {
            return null == t3 ? "" : qr(t3);
          };
          const Gr = function(t3, e3) {
            return Ht(t3) ? t3 : Mr(t3, e3) ? [t3] : $r(Wr(t3));
          };
          const Jr = function(t3) {
            if ("string" == typeof t3 || Fr(t3)) return t3;
            var e3 = t3 + "";
            return "0" == e3 && 1 / t3 == -Infinity ? "-0" : e3;
          };
          const Zr = function(t3, e3) {
            for (var n2 = 0, r2 = (e3 = Gr(e3, t3)).length; null != t3 && n2 < r2; ) t3 = t3[Jr(e3[n2++])];
            return n2 && n2 == r2 ? t3 : void 0;
          };
          const Vr = function(t3, e3, n2) {
            var r2 = null == t3 ? void 0 : Zr(t3, e3);
            return void 0 === r2 ? n2 : r2;
          };
          const Kr = function(t3, e3) {
            return null != t3 && e3 in Object(t3);
          };
          const Yr = function(t3, e3, n2) {
            for (var r2 = -1, o2 = (e3 = Gr(e3, t3)).length, i2 = false; ++r2 < o2; ) {
              var s2 = Jr(e3[r2]);
              if (!(i2 = null != t3 && n2(t3, s2))) break;
              t3 = t3[s2];
            }
            return i2 || ++r2 != o2 ? i2 : !!(o2 = null == t3 ? 0 : t3.length) && Bt(o2) && ye(s2, o2) && (Ht(t3) || zt(t3));
          };
          const Qr = function(t3, e3) {
            return null != t3 && Yr(t3, e3, Kr);
          };
          const Xr = function(t3, e3) {
            return Mr(t3) && kr(e3) ? Tr(Jr(t3), e3) : function(n2) {
              var r2 = Vr(n2, t3);
              return void 0 === r2 && r2 === e3 ? Qr(n2, t3) : jr(e3, r2, 3);
            };
          };
          const to = function(t3) {
            return function(e3) {
              return null == e3 ? void 0 : e3[t3];
            };
          };
          const eo = function(t3) {
            return function(e3) {
              return Zr(e3, t3);
            };
          };
          const no = function(t3) {
            return Mr(t3) ? to(Jr(t3)) : eo(t3);
          };
          const ro = function(t3) {
            return "function" == typeof t3 ? t3 : null == t3 ? ke : "object" == typeof t3 ? Ht(t3) ? Xr(t3[0], t3[1]) : Ir(t3) : no(t3);
          };
          const oo = function(t3, e3) {
            var n2 = {};
            return e3 = ro(e3, 3), Pn(t3, (function(t4, r2, o2) {
              vt(n2, e3(t4, r2, o2), t4);
            })), n2;
          };
          function io(t3, e3, n2) {
            return e3 in t3 ? Object.defineProperty(t3, e3, { value: n2, enumerable: true, configurable: true, writable: true }) : t3[e3] = n2, t3;
          }
          class so {
            constructor(t3, e3) {
              io(this, "ctx", void 0), io(this, "serviceHooks", void 0), this.ctx = t3, this.serviceHooks = e3, t3._execCallableAPI("register-search-service", t3.baseInfo.id, e3.name, e3.options);
              Object.entries({ query: { f: "onQuery", args: ["graph", "q", true], reply: true, transformOutput: (t4) => (Ht(null == t4 ? void 0 : t4.blocks) && (t4.blocks = t4.blocks.map(((t5) => t5 && oo(t5, ((t6, e4) => `block/${e4}`))))), t4) }, rebuildBlocksIndice: { f: "onIndiceInit", args: ["graph", "blocks"] }, transactBlocks: { f: "onBlocksChanged", args: ["graph", "data"] }, truncateBlocks: { f: "onIndiceReset", args: ["graph"] }, removeDb: { f: "onGraph", args: ["graph"] } }).forEach((([n2, r2]) => {
                const o2 = ((t4) => `service:search:${t4}:${e3.name}`)(n2);
                t3.caller.on(o2, (async (n3) => {
                  if (I(null == e3 ? void 0 : e3[r2.f])) {
                    let i2 = null;
                    try {
                      i2 = await e3[r2.f].apply(e3, (r2.args || []).map(((t4) => {
                        if (n3) {
                          if (true === t4) return n3;
                          if (n3.hasOwnProperty(t4)) {
                            const e4 = n3[t4];
                            return delete n3[t4], e4;
                          }
                        }
                      }))), r2.transformOutput && (i2 = r2.transformOutput(i2));
                    } catch (t4) {
                      console.error("[SearchService] ", t4), i2 = t4;
                    } finally {
                      r2.reply && t3.caller.call(`${o2}:reply`, i2);
                    }
                  }
                }));
              }));
            }
          }
          function ao(t3, e3, n2) {
            return e3 in t3 ? Object.defineProperty(t3, e3, { value: n2, enumerable: true, configurable: true, writable: true }) : t3[e3] = n2, t3;
          }
          const co = /* @__PURE__ */ Symbol.for("proxy-continue"), lo = nn()("LSPlugin:user"), uo = new Ye("", { console: true });
          function fo(t3, e3, n2) {
            var r2;
            if ("function" != typeof n2) return false;
            const { key: o2, label: i2, desc: s2, palette: a2, keybinding: c2, extras: l2 } = e3, u2 = `SimpleCommandHook${o2}${++vo}`;
            this.Editor["on" + u2](n2), null === (r2 = this.caller) || void 0 === r2 || r2.call("api:call", { method: "register-plugin-simple-command", args: [this.baseInfo.id, [{ key: o2, label: i2, type: t3, desc: s2, keybinding: c2, extras: l2 }, ["editor/hook", u2]], a2] });
          }
          function po(t3) {
            return !("string" != typeof (e3 = t3) || 36 !== e3.length || !/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/gi.test(e3)) || (uo.error(`#${t3} is not a valid UUID string.`), false);
            var e3;
          }
          let ho = null, mo = /* @__PURE__ */ new Map();
          const go = { async getInfo(t3) {
            return ho || (ho = await this._execCallableAPIAsync("get-app-info")), "string" == typeof t3 ? ho[t3] : ho;
          }, registerCommand: fo, registerSearchService(t3) {
            if (mo.has(t3.name)) throw new Error(`SearchService: #${t3.name} has registered!`);
            mo.set(t3.name, new so(this, t3));
          }, registerCommandPalette(t3, e3) {
            const { key: n2, label: r2, keybinding: o2 } = t3;
            return fo.call(this, "$palette$", { key: n2, label: r2, palette: true, keybinding: o2 }, e3);
          }, registerCommandShortcut(t3, e3) {
            const { binding: n2 } = t3, r2 = "$shortcut$", o2 = r2 + Ve(n2);
            return fo.call(this, r2, { key: o2, palette: false, keybinding: t3 }, e3);
          }, registerUIItem(t3, e3) {
            var n2;
            const r2 = this.baseInfo.id;
            null === (n2 = this.caller) || void 0 === n2 || n2.call("api:call", { method: "register-plugin-ui-item", args: [r2, t3, e3] });
          }, registerPageMenuItem(t3, e3) {
            if ("function" != typeof e3) return false;
            const n2 = t3 + "_" + this.baseInfo.id, r2 = t3;
            fo.call(this, "page-menu-item", { key: n2, label: r2 }, e3);
          }, onBlockRendererSlotted(t3, e3) {
            if (!po(t3)) return;
            const n2 = this.baseInfo.id, r2 = `hook:editor:${Ve(`slot:${t3}`)}`;
            return this.caller.on(r2, e3), this.App._installPluginHook(n2, r2), () => {
              this.caller.off(r2, e3), this.App._uninstallPluginHook(n2, r2);
            };
          }, invokeExternalPlugin(t3, ...e3) {
            var n2;
            if (!(t3 = null === (n2 = t3) || void 0 === n2 ? void 0 : n2.trim())) return;
            let [r2, o2] = t3.split(".");
            if (!["models", "commands"].includes(null == o2 ? void 0 : o2.toLowerCase())) throw new Error("Type only support '.models' or '.commands' currently.");
            const i2 = t3.replace(`${r2}.${o2}.`, "");
            if (!r2 || !o2 || !i2) throw new Error(`Illegal type of #${t3} to invoke external plugin.`);
            return this._execCallableAPIAsync("invoke_external_plugin_cmd", r2, o2.toLowerCase(), i2, e3);
          }, setFullScreen(t3) {
            const e3 = (...t4) => this._callWin("setFullScreen", ...t4);
            "toggle" === t3 ? this._callWin("isFullScreen").then(((t4) => {
              t4 ? e3() : e3(true);
            })) : t3 ? e3(true) : e3();
          } };
          let vo = 0;
          const yo = { newBlockUUID() {
            return this._execCallableAPIAsync("new_block_uuid");
          }, registerSlashCommand(t3, e3) {
            var n2;
            lo("Register slash command #", this.baseInfo.id, t3, e3), "function" == typeof e3 && (e3 = [["editor/clear-current-slash", false], ["editor/restore-saved-cursor"], ["editor/hook", e3]]), e3 = e3.map(((t4) => {
              const [e4, ...n3] = t4;
              if ("editor/hook" === e4) {
                let r2 = n3[0], o2 = () => {
                  var t5;
                  null === (t5 = this.caller) || void 0 === t5 || t5.callUserModel(r2);
                };
                "function" == typeof r2 && (o2 = r2);
                const i2 = `SlashCommandHook${e4}${++vo}`;
                t4[1] = i2, this.Editor["on" + i2](o2);
              }
              return t4;
            })), null === (n2 = this.caller) || void 0 === n2 || n2.call("api:call", { method: "register-plugin-slash-command", args: [this.baseInfo.id, [t3, e3]] });
          }, registerBlockContextMenuItem(t3, e3) {
            if ("function" != typeof e3) return false;
            const n2 = t3 + "_" + this.baseInfo.id;
            fo.call(this, "block-context-menu-item", { key: n2, label: t3 }, e3);
          }, registerHighlightContextMenuItem(t3, e3, n2) {
            if ("function" != typeof e3) return false;
            const r2 = t3 + "_" + this.baseInfo.id;
            fo.call(this, "highlight-context-menu-item", { key: r2, label: t3, extras: n2 }, e3);
          }, scrollToBlockInPage(t3, e3, n2) {
            const r2 = "block-content-" + e3;
            null != n2 && n2.replaceState ? this.App.replaceState("page", { name: t3 }, { anchor: r2 }) : this.App.pushState("page", { name: t3 }, { anchor: r2 });
          } }, bo = { onBlockChanged(t3, e3) {
            if (!po(t3)) return;
            const n2 = this.baseInfo.id, r2 = `hook:db:${Ve(`block:${t3}`)}`, o2 = ({ block: n3, txData: r3, txMeta: o3 }) => {
              n3.uuid === t3 && e3(n3, r3, o3);
            };
            return this.caller.on(r2, o2), this.App._installPluginHook(n2, r2), () => {
              this.caller.off(r2, o2), this.App._uninstallPluginHook(n2, r2);
            };
          }, datascriptQuery(t3, ...e3) {
            if (e3.pop(), null != e3 && e3.some(((t4) => "function" == typeof t4))) {
              return this.Experiments.ensureHostScope().logseq.api.datascript_query(t3, ...e3);
            }
            return this._execCallableAPIAsync("datascript_query", t3, ...e3);
          } }, _o = {}, wo = {}, xo = { makeSandboxStorage() {
            return new jn(this, { assets: true });
          } };
          class Co extends Ge() {
            constructor(t3, e3) {
              super(), ao(this, "_baseInfo", void 0), ao(this, "_caller", void 0), ao(this, "_version", "0.0.15"), ao(this, "_debugTag", ""), ao(this, "_settingsSchema", void 0), ao(this, "_connected", false), ao(this, "_ui", /* @__PURE__ */ new Map()), ao(this, "_mFileStorage", void 0), ao(this, "_mRequest", void 0), ao(this, "_mExperiments", void 0), ao(this, "_beforeunloadCallback", void 0), this._baseInfo = t3, this._caller = e3, e3.on("sys:ui:visible", ((t4) => {
                null != t4 && t4.toggle && this.toggleMainUI();
              })), e3.on("settings:changed", ((t4) => {
                const e4 = Object.assign({}, this.settings), n2 = Object.assign(this._baseInfo.settings, t4);
                this.emit("settings:changed", __spreadValues({}, n2), e4);
              })), e3.on("beforeunload", (async (t4) => {
                const _a = t4, { actor: n2 } = _a, r2 = __objRest(_a, ["actor"]), o2 = this._beforeunloadCallback;
                try {
                  o2 && await o2(r2), null == n2 || n2.resolve(null);
                } catch (t5) {
                  console.debug(`${e3.debugTag} [beforeunload] `, t5), null == n2 || n2.reject(t5);
                }
              }));
            }
            async ready(t3, e3) {
              if (!this._connected) try {
                var n2;
                "function" == typeof t3 && (e3 = t3, t3 = {});
                let r2 = await this._caller.connectToParent(t3);
                this._connected = true, r2 = Ke(this._baseInfo, r2), null !== (n2 = r2) && void 0 !== n2 && n2.id && (this._debugTag = this._caller.debugTag = `#${r2.id} [${r2.name}]`, this.logger.setTag(this._debugTag)), this._settingsSchema && (r2.settings = (function(t4, e4) {
                  const n3 = (e4 || []).reduce(((t5, e5) => ("default" in e5 && (t5[e5.key] = e5.default), t5)), {});
                  return Object.assign(n3, t4);
                })(r2.settings, this._settingsSchema), await this.useSettingsSchema(this._settingsSchema));
                try {
                  await this._execCallableAPIAsync("setSDKMetadata", { version: this._version });
                } catch (t4) {
                  console.warn(t4);
                }
                e3 && e3.call(this, r2);
              } catch (t4) {
                console.error(`${this._debugTag} [Ready Error]`, t4);
              }
            }
            ensureConnected() {
              if (!this._connected) throw new Error("not connected");
            }
            beforeunload(t3) {
              "function" == typeof t3 && (this._beforeunloadCallback = t3);
            }
            provideModel(t3) {
              return this.caller._extendUserModel(t3), this;
            }
            provideTheme(t3) {
              return this.caller.call("provider:theme", t3), this;
            }
            provideStyle(t3) {
              return this.caller.call("provider:style", t3), this;
            }
            provideUI(t3) {
              return this.caller.call("provider:ui", t3), this;
            }
            useSettingsSchema(t3) {
              return this.connected && this.caller.call("settings:schema", { schema: t3, isSync: true }), this._settingsSchema = t3, this;
            }
            updateSettings(t3) {
              this.caller.call("settings:update", t3);
            }
            onSettingsChanged(t3) {
              const e3 = "settings:changed";
              return this.on(e3, t3), () => this.off(e3, t3);
            }
            showSettingsUI() {
              this.caller.call("settings:visible:changed", { visible: true });
            }
            hideSettingsUI() {
              this.caller.call("settings:visible:changed", { visible: false });
            }
            setMainUIAttrs(t3) {
              this.caller.call("main-ui:attrs", t3);
            }
            setMainUIInlineStyle(t3) {
              this.caller.call("main-ui:style", t3);
            }
            hideMainUI(t3) {
              const e3 = { key: 0, visible: false, cursor: null == t3 ? void 0 : t3.restoreEditingCursor };
              this.caller.call("main-ui:visible", e3), this.emit("ui:visible:changed", e3), this._ui.set(e3.key, e3);
            }
            showMainUI(t3) {
              const e3 = { key: 0, visible: true, autoFocus: null == t3 ? void 0 : t3.autoFocus };
              this.caller.call("main-ui:visible", e3), this.emit("ui:visible:changed", e3), this._ui.set(e3.key, e3);
            }
            toggleMainUI() {
              const t3 = 0, e3 = this._ui.get(t3);
              e3 && e3.visible ? this.hideMainUI() : this.showMainUI();
            }
            get version() {
              return this._version;
            }
            get isMainUIVisible() {
              const t3 = this._ui.get(0);
              return Boolean(t3 && t3.visible);
            }
            get connected() {
              return this._connected;
            }
            get baseInfo() {
              return this._baseInfo;
            }
            get effect() {
              return (t3 = this) && ((null === (e3 = t3.baseInfo) || void 0 === e3 ? void 0 : e3.effect) || !(null !== (n2 = t3.baseInfo) && void 0 !== n2 && n2.iir));
              var t3, e3, n2;
            }
            get logger() {
              return uo;
            }
            get settings() {
              var t3;
              return null === (t3 = this.baseInfo) || void 0 === t3 ? void 0 : t3.settings;
            }
            get caller() {
              return this._caller;
            }
            resolveResourceFullUrl(t3) {
              if (this.ensureConnected(), t3) return t3 = t3.replace(/^[.\\/]+/, ""), Qe(this._baseInfo.lsr, t3);
            }
            _makeUserProxy(t3, e3) {
              const n2 = this, r2 = this.caller;
              return new Proxy(t3, { get(t4, o2, i2) {
                const s2 = t4[o2];
                return function(...t5) {
                  if (s2) {
                    const r3 = s2.apply(n2, t5.concat(e3));
                    if (r3 !== co) return r3;
                  }
                  if (e3) {
                    const i4 = o2.toString().match(/^(once|off|on)/i);
                    if (null != i4) {
                      const o3 = i4[0].toLowerCase(), s3 = i4.input.slice(o3.length), a2 = "off" === o3, c2 = n2.baseInfo.id, l2 = `hook:${e3}:${Ve(s3)}`, u2 = t5[0], f2 = t5[1];
                      r2[o3](l2, u2);
                      const p2 = () => {
                        r2.off(l2, u2), r2.listenerCount(l2) || n2.App._uninstallPluginHook(c2, l2);
                      };
                      return a2 ? void p2() : (n2.App._installPluginHook(c2, l2, f2), p2);
                    }
                  }
                  let i3 = o2;
                  return ["git", "ui", "assets"].includes(e3) && (i3 = e3 + "_" + i3), r2.callAsync("api:call", { tag: e3, method: i3, args: t5 });
                };
              } });
            }
            _execCallableAPIAsync(t3, ...e3) {
              return this._caller.callAsync("api:call", { method: t3, args: e3 });
            }
            _execCallableAPI(t3, ...e3) {
              this._caller.call("api:call", { method: t3, args: e3 });
            }
            _callWin(...t3) {
              return this._execCallableAPIAsync("_callMainWin", ...t3);
            }
            get App() {
              return this._makeUserProxy(go, "app");
            }
            get Editor() {
              return this._makeUserProxy(yo, "editor");
            }
            get DB() {
              return this._makeUserProxy(bo, "db");
            }
            get Git() {
              return this._makeUserProxy(_o, "git");
            }
            get UI() {
              return this._makeUserProxy(wo, "ui");
            }
            get Assets() {
              return this._makeUserProxy(xo, "assets");
            }
            get FileStorage() {
              let t3 = this._mFileStorage;
              return t3 || (t3 = this._mFileStorage = new jn(this)), t3;
            }
            get Request() {
              let t3 = this._mRequest;
              return t3 || (t3 = this._mRequest = new In(this)), t3;
            }
            get Experiments() {
              let t3 = this._mExperiments;
              return t3 || (t3 = this._mExperiments = new An(this)), t3;
            }
          }
          function Oo(t3, e3) {
            return new Co(t3, e3);
          }
          if (null == window.__LSP__HOST__) {
            const t3 = new On(null);
            window.logseq = Oo({}, t3);
          }
        })(), r;
      })()));
    }
  });

  // src/index.ts
  var import_libs = __toESM(require_lsplugin_user());
  var BACKEND_URL = "http://localhost:3848/claude";
  var runningCommands = /* @__PURE__ */ new Set();
  async function withDebounce(key, fn) {
    if (runningCommands.has(key)) {
      console.log("Command already running, skipping duplicate:", key);
      return;
    }
    runningCommands.add(key);
    try {
      await fn();
    } finally {
      runningCommands.delete(key);
    }
  }
  async function callBackend(command, context) {
    try {
      const response = await fetch(BACKEND_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ command, context })
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Backend error: ${error.message}`);
      }
      throw error;
    }
  }
  async function getFullContext(currentBlock) {
    let context = "";
    try {
      const page = await logseq.Editor.getPage(currentBlock.page.id);
      if (page) {
        context += `Sida: ${page.originalName || page.name}

`;
      }
      if (currentBlock.parent) {
        try {
          const parent = await logseq.Editor.getBlock(currentBlock.parent.id);
          if (parent && parent.content) {
            context += `Parent block: ${parent.content}

`;
          }
        } catch (e) {
        }
      }
      try {
        const pageBlocks = await logseq.Editor.getPageBlocksTree(currentBlock.page.id);
        if (pageBlocks && pageBlocks.length > 0) {
          const findBlockIndex = (blocks, uuid) => {
            for (let i = 0; i < blocks.length; i++) {
              if (blocks[i].uuid === uuid) return i;
              if (blocks[i].children) {
                const childIndex = findBlockIndex(blocks[i].children, uuid);
                if (childIndex !== -1) return i;
              }
            }
            return -1;
          };
          const currentIndex = findBlockIndex(pageBlocks, currentBlock.uuid);
          if (currentIndex !== -1) {
            const start = Math.max(0, currentIndex - 3);
            const end = Math.min(pageBlocks.length, currentIndex + 4);
            const surroundingBlocks = pageBlocks.slice(start, end);
            if (surroundingBlocks.length > 0) {
              context += "Omgivande block:\n";
              surroundingBlocks.forEach((b, i) => {
                const marker = start + i === currentIndex ? "\u2192 " : "  ";
                context += `${marker}${b.content}
`;
              });
              context += "\n";
            }
          }
        }
      } catch (e) {
        console.error("Failed to get surrounding blocks:", e);
      }
      try {
        const today = /* @__PURE__ */ new Date();
        const journalDay = await logseq.Editor.getPage(
          today.toISOString().split("T")[0]
        );
        if (journalDay) {
          const blocks = await logseq.Editor.getPageBlocksTree(journalDay.name);
          if (blocks && blocks.length > 0) {
            const flattenBlocks = (blocks2, depth = 0) => {
              return blocks2.map((b) => {
                const indent = "  ".repeat(depth);
                let result = `${indent}- ${b.content}
`;
                if (b.children && b.children.length > 0) {
                  result += flattenBlocks(b.children, depth + 1);
                }
                return result;
              }).join("");
            };
            context += `Dagens journal (${journalDay.name}):
`;
            context += flattenBlocks(blocks);
          }
        }
      } catch (e) {
        console.error("Failed to get journal context:", e);
      }
      return context;
    } catch (error) {
      console.error("Failed to get full context:", error);
      return "";
    }
  }
  async function insertResponse(blockUuid, content) {
    await logseq.Editor.insertBlock(blockUuid, content, {
      before: false,
      sibling: false
    });
  }
  async function updateBlock(blockUuid, newContent) {
    await logseq.Editor.updateBlock(blockUuid, newContent);
  }
  async function replaceOrInsert(block, newContent, shouldReplace = false) {
    const lines = newContent.split("\n").filter((l) => l.trim());
    const parsed = [];
    for (const line of lines) {
      const match = line.match(/^\[LEVEL:(\d+)\](.*)$/);
      if (match) {
        parsed.push({
          level: parseInt(match[1]),
          content: match[2].trim()
        });
      } else {
        parsed.push({ level: 1, content: line.trim() });
      }
    }
    if (parsed.length === 0) return;
    if (parsed.length === 1) {
      if (shouldReplace) {
        await updateBlock(block.uuid, parsed[0].content);
      } else {
        await insertResponse(block.uuid, parsed[0].content);
      }
      return;
    }
    const lastAtLevel = {};
    lastAtLevel[0] = block.uuid;
    if (shouldReplace) {
      await updateBlock(block.uuid, parsed[0].content);
      lastAtLevel[parsed[0].level] = block.uuid;
      for (let i = 1; i < parsed.length; i++) {
        const curr = parsed[i];
        const prev = parsed[i - 1];
        let srcUuid;
        let asSibling;
        if (curr.level > prev.level) {
          srcUuid = lastAtLevel[prev.level];
          asSibling = false;
        } else if (curr.level === prev.level) {
          srcUuid = lastAtLevel[curr.level];
          asSibling = true;
        } else {
          srcUuid = lastAtLevel[curr.level] || lastAtLevel[curr.level - 1];
          asSibling = true;
        }
        const inserted = await logseq.Editor.insertBlock(srcUuid, curr.content, {
          sibling: asSibling,
          before: false
        });
        if (inserted) {
          lastAtLevel[curr.level] = inserted.uuid;
        }
      }
    } else {
      for (let i = 0; i < parsed.length; i++) {
        const curr = parsed[i];
        let srcUuid;
        let asSibling;
        if (i === 0) {
          srcUuid = block.uuid;
          asSibling = false;
        } else {
          const prev = parsed[i - 1];
          if (curr.level > prev.level) {
            srcUuid = lastAtLevel[prev.level];
            asSibling = false;
          } else if (curr.level === prev.level) {
            srcUuid = lastAtLevel[curr.level];
            asSibling = true;
          } else {
            srcUuid = lastAtLevel[curr.level] || lastAtLevel[curr.level - 1];
            asSibling = true;
          }
        }
        const inserted = await logseq.Editor.insertBlock(srcUuid, curr.content, {
          sibling: asSibling,
          before: false
        });
        if (inserted) {
          lastAtLevel[curr.level] = inserted.uuid;
        }
      }
    }
  }
  async function extractImageFromBlock(blockContent) {
    var _a;
    const pdfRegex = /!\[.*?\]\((.*?\.pdf)\)|([^\s]+\.pdf)/i;
    const pdfMatch = blockContent.match(pdfRegex);
    if (pdfMatch) {
      const pdfPath = pdfMatch[1] || pdfMatch[2];
      try {
        const graphPath = await logseq.App.getCurrentGraph();
        if (!graphPath) {
          return { cleanText: blockContent };
        }
        let fullPath = pdfPath;
        if (pdfPath.startsWith("../assets/") || pdfPath.startsWith("assets/")) {
          fullPath = `${graphPath.path}/${pdfPath.replace("../", "")}`;
        }
        return {
          pdfPath: fullPath,
          cleanText: blockContent.replace(pdfRegex, "").trim()
        };
      } catch (error) {
        console.error("Failed to process PDF path:", error);
        return { cleanText: blockContent };
      }
    }
    const imageRegex = /!\[.*?\]\((.*?)\)|([^\s]+\.(jpg|jpeg|png|gif|bmp|webp))/i;
    const match = blockContent.match(imageRegex);
    if (!match) {
      return { cleanText: blockContent };
    }
    const imagePath = match[1] || match[2];
    try {
      const graphPath = await logseq.App.getCurrentGraph();
      if (!graphPath) {
        return { cleanText: blockContent };
      }
      let fullPath = imagePath;
      if (imagePath.startsWith("../assets/") || imagePath.startsWith("assets/")) {
        fullPath = `${graphPath.path}/${imagePath.replace("../", "")}`;
      }
      const response = await fetch(`file://${fullPath}`);
      const blob = await response.blob();
      const ext = (_a = imagePath.toLowerCase().match(/\.(jpg|jpeg|png|gif|webp)$/)) == null ? void 0 : _a[1];
      let mediaType = "image/jpeg";
      if (ext === "png") mediaType = "image/png";
      else if (ext === "gif") mediaType = "image/gif";
      else if (ext === "webp") mediaType = "image/webp";
      else if (ext === "jpg" || ext === "jpeg") mediaType = "image/jpeg";
      const base64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result;
          const base64Data = result.includes(",") ? result.split(",")[1] : result;
          resolve(base64Data);
        };
        reader.readAsDataURL(blob);
      });
      return {
        imageData: { base64, mediaType },
        cleanText: blockContent.replace(imageRegex, "").trim()
      };
    } catch (error) {
      console.error("Failed to read image:", error);
      return { cleanText: blockContent };
    }
  }
  async function smartClaudeCommand() {
    const block = await logseq.Editor.getCurrentBlock();
    if (!block) {
      logseq.UI.showMsg("Inget block valt", "warning");
      return;
    }
    const commandKey = `smart-${block.uuid}`;
    await withDebounce(commandKey, async () => {
      const text = block.content.trim();
      if (!text) {
        logseq.UI.showMsg("Blocket \xE4r tomt", "warning");
        return;
      }
      try {
        logseq.UI.showMsg("\u{1F916} T\xE4nker...", "info");
        const { imageData, pdfPath, cleanText } = await extractImageFromBlock(text);
        if (pdfPath) {
          logseq.UI.showMsg("\u{1F4C4} L\xE4ser av PDF...", "info");
        } else if (imageData) {
          logseq.UI.showMsg("\u{1F4F8} L\xE4ser av bild...", "info");
        }
        const fullContext = await getFullContext(block);
        const result = await callBackend("smart", {
          blockContent: cleanText || text,
          query: cleanText || text,
          recentContext: fullContext,
          imageData,
          pdfPath
        });
        if (result.error) {
          logseq.UI.showMsg(`Fel: ${result.error}`, "error");
          await insertResponse(block.uuid, `\u274C ${result.error}`);
          return;
        }
        if (result.success) {
          let responseText = "";
          let shouldReplace = false;
          if (result.results) {
            responseText = `\u{1F50D} Hittade ${result.results.length} resultat:
`;
            result.results.forEach((r) => {
              responseText += `- [[${r.file}]] (rad ${r.line}): ${r.content}
`;
            });
            shouldReplace = false;
          } else if (result.enhanced) {
            responseText = result.enhanced;
            shouldReplace = true;
          } else if (result.formatted) {
            responseText = result.formatted;
            shouldReplace = true;
          } else if (result.created) {
            responseText = `\u2705 Skapade ${result.created.length} h\xE4ndelser:
`;
            result.created.forEach((e) => {
              responseText += `- ${e.summary} (${e.date} ${e.time})
`;
            });
            shouldReplace = false;
          } else if (result.events) {
            responseText = `\u{1F4C5} Kalender:

`;
            result.events.forEach((e) => {
              responseText += `- **${e.summary}**
  ${e.start} - ${e.end}
`;
            });
            shouldReplace = false;
          } else if (result.response) {
            responseText = result.response;
            shouldReplace = false;
          } else if (result.message) {
            responseText = result.message;
            shouldReplace = false;
          }
          if (responseText) {
            await replaceOrInsert(block, responseText, shouldReplace);
            logseq.UI.showMsg("\u2713 Klart", "success");
          }
        }
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : "Ok\xE4nt fel";
        logseq.UI.showMsg(`Fel: ${errorMsg}`, "error");
        await insertResponse(block.uuid, `\u274C ${errorMsg}`);
      }
    });
  }
  function main() {
    console.log("\u{1F916} Claude plugin loaded");
    logseq.Editor.registerSlashCommand("claude", smartClaudeCommand);
  }
  logseq.ready(main).catch(console.error);
})();
/*! Bundled license information:

@logseq/libs/dist/lsplugin.user.js:
  (*! For license information please see lsplugin.user.js.LICENSE.txt *)
*/
