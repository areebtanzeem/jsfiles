(window.webpackJsonp = window.webpackJsonp || []).push([
    [1179], {
        1710: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ReactCSS = t.loop = t.handleActive = t.handleHover = t.hover = void 0;
            var n = u(r(2366)),
                o = u(r(2428)),
                a = u(r(2448)),
                i = u(r(2449)),
                l = u(r(2450)),
                s = u(r(2451));

            function u(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            t.hover = i.default, t.handleHover = i.default, t.handleActive = l.default, t.loop = s.default;
            var c = t.ReactCSS = function(e) {
                for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
                var l = (0, n.default)(r),
                    s = (0, o.default)(e, l);
                return (0, a.default)(s)
            };
            t.default = c
        },
        1767: function(e, t) {
            var r = Array.isArray;
            e.exports = r
        },
        1778: function(e, t, r) {
            "use strict";
            var n = r(2250),
                o = "object" == typeof self && self && self.Object === Object && self,
                a = n.a || o || Function("return this")();
            t.a = a
        },
        1977: function(e, t, r) {
            var n = r(2382),
                o = r(2385);
            e.exports = function(e, t) {
                var r = o(e, t);
                return n(r) ? r : void 0
            }
        },
        2002: function(e, t, r) {
            var n = r(2125),
                o = r(2121);
            e.exports = function(e) {
                return null != e && o(e.length) && !n(e)
            }
        },
        2036: function(e, t, r) {
            var n = r(2225),
                o = r(2363),
                a = r(2002);
            e.exports = function(e) {
                return a(e) ? n(e) : o(e)
            }
        },
        2037: function(e, t) {
            e.exports = function(e, t) {
                return e === t || e != e && t != t
            }
        },
        2038: function(e, t, r) {
            var n = r(2243),
                o = r(2132);
            e.exports = function(e, t, r, a) {
                var i = !r;
                r || (r = {});
                for (var l = -1, s = t.length; ++l < s;) {
                    var u = t[l],
                        c = a ? a(r[u], e[u], u, r, e) : void 0;
                    void 0 === c && (c = e[u]), i ? o(r, u, c) : n(r, u, c)
                }
                return r
            }
        },
        2039: function(e, t, r) {
            var n = r(2225),
                o = r(2433),
                a = r(2002);
            e.exports = function(e) {
                return a(e) ? n(e, !0) : o(e)
            }
        },
        2073: function(e, t, r) {
            (function(e) {
                var n = r(1776),
                    o = r(2361),
                    a = t && !t.nodeType && t,
                    i = a && "object" == typeof e && e && !e.nodeType && e,
                    l = i && i.exports === a ? n.Buffer : void 0,
                    s = (l ? l.isBuffer : void 0) || o;
                e.exports = s
            }).call(this, r(290)(e))
        },
        2074: function(e, t) {
            e.exports = function(e) {
                return e
            }
        },
        2075: function(e, t, r) {
            var n = r(2076),
                o = r(2377),
                a = r(2378),
                i = r(2379),
                l = r(2380),
                s = r(2381);

            function u(e) {
                var t = this.__data__ = new n(e);
                this.size = t.size
            }
            u.prototype.clear = o, u.prototype.delete = a, u.prototype.get = i, u.prototype.has = l, u.prototype.set = s, e.exports = u
        },
        2076: function(e, t, r) {
            var n = r(2372),
                o = r(2373),
                a = r(2374),
                i = r(2375),
                l = r(2376);

            function s(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var n = e[t];
                    this.set(n[0], n[1])
                }
            }
            s.prototype.clear = n, s.prototype.delete = o, s.prototype.get = a, s.prototype.has = i, s.prototype.set = l, e.exports = s
        },
        2077: function(e, t, r) {
            var n = r(2037);
            e.exports = function(e, t) {
                for (var r = e.length; r--;)
                    if (n(e[r][0], t)) return r;
                return -1
            }
        },
        2078: function(e, t, r) {
            var n = r(1977)(Object, "create");
            e.exports = n
        },
        2079: function(e, t, r) {
            var n = r(2394);
            e.exports = function(e, t) {
                var r = e.__data__;
                return n(t) ? r["string" == typeof t ? "string" : "hash"] : r.map
            }
        },
        2080: function(e, t, r) {
            var n = r(2409),
                o = r(2128),
                a = r(2410),
                i = r(2411),
                l = r(2412),
                s = r(1969),
                u = r(2231),
                c = u(n),
                p = u(o),
                f = u(a),
                h = u(i),
                d = u(l),
                b = s;
            (n && "[object DataView]" != b(new n(new ArrayBuffer(1))) || o && "[object Map]" != b(new o) || a && "[object Promise]" != b(a.resolve()) || i && "[object Set]" != b(new i) || l && "[object WeakMap]" != b(new l)) && (b = function(e) {
                var t = s(e),
                    r = "[object Object]" == t ? e.constructor : void 0,
                    n = r ? u(r) : "";
                if (n) switch (n) {
                    case c:
                        return "[object DataView]";
                    case p:
                        return "[object Map]";
                    case f:
                        return "[object Promise]";
                    case h:
                        return "[object Set]";
                    case d:
                        return "[object WeakMap]"
                }
                return t
            }), e.exports = b
        },
        2081: function(e, t, r) {
            var n = r(2070);
            e.exports = function(e) {
                if ("string" == typeof e || n(e)) return e;
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t
            }
        },
        2117: function(e, t, r) {
            var n = r(1968),
                o = r(1763);
            e.exports = function(e, t, r) {
                var a = !0,
                    i = !0;
                if ("function" != typeof e) throw new TypeError("Expected a function");
                return o(r) && (a = "leading" in r ? !!r.leading : a, i = "trailing" in r ? !!r.trailing : i), n(e, t, {
                    leading: a,
                    maxWait: t,
                    trailing: i
                })
            }
        },
        2118: function(e, t, r) {
            var n = r(2360),
                o = r(1785),
                a = Object.prototype,
                i = a.hasOwnProperty,
                l = a.propertyIsEnumerable,
                s = n(function() {
                    return arguments
                }()) ? n : function(e) {
                    return o(e) && i.call(e, "callee") && !l.call(e, "callee")
                };
            e.exports = s
        },
        2119: function(e, t) {
            var r = /^(?:0|[1-9]\d*)$/;
            e.exports = function(e, t) {
                var n = typeof e;
                return !!(t = null == t ? 9007199254740991 : t) && ("number" == n || "symbol" != n && r.test(e)) && e > -1 && e % 1 == 0 && e < t
            }
        },
        2120: function(e, t, r) {
            var n = r(2362),
                o = r(2122),
                a = r(2123),
                i = a && a.isTypedArray,
                l = i ? o(i) : n;
            e.exports = l
        },
        2121: function(e, t) {
            e.exports = function(e) {
                return "number" == typeof e && e > -1 && e % 1 == 0 && e <= 9007199254740991
            }
        },
        2122: function(e, t) {
            e.exports = function(e) {
                return function(t) {
                    return e(t)
                }
            }
        },
        2123: function(e, t, r) {
            (function(e) {
                var n = r(2207),
                    o = t && !t.nodeType && t,
                    a = o && "object" == typeof e && e && !e.nodeType && e,
                    i = a && a.exports === o && n.process,
                    l = function() {
                        try {
                            var e = a && a.require && a.require("util").types;
                            return e || i && i.binding && i.binding("util")
                        } catch (e) {}
                    }();
                e.exports = l
            }).call(this, r(290)(e))
        },
        2124: function(e, t) {
            var r = Object.prototype;
            e.exports = function(e) {
                var t = e && e.constructor;
                return e === ("function" == typeof t && t.prototype || r)
            }
        },
        2125: function(e, t, r) {
            var n = r(1969),
                o = r(1763);
            e.exports = function(e) {
                if (!o(e)) return !1;
                var t = n(e);
                return "[object Function]" == t || "[object GeneratorFunction]" == t || "[object AsyncFunction]" == t || "[object Proxy]" == t
            }
        },
        2126: function(e, t, r) {
            var n = r(2223),
                o = r(2227);
            e.exports = function(e, t) {
                return e && n(e, o(t))
            }
        },
        2127: function(e, t, r) {
            var n = r(2226)(Object.getPrototypeOf, Object);
            e.exports = n
        },
        2128: function(e, t, r) {
            var n = r(1977)(r(1776), "Map");
            e.exports = n
        },
        2129: function(e, t, r) {
            var n = r(2386),
                o = r(2393),
                a = r(2395),
                i = r(2396),
                l = r(2397);

            function s(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var n = e[t];
                    this.set(n[0], n[1])
                }
            }
            s.prototype.clear = n, s.prototype.delete = o, s.prototype.get = a, s.prototype.has = i, s.prototype.set = l, e.exports = s
        },
        2130: function(e, t, r) {
            var n = r(2408),
                o = r(2238),
                a = Object.prototype.propertyIsEnumerable,
                i = Object.getOwnPropertySymbols,
                l = i ? function(e) {
                    return null == e ? [] : (e = Object(e), n(i(e), (function(t) {
                        return a.call(e, t)
                    })))
                } : o;
            e.exports = l
        },
        2131: function(e, t, r) {
            var n = r(1767),
                o = r(2070),
                a = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
                i = /^\w*$/;
            e.exports = function(e, t) {
                if (n(e)) return !1;
                var r = typeof e;
                return !("number" != r && "symbol" != r && "boolean" != r && null != e && !o(e)) || (i.test(e) || !a.test(e) || null != t && e in Object(t))
            }
        },
        2132: function(e, t, r) {
            var n = r(2244);
            e.exports = function(e, t, r) {
                "__proto__" == t && n ? n(e, t, {
                    configurable: !0,
                    enumerable: !0,
                    value: r,
                    writable: !0
                }) : e[t] = r
            }
        },
        2133: function(e, t, r) {
            var n = r(2234);
            e.exports = function(e) {
                var t = new e.constructor(e.byteLength);
                return new n(t).set(new n(e)), t
            }
        },
        2134: function(e, t, r) {
            "use strict";
            (function(e) {
                var n = r(1778),
                    o = r(2452),
                    a = "object" == typeof exports && exports && !exports.nodeType && exports,
                    i = a && "object" == typeof e && e && !e.nodeType && e,
                    l = i && i.exports === a ? n.a.Buffer : void 0,
                    s = (l ? l.isBuffer : void 0) || o.a;
                t.a = s
            }).call(this, r(2135)(e))
        },
        2135: function(e, t) {
            e.exports = function(e) {
                if (!e.webpackPolyfill) {
                    var t = Object.create(e);
                    t.children || (t.children = []), Object.defineProperty(t, "loaded", {
                        enumerable: !0,
                        get: function() {
                            return t.l
                        }
                    }), Object.defineProperty(t, "id", {
                        enumerable: !0,
                        get: function() {
                            return t.i
                        }
                    }), Object.defineProperty(t, "exports", {
                        enumerable: !0
                    }), t.webpackPolyfill = 1
                }
                return t
            }
        },
        2136: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Checkboard = void 0;
            var n = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                o = r(0),
                a = s(o),
                i = s(r(1710)),
                l = function(e) {
                    if (e && e.__esModule) return e;
                    var t = {};
                    if (null != e)
                        for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                    return t.default = e, t
                }(r(2460));

            function s(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            var u = t.Checkboard = function(e) {
                var t = e.white,
                    r = e.grey,
                    s = e.size,
                    u = e.renderers,
                    c = e.borderRadius,
                    p = e.boxShadow,
                    f = e.children,
                    h = (0, i.default)({
                        default: {
                            grid: {
                                borderRadius: c,
                                boxShadow: p,
                                absolute: "0px 0px 0px 0px",
                                background: "url(" + l.get(t, r, s, u.canvas) + ") center left"
                            }
                        }
                    });
                return (0, o.isValidElement)(f) ? a.default.cloneElement(f, n({}, f.props, {
                    style: n({}, f.props.style, h.grid)
                })) : a.default.createElement("div", {
                    style: h.grid
                })
            };
            u.defaultProps = {
                size: 8,
                white: "transparent",
                grey: "rgba(0,0,0,.08)",
                renderers: {}
            }, t.default = u
        },
        2220: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.isvalidColorString = t.red = t.getContrastingColor = t.isValidHex = t.toState = t.simpleCheckForValidColor = void 0;
            var n = a(r(2356)),
                o = a(r(2228));

            function a(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            t.simpleCheckForValidColor = function(e) {
                var t = 0,
                    r = 0;
                return (0, n.default)(["r", "g", "b", "a", "h", "s", "l", "v"], (function(n) {
                    if (e[n] && (t += 1, isNaN(e[n]) || (r += 1), "s" === n || "l" === n)) {
                        /^\d+%$/.test(e[n]) && (r += 1)
                    }
                })), t === r && e
            };
            var i = t.toState = function(e, t) {
                var r = e.hex ? (0, o.default)(e.hex) : (0, o.default)(e),
                    n = r.toHsl(),
                    a = r.toHsv(),
                    i = r.toRgb(),
                    l = r.toHex();
                return 0 === n.s && (n.h = t || 0, a.h = t || 0), {
                    hsl: n,
                    hex: "000000" === l && 0 === i.a ? "transparent" : "#" + l,
                    rgb: i,
                    hsv: a,
                    oldHue: e.h || t || n.h,
                    source: e.source
                }
            };
            t.isValidHex = function(e) {
                if ("transparent" === e) return !0;
                var t = "#" === String(e).charAt(0) ? 1 : 0;
                return e.length !== 4 + t && e.length < 7 + t && (0, o.default)(e).isValid()
            }, t.getContrastingColor = function(e) {
                if (!e) return "#fff";
                var t = i(e);
                return "transparent" === t.hex ? "rgba(0,0,0,0.4)" : (299 * t.rgb.r + 587 * t.rgb.g + 114 * t.rgb.b) / 1e3 >= 128 ? "#000" : "#fff"
            }, t.red = {
                hsl: {
                    a: 1,
                    h: 0,
                    l: .5,
                    s: 1
                },
                hex: "#ff0000",
                rgb: {
                    r: 255,
                    g: 0,
                    b: 0,
                    a: 1
                },
                hsv: {
                    h: 0,
                    s: 1,
                    v: 1,
                    a: 1
                }
            }, t.isvalidColorString = function(e, t) {
                var r = e.replace("°", "");
                return (0, o.default)(t + " (" + r + ")")._ok
            }
        },
        2221: function(e, t) {
            e.exports = function(e, t) {
                for (var r = -1, n = null == e ? 0 : e.length; ++r < n && !1 !== t(e[r], r, e););
                return e
            }
        },
        2222: function(e, t, r) {
            var n = r(2223),
                o = r(2365)(n);
            e.exports = o
        },
        2223: function(e, t, r) {
            var n = r(2224),
                o = r(2036);
            e.exports = function(e, t) {
                return e && n(e, t, o)
            }
        },
        2224: function(e, t, r) {
            var n = r(2358)();
            e.exports = n
        },
        2225: function(e, t, r) {
            var n = r(2359),
                o = r(2118),
                a = r(1767),
                i = r(2073),
                l = r(2119),
                s = r(2120),
                u = Object.prototype.hasOwnProperty;
            e.exports = function(e, t) {
                var r = a(e),
                    c = !r && o(e),
                    p = !r && !c && i(e),
                    f = !r && !c && !p && s(e),
                    h = r || c || p || f,
                    d = h ? n(e.length, String) : [],
                    b = d.length;
                for (var v in e) !t && !u.call(e, v) || h && ("length" == v || p && ("offset" == v || "parent" == v) || f && ("buffer" == v || "byteLength" == v || "byteOffset" == v) || l(v, b)) || d.push(v);
                return d
            }
        },
        2226: function(e, t) {
            e.exports = function(e, t) {
                return function(r) {
                    return e(t(r))
                }
            }
        },
        2227: function(e, t, r) {
            var n = r(2074);
            e.exports = function(e) {
                return "function" == typeof e ? e : n
            }
        },
        2228: function(e, t, r) {
            var n;
            ! function(o) {
                var a = /^\s+/,
                    i = /\s+$/,
                    l = 0,
                    s = o.round,
                    u = o.min,
                    c = o.max,
                    p = o.random;

                function f(e, t) {
                    if (t = t || {}, (e = e || "") instanceof f) return e;
                    if (!(this instanceof f)) return new f(e, t);
                    var r = function(e) {
                        var t = {
                                r: 0,
                                g: 0,
                                b: 0
                            },
                            r = 1,
                            n = null,
                            l = null,
                            s = null,
                            p = !1,
                            f = !1;
                        "string" == typeof e && (e = function(e) {
                            e = e.replace(a, "").replace(i, "").toLowerCase();
                            var t, r = !1;
                            if (R[e]) e = R[e], r = !0;
                            else if ("transparent" == e) return {
                                r: 0,
                                g: 0,
                                b: 0,
                                a: 0,
                                format: "name"
                            };
                            if (t = V.rgb.exec(e)) return {
                                r: t[1],
                                g: t[2],
                                b: t[3]
                            };
                            if (t = V.rgba.exec(e)) return {
                                r: t[1],
                                g: t[2],
                                b: t[3],
                                a: t[4]
                            };
                            if (t = V.hsl.exec(e)) return {
                                h: t[1],
                                s: t[2],
                                l: t[3]
                            };
                            if (t = V.hsla.exec(e)) return {
                                h: t[1],
                                s: t[2],
                                l: t[3],
                                a: t[4]
                            };
                            if (t = V.hsv.exec(e)) return {
                                h: t[1],
                                s: t[2],
                                v: t[3]
                            };
                            if (t = V.hsva.exec(e)) return {
                                h: t[1],
                                s: t[2],
                                v: t[3],
                                a: t[4]
                            };
                            if (t = V.hex8.exec(e)) return {
                                r: T(t[1]),
                                g: T(t[2]),
                                b: T(t[3]),
                                a: H(t[4]),
                                format: r ? "name" : "hex8"
                            };
                            if (t = V.hex6.exec(e)) return {
                                r: T(t[1]),
                                g: T(t[2]),
                                b: T(t[3]),
                                format: r ? "name" : "hex"
                            };
                            if (t = V.hex4.exec(e)) return {
                                r: T(t[1] + "" + t[1]),
                                g: T(t[2] + "" + t[2]),
                                b: T(t[3] + "" + t[3]),
                                a: H(t[4] + "" + t[4]),
                                format: r ? "name" : "hex8"
                            };
                            if (t = V.hex3.exec(e)) return {
                                r: T(t[1] + "" + t[1]),
                                g: T(t[2] + "" + t[2]),
                                b: T(t[3] + "" + t[3]),
                                format: r ? "name" : "hex"
                            };
                            return !1
                        }(e));
                        "object" == typeof e && (G(e.r) && G(e.g) && G(e.b) ? (h = e.r, d = e.g, b = e.b, t = {
                            r: 255 * F(h, 255),
                            g: 255 * F(d, 255),
                            b: 255 * F(b, 255)
                        }, p = !0, f = "%" === String(e.r).substr(-1) ? "prgb" : "rgb") : G(e.h) && G(e.s) && G(e.v) ? (n = D(e.s), l = D(e.v), t = function(e, t, r) {
                            e = 6 * F(e, 360), t = F(t, 100), r = F(r, 100);
                            var n = o.floor(e),
                                a = e - n,
                                i = r * (1 - t),
                                l = r * (1 - a * t),
                                s = r * (1 - (1 - a) * t),
                                u = n % 6;
                            return {
                                r: 255 * [r, l, i, i, s, r][u],
                                g: 255 * [s, r, r, l, i, i][u],
                                b: 255 * [i, i, s, r, r, l][u]
                            }
                        }(e.h, n, l), p = !0, f = "hsv") : G(e.h) && G(e.s) && G(e.l) && (n = D(e.s), s = D(e.l), t = function(e, t, r) {
                            var n, o, a;

                            function i(e, t, r) {
                                return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? e + 6 * (t - e) * r : r < .5 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e
                            }
                            if (e = F(e, 360), t = F(t, 100), r = F(r, 100), 0 === t) n = o = a = r;
                            else {
                                var l = r < .5 ? r * (1 + t) : r + t - r * t,
                                    s = 2 * r - l;
                                n = i(s, l, e + 1 / 3), o = i(s, l, e), a = i(s, l, e - 1 / 3)
                            }
                            return {
                                r: 255 * n,
                                g: 255 * o,
                                b: 255 * a
                            }
                        }(e.h, n, s), p = !0, f = "hsl"), e.hasOwnProperty("a") && (r = e.a));
                        var h, d, b;
                        return r = M(r), {
                            ok: p,
                            format: e.format || f,
                            r: u(255, c(t.r, 0)),
                            g: u(255, c(t.g, 0)),
                            b: u(255, c(t.b, 0)),
                            a: r
                        }
                    }(e);
                    this._originalInput = e, this._r = r.r, this._g = r.g, this._b = r.b, this._a = r.a, this._roundA = s(100 * this._a) / 100, this._format = t.format || r.format, this._gradientType = t.gradientType, this._r < 1 && (this._r = s(this._r)), this._g < 1 && (this._g = s(this._g)), this._b < 1 && (this._b = s(this._b)), this._ok = r.ok, this._tc_id = l++
                }

                function h(e, t, r) {
                    e = F(e, 255), t = F(t, 255), r = F(r, 255);
                    var n, o, a = c(e, t, r),
                        i = u(e, t, r),
                        l = (a + i) / 2;
                    if (a == i) n = o = 0;
                    else {
                        var s = a - i;
                        switch (o = l > .5 ? s / (2 - a - i) : s / (a + i), a) {
                            case e:
                                n = (t - r) / s + (t < r ? 6 : 0);
                                break;
                            case t:
                                n = (r - e) / s + 2;
                                break;
                            case r:
                                n = (e - t) / s + 4
                        }
                        n /= 6
                    }
                    return {
                        h: n,
                        s: o,
                        l: l
                    }
                }

                function d(e, t, r) {
                    e = F(e, 255), t = F(t, 255), r = F(r, 255);
                    var n, o, a = c(e, t, r),
                        i = u(e, t, r),
                        l = a,
                        s = a - i;
                    if (o = 0 === a ? 0 : s / a, a == i) n = 0;
                    else {
                        switch (a) {
                            case e:
                                n = (t - r) / s + (t < r ? 6 : 0);
                                break;
                            case t:
                                n = (r - e) / s + 2;
                                break;
                            case r:
                                n = (e - t) / s + 4
                        }
                        n /= 6
                    }
                    return {
                        h: n,
                        s: o,
                        v: l
                    }
                }

                function b(e, t, r, n) {
                    var o = [z(s(e).toString(16)), z(s(t).toString(16)), z(s(r).toString(16))];
                    return n && o[0].charAt(0) == o[0].charAt(1) && o[1].charAt(0) == o[1].charAt(1) && o[2].charAt(0) == o[2].charAt(1) ? o[0].charAt(0) + o[1].charAt(0) + o[2].charAt(0) : o.join("")
                }

                function v(e, t, r, n) {
                    return [z(L(n)), z(s(e).toString(16)), z(s(t).toString(16)), z(s(r).toString(16))].join("")
                }

                function g(e, t) {
                    t = 0 === t ? 0 : t || 10;
                    var r = f(e).toHsl();
                    return r.s -= t / 100, r.s = B(r.s), f(r)
                }

                function y(e, t) {
                    t = 0 === t ? 0 : t || 10;
                    var r = f(e).toHsl();
                    return r.s += t / 100, r.s = B(r.s), f(r)
                }

                function x(e) {
                    return f(e).desaturate(100)
                }

                function m(e, t) {
                    t = 0 === t ? 0 : t || 10;
                    var r = f(e).toHsl();
                    return r.l += t / 100, r.l = B(r.l), f(r)
                }

                function w(e, t) {
                    t = 0 === t ? 0 : t || 10;
                    var r = f(e).toRgb();
                    return r.r = c(0, u(255, r.r - s(-t / 100 * 255))), r.g = c(0, u(255, r.g - s(-t / 100 * 255))), r.b = c(0, u(255, r.b - s(-t / 100 * 255))), f(r)
                }

                function _(e, t) {
                    t = 0 === t ? 0 : t || 10;
                    var r = f(e).toHsl();
                    return r.l -= t / 100, r.l = B(r.l), f(r)
                }

                function E(e, t) {
                    var r = f(e).toHsl(),
                        n = (r.h + t) % 360;
                    return r.h = n < 0 ? 360 + n : n, f(r)
                }

                function j(e) {
                    var t = f(e).toHsl();
                    return t.h = (t.h + 180) % 360, f(t)
                }

                function O(e) {
                    var t = f(e).toHsl(),
                        r = t.h;
                    return [f(e), f({
                        h: (r + 120) % 360,
                        s: t.s,
                        l: t.l
                    }), f({
                        h: (r + 240) % 360,
                        s: t.s,
                        l: t.l
                    })]
                }

                function C(e) {
                    var t = f(e).toHsl(),
                        r = t.h;
                    return [f(e), f({
                        h: (r + 90) % 360,
                        s: t.s,
                        l: t.l
                    }), f({
                        h: (r + 180) % 360,
                        s: t.s,
                        l: t.l
                    }), f({
                        h: (r + 270) % 360,
                        s: t.s,
                        l: t.l
                    })]
                }

                function S(e) {
                    var t = f(e).toHsl(),
                        r = t.h;
                    return [f(e), f({
                        h: (r + 72) % 360,
                        s: t.s,
                        l: t.l
                    }), f({
                        h: (r + 216) % 360,
                        s: t.s,
                        l: t.l
                    })]
                }

                function k(e, t, r) {
                    t = t || 6, r = r || 30;
                    var n = f(e).toHsl(),
                        o = 360 / r,
                        a = [f(e)];
                    for (n.h = (n.h - (o * t >> 1) + 720) % 360; --t;) n.h = (n.h + o) % 360, a.push(f(n));
                    return a
                }

                function A(e, t) {
                    t = t || 6;
                    for (var r = f(e).toHsv(), n = r.h, o = r.s, a = r.v, i = [], l = 1 / t; t--;) i.push(f({
                        h: n,
                        s: o,
                        v: a
                    })), a = (a + l) % 1;
                    return i
                }
                f.prototype = {
                    isDark: function() {
                        return this.getBrightness() < 128
                    },
                    isLight: function() {
                        return !this.isDark()
                    },
                    isValid: function() {
                        return this._ok
                    },
                    getOriginalInput: function() {
                        return this._originalInput
                    },
                    getFormat: function() {
                        return this._format
                    },
                    getAlpha: function() {
                        return this._a
                    },
                    getBrightness: function() {
                        var e = this.toRgb();
                        return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3
                    },
                    getLuminance: function() {
                        var e, t, r, n = this.toRgb();
                        return e = n.r / 255, t = n.g / 255, r = n.b / 255, .2126 * (e <= .03928 ? e / 12.92 : o.pow((e + .055) / 1.055, 2.4)) + .7152 * (t <= .03928 ? t / 12.92 : o.pow((t + .055) / 1.055, 2.4)) + .0722 * (r <= .03928 ? r / 12.92 : o.pow((r + .055) / 1.055, 2.4))
                    },
                    setAlpha: function(e) {
                        return this._a = M(e), this._roundA = s(100 * this._a) / 100, this
                    },
                    toHsv: function() {
                        var e = d(this._r, this._g, this._b);
                        return {
                            h: 360 * e.h,
                            s: e.s,
                            v: e.v,
                            a: this._a
                        }
                    },
                    toHsvString: function() {
                        var e = d(this._r, this._g, this._b),
                            t = s(360 * e.h),
                            r = s(100 * e.s),
                            n = s(100 * e.v);
                        return 1 == this._a ? "hsv(" + t + ", " + r + "%, " + n + "%)" : "hsva(" + t + ", " + r + "%, " + n + "%, " + this._roundA + ")"
                    },
                    toHsl: function() {
                        var e = h(this._r, this._g, this._b);
                        return {
                            h: 360 * e.h,
                            s: e.s,
                            l: e.l,
                            a: this._a
                        }
                    },
                    toHslString: function() {
                        var e = h(this._r, this._g, this._b),
                            t = s(360 * e.h),
                            r = s(100 * e.s),
                            n = s(100 * e.l);
                        return 1 == this._a ? "hsl(" + t + ", " + r + "%, " + n + "%)" : "hsla(" + t + ", " + r + "%, " + n + "%, " + this._roundA + ")"
                    },
                    toHex: function(e) {
                        return b(this._r, this._g, this._b, e)
                    },
                    toHexString: function(e) {
                        return "#" + this.toHex(e)
                    },
                    toHex8: function(e) {
                        return function(e, t, r, n, o) {
                            var a = [z(s(e).toString(16)), z(s(t).toString(16)), z(s(r).toString(16)), z(L(n))];
                            if (o && a[0].charAt(0) == a[0].charAt(1) && a[1].charAt(0) == a[1].charAt(1) && a[2].charAt(0) == a[2].charAt(1) && a[3].charAt(0) == a[3].charAt(1)) return a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0);
                            return a.join("")
                        }(this._r, this._g, this._b, this._a, e)
                    },
                    toHex8String: function(e) {
                        return "#" + this.toHex8(e)
                    },
                    toRgb: function() {
                        return {
                            r: s(this._r),
                            g: s(this._g),
                            b: s(this._b),
                            a: this._a
                        }
                    },
                    toRgbString: function() {
                        return 1 == this._a ? "rgb(" + s(this._r) + ", " + s(this._g) + ", " + s(this._b) + ")" : "rgba(" + s(this._r) + ", " + s(this._g) + ", " + s(this._b) + ", " + this._roundA + ")"
                    },
                    toPercentageRgb: function() {
                        return {
                            r: s(100 * F(this._r, 255)) + "%",
                            g: s(100 * F(this._g, 255)) + "%",
                            b: s(100 * F(this._b, 255)) + "%",
                            a: this._a
                        }
                    },
                    toPercentageRgbString: function() {
                        return 1 == this._a ? "rgb(" + s(100 * F(this._r, 255)) + "%, " + s(100 * F(this._g, 255)) + "%, " + s(100 * F(this._b, 255)) + "%)" : "rgba(" + s(100 * F(this._r, 255)) + "%, " + s(100 * F(this._g, 255)) + "%, " + s(100 * F(this._b, 255)) + "%, " + this._roundA + ")"
                    },
                    toName: function() {
                        return 0 === this._a ? "transparent" : !(this._a < 1) && (P[b(this._r, this._g, this._b, !0)] || !1)
                    },
                    toFilter: function(e) {
                        var t = "#" + v(this._r, this._g, this._b, this._a),
                            r = t,
                            n = this._gradientType ? "GradientType = 1, " : "";
                        if (e) {
                            var o = f(e);
                            r = "#" + v(o._r, o._g, o._b, o._a)
                        }
                        return "progid:DXImageTransform.Microsoft.gradient(" + n + "startColorstr=" + t + ",endColorstr=" + r + ")"
                    },
                    toString: function(e) {
                        var t = !!e;
                        e = e || this._format;
                        var r = !1,
                            n = this._a < 1 && this._a >= 0;
                        return t || !n || "hex" !== e && "hex6" !== e && "hex3" !== e && "hex4" !== e && "hex8" !== e && "name" !== e ? ("rgb" === e && (r = this.toRgbString()), "prgb" === e && (r = this.toPercentageRgbString()), "hex" !== e && "hex6" !== e || (r = this.toHexString()), "hex3" === e && (r = this.toHexString(!0)), "hex4" === e && (r = this.toHex8String(!0)), "hex8" === e && (r = this.toHex8String()), "name" === e && (r = this.toName()), "hsl" === e && (r = this.toHslString()), "hsv" === e && (r = this.toHsvString()), r || this.toHexString()) : "name" === e && 0 === this._a ? this.toName() : this.toRgbString()
                    },
                    clone: function() {
                        return f(this.toString())
                    },
                    _applyModification: function(e, t) {
                        var r = e.apply(null, [this].concat([].slice.call(t)));
                        return this._r = r._r, this._g = r._g, this._b = r._b, this.setAlpha(r._a), this
                    },
                    lighten: function() {
                        return this._applyModification(m, arguments)
                    },
                    brighten: function() {
                        return this._applyModification(w, arguments)
                    },
                    darken: function() {
                        return this._applyModification(_, arguments)
                    },
                    desaturate: function() {
                        return this._applyModification(g, arguments)
                    },
                    saturate: function() {
                        return this._applyModification(y, arguments)
                    },
                    greyscale: function() {
                        return this._applyModification(x, arguments)
                    },
                    spin: function() {
                        return this._applyModification(E, arguments)
                    },
                    _applyCombination: function(e, t) {
                        return e.apply(null, [this].concat([].slice.call(t)))
                    },
                    analogous: function() {
                        return this._applyCombination(k, arguments)
                    },
                    complement: function() {
                        return this._applyCombination(j, arguments)
                    },
                    monochromatic: function() {
                        return this._applyCombination(A, arguments)
                    },
                    splitcomplement: function() {
                        return this._applyCombination(S, arguments)
                    },
                    triad: function() {
                        return this._applyCombination(O, arguments)
                    },
                    tetrad: function() {
                        return this._applyCombination(C, arguments)
                    }
                }, f.fromRatio = function(e, t) {
                    if ("object" == typeof e) {
                        var r = {};
                        for (var n in e) e.hasOwnProperty(n) && (r[n] = "a" === n ? e[n] : D(e[n]));
                        e = r
                    }
                    return f(e, t)
                }, f.equals = function(e, t) {
                    return !(!e || !t) && f(e).toRgbString() == f(t).toRgbString()
                }, f.random = function() {
                    return f.fromRatio({
                        r: p(),
                        g: p(),
                        b: p()
                    })
                }, f.mix = function(e, t, r) {
                    r = 0 === r ? 0 : r || 50;
                    var n = f(e).toRgb(),
                        o = f(t).toRgb(),
                        a = r / 100;
                    return f({
                        r: (o.r - n.r) * a + n.r,
                        g: (o.g - n.g) * a + n.g,
                        b: (o.b - n.b) * a + n.b,
                        a: (o.a - n.a) * a + n.a
                    })
                }, f.readability = function(e, t) {
                    var r = f(e),
                        n = f(t);
                    return (o.max(r.getLuminance(), n.getLuminance()) + .05) / (o.min(r.getLuminance(), n.getLuminance()) + .05)
                }, f.isReadable = function(e, t, r) {
                    var n, o, a = f.readability(e, t);
                    switch (o = !1, (n = function(e) {
                            var t, r;
                            t = ((e = e || {
                                level: "AA",
                                size: "small"
                            }).level || "AA").toUpperCase(), r = (e.size || "small").toLowerCase(), "AA" !== t && "AAA" !== t && (t = "AA");
                            "small" !== r && "large" !== r && (r = "small");
                            return {
                                level: t,
                                size: r
                            }
                        }(r)).level + n.size) {
                        case "AAsmall":
                        case "AAAlarge":
                            o = a >= 4.5;
                            break;
                        case "AAlarge":
                            o = a >= 3;
                            break;
                        case "AAAsmall":
                            o = a >= 7
                    }
                    return o
                }, f.mostReadable = function(e, t, r) {
                    var n, o, a, i, l = null,
                        s = 0;
                    o = (r = r || {}).includeFallbackColors, a = r.level, i = r.size;
                    for (var u = 0; u < t.length; u++)(n = f.readability(e, t[u])) > s && (s = n, l = f(t[u]));
                    return f.isReadable(e, l, {
                        level: a,
                        size: i
                    }) || !o ? l : (r.includeFallbackColors = !1, f.mostReadable(e, ["#fff", "#000"], r))
                };
                var R = f.names = {
                        aliceblue: "f0f8ff",
                        antiquewhite: "faebd7",
                        aqua: "0ff",
                        aquamarine: "7fffd4",
                        azure: "f0ffff",
                        beige: "f5f5dc",
                        bisque: "ffe4c4",
                        black: "000",
                        blanchedalmond: "ffebcd",
                        blue: "00f",
                        blueviolet: "8a2be2",
                        brown: "a52a2a",
                        burlywood: "deb887",
                        burntsienna: "ea7e5d",
                        cadetblue: "5f9ea0",
                        chartreuse: "7fff00",
                        chocolate: "d2691e",
                        coral: "ff7f50",
                        cornflowerblue: "6495ed",
                        cornsilk: "fff8dc",
                        crimson: "dc143c",
                        cyan: "0ff",
                        darkblue: "00008b",
                        darkcyan: "008b8b",
                        darkgoldenrod: "b8860b",
                        darkgray: "a9a9a9",
                        darkgreen: "006400",
                        darkgrey: "a9a9a9",
                        darkkhaki: "bdb76b",
                        darkmagenta: "8b008b",
                        darkolivegreen: "556b2f",
                        darkorange: "ff8c00",
                        darkorchid: "9932cc",
                        darkred: "8b0000",
                        darksalmon: "e9967a",
                        darkseagreen: "8fbc8f",
                        darkslateblue: "483d8b",
                        darkslategray: "2f4f4f",
                        darkslategrey: "2f4f4f",
                        darkturquoise: "00ced1",
                        darkviolet: "9400d3",
                        deeppink: "ff1493",
                        deepskyblue: "00bfff",
                        dimgray: "696969",
                        dimgrey: "696969",
                        dodgerblue: "1e90ff",
                        firebrick: "b22222",
                        floralwhite: "fffaf0",
                        forestgreen: "228b22",
                        fuchsia: "f0f",
                        gainsboro: "dcdcdc",
                        ghostwhite: "f8f8ff",
                        gold: "ffd700",
                        goldenrod: "daa520",
                        gray: "808080",
                        green: "008000",
                        greenyellow: "adff2f",
                        grey: "808080",
                        honeydew: "f0fff0",
                        hotpink: "ff69b4",
                        indianred: "cd5c5c",
                        indigo: "4b0082",
                        ivory: "fffff0",
                        khaki: "f0e68c",
                        lavender: "e6e6fa",
                        lavenderblush: "fff0f5",
                        lawngreen: "7cfc00",
                        lemonchiffon: "fffacd",
                        lightblue: "add8e6",
                        lightcoral: "f08080",
                        lightcyan: "e0ffff",
                        lightgoldenrodyellow: "fafad2",
                        lightgray: "d3d3d3",
                        lightgreen: "90ee90",
                        lightgrey: "d3d3d3",
                        lightpink: "ffb6c1",
                        lightsalmon: "ffa07a",
                        lightseagreen: "20b2aa",
                        lightskyblue: "87cefa",
                        lightslategray: "789",
                        lightslategrey: "789",
                        lightsteelblue: "b0c4de",
                        lightyellow: "ffffe0",
                        lime: "0f0",
                        limegreen: "32cd32",
                        linen: "faf0e6",
                        magenta: "f0f",
                        maroon: "800000",
                        mediumaquamarine: "66cdaa",
                        mediumblue: "0000cd",
                        mediumorchid: "ba55d3",
                        mediumpurple: "9370db",
                        mediumseagreen: "3cb371",
                        mediumslateblue: "7b68ee",
                        mediumspringgreen: "00fa9a",
                        mediumturquoise: "48d1cc",
                        mediumvioletred: "c71585",
                        midnightblue: "191970",
                        mintcream: "f5fffa",
                        mistyrose: "ffe4e1",
                        moccasin: "ffe4b5",
                        navajowhite: "ffdead",
                        navy: "000080",
                        oldlace: "fdf5e6",
                        olive: "808000",
                        olivedrab: "6b8e23",
                        orange: "ffa500",
                        orangered: "ff4500",
                        orchid: "da70d6",
                        palegoldenrod: "eee8aa",
                        palegreen: "98fb98",
                        paleturquoise: "afeeee",
                        palevioletred: "db7093",
                        papayawhip: "ffefd5",
                        peachpuff: "ffdab9",
                        peru: "cd853f",
                        pink: "ffc0cb",
                        plum: "dda0dd",
                        powderblue: "b0e0e6",
                        purple: "800080",
                        rebeccapurple: "663399",
                        red: "f00",
                        rosybrown: "bc8f8f",
                        royalblue: "4169e1",
                        saddlebrown: "8b4513",
                        salmon: "fa8072",
                        sandybrown: "f4a460",
                        seagreen: "2e8b57",
                        seashell: "fff5ee",
                        sienna: "a0522d",
                        silver: "c0c0c0",
                        skyblue: "87ceeb",
                        slateblue: "6a5acd",
                        slategray: "708090",
                        slategrey: "708090",
                        snow: "fffafa",
                        springgreen: "00ff7f",
                        steelblue: "4682b4",
                        tan: "d2b48c",
                        teal: "008080",
                        thistle: "d8bfd8",
                        tomato: "ff6347",
                        turquoise: "40e0d0",
                        violet: "ee82ee",
                        wheat: "f5deb3",
                        white: "fff",
                        whitesmoke: "f5f5f5",
                        yellow: "ff0",
                        yellowgreen: "9acd32"
                    },
                    P = f.hexNames = function(e) {
                        var t = {};
                        for (var r in e) e.hasOwnProperty(r) && (t[e[r]] = r);
                        return t
                    }(R);

                function M(e) {
                    return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e
                }

                function F(e, t) {
                    (function(e) {
                        return "string" == typeof e && -1 != e.indexOf(".") && 1 === parseFloat(e)
                    })(e) && (e = "100%");
                    var r = function(e) {
                        return "string" == typeof e && -1 != e.indexOf("%")
                    }(e);
                    return e = u(t, c(0, parseFloat(e))), r && (e = parseInt(e * t, 10) / 100), o.abs(e - t) < 1e-6 ? 1 : e % t / parseFloat(t)
                }

                function B(e) {
                    return u(1, c(0, e))
                }

                function T(e) {
                    return parseInt(e, 16)
                }

                function z(e) {
                    return 1 == e.length ? "0" + e : "" + e
                }

                function D(e) {
                    return e <= 1 && (e = 100 * e + "%"), e
                }

                function L(e) {
                    return o.round(255 * parseFloat(e)).toString(16)
                }

                function H(e) {
                    return T(e) / 255
                }
                var N, U, W, V = (U = "[\\s|\\(]+(" + (N = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)") + ")[,|\\s]+(" + N + ")[,|\\s]+(" + N + ")\\s*\\)?", W = "[\\s|\\(]+(" + N + ")[,|\\s]+(" + N + ")[,|\\s]+(" + N + ")[,|\\s]+(" + N + ")\\s*\\)?", {
                    CSS_UNIT: new RegExp(N),
                    rgb: new RegExp("rgb" + U),
                    rgba: new RegExp("rgba" + W),
                    hsl: new RegExp("hsl" + U),
                    hsla: new RegExp("hsla" + W),
                    hsv: new RegExp("hsv" + U),
                    hsva: new RegExp("hsva" + W),
                    hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
                    hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
                    hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
                    hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
                });

                function G(e) {
                    return !!V.CSS_UNIT.exec(e)
                }
                e.exports ? e.exports = f : void 0 === (n = function() {
                    return f
                }.call(t, r, t, e)) || (e.exports = n)
            }(Math)
        },
        2229: function(e, t, r) {
            var n = r(1969),
                o = r(2127),
                a = r(1785),
                i = Function.prototype,
                l = Object.prototype,
                s = i.toString,
                u = l.hasOwnProperty,
                c = s.call(Object);
            e.exports = function(e) {
                if (!a(e) || "[object Object]" != n(e)) return !1;
                var t = o(e);
                if (null === t) return !0;
                var r = u.call(t, "constructor") && t.constructor;
                return "function" == typeof r && r instanceof r && s.call(r) == c
            }
        },
        2230: function(e, t) {
            e.exports = function(e, t) {
                for (var r = -1, n = null == e ? 0 : e.length, o = Array(n); ++r < n;) o[r] = t(e[r], r, e);
                return o
            }
        },
        2231: function(e, t) {
            var r = Function.prototype.toString;
            e.exports = function(e) {
                if (null != e) {
                    try {
                        return r.call(e)
                    } catch (e) {}
                    try {
                        return e + ""
                    } catch (e) {}
                }
                return ""
            }
        },
        2232: function(e, t, r) {
            var n = r(2398),
                o = r(1785);
            e.exports = function e(t, r, a, i, l) {
                return t === r || (null == t || null == r || !o(t) && !o(r) ? t != t && r != r : n(t, r, a, i, e, l))
            }
        },
        2233: function(e, t, r) {
            var n = r(2399),
                o = r(2402),
                a = r(2403);
            e.exports = function(e, t, r, i, l, s) {
                var u = 1 & r,
                    c = e.length,
                    p = t.length;
                if (c != p && !(u && p > c)) return !1;
                var f = s.get(e),
                    h = s.get(t);
                if (f && h) return f == t && h == e;
                var d = -1,
                    b = !0,
                    v = 2 & r ? new n : void 0;
                for (s.set(e, t), s.set(t, e); ++d < c;) {
                    var g = e[d],
                        y = t[d];
                    if (i) var x = u ? i(y, g, d, t, e, s) : i(g, y, d, e, t, s);
                    if (void 0 !== x) {
                        if (x) continue;
                        b = !1;
                        break
                    }
                    if (v) {
                        if (!o(t, (function(e, t) {
                                if (!a(v, t) && (g === e || l(g, e, r, i, s))) return v.push(t)
                            }))) {
                            b = !1;
                            break
                        }
                    } else if (g !== y && !l(g, y, r, i, s)) {
                        b = !1;
                        break
                    }
                }
                return s.delete(e), s.delete(t), b
            }
        },
        2234: function(e, t, r) {
            var n = r(1776).Uint8Array;
            e.exports = n
        },
        2235: function(e, t, r) {
            var n = r(2236),
                o = r(2130),
                a = r(2036);
            e.exports = function(e) {
                return n(e, a, o)
            }
        },
        2236: function(e, t, r) {
            var n = r(2237),
                o = r(1767);
            e.exports = function(e, t, r) {
                var a = t(e);
                return o(e) ? a : n(a, r(e))
            }
        },
        2237: function(e, t) {
            e.exports = function(e, t) {
                for (var r = -1, n = t.length, o = e.length; ++r < n;) e[o + r] = t[r];
                return e
            }
        },
        2238: function(e, t) {
            e.exports = function() {
                return []
            }
        },
        2239: function(e, t, r) {
            var n = r(1763);
            e.exports = function(e) {
                return e == e && !n(e)
            }
        },
        2240: function(e, t) {
            e.exports = function(e, t) {
                return function(r) {
                    return null != r && (r[e] === t && (void 0 !== t || e in Object(r)))
                }
            }
        },
        2241: function(e, t, r) {
            var n = r(2242),
                o = r(2081);
            e.exports = function(e, t) {
                for (var r = 0, a = (t = n(t, e)).length; null != e && r < a;) e = e[o(t[r++])];
                return r && r == a ? e : void 0
            }
        },
        2242: function(e, t, r) {
            var n = r(1767),
                o = r(2131),
                a = r(2416),
                i = r(2419);
            e.exports = function(e, t) {
                return n(e) ? e : o(e, t) ? [e] : a(i(e))
            }
        },
        2243: function(e, t, r) {
            var n = r(2132),
                o = r(2037),
                a = Object.prototype.hasOwnProperty;
            e.exports = function(e, t, r) {
                var i = e[t];
                a.call(e, t) && o(i, r) && (void 0 !== r || t in e) || n(e, t, r)
            }
        },
        2244: function(e, t, r) {
            var n = r(1977),
                o = function() {
                    try {
                        var e = n(Object, "defineProperty");
                        return e({}, "", {}), e
                    } catch (e) {}
                }();
            e.exports = o
        },
        2245: function(e, t, r) {
            (function(e) {
                var n = r(1776),
                    o = t && !t.nodeType && t,
                    a = o && "object" == typeof e && e && !e.nodeType && e,
                    i = a && a.exports === o ? n.Buffer : void 0,
                    l = i ? i.allocUnsafe : void 0;
                e.exports = function(e, t) {
                    if (t) return e.slice();
                    var r = e.length,
                        n = l ? l(r) : new e.constructor(r);
                    return e.copy(n), n
                }
            }).call(this, r(290)(e))
        },
        2246: function(e, t) {
            e.exports = function(e, t) {
                var r = -1,
                    n = e.length;
                for (t || (t = Array(n)); ++r < n;) t[r] = e[r];
                return t
            }
        },
        2247: function(e, t, r) {
            var n = r(2237),
                o = r(2127),
                a = r(2130),
                i = r(2238),
                l = Object.getOwnPropertySymbols ? function(e) {
                    for (var t = []; e;) n(t, a(e)), e = o(e);
                    return t
                } : i;
            e.exports = l
        },
        2248: function(e, t, r) {
            var n = r(2133);
            e.exports = function(e, t) {
                var r = t ? n(e.buffer) : e.buffer;
                return new e.constructor(r, e.byteOffset, e.length)
            }
        },
        2249: function(e, t, r) {
            var n = r(2443),
                o = r(2127),
                a = r(2124);
            e.exports = function(e) {
                return "function" != typeof e.constructor || a(e) ? {} : n(o(e))
            }
        },
        2250: function(e, t, r) {
            "use strict";
            (function(e) {
                var r = "object" == typeof e && e && e.Object === Object && e;
                t.a = r
            }).call(this, r(70))
        },
        2251: function(e, t, r) {
            var n = r(2132),
                o = r(2037);
            e.exports = function(e, t, r) {
                (void 0 !== r && !o(e[t], r) || void 0 === r && !(t in e)) && n(e, t, r)
            }
        },
        2252: function(e, t) {
            e.exports = function(e, t) {
                if (("constructor" !== t || "function" != typeof e[t]) && "__proto__" != t) return e[t]
            }
        },
        2356: function(e, t, r) {
            e.exports = r(2357)
        },
        2357: function(e, t, r) {
            var n = r(2221),
                o = r(2222),
                a = r(2227),
                i = r(1767);
            e.exports = function(e, t) {
                return (i(e) ? n : o)(e, a(t))
            }
        },
        2358: function(e, t) {
            e.exports = function(e) {
                return function(t, r, n) {
                    for (var o = -1, a = Object(t), i = n(t), l = i.length; l--;) {
                        var s = i[e ? l : ++o];
                        if (!1 === r(a[s], s, a)) break
                    }
                    return t
                }
            }
        },
        2359: function(e, t) {
            e.exports = function(e, t) {
                for (var r = -1, n = Array(e); ++r < e;) n[r] = t(r);
                return n
            }
        },
        2360: function(e, t, r) {
            var n = r(1969),
                o = r(1785);
            e.exports = function(e) {
                return o(e) && "[object Arguments]" == n(e)
            }
        },
        2361: function(e, t) {
            e.exports = function() {
                return !1
            }
        },
        2362: function(e, t, r) {
            var n = r(1969),
                o = r(2121),
                a = r(1785),
                i = {};
            i["[object Float32Array]"] = i["[object Float64Array]"] = i["[object Int8Array]"] = i["[object Int16Array]"] = i["[object Int32Array]"] = i["[object Uint8Array]"] = i["[object Uint8ClampedArray]"] = i["[object Uint16Array]"] = i["[object Uint32Array]"] = !0, i["[object Arguments]"] = i["[object Array]"] = i["[object ArrayBuffer]"] = i["[object Boolean]"] = i["[object DataView]"] = i["[object Date]"] = i["[object Error]"] = i["[object Function]"] = i["[object Map]"] = i["[object Number]"] = i["[object Object]"] = i["[object RegExp]"] = i["[object Set]"] = i["[object String]"] = i["[object WeakMap]"] = !1, e.exports = function(e) {
                return a(e) && o(e.length) && !!i[n(e)]
            }
        },
        2363: function(e, t, r) {
            var n = r(2124),
                o = r(2364),
                a = Object.prototype.hasOwnProperty;
            e.exports = function(e) {
                if (!n(e)) return o(e);
                var t = [];
                for (var r in Object(e)) a.call(e, r) && "constructor" != r && t.push(r);
                return t
            }
        },
        2364: function(e, t, r) {
            var n = r(2226)(Object.keys, Object);
            e.exports = n
        },
        2365: function(e, t, r) {
            var n = r(2002);
            e.exports = function(e, t) {
                return function(r, o) {
                    if (null == r) return r;
                    if (!n(r)) return e(r, o);
                    for (var a = r.length, i = t ? a : -1, l = Object(r);
                        (t ? i-- : ++i < a) && !1 !== o(l[i], i, l););
                    return r
                }
            }
        },
        2366: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.flattenNames = void 0;
            var n = l(r(2367)),
                o = l(r(2126)),
                a = l(r(2229)),
                i = l(r(2368));

            function l(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            var s = t.flattenNames = function e() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                    r = [];
                return (0, i.default)(t, (function(t) {
                    Array.isArray(t) ? e(t).map((function(e) {
                        return r.push(e)
                    })) : (0, a.default)(t) ? (0, o.default)(t, (function(e, t) {
                        !0 === e && r.push(t), r.push(t + "-" + e)
                    })) : (0, n.default)(t) && r.push(t)
                })), r
            };
            t.default = s
        },
        2367: function(e, t, r) {
            var n = r(1969),
                o = r(1767),
                a = r(1785);
            e.exports = function(e) {
                return "string" == typeof e || !o(e) && a(e) && "[object String]" == n(e)
            }
        },
        2368: function(e, t, r) {
            var n = r(2230),
                o = r(2369),
                a = r(2427),
                i = r(1767);
            e.exports = function(e, t) {
                return (i(e) ? n : a)(e, o(t, 3))
            }
        },
        2369: function(e, t, r) {
            var n = r(2370),
                o = r(2414),
                a = r(2074),
                i = r(1767),
                l = r(2424);
            e.exports = function(e) {
                return "function" == typeof e ? e : null == e ? a : "object" == typeof e ? i(e) ? o(e[0], e[1]) : n(e) : l(e)
            }
        },
        2370: function(e, t, r) {
            var n = r(2371),
                o = r(2413),
                a = r(2240);
            e.exports = function(e) {
                var t = o(e);
                return 1 == t.length && t[0][2] ? a(t[0][0], t[0][1]) : function(r) {
                    return r === e || n(r, e, t)
                }
            }
        },
        2371: function(e, t, r) {
            var n = r(2075),
                o = r(2232);
            e.exports = function(e, t, r, a) {
                var i = r.length,
                    l = i,
                    s = !a;
                if (null == e) return !l;
                for (e = Object(e); i--;) {
                    var u = r[i];
                    if (s && u[2] ? u[1] !== e[u[0]] : !(u[0] in e)) return !1
                }
                for (; ++i < l;) {
                    var c = (u = r[i])[0],
                        p = e[c],
                        f = u[1];
                    if (s && u[2]) {
                        if (void 0 === p && !(c in e)) return !1
                    } else {
                        var h = new n;
                        if (a) var d = a(p, f, c, e, t, h);
                        if (!(void 0 === d ? o(f, p, 3, a, h) : d)) return !1
                    }
                }
                return !0
            }
        },
        2372: function(e, t) {
            e.exports = function() {
                this.__data__ = [], this.size = 0
            }
        },
        2373: function(e, t, r) {
            var n = r(2077),
                o = Array.prototype.splice;
            e.exports = function(e) {
                var t = this.__data__,
                    r = n(t, e);
                return !(r < 0) && (r == t.length - 1 ? t.pop() : o.call(t, r, 1), --this.size, !0)
            }
        },
        2374: function(e, t, r) {
            var n = r(2077);
            e.exports = function(e) {
                var t = this.__data__,
                    r = n(t, e);
                return r < 0 ? void 0 : t[r][1]
            }
        },
        2375: function(e, t, r) {
            var n = r(2077);
            e.exports = function(e) {
                return n(this.__data__, e) > -1
            }
        },
        2376: function(e, t, r) {
            var n = r(2077);
            e.exports = function(e, t) {
                var r = this.__data__,
                    o = n(r, e);
                return o < 0 ? (++this.size, r.push([e, t])) : r[o][1] = t, this
            }
        },
        2377: function(e, t, r) {
            var n = r(2076);
            e.exports = function() {
                this.__data__ = new n, this.size = 0
            }
        },
        2378: function(e, t) {
            e.exports = function(e) {
                var t = this.__data__,
                    r = t.delete(e);
                return this.size = t.size, r
            }
        },
        2379: function(e, t) {
            e.exports = function(e) {
                return this.__data__.get(e)
            }
        },
        2380: function(e, t) {
            e.exports = function(e) {
                return this.__data__.has(e)
            }
        },
        2381: function(e, t, r) {
            var n = r(2076),
                o = r(2128),
                a = r(2129);
            e.exports = function(e, t) {
                var r = this.__data__;
                if (r instanceof n) {
                    var i = r.__data__;
                    if (!o || i.length < 199) return i.push([e, t]), this.size = ++r.size, this;
                    r = this.__data__ = new a(i)
                }
                return r.set(e, t), this.size = r.size, this
            }
        },
        2382: function(e, t, r) {
            var n = r(2125),
                o = r(2383),
                a = r(1763),
                i = r(2231),
                l = /^\[object .+?Constructor\]$/,
                s = Function.prototype,
                u = Object.prototype,
                c = s.toString,
                p = u.hasOwnProperty,
                f = RegExp("^" + c.call(p).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
            e.exports = function(e) {
                return !(!a(e) || o(e)) && (n(e) ? f : l).test(i(e))
            }
        },
        2383: function(e, t, r) {
            var n, o = r(2384),
                a = (n = /[^.]+$/.exec(o && o.keys && o.keys.IE_PROTO || "")) ? "Symbol(src)_1." + n : "";
            e.exports = function(e) {
                return !!a && a in e
            }
        },
        2384: function(e, t, r) {
            var n = r(1776)["__core-js_shared__"];
            e.exports = n
        },
        2385: function(e, t) {
            e.exports = function(e, t) {
                return null == e ? void 0 : e[t]
            }
        },
        2386: function(e, t, r) {
            var n = r(2387),
                o = r(2076),
                a = r(2128);
            e.exports = function() {
                this.size = 0, this.__data__ = {
                    hash: new n,
                    map: new(a || o),
                    string: new n
                }
            }
        },
        2387: function(e, t, r) {
            var n = r(2388),
                o = r(2389),
                a = r(2390),
                i = r(2391),
                l = r(2392);

            function s(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var n = e[t];
                    this.set(n[0], n[1])
                }
            }
            s.prototype.clear = n, s.prototype.delete = o, s.prototype.get = a, s.prototype.has = i, s.prototype.set = l, e.exports = s
        },
        2388: function(e, t, r) {
            var n = r(2078);
            e.exports = function() {
                this.__data__ = n ? n(null) : {}, this.size = 0
            }
        },
        2389: function(e, t) {
            e.exports = function(e) {
                var t = this.has(e) && delete this.__data__[e];
                return this.size -= t ? 1 : 0, t
            }
        },
        2390: function(e, t, r) {
            var n = r(2078),
                o = Object.prototype.hasOwnProperty;
            e.exports = function(e) {
                var t = this.__data__;
                if (n) {
                    var r = t[e];
                    return "__lodash_hash_undefined__" === r ? void 0 : r
                }
                return o.call(t, e) ? t[e] : void 0
            }
        },
        2391: function(e, t, r) {
            var n = r(2078),
                o = Object.prototype.hasOwnProperty;
            e.exports = function(e) {
                var t = this.__data__;
                return n ? void 0 !== t[e] : o.call(t, e)
            }
        },
        2392: function(e, t, r) {
            var n = r(2078);
            e.exports = function(e, t) {
                var r = this.__data__;
                return this.size += this.has(e) ? 0 : 1, r[e] = n && void 0 === t ? "__lodash_hash_undefined__" : t, this
            }
        },
        2393: function(e, t, r) {
            var n = r(2079);
            e.exports = function(e) {
                var t = n(this, e).delete(e);
                return this.size -= t ? 1 : 0, t
            }
        },
        2394: function(e, t) {
            e.exports = function(e) {
                var t = typeof e;
                return "string" == t || "number" == t || "symbol" == t || "boolean" == t ? "__proto__" !== e : null === e
            }
        },
        2395: function(e, t, r) {
            var n = r(2079);
            e.exports = function(e) {
                return n(this, e).get(e)
            }
        },
        2396: function(e, t, r) {
            var n = r(2079);
            e.exports = function(e) {
                return n(this, e).has(e)
            }
        },
        2397: function(e, t, r) {
            var n = r(2079);
            e.exports = function(e, t) {
                var r = n(this, e),
                    o = r.size;
                return r.set(e, t), this.size += r.size == o ? 0 : 1, this
            }
        },
        2398: function(e, t, r) {
            var n = r(2075),
                o = r(2233),
                a = r(2404),
                i = r(2407),
                l = r(2080),
                s = r(1767),
                u = r(2073),
                c = r(2120),
                p = "[object Object]",
                f = Object.prototype.hasOwnProperty;
            e.exports = function(e, t, r, h, d, b) {
                var v = s(e),
                    g = s(t),
                    y = v ? "[object Array]" : l(e),
                    x = g ? "[object Array]" : l(t),
                    m = (y = "[object Arguments]" == y ? p : y) == p,
                    w = (x = "[object Arguments]" == x ? p : x) == p,
                    _ = y == x;
                if (_ && u(e)) {
                    if (!u(t)) return !1;
                    v = !0, m = !1
                }
                if (_ && !m) return b || (b = new n), v || c(e) ? o(e, t, r, h, d, b) : a(e, t, y, r, h, d, b);
                if (!(1 & r)) {
                    var E = m && f.call(e, "__wrapped__"),
                        j = w && f.call(t, "__wrapped__");
                    if (E || j) {
                        var O = E ? e.value() : e,
                            C = j ? t.value() : t;
                        return b || (b = new n), d(O, C, r, h, b)
                    }
                }
                return !!_ && (b || (b = new n), i(e, t, r, h, d, b))
            }
        },
        2399: function(e, t, r) {
            var n = r(2129),
                o = r(2400),
                a = r(2401);

            function i(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.__data__ = new n; ++t < r;) this.add(e[t])
            }
            i.prototype.add = i.prototype.push = o, i.prototype.has = a, e.exports = i
        },
        2400: function(e, t) {
            e.exports = function(e) {
                return this.__data__.set(e, "__lodash_hash_undefined__"), this
            }
        },
        2401: function(e, t) {
            e.exports = function(e) {
                return this.__data__.has(e)
            }
        },
        2402: function(e, t) {
            e.exports = function(e, t) {
                for (var r = -1, n = null == e ? 0 : e.length; ++r < n;)
                    if (t(e[r], r, e)) return !0;
                return !1
            }
        },
        2403: function(e, t) {
            e.exports = function(e, t) {
                return e.has(t)
            }
        },
        2404: function(e, t, r) {
            var n = r(2022),
                o = r(2234),
                a = r(2037),
                i = r(2233),
                l = r(2405),
                s = r(2406),
                u = n ? n.prototype : void 0,
                c = u ? u.valueOf : void 0;
            e.exports = function(e, t, r, n, u, p, f) {
                switch (r) {
                    case "[object DataView]":
                        if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
                        e = e.buffer, t = t.buffer;
                    case "[object ArrayBuffer]":
                        return !(e.byteLength != t.byteLength || !p(new o(e), new o(t)));
                    case "[object Boolean]":
                    case "[object Date]":
                    case "[object Number]":
                        return a(+e, +t);
                    case "[object Error]":
                        return e.name == t.name && e.message == t.message;
                    case "[object RegExp]":
                    case "[object String]":
                        return e == t + "";
                    case "[object Map]":
                        var h = l;
                    case "[object Set]":
                        var d = 1 & n;
                        if (h || (h = s), e.size != t.size && !d) return !1;
                        var b = f.get(e);
                        if (b) return b == t;
                        n |= 2, f.set(e, t);
                        var v = i(h(e), h(t), n, u, p, f);
                        return f.delete(e), v;
                    case "[object Symbol]":
                        if (c) return c.call(e) == c.call(t)
                }
                return !1
            }
        },
        2405: function(e, t) {
            e.exports = function(e) {
                var t = -1,
                    r = Array(e.size);
                return e.forEach((function(e, n) {
                    r[++t] = [n, e]
                })), r
            }
        },
        2406: function(e, t) {
            e.exports = function(e) {
                var t = -1,
                    r = Array(e.size);
                return e.forEach((function(e) {
                    r[++t] = e
                })), r
            }
        },
        2407: function(e, t, r) {
            var n = r(2235),
                o = Object.prototype.hasOwnProperty;
            e.exports = function(e, t, r, a, i, l) {
                var s = 1 & r,
                    u = n(e),
                    c = u.length;
                if (c != n(t).length && !s) return !1;
                for (var p = c; p--;) {
                    var f = u[p];
                    if (!(s ? f in t : o.call(t, f))) return !1
                }
                var h = l.get(e),
                    d = l.get(t);
                if (h && d) return h == t && d == e;
                var b = !0;
                l.set(e, t), l.set(t, e);
                for (var v = s; ++p < c;) {
                    var g = e[f = u[p]],
                        y = t[f];
                    if (a) var x = s ? a(y, g, f, t, e, l) : a(g, y, f, e, t, l);
                    if (!(void 0 === x ? g === y || i(g, y, r, a, l) : x)) {
                        b = !1;
                        break
                    }
                    v || (v = "constructor" == f)
                }
                if (b && !v) {
                    var m = e.constructor,
                        w = t.constructor;
                    m == w || !("constructor" in e) || !("constructor" in t) || "function" == typeof m && m instanceof m && "function" == typeof w && w instanceof w || (b = !1)
                }
                return l.delete(e), l.delete(t), b
            }
        },
        2408: function(e, t) {
            e.exports = function(e, t) {
                for (var r = -1, n = null == e ? 0 : e.length, o = 0, a = []; ++r < n;) {
                    var i = e[r];
                    t(i, r, e) && (a[o++] = i)
                }
                return a
            }
        },
        2409: function(e, t, r) {
            var n = r(1977)(r(1776), "DataView");
            e.exports = n
        },
        2410: function(e, t, r) {
            var n = r(1977)(r(1776), "Promise");
            e.exports = n
        },
        2411: function(e, t, r) {
            var n = r(1977)(r(1776), "Set");
            e.exports = n
        },
        2412: function(e, t, r) {
            var n = r(1977)(r(1776), "WeakMap");
            e.exports = n
        },
        2413: function(e, t, r) {
            var n = r(2239),
                o = r(2036);
            e.exports = function(e) {
                for (var t = o(e), r = t.length; r--;) {
                    var a = t[r],
                        i = e[a];
                    t[r] = [a, i, n(i)]
                }
                return t
            }
        },
        2414: function(e, t, r) {
            var n = r(2232),
                o = r(2415),
                a = r(2421),
                i = r(2131),
                l = r(2239),
                s = r(2240),
                u = r(2081);
            e.exports = function(e, t) {
                return i(e) && l(t) ? s(u(e), t) : function(r) {
                    var i = o(r, e);
                    return void 0 === i && i === t ? a(r, e) : n(t, i, 3)
                }
            }
        },
        2415: function(e, t, r) {
            var n = r(2241);
            e.exports = function(e, t, r) {
                var o = null == e ? void 0 : n(e, t);
                return void 0 === o ? r : o
            }
        },
        2416: function(e, t, r) {
            var n = r(2417),
                o = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
                a = /\\(\\)?/g,
                i = n((function(e) {
                    var t = [];
                    return 46 === e.charCodeAt(0) && t.push(""), e.replace(o, (function(e, r, n, o) {
                        t.push(n ? o.replace(a, "$1") : r || e)
                    })), t
                }));
            e.exports = i
        },
        2417: function(e, t, r) {
            var n = r(2418);
            e.exports = function(e) {
                var t = n(e, (function(e) {
                        return 500 === r.size && r.clear(), e
                    })),
                    r = t.cache;
                return t
            }
        },
        2418: function(e, t, r) {
            var n = r(2129);

            function o(e, t) {
                if ("function" != typeof e || null != t && "function" != typeof t) throw new TypeError("Expected a function");
                var r = function() {
                    var n = arguments,
                        o = t ? t.apply(this, n) : n[0],
                        a = r.cache;
                    if (a.has(o)) return a.get(o);
                    var i = e.apply(this, n);
                    return r.cache = a.set(o, i) || a, i
                };
                return r.cache = new(o.Cache || n), r
            }
            o.Cache = n, e.exports = o
        },
        2419: function(e, t, r) {
            var n = r(2420);
            e.exports = function(e) {
                return null == e ? "" : n(e)
            }
        },
        2420: function(e, t, r) {
            var n = r(2022),
                o = r(2230),
                a = r(1767),
                i = r(2070),
                l = n ? n.prototype : void 0,
                s = l ? l.toString : void 0;
            e.exports = function e(t) {
                if ("string" == typeof t) return t;
                if (a(t)) return o(t, e) + "";
                if (i(t)) return s ? s.call(t) : "";
                var r = t + "";
                return "0" == r && 1 / t == -1 / 0 ? "-0" : r
            }
        },
        2421: function(e, t, r) {
            var n = r(2422),
                o = r(2423);
            e.exports = function(e, t) {
                return null != e && o(e, t, n)
            }
        },
        2422: function(e, t) {
            e.exports = function(e, t) {
                return null != e && t in Object(e)
            }
        },
        2423: function(e, t, r) {
            var n = r(2242),
                o = r(2118),
                a = r(1767),
                i = r(2119),
                l = r(2121),
                s = r(2081);
            e.exports = function(e, t, r) {
                for (var u = -1, c = (t = n(t, e)).length, p = !1; ++u < c;) {
                    var f = s(t[u]);
                    if (!(p = null != e && r(e, f))) break;
                    e = e[f]
                }
                return p || ++u != c ? p : !!(c = null == e ? 0 : e.length) && l(c) && i(f, c) && (a(e) || o(e))
            }
        },
        2424: function(e, t, r) {
            var n = r(2425),
                o = r(2426),
                a = r(2131),
                i = r(2081);
            e.exports = function(e) {
                return a(e) ? n(i(e)) : o(e)
            }
        },
        2425: function(e, t) {
            e.exports = function(e) {
                return function(t) {
                    return null == t ? void 0 : t[e]
                }
            }
        },
        2426: function(e, t, r) {
            var n = r(2241);
            e.exports = function(e) {
                return function(t) {
                    return n(t, e)
                }
            }
        },
        2427: function(e, t, r) {
            var n = r(2222),
                o = r(2002);
            e.exports = function(e, t) {
                var r = -1,
                    a = o(e) ? Array(e.length) : [];
                return n(e, (function(e, n, o) {
                    a[++r] = t(e, n, o)
                })), a
            }
        },
        2428: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.mergeClasses = void 0;
            var n = i(r(2126)),
                o = i(r(2429)),
                a = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                };

            function i(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            var l = t.mergeClasses = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                    r = e.default && (0, o.default)(e.default) || {};
                return t.map((function(t) {
                    var o = e[t];
                    return o && (0, n.default)(o, (function(e, t) {
                        r[t] || (r[t] = {}), r[t] = a({}, r[t], o[t])
                    })), t
                })), r
            };
            t.default = l
        },
        2429: function(e, t, r) {
            var n = r(2430);
            e.exports = function(e) {
                return n(e, 5)
            }
        },
        2430: function(e, t, r) {
            var n = r(2075),
                o = r(2221),
                a = r(2243),
                i = r(2431),
                l = r(2432),
                s = r(2245),
                u = r(2246),
                c = r(2435),
                p = r(2436),
                f = r(2235),
                h = r(2437),
                d = r(2080),
                b = r(2438),
                v = r(2439),
                g = r(2249),
                y = r(1767),
                x = r(2073),
                m = r(2444),
                w = r(1763),
                _ = r(2446),
                E = r(2036),
                j = r(2039),
                O = {};
            O["[object Arguments]"] = O["[object Array]"] = O["[object ArrayBuffer]"] = O["[object DataView]"] = O["[object Boolean]"] = O["[object Date]"] = O["[object Float32Array]"] = O["[object Float64Array]"] = O["[object Int8Array]"] = O["[object Int16Array]"] = O["[object Int32Array]"] = O["[object Map]"] = O["[object Number]"] = O["[object Object]"] = O["[object RegExp]"] = O["[object Set]"] = O["[object String]"] = O["[object Symbol]"] = O["[object Uint8Array]"] = O["[object Uint8ClampedArray]"] = O["[object Uint16Array]"] = O["[object Uint32Array]"] = !0, O["[object Error]"] = O["[object Function]"] = O["[object WeakMap]"] = !1, e.exports = function e(t, r, C, S, k, A) {
                var R, P = 1 & r,
                    M = 2 & r,
                    F = 4 & r;
                if (C && (R = k ? C(t, S, k, A) : C(t)), void 0 !== R) return R;
                if (!w(t)) return t;
                var B = y(t);
                if (B) {
                    if (R = b(t), !P) return u(t, R)
                } else {
                    var T = d(t),
                        z = "[object Function]" == T || "[object GeneratorFunction]" == T;
                    if (x(t)) return s(t, P);
                    if ("[object Object]" == T || "[object Arguments]" == T || z && !k) {
                        if (R = M || z ? {} : g(t), !P) return M ? p(t, l(R, t)) : c(t, i(R, t))
                    } else {
                        if (!O[T]) return k ? t : {};
                        R = v(t, T, P)
                    }
                }
                A || (A = new n);
                var D = A.get(t);
                if (D) return D;
                A.set(t, R), _(t) ? t.forEach((function(n) {
                    R.add(e(n, r, C, n, t, A))
                })) : m(t) && t.forEach((function(n, o) {
                    R.set(o, e(n, r, C, o, t, A))
                }));
                var L = B ? void 0 : (F ? M ? h : f : M ? j : E)(t);
                return o(L || t, (function(n, o) {
                    L && (n = t[o = n]), a(R, o, e(n, r, C, o, t, A))
                })), R
            }
        },
        2431: function(e, t, r) {
            var n = r(2038),
                o = r(2036);
            e.exports = function(e, t) {
                return e && n(t, o(t), e)
            }
        },
        2432: function(e, t, r) {
            var n = r(2038),
                o = r(2039);
            e.exports = function(e, t) {
                return e && n(t, o(t), e)
            }
        },
        2433: function(e, t, r) {
            var n = r(1763),
                o = r(2124),
                a = r(2434),
                i = Object.prototype.hasOwnProperty;
            e.exports = function(e) {
                if (!n(e)) return a(e);
                var t = o(e),
                    r = [];
                for (var l in e)("constructor" != l || !t && i.call(e, l)) && r.push(l);
                return r
            }
        },
        2434: function(e, t) {
            e.exports = function(e) {
                var t = [];
                if (null != e)
                    for (var r in Object(e)) t.push(r);
                return t
            }
        },
        2435: function(e, t, r) {
            var n = r(2038),
                o = r(2130);
            e.exports = function(e, t) {
                return n(e, o(e), t)
            }
        },
        2436: function(e, t, r) {
            var n = r(2038),
                o = r(2247);
            e.exports = function(e, t) {
                return n(e, o(e), t)
            }
        },
        2437: function(e, t, r) {
            var n = r(2236),
                o = r(2247),
                a = r(2039);
            e.exports = function(e) {
                return n(e, a, o)
            }
        },
        2438: function(e, t) {
            var r = Object.prototype.hasOwnProperty;
            e.exports = function(e) {
                var t = e.length,
                    n = new e.constructor(t);
                return t && "string" == typeof e[0] && r.call(e, "index") && (n.index = e.index, n.input = e.input), n
            }
        },
        2439: function(e, t, r) {
            var n = r(2133),
                o = r(2440),
                a = r(2441),
                i = r(2442),
                l = r(2248);
            e.exports = function(e, t, r) {
                var s = e.constructor;
                switch (t) {
                    case "[object ArrayBuffer]":
                        return n(e);
                    case "[object Boolean]":
                    case "[object Date]":
                        return new s(+e);
                    case "[object DataView]":
                        return o(e, r);
                    case "[object Float32Array]":
                    case "[object Float64Array]":
                    case "[object Int8Array]":
                    case "[object Int16Array]":
                    case "[object Int32Array]":
                    case "[object Uint8Array]":
                    case "[object Uint8ClampedArray]":
                    case "[object Uint16Array]":
                    case "[object Uint32Array]":
                        return l(e, r);
                    case "[object Map]":
                        return new s;
                    case "[object Number]":
                    case "[object String]":
                        return new s(e);
                    case "[object RegExp]":
                        return a(e);
                    case "[object Set]":
                        return new s;
                    case "[object Symbol]":
                        return i(e)
                }
            }
        },
        2440: function(e, t, r) {
            var n = r(2133);
            e.exports = function(e, t) {
                var r = t ? n(e.buffer) : e.buffer;
                return new e.constructor(r, e.byteOffset, e.byteLength)
            }
        },
        2441: function(e, t) {
            var r = /\w*$/;
            e.exports = function(e) {
                var t = new e.constructor(e.source, r.exec(e));
                return t.lastIndex = e.lastIndex, t
            }
        },
        2442: function(e, t, r) {
            var n = r(2022),
                o = n ? n.prototype : void 0,
                a = o ? o.valueOf : void 0;
            e.exports = function(e) {
                return a ? Object(a.call(e)) : {}
            }
        },
        2443: function(e, t, r) {
            var n = r(1763),
                o = Object.create,
                a = function() {
                    function e() {}
                    return function(t) {
                        if (!n(t)) return {};
                        if (o) return o(t);
                        e.prototype = t;
                        var r = new e;
                        return e.prototype = void 0, r
                    }
                }();
            e.exports = a
        },
        2444: function(e, t, r) {
            var n = r(2445),
                o = r(2122),
                a = r(2123),
                i = a && a.isMap,
                l = i ? o(i) : n;
            e.exports = l
        },
        2445: function(e, t, r) {
            var n = r(2080),
                o = r(1785);
            e.exports = function(e) {
                return o(e) && "[object Map]" == n(e)
            }
        },
        2446: function(e, t, r) {
            var n = r(2447),
                o = r(2122),
                a = r(2123),
                i = a && a.isSet,
                l = i ? o(i) : n;
            e.exports = l
        },
        2447: function(e, t, r) {
            var n = r(2080),
                o = r(1785);
            e.exports = function(e) {
                return o(e) && "[object Set]" == n(e)
            }
        },
        2448: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.autoprefix = void 0;
            var n, o = r(2126),
                a = (n = o) && n.__esModule ? n : {
                    default: n
                },
                i = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                };
            var l = {
                    borderRadius: function(e) {
                        return {
                            msBorderRadius: e,
                            MozBorderRadius: e,
                            OBorderRadius: e,
                            WebkitBorderRadius: e,
                            borderRadius: e
                        }
                    },
                    boxShadow: function(e) {
                        return {
                            msBoxShadow: e,
                            MozBoxShadow: e,
                            OBoxShadow: e,
                            WebkitBoxShadow: e,
                            boxShadow: e
                        }
                    },
                    userSelect: function(e) {
                        return {
                            WebkitTouchCallout: e,
                            KhtmlUserSelect: e,
                            MozUserSelect: e,
                            msUserSelect: e,
                            WebkitUserSelect: e,
                            userSelect: e
                        }
                    },
                    flex: function(e) {
                        return {
                            WebkitBoxFlex: e,
                            MozBoxFlex: e,
                            WebkitFlex: e,
                            msFlex: e,
                            flex: e
                        }
                    },
                    flexBasis: function(e) {
                        return {
                            WebkitFlexBasis: e,
                            flexBasis: e
                        }
                    },
                    justifyContent: function(e) {
                        return {
                            WebkitJustifyContent: e,
                            justifyContent: e
                        }
                    },
                    transition: function(e) {
                        return {
                            msTransition: e,
                            MozTransition: e,
                            OTransition: e,
                            WebkitTransition: e,
                            transition: e
                        }
                    },
                    transform: function(e) {
                        return {
                            msTransform: e,
                            MozTransform: e,
                            OTransform: e,
                            WebkitTransform: e,
                            transform: e
                        }
                    },
                    absolute: function(e) {
                        var t = e && e.split(" ");
                        return {
                            position: "absolute",
                            top: t && t[0],
                            right: t && t[1],
                            bottom: t && t[2],
                            left: t && t[3]
                        }
                    },
                    extend: function(e, t) {
                        var r = t[e];
                        return r || {
                            extend: e
                        }
                    }
                },
                s = t.autoprefix = function(e) {
                    var t = {};
                    return (0, a.default)(e, (function(e, r) {
                        var n = {};
                        (0, a.default)(e, (function(e, t) {
                            var r = l[t];
                            r ? n = i({}, n, r(e)) : n[t] = e
                        })), t[r] = n
                    })), t
                };
            t.default = s
        },
        2449: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.hover = void 0;
            var n, o = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                a = r(0),
                i = (n = a) && n.__esModule ? n : {
                    default: n
                };

            function l(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function s(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || "object" != typeof t && "function" != typeof t ? e : t
            }

            function u(e, t) {
                if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                e.prototype = Object.create(t && t.prototype, {
                    constructor: {
                        value: e,
                        enumerable: !1,
                        writable: !0,
                        configurable: !0
                    }
                }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
            }
            var c = t.hover = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "span";
                return function(r) {
                    function n() {
                        var r, a, u;
                        l(this, n);
                        for (var c = arguments.length, p = Array(c), f = 0; f < c; f++) p[f] = arguments[f];
                        return a = u = s(this, (r = n.__proto__ || Object.getPrototypeOf(n)).call.apply(r, [this].concat(p))), u.state = {
                            hover: !1
                        }, u.handleMouseOver = function() {
                            return u.setState({
                                hover: !0
                            })
                        }, u.handleMouseOut = function() {
                            return u.setState({
                                hover: !1
                            })
                        }, u.render = function() {
                            return i.default.createElement(t, {
                                onMouseOver: u.handleMouseOver,
                                onMouseOut: u.handleMouseOut
                            }, i.default.createElement(e, o({}, u.props, u.state)))
                        }, s(u, a)
                    }
                    return u(n, r), n
                }(i.default.Component)
            };
            t.default = c
        },
        2450: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.active = void 0;
            var n, o = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                a = r(0),
                i = (n = a) && n.__esModule ? n : {
                    default: n
                };

            function l(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function s(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || "object" != typeof t && "function" != typeof t ? e : t
            }

            function u(e, t) {
                if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                e.prototype = Object.create(t && t.prototype, {
                    constructor: {
                        value: e,
                        enumerable: !1,
                        writable: !0,
                        configurable: !0
                    }
                }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
            }
            var c = t.active = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "span";
                return function(r) {
                    function n() {
                        var r, a, u;
                        l(this, n);
                        for (var c = arguments.length, p = Array(c), f = 0; f < c; f++) p[f] = arguments[f];
                        return a = u = s(this, (r = n.__proto__ || Object.getPrototypeOf(n)).call.apply(r, [this].concat(p))), u.state = {
                            active: !1
                        }, u.handleMouseDown = function() {
                            return u.setState({
                                active: !0
                            })
                        }, u.handleMouseUp = function() {
                            return u.setState({
                                active: !1
                            })
                        }, u.render = function() {
                            return i.default.createElement(t, {
                                onMouseDown: u.handleMouseDown,
                                onMouseUp: u.handleMouseUp
                            }, i.default.createElement(e, o({}, u.props, u.state)))
                        }, s(u, a)
                    }
                    return u(n, r), n
                }(i.default.Component)
            };
            t.default = c
        },
        2451: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            t.default = function(e, t) {
                var r = {},
                    n = function(e) {
                        var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                        r[e] = t
                    };
                return 0 === e && n("first-child"), e === t - 1 && n("last-child"), (0 === e || e % 2 == 0) && n("even"), 1 === Math.abs(e % 2) && n("odd"), n("nth-child", e), r
            }
        },
        2452: function(e, t, r) {
            "use strict";
            t.a = function() {
                return !1
            }
        },
        2453: function(e, t, r) {
            "use strict";
            (function(e) {
                var n = r(2250),
                    o = "object" == typeof exports && exports && !exports.nodeType && exports,
                    a = o && "object" == typeof e && e && !e.nodeType && e,
                    i = a && a.exports === o && n.a.process,
                    l = function() {
                        try {
                            var e = a && a.require && a.require("util").types;
                            return e || i && i.binding && i.binding("util")
                        } catch (e) {}
                    }();
                t.a = l
            }).call(this, r(2135)(e))
        },
        2454: function(e, t, r) {
            "use strict";
            (function(e) {
                var n = r(1778),
                    o = "object" == typeof exports && exports && !exports.nodeType && exports,
                    a = o && "object" == typeof e && e && !e.nodeType && e,
                    i = a && a.exports === o ? n.a.Buffer : void 0,
                    l = i ? i.allocUnsafe : void 0;
                t.a = function(e, t) {
                    if (t) return e.slice();
                    var r = e.length,
                        n = l ? l(r) : new e.constructor(r);
                    return e.copy(n), n
                }
            }).call(this, r(2135)(e))
        },
        2455: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var n, o = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                a = r(0),
                i = (n = a) && n.__esModule ? n : {
                    default: n
                };
            t.default = function(e) {
                var t = e.fill,
                    r = void 0 === t ? "currentColor" : t,
                    n = e.width,
                    a = void 0 === n ? 24 : n,
                    l = e.height,
                    s = void 0 === l ? 24 : l,
                    u = e.style,
                    c = void 0 === u ? {} : u,
                    p = function(e, t) {
                        var r = {};
                        for (var n in e) t.indexOf(n) >= 0 || Object.prototype.hasOwnProperty.call(e, n) && (r[n] = e[n]);
                        return r
                    }(e, ["fill", "width", "height", "style"]);
                return i.default.createElement("svg", o({
                    viewBox: "0 0 24 24",
                    style: o({
                        fill: r,
                        width: a,
                        height: s
                    }, c)
                }, p), i.default.createElement("path", {
                    d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
                }))
            }
        },
        2456: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var n, o = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                a = r(0),
                i = (n = a) && n.__esModule ? n : {
                    default: n
                };
            t.default = function(e) {
                var t = e.fill,
                    r = void 0 === t ? "currentColor" : t,
                    n = e.width,
                    a = void 0 === n ? 24 : n,
                    l = e.height,
                    s = void 0 === l ? 24 : l,
                    u = e.style,
                    c = void 0 === u ? {} : u,
                    p = function(e, t) {
                        var r = {};
                        for (var n in e) t.indexOf(n) >= 0 || Object.prototype.hasOwnProperty.call(e, n) && (r[n] = e[n]);
                        return r
                    }(e, ["fill", "width", "height", "style"]);
                return i.default.createElement("svg", o({
                    viewBox: "0 0 24 24",
                    style: o({
                        fill: r,
                        width: a,
                        height: s
                    }, c)
                }, p), i.default.createElement("path", {
                    d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"
                }))
            }
        },
        2457: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var n = r(2458);
            Object.defineProperty(t, "Alpha", {
                enumerable: !0,
                get: function() {
                    return p(n).default
                }
            });
            var o = r(2136);
            Object.defineProperty(t, "Checkboard", {
                enumerable: !0,
                get: function() {
                    return p(o).default
                }
            });
            var a = r(2461);
            Object.defineProperty(t, "EditableInput", {
                enumerable: !0,
                get: function() {
                    return p(a).default
                }
            });
            var i = r(2462);
            Object.defineProperty(t, "Hue", {
                enumerable: !0,
                get: function() {
                    return p(i).default
                }
            });
            var l = r(2464);
            Object.defineProperty(t, "Raised", {
                enumerable: !0,
                get: function() {
                    return p(l).default
                }
            });
            var s = r(2479);
            Object.defineProperty(t, "Saturation", {
                enumerable: !0,
                get: function() {
                    return p(s).default
                }
            });
            var u = r(2481);
            Object.defineProperty(t, "ColorWrap", {
                enumerable: !0,
                get: function() {
                    return p(u).default
                }
            });
            var c = r(2482);

            function p(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            Object.defineProperty(t, "Swatch", {
                enumerable: !0,
                get: function() {
                    return p(c).default
                }
            })
        },
        2458: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Alpha = void 0;
            var n = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                o = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }(),
                a = r(0),
                i = c(a),
                l = c(r(1710)),
                s = function(e) {
                    if (e && e.__esModule) return e;
                    var t = {};
                    if (null != e)
                        for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                    return t.default = e, t
                }(r(2459)),
                u = c(r(2136));

            function c(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }

            function p(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function f(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || "object" != typeof t && "function" != typeof t ? e : t
            }
            var h = t.Alpha = function(e) {
                function t() {
                    var e, r, n;
                    p(this, t);
                    for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
                    return r = n = f(this, (e = t.__proto__ || Object.getPrototypeOf(t)).call.apply(e, [this].concat(a))), n.handleChange = function(e) {
                        var t = s.calculateChange(e, n.props.hsl, n.props.direction, n.props.a, n.container);
                        t && "function" == typeof n.props.onChange && n.props.onChange(t, e)
                    }, n.handleMouseDown = function(e) {
                        n.handleChange(e), window.addEventListener("mousemove", n.handleChange), window.addEventListener("mouseup", n.handleMouseUp)
                    }, n.handleMouseUp = function() {
                        n.unbindEventListeners()
                    }, n.unbindEventListeners = function() {
                        window.removeEventListener("mousemove", n.handleChange), window.removeEventListener("mouseup", n.handleMouseUp)
                    }, f(n, r)
                }
                return function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                }(t, e), o(t, [{
                    key: "componentWillUnmount",
                    value: function() {
                        this.unbindEventListeners()
                    }
                }, {
                    key: "render",
                    value: function() {
                        var e = this,
                            t = this.props.rgb,
                            r = (0, l.default)({
                                default: {
                                    alpha: {
                                        absolute: "0px 0px 0px 0px",
                                        borderRadius: this.props.radius
                                    },
                                    checkboard: {
                                        absolute: "0px 0px 0px 0px",
                                        overflow: "hidden",
                                        borderRadius: this.props.radius
                                    },
                                    gradient: {
                                        absolute: "0px 0px 0px 0px",
                                        background: "linear-gradient(to right, rgba(" + t.r + "," + t.g + "," + t.b + ", 0) 0%,\n           rgba(" + t.r + "," + t.g + "," + t.b + ", 1) 100%)",
                                        boxShadow: this.props.shadow,
                                        borderRadius: this.props.radius
                                    },
                                    container: {
                                        position: "relative",
                                        height: "100%",
                                        margin: "0 3px"
                                    },
                                    pointer: {
                                        position: "absolute",
                                        left: 100 * t.a + "%"
                                    },
                                    slider: {
                                        width: "4px",
                                        borderRadius: "1px",
                                        height: "8px",
                                        boxShadow: "0 0 2px rgba(0, 0, 0, .6)",
                                        background: "#fff",
                                        marginTop: "1px",
                                        transform: "translateX(-2px)"
                                    }
                                },
                                vertical: {
                                    gradient: {
                                        background: "linear-gradient(to bottom, rgba(" + t.r + "," + t.g + "," + t.b + ", 0) 0%,\n           rgba(" + t.r + "," + t.g + "," + t.b + ", 1) 100%)"
                                    },
                                    pointer: {
                                        left: 0,
                                        top: 100 * t.a + "%"
                                    }
                                },
                                overwrite: n({}, this.props.style)
                            }, {
                                vertical: "vertical" === this.props.direction,
                                overwrite: !0
                            });
                        return i.default.createElement("div", {
                            style: r.alpha
                        }, i.default.createElement("div", {
                            style: r.checkboard
                        }, i.default.createElement(u.default, {
                            renderers: this.props.renderers
                        })), i.default.createElement("div", {
                            style: r.gradient
                        }), i.default.createElement("div", {
                            style: r.container,
                            ref: function(t) {
                                return e.container = t
                            },
                            onMouseDown: this.handleMouseDown,
                            onTouchMove: this.handleChange,
                            onTouchStart: this.handleChange
                        }, i.default.createElement("div", {
                            style: r.pointer
                        }, this.props.pointer ? i.default.createElement(this.props.pointer, this.props) : i.default.createElement("div", {
                            style: r.slider
                        }))))
                    }
                }]), t
            }(a.PureComponent || a.Component);
            t.default = h
        },
        2459: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            t.calculateChange = function(e, t, r, n, o) {
                var a = o.clientWidth,
                    i = o.clientHeight,
                    l = "number" == typeof e.pageX ? e.pageX : e.touches[0].pageX,
                    s = "number" == typeof e.pageY ? e.pageY : e.touches[0].pageY,
                    u = l - (o.getBoundingClientRect().left + window.pageXOffset),
                    c = s - (o.getBoundingClientRect().top + window.pageYOffset);
                if ("vertical" === r) {
                    var p = void 0;
                    if (p = c < 0 ? 0 : c > i ? 1 : Math.round(100 * c / i) / 100, t.a !== p) return {
                        h: t.h,
                        s: t.s,
                        l: t.l,
                        a: p,
                        source: "rgb"
                    }
                } else {
                    var f = void 0;
                    if (n !== (f = u < 0 ? 0 : u > a ? 1 : Math.round(100 * u / a) / 100)) return {
                        h: t.h,
                        s: t.s,
                        l: t.l,
                        a: f,
                        source: "rgb"
                    }
                }
                return null
            }
        },
        2460: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var n = {},
                o = t.render = function(e, t, r, n) {
                    if ("undefined" == typeof document && !n) return null;
                    var o = n ? new n : document.createElement("canvas");
                    o.width = 2 * r, o.height = 2 * r;
                    var a = o.getContext("2d");
                    return a ? (a.fillStyle = e, a.fillRect(0, 0, o.width, o.height), a.fillStyle = t, a.fillRect(0, 0, r, r), a.translate(r, r), a.fillRect(0, 0, r, r), o.toDataURL()) : null
                };
            t.get = function(e, t, r, a) {
                var i = e + "-" + t + "-" + r + (a ? "-server" : "");
                if (n[i]) return n[i];
                var l = o(e, t, r, a);
                return n[i] = l, l
            }
        },
        2461: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.EditableInput = void 0;
            var n = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }(),
                o = r(0),
                a = l(o),
                i = l(r(1710));

            function l(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            var s = [38, 40],
                u = 1,
                c = t.EditableInput = function(e) {
                    function t(e) {
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, t);
                        var r = function(e, t) {
                            if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                            return !t || "object" != typeof t && "function" != typeof t ? e : t
                        }(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
                        return r.handleBlur = function() {
                            r.state.blurValue && r.setState({
                                value: r.state.blurValue,
                                blurValue: null
                            })
                        }, r.handleChange = function(e) {
                            r.setUpdatedValue(e.target.value, e)
                        }, r.handleKeyDown = function(e) {
                            var t, n = function(e) {
                                return Number(String(e).replace(/%/g, ""))
                            }(e.target.value);
                            if (!isNaN(n) && (t = e.keyCode, s.indexOf(t) > -1)) {
                                var o = r.getArrowOffset(),
                                    a = 38 === e.keyCode ? n + o : n - o;
                                r.setUpdatedValue(a, e)
                            }
                        }, r.handleDrag = function(e) {
                            if (r.props.dragLabel) {
                                var t = Math.round(r.props.value + e.movementX);
                                t >= 0 && t <= r.props.dragMax && r.props.onChange && r.props.onChange(r.getValueObjectWithLabel(t), e)
                            }
                        }, r.handleMouseDown = function(e) {
                            r.props.dragLabel && (e.preventDefault(), r.handleDrag(e), window.addEventListener("mousemove", r.handleDrag), window.addEventListener("mouseup", r.handleMouseUp))
                        }, r.handleMouseUp = function() {
                            r.unbindEventListeners()
                        }, r.unbindEventListeners = function() {
                            window.removeEventListener("mousemove", r.handleDrag), window.removeEventListener("mouseup", r.handleMouseUp)
                        }, r.state = {
                            value: String(e.value).toUpperCase(),
                            blurValue: String(e.value).toUpperCase()
                        }, r.inputId = "rc-editable-input-" + u++, r
                    }
                    return function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                enumerable: !1,
                                writable: !0,
                                configurable: !0
                            }
                        }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                    }(t, e), n(t, [{
                        key: "componentDidUpdate",
                        value: function(e, t) {
                            this.props.value === this.state.value || e.value === this.props.value && t.value === this.state.value || (this.input === document.activeElement ? this.setState({
                                blurValue: String(this.props.value).toUpperCase()
                            }) : this.setState({
                                value: String(this.props.value).toUpperCase(),
                                blurValue: !this.state.blurValue && String(this.props.value).toUpperCase()
                            }))
                        }
                    }, {
                        key: "componentWillUnmount",
                        value: function() {
                            this.unbindEventListeners()
                        }
                    }, {
                        key: "getValueObjectWithLabel",
                        value: function(e) {
                            return function(e, t, r) {
                                return t in e ? Object.defineProperty(e, t, {
                                    value: r,
                                    enumerable: !0,
                                    configurable: !0,
                                    writable: !0
                                }) : e[t] = r, e
                            }({}, this.props.label, e)
                        }
                    }, {
                        key: "getArrowOffset",
                        value: function() {
                            return this.props.arrowOffset || 1
                        }
                    }, {
                        key: "setUpdatedValue",
                        value: function(e, t) {
                            var r = this.props.label ? this.getValueObjectWithLabel(e) : e;
                            this.props.onChange && this.props.onChange(r, t), this.setState({
                                value: e
                            })
                        }
                    }, {
                        key: "render",
                        value: function() {
                            var e = this,
                                t = (0, i.default)({
                                    default: {
                                        wrap: {
                                            position: "relative"
                                        }
                                    },
                                    "user-override": {
                                        wrap: this.props.style && this.props.style.wrap ? this.props.style.wrap : {},
                                        input: this.props.style && this.props.style.input ? this.props.style.input : {},
                                        label: this.props.style && this.props.style.label ? this.props.style.label : {}
                                    },
                                    "dragLabel-true": {
                                        label: {
                                            cursor: "ew-resize"
                                        }
                                    }
                                }, {
                                    "user-override": !0
                                }, this.props);
                            return a.default.createElement("div", {
                                style: t.wrap
                            }, a.default.createElement("input", {
                                id: this.inputId,
                                style: t.input,
                                ref: function(t) {
                                    return e.input = t
                                },
                                value: this.state.value,
                                onKeyDown: this.handleKeyDown,
                                onChange: this.handleChange,
                                onBlur: this.handleBlur,
                                placeholder: this.props.placeholder,
                                spellCheck: "false"
                            }), this.props.label && !this.props.hideLabel ? a.default.createElement("label", {
                                htmlFor: this.inputId,
                                style: t.label,
                                onMouseDown: this.handleMouseDown
                            }, this.props.label) : null)
                        }
                    }]), t
                }(o.PureComponent || o.Component);
            t.default = c
        },
        2462: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Hue = void 0;
            var n = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }(),
                o = r(0),
                a = s(o),
                i = s(r(1710)),
                l = function(e) {
                    if (e && e.__esModule) return e;
                    var t = {};
                    if (null != e)
                        for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                    return t.default = e, t
                }(r(2463));

            function s(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }

            function u(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function c(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || "object" != typeof t && "function" != typeof t ? e : t
            }
            var p = t.Hue = function(e) {
                function t() {
                    var e, r, n;
                    u(this, t);
                    for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
                    return r = n = c(this, (e = t.__proto__ || Object.getPrototypeOf(t)).call.apply(e, [this].concat(a))), n.handleChange = function(e) {
                        var t = l.calculateChange(e, n.props.direction, n.props.hsl, n.container);
                        t && "function" == typeof n.props.onChange && n.props.onChange(t, e)
                    }, n.handleMouseDown = function(e) {
                        n.handleChange(e), window.addEventListener("mousemove", n.handleChange), window.addEventListener("mouseup", n.handleMouseUp)
                    }, n.handleMouseUp = function() {
                        n.unbindEventListeners()
                    }, c(n, r)
                }
                return function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                }(t, e), n(t, [{
                    key: "componentWillUnmount",
                    value: function() {
                        this.unbindEventListeners()
                    }
                }, {
                    key: "unbindEventListeners",
                    value: function() {
                        window.removeEventListener("mousemove", this.handleChange), window.removeEventListener("mouseup", this.handleMouseUp)
                    }
                }, {
                    key: "render",
                    value: function() {
                        var e = this,
                            t = this.props.direction,
                            r = void 0 === t ? "horizontal" : t,
                            n = (0, i.default)({
                                default: {
                                    hue: {
                                        absolute: "0px 0px 0px 0px",
                                        borderRadius: this.props.radius,
                                        boxShadow: this.props.shadow
                                    },
                                    container: {
                                        padding: "0 2px",
                                        position: "relative",
                                        height: "100%",
                                        borderRadius: this.props.radius
                                    },
                                    pointer: {
                                        position: "absolute",
                                        left: 100 * this.props.hsl.h / 360 + "%"
                                    },
                                    slider: {
                                        marginTop: "1px",
                                        width: "4px",
                                        borderRadius: "1px",
                                        height: "8px",
                                        boxShadow: "0 0 2px rgba(0, 0, 0, .6)",
                                        background: "#fff",
                                        transform: "translateX(-2px)"
                                    }
                                },
                                vertical: {
                                    pointer: {
                                        left: "0px",
                                        top: -100 * this.props.hsl.h / 360 + 100 + "%"
                                    }
                                }
                            }, {
                                vertical: "vertical" === r
                            });
                        return a.default.createElement("div", {
                            style: n.hue
                        }, a.default.createElement("div", {
                            className: "hue-" + r,
                            style: n.container,
                            ref: function(t) {
                                return e.container = t
                            },
                            onMouseDown: this.handleMouseDown,
                            onTouchMove: this.handleChange,
                            onTouchStart: this.handleChange
                        }, a.default.createElement("style", null, "\n            .hue-horizontal {\n              background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0\n                33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);\n              background: -webkit-linear-gradient(to right, #f00 0%, #ff0\n                17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);\n            }\n\n            .hue-vertical {\n              background: linear-gradient(to top, #f00 0%, #ff0 17%, #0f0 33%,\n                #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);\n              background: -webkit-linear-gradient(to top, #f00 0%, #ff0 17%,\n                #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);\n            }\n          "), a.default.createElement("div", {
                            style: n.pointer
                        }, this.props.pointer ? a.default.createElement(this.props.pointer, this.props) : a.default.createElement("div", {
                            style: n.slider
                        }))))
                    }
                }]), t
            }(o.PureComponent || o.Component);
            t.default = p
        },
        2463: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            t.calculateChange = function(e, t, r, n) {
                var o = n.clientWidth,
                    a = n.clientHeight,
                    i = "number" == typeof e.pageX ? e.pageX : e.touches[0].pageX,
                    l = "number" == typeof e.pageY ? e.pageY : e.touches[0].pageY,
                    s = i - (n.getBoundingClientRect().left + window.pageXOffset),
                    u = l - (n.getBoundingClientRect().top + window.pageYOffset);
                if ("vertical" === t) {
                    var c = void 0;
                    if (u < 0) c = 359;
                    else if (u > a) c = 0;
                    else {
                        c = 360 * (-100 * u / a + 100) / 100
                    }
                    if (r.h !== c) return {
                        h: c,
                        s: r.s,
                        l: r.l,
                        a: r.a,
                        source: "hsl"
                    }
                } else {
                    var p = void 0;
                    if (s < 0) p = 0;
                    else if (s > o) p = 359;
                    else {
                        p = 360 * (100 * s / o) / 100
                    }
                    if (r.h !== p) return {
                        h: p,
                        s: r.s,
                        l: r.l,
                        a: r.a,
                        source: "hsl"
                    }
                }
                return null
            }
        },
        2464: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Raised = void 0;
            var n = l(r(0)),
                o = l(r(12)),
                a = l(r(1710)),
                i = l(r(2465));

            function l(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            var s = t.Raised = function(e) {
                var t = e.zDepth,
                    r = e.radius,
                    o = e.background,
                    l = e.children,
                    s = e.styles,
                    u = void 0 === s ? {} : s,
                    c = (0, a.default)((0, i.default)({
                        default: {
                            wrap: {
                                position: "relative",
                                display: "inline-block"
                            },
                            content: {
                                position: "relative"
                            },
                            bg: {
                                absolute: "0px 0px 0px 0px",
                                boxShadow: "0 " + t + "px " + 4 * t + "px rgba(0,0,0,.24)",
                                borderRadius: r,
                                background: o
                            }
                        },
                        "zDepth-0": {
                            bg: {
                                boxShadow: "none"
                            }
                        },
                        "zDepth-1": {
                            bg: {
                                boxShadow: "0 2px 10px rgba(0,0,0,.12), 0 2px 5px rgba(0,0,0,.16)"
                            }
                        },
                        "zDepth-2": {
                            bg: {
                                boxShadow: "0 6px 20px rgba(0,0,0,.19), 0 8px 17px rgba(0,0,0,.2)"
                            }
                        },
                        "zDepth-3": {
                            bg: {
                                boxShadow: "0 17px 50px rgba(0,0,0,.19), 0 12px 15px rgba(0,0,0,.24)"
                            }
                        },
                        "zDepth-4": {
                            bg: {
                                boxShadow: "0 25px 55px rgba(0,0,0,.21), 0 16px 28px rgba(0,0,0,.22)"
                            }
                        },
                        "zDepth-5": {
                            bg: {
                                boxShadow: "0 40px 77px rgba(0,0,0,.22), 0 27px 24px rgba(0,0,0,.2)"
                            }
                        },
                        square: {
                            bg: {
                                borderRadius: "0"
                            }
                        },
                        circle: {
                            bg: {
                                borderRadius: "50%"
                            }
                        }
                    }, u), {
                        "zDepth-1": 1 === t
                    });
                return n.default.createElement("div", {
                    style: c.wrap
                }, n.default.createElement("div", {
                    style: c.bg
                }), n.default.createElement("div", {
                    style: c.content
                }, l))
            };
            s.propTypes = {
                background: o.default.string,
                zDepth: o.default.oneOf([0, 1, 2, 3, 4, 5]),
                radius: o.default.number,
                styles: o.default.object
            }, s.defaultProps = {
                background: "#fff",
                zDepth: 1,
                radius: 2,
                styles: {}
            }, t.default = s
        },
        2465: function(e, t, r) {
            var n = r(2466),
                o = r(2470)((function(e, t, r) {
                    n(e, t, r)
                }));
            e.exports = o
        },
        2466: function(e, t, r) {
            var n = r(2075),
                o = r(2251),
                a = r(2224),
                i = r(2467),
                l = r(1763),
                s = r(2039),
                u = r(2252);
            e.exports = function e(t, r, c, p, f) {
                t !== r && a(r, (function(a, s) {
                    if (f || (f = new n), l(a)) i(t, r, s, c, e, p, f);
                    else {
                        var h = p ? p(u(t, s), a, s + "", t, r, f) : void 0;
                        void 0 === h && (h = a), o(t, s, h)
                    }
                }), s)
            }
        },
        2467: function(e, t, r) {
            var n = r(2251),
                o = r(2245),
                a = r(2248),
                i = r(2246),
                l = r(2249),
                s = r(2118),
                u = r(1767),
                c = r(2468),
                p = r(2073),
                f = r(2125),
                h = r(1763),
                d = r(2229),
                b = r(2120),
                v = r(2252),
                g = r(2469);
            e.exports = function(e, t, r, y, x, m, w) {
                var _ = v(e, r),
                    E = v(t, r),
                    j = w.get(E);
                if (j) n(e, r, j);
                else {
                    var O = m ? m(_, E, r + "", e, t, w) : void 0,
                        C = void 0 === O;
                    if (C) {
                        var S = u(E),
                            k = !S && p(E),
                            A = !S && !k && b(E);
                        O = E, S || k || A ? u(_) ? O = _ : c(_) ? O = i(_) : k ? (C = !1, O = o(E, !0)) : A ? (C = !1, O = a(E, !0)) : O = [] : d(E) || s(E) ? (O = _, s(_) ? O = g(_) : h(_) && !f(_) || (O = l(E))) : C = !1
                    }
                    C && (w.set(E, O), x(O, E, y, m, w), w.delete(E)), n(e, r, O)
                }
            }
        },
        2468: function(e, t, r) {
            var n = r(2002),
                o = r(1785);
            e.exports = function(e) {
                return o(e) && n(e)
            }
        },
        2469: function(e, t, r) {
            var n = r(2038),
                o = r(2039);
            e.exports = function(e) {
                return n(e, o(e))
            }
        },
        2470: function(e, t, r) {
            var n = r(2471),
                o = r(2478);
            e.exports = function(e) {
                return n((function(t, r) {
                    var n = -1,
                        a = r.length,
                        i = a > 1 ? r[a - 1] : void 0,
                        l = a > 2 ? r[2] : void 0;
                    for (i = e.length > 3 && "function" == typeof i ? (a--, i) : void 0, l && o(r[0], r[1], l) && (i = a < 3 ? void 0 : i, a = 1), t = Object(t); ++n < a;) {
                        var s = r[n];
                        s && e(t, s, n, i)
                    }
                    return t
                }))
            }
        },
        2471: function(e, t, r) {
            var n = r(2074),
                o = r(2472),
                a = r(2474);
            e.exports = function(e, t) {
                return a(o(e, t, n), e + "")
            }
        },
        2472: function(e, t, r) {
            var n = r(2473),
                o = Math.max;
            e.exports = function(e, t, r) {
                return t = o(void 0 === t ? e.length - 1 : t, 0),
                    function() {
                        for (var a = arguments, i = -1, l = o(a.length - t, 0), s = Array(l); ++i < l;) s[i] = a[t + i];
                        i = -1;
                        for (var u = Array(t + 1); ++i < t;) u[i] = a[i];
                        return u[t] = r(s), n(e, this, u)
                    }
            }
        },
        2473: function(e, t) {
            e.exports = function(e, t, r) {
                switch (r.length) {
                    case 0:
                        return e.call(t);
                    case 1:
                        return e.call(t, r[0]);
                    case 2:
                        return e.call(t, r[0], r[1]);
                    case 3:
                        return e.call(t, r[0], r[1], r[2])
                }
                return e.apply(t, r)
            }
        },
        2474: function(e, t, r) {
            var n = r(2475),
                o = r(2477)(n);
            e.exports = o
        },
        2475: function(e, t, r) {
            var n = r(2476),
                o = r(2244),
                a = r(2074),
                i = o ? function(e, t) {
                    return o(e, "toString", {
                        configurable: !0,
                        enumerable: !1,
                        value: n(t),
                        writable: !0
                    })
                } : a;
            e.exports = i
        },
        2476: function(e, t) {
            e.exports = function(e) {
                return function() {
                    return e
                }
            }
        },
        2477: function(e, t) {
            var r = Date.now;
            e.exports = function(e) {
                var t = 0,
                    n = 0;
                return function() {
                    var o = r(),
                        a = 16 - (o - n);
                    if (n = o, a > 0) {
                        if (++t >= 800) return arguments[0]
                    } else t = 0;
                    return e.apply(void 0, arguments)
                }
            }
        },
        2478: function(e, t, r) {
            var n = r(2037),
                o = r(2002),
                a = r(2119),
                i = r(1763);
            e.exports = function(e, t, r) {
                if (!i(r)) return !1;
                var l = typeof t;
                return !!("number" == l ? o(r) && a(t, r.length) : "string" == l && t in r) && n(r[t], e)
            }
        },
        2479: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Saturation = void 0;
            var n = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }(),
                o = r(0),
                a = u(o),
                i = u(r(1710)),
                l = u(r(2117)),
                s = function(e) {
                    if (e && e.__esModule) return e;
                    var t = {};
                    if (null != e)
                        for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                    return t.default = e, t
                }(r(2480));

            function u(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            var c = t.Saturation = function(e) {
                function t(e) {
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, t);
                    var r = function(e, t) {
                        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                        return !t || "object" != typeof t && "function" != typeof t ? e : t
                    }(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e));
                    return r.handleChange = function(e) {
                        "function" == typeof r.props.onChange && r.throttle(r.props.onChange, s.calculateChange(e, r.props.hsl, r.container), e)
                    }, r.handleMouseDown = function(e) {
                        r.handleChange(e);
                        var t = r.getContainerRenderWindow();
                        t.addEventListener("mousemove", r.handleChange), t.addEventListener("mouseup", r.handleMouseUp)
                    }, r.handleMouseUp = function() {
                        r.unbindEventListeners()
                    }, r.throttle = (0, l.default)((function(e, t, r) {
                        e(t, r)
                    }), 50), r
                }
                return function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                }(t, e), n(t, [{
                    key: "componentWillUnmount",
                    value: function() {
                        this.throttle.cancel(), this.unbindEventListeners()
                    }
                }, {
                    key: "getContainerRenderWindow",
                    value: function() {
                        for (var e = this.container, t = window; !t.document.contains(e) && t.parent !== t;) t = t.parent;
                        return t
                    }
                }, {
                    key: "unbindEventListeners",
                    value: function() {
                        var e = this.getContainerRenderWindow();
                        e.removeEventListener("mousemove", this.handleChange), e.removeEventListener("mouseup", this.handleMouseUp)
                    }
                }, {
                    key: "render",
                    value: function() {
                        var e = this,
                            t = this.props.style || {},
                            r = t.color,
                            n = t.white,
                            o = t.black,
                            l = t.pointer,
                            s = t.circle,
                            u = (0, i.default)({
                                default: {
                                    color: {
                                        absolute: "0px 0px 0px 0px",
                                        background: "hsl(" + this.props.hsl.h + ",100%, 50%)",
                                        borderRadius: this.props.radius
                                    },
                                    white: {
                                        absolute: "0px 0px 0px 0px",
                                        borderRadius: this.props.radius
                                    },
                                    black: {
                                        absolute: "0px 0px 0px 0px",
                                        boxShadow: this.props.shadow,
                                        borderRadius: this.props.radius
                                    },
                                    pointer: {
                                        position: "absolute",
                                        top: -100 * this.props.hsv.v + 100 + "%",
                                        left: 100 * this.props.hsv.s + "%",
                                        cursor: "default"
                                    },
                                    circle: {
                                        width: "4px",
                                        height: "4px",
                                        boxShadow: "0 0 0 1.5px #fff, inset 0 0 1px 1px rgba(0,0,0,.3),\n            0 0 1px 2px rgba(0,0,0,.4)",
                                        borderRadius: "50%",
                                        cursor: "hand",
                                        transform: "translate(-2px, -2px)"
                                    }
                                },
                                custom: {
                                    color: r,
                                    white: n,
                                    black: o,
                                    pointer: l,
                                    circle: s
                                }
                            }, {
                                custom: !!this.props.style
                            });
                        return a.default.createElement("div", {
                            style: u.color,
                            ref: function(t) {
                                return e.container = t
                            },
                            onMouseDown: this.handleMouseDown,
                            onTouchMove: this.handleChange,
                            onTouchStart: this.handleChange
                        }, a.default.createElement("style", null, "\n          .saturation-white {\n            background: -webkit-linear-gradient(to right, #fff, rgba(255,255,255,0));\n            background: linear-gradient(to right, #fff, rgba(255,255,255,0));\n          }\n          .saturation-black {\n            background: -webkit-linear-gradient(to top, #000, rgba(0,0,0,0));\n            background: linear-gradient(to top, #000, rgba(0,0,0,0));\n          }\n        "), a.default.createElement("div", {
                            style: u.white,
                            className: "saturation-white"
                        }, a.default.createElement("div", {
                            style: u.black,
                            className: "saturation-black"
                        }), a.default.createElement("div", {
                            style: u.pointer
                        }, this.props.pointer ? a.default.createElement(this.props.pointer, this.props) : a.default.createElement("div", {
                            style: u.circle
                        }))))
                    }
                }]), t
            }(o.PureComponent || o.Component);
            t.default = c
        },
        2480: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            t.calculateChange = function(e, t, r) {
                var n = r.getBoundingClientRect(),
                    o = n.width,
                    a = n.height,
                    i = "number" == typeof e.pageX ? e.pageX : e.touches[0].pageX,
                    l = "number" == typeof e.pageY ? e.pageY : e.touches[0].pageY,
                    s = i - (r.getBoundingClientRect().left + window.pageXOffset),
                    u = l - (r.getBoundingClientRect().top + window.pageYOffset);
                s < 0 ? s = 0 : s > o && (s = o), u < 0 ? u = 0 : u > a && (u = a);
                var c = s / o,
                    p = 1 - u / a;
                return {
                    h: t.h,
                    s: c,
                    v: p,
                    a: t.a,
                    source: "hsv"
                }
            }
        },
        2481: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ColorWrap = void 0;
            var n = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                o = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }(),
                a = r(0),
                i = u(a),
                l = u(r(1968)),
                s = function(e) {
                    if (e && e.__esModule) return e;
                    var t = {};
                    if (null != e)
                        for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                    return t.default = e, t
                }(r(2220));

            function u(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            var c = t.ColorWrap = function(e) {
                var t = function(t) {
                    function r(e) {
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, r);
                        var t = function(e, t) {
                            if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                            return !t || "object" != typeof t && "function" != typeof t ? e : t
                        }(this, (r.__proto__ || Object.getPrototypeOf(r)).call(this));
                        return t.handleChange = function(e, r) {
                            if (s.simpleCheckForValidColor(e)) {
                                var n = s.toState(e, e.h || t.state.oldHue);
                                t.setState(n), t.props.onChangeComplete && t.debounce(t.props.onChangeComplete, n, r), t.props.onChange && t.props.onChange(n, r)
                            }
                        }, t.handleSwatchHover = function(e, r) {
                            if (s.simpleCheckForValidColor(e)) {
                                var n = s.toState(e, e.h || t.state.oldHue);
                                t.props.onSwatchHover && t.props.onSwatchHover(n, r)
                            }
                        }, t.state = n({}, s.toState(e.color, 0)), t.debounce = (0, l.default)((function(e, t, r) {
                            e(t, r)
                        }), 100), t
                    }
                    return function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                enumerable: !1,
                                writable: !0,
                                configurable: !0
                            }
                        }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                    }(r, t), o(r, [{
                        key: "render",
                        value: function() {
                            var t = {};
                            return this.props.onSwatchHover && (t.onSwatchHover = this.handleSwatchHover), i.default.createElement(e, n({}, this.props, this.state, {
                                onChange: this.handleChange
                            }, t))
                        }
                    }], [{
                        key: "getDerivedStateFromProps",
                        value: function(e, t) {
                            return n({}, s.toState(e.color, t.oldHue))
                        }
                    }]), r
                }(a.PureComponent || a.Component);
                return t.propTypes = n({}, e.propTypes), t.defaultProps = n({}, e.defaultProps, {
                    color: {
                        h: 250,
                        s: .5,
                        l: .2,
                        a: 1
                    }
                }), t
            };
            t.default = c
        },
        2482: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Swatch = void 0;
            var n = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                o = s(r(0)),
                a = s(r(1710)),
                i = r(2483),
                l = s(r(2136));

            function s(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            }
            var u = t.Swatch = function(e) {
                var t = e.color,
                    r = e.style,
                    i = e.onClick,
                    s = void 0 === i ? function() {} : i,
                    u = e.onHover,
                    c = e.title,
                    p = void 0 === c ? t : c,
                    f = e.children,
                    h = e.focus,
                    d = e.focusStyle,
                    b = void 0 === d ? {} : d,
                    v = "transparent" === t,
                    g = (0, a.default)({
                        default: {
                            swatch: n({
                                background: t,
                                height: "100%",
                                width: "100%",
                                cursor: "pointer",
                                position: "relative",
                                outline: "none"
                            }, r, h ? b : {})
                        }
                    }),
                    y = {};
                return u && (y.onMouseOver = function(e) {
                    return u(t, e)
                }), o.default.createElement("div", n({
                    style: g.swatch,
                    onClick: function(e) {
                        return s(t, e)
                    },
                    title: p,
                    tabIndex: 0,
                    onKeyDown: function(e) {
                        return 13 === e.keyCode && s(t, e)
                    }
                }, y), f, v && o.default.createElement(l.default, {
                    borderRadius: g.swatch.borderRadius,
                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)"
                }))
            };
            t.default = (0, i.handleFocus)(u)
        },
        2483: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.handleFocus = void 0;
            var n, o = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                a = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }(),
                i = r(0),
                l = (n = i) && n.__esModule ? n : {
                    default: n
                };

            function s(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function u(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || "object" != typeof t && "function" != typeof t ? e : t
            }

            function c(e, t) {
                if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                e.prototype = Object.create(t && t.prototype, {
                    constructor: {
                        value: e,
                        enumerable: !1,
                        writable: !0,
                        configurable: !0
                    }
                }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
            }
            t.handleFocus = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "span";
                return function(r) {
                    function n() {
                        var e, t, r;
                        s(this, n);
                        for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
                        return t = r = u(this, (e = n.__proto__ || Object.getPrototypeOf(n)).call.apply(e, [this].concat(a))), r.state = {
                            focus: !1
                        }, r.handleFocus = function() {
                            return r.setState({
                                focus: !0
                            })
                        }, r.handleBlur = function() {
                            return r.setState({
                                focus: !1
                            })
                        }, u(r, t)
                    }
                    return c(n, r), a(n, [{
                        key: "render",
                        value: function() {
                            return l.default.createElement(t, {
                                onFocus: this.handleFocus,
                                onBlur: this.handleBlur
                            }, l.default.createElement(e, o({}, this.props, this.state)))
                        }
                    }]), n
                }(l.default.Component)
            }
        },
        2569: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return Br
            }));
            var n = r(0),
                o = r.n(n),
                a = r(1710),
                i = r.n(a),
                l = function(e, t, r, n, o) {
                    var a = o.clientWidth,
                        i = o.clientHeight,
                        l = "number" == typeof e.pageX ? e.pageX : e.touches[0].pageX,
                        s = "number" == typeof e.pageY ? e.pageY : e.touches[0].pageY,
                        u = l - (o.getBoundingClientRect().left + window.pageXOffset),
                        c = s - (o.getBoundingClientRect().top + window.pageYOffset);
                    if ("vertical" === r) {
                        var p = void 0;
                        if (p = c < 0 ? 0 : c > i ? 1 : Math.round(100 * c / i) / 100, t.a !== p) return {
                            h: t.h,
                            s: t.s,
                            l: t.l,
                            a: p,
                            source: "rgb"
                        }
                    } else {
                        var f = void 0;
                        if (n !== (f = u < 0 ? 0 : u > a ? 1 : Math.round(100 * u / a) / 100)) return {
                            h: t.h,
                            s: t.s,
                            l: t.l,
                            a: f,
                            source: "rgb"
                        }
                    }
                    return null
                },
                s = {},
                u = function(e, t, r, n) {
                    var o = e + "-" + t + "-" + r + (n ? "-server" : "");
                    if (s[o]) return s[o];
                    var a = function(e, t, r, n) {
                        if ("undefined" == typeof document && !n) return null;
                        var o = n ? new n : document.createElement("canvas");
                        o.width = 2 * r, o.height = 2 * r;
                        var a = o.getContext("2d");
                        return a ? (a.fillStyle = e, a.fillRect(0, 0, o.width, o.height), a.fillStyle = t, a.fillRect(0, 0, r, r), a.translate(r, r), a.fillRect(0, 0, r, r), o.toDataURL()) : null
                    }(e, t, r, n);
                    return s[o] = a, a
                },
                c = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                p = function(e) {
                    var t = e.white,
                        r = e.grey,
                        a = e.size,
                        l = e.renderers,
                        s = e.borderRadius,
                        p = e.boxShadow,
                        f = e.children,
                        h = i()({
                            default: {
                                grid: {
                                    borderRadius: s,
                                    boxShadow: p,
                                    absolute: "0px 0px 0px 0px",
                                    background: "url(" + u(t, r, a, l.canvas) + ") center left"
                                }
                            }
                        });
                    return Object(n.isValidElement)(f) ? o.a.cloneElement(f, c({}, f.props, {
                        style: c({}, f.props.style, h.grid)
                    })) : o.a.createElement("div", {
                        style: h.grid
                    })
                };
            p.defaultProps = {
                size: 8,
                white: "transparent",
                grey: "rgba(0,0,0,.08)",
                renderers: {}
            };
            var f = p,
                h = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                d = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }();

            function b(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function v(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || "object" != typeof t && "function" != typeof t ? e : t
            }
            var g = function(e) {
                    function t() {
                        var e, r, n;
                        b(this, t);
                        for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
                        return r = n = v(this, (e = t.__proto__ || Object.getPrototypeOf(t)).call.apply(e, [this].concat(a))), n.handleChange = function(e) {
                            var t = l(e, n.props.hsl, n.props.direction, n.props.a, n.container);
                            t && "function" == typeof n.props.onChange && n.props.onChange(t, e)
                        }, n.handleMouseDown = function(e) {
                            n.handleChange(e), window.addEventListener("mousemove", n.handleChange), window.addEventListener("mouseup", n.handleMouseUp)
                        }, n.handleMouseUp = function() {
                            n.unbindEventListeners()
                        }, n.unbindEventListeners = function() {
                            window.removeEventListener("mousemove", n.handleChange), window.removeEventListener("mouseup", n.handleMouseUp)
                        }, v(n, r)
                    }
                    return function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                enumerable: !1,
                                writable: !0,
                                configurable: !0
                            }
                        }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                    }(t, e), d(t, [{
                        key: "componentWillUnmount",
                        value: function() {
                            this.unbindEventListeners()
                        }
                    }, {
                        key: "render",
                        value: function() {
                            var e = this,
                                t = this.props.rgb,
                                r = i()({
                                    default: {
                                        alpha: {
                                            absolute: "0px 0px 0px 0px",
                                            borderRadius: this.props.radius
                                        },
                                        checkboard: {
                                            absolute: "0px 0px 0px 0px",
                                            overflow: "hidden",
                                            borderRadius: this.props.radius
                                        },
                                        gradient: {
                                            absolute: "0px 0px 0px 0px",
                                            background: "linear-gradient(to right, rgba(" + t.r + "," + t.g + "," + t.b + ", 0) 0%,\n           rgba(" + t.r + "," + t.g + "," + t.b + ", 1) 100%)",
                                            boxShadow: this.props.shadow,
                                            borderRadius: this.props.radius
                                        },
                                        container: {
                                            position: "relative",
                                            height: "100%",
                                            margin: "0 3px"
                                        },
                                        pointer: {
                                            position: "absolute",
                                            left: 100 * t.a + "%"
                                        },
                                        slider: {
                                            width: "4px",
                                            borderRadius: "1px",
                                            height: "8px",
                                            boxShadow: "0 0 2px rgba(0, 0, 0, .6)",
                                            background: "#fff",
                                            marginTop: "1px",
                                            transform: "translateX(-2px)"
                                        }
                                    },
                                    vertical: {
                                        gradient: {
                                            background: "linear-gradient(to bottom, rgba(" + t.r + "," + t.g + "," + t.b + ", 0) 0%,\n           rgba(" + t.r + "," + t.g + "," + t.b + ", 1) 100%)"
                                        },
                                        pointer: {
                                            left: 0,
                                            top: 100 * t.a + "%"
                                        }
                                    },
                                    overwrite: h({}, this.props.style)
                                }, {
                                    vertical: "vertical" === this.props.direction,
                                    overwrite: !0
                                });
                            return o.a.createElement("div", {
                                style: r.alpha
                            }, o.a.createElement("div", {
                                style: r.checkboard
                            }, o.a.createElement(f, {
                                renderers: this.props.renderers
                            })), o.a.createElement("div", {
                                style: r.gradient
                            }), o.a.createElement("div", {
                                style: r.container,
                                ref: function(t) {
                                    return e.container = t
                                },
                                onMouseDown: this.handleMouseDown,
                                onTouchMove: this.handleChange,
                                onTouchStart: this.handleChange
                            }, o.a.createElement("div", {
                                style: r.pointer
                            }, this.props.pointer ? o.a.createElement(this.props.pointer, this.props) : o.a.createElement("div", {
                                style: r.slider
                            }))))
                        }
                    }]), t
                }(n.PureComponent || n.Component),
                y = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }();
            var x = [38, 40],
                m = 1,
                w = function(e) {
                    function t(e) {
                        ! function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, t);
                        var r = function(e, t) {
                            if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                            return !t || "object" != typeof t && "function" != typeof t ? e : t
                        }(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
                        return r.handleBlur = function() {
                            r.state.blurValue && r.setState({
                                value: r.state.blurValue,
                                blurValue: null
                            })
                        }, r.handleChange = function(e) {
                            r.setUpdatedValue(e.target.value, e)
                        }, r.handleKeyDown = function(e) {
                            var t, n = function(e) {
                                return Number(String(e).replace(/%/g, ""))
                            }(e.target.value);
                            if (!isNaN(n) && (t = e.keyCode, x.indexOf(t) > -1)) {
                                var o = r.getArrowOffset(),
                                    a = 38 === e.keyCode ? n + o : n - o;
                                r.setUpdatedValue(a, e)
                            }
                        }, r.handleDrag = function(e) {
                            if (r.props.dragLabel) {
                                var t = Math.round(r.props.value + e.movementX);
                                t >= 0 && t <= r.props.dragMax && r.props.onChange && r.props.onChange(r.getValueObjectWithLabel(t), e)
                            }
                        }, r.handleMouseDown = function(e) {
                            r.props.dragLabel && (e.preventDefault(), r.handleDrag(e), window.addEventListener("mousemove", r.handleDrag), window.addEventListener("mouseup", r.handleMouseUp))
                        }, r.handleMouseUp = function() {
                            r.unbindEventListeners()
                        }, r.unbindEventListeners = function() {
                            window.removeEventListener("mousemove", r.handleDrag), window.removeEventListener("mouseup", r.handleMouseUp)
                        }, r.state = {
                            value: String(e.value).toUpperCase(),
                            blurValue: String(e.value).toUpperCase()
                        }, r.inputId = "rc-editable-input-" + m++, r
                    }
                    return function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                enumerable: !1,
                                writable: !0,
                                configurable: !0
                            }
                        }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                    }(t, e), y(t, [{
                        key: "componentDidUpdate",
                        value: function(e, t) {
                            this.props.value === this.state.value || e.value === this.props.value && t.value === this.state.value || (this.input === document.activeElement ? this.setState({
                                blurValue: String(this.props.value).toUpperCase()
                            }) : this.setState({
                                value: String(this.props.value).toUpperCase(),
                                blurValue: !this.state.blurValue && String(this.props.value).toUpperCase()
                            }))
                        }
                    }, {
                        key: "componentWillUnmount",
                        value: function() {
                            this.unbindEventListeners()
                        }
                    }, {
                        key: "getValueObjectWithLabel",
                        value: function(e) {
                            return function(e, t, r) {
                                return t in e ? Object.defineProperty(e, t, {
                                    value: r,
                                    enumerable: !0,
                                    configurable: !0,
                                    writable: !0
                                }) : e[t] = r, e
                            }({}, this.props.label, e)
                        }
                    }, {
                        key: "getArrowOffset",
                        value: function() {
                            return this.props.arrowOffset || 1
                        }
                    }, {
                        key: "setUpdatedValue",
                        value: function(e, t) {
                            var r = this.props.label ? this.getValueObjectWithLabel(e) : e;
                            this.props.onChange && this.props.onChange(r, t), this.setState({
                                value: e
                            })
                        }
                    }, {
                        key: "render",
                        value: function() {
                            var e = this,
                                t = i()({
                                    default: {
                                        wrap: {
                                            position: "relative"
                                        }
                                    },
                                    "user-override": {
                                        wrap: this.props.style && this.props.style.wrap ? this.props.style.wrap : {},
                                        input: this.props.style && this.props.style.input ? this.props.style.input : {},
                                        label: this.props.style && this.props.style.label ? this.props.style.label : {}
                                    },
                                    "dragLabel-true": {
                                        label: {
                                            cursor: "ew-resize"
                                        }
                                    }
                                }, {
                                    "user-override": !0
                                }, this.props);
                            return o.a.createElement("div", {
                                style: t.wrap
                            }, o.a.createElement("input", {
                                id: this.inputId,
                                style: t.input,
                                ref: function(t) {
                                    return e.input = t
                                },
                                value: this.state.value,
                                onKeyDown: this.handleKeyDown,
                                onChange: this.handleChange,
                                onBlur: this.handleBlur,
                                placeholder: this.props.placeholder,
                                spellCheck: "false"
                            }), this.props.label && !this.props.hideLabel ? o.a.createElement("label", {
                                htmlFor: this.inputId,
                                style: t.label,
                                onMouseDown: this.handleMouseDown
                            }, this.props.label) : null)
                        }
                    }]), t
                }(n.PureComponent || n.Component),
                _ = function(e, t, r, n) {
                    var o = n.clientWidth,
                        a = n.clientHeight,
                        i = "number" == typeof e.pageX ? e.pageX : e.touches[0].pageX,
                        l = "number" == typeof e.pageY ? e.pageY : e.touches[0].pageY,
                        s = i - (n.getBoundingClientRect().left + window.pageXOffset),
                        u = l - (n.getBoundingClientRect().top + window.pageYOffset);
                    if ("vertical" === t) {
                        var c = void 0;
                        if (u < 0) c = 359;
                        else if (u > a) c = 0;
                        else {
                            c = 360 * (-100 * u / a + 100) / 100
                        }
                        if (r.h !== c) return {
                            h: c,
                            s: r.s,
                            l: r.l,
                            a: r.a,
                            source: "hsl"
                        }
                    } else {
                        var p = void 0;
                        if (s < 0) p = 0;
                        else if (s > o) p = 359;
                        else {
                            p = 360 * (100 * s / o) / 100
                        }
                        if (r.h !== p) return {
                            h: p,
                            s: r.s,
                            l: r.l,
                            a: r.a,
                            source: "hsl"
                        }
                    }
                    return null
                },
                E = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }();

            function j(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function O(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || "object" != typeof t && "function" != typeof t ? e : t
            }
            var C = function(e) {
                    function t() {
                        var e, r, n;
                        j(this, t);
                        for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
                        return r = n = O(this, (e = t.__proto__ || Object.getPrototypeOf(t)).call.apply(e, [this].concat(a))), n.handleChange = function(e) {
                            var t = _(e, n.props.direction, n.props.hsl, n.container);
                            t && "function" == typeof n.props.onChange && n.props.onChange(t, e)
                        }, n.handleMouseDown = function(e) {
                            n.handleChange(e), window.addEventListener("mousemove", n.handleChange), window.addEventListener("mouseup", n.handleMouseUp)
                        }, n.handleMouseUp = function() {
                            n.unbindEventListeners()
                        }, O(n, r)
                    }
                    return function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                enumerable: !1,
                                writable: !0,
                                configurable: !0
                            }
                        }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                    }(t, e), E(t, [{
                        key: "componentWillUnmount",
                        value: function() {
                            this.unbindEventListeners()
                        }
                    }, {
                        key: "unbindEventListeners",
                        value: function() {
                            window.removeEventListener("mousemove", this.handleChange), window.removeEventListener("mouseup", this.handleMouseUp)
                        }
                    }, {
                        key: "render",
                        value: function() {
                            var e = this,
                                t = this.props.direction,
                                r = void 0 === t ? "horizontal" : t,
                                n = i()({
                                    default: {
                                        hue: {
                                            absolute: "0px 0px 0px 0px",
                                            borderRadius: this.props.radius,
                                            boxShadow: this.props.shadow
                                        },
                                        container: {
                                            padding: "0 2px",
                                            position: "relative",
                                            height: "100%",
                                            borderRadius: this.props.radius
                                        },
                                        pointer: {
                                            position: "absolute",
                                            left: 100 * this.props.hsl.h / 360 + "%"
                                        },
                                        slider: {
                                            marginTop: "1px",
                                            width: "4px",
                                            borderRadius: "1px",
                                            height: "8px",
                                            boxShadow: "0 0 2px rgba(0, 0, 0, .6)",
                                            background: "#fff",
                                            transform: "translateX(-2px)"
                                        }
                                    },
                                    vertical: {
                                        pointer: {
                                            left: "0px",
                                            top: -100 * this.props.hsl.h / 360 + 100 + "%"
                                        }
                                    }
                                }, {
                                    vertical: "vertical" === r
                                });
                            return o.a.createElement("div", {
                                style: n.hue
                            }, o.a.createElement("div", {
                                className: "hue-" + r,
                                style: n.container,
                                ref: function(t) {
                                    return e.container = t
                                },
                                onMouseDown: this.handleMouseDown,
                                onTouchMove: this.handleChange,
                                onTouchStart: this.handleChange
                            }, o.a.createElement("style", null, "\n            .hue-horizontal {\n              background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0\n                33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);\n              background: -webkit-linear-gradient(to right, #f00 0%, #ff0\n                17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);\n            }\n\n            .hue-vertical {\n              background: linear-gradient(to top, #f00 0%, #ff0 17%, #0f0 33%,\n                #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);\n              background: -webkit-linear-gradient(to top, #f00 0%, #ff0 17%,\n                #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);\n            }\n          "), o.a.createElement("div", {
                                style: n.pointer
                            }, this.props.pointer ? o.a.createElement(this.props.pointer, this.props) : o.a.createElement("div", {
                                style: n.slider
                            }))))
                        }
                    }]), t
                }(n.PureComponent || n.Component),
                S = r(12),
                k = r.n(S);
            var A = function() {
                this.__data__ = [], this.size = 0
            };
            var R = function(e, t) {
                return e === t || e != e && t != t
            };
            var P = function(e, t) {
                    for (var r = e.length; r--;)
                        if (R(e[r][0], t)) return r;
                    return -1
                },
                M = Array.prototype.splice;
            var F = function(e) {
                var t = this.__data__,
                    r = P(t, e);
                return !(r < 0) && (r == t.length - 1 ? t.pop() : M.call(t, r, 1), --this.size, !0)
            };
            var B = function(e) {
                var t = this.__data__,
                    r = P(t, e);
                return r < 0 ? void 0 : t[r][1]
            };
            var T = function(e) {
                return P(this.__data__, e) > -1
            };
            var z = function(e, t) {
                var r = this.__data__,
                    n = P(r, e);
                return n < 0 ? (++this.size, r.push([e, t])) : r[n][1] = t, this
            };

            function D(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var n = e[t];
                    this.set(n[0], n[1])
                }
            }
            D.prototype.clear = A, D.prototype.delete = F, D.prototype.get = B, D.prototype.has = T, D.prototype.set = z;
            var L = D;
            var H = function() {
                this.__data__ = new L, this.size = 0
            };
            var N = function(e) {
                var t = this.__data__,
                    r = t.delete(e);
                return this.size = t.size, r
            };
            var U = function(e) {
                return this.__data__.get(e)
            };
            var W = function(e) {
                    return this.__data__.has(e)
                },
                V = r(1778),
                G = V.a.Symbol,
                I = Object.prototype,
                X = I.hasOwnProperty,
                $ = I.toString,
                Y = G ? G.toStringTag : void 0;
            var q = function(e) {
                    var t = X.call(e, Y),
                        r = e[Y];
                    try {
                        e[Y] = void 0;
                        var n = !0
                    } catch (e) {}
                    var o = $.call(e);
                    return n && (t ? e[Y] = r : delete e[Y]), o
                },
                K = Object.prototype.toString;
            var J = function(e) {
                    return K.call(e)
                },
                Z = G ? G.toStringTag : void 0;
            var Q = function(e) {
                return null == e ? void 0 === e ? "[object Undefined]" : "[object Null]" : Z && Z in Object(e) ? q(e) : J(e)
            };
            var ee = function(e) {
                var t = typeof e;
                return null != e && ("object" == t || "function" == t)
            };
            var te, re = function(e) {
                    if (!ee(e)) return !1;
                    var t = Q(e);
                    return "[object Function]" == t || "[object GeneratorFunction]" == t || "[object AsyncFunction]" == t || "[object Proxy]" == t
                },
                ne = V.a["__core-js_shared__"],
                oe = (te = /[^.]+$/.exec(ne && ne.keys && ne.keys.IE_PROTO || "")) ? "Symbol(src)_1." + te : "";
            var ae = function(e) {
                    return !!oe && oe in e
                },
                ie = Function.prototype.toString;
            var le = function(e) {
                    if (null != e) {
                        try {
                            return ie.call(e)
                        } catch (e) {}
                        try {
                            return e + ""
                        } catch (e) {}
                    }
                    return ""
                },
                se = /^\[object .+?Constructor\]$/,
                ue = Function.prototype,
                ce = Object.prototype,
                pe = ue.toString,
                fe = ce.hasOwnProperty,
                he = RegExp("^" + pe.call(fe).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
            var de = function(e) {
                return !(!ee(e) || ae(e)) && (re(e) ? he : se).test(le(e))
            };
            var be = function(e, t) {
                return null == e ? void 0 : e[t]
            };
            var ve = function(e, t) {
                    var r = be(e, t);
                    return de(r) ? r : void 0
                },
                ge = ve(V.a, "Map"),
                ye = ve(Object, "create");
            var xe = function() {
                this.__data__ = ye ? ye(null) : {}, this.size = 0
            };
            var me = function(e) {
                    var t = this.has(e) && delete this.__data__[e];
                    return this.size -= t ? 1 : 0, t
                },
                we = Object.prototype.hasOwnProperty;
            var _e = function(e) {
                    var t = this.__data__;
                    if (ye) {
                        var r = t[e];
                        return "__lodash_hash_undefined__" === r ? void 0 : r
                    }
                    return we.call(t, e) ? t[e] : void 0
                },
                Ee = Object.prototype.hasOwnProperty;
            var je = function(e) {
                var t = this.__data__;
                return ye ? void 0 !== t[e] : Ee.call(t, e)
            };
            var Oe = function(e, t) {
                var r = this.__data__;
                return this.size += this.has(e) ? 0 : 1, r[e] = ye && void 0 === t ? "__lodash_hash_undefined__" : t, this
            };

            function Ce(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var n = e[t];
                    this.set(n[0], n[1])
                }
            }
            Ce.prototype.clear = xe, Ce.prototype.delete = me, Ce.prototype.get = _e, Ce.prototype.has = je, Ce.prototype.set = Oe;
            var Se = Ce;
            var ke = function() {
                this.size = 0, this.__data__ = {
                    hash: new Se,
                    map: new(ge || L),
                    string: new Se
                }
            };
            var Ae = function(e) {
                var t = typeof e;
                return "string" == t || "number" == t || "symbol" == t || "boolean" == t ? "__proto__" !== e : null === e
            };
            var Re = function(e, t) {
                var r = e.__data__;
                return Ae(t) ? r["string" == typeof t ? "string" : "hash"] : r.map
            };
            var Pe = function(e) {
                var t = Re(this, e).delete(e);
                return this.size -= t ? 1 : 0, t
            };
            var Me = function(e) {
                return Re(this, e).get(e)
            };
            var Fe = function(e) {
                return Re(this, e).has(e)
            };
            var Be = function(e, t) {
                var r = Re(this, e),
                    n = r.size;
                return r.set(e, t), this.size += r.size == n ? 0 : 1, this
            };

            function Te(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.clear(); ++t < r;) {
                    var n = e[t];
                    this.set(n[0], n[1])
                }
            }
            Te.prototype.clear = ke, Te.prototype.delete = Pe, Te.prototype.get = Me, Te.prototype.has = Fe, Te.prototype.set = Be;
            var ze = Te;
            var De = function(e, t) {
                var r = this.__data__;
                if (r instanceof L) {
                    var n = r.__data__;
                    if (!ge || n.length < 199) return n.push([e, t]), this.size = ++r.size, this;
                    r = this.__data__ = new ze(n)
                }
                return r.set(e, t), this.size = r.size, this
            };

            function Le(e) {
                var t = this.__data__ = new L(e);
                this.size = t.size
            }
            Le.prototype.clear = H, Le.prototype.delete = N, Le.prototype.get = U, Le.prototype.has = W, Le.prototype.set = De;
            var He = Le,
                Ne = function() {
                    try {
                        var e = ve(Object, "defineProperty");
                        return e({}, "", {}), e
                    } catch (e) {}
                }();
            var Ue = function(e, t, r) {
                "__proto__" == t && Ne ? Ne(e, t, {
                    configurable: !0,
                    enumerable: !0,
                    value: r,
                    writable: !0
                }) : e[t] = r
            };
            var We = function(e, t, r) {
                (void 0 !== r && !R(e[t], r) || void 0 === r && !(t in e)) && Ue(e, t, r)
            };
            var Ve = function(e) {
                    return function(t, r, n) {
                        for (var o = -1, a = Object(t), i = n(t), l = i.length; l--;) {
                            var s = i[e ? l : ++o];
                            if (!1 === r(a[s], s, a)) break
                        }
                        return t
                    }
                }(),
                Ge = r(2454),
                Ie = V.a.Uint8Array;
            var Xe = function(e) {
                var t = new e.constructor(e.byteLength);
                return new Ie(t).set(new Ie(e)), t
            };
            var $e = function(e, t) {
                var r = t ? Xe(e.buffer) : e.buffer;
                return new e.constructor(r, e.byteOffset, e.length)
            };
            var Ye = function(e, t) {
                    var r = -1,
                        n = e.length;
                    for (t || (t = Array(n)); ++r < n;) t[r] = e[r];
                    return t
                },
                qe = Object.create,
                Ke = function() {
                    function e() {}
                    return function(t) {
                        if (!ee(t)) return {};
                        if (qe) return qe(t);
                        e.prototype = t;
                        var r = new e;
                        return e.prototype = void 0, r
                    }
                }();
            var Je = function(e, t) {
                    return function(r) {
                        return e(t(r))
                    }
                },
                Ze = Je(Object.getPrototypeOf, Object),
                Qe = Object.prototype;
            var et = function(e) {
                var t = e && e.constructor;
                return e === ("function" == typeof t && t.prototype || Qe)
            };
            var tt = function(e) {
                return "function" != typeof e.constructor || et(e) ? {} : Ke(Ze(e))
            };
            var rt = function(e) {
                return null != e && "object" == typeof e
            };
            var nt = function(e) {
                    return rt(e) && "[object Arguments]" == Q(e)
                },
                ot = Object.prototype,
                at = ot.hasOwnProperty,
                it = ot.propertyIsEnumerable,
                lt = nt(function() {
                    return arguments
                }()) ? nt : function(e) {
                    return rt(e) && at.call(e, "callee") && !it.call(e, "callee")
                },
                st = Array.isArray;
            var ut = function(e) {
                return "number" == typeof e && e > -1 && e % 1 == 0 && e <= 9007199254740991
            };
            var ct = function(e) {
                return null != e && ut(e.length) && !re(e)
            };
            var pt = function(e) {
                    return rt(e) && ct(e)
                },
                ft = r(2134),
                ht = Function.prototype,
                dt = Object.prototype,
                bt = ht.toString,
                vt = dt.hasOwnProperty,
                gt = bt.call(Object);
            var yt = function(e) {
                    if (!rt(e) || "[object Object]" != Q(e)) return !1;
                    var t = Ze(e);
                    if (null === t) return !0;
                    var r = vt.call(t, "constructor") && t.constructor;
                    return "function" == typeof r && r instanceof r && bt.call(r) == gt
                },
                xt = {};
            xt["[object Float32Array]"] = xt["[object Float64Array]"] = xt["[object Int8Array]"] = xt["[object Int16Array]"] = xt["[object Int32Array]"] = xt["[object Uint8Array]"] = xt["[object Uint8ClampedArray]"] = xt["[object Uint16Array]"] = xt["[object Uint32Array]"] = !0, xt["[object Arguments]"] = xt["[object Array]"] = xt["[object ArrayBuffer]"] = xt["[object Boolean]"] = xt["[object DataView]"] = xt["[object Date]"] = xt["[object Error]"] = xt["[object Function]"] = xt["[object Map]"] = xt["[object Number]"] = xt["[object Object]"] = xt["[object RegExp]"] = xt["[object Set]"] = xt["[object String]"] = xt["[object WeakMap]"] = !1;
            var mt = function(e) {
                return rt(e) && ut(e.length) && !!xt[Q(e)]
            };
            var wt = function(e) {
                    return function(t) {
                        return e(t)
                    }
                },
                _t = r(2453),
                Et = _t.a && _t.a.isTypedArray,
                jt = Et ? wt(Et) : mt;
            var Ot = function(e, t) {
                    if (("constructor" !== t || "function" != typeof e[t]) && "__proto__" != t) return e[t]
                },
                Ct = Object.prototype.hasOwnProperty;
            var St = function(e, t, r) {
                var n = e[t];
                Ct.call(e, t) && R(n, r) && (void 0 !== r || t in e) || Ue(e, t, r)
            };
            var kt = function(e, t, r, n) {
                var o = !r;
                r || (r = {});
                for (var a = -1, i = t.length; ++a < i;) {
                    var l = t[a],
                        s = n ? n(r[l], e[l], l, r, e) : void 0;
                    void 0 === s && (s = e[l]), o ? Ue(r, l, s) : St(r, l, s)
                }
                return r
            };
            var At = function(e, t) {
                    for (var r = -1, n = Array(e); ++r < e;) n[r] = t(r);
                    return n
                },
                Rt = /^(?:0|[1-9]\d*)$/;
            var Pt = function(e, t) {
                    var r = typeof e;
                    return !!(t = null == t ? 9007199254740991 : t) && ("number" == r || "symbol" != r && Rt.test(e)) && e > -1 && e % 1 == 0 && e < t
                },
                Mt = Object.prototype.hasOwnProperty;
            var Ft = function(e, t) {
                var r = st(e),
                    n = !r && lt(e),
                    o = !r && !n && Object(ft.a)(e),
                    a = !r && !n && !o && jt(e),
                    i = r || n || o || a,
                    l = i ? At(e.length, String) : [],
                    s = l.length;
                for (var u in e) !t && !Mt.call(e, u) || i && ("length" == u || o && ("offset" == u || "parent" == u) || a && ("buffer" == u || "byteLength" == u || "byteOffset" == u) || Pt(u, s)) || l.push(u);
                return l
            };
            var Bt = function(e) {
                    var t = [];
                    if (null != e)
                        for (var r in Object(e)) t.push(r);
                    return t
                },
                Tt = Object.prototype.hasOwnProperty;
            var zt = function(e) {
                if (!ee(e)) return Bt(e);
                var t = et(e),
                    r = [];
                for (var n in e)("constructor" != n || !t && Tt.call(e, n)) && r.push(n);
                return r
            };
            var Dt = function(e) {
                return ct(e) ? Ft(e, !0) : zt(e)
            };
            var Lt = function(e) {
                return kt(e, Dt(e))
            };
            var Ht = function(e, t, r, n, o, a, i) {
                var l = Ot(e, r),
                    s = Ot(t, r),
                    u = i.get(s);
                if (u) We(e, r, u);
                else {
                    var c = a ? a(l, s, r + "", e, t, i) : void 0,
                        p = void 0 === c;
                    if (p) {
                        var f = st(s),
                            h = !f && Object(ft.a)(s),
                            d = !f && !h && jt(s);
                        c = s, f || h || d ? st(l) ? c = l : pt(l) ? c = Ye(l) : h ? (p = !1, c = Object(Ge.a)(s, !0)) : d ? (p = !1, c = $e(s, !0)) : c = [] : yt(s) || lt(s) ? (c = l, lt(l) ? c = Lt(l) : ee(l) && !re(l) || (c = tt(s))) : p = !1
                    }
                    p && (i.set(s, c), o(c, s, n, a, i), i.delete(s)), We(e, r, c)
                }
            };
            var Nt = function e(t, r, n, o, a) {
                t !== r && Ve(r, (function(i, l) {
                    if (a || (a = new He), ee(i)) Ht(t, r, l, n, e, o, a);
                    else {
                        var s = o ? o(Ot(t, l), i, l + "", t, r, a) : void 0;
                        void 0 === s && (s = i), We(t, l, s)
                    }
                }), Dt)
            };
            var Ut = function(e) {
                return e
            };
            var Wt = function(e, t, r) {
                    switch (r.length) {
                        case 0:
                            return e.call(t);
                        case 1:
                            return e.call(t, r[0]);
                        case 2:
                            return e.call(t, r[0], r[1]);
                        case 3:
                            return e.call(t, r[0], r[1], r[2])
                    }
                    return e.apply(t, r)
                },
                Vt = Math.max;
            var Gt = function(e, t, r) {
                return t = Vt(void 0 === t ? e.length - 1 : t, 0),
                    function() {
                        for (var n = arguments, o = -1, a = Vt(n.length - t, 0), i = Array(a); ++o < a;) i[o] = n[t + o];
                        o = -1;
                        for (var l = Array(t + 1); ++o < t;) l[o] = n[o];
                        return l[t] = r(i), Wt(e, this, l)
                    }
            };
            var It = function(e) {
                    return function() {
                        return e
                    }
                },
                Xt = Ne ? function(e, t) {
                    return Ne(e, "toString", {
                        configurable: !0,
                        enumerable: !1,
                        value: It(t),
                        writable: !0
                    })
                } : Ut,
                $t = Date.now;
            var Yt = function(e) {
                var t = 0,
                    r = 0;
                return function() {
                    var n = $t(),
                        o = 16 - (n - r);
                    if (r = n, o > 0) {
                        if (++t >= 800) return arguments[0]
                    } else t = 0;
                    return e.apply(void 0, arguments)
                }
            }(Xt);
            var qt = function(e, t) {
                return Yt(Gt(e, t, Ut), e + "")
            };
            var Kt = function(e, t, r) {
                if (!ee(r)) return !1;
                var n = typeof t;
                return !!("number" == n ? ct(r) && Pt(t, r.length) : "string" == n && t in r) && R(r[t], e)
            };
            var Jt = function(e) {
                    return qt((function(t, r) {
                        var n = -1,
                            o = r.length,
                            a = o > 1 ? r[o - 1] : void 0,
                            i = o > 2 ? r[2] : void 0;
                        for (a = e.length > 3 && "function" == typeof a ? (o--, a) : void 0, i && Kt(r[0], r[1], i) && (a = o < 3 ? void 0 : a, o = 1), t = Object(t); ++n < o;) {
                            var l = r[n];
                            l && e(t, l, n, a)
                        }
                        return t
                    }))
                }((function(e, t, r) {
                    Nt(e, t, r)
                })),
                Zt = function(e) {
                    var t = e.zDepth,
                        r = e.radius,
                        n = e.background,
                        a = e.children,
                        l = e.styles,
                        s = void 0 === l ? {} : l,
                        u = i()(Jt({
                            default: {
                                wrap: {
                                    position: "relative",
                                    display: "inline-block"
                                },
                                content: {
                                    position: "relative"
                                },
                                bg: {
                                    absolute: "0px 0px 0px 0px",
                                    boxShadow: "0 " + t + "px " + 4 * t + "px rgba(0,0,0,.24)",
                                    borderRadius: r,
                                    background: n
                                }
                            },
                            "zDepth-0": {
                                bg: {
                                    boxShadow: "none"
                                }
                            },
                            "zDepth-1": {
                                bg: {
                                    boxShadow: "0 2px 10px rgba(0,0,0,.12), 0 2px 5px rgba(0,0,0,.16)"
                                }
                            },
                            "zDepth-2": {
                                bg: {
                                    boxShadow: "0 6px 20px rgba(0,0,0,.19), 0 8px 17px rgba(0,0,0,.2)"
                                }
                            },
                            "zDepth-3": {
                                bg: {
                                    boxShadow: "0 17px 50px rgba(0,0,0,.19), 0 12px 15px rgba(0,0,0,.24)"
                                }
                            },
                            "zDepth-4": {
                                bg: {
                                    boxShadow: "0 25px 55px rgba(0,0,0,.21), 0 16px 28px rgba(0,0,0,.22)"
                                }
                            },
                            "zDepth-5": {
                                bg: {
                                    boxShadow: "0 40px 77px rgba(0,0,0,.22), 0 27px 24px rgba(0,0,0,.2)"
                                }
                            },
                            square: {
                                bg: {
                                    borderRadius: "0"
                                }
                            },
                            circle: {
                                bg: {
                                    borderRadius: "50%"
                                }
                            }
                        }, s), {
                            "zDepth-1": 1 === t
                        });
                    return o.a.createElement("div", {
                        style: u.wrap
                    }, o.a.createElement("div", {
                        style: u.bg
                    }), o.a.createElement("div", {
                        style: u.content
                    }, a))
                };
            Zt.propTypes = {
                background: k.a.string,
                zDepth: k.a.oneOf([0, 1, 2, 3, 4, 5]),
                radius: k.a.number,
                styles: k.a.object
            }, Zt.defaultProps = {
                background: "#fff",
                zDepth: 1,
                radius: 2,
                styles: {}
            };
            var Qt = Zt,
                er = function() {
                    return V.a.Date.now()
                },
                tr = /\s/;
            var rr = function(e) {
                    for (var t = e.length; t-- && tr.test(e.charAt(t)););
                    return t
                },
                nr = /^\s+/;
            var or = function(e) {
                return e ? e.slice(0, rr(e) + 1).replace(nr, "") : e
            };
            var ar = function(e) {
                    return "symbol" == typeof e || rt(e) && "[object Symbol]" == Q(e)
                },
                ir = /^[-+]0x[0-9a-f]+$/i,
                lr = /^0b[01]+$/i,
                sr = /^0o[0-7]+$/i,
                ur = parseInt;
            var cr = function(e) {
                    if ("number" == typeof e) return e;
                    if (ar(e)) return NaN;
                    if (ee(e)) {
                        var t = "function" == typeof e.valueOf ? e.valueOf() : e;
                        e = ee(t) ? t + "" : t
                    }
                    if ("string" != typeof e) return 0 === e ? e : +e;
                    e = or(e);
                    var r = lr.test(e);
                    return r || sr.test(e) ? ur(e.slice(2), r ? 2 : 8) : ir.test(e) ? NaN : +e
                },
                pr = Math.max,
                fr = Math.min;
            var hr = function(e, t, r) {
                var n, o, a, i, l, s, u = 0,
                    c = !1,
                    p = !1,
                    f = !0;
                if ("function" != typeof e) throw new TypeError("Expected a function");

                function h(t) {
                    var r = n,
                        a = o;
                    return n = o = void 0, u = t, i = e.apply(a, r)
                }

                function d(e) {
                    return u = e, l = setTimeout(v, t), c ? h(e) : i
                }

                function b(e) {
                    var r = e - s;
                    return void 0 === s || r >= t || r < 0 || p && e - u >= a
                }

                function v() {
                    var e = er();
                    if (b(e)) return g(e);
                    l = setTimeout(v, function(e) {
                        var r = t - (e - s);
                        return p ? fr(r, a - (e - u)) : r
                    }(e))
                }

                function g(e) {
                    return l = void 0, f && n ? h(e) : (n = o = void 0, i)
                }

                function y() {
                    var e = er(),
                        r = b(e);
                    if (n = arguments, o = this, s = e, r) {
                        if (void 0 === l) return d(s);
                        if (p) return clearTimeout(l), l = setTimeout(v, t), h(s)
                    }
                    return void 0 === l && (l = setTimeout(v, t)), i
                }
                return t = cr(t) || 0, ee(r) && (c = !!r.leading, a = (p = "maxWait" in r) ? pr(cr(r.maxWait) || 0, t) : a, f = "trailing" in r ? !!r.trailing : f), y.cancel = function() {
                    void 0 !== l && clearTimeout(l), u = 0, n = s = o = l = void 0
                }, y.flush = function() {
                    return void 0 === l ? i : g(er())
                }, y
            };
            var dr = function(e, t, r) {
                    var n = !0,
                        o = !0;
                    if ("function" != typeof e) throw new TypeError("Expected a function");
                    return ee(r) && (n = "leading" in r ? !!r.leading : n, o = "trailing" in r ? !!r.trailing : o), hr(e, t, {
                        leading: n,
                        maxWait: t,
                        trailing: o
                    })
                },
                br = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }();
            var vr = function(e) {
                function t(e) {
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, t);
                    var r = function(e, t) {
                        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                        return !t || "object" != typeof t && "function" != typeof t ? e : t
                    }(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, e));
                    return r.handleChange = function(e) {
                        "function" == typeof r.props.onChange && r.throttle(r.props.onChange, function(e, t, r) {
                            var n = r.getBoundingClientRect(),
                                o = n.width,
                                a = n.height,
                                i = "number" == typeof e.pageX ? e.pageX : e.touches[0].pageX,
                                l = "number" == typeof e.pageY ? e.pageY : e.touches[0].pageY,
                                s = i - (r.getBoundingClientRect().left + window.pageXOffset),
                                u = l - (r.getBoundingClientRect().top + window.pageYOffset);
                            s < 0 ? s = 0 : s > o && (s = o), u < 0 ? u = 0 : u > a && (u = a);
                            var c = s / o,
                                p = 1 - u / a;
                            return {
                                h: t.h,
                                s: c,
                                v: p,
                                a: t.a,
                                source: "hsv"
                            }
                        }(e, r.props.hsl, r.container), e)
                    }, r.handleMouseDown = function(e) {
                        r.handleChange(e);
                        var t = r.getContainerRenderWindow();
                        t.addEventListener("mousemove", r.handleChange), t.addEventListener("mouseup", r.handleMouseUp)
                    }, r.handleMouseUp = function() {
                        r.unbindEventListeners()
                    }, r.throttle = dr((function(e, t, r) {
                        e(t, r)
                    }), 50), r
                }
                return function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                }(t, e), br(t, [{
                    key: "componentWillUnmount",
                    value: function() {
                        this.throttle.cancel(), this.unbindEventListeners()
                    }
                }, {
                    key: "getContainerRenderWindow",
                    value: function() {
                        for (var e = this.container, t = window; !t.document.contains(e) && t.parent !== t;) t = t.parent;
                        return t
                    }
                }, {
                    key: "unbindEventListeners",
                    value: function() {
                        var e = this.getContainerRenderWindow();
                        e.removeEventListener("mousemove", this.handleChange), e.removeEventListener("mouseup", this.handleMouseUp)
                    }
                }, {
                    key: "render",
                    value: function() {
                        var e = this,
                            t = this.props.style || {},
                            r = t.color,
                            n = t.white,
                            a = t.black,
                            l = t.pointer,
                            s = t.circle,
                            u = i()({
                                default: {
                                    color: {
                                        absolute: "0px 0px 0px 0px",
                                        background: "hsl(" + this.props.hsl.h + ",100%, 50%)",
                                        borderRadius: this.props.radius
                                    },
                                    white: {
                                        absolute: "0px 0px 0px 0px",
                                        borderRadius: this.props.radius
                                    },
                                    black: {
                                        absolute: "0px 0px 0px 0px",
                                        boxShadow: this.props.shadow,
                                        borderRadius: this.props.radius
                                    },
                                    pointer: {
                                        position: "absolute",
                                        top: -100 * this.props.hsv.v + 100 + "%",
                                        left: 100 * this.props.hsv.s + "%",
                                        cursor: "default"
                                    },
                                    circle: {
                                        width: "4px",
                                        height: "4px",
                                        boxShadow: "0 0 0 1.5px #fff, inset 0 0 1px 1px rgba(0,0,0,.3),\n            0 0 1px 2px rgba(0,0,0,.4)",
                                        borderRadius: "50%",
                                        cursor: "hand",
                                        transform: "translate(-2px, -2px)"
                                    }
                                },
                                custom: {
                                    color: r,
                                    white: n,
                                    black: a,
                                    pointer: l,
                                    circle: s
                                }
                            }, {
                                custom: !!this.props.style
                            });
                        return o.a.createElement("div", {
                            style: u.color,
                            ref: function(t) {
                                return e.container = t
                            },
                            onMouseDown: this.handleMouseDown,
                            onTouchMove: this.handleChange,
                            onTouchStart: this.handleChange
                        }, o.a.createElement("style", null, "\n          .saturation-white {\n            background: -webkit-linear-gradient(to right, #fff, rgba(255,255,255,0));\n            background: linear-gradient(to right, #fff, rgba(255,255,255,0));\n          }\n          .saturation-black {\n            background: -webkit-linear-gradient(to top, #000, rgba(0,0,0,0));\n            background: linear-gradient(to top, #000, rgba(0,0,0,0));\n          }\n        "), o.a.createElement("div", {
                            style: u.white,
                            className: "saturation-white"
                        }, o.a.createElement("div", {
                            style: u.black,
                            className: "saturation-black"
                        }), o.a.createElement("div", {
                            style: u.pointer
                        }, this.props.pointer ? o.a.createElement(this.props.pointer, this.props) : o.a.createElement("div", {
                            style: u.circle
                        }))))
                    }
                }]), t
            }(n.PureComponent || n.Component);
            var gr = function(e, t) {
                    for (var r = -1, n = null == e ? 0 : e.length; ++r < n && !1 !== t(e[r], r, e););
                    return e
                },
                yr = Je(Object.keys, Object),
                xr = Object.prototype.hasOwnProperty;
            var mr = function(e) {
                if (!et(e)) return yr(e);
                var t = [];
                for (var r in Object(e)) xr.call(e, r) && "constructor" != r && t.push(r);
                return t
            };
            var wr = function(e) {
                return ct(e) ? Ft(e) : mr(e)
            };
            var _r = function(e, t) {
                return function(r, n) {
                    if (null == r) return r;
                    if (!ct(r)) return e(r, n);
                    for (var o = r.length, a = t ? o : -1, i = Object(r);
                        (t ? a-- : ++a < o) && !1 !== n(i[a], a, i););
                    return r
                }
            }((function(e, t) {
                return e && Ve(e, t, wr)
            }));
            var Er = function(e) {
                return "function" == typeof e ? e : Ut
            };
            var jr = function(e, t) {
                    return (st(e) ? gr : _r)(e, Er(t))
                },
                Or = r(2228),
                Cr = r.n(Or),
                Sr = function(e) {
                    var t = 0,
                        r = 0;
                    return jr(["r", "g", "b", "a", "h", "s", "l", "v"], (function(n) {
                        if (e[n] && (t += 1, isNaN(e[n]) || (r += 1), "s" === n || "l" === n)) {
                            /^\d+%$/.test(e[n]) && (r += 1)
                        }
                    })), t === r && e
                },
                kr = function(e, t) {
                    var r = e.hex ? Cr()(e.hex) : Cr()(e),
                        n = r.toHsl(),
                        o = r.toHsv(),
                        a = r.toRgb(),
                        i = r.toHex();
                    return 0 === n.s && (n.h = t || 0, o.h = t || 0), {
                        hsl: n,
                        hex: "000000" === i && 0 === a.a ? "transparent" : "#" + i,
                        rgb: a,
                        hsv: o,
                        oldHue: e.h || t || n.h,
                        source: e.source
                    }
                },
                Ar = function(e) {
                    if ("transparent" === e) return !0;
                    var t = "#" === String(e).charAt(0) ? 1 : 0;
                    return e.length !== 4 + t && e.length < 7 + t && Cr()(e).isValid()
                },
                Rr = function(e) {
                    if (!e) return "#fff";
                    var t = kr(e);
                    return "transparent" === t.hex ? "rgba(0,0,0,0.4)" : (299 * t.rgb.r + 587 * t.rgb.g + 114 * t.rgb.b) / 1e3 >= 128 ? "#000" : "#fff"
                },
                Pr = function(e, t) {
                    var r = e.replace("°", "");
                    return Cr()(t + " (" + r + ")")._ok
                },
                Mr = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                Fr = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }();
            var Br = function(e) {
                    var t = function(t) {
                        function r(e) {
                            ! function(e, t) {
                                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                            }(this, r);
                            var t = function(e, t) {
                                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                                return !t || "object" != typeof t && "function" != typeof t ? e : t
                            }(this, (r.__proto__ || Object.getPrototypeOf(r)).call(this));
                            return t.handleChange = function(e, r) {
                                if (Sr(e)) {
                                    var n = kr(e, e.h || t.state.oldHue);
                                    t.setState(n), t.props.onChangeComplete && t.debounce(t.props.onChangeComplete, n, r), t.props.onChange && t.props.onChange(n, r)
                                }
                            }, t.handleSwatchHover = function(e, r) {
                                if (Sr(e)) {
                                    var n = kr(e, e.h || t.state.oldHue);
                                    t.props.onSwatchHover && t.props.onSwatchHover(n, r)
                                }
                            }, t.state = Mr({}, kr(e.color, 0)), t.debounce = hr((function(e, t, r) {
                                e(t, r)
                            }), 100), t
                        }
                        return function(e, t) {
                            if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                            e.prototype = Object.create(t && t.prototype, {
                                constructor: {
                                    value: e,
                                    enumerable: !1,
                                    writable: !0,
                                    configurable: !0
                                }
                            }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                        }(r, t), Fr(r, [{
                            key: "render",
                            value: function() {
                                var t = {};
                                return this.props.onSwatchHover && (t.onSwatchHover = this.handleSwatchHover), o.a.createElement(e, Mr({}, this.props, this.state, {
                                    onChange: this.handleChange
                                }, t))
                            }
                        }], [{
                            key: "getDerivedStateFromProps",
                            value: function(e, t) {
                                return Mr({}, kr(e.color, t.oldHue))
                            }
                        }]), r
                    }(n.PureComponent || n.Component);
                    return t.propTypes = Mr({}, e.propTypes), t.defaultProps = Mr({}, e.defaultProps, {
                        color: {
                            h: 250,
                            s: .5,
                            l: .2,
                            a: 1
                        }
                    }), t
                },
                Tr = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                zr = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }();

            function Dr(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function Lr(e, t) {
                if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return !t || "object" != typeof t && "function" != typeof t ? e : t
            }

            function Hr(e, t) {
                if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                e.prototype = Object.create(t && t.prototype, {
                    constructor: {
                        value: e,
                        enumerable: !1,
                        writable: !0,
                        configurable: !0
                    }
                }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
            }
            var Nr = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                Ur = function(e) {
                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "span";
                    return function(r) {
                        function n() {
                            var e, t, r;
                            Dr(this, n);
                            for (var o = arguments.length, a = Array(o), i = 0; i < o; i++) a[i] = arguments[i];
                            return t = r = Lr(this, (e = n.__proto__ || Object.getPrototypeOf(n)).call.apply(e, [this].concat(a))), r.state = {
                                focus: !1
                            }, r.handleFocus = function() {
                                return r.setState({
                                    focus: !0
                                })
                            }, r.handleBlur = function() {
                                return r.setState({
                                    focus: !1
                                })
                            }, Lr(r, t)
                        }
                        return Hr(n, r), zr(n, [{
                            key: "render",
                            value: function() {
                                return o.a.createElement(t, {
                                    onFocus: this.handleFocus,
                                    onBlur: this.handleBlur
                                }, o.a.createElement(e, Tr({}, this.props, this.state)))
                            }
                        }]), n
                    }(o.a.Component)
                }((function(e) {
                    var t = e.color,
                        r = e.style,
                        n = e.onClick,
                        a = void 0 === n ? function() {} : n,
                        l = e.onHover,
                        s = e.title,
                        u = void 0 === s ? t : s,
                        c = e.children,
                        p = e.focus,
                        h = e.focusStyle,
                        d = void 0 === h ? {} : h,
                        b = "transparent" === t,
                        v = i()({
                            default: {
                                swatch: Nr({
                                    background: t,
                                    height: "100%",
                                    width: "100%",
                                    cursor: "pointer",
                                    position: "relative",
                                    outline: "none"
                                }, r, p ? d : {})
                            }
                        }),
                        g = {};
                    return l && (g.onMouseOver = function(e) {
                        return l(t, e)
                    }), o.a.createElement("div", Nr({
                        style: v.swatch,
                        onClick: function(e) {
                            return a(t, e)
                        },
                        title: u,
                        tabIndex: 0,
                        onKeyDown: function(e) {
                            return 13 === e.keyCode && a(t, e)
                        }
                    }, g), c, b && o.a.createElement(f, {
                        borderRadius: v.swatch.borderRadius,
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)"
                    }))
                })),
                Wr = function(e) {
                    var t = e.direction,
                        r = i()({
                            default: {
                                picker: {
                                    width: "18px",
                                    height: "18px",
                                    borderRadius: "50%",
                                    transform: "translate(-9px, -1px)",
                                    backgroundColor: "rgb(248, 248, 248)",
                                    boxShadow: "0 1px 4px 0 rgba(0, 0, 0, 0.37)"
                                }
                            },
                            vertical: {
                                picker: {
                                    transform: "translate(-3px, -9px)"
                                }
                            }
                        }, {
                            vertical: "vertical" === t
                        });
                    return o.a.createElement("div", {
                        style: r.picker
                    })
                },
                Vr = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                Gr = function(e) {
                    var t = e.rgb,
                        r = e.hsl,
                        n = e.width,
                        a = e.height,
                        l = e.onChange,
                        s = e.direction,
                        u = e.style,
                        c = e.renderers,
                        p = e.pointer,
                        f = e.className,
                        h = void 0 === f ? "" : f,
                        d = i()({
                            default: {
                                picker: {
                                    position: "relative",
                                    width: n,
                                    height: a
                                },
                                alpha: {
                                    radius: "2px",
                                    style: u
                                }
                            }
                        });
                    return o.a.createElement("div", {
                        style: d.picker,
                        className: "alpha-picker " + h
                    }, o.a.createElement(g, Vr({}, d.alpha, {
                        rgb: t,
                        hsl: r,
                        pointer: p,
                        renderers: c,
                        onChange: l,
                        direction: s
                    })))
                };
            Gr.defaultProps = {
                width: "316px",
                height: "16px",
                direction: "horizontal",
                pointer: Wr
            };
            Br(Gr);
            var Ir = function(e, t) {
                for (var r = -1, n = null == e ? 0 : e.length, o = Array(n); ++r < n;) o[r] = t(e[r], r, e);
                return o
            };
            var Xr = function(e) {
                return this.__data__.set(e, "__lodash_hash_undefined__"), this
            };
            var $r = function(e) {
                return this.__data__.has(e)
            };

            function Yr(e) {
                var t = -1,
                    r = null == e ? 0 : e.length;
                for (this.__data__ = new ze; ++t < r;) this.add(e[t])
            }
            Yr.prototype.add = Yr.prototype.push = Xr, Yr.prototype.has = $r;
            var qr = Yr;
            var Kr = function(e, t) {
                for (var r = -1, n = null == e ? 0 : e.length; ++r < n;)
                    if (t(e[r], r, e)) return !0;
                return !1
            };
            var Jr = function(e, t) {
                return e.has(t)
            };
            var Zr = function(e, t, r, n, o, a) {
                var i = 1 & r,
                    l = e.length,
                    s = t.length;
                if (l != s && !(i && s > l)) return !1;
                var u = a.get(e),
                    c = a.get(t);
                if (u && c) return u == t && c == e;
                var p = -1,
                    f = !0,
                    h = 2 & r ? new qr : void 0;
                for (a.set(e, t), a.set(t, e); ++p < l;) {
                    var d = e[p],
                        b = t[p];
                    if (n) var v = i ? n(b, d, p, t, e, a) : n(d, b, p, e, t, a);
                    if (void 0 !== v) {
                        if (v) continue;
                        f = !1;
                        break
                    }
                    if (h) {
                        if (!Kr(t, (function(e, t) {
                                if (!Jr(h, t) && (d === e || o(d, e, r, n, a))) return h.push(t)
                            }))) {
                            f = !1;
                            break
                        }
                    } else if (d !== b && !o(d, b, r, n, a)) {
                        f = !1;
                        break
                    }
                }
                return a.delete(e), a.delete(t), f
            };
            var Qr = function(e) {
                var t = -1,
                    r = Array(e.size);
                return e.forEach((function(e, n) {
                    r[++t] = [n, e]
                })), r
            };
            var en = function(e) {
                    var t = -1,
                        r = Array(e.size);
                    return e.forEach((function(e) {
                        r[++t] = e
                    })), r
                },
                tn = G ? G.prototype : void 0,
                rn = tn ? tn.valueOf : void 0;
            var nn = function(e, t, r, n, o, a, i) {
                switch (r) {
                    case "[object DataView]":
                        if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
                        e = e.buffer, t = t.buffer;
                    case "[object ArrayBuffer]":
                        return !(e.byteLength != t.byteLength || !a(new Ie(e), new Ie(t)));
                    case "[object Boolean]":
                    case "[object Date]":
                    case "[object Number]":
                        return R(+e, +t);
                    case "[object Error]":
                        return e.name == t.name && e.message == t.message;
                    case "[object RegExp]":
                    case "[object String]":
                        return e == t + "";
                    case "[object Map]":
                        var l = Qr;
                    case "[object Set]":
                        var s = 1 & n;
                        if (l || (l = en), e.size != t.size && !s) return !1;
                        var u = i.get(e);
                        if (u) return u == t;
                        n |= 2, i.set(e, t);
                        var c = Zr(l(e), l(t), n, o, a, i);
                        return i.delete(e), c;
                    case "[object Symbol]":
                        if (rn) return rn.call(e) == rn.call(t)
                }
                return !1
            };
            var on = function(e, t) {
                for (var r = -1, n = t.length, o = e.length; ++r < n;) e[o + r] = t[r];
                return e
            };
            var an = function(e, t, r) {
                var n = t(e);
                return st(e) ? n : on(n, r(e))
            };
            var ln = function(e, t) {
                for (var r = -1, n = null == e ? 0 : e.length, o = 0, a = []; ++r < n;) {
                    var i = e[r];
                    t(i, r, e) && (a[o++] = i)
                }
                return a
            };
            var sn = function() {
                    return []
                },
                un = Object.prototype.propertyIsEnumerable,
                cn = Object.getOwnPropertySymbols,
                pn = cn ? function(e) {
                    return null == e ? [] : (e = Object(e), ln(cn(e), (function(t) {
                        return un.call(e, t)
                    })))
                } : sn;
            var fn = function(e) {
                    return an(e, wr, pn)
                },
                hn = Object.prototype.hasOwnProperty;
            var dn = function(e, t, r, n, o, a) {
                    var i = 1 & r,
                        l = fn(e),
                        s = l.length;
                    if (s != fn(t).length && !i) return !1;
                    for (var u = s; u--;) {
                        var c = l[u];
                        if (!(i ? c in t : hn.call(t, c))) return !1
                    }
                    var p = a.get(e),
                        f = a.get(t);
                    if (p && f) return p == t && f == e;
                    var h = !0;
                    a.set(e, t), a.set(t, e);
                    for (var d = i; ++u < s;) {
                        var b = e[c = l[u]],
                            v = t[c];
                        if (n) var g = i ? n(v, b, c, t, e, a) : n(b, v, c, e, t, a);
                        if (!(void 0 === g ? b === v || o(b, v, r, n, a) : g)) {
                            h = !1;
                            break
                        }
                        d || (d = "constructor" == c)
                    }
                    if (h && !d) {
                        var y = e.constructor,
                            x = t.constructor;
                        y == x || !("constructor" in e) || !("constructor" in t) || "function" == typeof y && y instanceof y && "function" == typeof x && x instanceof x || (h = !1)
                    }
                    return a.delete(e), a.delete(t), h
                },
                bn = ve(V.a, "DataView"),
                vn = ve(V.a, "Promise"),
                gn = ve(V.a, "Set"),
                yn = ve(V.a, "WeakMap"),
                xn = le(bn),
                mn = le(ge),
                wn = le(vn),
                _n = le(gn),
                En = le(yn),
                jn = Q;
            (bn && "[object DataView]" != jn(new bn(new ArrayBuffer(1))) || ge && "[object Map]" != jn(new ge) || vn && "[object Promise]" != jn(vn.resolve()) || gn && "[object Set]" != jn(new gn) || yn && "[object WeakMap]" != jn(new yn)) && (jn = function(e) {
                var t = Q(e),
                    r = "[object Object]" == t ? e.constructor : void 0,
                    n = r ? le(r) : "";
                if (n) switch (n) {
                    case xn:
                        return "[object DataView]";
                    case mn:
                        return "[object Map]";
                    case wn:
                        return "[object Promise]";
                    case _n:
                        return "[object Set]";
                    case En:
                        return "[object WeakMap]"
                }
                return t
            });
            var On = jn,
                Cn = Object.prototype.hasOwnProperty;
            var Sn = function(e, t, r, n, o, a) {
                var i = st(e),
                    l = st(t),
                    s = i ? "[object Array]" : On(e),
                    u = l ? "[object Array]" : On(t),
                    c = "[object Object]" == (s = "[object Arguments]" == s ? "[object Object]" : s),
                    p = "[object Object]" == (u = "[object Arguments]" == u ? "[object Object]" : u),
                    f = s == u;
                if (f && Object(ft.a)(e)) {
                    if (!Object(ft.a)(t)) return !1;
                    i = !0, c = !1
                }
                if (f && !c) return a || (a = new He), i || jt(e) ? Zr(e, t, r, n, o, a) : nn(e, t, s, r, n, o, a);
                if (!(1 & r)) {
                    var h = c && Cn.call(e, "__wrapped__"),
                        d = p && Cn.call(t, "__wrapped__");
                    if (h || d) {
                        var b = h ? e.value() : e,
                            v = d ? t.value() : t;
                        return a || (a = new He), o(b, v, r, n, a)
                    }
                }
                return !!f && (a || (a = new He), dn(e, t, r, n, o, a))
            };
            var kn = function e(t, r, n, o, a) {
                return t === r || (null == t || null == r || !rt(t) && !rt(r) ? t != t && r != r : Sn(t, r, n, o, e, a))
            };
            var An = function(e, t, r, n) {
                var o = r.length,
                    a = o,
                    i = !n;
                if (null == e) return !a;
                for (e = Object(e); o--;) {
                    var l = r[o];
                    if (i && l[2] ? l[1] !== e[l[0]] : !(l[0] in e)) return !1
                }
                for (; ++o < a;) {
                    var s = (l = r[o])[0],
                        u = e[s],
                        c = l[1];
                    if (i && l[2]) {
                        if (void 0 === u && !(s in e)) return !1
                    } else {
                        var p = new He;
                        if (n) var f = n(u, c, s, e, t, p);
                        if (!(void 0 === f ? kn(c, u, 3, n, p) : f)) return !1
                    }
                }
                return !0
            };
            var Rn = function(e) {
                return e == e && !ee(e)
            };
            var Pn = function(e) {
                for (var t = wr(e), r = t.length; r--;) {
                    var n = t[r],
                        o = e[n];
                    t[r] = [n, o, Rn(o)]
                }
                return t
            };
            var Mn = function(e, t) {
                return function(r) {
                    return null != r && (r[e] === t && (void 0 !== t || e in Object(r)))
                }
            };
            var Fn = function(e) {
                    var t = Pn(e);
                    return 1 == t.length && t[0][2] ? Mn(t[0][0], t[0][1]) : function(r) {
                        return r === e || An(r, e, t)
                    }
                },
                Bn = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
                Tn = /^\w*$/;
            var zn = function(e, t) {
                if (st(e)) return !1;
                var r = typeof e;
                return !("number" != r && "symbol" != r && "boolean" != r && null != e && !ar(e)) || (Tn.test(e) || !Bn.test(e) || null != t && e in Object(t))
            };

            function Dn(e, t) {
                if ("function" != typeof e || null != t && "function" != typeof t) throw new TypeError("Expected a function");
                var r = function() {
                    var n = arguments,
                        o = t ? t.apply(this, n) : n[0],
                        a = r.cache;
                    if (a.has(o)) return a.get(o);
                    var i = e.apply(this, n);
                    return r.cache = a.set(o, i) || a, i
                };
                return r.cache = new(Dn.Cache || ze), r
            }
            Dn.Cache = ze;
            var Ln = Dn;
            var Hn = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
                Nn = /\\(\\)?/g,
                Un = function(e) {
                    var t = Ln(e, (function(e) {
                            return 500 === r.size && r.clear(), e
                        })),
                        r = t.cache;
                    return t
                }((function(e) {
                    var t = [];
                    return 46 === e.charCodeAt(0) && t.push(""), e.replace(Hn, (function(e, r, n, o) {
                        t.push(n ? o.replace(Nn, "$1") : r || e)
                    })), t
                })),
                Wn = G ? G.prototype : void 0,
                Vn = Wn ? Wn.toString : void 0;
            var Gn = function e(t) {
                if ("string" == typeof t) return t;
                if (st(t)) return Ir(t, e) + "";
                if (ar(t)) return Vn ? Vn.call(t) : "";
                var r = t + "";
                return "0" == r && 1 / t == -1 / 0 ? "-0" : r
            };
            var In = function(e) {
                return null == e ? "" : Gn(e)
            };
            var Xn = function(e, t) {
                return st(e) ? e : zn(e, t) ? [e] : Un(In(e))
            };
            var $n = function(e) {
                if ("string" == typeof e || ar(e)) return e;
                var t = e + "";
                return "0" == t && 1 / e == -1 / 0 ? "-0" : t
            };
            var Yn = function(e, t) {
                for (var r = 0, n = (t = Xn(t, e)).length; null != e && r < n;) e = e[$n(t[r++])];
                return r && r == n ? e : void 0
            };
            var qn = function(e, t, r) {
                var n = null == e ? void 0 : Yn(e, t);
                return void 0 === n ? r : n
            };
            var Kn = function(e, t) {
                return null != e && t in Object(e)
            };
            var Jn = function(e, t, r) {
                for (var n = -1, o = (t = Xn(t, e)).length, a = !1; ++n < o;) {
                    var i = $n(t[n]);
                    if (!(a = null != e && r(e, i))) break;
                    e = e[i]
                }
                return a || ++n != o ? a : !!(o = null == e ? 0 : e.length) && ut(o) && Pt(i, o) && (st(e) || lt(e))
            };
            var Zn = function(e, t) {
                return null != e && Jn(e, t, Kn)
            };
            var Qn = function(e, t) {
                return zn(e) && Rn(t) ? Mn($n(e), t) : function(r) {
                    var n = qn(r, e);
                    return void 0 === n && n === t ? Zn(r, e) : kn(t, n, 3)
                }
            };
            var eo = function(e) {
                return function(t) {
                    return null == t ? void 0 : t[e]
                }
            };
            var to = function(e) {
                return function(t) {
                    return Yn(t, e)
                }
            };
            var ro = function(e) {
                return zn(e) ? eo($n(e)) : to(e)
            };
            var no = function(e) {
                return "function" == typeof e ? e : null == e ? Ut : "object" == typeof e ? st(e) ? Qn(e[0], e[1]) : Fn(e) : ro(e)
            };
            var oo = function(e, t) {
                var r = -1,
                    n = ct(e) ? Array(e.length) : [];
                return _r(e, (function(e, o, a) {
                    n[++r] = t(e, o, a)
                })), n
            };
            var ao = function(e, t) {
                    return (st(e) ? Ir : oo)(e, no(t, 3))
                },
                io = function(e) {
                    var t = e.colors,
                        r = e.onClick,
                        n = e.onSwatchHover,
                        a = i()({
                            default: {
                                swatches: {
                                    marginRight: "-10px"
                                },
                                swatch: {
                                    width: "22px",
                                    height: "22px",
                                    float: "left",
                                    marginRight: "10px",
                                    marginBottom: "10px",
                                    borderRadius: "4px"
                                },
                                clear: {
                                    clear: "both"
                                }
                            }
                        });
                    return o.a.createElement("div", {
                        style: a.swatches
                    }, ao(t, (function(e) {
                        return o.a.createElement(Ur, {
                            key: e,
                            color: e,
                            style: a.swatch,
                            onClick: r,
                            onHover: n,
                            focusStyle: {
                                boxShadow: "0 0 4px " + e
                            }
                        })
                    })), o.a.createElement("div", {
                        style: a.clear
                    }))
                },
                lo = function(e) {
                    var t = e.onChange,
                        r = e.onSwatchHover,
                        n = e.hex,
                        a = e.colors,
                        l = e.width,
                        s = e.triangle,
                        u = e.styles,
                        c = void 0 === u ? {} : u,
                        p = e.className,
                        h = void 0 === p ? "" : p,
                        d = "transparent" === n,
                        b = function(e, r) {
                            Ar(e) && t({
                                hex: e,
                                source: "hex"
                            }, r)
                        },
                        v = i()(Jt({
                            default: {
                                card: {
                                    width: l,
                                    background: "#fff",
                                    boxShadow: "0 1px rgba(0,0,0,.1)",
                                    borderRadius: "6px",
                                    position: "relative"
                                },
                                head: {
                                    height: "110px",
                                    background: n,
                                    borderRadius: "6px 6px 0 0",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    position: "relative"
                                },
                                body: {
                                    padding: "10px"
                                },
                                label: {
                                    fontSize: "18px",
                                    color: Rr(n),
                                    position: "relative"
                                },
                                triangle: {
                                    width: "0px",
                                    height: "0px",
                                    borderStyle: "solid",
                                    borderWidth: "0 10px 10px 10px",
                                    borderColor: "transparent transparent " + n + " transparent",
                                    position: "absolute",
                                    top: "-10px",
                                    left: "50%",
                                    marginLeft: "-10px"
                                },
                                input: {
                                    width: "100%",
                                    fontSize: "12px",
                                    color: "#666",
                                    border: "0px",
                                    outline: "none",
                                    height: "22px",
                                    boxShadow: "inset 0 0 0 1px #ddd",
                                    borderRadius: "4px",
                                    padding: "0 7px",
                                    boxSizing: "border-box"
                                }
                            },
                            "hide-triangle": {
                                triangle: {
                                    display: "none"
                                }
                            }
                        }, c), {
                            "hide-triangle": "hide" === s
                        });
                    return o.a.createElement("div", {
                        style: v.card,
                        className: "block-picker " + h
                    }, o.a.createElement("div", {
                        style: v.triangle
                    }), o.a.createElement("div", {
                        style: v.head
                    }, d && o.a.createElement(f, {
                        borderRadius: "6px 6px 0 0"
                    }), o.a.createElement("div", {
                        style: v.label
                    }, n)), o.a.createElement("div", {
                        style: v.body
                    }, o.a.createElement(io, {
                        colors: a,
                        onClick: b,
                        onSwatchHover: r
                    }), o.a.createElement(w, {
                        style: {
                            input: v.input
                        },
                        value: n,
                        onChange: b
                    })))
                };
            lo.propTypes = {
                width: k.a.oneOfType([k.a.string, k.a.number]),
                colors: k.a.arrayOf(k.a.string),
                triangle: k.a.oneOf(["top", "hide"]),
                styles: k.a.object
            }, lo.defaultProps = {
                width: 170,
                colors: ["#D9E3F0", "#F47373", "#697689", "#37D67A", "#2CCCE4", "#555555", "#dce775", "#ff8a65", "#ba68c8"],
                triangle: "top",
                styles: {}
            };
            Br(lo);
            var so = {
                    50: "#ffebee",
                    100: "#ffcdd2",
                    200: "#ef9a9a",
                    300: "#e57373",
                    400: "#ef5350",
                    500: "#f44336",
                    600: "#e53935",
                    700: "#d32f2f",
                    800: "#c62828",
                    900: "#b71c1c",
                    a100: "#ff8a80",
                    a200: "#ff5252",
                    a400: "#ff1744",
                    a700: "#d50000"
                },
                uo = {
                    50: "#fce4ec",
                    100: "#f8bbd0",
                    200: "#f48fb1",
                    300: "#f06292",
                    400: "#ec407a",
                    500: "#e91e63",
                    600: "#d81b60",
                    700: "#c2185b",
                    800: "#ad1457",
                    900: "#880e4f",
                    a100: "#ff80ab",
                    a200: "#ff4081",
                    a400: "#f50057",
                    a700: "#c51162"
                },
                co = {
                    50: "#f3e5f5",
                    100: "#e1bee7",
                    200: "#ce93d8",
                    300: "#ba68c8",
                    400: "#ab47bc",
                    500: "#9c27b0",
                    600: "#8e24aa",
                    700: "#7b1fa2",
                    800: "#6a1b9a",
                    900: "#4a148c",
                    a100: "#ea80fc",
                    a200: "#e040fb",
                    a400: "#d500f9",
                    a700: "#aa00ff"
                },
                po = {
                    50: "#ede7f6",
                    100: "#d1c4e9",
                    200: "#b39ddb",
                    300: "#9575cd",
                    400: "#7e57c2",
                    500: "#673ab7",
                    600: "#5e35b1",
                    700: "#512da8",
                    800: "#4527a0",
                    900: "#311b92",
                    a100: "#b388ff",
                    a200: "#7c4dff",
                    a400: "#651fff",
                    a700: "#6200ea"
                },
                fo = {
                    50: "#e8eaf6",
                    100: "#c5cae9",
                    200: "#9fa8da",
                    300: "#7986cb",
                    400: "#5c6bc0",
                    500: "#3f51b5",
                    600: "#3949ab",
                    700: "#303f9f",
                    800: "#283593",
                    900: "#1a237e",
                    a100: "#8c9eff",
                    a200: "#536dfe",
                    a400: "#3d5afe",
                    a700: "#304ffe"
                },
                ho = {
                    50: "#e3f2fd",
                    100: "#bbdefb",
                    200: "#90caf9",
                    300: "#64b5f6",
                    400: "#42a5f5",
                    500: "#2196f3",
                    600: "#1e88e5",
                    700: "#1976d2",
                    800: "#1565c0",
                    900: "#0d47a1",
                    a100: "#82b1ff",
                    a200: "#448aff",
                    a400: "#2979ff",
                    a700: "#2962ff"
                },
                bo = {
                    50: "#e1f5fe",
                    100: "#b3e5fc",
                    200: "#81d4fa",
                    300: "#4fc3f7",
                    400: "#29b6f6",
                    500: "#03a9f4",
                    600: "#039be5",
                    700: "#0288d1",
                    800: "#0277bd",
                    900: "#01579b",
                    a100: "#80d8ff",
                    a200: "#40c4ff",
                    a400: "#00b0ff",
                    a700: "#0091ea"
                },
                vo = {
                    50: "#e0f7fa",
                    100: "#b2ebf2",
                    200: "#80deea",
                    300: "#4dd0e1",
                    400: "#26c6da",
                    500: "#00bcd4",
                    600: "#00acc1",
                    700: "#0097a7",
                    800: "#00838f",
                    900: "#006064",
                    a100: "#84ffff",
                    a200: "#18ffff",
                    a400: "#00e5ff",
                    a700: "#00b8d4"
                },
                go = {
                    50: "#e0f2f1",
                    100: "#b2dfdb",
                    200: "#80cbc4",
                    300: "#4db6ac",
                    400: "#26a69a",
                    500: "#009688",
                    600: "#00897b",
                    700: "#00796b",
                    800: "#00695c",
                    900: "#004d40",
                    a100: "#a7ffeb",
                    a200: "#64ffda",
                    a400: "#1de9b6",
                    a700: "#00bfa5"
                },
                yo = {
                    50: "#e8f5e9",
                    100: "#c8e6c9",
                    200: "#a5d6a7",
                    300: "#81c784",
                    400: "#66bb6a",
                    500: "#4caf50",
                    600: "#43a047",
                    700: "#388e3c",
                    800: "#2e7d32",
                    900: "#1b5e20",
                    a100: "#b9f6ca",
                    a200: "#69f0ae",
                    a400: "#00e676",
                    a700: "#00c853"
                },
                xo = {
                    50: "#f1f8e9",
                    100: "#dcedc8",
                    200: "#c5e1a5",
                    300: "#aed581",
                    400: "#9ccc65",
                    500: "#8bc34a",
                    600: "#7cb342",
                    700: "#689f38",
                    800: "#558b2f",
                    900: "#33691e",
                    a100: "#ccff90",
                    a200: "#b2ff59",
                    a400: "#76ff03",
                    a700: "#64dd17"
                },
                mo = {
                    50: "#f9fbe7",
                    100: "#f0f4c3",
                    200: "#e6ee9c",
                    300: "#dce775",
                    400: "#d4e157",
                    500: "#cddc39",
                    600: "#c0ca33",
                    700: "#afb42b",
                    800: "#9e9d24",
                    900: "#827717",
                    a100: "#f4ff81",
                    a200: "#eeff41",
                    a400: "#c6ff00",
                    a700: "#aeea00"
                },
                wo = {
                    50: "#fffde7",
                    100: "#fff9c4",
                    200: "#fff59d",
                    300: "#fff176",
                    400: "#ffee58",
                    500: "#ffeb3b",
                    600: "#fdd835",
                    700: "#fbc02d",
                    800: "#f9a825",
                    900: "#f57f17",
                    a100: "#ffff8d",
                    a200: "#ffff00",
                    a400: "#ffea00",
                    a700: "#ffd600"
                },
                _o = {
                    50: "#fff8e1",
                    100: "#ffecb3",
                    200: "#ffe082",
                    300: "#ffd54f",
                    400: "#ffca28",
                    500: "#ffc107",
                    600: "#ffb300",
                    700: "#ffa000",
                    800: "#ff8f00",
                    900: "#ff6f00",
                    a100: "#ffe57f",
                    a200: "#ffd740",
                    a400: "#ffc400",
                    a700: "#ffab00"
                },
                Eo = {
                    50: "#fff3e0",
                    100: "#ffe0b2",
                    200: "#ffcc80",
                    300: "#ffb74d",
                    400: "#ffa726",
                    500: "#ff9800",
                    600: "#fb8c00",
                    700: "#f57c00",
                    800: "#ef6c00",
                    900: "#e65100",
                    a100: "#ffd180",
                    a200: "#ffab40",
                    a400: "#ff9100",
                    a700: "#ff6d00"
                },
                jo = {
                    50: "#fbe9e7",
                    100: "#ffccbc",
                    200: "#ffab91",
                    300: "#ff8a65",
                    400: "#ff7043",
                    500: "#ff5722",
                    600: "#f4511e",
                    700: "#e64a19",
                    800: "#d84315",
                    900: "#bf360c",
                    a100: "#ff9e80",
                    a200: "#ff6e40",
                    a400: "#ff3d00",
                    a700: "#dd2c00"
                },
                Oo = {
                    50: "#efebe9",
                    100: "#d7ccc8",
                    200: "#bcaaa4",
                    300: "#a1887f",
                    400: "#8d6e63",
                    500: "#795548",
                    600: "#6d4c41",
                    700: "#5d4037",
                    800: "#4e342e",
                    900: "#3e2723"
                },
                Co = {
                    50: "#eceff1",
                    100: "#cfd8dc",
                    200: "#b0bec5",
                    300: "#90a4ae",
                    400: "#78909c",
                    500: "#607d8b",
                    600: "#546e7a",
                    700: "#455a64",
                    800: "#37474f",
                    900: "#263238"
                },
                So = function(e) {
                    var t = e.color,
                        r = e.onClick,
                        n = e.onSwatchHover,
                        a = e.hover,
                        l = e.active,
                        s = e.circleSize,
                        u = e.circleSpacing,
                        c = i()({
                            default: {
                                swatch: {
                                    width: s,
                                    height: s,
                                    marginRight: u,
                                    marginBottom: u,
                                    transform: "scale(1)",
                                    transition: "100ms transform ease"
                                },
                                Swatch: {
                                    borderRadius: "50%",
                                    background: "transparent",
                                    boxShadow: "inset 0 0 0 " + (s / 2 + 1) + "px " + t,
                                    transition: "100ms box-shadow ease"
                                }
                            },
                            hover: {
                                swatch: {
                                    transform: "scale(1.2)"
                                }
                            },
                            active: {
                                Swatch: {
                                    boxShadow: "inset 0 0 0 3px " + t
                                }
                            }
                        }, {
                            hover: a,
                            active: l
                        });
                    return o.a.createElement("div", {
                        style: c.swatch
                    }, o.a.createElement(Ur, {
                        style: c.Swatch,
                        color: t,
                        onClick: r,
                        onHover: n,
                        focusStyle: {
                            boxShadow: c.Swatch.boxShadow + ", 0 0 5px " + t
                        }
                    }))
                };
            So.defaultProps = {
                circleSize: 28,
                circleSpacing: 14
            };
            var ko = Object(a.handleHover)(So),
                Ao = function(e) {
                    var t = e.width,
                        r = e.onChange,
                        n = e.onSwatchHover,
                        a = e.colors,
                        l = e.hex,
                        s = e.circleSize,
                        u = e.styles,
                        c = void 0 === u ? {} : u,
                        p = e.circleSpacing,
                        f = e.className,
                        h = void 0 === f ? "" : f,
                        d = i()(Jt({
                            default: {
                                card: {
                                    width: t,
                                    display: "flex",
                                    flexWrap: "wrap",
                                    marginRight: -p,
                                    marginBottom: -p
                                }
                            }
                        }, c)),
                        b = function(e, t) {
                            return r({
                                hex: e,
                                source: "hex"
                            }, t)
                        };
                    return o.a.createElement("div", {
                        style: d.card,
                        className: "circle-picker " + h
                    }, ao(a, (function(e) {
                        return o.a.createElement(ko, {
                            key: e,
                            color: e,
                            onClick: b,
                            onSwatchHover: n,
                            active: l === e.toLowerCase(),
                            circleSize: s,
                            circleSpacing: p
                        })
                    })))
                };
            Ao.propTypes = {
                width: k.a.oneOfType([k.a.string, k.a.number]),
                circleSize: k.a.number,
                circleSpacing: k.a.number,
                styles: k.a.object
            }, Ao.defaultProps = {
                width: 252,
                circleSize: 28,
                circleSpacing: 14,
                colors: [so[500], uo[500], co[500], po[500], fo[500], ho[500], bo[500], vo[500], go[500], yo[500], xo[500], mo[500], wo[500], _o[500], Eo[500], jo[500], Oo[500], Co[500]],
                styles: {}
            };
            Br(Ao);
            var Ro = function(e) {
                    return void 0 === e
                },
                Po = r(2455),
                Mo = r.n(Po),
                Fo = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }();
            var Bo = function(e) {
                function t(e) {
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, t);
                    var r = function(e, t) {
                        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                        return !t || "object" != typeof t && "function" != typeof t ? e : t
                    }(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
                    return r.toggleViews = function() {
                        "hex" === r.state.view ? r.setState({
                            view: "rgb"
                        }) : "rgb" === r.state.view ? r.setState({
                            view: "hsl"
                        }) : "hsl" === r.state.view && (1 === r.props.hsl.a ? r.setState({
                            view: "hex"
                        }) : r.setState({
                            view: "rgb"
                        }))
                    }, r.handleChange = function(e, t) {
                        e.hex ? Ar(e.hex) && r.props.onChange({
                            hex: e.hex,
                            source: "hex"
                        }, t) : e.r || e.g || e.b ? r.props.onChange({
                            r: e.r || r.props.rgb.r,
                            g: e.g || r.props.rgb.g,
                            b: e.b || r.props.rgb.b,
                            source: "rgb"
                        }, t) : e.a ? (e.a < 0 ? e.a = 0 : e.a > 1 && (e.a = 1), r.props.onChange({
                            h: r.props.hsl.h,
                            s: r.props.hsl.s,
                            l: r.props.hsl.l,
                            a: Math.round(100 * e.a) / 100,
                            source: "rgb"
                        }, t)) : (e.h || e.s || e.l) && ("string" == typeof e.s && e.s.includes("%") && (e.s = e.s.replace("%", "")), "string" == typeof e.l && e.l.includes("%") && (e.l = e.l.replace("%", "")), 1 == e.s ? e.s = .01 : 1 == e.l && (e.l = .01), r.props.onChange({
                            h: e.h || r.props.hsl.h,
                            s: Number(Ro(e.s) ? r.props.hsl.s : e.s),
                            l: Number(Ro(e.l) ? r.props.hsl.l : e.l),
                            source: "hsl"
                        }, t))
                    }, r.showHighlight = function(e) {
                        e.currentTarget.style.background = "#eee"
                    }, r.hideHighlight = function(e) {
                        e.currentTarget.style.background = "transparent"
                    }, 1 !== e.hsl.a && "hex" === e.view ? r.state = {
                        view: "rgb"
                    } : r.state = {
                        view: e.view
                    }, r
                }
                return function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                }(t, e), Fo(t, [{
                    key: "render",
                    value: function() {
                        var e = this,
                            t = i()({
                                default: {
                                    wrap: {
                                        paddingTop: "16px",
                                        display: "flex"
                                    },
                                    fields: {
                                        flex: "1",
                                        display: "flex",
                                        marginLeft: "-6px"
                                    },
                                    field: {
                                        paddingLeft: "6px",
                                        width: "100%"
                                    },
                                    alpha: {
                                        paddingLeft: "6px",
                                        width: "100%"
                                    },
                                    toggle: {
                                        width: "32px",
                                        textAlign: "right",
                                        position: "relative"
                                    },
                                    icon: {
                                        marginRight: "-4px",
                                        marginTop: "12px",
                                        cursor: "pointer",
                                        position: "relative"
                                    },
                                    iconHighlight: {
                                        position: "absolute",
                                        width: "24px",
                                        height: "28px",
                                        background: "#eee",
                                        borderRadius: "4px",
                                        top: "10px",
                                        left: "12px",
                                        display: "none"
                                    },
                                    input: {
                                        fontSize: "11px",
                                        color: "#333",
                                        width: "100%",
                                        borderRadius: "2px",
                                        border: "none",
                                        boxShadow: "inset 0 0 0 1px #dadada",
                                        height: "21px",
                                        textAlign: "center"
                                    },
                                    label: {
                                        textTransform: "uppercase",
                                        fontSize: "11px",
                                        lineHeight: "11px",
                                        color: "#969696",
                                        textAlign: "center",
                                        display: "block",
                                        marginTop: "12px"
                                    },
                                    svg: {
                                        fill: "#333",
                                        width: "24px",
                                        height: "24px",
                                        border: "1px transparent solid",
                                        borderRadius: "5px"
                                    }
                                },
                                disableAlpha: {
                                    alpha: {
                                        display: "none"
                                    }
                                }
                            }, this.props, this.state),
                            r = void 0;
                        return "hex" === this.state.view ? r = o.a.createElement("div", {
                            style: t.fields,
                            className: "flexbox-fix"
                        }, o.a.createElement("div", {
                            style: t.field
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "hex",
                            value: this.props.hex,
                            onChange: this.handleChange
                        }))) : "rgb" === this.state.view ? r = o.a.createElement("div", {
                            style: t.fields,
                            className: "flexbox-fix"
                        }, o.a.createElement("div", {
                            style: t.field
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "r",
                            value: this.props.rgb.r,
                            onChange: this.handleChange
                        })), o.a.createElement("div", {
                            style: t.field
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "g",
                            value: this.props.rgb.g,
                            onChange: this.handleChange
                        })), o.a.createElement("div", {
                            style: t.field
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "b",
                            value: this.props.rgb.b,
                            onChange: this.handleChange
                        })), o.a.createElement("div", {
                            style: t.alpha
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "a",
                            value: this.props.rgb.a,
                            arrowOffset: .01,
                            onChange: this.handleChange
                        }))) : "hsl" === this.state.view && (r = o.a.createElement("div", {
                            style: t.fields,
                            className: "flexbox-fix"
                        }, o.a.createElement("div", {
                            style: t.field
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "h",
                            value: Math.round(this.props.hsl.h),
                            onChange: this.handleChange
                        })), o.a.createElement("div", {
                            style: t.field
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "s",
                            value: Math.round(100 * this.props.hsl.s) + "%",
                            onChange: this.handleChange
                        })), o.a.createElement("div", {
                            style: t.field
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "l",
                            value: Math.round(100 * this.props.hsl.l) + "%",
                            onChange: this.handleChange
                        })), o.a.createElement("div", {
                            style: t.alpha
                        }, o.a.createElement(w, {
                            style: {
                                input: t.input,
                                label: t.label
                            },
                            label: "a",
                            value: this.props.hsl.a,
                            arrowOffset: .01,
                            onChange: this.handleChange
                        })))), o.a.createElement("div", {
                            style: t.wrap,
                            className: "flexbox-fix"
                        }, r, o.a.createElement("div", {
                            style: t.toggle
                        }, o.a.createElement("div", {
                            style: t.icon,
                            onClick: this.toggleViews,
                            ref: function(t) {
                                return e.icon = t
                            }
                        }, o.a.createElement(Mo.a, {
                            style: t.svg,
                            onMouseOver: this.showHighlight,
                            onMouseEnter: this.showHighlight,
                            onMouseOut: this.hideHighlight
                        }))))
                    }
                }], [{
                    key: "getDerivedStateFromProps",
                    value: function(e, t) {
                        return 1 !== e.hsl.a && "hex" === t.view ? {
                            view: "rgb"
                        } : null
                    }
                }]), t
            }(o.a.Component);
            Bo.defaultProps = {
                view: "hex"
            };
            var To = Bo,
                zo = function() {
                    var e = i()({
                        default: {
                            picker: {
                                width: "12px",
                                height: "12px",
                                borderRadius: "6px",
                                transform: "translate(-6px, -1px)",
                                backgroundColor: "rgb(248, 248, 248)",
                                boxShadow: "0 1px 4px 0 rgba(0, 0, 0, 0.37)"
                            }
                        }
                    });
                    return o.a.createElement("div", {
                        style: e.picker
                    })
                },
                Do = function() {
                    var e = i()({
                        default: {
                            picker: {
                                width: "12px",
                                height: "12px",
                                borderRadius: "6px",
                                boxShadow: "inset 0 0 0 1px #fff",
                                transform: "translate(-6px, -6px)"
                            }
                        }
                    });
                    return o.a.createElement("div", {
                        style: e.picker
                    })
                },
                Lo = function(e) {
                    var t = e.width,
                        r = e.onChange,
                        n = e.disableAlpha,
                        a = e.rgb,
                        l = e.hsl,
                        s = e.hsv,
                        u = e.hex,
                        c = e.renderers,
                        p = e.styles,
                        h = void 0 === p ? {} : p,
                        d = e.className,
                        b = void 0 === d ? "" : d,
                        v = e.defaultView,
                        y = i()(Jt({
                            default: {
                                picker: {
                                    width: t,
                                    background: "#fff",
                                    borderRadius: "2px",
                                    boxShadow: "0 0 2px rgba(0,0,0,.3), 0 4px 8px rgba(0,0,0,.3)",
                                    boxSizing: "initial",
                                    fontFamily: "Menlo"
                                },
                                saturation: {
                                    width: "100%",
                                    paddingBottom: "55%",
                                    position: "relative",
                                    borderRadius: "2px 2px 0 0",
                                    overflow: "hidden"
                                },
                                Saturation: {
                                    radius: "2px 2px 0 0"
                                },
                                body: {
                                    padding: "16px 16px 12px"
                                },
                                controls: {
                                    display: "flex"
                                },
                                color: {
                                    width: "32px"
                                },
                                swatch: {
                                    marginTop: "6px",
                                    width: "16px",
                                    height: "16px",
                                    borderRadius: "8px",
                                    position: "relative",
                                    overflow: "hidden"
                                },
                                active: {
                                    absolute: "0px 0px 0px 0px",
                                    borderRadius: "8px",
                                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,.1)",
                                    background: "rgba(" + a.r + ", " + a.g + ", " + a.b + ", " + a.a + ")",
                                    zIndex: "2"
                                },
                                toggles: {
                                    flex: "1"
                                },
                                hue: {
                                    height: "10px",
                                    position: "relative",
                                    marginBottom: "8px"
                                },
                                Hue: {
                                    radius: "2px"
                                },
                                alpha: {
                                    height: "10px",
                                    position: "relative"
                                },
                                Alpha: {
                                    radius: "2px"
                                }
                            },
                            disableAlpha: {
                                color: {
                                    width: "22px"
                                },
                                alpha: {
                                    display: "none"
                                },
                                hue: {
                                    marginBottom: "0px"
                                },
                                swatch: {
                                    width: "10px",
                                    height: "10px",
                                    marginTop: "0px"
                                }
                            }
                        }, h), {
                            disableAlpha: n
                        });
                    return o.a.createElement("div", {
                        style: y.picker,
                        className: "chrome-picker " + b
                    }, o.a.createElement("div", {
                        style: y.saturation
                    }, o.a.createElement(vr, {
                        style: y.Saturation,
                        hsl: l,
                        hsv: s,
                        pointer: Do,
                        onChange: r
                    })), o.a.createElement("div", {
                        style: y.body
                    }, o.a.createElement("div", {
                        style: y.controls,
                        className: "flexbox-fix"
                    }, o.a.createElement("div", {
                        style: y.color
                    }, o.a.createElement("div", {
                        style: y.swatch
                    }, o.a.createElement("div", {
                        style: y.active
                    }), o.a.createElement(f, {
                        renderers: c
                    }))), o.a.createElement("div", {
                        style: y.toggles
                    }, o.a.createElement("div", {
                        style: y.hue
                    }, o.a.createElement(C, {
                        style: y.Hue,
                        hsl: l,
                        pointer: zo,
                        onChange: r
                    })), o.a.createElement("div", {
                        style: y.alpha
                    }, o.a.createElement(g, {
                        style: y.Alpha,
                        rgb: a,
                        hsl: l,
                        pointer: zo,
                        renderers: c,
                        onChange: r
                    })))), o.a.createElement(To, {
                        rgb: a,
                        hsl: l,
                        hex: u,
                        view: v,
                        onChange: r,
                        disableAlpha: n
                    })))
                };
            Lo.propTypes = {
                width: k.a.oneOfType([k.a.string, k.a.number]),
                disableAlpha: k.a.bool,
                styles: k.a.object,
                defaultView: k.a.oneOf(["hex", "rgb", "hsl"])
            }, Lo.defaultProps = {
                width: 225,
                disableAlpha: !1,
                styles: {}
            };
            Br(Lo);
            var Ho = function(e) {
                    var t = e.color,
                        r = e.onClick,
                        n = void 0 === r ? function() {} : r,
                        a = e.onSwatchHover,
                        l = e.active,
                        s = i()({
                            default: {
                                color: {
                                    background: t,
                                    width: "15px",
                                    height: "15px",
                                    float: "left",
                                    marginRight: "5px",
                                    marginBottom: "5px",
                                    position: "relative",
                                    cursor: "pointer"
                                },
                                dot: {
                                    absolute: "5px 5px 5px 5px",
                                    background: Rr(t),
                                    borderRadius: "50%",
                                    opacity: "0"
                                }
                            },
                            active: {
                                dot: {
                                    opacity: "1"
                                }
                            },
                            "color-#FFFFFF": {
                                color: {
                                    boxShadow: "inset 0 0 0 1px #ddd"
                                },
                                dot: {
                                    background: "#000"
                                }
                            },
                            transparent: {
                                dot: {
                                    background: "#000"
                                }
                            }
                        }, {
                            active: l,
                            "color-#FFFFFF": "#FFFFFF" === t,
                            transparent: "transparent" === t
                        });
                    return o.a.createElement(Ur, {
                        style: s.color,
                        color: t,
                        onClick: n,
                        onHover: a,
                        focusStyle: {
                            boxShadow: "0 0 4px " + t
                        }
                    }, o.a.createElement("div", {
                        style: s.dot
                    }))
                },
                No = function(e) {
                    var t = e.hex,
                        r = e.rgb,
                        n = e.onChange,
                        a = i()({
                            default: {
                                fields: {
                                    display: "flex",
                                    paddingBottom: "6px",
                                    paddingRight: "5px",
                                    position: "relative"
                                },
                                active: {
                                    position: "absolute",
                                    top: "6px",
                                    left: "5px",
                                    height: "9px",
                                    width: "9px",
                                    background: t
                                },
                                HEXwrap: {
                                    flex: "6",
                                    position: "relative"
                                },
                                HEXinput: {
                                    width: "80%",
                                    padding: "0px",
                                    paddingLeft: "20%",
                                    border: "none",
                                    outline: "none",
                                    background: "none",
                                    fontSize: "12px",
                                    color: "#333",
                                    height: "16px"
                                },
                                HEXlabel: {
                                    display: "none"
                                },
                                RGBwrap: {
                                    flex: "3",
                                    position: "relative"
                                },
                                RGBinput: {
                                    width: "70%",
                                    padding: "0px",
                                    paddingLeft: "30%",
                                    border: "none",
                                    outline: "none",
                                    background: "none",
                                    fontSize: "12px",
                                    color: "#333",
                                    height: "16px"
                                },
                                RGBlabel: {
                                    position: "absolute",
                                    top: "3px",
                                    left: "0px",
                                    lineHeight: "16px",
                                    textTransform: "uppercase",
                                    fontSize: "12px",
                                    color: "#999"
                                }
                            }
                        }),
                        l = function(e, t) {
                            e.r || e.g || e.b ? n({
                                r: e.r || r.r,
                                g: e.g || r.g,
                                b: e.b || r.b,
                                source: "rgb"
                            }, t) : n({
                                hex: e.hex,
                                source: "hex"
                            }, t)
                        };
                    return o.a.createElement("div", {
                        style: a.fields,
                        className: "flexbox-fix"
                    }, o.a.createElement("div", {
                        style: a.active
                    }), o.a.createElement(w, {
                        style: {
                            wrap: a.HEXwrap,
                            input: a.HEXinput,
                            label: a.HEXlabel
                        },
                        label: "hex",
                        value: t,
                        onChange: l
                    }), o.a.createElement(w, {
                        style: {
                            wrap: a.RGBwrap,
                            input: a.RGBinput,
                            label: a.RGBlabel
                        },
                        label: "r",
                        value: r.r,
                        onChange: l
                    }), o.a.createElement(w, {
                        style: {
                            wrap: a.RGBwrap,
                            input: a.RGBinput,
                            label: a.RGBlabel
                        },
                        label: "g",
                        value: r.g,
                        onChange: l
                    }), o.a.createElement(w, {
                        style: {
                            wrap: a.RGBwrap,
                            input: a.RGBinput,
                            label: a.RGBlabel
                        },
                        label: "b",
                        value: r.b,
                        onChange: l
                    }))
                },
                Uo = function(e) {
                    var t = e.onChange,
                        r = e.onSwatchHover,
                        n = e.colors,
                        a = e.hex,
                        l = e.rgb,
                        s = e.styles,
                        u = void 0 === s ? {} : s,
                        c = e.className,
                        p = void 0 === c ? "" : c,
                        f = i()(Jt({
                            default: {
                                Compact: {
                                    background: "#f6f6f6",
                                    radius: "4px"
                                },
                                compact: {
                                    paddingTop: "5px",
                                    paddingLeft: "5px",
                                    boxSizing: "initial",
                                    width: "240px"
                                },
                                clear: {
                                    clear: "both"
                                }
                            }
                        }, u)),
                        h = function(e, r) {
                            e.hex ? Ar(e.hex) && t({
                                hex: e.hex,
                                source: "hex"
                            }, r) : t(e, r)
                        };
                    return o.a.createElement(Qt, {
                        style: f.Compact,
                        styles: u
                    }, o.a.createElement("div", {
                        style: f.compact,
                        className: "compact-picker " + p
                    }, o.a.createElement("div", null, ao(n, (function(e) {
                        return o.a.createElement(Ho, {
                            key: e,
                            color: e,
                            active: e.toLowerCase() === a,
                            onClick: h,
                            onSwatchHover: r
                        })
                    })), o.a.createElement("div", {
                        style: f.clear
                    })), o.a.createElement(No, {
                        hex: a,
                        rgb: l,
                        onChange: h
                    })))
                };
            Uo.propTypes = {
                colors: k.a.arrayOf(k.a.string),
                styles: k.a.object
            }, Uo.defaultProps = {
                colors: ["#4D4D4D", "#999999", "#FFFFFF", "#F44E3B", "#FE9200", "#FCDC00", "#DBDF00", "#A4DD00", "#68CCCA", "#73D8FF", "#AEA1FF", "#FDA1FF", "#333333", "#808080", "#cccccc", "#D33115", "#E27300", "#FCC400", "#B0BC00", "#68BC00", "#16A5A5", "#009CE0", "#7B64FF", "#FA28FF", "#000000", "#666666", "#B3B3B3", "#9F0500", "#C45100", "#FB9E00", "#808900", "#194D33", "#0C797D", "#0062B1", "#653294", "#AB149E"],
                styles: {}
            };
            Br(Uo);
            var Wo = Object(a.handleHover)((function(e) {
                    var t = e.hover,
                        r = e.color,
                        n = e.onClick,
                        a = e.onSwatchHover,
                        l = {
                            position: "relative",
                            zIndex: "2",
                            outline: "2px solid #fff",
                            boxShadow: "0 0 5px 2px rgba(0,0,0,0.25)"
                        },
                        s = i()({
                            default: {
                                swatch: {
                                    width: "25px",
                                    height: "25px",
                                    fontSize: "0"
                                }
                            },
                            hover: {
                                swatch: l
                            }
                        }, {
                            hover: t
                        });
                    return o.a.createElement("div", {
                        style: s.swatch
                    }, o.a.createElement(Ur, {
                        color: r,
                        onClick: n,
                        onHover: a,
                        focusStyle: l
                    }))
                })),
                Vo = function(e) {
                    var t = e.width,
                        r = e.colors,
                        n = e.onChange,
                        a = e.onSwatchHover,
                        l = e.triangle,
                        s = e.styles,
                        u = void 0 === s ? {} : s,
                        c = e.className,
                        p = void 0 === c ? "" : c,
                        f = i()(Jt({
                            default: {
                                card: {
                                    width: t,
                                    background: "#fff",
                                    border: "1px solid rgba(0,0,0,0.2)",
                                    boxShadow: "0 3px 12px rgba(0,0,0,0.15)",
                                    borderRadius: "4px",
                                    position: "relative",
                                    padding: "5px",
                                    display: "flex",
                                    flexWrap: "wrap"
                                },
                                triangle: {
                                    position: "absolute",
                                    border: "7px solid transparent",
                                    borderBottomColor: "#fff"
                                },
                                triangleShadow: {
                                    position: "absolute",
                                    border: "8px solid transparent",
                                    borderBottomColor: "rgba(0,0,0,0.15)"
                                }
                            },
                            "hide-triangle": {
                                triangle: {
                                    display: "none"
                                },
                                triangleShadow: {
                                    display: "none"
                                }
                            },
                            "top-left-triangle": {
                                triangle: {
                                    top: "-14px",
                                    left: "10px"
                                },
                                triangleShadow: {
                                    top: "-16px",
                                    left: "9px"
                                }
                            },
                            "top-right-triangle": {
                                triangle: {
                                    top: "-14px",
                                    right: "10px"
                                },
                                triangleShadow: {
                                    top: "-16px",
                                    right: "9px"
                                }
                            },
                            "bottom-left-triangle": {
                                triangle: {
                                    top: "35px",
                                    left: "10px",
                                    transform: "rotate(180deg)"
                                },
                                triangleShadow: {
                                    top: "37px",
                                    left: "9px",
                                    transform: "rotate(180deg)"
                                }
                            },
                            "bottom-right-triangle": {
                                triangle: {
                                    top: "35px",
                                    right: "10px",
                                    transform: "rotate(180deg)"
                                },
                                triangleShadow: {
                                    top: "37px",
                                    right: "9px",
                                    transform: "rotate(180deg)"
                                }
                            }
                        }, u), {
                            "hide-triangle": "hide" === l,
                            "top-left-triangle": "top-left" === l,
                            "top-right-triangle": "top-right" === l,
                            "bottom-left-triangle": "bottom-left" === l,
                            "bottom-right-triangle": "bottom-right" === l
                        }),
                        h = function(e, t) {
                            return n({
                                hex: e,
                                source: "hex"
                            }, t)
                        };
                    return o.a.createElement("div", {
                        style: f.card,
                        className: "github-picker " + p
                    }, o.a.createElement("div", {
                        style: f.triangleShadow
                    }), o.a.createElement("div", {
                        style: f.triangle
                    }), ao(r, (function(e) {
                        return o.a.createElement(Wo, {
                            color: e,
                            key: e,
                            onClick: h,
                            onSwatchHover: a
                        })
                    })))
                };
            Vo.propTypes = {
                width: k.a.oneOfType([k.a.string, k.a.number]),
                colors: k.a.arrayOf(k.a.string),
                triangle: k.a.oneOf(["hide", "top-left", "top-right", "bottom-left", "bottom-right"]),
                styles: k.a.object
            }, Vo.defaultProps = {
                width: 200,
                colors: ["#B80000", "#DB3E00", "#FCCB00", "#008B02", "#006B76", "#1273DE", "#004DCF", "#5300EB", "#EB9694", "#FAD0C3", "#FEF3BD", "#C1E1C5", "#BEDADC", "#C4DEF6", "#BED3F3", "#D4C4FB"],
                triangle: "top-left",
                styles: {}
            };
            Br(Vo);
            var Go = function(e) {
                    var t = e.direction,
                        r = i()({
                            default: {
                                picker: {
                                    width: "18px",
                                    height: "18px",
                                    borderRadius: "50%",
                                    transform: "translate(-9px, -1px)",
                                    backgroundColor: "rgb(248, 248, 248)",
                                    boxShadow: "0 1px 4px 0 rgba(0, 0, 0, 0.37)"
                                }
                            },
                            vertical: {
                                picker: {
                                    transform: "translate(-3px, -9px)"
                                }
                            }
                        }, {
                            vertical: "vertical" === t
                        });
                    return o.a.createElement("div", {
                        style: r.picker
                    })
                },
                Io = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                Xo = function(e) {
                    var t = e.width,
                        r = e.height,
                        n = e.onChange,
                        a = e.hsl,
                        l = e.direction,
                        s = e.pointer,
                        u = e.styles,
                        c = void 0 === u ? {} : u,
                        p = e.className,
                        f = void 0 === p ? "" : p,
                        h = i()(Jt({
                            default: {
                                picker: {
                                    position: "relative",
                                    width: t,
                                    height: r
                                },
                                hue: {
                                    radius: "2px"
                                }
                            }
                        }, c));
                    return o.a.createElement("div", {
                        style: h.picker,
                        className: "hue-picker " + f
                    }, o.a.createElement(C, Io({}, h.hue, {
                        hsl: a,
                        pointer: s,
                        onChange: function(e) {
                            return n({
                                a: 1,
                                h: e.h,
                                l: .5,
                                s: 1
                            })
                        },
                        direction: l
                    })))
                };
            Xo.propTypes = {
                styles: k.a.object
            }, Xo.defaultProps = {
                width: "316px",
                height: "16px",
                direction: "horizontal",
                pointer: Go,
                styles: {}
            };
            Br(Xo), Br((function(e) {
                var t = e.onChange,
                    r = e.hex,
                    n = e.rgb,
                    a = e.styles,
                    l = void 0 === a ? {} : a,
                    s = e.className,
                    u = void 0 === s ? "" : s,
                    c = i()(Jt({
                        default: {
                            material: {
                                width: "98px",
                                height: "98px",
                                padding: "16px",
                                fontFamily: "Roboto"
                            },
                            HEXwrap: {
                                position: "relative"
                            },
                            HEXinput: {
                                width: "100%",
                                marginTop: "12px",
                                fontSize: "15px",
                                color: "#333",
                                padding: "0px",
                                border: "0px",
                                borderBottom: "2px solid " + r,
                                outline: "none",
                                height: "30px"
                            },
                            HEXlabel: {
                                position: "absolute",
                                top: "0px",
                                left: "0px",
                                fontSize: "11px",
                                color: "#999999",
                                textTransform: "capitalize"
                            },
                            Hex: {
                                style: {}
                            },
                            RGBwrap: {
                                position: "relative"
                            },
                            RGBinput: {
                                width: "100%",
                                marginTop: "12px",
                                fontSize: "15px",
                                color: "#333",
                                padding: "0px",
                                border: "0px",
                                borderBottom: "1px solid #eee",
                                outline: "none",
                                height: "30px"
                            },
                            RGBlabel: {
                                position: "absolute",
                                top: "0px",
                                left: "0px",
                                fontSize: "11px",
                                color: "#999999",
                                textTransform: "capitalize"
                            },
                            split: {
                                display: "flex",
                                marginRight: "-10px",
                                paddingTop: "11px"
                            },
                            third: {
                                flex: "1",
                                paddingRight: "10px"
                            }
                        }
                    }, l)),
                    p = function(e, r) {
                        e.hex ? Ar(e.hex) && t({
                            hex: e.hex,
                            source: "hex"
                        }, r) : (e.r || e.g || e.b) && t({
                            r: e.r || n.r,
                            g: e.g || n.g,
                            b: e.b || n.b,
                            source: "rgb"
                        }, r)
                    };
                return o.a.createElement(Qt, {
                    styles: l
                }, o.a.createElement("div", {
                    style: c.material,
                    className: "material-picker " + u
                }, o.a.createElement(w, {
                    style: {
                        wrap: c.HEXwrap,
                        input: c.HEXinput,
                        label: c.HEXlabel
                    },
                    label: "hex",
                    value: r,
                    onChange: p
                }), o.a.createElement("div", {
                    style: c.split,
                    className: "flexbox-fix"
                }, o.a.createElement("div", {
                    style: c.third
                }, o.a.createElement(w, {
                    style: {
                        wrap: c.RGBwrap,
                        input: c.RGBinput,
                        label: c.RGBlabel
                    },
                    label: "r",
                    value: n.r,
                    onChange: p
                })), o.a.createElement("div", {
                    style: c.third
                }, o.a.createElement(w, {
                    style: {
                        wrap: c.RGBwrap,
                        input: c.RGBinput,
                        label: c.RGBlabel
                    },
                    label: "g",
                    value: n.g,
                    onChange: p
                })), o.a.createElement("div", {
                    style: c.third
                }, o.a.createElement(w, {
                    style: {
                        wrap: c.RGBwrap,
                        input: c.RGBinput,
                        label: c.RGBlabel
                    },
                    label: "b",
                    value: n.b,
                    onChange: p
                })))))
            }));
            var $o = function(e) {
                    var t = e.onChange,
                        r = e.rgb,
                        n = e.hsv,
                        a = e.hex,
                        l = i()({
                            default: {
                                fields: {
                                    paddingTop: "5px",
                                    paddingBottom: "9px",
                                    width: "80px",
                                    position: "relative"
                                },
                                divider: {
                                    height: "5px"
                                },
                                RGBwrap: {
                                    position: "relative"
                                },
                                RGBinput: {
                                    marginLeft: "40%",
                                    width: "40%",
                                    height: "18px",
                                    border: "1px solid #888888",
                                    boxShadow: "inset 0 1px 1px rgba(0,0,0,.1), 0 1px 0 0 #ECECEC",
                                    marginBottom: "5px",
                                    fontSize: "13px",
                                    paddingLeft: "3px",
                                    marginRight: "10px"
                                },
                                RGBlabel: {
                                    left: "0px",
                                    top: "0px",
                                    width: "34px",
                                    textTransform: "uppercase",
                                    fontSize: "13px",
                                    height: "18px",
                                    lineHeight: "22px",
                                    position: "absolute"
                                },
                                HEXwrap: {
                                    position: "relative"
                                },
                                HEXinput: {
                                    marginLeft: "20%",
                                    width: "80%",
                                    height: "18px",
                                    border: "1px solid #888888",
                                    boxShadow: "inset 0 1px 1px rgba(0,0,0,.1), 0 1px 0 0 #ECECEC",
                                    marginBottom: "6px",
                                    fontSize: "13px",
                                    paddingLeft: "3px"
                                },
                                HEXlabel: {
                                    position: "absolute",
                                    top: "0px",
                                    left: "0px",
                                    width: "14px",
                                    textTransform: "uppercase",
                                    fontSize: "13px",
                                    height: "18px",
                                    lineHeight: "22px"
                                },
                                fieldSymbols: {
                                    position: "absolute",
                                    top: "5px",
                                    right: "-7px",
                                    fontSize: "13px"
                                },
                                symbol: {
                                    height: "20px",
                                    lineHeight: "22px",
                                    paddingBottom: "7px"
                                }
                            }
                        }),
                        s = function(e, o) {
                            e["#"] ? Ar(e["#"]) && t({
                                hex: e["#"],
                                source: "hex"
                            }, o) : e.r || e.g || e.b ? t({
                                r: e.r || r.r,
                                g: e.g || r.g,
                                b: e.b || r.b,
                                source: "rgb"
                            }, o) : (e.h || e.s || e.v) && t({
                                h: e.h || n.h,
                                s: e.s || n.s,
                                v: e.v || n.v,
                                source: "hsv"
                            }, o)
                        };
                    return o.a.createElement("div", {
                        style: l.fields
                    }, o.a.createElement(w, {
                        style: {
                            wrap: l.RGBwrap,
                            input: l.RGBinput,
                            label: l.RGBlabel
                        },
                        label: "h",
                        value: Math.round(n.h),
                        onChange: s
                    }), o.a.createElement(w, {
                        style: {
                            wrap: l.RGBwrap,
                            input: l.RGBinput,
                            label: l.RGBlabel
                        },
                        label: "s",
                        value: Math.round(100 * n.s),
                        onChange: s
                    }), o.a.createElement(w, {
                        style: {
                            wrap: l.RGBwrap,
                            input: l.RGBinput,
                            label: l.RGBlabel
                        },
                        label: "v",
                        value: Math.round(100 * n.v),
                        onChange: s
                    }), o.a.createElement("div", {
                        style: l.divider
                    }), o.a.createElement(w, {
                        style: {
                            wrap: l.RGBwrap,
                            input: l.RGBinput,
                            label: l.RGBlabel
                        },
                        label: "r",
                        value: r.r,
                        onChange: s
                    }), o.a.createElement(w, {
                        style: {
                            wrap: l.RGBwrap,
                            input: l.RGBinput,
                            label: l.RGBlabel
                        },
                        label: "g",
                        value: r.g,
                        onChange: s
                    }), o.a.createElement(w, {
                        style: {
                            wrap: l.RGBwrap,
                            input: l.RGBinput,
                            label: l.RGBlabel
                        },
                        label: "b",
                        value: r.b,
                        onChange: s
                    }), o.a.createElement("div", {
                        style: l.divider
                    }), o.a.createElement(w, {
                        style: {
                            wrap: l.HEXwrap,
                            input: l.HEXinput,
                            label: l.HEXlabel
                        },
                        label: "#",
                        value: a.replace("#", ""),
                        onChange: s
                    }), o.a.createElement("div", {
                        style: l.fieldSymbols
                    }, o.a.createElement("div", {
                        style: l.symbol
                    }, "°"), o.a.createElement("div", {
                        style: l.symbol
                    }, "%"), o.a.createElement("div", {
                        style: l.symbol
                    }, "%")))
                },
                Yo = function(e) {
                    var t = e.hsl,
                        r = i()({
                            default: {
                                picker: {
                                    width: "12px",
                                    height: "12px",
                                    borderRadius: "6px",
                                    boxShadow: "inset 0 0 0 1px #fff",
                                    transform: "translate(-6px, -6px)"
                                }
                            },
                            "black-outline": {
                                picker: {
                                    boxShadow: "inset 0 0 0 1px #000"
                                }
                            }
                        }, {
                            "black-outline": t.l > .5
                        });
                    return o.a.createElement("div", {
                        style: r.picker
                    })
                },
                qo = function() {
                    var e = i()({
                        default: {
                            triangle: {
                                width: 0,
                                height: 0,
                                borderStyle: "solid",
                                borderWidth: "4px 0 4px 6px",
                                borderColor: "transparent transparent transparent #fff",
                                position: "absolute",
                                top: "1px",
                                left: "1px"
                            },
                            triangleBorder: {
                                width: 0,
                                height: 0,
                                borderStyle: "solid",
                                borderWidth: "5px 0 5px 8px",
                                borderColor: "transparent transparent transparent #555"
                            },
                            left: {
                                Extend: "triangleBorder",
                                transform: "translate(-13px, -4px)"
                            },
                            leftInside: {
                                Extend: "triangle",
                                transform: "translate(-8px, -5px)"
                            },
                            right: {
                                Extend: "triangleBorder",
                                transform: "translate(20px, -14px) rotate(180deg)"
                            },
                            rightInside: {
                                Extend: "triangle",
                                transform: "translate(-8px, -5px)"
                            }
                        }
                    });
                    return o.a.createElement("div", {
                        style: e.pointer
                    }, o.a.createElement("div", {
                        style: e.left
                    }, o.a.createElement("div", {
                        style: e.leftInside
                    })), o.a.createElement("div", {
                        style: e.right
                    }, o.a.createElement("div", {
                        style: e.rightInside
                    })))
                },
                Ko = function(e) {
                    var t = e.onClick,
                        r = e.label,
                        n = e.children,
                        a = e.active,
                        l = i()({
                            default: {
                                button: {
                                    backgroundImage: "linear-gradient(-180deg, #FFFFFF 0%, #E6E6E6 100%)",
                                    border: "1px solid #878787",
                                    borderRadius: "2px",
                                    height: "20px",
                                    boxShadow: "0 1px 0 0 #EAEAEA",
                                    fontSize: "14px",
                                    color: "#000",
                                    lineHeight: "20px",
                                    textAlign: "center",
                                    marginBottom: "10px",
                                    cursor: "pointer"
                                }
                            },
                            active: {
                                button: {
                                    boxShadow: "0 0 0 1px #878787"
                                }
                            }
                        }, {
                            active: a
                        });
                    return o.a.createElement("div", {
                        style: l.button,
                        onClick: t
                    }, r || n)
                },
                Jo = function(e) {
                    var t = e.rgb,
                        r = e.currentColor,
                        n = i()({
                            default: {
                                swatches: {
                                    border: "1px solid #B3B3B3",
                                    borderBottom: "1px solid #F0F0F0",
                                    marginBottom: "2px",
                                    marginTop: "1px"
                                },
                                new: {
                                    height: "34px",
                                    background: "rgb(" + t.r + "," + t.g + ", " + t.b + ")",
                                    boxShadow: "inset 1px 0 0 #000, inset -1px 0 0 #000, inset 0 1px 0 #000"
                                },
                                current: {
                                    height: "34px",
                                    background: r,
                                    boxShadow: "inset 1px 0 0 #000, inset -1px 0 0 #000, inset 0 -1px 0 #000"
                                },
                                label: {
                                    fontSize: "14px",
                                    color: "#000",
                                    textAlign: "center"
                                }
                            }
                        });
                    return o.a.createElement("div", null, o.a.createElement("div", {
                        style: n.label
                    }, "new"), o.a.createElement("div", {
                        style: n.swatches
                    }, o.a.createElement("div", {
                        style: n.new
                    }), o.a.createElement("div", {
                        style: n.current
                    })), o.a.createElement("div", {
                        style: n.label
                    }, "current"))
                },
                Zo = function() {
                    function e(e, t) {
                        for (var r = 0; r < t.length; r++) {
                            var n = t[r];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                        }
                    }
                    return function(t, r, n) {
                        return r && e(t.prototype, r), n && e(t, n), t
                    }
                }();
            var Qo = function(e) {
                function t(e) {
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, t);
                    var r = function(e, t) {
                        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                        return !t || "object" != typeof t && "function" != typeof t ? e : t
                    }(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
                    return r.state = {
                        currentColor: e.hex
                    }, r
                }
                return function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function, not " + typeof t);
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
                }(t, e), Zo(t, [{
                    key: "render",
                    value: function() {
                        var e = this.props,
                            t = e.styles,
                            r = void 0 === t ? {} : t,
                            n = e.className,
                            a = void 0 === n ? "" : n,
                            l = i()(Jt({
                                default: {
                                    picker: {
                                        background: "#DCDCDC",
                                        borderRadius: "4px",
                                        boxShadow: "0 0 0 1px rgba(0,0,0,.25), 0 8px 16px rgba(0,0,0,.15)",
                                        boxSizing: "initial",
                                        width: "513px"
                                    },
                                    head: {
                                        backgroundImage: "linear-gradient(-180deg, #F0F0F0 0%, #D4D4D4 100%)",
                                        borderBottom: "1px solid #B1B1B1",
                                        boxShadow: "inset 0 1px 0 0 rgba(255,255,255,.2), inset 0 -1px 0 0 rgba(0,0,0,.02)",
                                        height: "23px",
                                        lineHeight: "24px",
                                        borderRadius: "4px 4px 0 0",
                                        fontSize: "13px",
                                        color: "#4D4D4D",
                                        textAlign: "center"
                                    },
                                    body: {
                                        padding: "15px 15px 0",
                                        display: "flex"
                                    },
                                    saturation: {
                                        width: "256px",
                                        height: "256px",
                                        position: "relative",
                                        border: "2px solid #B3B3B3",
                                        borderBottom: "2px solid #F0F0F0",
                                        overflow: "hidden"
                                    },
                                    hue: {
                                        position: "relative",
                                        height: "256px",
                                        width: "19px",
                                        marginLeft: "10px",
                                        border: "2px solid #B3B3B3",
                                        borderBottom: "2px solid #F0F0F0"
                                    },
                                    controls: {
                                        width: "180px",
                                        marginLeft: "10px"
                                    },
                                    top: {
                                        display: "flex"
                                    },
                                    previews: {
                                        width: "60px"
                                    },
                                    actions: {
                                        flex: "1",
                                        marginLeft: "20px"
                                    }
                                }
                            }, r));
                        return o.a.createElement("div", {
                            style: l.picker,
                            className: "photoshop-picker " + a
                        }, o.a.createElement("div", {
                            style: l.head
                        }, this.props.header), o.a.createElement("div", {
                            style: l.body,
                            className: "flexbox-fix"
                        }, o.a.createElement("div", {
                            style: l.saturation
                        }, o.a.createElement(vr, {
                            hsl: this.props.hsl,
                            hsv: this.props.hsv,
                            pointer: Yo,
                            onChange: this.props.onChange
                        })), o.a.createElement("div", {
                            style: l.hue
                        }, o.a.createElement(C, {
                            direction: "vertical",
                            hsl: this.props.hsl,
                            pointer: qo,
                            onChange: this.props.onChange
                        })), o.a.createElement("div", {
                            style: l.controls
                        }, o.a.createElement("div", {
                            style: l.top,
                            className: "flexbox-fix"
                        }, o.a.createElement("div", {
                            style: l.previews
                        }, o.a.createElement(Jo, {
                            rgb: this.props.rgb,
                            currentColor: this.state.currentColor
                        })), o.a.createElement("div", {
                            style: l.actions
                        }, o.a.createElement(Ko, {
                            label: "OK",
                            onClick: this.props.onAccept,
                            active: !0
                        }), o.a.createElement(Ko, {
                            label: "Cancel",
                            onClick: this.props.onCancel
                        }), o.a.createElement($o, {
                            onChange: this.props.onChange,
                            rgb: this.props.rgb,
                            hsv: this.props.hsv,
                            hex: this.props.hex
                        }))))))
                    }
                }]), t
            }(o.a.Component);
            Qo.propTypes = {
                header: k.a.string,
                styles: k.a.object
            }, Qo.defaultProps = {
                header: "Color Picker",
                styles: {}
            };
            Br(Qo);
            var ea = function(e) {
                    var t = e.onChange,
                        r = e.rgb,
                        n = e.hsl,
                        a = e.hex,
                        l = e.disableAlpha,
                        s = i()({
                            default: {
                                fields: {
                                    display: "flex",
                                    paddingTop: "4px"
                                },
                                single: {
                                    flex: "1",
                                    paddingLeft: "6px"
                                },
                                alpha: {
                                    flex: "1",
                                    paddingLeft: "6px"
                                },
                                double: {
                                    flex: "2"
                                },
                                input: {
                                    width: "80%",
                                    padding: "4px 10% 3px",
                                    border: "none",
                                    boxShadow: "inset 0 0 0 1px #ccc",
                                    fontSize: "11px"
                                },
                                label: {
                                    display: "block",
                                    textAlign: "center",
                                    fontSize: "11px",
                                    color: "#222",
                                    paddingTop: "3px",
                                    paddingBottom: "4px",
                                    textTransform: "capitalize"
                                }
                            },
                            disableAlpha: {
                                alpha: {
                                    display: "none"
                                }
                            }
                        }, {
                            disableAlpha: l
                        }),
                        u = function(e, o) {
                            e.hex ? Ar(e.hex) && t({
                                hex: e.hex,
                                source: "hex"
                            }, o) : e.r || e.g || e.b ? t({
                                r: e.r || r.r,
                                g: e.g || r.g,
                                b: e.b || r.b,
                                a: r.a,
                                source: "rgb"
                            }, o) : e.a && (e.a < 0 ? e.a = 0 : e.a > 100 && (e.a = 100), e.a /= 100, t({
                                h: n.h,
                                s: n.s,
                                l: n.l,
                                a: e.a,
                                source: "rgb"
                            }, o))
                        };
                    return o.a.createElement("div", {
                        style: s.fields,
                        className: "flexbox-fix"
                    }, o.a.createElement("div", {
                        style: s.double
                    }, o.a.createElement(w, {
                        style: {
                            input: s.input,
                            label: s.label
                        },
                        label: "hex",
                        value: a.replace("#", ""),
                        onChange: u
                    })), o.a.createElement("div", {
                        style: s.single
                    }, o.a.createElement(w, {
                        style: {
                            input: s.input,
                            label: s.label
                        },
                        label: "r",
                        value: r.r,
                        onChange: u,
                        dragLabel: "true",
                        dragMax: "255"
                    })), o.a.createElement("div", {
                        style: s.single
                    }, o.a.createElement(w, {
                        style: {
                            input: s.input,
                            label: s.label
                        },
                        label: "g",
                        value: r.g,
                        onChange: u,
                        dragLabel: "true",
                        dragMax: "255"
                    })), o.a.createElement("div", {
                        style: s.single
                    }, o.a.createElement(w, {
                        style: {
                            input: s.input,
                            label: s.label
                        },
                        label: "b",
                        value: r.b,
                        onChange: u,
                        dragLabel: "true",
                        dragMax: "255"
                    })), o.a.createElement("div", {
                        style: s.alpha
                    }, o.a.createElement(w, {
                        style: {
                            input: s.input,
                            label: s.label
                        },
                        label: "a",
                        value: Math.round(100 * r.a),
                        onChange: u,
                        dragLabel: "true",
                        dragMax: "100"
                    })))
                },
                ta = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                ra = function(e) {
                    var t = e.colors,
                        r = e.onClick,
                        n = void 0 === r ? function() {} : r,
                        a = e.onSwatchHover,
                        l = i()({
                            default: {
                                colors: {
                                    margin: "0 -10px",
                                    padding: "10px 0 0 10px",
                                    borderTop: "1px solid #eee",
                                    display: "flex",
                                    flexWrap: "wrap",
                                    position: "relative"
                                },
                                swatchWrap: {
                                    width: "16px",
                                    height: "16px",
                                    margin: "0 10px 10px 0"
                                },
                                swatch: {
                                    borderRadius: "3px",
                                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,.15)"
                                }
                            },
                            "no-presets": {
                                colors: {
                                    display: "none"
                                }
                            }
                        }, {
                            "no-presets": !t || !t.length
                        }),
                        s = function(e, t) {
                            n({
                                hex: e,
                                source: "hex"
                            }, t)
                        };
                    return o.a.createElement("div", {
                        style: l.colors,
                        className: "flexbox-fix"
                    }, t.map((function(e) {
                        var t = "string" == typeof e ? {
                                color: e
                            } : e,
                            r = "" + t.color + (t.title || "");
                        return o.a.createElement("div", {
                            key: r,
                            style: l.swatchWrap
                        }, o.a.createElement(Ur, ta({}, t, {
                            style: l.swatch,
                            onClick: s,
                            onHover: a,
                            focusStyle: {
                                boxShadow: "inset 0 0 0 1px rgba(0,0,0,.15), 0 0 4px " + t.color
                            }
                        })))
                    })))
                };
            ra.propTypes = {
                colors: k.a.arrayOf(k.a.oneOfType([k.a.string, k.a.shape({
                    color: k.a.string,
                    title: k.a.string
                })])).isRequired
            };
            var na = ra,
                oa = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                },
                aa = function(e) {
                    var t = e.width,
                        r = e.rgb,
                        n = e.hex,
                        a = e.hsv,
                        l = e.hsl,
                        s = e.onChange,
                        u = e.onSwatchHover,
                        c = e.disableAlpha,
                        p = e.presetColors,
                        h = e.renderers,
                        d = e.styles,
                        b = void 0 === d ? {} : d,
                        v = e.className,
                        y = void 0 === v ? "" : v,
                        x = i()(Jt({
                            default: oa({
                                picker: {
                                    width: t,
                                    padding: "10px 10px 0",
                                    boxSizing: "initial",
                                    background: "#fff",
                                    borderRadius: "4px",
                                    boxShadow: "0 0 0 1px rgba(0,0,0,.15), 0 8px 16px rgba(0,0,0,.15)"
                                },
                                saturation: {
                                    width: "100%",
                                    paddingBottom: "75%",
                                    position: "relative",
                                    overflow: "hidden"
                                },
                                Saturation: {
                                    radius: "3px",
                                    shadow: "inset 0 0 0 1px rgba(0,0,0,.15), inset 0 0 4px rgba(0,0,0,.25)"
                                },
                                controls: {
                                    display: "flex"
                                },
                                sliders: {
                                    padding: "4px 0",
                                    flex: "1"
                                },
                                color: {
                                    width: "24px",
                                    height: "24px",
                                    position: "relative",
                                    marginTop: "4px",
                                    marginLeft: "4px",
                                    borderRadius: "3px"
                                },
                                activeColor: {
                                    absolute: "0px 0px 0px 0px",
                                    borderRadius: "2px",
                                    background: "rgba(" + r.r + "," + r.g + "," + r.b + "," + r.a + ")",
                                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,.15), inset 0 0 4px rgba(0,0,0,.25)"
                                },
                                hue: {
                                    position: "relative",
                                    height: "10px",
                                    overflow: "hidden"
                                },
                                Hue: {
                                    radius: "2px",
                                    shadow: "inset 0 0 0 1px rgba(0,0,0,.15), inset 0 0 4px rgba(0,0,0,.25)"
                                },
                                alpha: {
                                    position: "relative",
                                    height: "10px",
                                    marginTop: "4px",
                                    overflow: "hidden"
                                },
                                Alpha: {
                                    radius: "2px",
                                    shadow: "inset 0 0 0 1px rgba(0,0,0,.15), inset 0 0 4px rgba(0,0,0,.25)"
                                }
                            }, b),
                            disableAlpha: {
                                color: {
                                    height: "10px"
                                },
                                hue: {
                                    height: "10px"
                                },
                                alpha: {
                                    display: "none"
                                }
                            }
                        }, b), {
                            disableAlpha: c
                        });
                    return o.a.createElement("div", {
                        style: x.picker,
                        className: "sketch-picker " + y
                    }, o.a.createElement("div", {
                        style: x.saturation
                    }, o.a.createElement(vr, {
                        style: x.Saturation,
                        hsl: l,
                        hsv: a,
                        onChange: s
                    })), o.a.createElement("div", {
                        style: x.controls,
                        className: "flexbox-fix"
                    }, o.a.createElement("div", {
                        style: x.sliders
                    }, o.a.createElement("div", {
                        style: x.hue
                    }, o.a.createElement(C, {
                        style: x.Hue,
                        hsl: l,
                        onChange: s
                    })), o.a.createElement("div", {
                        style: x.alpha
                    }, o.a.createElement(g, {
                        style: x.Alpha,
                        rgb: r,
                        hsl: l,
                        renderers: h,
                        onChange: s
                    }))), o.a.createElement("div", {
                        style: x.color
                    }, o.a.createElement(f, null), o.a.createElement("div", {
                        style: x.activeColor
                    }))), o.a.createElement(ea, {
                        rgb: r,
                        hsl: l,
                        hex: n,
                        onChange: s,
                        disableAlpha: c
                    }), o.a.createElement(na, {
                        colors: p,
                        onClick: s,
                        onSwatchHover: u
                    }))
                };
            aa.propTypes = {
                disableAlpha: k.a.bool,
                width: k.a.oneOfType([k.a.string, k.a.number]),
                styles: k.a.object
            }, aa.defaultProps = {
                disableAlpha: !1,
                width: 200,
                styles: {},
                presetColors: ["#D0021B", "#F5A623", "#F8E71C", "#8B572A", "#7ED321", "#417505", "#BD10E0", "#9013FE", "#4A90E2", "#50E3C2", "#B8E986", "#000000", "#4A4A4A", "#9B9B9B", "#FFFFFF"]
            };
            Br(aa);
            var ia = function(e) {
                    var t = e.hsl,
                        r = e.offset,
                        n = e.onClick,
                        a = void 0 === n ? function() {} : n,
                        l = e.active,
                        s = e.first,
                        u = e.last,
                        c = i()({
                            default: {
                                swatch: {
                                    height: "12px",
                                    background: "hsl(" + t.h + ", 50%, " + 100 * r + "%)",
                                    cursor: "pointer"
                                }
                            },
                            first: {
                                swatch: {
                                    borderRadius: "2px 0 0 2px"
                                }
                            },
                            last: {
                                swatch: {
                                    borderRadius: "0 2px 2px 0"
                                }
                            },
                            active: {
                                swatch: {
                                    transform: "scaleY(1.8)",
                                    borderRadius: "3.6px/2px"
                                }
                            }
                        }, {
                            active: l,
                            first: s,
                            last: u
                        });
                    return o.a.createElement("div", {
                        style: c.swatch,
                        onClick: function(e) {
                            return a({
                                h: t.h,
                                s: .5,
                                l: r,
                                source: "hsl"
                            }, e)
                        }
                    })
                },
                la = function(e) {
                    var t = e.onClick,
                        r = e.hsl,
                        n = i()({
                            default: {
                                swatches: {
                                    marginTop: "20px"
                                },
                                swatch: {
                                    boxSizing: "border-box",
                                    width: "20%",
                                    paddingRight: "1px",
                                    float: "left"
                                },
                                clear: {
                                    clear: "both"
                                }
                            }
                        });
                    return o.a.createElement("div", {
                        style: n.swatches
                    }, o.a.createElement("div", {
                        style: n.swatch
                    }, o.a.createElement(ia, {
                        hsl: r,
                        offset: ".80",
                        active: Math.abs(r.l - .8) < .1 && Math.abs(r.s - .5) < .1,
                        onClick: t,
                        first: !0
                    })), o.a.createElement("div", {
                        style: n.swatch
                    }, o.a.createElement(ia, {
                        hsl: r,
                        offset: ".65",
                        active: Math.abs(r.l - .65) < .1 && Math.abs(r.s - .5) < .1,
                        onClick: t
                    })), o.a.createElement("div", {
                        style: n.swatch
                    }, o.a.createElement(ia, {
                        hsl: r,
                        offset: ".50",
                        active: Math.abs(r.l - .5) < .1 && Math.abs(r.s - .5) < .1,
                        onClick: t
                    })), o.a.createElement("div", {
                        style: n.swatch
                    }, o.a.createElement(ia, {
                        hsl: r,
                        offset: ".35",
                        active: Math.abs(r.l - .35) < .1 && Math.abs(r.s - .5) < .1,
                        onClick: t
                    })), o.a.createElement("div", {
                        style: n.swatch
                    }, o.a.createElement(ia, {
                        hsl: r,
                        offset: ".20",
                        active: Math.abs(r.l - .2) < .1 && Math.abs(r.s - .5) < .1,
                        onClick: t,
                        last: !0
                    })), o.a.createElement("div", {
                        style: n.clear
                    }))
                },
                sa = function() {
                    var e = i()({
                        default: {
                            picker: {
                                width: "14px",
                                height: "14px",
                                borderRadius: "6px",
                                transform: "translate(-7px, -1px)",
                                backgroundColor: "rgb(248, 248, 248)",
                                boxShadow: "0 1px 4px 0 rgba(0, 0, 0, 0.37)"
                            }
                        }
                    });
                    return o.a.createElement("div", {
                        style: e.picker
                    })
                },
                ua = function(e) {
                    var t = e.hsl,
                        r = e.onChange,
                        n = e.pointer,
                        a = e.styles,
                        l = void 0 === a ? {} : a,
                        s = e.className,
                        u = void 0 === s ? "" : s,
                        c = i()(Jt({
                            default: {
                                hue: {
                                    height: "12px",
                                    position: "relative"
                                },
                                Hue: {
                                    radius: "2px"
                                }
                            }
                        }, l));
                    return o.a.createElement("div", {
                        style: c.wrap || {},
                        className: "slider-picker " + u
                    }, o.a.createElement("div", {
                        style: c.hue
                    }, o.a.createElement(C, {
                        style: c.Hue,
                        hsl: t,
                        pointer: n,
                        onChange: r
                    })), o.a.createElement("div", {
                        style: c.swatches
                    }, o.a.createElement(la, {
                        hsl: t,
                        onClick: r
                    })))
                };
            ua.propTypes = {
                styles: k.a.object
            }, ua.defaultProps = {
                pointer: sa,
                styles: {}
            };
            Br(ua);
            var ca = r(2456),
                pa = r.n(ca),
                fa = function(e) {
                    var t = e.color,
                        r = e.onClick,
                        n = void 0 === r ? function() {} : r,
                        a = e.onSwatchHover,
                        l = e.first,
                        s = e.last,
                        u = e.active,
                        c = i()({
                            default: {
                                color: {
                                    width: "40px",
                                    height: "24px",
                                    cursor: "pointer",
                                    background: t,
                                    marginBottom: "1px"
                                },
                                check: {
                                    color: Rr(t),
                                    marginLeft: "8px",
                                    display: "none"
                                }
                            },
                            first: {
                                color: {
                                    overflow: "hidden",
                                    borderRadius: "2px 2px 0 0"
                                }
                            },
                            last: {
                                color: {
                                    overflow: "hidden",
                                    borderRadius: "0 0 2px 2px"
                                }
                            },
                            active: {
                                check: {
                                    display: "block"
                                }
                            },
                            "color-#FFFFFF": {
                                color: {
                                    boxShadow: "inset 0 0 0 1px #ddd"
                                },
                                check: {
                                    color: "#333"
                                }
                            },
                            transparent: {
                                check: {
                                    color: "#333"
                                }
                            }
                        }, {
                            first: l,
                            last: s,
                            active: u,
                            "color-#FFFFFF": "#FFFFFF" === t,
                            transparent: "transparent" === t
                        });
                    return o.a.createElement(Ur, {
                        color: t,
                        style: c.color,
                        onClick: n,
                        onHover: a,
                        focusStyle: {
                            boxShadow: "0 0 4px " + t
                        }
                    }, o.a.createElement("div", {
                        style: c.check
                    }, o.a.createElement(pa.a, null)))
                },
                ha = function(e) {
                    var t = e.onClick,
                        r = e.onSwatchHover,
                        n = e.group,
                        a = e.active,
                        l = i()({
                            default: {
                                group: {
                                    paddingBottom: "10px",
                                    width: "40px",
                                    float: "left",
                                    marginRight: "10px"
                                }
                            }
                        });
                    return o.a.createElement("div", {
                        style: l.group
                    }, ao(n, (function(e, i) {
                        return o.a.createElement(fa, {
                            key: e,
                            color: e,
                            active: e.toLowerCase() === a,
                            first: 0 === i,
                            last: i === n.length - 1,
                            onClick: t,
                            onSwatchHover: r
                        })
                    })))
                },
                da = function(e) {
                    var t = e.width,
                        r = e.height,
                        n = e.onChange,
                        a = e.onSwatchHover,
                        l = e.colors,
                        s = e.hex,
                        u = e.styles,
                        c = void 0 === u ? {} : u,
                        p = e.className,
                        f = void 0 === p ? "" : p,
                        h = i()(Jt({
                            default: {
                                picker: {
                                    width: t,
                                    height: r
                                },
                                overflow: {
                                    height: r,
                                    overflowY: "scroll"
                                },
                                body: {
                                    padding: "16px 0 6px 16px"
                                },
                                clear: {
                                    clear: "both"
                                }
                            }
                        }, c)),
                        d = function(e, t) {
                            return n({
                                hex: e,
                                source: "hex"
                            }, t)
                        };
                    return o.a.createElement("div", {
                        style: h.picker,
                        className: "swatches-picker " + f
                    }, o.a.createElement(Qt, null, o.a.createElement("div", {
                        style: h.overflow
                    }, o.a.createElement("div", {
                        style: h.body
                    }, ao(l, (function(e) {
                        return o.a.createElement(ha, {
                            key: e.toString(),
                            group: e,
                            active: s,
                            onClick: d,
                            onSwatchHover: a
                        })
                    })), o.a.createElement("div", {
                        style: h.clear
                    })))))
                };
            da.propTypes = {
                width: k.a.oneOfType([k.a.string, k.a.number]),
                height: k.a.oneOfType([k.a.string, k.a.number]),
                colors: k.a.arrayOf(k.a.arrayOf(k.a.string)),
                styles: k.a.object
            }, da.defaultProps = {
                width: 320,
                height: 240,
                colors: [
                    [so[900], so[700], so[500], so[300], so[100]],
                    [uo[900], uo[700], uo[500], uo[300], uo[100]],
                    [co[900], co[700], co[500], co[300], co[100]],
                    [po[900], po[700], po[500], po[300], po[100]],
                    [fo[900], fo[700], fo[500], fo[300], fo[100]],
                    [ho[900], ho[700], ho[500], ho[300], ho[100]],
                    [bo[900], bo[700], bo[500], bo[300], bo[100]],
                    [vo[900], vo[700], vo[500], vo[300], vo[100]],
                    [go[900], go[700], go[500], go[300], go[100]],
                    ["#194D33", yo[700], yo[500], yo[300], yo[100]],
                    [xo[900], xo[700], xo[500], xo[300], xo[100]],
                    [mo[900], mo[700], mo[500], mo[300], mo[100]],
                    [wo[900], wo[700], wo[500], wo[300], wo[100]],
                    [_o[900], _o[700], _o[500], _o[300], _o[100]],
                    [Eo[900], Eo[700], Eo[500], Eo[300], Eo[100]],
                    [jo[900], jo[700], jo[500], jo[300], jo[100]],
                    [Oo[900], Oo[700], Oo[500], Oo[300], Oo[100]],
                    [Co[900], Co[700], Co[500], Co[300], Co[100]],
                    ["#000000", "#525252", "#969696", "#D9D9D9", "#FFFFFF"]
                ],
                styles: {}
            };
            Br(da);
            var ba = function(e) {
                var t = e.onChange,
                    r = e.onSwatchHover,
                    n = e.hex,
                    a = e.colors,
                    l = e.width,
                    s = e.triangle,
                    u = e.styles,
                    c = void 0 === u ? {} : u,
                    p = e.className,
                    f = void 0 === p ? "" : p,
                    h = i()(Jt({
                        default: {
                            card: {
                                width: l,
                                background: "#fff",
                                border: "0 solid rgba(0,0,0,0.25)",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
                                borderRadius: "4px",
                                position: "relative"
                            },
                            body: {
                                padding: "15px 9px 9px 15px"
                            },
                            label: {
                                fontSize: "18px",
                                color: "#fff"
                            },
                            triangle: {
                                width: "0px",
                                height: "0px",
                                borderStyle: "solid",
                                borderWidth: "0 9px 10px 9px",
                                borderColor: "transparent transparent #fff transparent",
                                position: "absolute"
                            },
                            triangleShadow: {
                                width: "0px",
                                height: "0px",
                                borderStyle: "solid",
                                borderWidth: "0 9px 10px 9px",
                                borderColor: "transparent transparent rgba(0,0,0,.1) transparent",
                                position: "absolute"
                            },
                            hash: {
                                background: "#F0F0F0",
                                height: "30px",
                                width: "30px",
                                borderRadius: "4px 0 0 4px",
                                float: "left",
                                color: "#98A1A4",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            },
                            input: {
                                width: "100px",
                                fontSize: "14px",
                                color: "#666",
                                border: "0px",
                                outline: "none",
                                height: "28px",
                                boxShadow: "inset 0 0 0 1px #F0F0F0",
                                boxSizing: "content-box",
                                borderRadius: "0 4px 4px 0",
                                float: "left",
                                paddingLeft: "8px"
                            },
                            swatch: {
                                width: "30px",
                                height: "30px",
                                float: "left",
                                borderRadius: "4px",
                                margin: "0 6px 6px 0"
                            },
                            clear: {
                                clear: "both"
                            }
                        },
                        "hide-triangle": {
                            triangle: {
                                display: "none"
                            },
                            triangleShadow: {
                                display: "none"
                            }
                        },
                        "top-left-triangle": {
                            triangle: {
                                top: "-10px",
                                left: "12px"
                            },
                            triangleShadow: {
                                top: "-11px",
                                left: "12px"
                            }
                        },
                        "top-right-triangle": {
                            triangle: {
                                top: "-10px",
                                right: "12px"
                            },
                            triangleShadow: {
                                top: "-11px",
                                right: "12px"
                            }
                        }
                    }, c), {
                        "hide-triangle": "hide" === s,
                        "top-left-triangle": "top-left" === s,
                        "top-right-triangle": "top-right" === s
                    }),
                    d = function(e, r) {
                        Ar(e) && t({
                            hex: e,
                            source: "hex"
                        }, r)
                    };
                return o.a.createElement("div", {
                    style: h.card,
                    className: "twitter-picker " + f
                }, o.a.createElement("div", {
                    style: h.triangleShadow
                }), o.a.createElement("div", {
                    style: h.triangle
                }), o.a.createElement("div", {
                    style: h.body
                }, ao(a, (function(e, t) {
                    return o.a.createElement(Ur, {
                        key: t,
                        color: e,
                        hex: e,
                        style: h.swatch,
                        onClick: d,
                        onHover: r,
                        focusStyle: {
                            boxShadow: "0 0 4px " + e
                        }
                    })
                })), o.a.createElement("div", {
                    style: h.hash
                }, "#"), o.a.createElement(w, {
                    label: null,
                    style: {
                        input: h.input
                    },
                    value: n.replace("#", ""),
                    onChange: d
                }), o.a.createElement("div", {
                    style: h.clear
                })))
            };
            ba.propTypes = {
                width: k.a.oneOfType([k.a.string, k.a.number]),
                triangle: k.a.oneOf(["hide", "top-left", "top-right"]),
                colors: k.a.arrayOf(k.a.string),
                styles: k.a.object
            }, ba.defaultProps = {
                width: 276,
                colors: ["#FF6900", "#FCB900", "#7BDCB5", "#00D084", "#8ED1FC", "#0693E3", "#ABB8C3", "#EB144C", "#F78DA7", "#9900EF"],
                triangle: "top-left",
                styles: {}
            };
            Br(ba);
            var va = function(e) {
                var t = i()({
                    default: {
                        picker: {
                            width: "20px",
                            height: "20px",
                            borderRadius: "22px",
                            border: "2px #fff solid",
                            transform: "translate(-12px, -13px)",
                            background: "hsl(" + Math.round(e.hsl.h) + ", " + Math.round(100 * e.hsl.s) + "%, " + Math.round(100 * e.hsl.l) + "%)"
                        }
                    }
                });
                return o.a.createElement("div", {
                    style: t.picker
                })
            };
            va.propTypes = {
                hsl: k.a.shape({
                    h: k.a.number,
                    s: k.a.number,
                    l: k.a.number,
                    a: k.a.number
                })
            }, va.defaultProps = {
                hsl: {
                    a: 1,
                    h: 249.94,
                    l: .2,
                    s: .5
                }
            };
            var ga = va,
                ya = function(e) {
                    var t = i()({
                        default: {
                            picker: {
                                width: "20px",
                                height: "20px",
                                borderRadius: "22px",
                                transform: "translate(-10px, -7px)",
                                background: "hsl(" + Math.round(e.hsl.h) + ", 100%, 50%)",
                                border: "2px white solid"
                            }
                        }
                    });
                    return o.a.createElement("div", {
                        style: t.picker
                    })
                };
            ya.propTypes = {
                hsl: k.a.shape({
                    h: k.a.number,
                    s: k.a.number,
                    l: k.a.number,
                    a: k.a.number
                })
            }, ya.defaultProps = {
                hsl: {
                    a: 1,
                    h: 249.94,
                    l: .2,
                    s: .5
                }
            };
            var xa = ya,
                ma = function(e) {
                    var t = e.onChange,
                        r = e.rgb,
                        n = e.hsl,
                        a = e.hex,
                        l = e.hsv,
                        s = function(e, r) {
                            if (e.hex) Ar(e.hex) && t({
                                hex: e.hex,
                                source: "hex"
                            }, r);
                            else if (e.rgb) {
                                var n = e.rgb.split(",");
                                Pr(e.rgb, "rgb") && t({
                                    r: n[0],
                                    g: n[1],
                                    b: n[2],
                                    a: 1,
                                    source: "rgb"
                                }, r)
                            } else if (e.hsv) {
                                var o = e.hsv.split(",");
                                Pr(e.hsv, "hsv") && (o[2] = o[2].replace("%", ""), o[1] = o[1].replace("%", ""), o[0] = o[0].replace("°", ""), 1 == o[1] ? o[1] = .01 : 1 == o[2] && (o[2] = .01), t({
                                    h: Number(o[0]),
                                    s: Number(o[1]),
                                    v: Number(o[2]),
                                    source: "hsv"
                                }, r))
                            } else if (e.hsl) {
                                var a = e.hsl.split(",");
                                Pr(e.hsl, "hsl") && (a[2] = a[2].replace("%", ""), a[1] = a[1].replace("%", ""), a[0] = a[0].replace("°", ""), 1 == f[1] ? f[1] = .01 : 1 == f[2] && (f[2] = .01), t({
                                    h: Number(a[0]),
                                    s: Number(a[1]),
                                    v: Number(a[2]),
                                    source: "hsl"
                                }, r))
                            }
                        },
                        u = i()({
                            default: {
                                wrap: {
                                    display: "flex",
                                    height: "100px",
                                    marginTop: "4px"
                                },
                                fields: {
                                    width: "100%"
                                },
                                column: {
                                    paddingTop: "10px",
                                    display: "flex",
                                    justifyContent: "space-between"
                                },
                                double: {
                                    padding: "0px 4.4px",
                                    boxSizing: "border-box"
                                },
                                input: {
                                    width: "100%",
                                    height: "38px",
                                    boxSizing: "border-box",
                                    padding: "4px 10% 3px",
                                    textAlign: "center",
                                    border: "1px solid #dadce0",
                                    fontSize: "11px",
                                    textTransform: "lowercase",
                                    borderRadius: "5px",
                                    outline: "none",
                                    fontFamily: "Roboto,Arial,sans-serif"
                                },
                                input2: {
                                    height: "38px",
                                    width: "100%",
                                    border: "1px solid #dadce0",
                                    boxSizing: "border-box",
                                    fontSize: "11px",
                                    textTransform: "lowercase",
                                    borderRadius: "5px",
                                    outline: "none",
                                    paddingLeft: "10px",
                                    fontFamily: "Roboto,Arial,sans-serif"
                                },
                                label: {
                                    textAlign: "center",
                                    fontSize: "12px",
                                    background: "#fff",
                                    position: "absolute",
                                    textTransform: "uppercase",
                                    color: "#3c4043",
                                    width: "35px",
                                    top: "-6px",
                                    left: "0",
                                    right: "0",
                                    marginLeft: "auto",
                                    marginRight: "auto",
                                    fontFamily: "Roboto,Arial,sans-serif"
                                },
                                label2: {
                                    left: "10px",
                                    textAlign: "center",
                                    fontSize: "12px",
                                    background: "#fff",
                                    position: "absolute",
                                    textTransform: "uppercase",
                                    color: "#3c4043",
                                    width: "32px",
                                    top: "-6px",
                                    fontFamily: "Roboto,Arial,sans-serif"
                                },
                                single: {
                                    flexGrow: "1",
                                    margin: "0px 4.4px"
                                }
                            }
                        }),
                        c = r.r + ", " + r.g + ", " + r.b,
                        p = Math.round(n.h) + "°, " + Math.round(100 * n.s) + "%, " + Math.round(100 * n.l) + "%",
                        f = Math.round(l.h) + "°, " + Math.round(100 * l.s) + "%, " + Math.round(100 * l.v) + "%";
                    return o.a.createElement("div", {
                        style: u.wrap,
                        className: "flexbox-fix"
                    }, o.a.createElement("div", {
                        style: u.fields
                    }, o.a.createElement("div", {
                        style: u.double
                    }, o.a.createElement(w, {
                        style: {
                            input: u.input,
                            label: u.label
                        },
                        label: "hex",
                        value: a,
                        onChange: s
                    })), o.a.createElement("div", {
                        style: u.column
                    }, o.a.createElement("div", {
                        style: u.single
                    }, o.a.createElement(w, {
                        style: {
                            input: u.input2,
                            label: u.label2
                        },
                        label: "rgb",
                        value: c,
                        onChange: s
                    })), o.a.createElement("div", {
                        style: u.single
                    }, o.a.createElement(w, {
                        style: {
                            input: u.input2,
                            label: u.label2
                        },
                        label: "hsv",
                        value: f,
                        onChange: s
                    })), o.a.createElement("div", {
                        style: u.single
                    }, o.a.createElement(w, {
                        style: {
                            input: u.input2,
                            label: u.label2
                        },
                        label: "hsl",
                        value: p,
                        onChange: s
                    })))))
                },
                wa = function(e) {
                    var t = e.width,
                        r = e.onChange,
                        n = e.rgb,
                        a = e.hsl,
                        l = e.hsv,
                        s = e.hex,
                        u = e.header,
                        c = e.styles,
                        p = void 0 === c ? {} : c,
                        f = e.className,
                        h = void 0 === f ? "" : f,
                        d = i()(Jt({
                            default: {
                                picker: {
                                    width: t,
                                    background: "#fff",
                                    border: "1px solid #dfe1e5",
                                    boxSizing: "initial",
                                    display: "flex",
                                    flexWrap: "wrap",
                                    borderRadius: "8px 8px 0px 0px"
                                },
                                head: {
                                    height: "57px",
                                    width: "100%",
                                    paddingTop: "16px",
                                    paddingBottom: "16px",
                                    paddingLeft: "16px",
                                    fontSize: "20px",
                                    boxSizing: "border-box",
                                    fontFamily: "Roboto-Regular,HelveticaNeue,Arial,sans-serif"
                                },
                                saturation: {
                                    width: "70%",
                                    padding: "0px",
                                    position: "relative",
                                    overflow: "hidden"
                                },
                                swatch: {
                                    width: "30%",
                                    height: "228px",
                                    padding: "0px",
                                    background: "rgba(" + n.r + ", " + n.g + ", " + n.b + ", 1)",
                                    position: "relative",
                                    overflow: "hidden"
                                },
                                body: {
                                    margin: "auto",
                                    width: "95%"
                                },
                                controls: {
                                    display: "flex",
                                    boxSizing: "border-box",
                                    height: "52px",
                                    paddingTop: "22px"
                                },
                                color: {
                                    width: "32px"
                                },
                                hue: {
                                    height: "8px",
                                    position: "relative",
                                    margin: "0px 16px 0px 16px",
                                    width: "100%"
                                },
                                Hue: {
                                    radius: "2px"
                                }
                            }
                        }, p));
                    return o.a.createElement("div", {
                        style: d.picker,
                        className: "google-picker " + h
                    }, o.a.createElement("div", {
                        style: d.head
                    }, u), o.a.createElement("div", {
                        style: d.swatch
                    }), o.a.createElement("div", {
                        style: d.saturation
                    }, o.a.createElement(vr, {
                        hsl: a,
                        hsv: l,
                        pointer: ga,
                        onChange: r
                    })), o.a.createElement("div", {
                        style: d.body
                    }, o.a.createElement("div", {
                        style: d.controls,
                        className: "flexbox-fix"
                    }, o.a.createElement("div", {
                        style: d.hue
                    }, o.a.createElement(C, {
                        style: d.Hue,
                        hsl: a,
                        radius: "4px",
                        pointer: xa,
                        onChange: r
                    }))), o.a.createElement(ma, {
                        rgb: n,
                        hsl: a,
                        hex: s,
                        hsv: l,
                        onChange: r
                    })))
                };
            wa.propTypes = {
                width: k.a.oneOfType([k.a.string, k.a.number]),
                styles: k.a.object,
                header: k.a.string
            }, wa.defaultProps = {
                width: 652,
                styles: {},
                header: "Color picker"
            };
            Br(wa)
        }
    }
]);
//# sourceMappingURL=1179.dac7af26609feea4bfa9.js.map