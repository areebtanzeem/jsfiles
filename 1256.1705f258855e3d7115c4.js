(window.webpackJsonp = window.webpackJsonp || []).push([
    [1256], {
        1714: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return v
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "d", (function() {
                return j
            })), n.d(t, "b", (function() {
                return u
            })), n.d(t, "e", (function() {
                return s
            }));
            var r = n(0),
                a = n.n(r),
                o = n(7);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var l = Object(r.createContext)([null, o.noop, !0, o.noop]),
                u = function(e) {
                    var t = e.renderer,
                        n = e.children,
                        o = i(Object(r.useState)(null), 2),
                        c = o[0],
                        u = o[1],
                        s = i(Object(r.useState)(!0), 2),
                        m = s[0],
                        f = s[1],
                        d = Object(r.useRef)(!1);
                    return Object(r.useEffect)((function() {
                        var e = function(e) {
                                d.current && e.cancelable && e.preventDefault()
                            },
                            t = document.body;
                        return t.addEventListener("touchmove", e, {
                                passive: !1
                            }),
                            function() {
                                t.removeEventListener("touchmove", e)
                            }
                    }), []), Object(r.useEffect)((function() {
                        d.current = !!c
                    }), [!!c]), Object(r.useEffect)((function() {
                        if (c) {
                            var e = function(e) {
                                    var t, n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                        r = n.clientX,
                                        a = n.clientY;
                                    u((function(e) {
                                        return e ? Object.assign(Object.assign({}, e), {
                                            currX: r,
                                            currY: a
                                        }) : null
                                    }))
                                },
                                t = function() {
                                    setTimeout((function() {
                                        return u(null)
                                    }), 0)
                                },
                                n = document.body;
                            return n.classList.add("unselectable"), n.addEventListener("mousemove", e), n.addEventListener("touchmove", e), n.addEventListener("mouseup", t), n.addEventListener("touchend", t),
                                function() {
                                    n.classList.remove("unselectable"), n.removeEventListener("mousemove", e), n.removeEventListener("touchmove", e), n.removeEventListener("mouseup", t), n.removeEventListener("touchend", t)
                                }
                        }
                    }), [!!c]), a.a.createElement(l.Provider, {
                        value: [c, u, m, f]
                    }, t ? t(c) : n)
                };

            function s() {
                return Object(r.useContext)(l)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var d = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                v = function(e) {
                    var t = e.tag,
                        n = e.onDragStart,
                        o = e.onDragEnter,
                        i = e.onDragLeave,
                        c = e.onDragDrop,
                        l = e.id,
                        u = void 0 === l ? "" : l,
                        f = d(e, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        v = m(s(), 2),
                        p = v[0],
                        b = v[1],
                        y = function(e) {
                            var t;
                            null == n || n(e);
                            var r = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = r.clientX,
                                o = r.clientY;
                            b({
                                id: u,
                                initX: a,
                                initY: o,
                                currX: a,
                                currY: o
                            })
                        },
                        g = m(Object(r.useState)(!1), 2),
                        h = g[0],
                        E = g[1],
                        O = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (O.current) {
                            if (!p) {
                                if (!h) return;
                                return E(!1), void(c && c())
                            }
                            if (p.id === u) {
                                var e = O.current.getBoundingClientRect(),
                                    t = e.top,
                                    n = e.left,
                                    r = e.height,
                                    a = e.width;
                                if (p.currX >= n && p.currX <= n + a && p.currY >= t && p.currY <= t + r) {
                                    if (h) return;
                                    return E(!0), void(o && o())
                                }
                                h && (E(!1), i && i())
                            }
                        }
                    }), [p, u]), a.a.createElement(t, Object.assign(Object.assign({}, f), {
                        onMouseDown: y,
                        onTouchStart: y,
                        draggable: !1,
                        ref: O
                    }))
                };

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var y = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                g = function(e) {
                    var t = e.tag,
                        n = e.id,
                        r = void 0 === n ? "" : n,
                        o = e.onDragStart,
                        i = y(e, ["tag", "id", "onDragStart"]),
                        c = p(s(), 2)[1],
                        l = function(e) {
                            var t;
                            null == o || o(e);
                            var n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = n.clientX,
                                i = n.clientY;
                            c({
                                id: r,
                                initX: a,
                                initY: i,
                                currX: a,
                                currY: i
                            })
                        };
                    return a.a.createElement(t, Object.assign(Object.assign({}, i), {
                        onMouseDown: l,
                        onTouchStart: l,
                        draggable: !1
                    }))
                };

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return E(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? E(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var O = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                j = function(e) {
                    var t = e.tag,
                        n = e.onDragEnter,
                        o = e.onDragLeave,
                        i = e.onDragDrop,
                        c = e.id,
                        l = void 0 === c ? "" : c,
                        u = O(e, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        m = h(s(), 4),
                        f = m[0],
                        d = m[3],
                        v = h(Object(r.useState)(!1), 2),
                        p = v[0],
                        b = v[1],
                        y = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (y.current) {
                            if (!f) {
                                if (!p) return;
                                return b(!1), void(i && i())
                            }
                            var e = y.current.getBoundingClientRect(),
                                t = e.top,
                                r = e.left,
                                a = e.height,
                                c = e.width;
                            if (f.currX >= r && f.currX <= r + c && f.currY >= t && f.currY <= t + a) {
                                if (d(f.id === l), f.id !== l) return;
                                if (p) return;
                                return b(!0), void(n && n())
                            }
                            f.id === l && p && (b(!1), o && o())
                        }
                    }), [f, l]), a.a.createElement(t, Object.assign(Object.assign({}, u), {
                        ref: y
                    }))
                }
        },
        1732: function(e, t, n) {
            "use strict";

            function r(e) {
                return new Promise((function(t, n) {
                    var r = new FileReader;
                    r.onload = function(r) {
                        var a = r.target;
                        if (!a) return n();
                        var o = a.result,
                            i = new Image;
                        i.onload = function(r) {
                            var a = r.currentTarget;
                            if (!a) return n();
                            var i = a.width,
                                c = a.height;
                            t({
                                localUrl: o,
                                width: i,
                                height: c,
                                name: e.name,
                                byte: e.size,
                                type: e.type
                            })
                        }, i.src = o
                    }, r.readAsDataURL(e)
                }))
            }

            function a(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "file",
                    n = new FormData;
                return n.append(t, e), n
            }
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }))
        },
        2625: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                c = n(139),
                l = n(1692),
                u = n(1946),
                s = n(46),
                m = n(1699),
                f = n(44),
                d = n(1702),
                v = n(1714),
                p = n(15),
                b = n(175),
                y = n(1693),
                g = n(216),
                h = n(1697),
                E = n(1700),
                O = n(1698),
                j = n(1732),
                w = n(1936),
                I = n(2035),
                S = n(1931),
                N = n(215),
                _ = n(1694),
                C = function(e) {
                    e.currentTarget.value = null
                },
                x = function(e) {
                    return e.map((function(e) {
                        return Object.assign(Object.assign({}, e), {
                            tempId: e.serviceId
                        })
                    }))
                };

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return k(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var M = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                U = function(e) {
                    var t = e.imageFile,
                        n = e.imageUrl,
                        o = e.linkUrl,
                        i = e.onClose,
                        l = e.onSubmit,
                        u = Object(c.a)().t,
                        s = function(e) {
                            return Object(f.c)((function(t, n) {
                                return {
                                    type: "alert",
                                    title: e,
                                    onConfirm: n
                                }
                            }))
                        },
                        m = A(Object(g.d)({
                            imageFile: t,
                            imageUrl: null != n ? n : "",
                            linkUrl: null != o ? o : ""
                        }), 2),
                        d = m[0],
                        v = m[1],
                        p = Object(r.useRef)(null),
                        b = function() {
                            return d.imageUrl ? d.linkUrl ? /^(http|https):\/\/./.test(d.linkUrl) ? void l(d) : s(u("customize.pcweb.alert.falseurl.tit")) : s(u("customize.pcapp.alert.nourl.tit")) : s(u("customize.pcapp.alert.noicon.tit"))
                        };
                    return a.a.createElement(_.a, null, a.a.createElement(N.a, {
                        className: "ly_common ly_custom_menu_pcapp ly_page ly_fadein"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, u("customize.pcapp.iconupload.lyrtit")), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: i
                    }, u("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: b
                    }, u("common.confirm"))), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement("label", {
                        htmlFor: "iconimage3"
                    }, u("customize.mobileapp.iconimage.lbl"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "upload_box"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        id: "iconimage3",
                        value: d.imageUrl,
                        readOnly: !0
                    }), a.a.createElement("input", {
                        type: "file",
                        className: "blind",
                        id: "imgUpload3",
                        onChange: function(e) {
                            var t = e.currentTarget;
                            return M(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, r, a, o, i, c, l, m, f, b;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return a = null === (n = null == t ? void 0 : t.files) || void 0 === n ? void 0 : n[0], e.next = 3, Object(j.b)(a);
                                        case 3:
                                            if (o = e.sent, i = o.type, c = o.name, l = o.width, m = o.height, f = o.byte, b = o.localUrl, i.match(/png$/) && c.match(/^[\w()\-_&%’.,]+$/)) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.abrupt("return", s(u("customize.alert.falseextension.tit")));
                                        case 7:
                                            if (i.match(/png$/) && 54 === l && 54 === m) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.abrupt("return", s(u("customize.pcapp.alert.falseextension.tit")));
                                        case 9:
                                            if (!(f > 1048576)) {
                                                e.next = 11;
                                                break
                                            }
                                            return e.abrupt("return", s(u("customize.alert.max1mb.tit")));
                                        case 11:
                                            v({
                                                imageFile: a,
                                                imageUrl: b
                                            }), d.linkUrl || null === (r = p.current) || void 0 === r || r.focus();
                                        case 13:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        onClick: C
                    }), a.a.createElement("label", {
                        htmlFor: "imgUpload3",
                        className: "file_upload"
                    }, u("customize.mobileapp.upload.lbl"))))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement("label", {
                        htmlFor: "linkurl3"
                    }, u("audit.log.admin.detail.drive_link_history.linkUrl"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        autoComplete: "off",
                        id: "linkurl3",
                        ref: p,
                        placeholder: "".concat(u("customize.mobileapp.example.plhd"), " https://ul-example.com"),
                        value: d.linkUrl,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            v({
                                linkUrl: t.value
                            })
                        },
                        onKeyPress: function(e) {
                            "Enter" === e.key && b()
                        }
                    }))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: i
                    }, u("common.close"))))
                },
                D = n(1976),
                T = function(e) {
                    var t = e.colors,
                        n = e.serviceMenus,
                        r = e.customMenus,
                        o = Object(c.a)().t,
                        l = null == t ? void 0 : t.pcAppMainColor,
                        u = !t || Object(D.c)(t) ? void 0 : t.pcAppFontColor,
                        m = null == t ? void 0 : t.mobileAppFabColor,
                        f = !t || Object(D.c)(t) ? s.e.WHITE : t.pcAppFontColor,
                        d = function(e, t) {
                            var n = e.length + t.length > 6,
                                r = n ? 5 : 6,
                                a = Math.min(e.length, r),
                                o = Math.min(t.length, r - a);
                            return {
                                isMoreLayerVisible: n,
                                servicePreviewMenus: e.slice(0, a),
                                serviceMoreLayerMenus: e.slice(a),
                                customPreviewMenus: t.slice(0, o),
                                customMoreLayerMenus: t.slice(o)
                            }
                        }(n, r),
                        v = d.isMoreLayerVisible,
                        p = d.servicePreviewMenus,
                        b = d.serviceMoreLayerMenus,
                        y = d.customPreviewMenus,
                        g = d.customMoreLayerMenus;
                    return a.a.createElement("div", {
                        className: i()("preview_area", {
                            font_black: u === s.e.PCAPP_BLACK,
                            font_white: u === s.e.WHITE
                        })
                    }, t && a.a.createElement("div", {
                        className: "preview app_pc"
                    }, a.a.createElement("div", {
                        className: "main_color",
                        style: {
                            backgroundColor: l
                        }
                    }, a.a.createElement("ul", {
                        className: "custom_menu_list"
                    }, p.map((function(e) {
                        return a.a.createElement("li", {
                            key: e,
                            className: w.a[e]
                        }, a.a.createElement("i", {
                            className: "blind"
                        }, w.c[e]))
                    })), y.map((function(e) {
                        return a.a.createElement("li", {
                            key: e.tempId,
                            className: "custom"
                        }, a.a.createElement("img", {
                            src: e.imageUrl,
                            alt: e.linkUrl
                        }))
                    })), v && a.a.createElement("li", {
                        className: "more focus"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, o("customize.mobileapp.moremenu.lbl")))), v && a.a.createElement("div", {
                        className: "layer_service"
                    }, !!b.length && a.a.createElement("ul", {
                        className: "service_list"
                    }, b.map((function(e) {
                        return a.a.createElement("li", {
                            key: e
                        }, a.a.createElement("span", {
                            className: "uico_".concat(w.a[e])
                        }, a.a.createElement("span", {
                            className: "text"
                        }, w.c[e])))
                    }))), !!g.length && a.a.createElement("div", {
                        className: "custom_service_area"
                    }, a.a.createElement("strong", {
                        className: "title"
                    }, o("gnb.shortcut.pcapp")), a.a.createElement("ul", {
                        className: "custom_service_list"
                    }, g.map((function(e) {
                        return a.a.createElement("li", {
                            key: e.tempId
                        }, a.a.createElement("img", {
                            src: e.imageUrl,
                            alt: e.linkUrl
                        }))
                    }))))), a.a.createElement("ul", {
                        className: "menu_list"
                    }, a.a.createElement("li", {
                        className: "contact"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, o("common.service.contact"))), a.a.createElement("li", {
                        className: "chat"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, o("common.service.message")))), a.a.createElement("span", {
                        className: "btn_fab",
                        style: {
                            backgroundColor: m,
                            color: f
                        }
                    }))))
                };

            function P(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? L(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var z = function(e) {
                var t = e.serviceCode,
                    n = P(Object(v.e)(), 1)[0];
                if (!n) return null;
                var r = n.initX,
                    o = n.initY,
                    i = n.currX,
                    c = n.currY,
                    l = {
                        display: "block",
                        position: "fixed",
                        pointerEvents: "none",
                        top: o,
                        left: r,
                        transform: "translate(".concat(i - r - 27, "px, ").concat(c - o - 24, "px)")
                    };
                return a.a.createElement("div", {
                    className: "ly_move",
                    style: l
                }, a.a.createElement("div", {
                    className: "item"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "uico_".concat(w.a[t])
                }, w.c[t])))
            };

            function R(e) {
                return function(e) {
                    if (Array.isArray(e)) return Y(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || X(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || X(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                if (e) {
                    if ("string" == typeof e) return Y(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Y(e, t) : void 0
                }
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var $ = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                B = (t.default = function() {
                    var e, t, n, o, N = Object(c.a)().t,
                        _ = Object(S.b)().pcAppBlocked,
                        C = Object(p.e)().data,
                        A = Object(I.a)(),
                        k = Object(u.a)("".concat(s.h.getCustomColors), (function() {
                            return s.h.getCustomColors().then((function(e) {
                                return e.data
                            }))
                        })).data,
                        M = F(Object(r.useState)([]), 2),
                        D = M[0],
                        P = M[1];
                    Object(r.useEffect)((function() {
                        s.h.getCustomPCAppServiceMenus().then((function(e) {
                            var t = e.data;
                            P(t.barMenuDTOS.map((function(e) {
                                return e.serviceCode
                            }))), H({
                                serviceMenus: !0
                            })
                        }))
                    }), []);
                    var L = F(Object(r.useState)([]), 2),
                        X = L[0],
                        Y = L[1];
                    Object(r.useEffect)((function() {
                        s.h.getCustomPCAppCustomMenus().then((function(e) {
                            var t = e.data;
                            Y(x(t.customIconDTOS)), H({
                                customMenus: !0
                            })
                        }))
                    }), []);
                    var K = F(Object(g.d)({
                            serviceMenus: !1,
                            customMenus: !1
                        }), 2),
                        V = K[0],
                        H = K[1],
                        J = V.serviceMenus && V.customMenus,
                        W = Object(r.useMemo)((function() {
                            return J ? {
                                serviceMenus: D,
                                customMenus: X
                            } : null
                        }), [J, D, X]),
                        q = F(Object(d.a)(W), 2),
                        G = q[0],
                        Q = q[1],
                        Z = !(!(null === (e = G.added) || void 0 === e ? void 0 : e.serviceMenus) && !(null === (t = G.removed) || void 0 === t ? void 0 : t.serviceMenus)),
                        ee = !(!(null === (n = G.added) || void 0 === n ? void 0 : n.customMenus) && !(null === (o = G.removed) || void 0 === o ? void 0 : o.customMenus)),
                        te = Z || ee,
                        ne = F(Object(r.useState)(), 2),
                        re = ne[0],
                        ae = ne[1],
                        oe = function(e) {
                            return function() {
                                ae(e)
                            }
                        },
                        ie = function(e) {
                            var t = e.hoverId,
                                n = e.hoverType;
                            return function() {
                                ae((function(e) {
                                    return e ? Object.assign(Object.assign({}, e), {
                                        hoverId: t,
                                        hoverType: n
                                    }) : void 0
                                }))
                            }
                        },
                        ce = function() {
                            ae((function(e) {
                                return e ? {
                                    type: e.type,
                                    targetId: e.targetId
                                } : void 0
                            }))
                        },
                        le = function() {
                            if ((null == re ? void 0 : re.hoverId) && (null == re ? void 0 : re.hoverType)) {
                                var e = re.targetId,
                                    t = re.hoverId,
                                    n = re.hoverType;
                                if (re.hoverId !== e) {
                                    var r = D.find((function(t) {
                                        return t === e
                                    }));
                                    if (r) {
                                        var a = D.filter((function(t) {
                                                return t !== e
                                            })),
                                            o = a.findIndex((function(e) {
                                                return e === t
                                            })),
                                            i = "left" === n ? o : o + 1;
                                        P([].concat(R(a.slice(0, i)), [r], R(a.slice(i))))
                                    }
                                }
                            }
                        },
                        ue = function() {
                            if ((null == re ? void 0 : re.hoverId) && (null == re ? void 0 : re.hoverType)) {
                                var e = re.targetId,
                                    t = re.hoverId,
                                    n = re.hoverType;
                                if (re.hoverId !== e) {
                                    var r = X.find((function(t) {
                                        return t.tempId === e
                                    }));
                                    if (r) {
                                        var a = X.filter((function(t) {
                                                return t.tempId !== e
                                            })),
                                            o = a.findIndex((function(e) {
                                                return e.tempId === t
                                            })),
                                            i = "top" === n ? o : o + 1;
                                        Y([].concat(R(a.slice(0, i)), [r], R(a.slice(i))))
                                    }
                                }
                            }
                        },
                        se = F(Object(r.useState)({
                            opened: !1
                        }), 2),
                        me = se[0],
                        fe = se[1],
                        de = function(e) {
                            return function() {
                                return $(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var n;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, Object(f.c)((function(e, t) {
                                                    return {
                                                        type: "alert",
                                                        title: N("customize.pcweb.alert.deletemenu.tit"),
                                                        onCancel: t,
                                                        onDelete: e
                                                    }
                                                }));
                                            case 2:
                                                n = X.filter((function(t) {
                                                    return t.tempId !== e
                                                })), Y(n);
                                            case 4:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        },
                        ve = D.filter((function(e) {
                            return Object(w.b)(e, C)
                        }));
                    return a.a.createElement(y.c, {
                        breadcrumbs: [{
                            label: N("gnb.settings")
                        }],
                        banners: R(_ ? [m.b.BLOCK_FREE_PLAN] : [])
                    }, a.a.createElement(y.b, {
                        className: "general",
                        taskClassName: i()({
                            ui_freeplus: _
                        }),
                        title: N("customize.pgtit"),
                        guide: "/adm-setcustom-pca-qm",
                        tabs: A,
                        task: a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "btn_cancel",
                            onClick: function() {
                                return $(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, n;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return b.a.show(), e.prev = 1, e.next = 4, s.h.getCustomPCAppServiceMenus(!0);
                                            case 4:
                                                t = e.sent, n = t.data, P(n.barMenuDTOS.map((function(e) {
                                                    return e.serviceCode
                                                }))), Y([]);
                                            case 8:
                                                return e.prev = 8, b.a.hide(), e.finish(8);
                                            case 11:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [1, , 8, 11]
                                    ])
                                })))
                            }
                        }, N("common.init")), a.a.createElement("button", {
                            type: "button",
                            className: "btn_save",
                            disabled: !te,
                            onClick: function() {
                                return $(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, Object(f.c)((function(e, t) {
                                                    return {
                                                        title: N("common.alert.confirmsave.tit"),
                                                        description: N("common.alert.confirmsave.desc.later"),
                                                        onCancel: t,
                                                        onConfirm: e
                                                    }
                                                }));
                                            case 2:
                                                return b.a.show(), t = Object(w.d)(D), e.next = 6, Promise.all([].concat(R(Z ? [s.h.setCustomPCAppServiceMenus({
                                                    serviceCodes: t
                                                })] : []), R(ee ? [$(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    var t;
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                return e.next = 2, Promise.all(X.map((function(e) {
                                                                    return $(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                                        var n, r, a;
                                                                        return regeneratorRuntime.wrap((function(t) {
                                                                            for (;;) switch (t.prev = t.next) {
                                                                                case 0:
                                                                                    if (!e.imageFile) {
                                                                                        t.next = 7;
                                                                                        break
                                                                                    }
                                                                                    return n = Object(j.a)(e.imageFile, "logoFile"), t.next = 4, s.h.uploadImage("custom_icon", n);
                                                                                case 4:
                                                                                    return r = t.sent, a = r.data, t.abrupt("return", {
                                                                                        serviceId: e.serviceId,
                                                                                        imageUrl: a.photoUrl,
                                                                                        linkUrl: e.linkUrl
                                                                                    });
                                                                                case 7:
                                                                                    return t.abrupt("return", {
                                                                                        serviceId: e.serviceId,
                                                                                        imageUrl: e.imageUrl,
                                                                                        linkUrl: e.linkUrl
                                                                                    });
                                                                                case 8:
                                                                                case "end":
                                                                                    return t.stop()
                                                                            }
                                                                        }), t)
                                                                    })))
                                                                })));
                                                            case 2:
                                                                return t = e.sent, e.abrupt("return", s.h.setCustomPCAppCustomMenus({
                                                                    customIconDTOS: t
                                                                }).then((function(e) {
                                                                    var t = e.data;
                                                                    return Y(x(t.customIconDTOS))
                                                                })));
                                                            case 4:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e)
                                                })))] : []))).catch((function() {
                                                    return Object(f.c)((function(e, t) {
                                                        return {
                                                            type: "alert",
                                                            title: N("default.error.msg2"),
                                                            onConfirm: t
                                                        }
                                                    }))
                                                })).finally(b.a.hide);
                                            case 6:
                                                Object(h.a)(N("customize.mobileapp.alert.savecomplete.tit")), Q();
                                            case 8:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, N("common.save"))),
                        supportsSmallView: !1,
                        onLeave: function(e) {
                            return $(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!te) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(O.a)();
                                        case 3:
                                            return t.abrupt("return", e());
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }, me.opened && a.a.createElement(U, Object.assign({
                        onClose: function() {
                            return fe({
                                opened: !1
                            })
                        },
                        onSubmit: function(e) {
                            var t = e.imageFile,
                                n = e.imageUrl,
                                r = e.linkUrl,
                                a = R(X);
                            if (me.tempId) {
                                var o = X.findIndex((function(e) {
                                    return e.tempId === me.tempId
                                }));
                                if (-1 === o) return;
                                a[o] = Object.assign(Object.assign({}, a[o]), {
                                    imageFile: t,
                                    imageUrl: n,
                                    linkUrl: r
                                })
                            } else a.push({
                                tempId: Date.now(),
                                serviceId: null,
                                imageFile: t,
                                imageUrl: n,
                                linkUrl: r
                            });
                            Y(a), fe({
                                opened: !1
                            })
                        }
                    }, X.find((function(e) {
                        return e.tempId === me.tempId
                    })))), a.a.createElement("div", {
                        className: i()("custom_cover", {
                            ui_freeplus: _
                        })
                    }, a.a.createElement(T, {
                        colors: k,
                        serviceMenus: ve,
                        customMenus: X
                    }), a.a.createElement("div", {
                        className: "custom_area"
                    }, a.a.createElement("div", {
                        className: "set_tit"
                    }, a.a.createElement("h5", null, N("customize.common.header.serviceorder"), a.a.createElement(E.b, null, N("customize.pcapp.serviceorder.tooltip")))), a.a.createElement("div", {
                        className: "tab_set_list"
                    }, a.a.createElement(v.b, {
                        renderer: function(e) {
                            return a.a.createElement(v.a, {
                                tag: "ol",
                                onDragLeave: ce
                            }, ve.map((function(t) {
                                var n = null != re ? re : {},
                                    r = n.type,
                                    o = n.hoverId,
                                    c = n.hoverType,
                                    l = n.targetId,
                                    u = e && "serviceMenu" === r && {
                                        target: o === t && "left" === c,
                                        target_last: o === t && "right" === c,
                                        selected: l === t
                                    };
                                return a.a.createElement(v.a, {
                                    key: t,
                                    tag: "li",
                                    className: i()("item", u),
                                    style: B.container,
                                    onDragStart: oe({
                                        type: "serviceMenu",
                                        targetId: t
                                    }),
                                    onDragDrop: le
                                }, a.a.createElement(v.a, {
                                    tag: "div",
                                    style: B.left,
                                    onDragEnter: ie({
                                        hoverId: t,
                                        hoverType: "left"
                                    })
                                }), a.a.createElement(v.a, {
                                    tag: "div",
                                    style: B.right,
                                    onDragEnter: ie({
                                        hoverId: t,
                                        hoverType: "right"
                                    })
                                }), a.a.createElement("button", {
                                    type: "button",
                                    className: "uico_".concat(w.a[t])
                                }, w.c[t]))
                            })), re && "serviceMenu" === re.type && a.a.createElement(z, {
                                serviceCode: re.targetId
                            }))
                        }
                    })), a.a.createElement("div", {
                        className: "set_tit"
                    }, a.a.createElement("h5", null, N("customize.common.header.iconmenu"), a.a.createElement(E.b, null, a.a.createElement(l.a, {
                        i18nKey: "customize.pcapp.iconmenu.tooltip"
                    }))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_add",
                        onClick: function() {
                            return fe({
                                opened: !0
                            })
                        },
                        disabled: X.length >= 35
                    }, N("common.add"))), a.a.createElement("div", {
                        className: "set_list draggable"
                    }, X.length > 0 ? a.a.createElement(v.b, {
                        renderer: function(e) {
                            return a.a.createElement(v.a, {
                                tag: "ol"
                            }, X.map((function(t, n) {
                                var r = t.tempId,
                                    o = t.imageUrl,
                                    c = t.linkUrl,
                                    l = null != re ? re : {},
                                    u = l.type,
                                    s = l.hoverId,
                                    m = l.hoverType,
                                    f = l.targetId,
                                    d = e && "customMenu" === u && {
                                        dragging: f === r,
                                        drop_top: s === r && "top" === m,
                                        drop: s === r && "bottom" === m
                                    };
                                return a.a.createElement(v.a, {
                                    tag: "li",
                                    key: r,
                                    className: i()("item", d),
                                    onDragDrop: ue
                                }, a.a.createElement(v.a, {
                                    tag: "div",
                                    style: B.top,
                                    onDragEnter: ie({
                                        hoverId: r,
                                        hoverType: "top"
                                    })
                                }), a.a.createElement(v.a, {
                                    tag: "div",
                                    style: B.bottom,
                                    onDragEnter: ie({
                                        hoverId: r,
                                        hoverType: "bottom"
                                    })
                                }), a.a.createElement("div", {
                                    className: "order"
                                }, a.a.createElement("em", null, n + 1), a.a.createElement(v.a, {
                                    tag: "button",
                                    type: "button",
                                    className: "btn_drag",
                                    onDragStart: oe({
                                        type: "customMenu",
                                        targetId: r
                                    })
                                }, a.a.createElement("span", {
                                    className: "cst_tooltip"
                                }, N("common.grabber.tooltip")))), a.a.createElement("div", {
                                    className: "icon"
                                }, a.a.createElement("img", {
                                    src: o,
                                    alt: "",
                                    width: "24",
                                    height: "24"
                                })), a.a.createElement("div", {
                                    className: "info"
                                }, a.a.createElement("p", {
                                    className: "name"
                                }, c)), a.a.createElement("div", {
                                    className: "btn"
                                }, a.a.createElement("button", {
                                    type: "button",
                                    className: "btn_edit",
                                    onClick: function() {
                                        return fe({
                                            opened: !0,
                                            tempId: r
                                        })
                                    }
                                }, N("common.modify")), a.a.createElement("button", {
                                    type: "button",
                                    className: "btn_remove",
                                    onClick: de(r)
                                }, N("common.delete"))))
                            })))
                        }
                    }) : a.a.createElement("p", {
                        className: "empty"
                    }, N("customize.mobileapp.noexistmenu.lbl")))))))
                }, {
                    container: {
                        position: "relative"
                    },
                    left: {
                        position: "absolute",
                        top: 0,
                        left: 0,
                        bottom: 0,
                        width: "50%",
                        zIndex: -1
                    },
                    right: {
                        position: "absolute",
                        top: 0,
                        right: 0,
                        bottom: 0,
                        width: "50%",
                        zIndex: -1
                    },
                    top: {
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "50%",
                        zIndex: -1
                    },
                    bottom: {
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "50%",
                        zIndex: -1
                    }
                })
        }
    }
]);
//# sourceMappingURL=1256.1705f258855e3d7115c4.js.map