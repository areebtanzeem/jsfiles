(window.webpackJsonp = window.webpackJsonp || []).push([
    [1188], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "e", (function() {
                return O
            })), n.d(t, "d", (function() {
                return N.a
            })), n.d(t, "b", (function() {
                return w.a
            }));
            var r = n(0),
                a = n.n(r),
                c = n(214),
                o = n(21),
                l = n.n(o),
                i = n(45),
                u = n(139),
                s = n(1692),
                m = n(1699),
                d = n(142);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var b = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        o = e.direction,
                        y = e.message,
                        b = e.children,
                        p = Object(u.a)().t,
                        v = Object(m.c)(),
                        g = f(Object(r.useState)(!1), 2),
                        h = g[0],
                        _ = g[1],
                        E = Object(r.useRef)(null),
                        j = Object(r.useRef)(!1),
                        I = function() {
                            j.current = !1, setTimeout((function() {
                                j.current || _(!1)
                            }), 100)
                        },
                        O = i.isMobile ? {
                            onClick: function() {
                                _((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                j.current = !0, _(!0)
                            },
                            onMouseLeave: I
                        };
                    return Object(d.e)(E, I), n ? a.a.createElement("div", Object.assign({
                        ref: E,
                        className: l()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, O), b, h && a.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(o)
                    }, "freeplan" === t ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [a.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), a.a.createElement(c.b, {
                        onClick: v
                    }, p("tooltip.fr02"))) : y && a.a.createElement("p", {
                        className: "msg"
                    }, y))) : a.a.createElement(a.a.Fragment, null, b)
                },
                p = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                v = function(e) {
                    var t = e.children,
                        n = e.className;
                    return a.a.createElement("div", {
                        className: n
                    }, t)
                },
                g = function(e) {
                    var t = e.children,
                        n = e.open,
                        c = e.desc,
                        o = e.close,
                        l = e.Tag,
                        i = void 0 === l ? v : l,
                        s = e.className,
                        m = void 0 === s ? "help_box" : s,
                        d = e.shouldShow,
                        f = void 0 !== d && d,
                        y = e.iconClassName,
                        b = void 0 === y ? "ico_help" : y,
                        g = e.iconDesc,
                        h = void 0 === g ? "help" : g,
                        _ = e.style,
                        E = void 0 === _ ? {} : _,
                        j = p(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        I = Object(u.a)().t,
                        O = r.Fragment === i ? {} : {
                            className: m
                        },
                        N = Object(r.useRef)(null),
                        w = Object(r.useRef)(null),
                        S = Object(r.useCallback)((function(e) {
                            N.current && N.current.contains(e.target) || w.current && w.current.contains(e.target) || o()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", S),
                            function() {
                                document.body.removeEventListener("click", S)
                            }
                    }), []), a.a.createElement(i, Object.assign({}, O), a.a.createElement("a", Object.assign({
                        href: "#",
                        className: b
                    }, j, {
                        ref: N
                    }), h), t, f && a.a.createElement("div", {
                        className: "ly_tooltip",
                        style: E,
                        ref: w
                    }, a.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, c), a.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: j.onClose
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, I("common.closetooltip.label.btn")))))
                };

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function _(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function E(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != h(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return I(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? I(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function O() {
                var e = j(Object(r.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? _(Object(n), !0).forEach((function(t) {
                            E(e, t, n[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _(Object(n)).forEach((function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                        }))
                    }
                    return e
                }({
                    shouldShow: t
                }, {
                    onClose: function(e) {
                        e.preventDefault(), n(!1)
                    },
                    open: function() {
                        n(!0)
                    },
                    close: function() {
                        n(!1)
                    },
                    onClick: function(e) {
                        e.preventDefault(), n((function(e) {
                            return !e
                        }))
                    }
                })
            }
            var N = n(1701),
                w = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return y
            }));
            var r = n(0),
                a = n.n(r),
                c = n(21),
                o = n.n(c),
                l = n(12),
                i = n.n(l),
                u = n(139),
                s = n(142),
                m = n(37);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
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

            function y(e) {
                var t = e.children,
                    n = e.direction,
                    c = e.useCloseButton,
                    l = void 0 !== c && c,
                    i = e.className,
                    f = void 0 === i ? "" : i,
                    y = e.isDisabled,
                    b = void 0 !== y && y,
                    p = e.initialOpened,
                    v = void 0 !== p && p,
                    g = e.onToggle,
                    h = void 0 === g ? function() {} : g,
                    _ = Object(u.a)().t,
                    E = d(Object(r.useState)(v), 2),
                    j = E[0],
                    I = E[1],
                    O = Object(r.useRef)(),
                    N = Object(s.d)((function(e) {
                        var t = e.target;
                        O.current.contains(t) || I(!1)
                    }));
                return Object(r.useEffect)((function() {
                    h(j)
                }), [j]), a.a.createElement("div", {
                    className: "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: o()("ico_help", {
                        on: j
                    }, f),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !b && I((function(e) {
                            return !e
                        }))
                    })),
                    style: b ? {
                        cursor: "default"
                    } : null,
                    ref: O
                }, a.a.createElement("i", {
                    className: "blind"
                }, _("common.help"))), j && a.a.createElement("div", {
                    className: o()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: N,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, l && a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return I(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, _("common.closetooltip.label.btn")))))
            }
            y.propTypes = {
                children: i.a.node.isRequired,
                direction: i.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: i.a.bool,
                className: i.a.any,
                isDisabled: i.a.bool,
                initialOpened: i.a.bool,
                onToggle: i.a.func
            }
        },
        1714: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return y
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
                c = n(7);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var i = Object(r.createContext)([null, c.noop, !0, c.noop]),
                u = function(e) {
                    var t = e.renderer,
                        n = e.children,
                        c = o(Object(r.useState)(null), 2),
                        l = c[0],
                        u = c[1],
                        s = o(Object(r.useState)(!0), 2),
                        m = s[0],
                        d = s[1],
                        f = Object(r.useRef)(!1);
                    return Object(r.useEffect)((function() {
                        var e = function(e) {
                                f.current && e.cancelable && e.preventDefault()
                            },
                            t = document.body;
                        return t.addEventListener("touchmove", e, {
                                passive: !1
                            }),
                            function() {
                                t.removeEventListener("touchmove", e)
                            }
                    }), []), Object(r.useEffect)((function() {
                        f.current = !!l
                    }), [!!l]), Object(r.useEffect)((function() {
                        if (l) {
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
                    }), [!!l]), a.a.createElement(i.Provider, {
                        value: [l, u, m, d]
                    }, t ? t(l) : n)
                };

            function s() {
                return Object(r.useContext)(i)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                y = function(e) {
                    var t = e.tag,
                        n = e.onDragStart,
                        c = e.onDragEnter,
                        o = e.onDragLeave,
                        l = e.onDragDrop,
                        i = e.id,
                        u = void 0 === i ? "" : i,
                        d = f(e, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        y = m(s(), 2),
                        b = y[0],
                        p = y[1],
                        v = function(e) {
                            var t;
                            null == n || n(e);
                            var r = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = r.clientX,
                                c = r.clientY;
                            p({
                                id: u,
                                initX: a,
                                initY: c,
                                currX: a,
                                currY: c
                            })
                        },
                        g = m(Object(r.useState)(!1), 2),
                        h = g[0],
                        _ = g[1],
                        E = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (E.current) {
                            if (!b) {
                                if (!h) return;
                                return _(!1), void(l && l())
                            }
                            if (b.id === u) {
                                var e = E.current.getBoundingClientRect(),
                                    t = e.top,
                                    n = e.left,
                                    r = e.height,
                                    a = e.width;
                                if (b.currX >= n && b.currX <= n + a && b.currY >= t && b.currY <= t + r) {
                                    if (h) return;
                                    return _(!0), void(c && c())
                                }
                                h && (_(!1), o && o())
                            }
                        }
                    }), [b, u]), a.a.createElement(t, Object.assign(Object.assign({}, d), {
                        onMouseDown: v,
                        onTouchStart: v,
                        draggable: !1,
                        ref: E
                    }))
                };

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var v = function(e, t) {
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
                        c = e.onDragStart,
                        o = v(e, ["tag", "id", "onDragStart"]),
                        l = b(s(), 2)[1],
                        i = function(e) {
                            var t;
                            null == c || c(e);
                            var n = (null === (t = e.touches) || void 0 === t ? void 0 : t[0]) || e,
                                a = n.clientX,
                                o = n.clientY;
                            l({
                                id: r,
                                initX: a,
                                initY: o,
                                currX: a,
                                currY: o
                            })
                        };
                    return a.a.createElement(t, Object.assign(Object.assign({}, o), {
                        onMouseDown: i,
                        onTouchStart: i,
                        draggable: !1
                    }))
                };

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var E = function(e, t) {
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
                        c = e.onDragLeave,
                        o = e.onDragDrop,
                        l = e.id,
                        i = void 0 === l ? "" : l,
                        u = E(e, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        m = h(s(), 4),
                        d = m[0],
                        f = m[3],
                        y = h(Object(r.useState)(!1), 2),
                        b = y[0],
                        p = y[1],
                        v = Object(r.useRef)(null);
                    return Object(r.useEffect)((function() {
                        if (v.current) {
                            if (!d) {
                                if (!b) return;
                                return p(!1), void(o && o())
                            }
                            var e = v.current.getBoundingClientRect(),
                                t = e.top,
                                r = e.left,
                                a = e.height,
                                l = e.width;
                            if (d.currX >= r && d.currX <= r + l && d.currY >= t && d.currY <= t + a) {
                                if (f(d.id === i), d.id !== i) return;
                                if (b) return;
                                return p(!0), void(n && n())
                            }
                            d.id === i && b && (p(!1), c && c())
                        }
                    }), [d, i]), a.a.createElement(t, Object.assign(Object.assign({}, u), {
                        ref: v
                    }))
                }
        },
        1756: function(e, t, n) {
            "use strict";
            var r = n(10),
                a = n(7),
                c = n.n(a),
                o = n(30),
                l = n(34),
                i = n(42);

            function u(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function s(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, m(r.key), r)
                }
            }

            function m(e) {
                var t = function(e, t) {
                    if ("object" != p(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != p(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == p(t) ? t : t + ""
            }

            function d(e, t) {
                return (d = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function f(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = b(e);
                    if (t) {
                        var a = b(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return y(this, n)
                }
            }

            function y(e, t) {
                if (t && ("object" == p(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function b(e) {
                return (b = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function p(e) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var v = function(e, t, n, r) {
                    var a, c = arguments.length,
                        o = c < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : p(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, n, r);
                    else
                        for (var l = e.length - 1; l >= 0; l--)(a = e[l]) && (o = (c < 3 ? a(o) : c > 3 ? a(t, n, o) : a(t, n)) || o);
                    return c > 3 && o && Object.defineProperty(t, n, o), o
                },
                g = function(e) {
                    ! function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(e, "prototype", {
                            writable: !1
                        }), t && d(e, t)
                    }(i, e);
                    var t, n, a, o = f(i);

                    function i() {
                        return u(this, i), o.apply(this, arguments)
                    }
                    return t = i, (n = [{
                        key: "getCalendarList",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                r = e.targetUserId;
                            return this.get("/v1/admin/tenants/".concat(t, "/domains/").concat(n, "/calendarList"), {
                                params: {
                                    targetUserId: r
                                }
                            }).then((function(e) {
                                return e.data.map((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        calendarName: c.a.unescape(e.calendarName)
                                    })
                                }))
                            }))
                        }
                    }, {
                        key: "getResourceCategoryList",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                r = "/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories");
                            return this.get(r).then((function(e) {
                                return e.data.map((function(e) {
                                    return function e(t) {
                                        return Object.assign(Object.assign({}, t), {
                                            categoryName: c.a.unescape(t.categoryName),
                                            childResourceCategoryList: t.childResourceCategoryList.map((function(t) {
                                                return e(t)
                                            }))
                                        })
                                    }(e)
                                }))
                            }))
                        }
                    }, {
                        key: "updateResourceCategoryListOrder",
                        value: function(e, t) {
                            var n = e.tenantId,
                                r = e.domainId,
                                a = e.categoryId;
                            return this.put("/v2/admin/tenants/".concat(n, "/domains/").concat(r, "/categories/").concat(a), t)
                        }
                    }, {
                        key: "getResourceList",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                r = e.categoryId,
                                a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            return this.get("/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories/").concat(r, "/resourceList"), {
                                params: {
                                    filterOption: a
                                }
                            }).then((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    data: e.data.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            resourceName: c.a.unescape(e.resourceName)
                                        })
                                    }))
                                })
                            }))
                        }
                    }, {
                        key: "createResourceCategory",
                        value: function(e, t) {
                            var n = e.tenantId,
                                r = e.domainId;
                            return this.post("/v2/admin/tenants/".concat(n, "/domains/").concat(r, "/categories"), t)
                        }
                    }, {
                        key: "deleteResourceCategory",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                a = e.categoryId;
                            return this.delete("/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories/").concat(a)).catch((function(e) {
                                var t;
                                Object(l.b)({
                                    exist_resource: {
                                        title: (t = "cal_admin_resource_delete_error", r.a.t(t))
                                    }
                                })(Object.assign(Object.assign({}, e), {
                                    response: {
                                        data: {
                                            code: e.response.data.message
                                        }
                                    }
                                }))
                            }))
                        }
                    }, {
                        key: "createResource",
                        value: function(e, t) {
                            var n = e.tenantId,
                                r = e.domainId,
                                a = e.categoryId;
                            return this.post("/v2/admin/tenants/".concat(n, "/domains/").concat(r, "/categories/").concat(a, "/resourceList"), t)
                        }
                    }, {
                        key: "updateResource",
                        value: function(e, t) {
                            var n = e.tenantId,
                                r = e.domainId,
                                a = e.categoryId,
                                c = e.resourceId;
                            return this.put("/v2/admin/tenants/".concat(n, "/domains/").concat(r, "/categories/").concat(a, "/resourceList/").concat(c), t)
                        }
                    }, {
                        key: "deleteResource",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                r = e.categoryId,
                                a = e.resourceId;
                            return this.delete("/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories/").concat(r, "/resourceList/").concat(a))
                        }
                    }, {
                        key: "deleteResourceList",
                        value: function(e, t) {
                            var n = e.tenantId,
                                r = e.domainId,
                                a = e.categoryId;
                            return this.delete("/v2/admin/tenants/".concat(n, "/domains/").concat(r, "/categories/").concat(a, "/resourceList"), {
                                params: {
                                    resourceIdList: t
                                }
                            })
                        }
                    }, {
                        key: "updateResourceCategoryName",
                        value: function(e, t) {
                            var n = e.tenantId,
                                r = e.domainId,
                                a = e.categoryId;
                            return this.patch("/v2/admin/tenants/".concat(n, "/domains/").concat(r, "/categories/").concat(a), t)
                        }
                    }, {
                        key: "getResource",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                r = e.categoryId,
                                a = e.resourceId;
                            return this.get("/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories/").concat(r, "/resourceList/").concat(a)).then((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    data: Object.assign(Object.assign({}, e.data), {
                                        resourceName: c.a.unescape(e.data.resourceName)
                                    })
                                })
                            }))
                        }
                    }, {
                        key: "getResourceScheduleList",
                        value: function(e, t) {
                            var n = e.tenantId,
                                r = e.domainId,
                                a = e.categoryId,
                                o = e.resourceId;
                            return this.get("/v2/admin/tenants/".concat(n, "/domains/").concat(r, "/categories/").concat(a, "/resourceList/").concat(o, "/scheduleList"), {
                                params: t
                            }).then((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    data: e.data.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            content: c.a.unescape(e.content)
                                        })
                                    }))
                                })
                            }))
                        }
                    }, {
                        key: "updateSharedResources",
                        value: function(e, t) {
                            var n = e.tenantId,
                                r = e.domainId,
                                a = e.categoryId;
                            return this.put("/v2/admin/tenants/".concat(n, "/domains/").concat(r, "/categories/").concat(a, "/resourceList"), t)
                        }
                    }, {
                        key: "cancelResourceSchedules",
                        value: function(e, t, n) {
                            var r = e.tenantId,
                                a = e.domainId,
                                c = e.categoryId,
                                o = e.resourceId,
                                l = {
                                    recurrenceType: t.cancelType,
                                    selectedDate: t.dateTime
                                };
                            if (1 === n.length) {
                                var i = n[0];
                                return this.delete("/v2/admin/tenants/".concat(r, "/domains/").concat(a, "/categories/").concat(c, "/resourceList/").concat(o, "/scheduleList/").concat(n[0].icalUid), {
                                    params: Object.assign(Object.assign({}, l), {
                                        masterId: i.masterId,
                                        recurrenceId: i.recurrenceId
                                    })
                                })
                            }
                            var u = n.map((function(e) {
                                return {
                                    icalUid: e.icalUid,
                                    organizerEmail: e.masterId,
                                    recurrenceId: e.recurrenceId,
                                    selectedDate: e.selectedDate
                                }
                            }));
                            return this.delete("/v2/admin/tenants/".concat(r, "/domains/").concat(a, "/categories/").concat(c, "/resourceList/").concat(o, "/scheduleList"), {
                                params: l,
                                data: u
                            })
                        }
                    }, {
                        key: "sendAudit",
                        value: function(e) {
                            return this.get("/v1/admin/tenants/".concat(e.tenantId, "/domains/").concat(e.domainId, "/audit/").concat(e.menuType, "/view"))
                        }
                    }, {
                        key: "getDomainCalendarScheduleList",
                        value: function(e, t, n) {
                            return this.get("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/domainCalendar/scheduleList"), {
                                params: n
                            }).then((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    data: e.data.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            memo: c.a.unescape(e.memo),
                                            summary: c.a.unescape(e.summary)
                                        })
                                    }))
                                })
                            }))
                        }
                    }, {
                        key: "createDomainCalendarSchedule",
                        value: function(e, t, n) {
                            return this.post("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/domainCalendar/scheduleList"), n)
                        }
                    }, {
                        key: "updateDomainCalendarSchedule",
                        value: function(e) {
                            var t = e.domainId,
                                n = e.tenantId,
                                r = e.uid;
                            return this.put("/v1/admin/tenants/".concat(n, "/domains/").concat(t, "/domainCalendar/scheduleList/").concat(r), e)
                        }
                    }, {
                        key: "deleteDomainCalendarSchedule",
                        value: function(e) {
                            var t = e.domainId,
                                n = e.tenantId,
                                r = e.uid;
                            return this.delete("/v1/admin/tenants/".concat(n, "/domains/").concat(t, "/domainCalendar/scheduleList/").concat(r))
                        }
                    }, {
                        key: "getGeneralConfig",
                        value: function(e, t) {
                            return this.get("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/general/config"))
                        }
                    }, {
                        key: "setGeneralConfig",
                        value: function(e, t, n) {
                            return this.put("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/general/config"), n)
                        }
                    }, {
                        key: "getTeamViewExceptionUserList",
                        value: function(e, t) {
                            return this.get("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/general/config/exceptionUserList"))
                        }
                    }, {
                        key: "setTeamViewExceptionUserList",
                        value: function(e, t, n) {
                            return this.put("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/general/config/exceptionUserList"), n)
                        }
                    }]) && s(t.prototype, n), a && s(t, a), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), i
                }(i.a);
            g.servicePath = "/calendar", v([Object(o.a)("exact")], g.prototype, "updateResourceCategoryListOrder", null), v([Object(o.a)("exact")], g.prototype, "createResourceCategory", null), v([Object(o.c)(), Object(o.a)("exact")], g.prototype, "createResource", null), v([Object(o.a)("exact")], g.prototype, "updateResource", null), v([Object(o.a)("exact")], g.prototype, "updateResourceCategoryName", null), v([Object(o.a)("exact")], g.prototype, "updateSharedResources", null);
            var h = new g;
            t.a = h
        },
        1947: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                c = n(21),
                o = n.n(c),
                l = n(215),
                i = n(1714);

            function u(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return s(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var m = function(e) {
                var t = e.name,
                    n = e.imgSrc,
                    r = u(Object(i.e)(), 3),
                    c = r[0],
                    s = r[2];
                if (!c) return null;
                var m = c.initX,
                    d = c.initY,
                    f = c.currX,
                    y = c.currY,
                    b = {
                        display: "block",
                        position: "fixed",
                        pointerEvents: "none",
                        top: d,
                        left: m,
                        transform: "translate(".concat(f - m, "px, ").concat(y - d, "px)")
                    };
                return a.a.createElement(l.a, {
                    className: o()("ly_drag_move", {
                        error: !s
                    }),
                    style: b
                }, t ? a.a.createElement("span", {
                    className: "drag_item"
                }, t) : a.a.createElement("img", {
                    src: n,
                    alt: ""
                }))
            };
            t.a = m
        },
        1986: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n(1756),
                c = n(15);
            t.a = function(e) {
                var t = Object(r.useRef)(!0),
                    n = Object(c.e)().data,
                    o = n.domainId,
                    l = n.tenantId;
                Object(r.useEffect)((function() {
                    t.current && o && l && (a.a.sendAudit({
                        domainId: o,
                        tenantId: l,
                        menuType: e
                    }), t.current = !1)
                }), [o, l])
            }
        },
        1987: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                c = n(1691),
                o = n(1711);

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var i, u = [{
                label: a.a.createElement(c.a, null, (function(e) {
                    return e("cal_general")
                })),
                link: "/service/calendar/general"
            }, {
                label: a.a.createElement(c.a, null, (function(e) {
                    return e("cal_management")
                })),
                link: "/service/calendar/management"
            }].concat(function(e) {
                if (Array.isArray(e)) return l(e)
            }(i = Object(o.d)("/service/calendar/resource")() ? [{
                label: a.a.createElement(c.a, null, (function(e) {
                    return e("cal_equipment")
                })),
                link: "/service/calendar/resource"
            }] : []) || function(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }(i) || function(e, t) {
                if (e) {
                    if ("string" == typeof e) return l(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                }
            }(i) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }(), [{
                label: a.a.createElement(c.a, null, (function(e) {
                    return e("calendar_company_group_title")
                })),
                link: "/service/calendar/domain"
            }]);
            t.a = u
        },
        2007: function(e, t, n) {
            "use strict";
            n.d(t, "h", (function() {
                return m
            })), n.d(t, "g", (function() {
                return d
            })), n.d(t, "f", (function() {
                return f
            })), n.d(t, "e", (function() {
                return y
            })), n.d(t, "d", (function() {
                return p
            })), n.d(t, "b", (function() {
                return v
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "a", (function() {
                return h
            }));
            var r = n(1695),
                a = n.n(r),
                c = 2038,
                o = 2e3,
                l = 12,
                i = 0;

            function u(e, t) {
                return Array.from({
                    length: t - e
                }, (function(t, n) {
                    return n + e
                }))
            }

            function s(e, t, n) {
                return u(e, t).sort((function(e, t) {
                    return e - t
                })).map(n)
            }

            function m(e) {
                return s(o, c, (function(t) {
                    return {
                        value: t.toString(),
                        label: e("archive.policy.years", {
                            n: t
                        })
                    }
                }))
            }

            function d(e) {
                return [{
                    value: "yearView",
                    label: e("common.all.lbl")
                }].concat(s(i, l, (function(t) {
                    return {
                        value: t.toString(),
                        label: e("cal_admin_companycal_month", {
                            mm: t + 1
                        })
                    }
                })))
            }

            function f() {
                return (new Date).getFullYear().toString()
            }

            function y() {
                return (new Date).getMonth().toString()
            }

            function b(e) {
                return /^([1-9]|[01][0-9]|2[0-3]):([0-5][0-9])$/.test(e)
            }

            function p(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "A hh:mm";
                return b(e) ? a()(e, "HH:mm").format(t) : e
            }

            function v(e, t, n) {
                var r = b(t) ? "".concat(e, " ").concat(t) : e;
                return a()(r).format(n)
            }

            function g(e, t) {
                return a()(e).format(t)
            }

            function h(e, t) {
                return function(n) {
                    var r;
                    (null === (r = n.target.value) || void 0 === r ? void 0 : r.length) > e && (n.target.value = n.target.value.slice(0, e)), t(n)
                }
            }
        },
        2047: function(e, t, n) {
            var r = {
                "./af": 1787,
                "./af.js": 1787,
                "./ar": 1788,
                "./ar-dz": 1789,
                "./ar-dz.js": 1789,
                "./ar-kw": 1790,
                "./ar-kw.js": 1790,
                "./ar-ly": 1791,
                "./ar-ly.js": 1791,
                "./ar-ma": 1792,
                "./ar-ma.js": 1792,
                "./ar-ps": 1793,
                "./ar-ps.js": 1793,
                "./ar-sa": 1794,
                "./ar-sa.js": 1794,
                "./ar-tn": 1795,
                "./ar-tn.js": 1795,
                "./ar.js": 1788,
                "./az": 1796,
                "./az.js": 1796,
                "./be": 1797,
                "./be.js": 1797,
                "./bg": 1798,
                "./bg.js": 1798,
                "./bm": 1799,
                "./bm.js": 1799,
                "./bn": 1800,
                "./bn-bd": 1801,
                "./bn-bd.js": 1801,
                "./bn.js": 1800,
                "./bo": 1802,
                "./bo.js": 1802,
                "./br": 1803,
                "./br.js": 1803,
                "./bs": 1804,
                "./bs.js": 1804,
                "./ca": 1805,
                "./ca.js": 1805,
                "./cs": 1806,
                "./cs.js": 1806,
                "./cv": 1807,
                "./cv.js": 1807,
                "./cy": 1808,
                "./cy.js": 1808,
                "./da": 1809,
                "./da.js": 1809,
                "./de": 1810,
                "./de-at": 1811,
                "./de-at.js": 1811,
                "./de-ch": 1812,
                "./de-ch.js": 1812,
                "./de.js": 1810,
                "./dv": 1813,
                "./dv.js": 1813,
                "./el": 1814,
                "./el.js": 1814,
                "./en-au": 1815,
                "./en-au.js": 1815,
                "./en-ca": 1816,
                "./en-ca.js": 1816,
                "./en-gb": 1817,
                "./en-gb.js": 1817,
                "./en-ie": 1818,
                "./en-ie.js": 1818,
                "./en-il": 1819,
                "./en-il.js": 1819,
                "./en-in": 1820,
                "./en-in.js": 1820,
                "./en-nz": 1821,
                "./en-nz.js": 1821,
                "./en-sg": 1822,
                "./en-sg.js": 1822,
                "./eo": 1823,
                "./eo.js": 1823,
                "./es": 1824,
                "./es-do": 1825,
                "./es-do.js": 1825,
                "./es-mx": 1826,
                "./es-mx.js": 1826,
                "./es-us": 1827,
                "./es-us.js": 1827,
                "./es.js": 1824,
                "./et": 1828,
                "./et.js": 1828,
                "./eu": 1829,
                "./eu.js": 1829,
                "./fa": 1830,
                "./fa.js": 1830,
                "./fi": 1831,
                "./fi.js": 1831,
                "./fil": 1832,
                "./fil.js": 1832,
                "./fo": 1833,
                "./fo.js": 1833,
                "./fr": 1834,
                "./fr-ca": 1835,
                "./fr-ca.js": 1835,
                "./fr-ch": 1836,
                "./fr-ch.js": 1836,
                "./fr.js": 1834,
                "./fy": 1837,
                "./fy.js": 1837,
                "./ga": 1838,
                "./ga.js": 1838,
                "./gd": 1839,
                "./gd.js": 1839,
                "./gl": 1840,
                "./gl.js": 1840,
                "./gom-deva": 1841,
                "./gom-deva.js": 1841,
                "./gom-latn": 1842,
                "./gom-latn.js": 1842,
                "./gu": 1843,
                "./gu.js": 1843,
                "./he": 1844,
                "./he.js": 1844,
                "./hi": 1845,
                "./hi.js": 1845,
                "./hr": 1846,
                "./hr.js": 1846,
                "./hu": 1847,
                "./hu.js": 1847,
                "./hy-am": 1848,
                "./hy-am.js": 1848,
                "./id": 1849,
                "./id.js": 1849,
                "./is": 1850,
                "./is.js": 1850,
                "./it": 1851,
                "./it-ch": 1852,
                "./it-ch.js": 1852,
                "./it.js": 1851,
                "./ja": 1853,
                "./ja.js": 1853,
                "./jv": 1854,
                "./jv.js": 1854,
                "./ka": 1855,
                "./ka.js": 1855,
                "./kk": 1856,
                "./kk.js": 1856,
                "./km": 1857,
                "./km.js": 1857,
                "./kn": 1858,
                "./kn.js": 1858,
                "./ko": 1859,
                "./ko.js": 1859,
                "./ku": 1860,
                "./ku-kmr": 1861,
                "./ku-kmr.js": 1861,
                "./ku.js": 1860,
                "./ky": 1862,
                "./ky.js": 1862,
                "./lb": 1863,
                "./lb.js": 1863,
                "./lo": 1864,
                "./lo.js": 1864,
                "./lt": 1865,
                "./lt.js": 1865,
                "./lv": 1866,
                "./lv.js": 1866,
                "./me": 1867,
                "./me.js": 1867,
                "./mi": 1868,
                "./mi.js": 1868,
                "./mk": 1869,
                "./mk.js": 1869,
                "./ml": 1870,
                "./ml.js": 1870,
                "./mn": 1871,
                "./mn.js": 1871,
                "./mr": 1872,
                "./mr.js": 1872,
                "./ms": 1873,
                "./ms-my": 1874,
                "./ms-my.js": 1874,
                "./ms.js": 1873,
                "./mt": 1875,
                "./mt.js": 1875,
                "./my": 1876,
                "./my.js": 1876,
                "./nb": 1877,
                "./nb.js": 1877,
                "./ne": 1878,
                "./ne.js": 1878,
                "./nl": 1879,
                "./nl-be": 1880,
                "./nl-be.js": 1880,
                "./nl.js": 1879,
                "./nn": 1881,
                "./nn.js": 1881,
                "./oc-lnc": 1882,
                "./oc-lnc.js": 1882,
                "./pa-in": 1883,
                "./pa-in.js": 1883,
                "./pl": 1884,
                "./pl.js": 1884,
                "./pt": 1885,
                "./pt-br": 1886,
                "./pt-br.js": 1886,
                "./pt.js": 1885,
                "./ro": 1887,
                "./ro.js": 1887,
                "./ru": 1888,
                "./ru.js": 1888,
                "./sd": 1889,
                "./sd.js": 1889,
                "./se": 1890,
                "./se.js": 1890,
                "./si": 1891,
                "./si.js": 1891,
                "./sk": 1892,
                "./sk.js": 1892,
                "./sl": 1893,
                "./sl.js": 1893,
                "./sq": 1894,
                "./sq.js": 1894,
                "./sr": 1895,
                "./sr-cyrl": 1896,
                "./sr-cyrl.js": 1896,
                "./sr.js": 1895,
                "./ss": 1897,
                "./ss.js": 1897,
                "./sv": 1898,
                "./sv.js": 1898,
                "./sw": 1899,
                "./sw.js": 1899,
                "./ta": 1900,
                "./ta.js": 1900,
                "./te": 1901,
                "./te.js": 1901,
                "./tet": 1902,
                "./tet.js": 1902,
                "./tg": 1903,
                "./tg.js": 1903,
                "./th": 1904,
                "./th.js": 1904,
                "./tk": 1905,
                "./tk.js": 1905,
                "./tl-ph": 1906,
                "./tl-ph.js": 1906,
                "./tlh": 1907,
                "./tlh.js": 1907,
                "./tr": 1908,
                "./tr.js": 1908,
                "./tzl": 1909,
                "./tzl.js": 1909,
                "./tzm": 1910,
                "./tzm-latn": 1911,
                "./tzm-latn.js": 1911,
                "./tzm.js": 1910,
                "./ug-cn": 1912,
                "./ug-cn.js": 1912,
                "./uk": 1913,
                "./uk.js": 1913,
                "./ur": 1914,
                "./ur.js": 1914,
                "./uz": 1915,
                "./uz-latn": 1916,
                "./uz-latn.js": 1916,
                "./uz.js": 1915,
                "./vi": 1917,
                "./vi.js": 1917,
                "./x-pseudo": 1918,
                "./x-pseudo.js": 1918,
                "./yo": 1919,
                "./yo.js": 1919,
                "./zh-cn": 1920,
                "./zh-cn.js": 1920,
                "./zh-hk": 1921,
                "./zh-hk.js": 1921,
                "./zh-mo": 1922,
                "./zh-mo.js": 1922,
                "./zh-tw": 1923,
                "./zh-tw.js": 1923
            };

            function a(e) {
                var t = c(e);
                return n(t)
            }

            function c(e) {
                if (!n.o(r, e)) {
                    var t = new Error("Cannot find module '" + e + "'");
                    throw t.code = "MODULE_NOT_FOUND", t
                }
                return r[e]
            }
            a.keys = function() {
                return Object.keys(r)
            }, a.resolve = c, e.exports = a, a.id = 2047
        },
        2150: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            }));
            var r = {
                detail: "YYYY.MM.DD A hh:mm",
                date: "YYYY.MM.DD",
                time: "A hh:mm"
            }
        },
        2584: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return Be
            }));
            var r = n(0),
                a = n.n(r),
                c = n(214),
                o = n(21),
                l = n.n(o),
                i = n(7),
                u = n.n(i),
                s = n(139),
                m = n(1756),
                d = n(44),
                f = n(1714),
                y = n(15),
                b = n(1693),
                p = n(1697),
                v = n(1698),
                g = n(37),
                h = n(12),
                _ = n.n(h);
            j.propTypes = {
                id: _.a.string.isRequired,
                name: _.a.string,
                onRemove: _.a.func
            };
            var E = function(e) {
                return e.preventDefault()
            };

            function j(e) {
                var t = e.id,
                    n = e.name,
                    r = e.onRemove;
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("li", {
                    key: t
                }, a.a.createElement("a", {
                    href: "#",
                    className: "item",
                    onClick: E
                }, n), a.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        r(t)
                    }
                }, "삭제")))
            }
            var I = n(1986),
                O = n(1987),
                N = n(215),
                w = n(1694),
                S = n(2007);

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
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
            var L = function(e) {
                    var t = e.category,
                        n = e.onClickCloseLayer,
                        c = e.onRemove,
                        o = e.onSave,
                        i = e.parentCategoryId,
                        m = Object(s.a)().t,
                        d = C(Object(r.useState)(""), 2),
                        f = d[0],
                        y = d[1],
                        b = C(Object(r.useState)(t.categoryName), 2),
                        p = b[0],
                        v = b[1];
                    return Object(r.useEffect)((function() {
                        p ? (null == p ? void 0 : p.length) > 50 ? y(m("cal_admin_resource_info_over")) : y("") : y(m("cal_admin_resource_category_name_write"))
                    }), [p]), a.a.createElement(w.a, null, a.a.createElement(N.a, {
                        className: "ly_common ly_page ly_resource_add",
                        onBlur: function() {}
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, t.categoryId ? m("cal_admin_resource_category_revision") : m("cal_admin_resource_category_add")), a.a.createElement("div", {
                        className: "btn_box"
                    }, t.categoryId && a.a.createElement("div", {
                        className: "float"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_alert",
                        onClick: function() {
                            c(t.domainId, t)
                        }
                    }, m("common.delete"))), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: n
                    }, m("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            t.categoryName = p, o(t, i), n()
                        },
                        disabled: u.a.isEmpty((p || "").trim())
                    }, m("common.save"))), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("p", {
                        className: "noti"
                    }, a.a.createElement("em", {
                        className: "emp"
                    }, m("cal_admin_resource_mandatory"))), a.a.createElement("div", {
                        className: "fm_resource category_type"
                    }, a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("i", {
                        className: "hd"
                    }, m("cal_admin_resource_category_id")), a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: m("cal_admin_resource_category_id"),
                        value: t.categoryId,
                        disabled: !0
                    }))), a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("i", {
                        className: "hd"
                    }, a.a.createElement("em", {
                        className: "emp"
                    }, m("cal_admin_resource_mandatory")), m("cal_admin_resource_category_name")), a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: l()("lw_input", {
                            invalid: !p
                        }),
                        placeholder: m("cal_admin_resource_category_name"),
                        value: p,
                        onChange: Object(S.a)(50, (function(e) {
                            v(e.target.value)
                        })),
                        maxLength: 50
                    }), f && a.a.createElement("p", {
                        className: "msg_alert"
                    }, a.a.createElement("em", null, f)))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: n
                    }, m("common.close"))))
                },
                A = n(1947),
                x = n(45),
                R = function(e, t) {
                    a.a.useEffect((function() {
                        var n = function(n) {
                            e.current && !e.current.contains(n.target) && t(n)
                        };
                        return document.addEventListener("mousedown", n), document.addEventListener("touchstart", n),
                            function() {
                                document.removeEventListener("mousedown", n), document.removeEventListener("touchstart", n)
                            }
                    }), [e, t])
                },
                D = function e(t, n) {
                    return t.find((function(t) {
                        return t.categoryId === n || !!(t.childResourceCategoryList && t.childResourceCategoryList.length > 0) && e(t.childResourceCategoryList, n)
                    }))
                };

            function T(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return M(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? M(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var P = function e(t) {
                var n, c = t.category,
                    o = t.parentCategoryId,
                    i = t.depth,
                    u = t.order,
                    m = t.selectedCategoryId,
                    d = t.onSelect,
                    b = t.onRemove,
                    p = t.onShowModifyLayer,
                    v = t.onDragging,
                    h = void 0 === v ? function() {} : v,
                    _ = t.onDrop,
                    E = void 0 === _ ? function() {} : _,
                    j = t.editable,
                    I = void 0 !== j && j,
                    O = t.categoryListRef,
                    N = t.domainId,
                    w = t.selectedDomainId,
                    S = Object(s.a)().t;
                c.parentCategoryId = o, c.depth = i, c.order = u;
                var C = c.categoryId,
                    k = m === C && w === N,
                    L = c.categoryName,
                    A = c.childResourceCategoryList,
                    M = T(Object(r.useState)(!1), 2),
                    P = M[0],
                    Y = M[1],
                    U = T(Object(r.useState)(!1), 2),
                    F = U[0],
                    z = U[1],
                    $ = a.a.useRef(null);
                R($, (function() {
                    return z(!1)
                }));
                var B = a.a.useRef(null),
                    X = T(Object(f.e)(), 2),
                    q = X[0],
                    V = X[1],
                    H = Object(y.e)().ui.view;
                Object(r.useEffect)((function() {
                    if (F && $.current && O.current) {
                        var e = $.current.getBoundingClientRect().top + $.current.clientHeight,
                            t = H === y.d.SMALL ? window.innerHeight : O.current.getBoundingClientRect().top + O.current.clientHeight;
                        e > t && (H === y.d.SMALL && window.scrollTo(0, window.scrollY + e - t), O.current.scrollTop = O.current.scrollTop + e - t)
                    }
                }), [F]), Object(r.useEffect)((function() {
                    c.childResourceCategoryList && D(c.childResourceCategoryList, m) && Y(!0), m === c.categoryId && Y(!0)
                }), [m]);
                var G = function(e) {
                        e.preventDefault(), e.stopPropagation(), m !== (null == c ? void 0 : c.categoryId) && d(c)
                    },
                    J = function(e, t) {
                        var n, r, a, o, l;
                        I && B.current && (h(c), B.current.classList.add("dragging"), a = (null === (r = (n = e).touches) || void 0 === r ? void 0 : r[0]) || n, o = a.clientX, l = a.clientY, V({
                            id: "CATEGORY_DRAG",
                            initX: o,
                            initY: l,
                            currX: o,
                            currY: l
                        }), t || e.preventDefault())
                    },
                    K = function() {
                        q && I && B.current && (B.current.classList.remove("dragging"), B.current.classList.remove("drop_into"), B.current.classList.remove("drop"))
                    };
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("li", {
                    key: C,
                    className: l()({
                        fold: !P
                    })
                }, a.a.createElement("span", {
                    ref: B,
                    className: l()("tree_item", {
                        selected: k,
                        no_hover: x.isMobile,
                        hover: k
                    }),
                    draggable: !1,
                    onMouseMove: x.isMobile ? void 0 : function(e) {
                        q && I && B.current && (B.current.getBoundingClientRect().top < e.pageY - 20 ? (B.current.classList.add("drop"), B.current.classList.remove("drop_into")) : (B.current.classList.remove("drop"), B.current.classList.add("drop_into")))
                    },
                    onMouseLeave: x.isMobile ? void 0 : K,
                    onMouseUp: x.isMobile ? void 0 : function() {
                        if (q && I && B.current) {
                            var e = B.current.classList.contains("drop_into");
                            E(e, c.categoryId, c.parentCategoryId, u, i, A), K()
                        }
                    },
                    onDragStart: x.isMobile ? void 0 : J,
                    onTouchStart: x.isMobile ? void 0 : function(e) {
                        e.persist(), n = window.setTimeout((function() {
                            return J(e, !0)
                        }), 800)
                    },
                    onTouchMove: x.isMobile ? void 0 : function(e) {
                        if (q && I) {
                            var t = e.touches[0].pageX,
                                n = e.touches[0].pageY,
                                r = document.elementFromPoint(t, n);
                            if (document.querySelectorAll(".tree_item").forEach((function(e) {
                                    e.classList.remove("drop_into"), e.classList.remove("drop")
                                })), (null == r ? void 0 : r.parentElement) && r.classList.contains("group_name")) r.getBoundingClientRect().top < e.touches[0].clientY - 20 ? (r.parentElement.classList.add("drop"), r.parentElement.classList.remove("drop_into")) : (r.parentElement.classList.remove("drop"), r.parentElement.classList.add("drop_into"))
                        }
                    },
                    onTouchEnd: x.isMobile ? void 0 : function(e) {
                        if (x.isMobile && G(e), n && clearTimeout(n), q && I) {
                            var t = e.changedTouches[0].pageX,
                                r = e.changedTouches[0].pageY,
                                a = document.elementFromPoint(t, r);
                            if ((null == a ? void 0 : a.parentElement) && a.classList.contains("group_name")) {
                                var c = a.parentElement.classList.contains("drop_into"),
                                    o = a.getAttribute("data-category-id"),
                                    l = a.getAttribute("data-parent-category-id"),
                                    i = Number(a.getAttribute("data-order")),
                                    u = Number(a.getAttribute("data-child-list-length")),
                                    s = Number(a.getAttribute("data-depth"));
                                E(c, o, l, i, s, u)
                            }
                            document.querySelectorAll("tree_item").forEach((function(e) {
                                e.classList.remove("drop_into"), e.classList.remove("drop"), e.classList.remove("dragging")
                            }))
                        }
                    },
                    onClick: G
                }, I ? a.a.createElement("span", {
                    className: "drag_handle",
                    draggable: !0
                }, !x.isMobile && a.a.createElement("span", {
                    className: "cst_tooltip"
                }, S("common.grabber.tooltip"))) : "", a.a.createElement("a", {
                    draggable: !1,
                    "data-category-id": C,
                    "data-parent-category-id": o,
                    "data-order": u,
                    "data-depth": i,
                    "data-child-list-lengh": A.length,
                    href: "#",
                    className: "group_name",
                    onClick: function(e) {
                        return e.preventDefault()
                    }
                }, L), A.length > 0 ? a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    onClick: function(e) {
                        e.preventDefault(), e.stopPropagation(), Y(!P)
                    }
                }, "하위 설비 펼치기") : "", I ? a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                    type: "button",
                    className: "btn_context",
                    onClick: function(e) {
                        e.preventDefault(), e.stopPropagation(), x.isMobile && !k || z(!F)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, S("cal_admin_resource_show_menu"))), F ? a.a.createElement("div", {
                    className: "ly_context",
                    style: {
                        display: "block"
                    },
                    ref: $
                }, a.a.createElement("ul", null, a.a.createElement("li", null, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(g.a)((function() {
                        p({
                            show: !0,
                            category: c,
                            add: !1
                        }), z(!1)
                    }))
                }, S("common.modify"))), a.a.createElement("li", null, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(g.a)((function(e) {
                        e.stopPropagation(), null == b || b(c), z(!1)
                    }))
                }, S("common.delete"))))) : "") : ""), a.a.createElement("ul", {
                    className: "sub_group"
                }, P && A.length > 0 ? A.map((function(t, n) {
                    return a.a.createElement(e, {
                        key: t.categoryId,
                        parentCategoryId: c.categoryId,
                        depth: i + 1,
                        order: n,
                        category: t,
                        onSelect: d,
                        onRemove: b,
                        onShowModifyLayer: p,
                        selectedCategoryId: m,
                        onDragging: h,
                        onDrop: E,
                        categoryListRef: O,
                        domainId: N,
                        selectedDomainId: w,
                        editable: I
                    })
                })) : "")))
            };

            function Y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return U(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? U(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var F = function(e) {
                    var t, n = e.category,
                        c = e.tenantId,
                        o = e.domainId,
                        i = e.handleSelectCategory,
                        u = e.handleRemoveCategory,
                        y = e.handleShowModifyLayer,
                        b = e.selectedCategoryId,
                        p = e.categoryListRef,
                        v = e.selected,
                        g = e.fetchCategoryList,
                        h = e.companyName,
                        _ = e.editable,
                        E = e.selectedDomainId,
                        j = Y(Object(r.useState)(), 2),
                        I = j[0],
                        O = j[1],
                        N = Y(Object(r.useState)(!0), 2),
                        w = N[0],
                        S = N[1],
                        C = Object(s.a)().t,
                        k = Y(Object(f.e)(), 1)[0],
                        L = Y(Object(r.useState)(!1), 2),
                        x = L[0],
                        R = L[1],
                        T = function(e, t, n, r) {
                            var a = {
                                categoryId: e.categoryId,
                                newOrderIndex: r,
                                oldParentId: t,
                                parentId: n
                            };
                            m.a.updateResourceCategoryListOrder({
                                tenantId: c,
                                domainId: o,
                                categoryId: e.categoryId
                            }, a).then((function() {
                                O(void 0), g(o)
                            }))
                        },
                        M = function(e, t, n, r, a, c) {
                            if (I && (null == I ? void 0 : I.categoryId) !== t && !D(I.childResourceCategoryList, t)) {
                                var o = a + function e(t) {
                                    var n = {
                                        depth: 0,
                                        category: t
                                    };
                                    return t.childResourceCategoryList && t.childResourceCategoryList.forEach((function(t) {
                                        var r = e(t);
                                        r.depth > n.depth && (n = r)
                                    })), n.depth += 1, n
                                }(I).depth;
                                if (e && o > 5 || o > 6) Object(d.c)({
                                    title: C("cal_admin_resource_category_depth"),
                                    type: "alert",
                                    onConfirm: d.c.close
                                });
                                else if (e) {
                                    var l = c > 0 ? c - 1 : 0;
                                    T(I, I.parentCategoryId, t, l)
                                } else {
                                    var i = r + 1;
                                    I.parentCategoryId === n && I.order < r && (i = r), T(I, I.parentCategoryId, n, i)
                                }
                            }
                        };
                    return Object(r.useEffect)((function() {
                        v && S(!1)
                    }), [v]), a.a.createElement("li", {
                        className: l()({
                            fold: w,
                            disabled: !!k && !_
                        })
                    }, a.a.createElement(f.d, {
                        id: "CATEGORY_DRAG",
                        tag: "span",
                        className: l()("tree_item corp", {
                            selected: v,
                            drop_into: x
                        }),
                        onDragEnter: function() {
                            R(!0)
                        },
                        onDragDrop: function() {
                            M(!0, o, o, 0, 0, null == n ? void 0 : n.childResourceCategoryList), R(!1)
                        },
                        onDragLeave: function() {
                            R(!1)
                        }
                    }, a.a.createElement("a", {
                        href: "#",
                        className: "group_name",
                        onClick: function(e) {
                            e.preventDefault(), e.stopPropagation(), i(o, E !== o ? n : o)
                        }
                    }, h), a.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: function() {
                            S((function(e) {
                                return !e
                            }))
                        }
                    }, "하위 설비 펼치기")), a.a.createElement("ul", {
                        className: "sub_group"
                    }, null === (t = null == n ? void 0 : n.childResourceCategoryList) || void 0 === t ? void 0 : t.map((function(e, t) {
                        return a.a.createElement(P, {
                            key: e.categoryId,
                            category: e,
                            parentCategoryId: e.parentCategoryId || "",
                            depth: 1,
                            order: t,
                            onSelect: function(e) {
                                return i(o, e)
                            },
                            onRemove: function(e) {
                                return u(o, e)
                            },
                            onShowModifyLayer: y,
                            selectedCategoryId: b,
                            onDragging: O,
                            onDrop: M,
                            categoryListRef: p,
                            editable: _,
                            domainId: o,
                            selectedDomainId: E
                        })
                    }))), I ? a.a.createElement(A.a, {
                        name: I.categoryName
                    }) : "")
                },
                z = n(142);

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return B(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? B(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var X = function(e) {
                    var t = e.handleClickFilterOption,
                        n = $(Object(r.useState)(!1), 2),
                        c = n[0],
                        o = n[1],
                        l = Object(r.useRef)(null),
                        i = Object(s.a)().t,
                        u = function(e) {
                            return Object(g.a)((function() {
                                t(e), o(!1)
                            }))
                        },
                        m = Object(z.d)((function(e) {
                            var t, n = e.target;
                            n instanceof Node && !(null === (t = l.current) || void 0 === t ? void 0 : t.contains(n)) && o(!1)
                        }));
                    return a.a.createElement("div", {
                        className: "task_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_filter",
                        ref: l,
                        onClick: function() {
                            return o(!c)
                        }
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, i("cal_admin_resource_type"))), c && a.a.createElement("div", {
                        className: "ly_context",
                        ref: m
                    }, a.a.createElement("ul", null, a.a.createElement("li", null, a.a.createElement("a", {
                        href: "#",
                        onClick: u("ALL")
                    }, i("common.all.lbl"))), a.a.createElement("li", null, a.a.createElement("a", {
                        href: "#",
                        onClick: u("NONE")
                    }, i("cal_admin_resource_no_category"))))))
                },
                q = n(140),
                V = n(1695),
                H = n.n(V),
                G = n(1726),
                J = n(2150);

            function K(e, t, n, r, a, c, o) {
                try {
                    var l = e[c](o),
                        i = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(i) : Promise.resolve(i).then(r, a)
            }

            function W(e) {
                return function(e) {
                    if (Array.isArray(e)) return ee(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Z(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || Z(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Z(e, t) {
                if (e) {
                    if ("string" == typeof e) return ee(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ee(e, t) : void 0
                }
            }

            function ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var te = [/^(\d{4})[^\d](\d{2}|\d{1})[^\d](\d{2}|\d{1})$/, /^(\d{4})(\d{2})(\d{2})$/];

            function ne(e) {
                var t = q.DateTime.fromFormat(e, "yyyy. LL. dd");
                if (t.isValid) return t;
                var n, r = function(e, t) {
                    var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (!n) {
                        if (Array.isArray(e) || (n = Z(e)) || t && e && "number" == typeof e.length) {
                            n && (e = n);
                            var r = 0,
                                a = function() {};
                            return {
                                s: a,
                                n: function() {
                                    return r >= e.length ? {
                                        done: !0
                                    } : {
                                        done: !1,
                                        value: e[r++]
                                    }
                                },
                                e: function(e) {
                                    throw e
                                },
                                f: a
                            }
                        }
                        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }
                    var c, o = !0,
                        l = !1;
                    return {
                        s: function() {
                            n = n.call(e)
                        },
                        n: function() {
                            var e = n.next();
                            return o = e.done, e
                        },
                        e: function(e) {
                            l = !0, c = e
                        },
                        f: function() {
                            try {
                                o || null == n.return || n.return()
                            } finally {
                                if (l) throw c
                            }
                        }
                    }
                }(te);
                try {
                    for (r.s(); !(n = r.n()).done;) {
                        var a = n.value;
                        if (a.test(e)) {
                            var c = Q(a.exec(e), 4),
                                o = c[1],
                                l = c[2],
                                i = c[3],
                                u = q.DateTime.local(Number(o), Number(l), Number(i));
                            if (u.isValid) return u
                        }
                    }
                } catch (e) {
                    r.e(e)
                } finally {
                    r.f()
                }
                return q.DateTime.invalid("value: ".concat(e))
            }
            ce.propTypes = {
                resource: _.a.object,
                category: _.a.object,
                onClickCloseLayer: _.a.func
            };
            var re = "all",
                ae = "this";

            function ce(e) {
                var t = e.resource,
                    n = e.category,
                    o = e.onClickCloseLayer,
                    u = Object(s.a)().t,
                    d = Object(y.e)().data,
                    f = d.tenantId,
                    b = d.domainId,
                    p = n.categoryId,
                    v = n.categoryName,
                    g = t.resourceId,
                    h = t.resourceName,
                    _ = Q(Object(r.useState)([]), 2),
                    E = _[0],
                    I = _[1],
                    O = Q(Object(r.useState)(H()().format("YYYY-MM-DD")), 2),
                    C = O[0],
                    k = O[1],
                    L = Q(Object(r.useState)(!1), 2),
                    A = L[0],
                    x = L[1],
                    R = Q(Object(r.useState)([]), 2),
                    D = R[0],
                    T = R[1],
                    M = Q(Object(r.useState)(!1), 2),
                    P = M[0],
                    Y = M[1],
                    U = Q(Object(r.useState)(re), 2),
                    F = U[0],
                    z = U[1];
                Object(r.useEffect)((function() {
                    T([]), $()
                }), [C]), Object(r.useEffect)((function() {
                    A ? (T(E), I(E)) : T([])
                }), [A]), Object(r.useEffect)((function() {
                    0 == D.length && x(!1)
                }), [D]);
                var $ = function() {
                        var e = {
                            viewFrom: C,
                            viewUntil: C
                        };
                        m.a.getResourceScheduleList({
                            tenantId: f,
                            domainId: b,
                            categoryId: p,
                            resourceId: g
                        }, e).then((function(e) {
                            var t = e.data;
                            I(t)
                        }))
                    },
                    B = function(e) {
                        if (e) {
                            var t = D.filter((function(t) {
                                return t.icalUid != e
                            }));
                            T(t)
                        } else T([])
                    },
                    X = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, m.a.cancelResourceSchedules({
                                            tenantId: f,
                                            domainId: b,
                                            categoryId: p,
                                            resourceId: g
                                        }, {
                                            cancelType: F,
                                            dateTime: Object(S.c)(C, "YYYY-MM-DD hh:mm:ss")
                                        }, D);
                                    case 3:
                                        $(), z(re), T([]), Y(!1), e.next = 12;
                                        break;
                                    case 9:
                                        throw e.prev = 9, e.t0 = e.catch(0), Error(e.t0);
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 9]
                            ])
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var c = e.apply(t, n);

                                function o(e) {
                                    K(c, r, a, o, l, "next", e)
                                }

                                function l(e) {
                                    K(c, r, a, o, l, "throw", e)
                                }
                                o(void 0)
                            }))
                        });
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }(),
                    q = Q(Object(r.useState)(), 2),
                    V = q[0],
                    Z = q[1],
                    ee = Q(Object(r.useState)(!1), 2),
                    te = ee[0],
                    ce = ee[1],
                    oe = Q(Object(r.useState)(""), 2),
                    le = oe[0],
                    ie = oe[1];
                Object(r.useEffect)((function() {
                    ce(!!V)
                }), [V]);
                var ue = Object(r.useRef)(),
                    se = Q(Object(r.useState)(), 2),
                    me = se[0],
                    de = se[1];
                return Object(r.useEffect)((function() {
                    if (void 0 !== V) {
                        var e = ue.current.getBoundingClientRect(),
                            t = e.left,
                            n = e.top,
                            r = e.height;
                        if (de({
                                zIndex: 1e3,
                                left: "".concat(t, "px"),
                                top: "".concat(n + r, "px")
                            }), te) {
                            if ("" === Object(S.c)(C, J.a.date)) return;
                            ie(ne(Object(S.c)(C, J.a.date)).toISODate())
                        } else;
                    }
                }), [te]), a.a.createElement(a.a.Fragment, null, a.a.createElement(w.a, null, a.a.createElement(N.a, {
                    className: "ly_common ly_page ly_resource_manage",
                    onBlur: function() {}
                }, a.a.createElement("h3", {
                    className: "tit"
                }, u("cal_admin_resource_reservation_management")), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("p", {
                    className: "txt"
                }, "[".concat(v, "] ").concat(h)), a.a.createElement("div", {
                    className: "ctrl"
                }, a.a.createElement("label", {
                    htmlFor: "searchedDate",
                    className: "ymd",
                    ref: ue
                }, Object(S.c)(C, J.a.date), te && a.a.createElement(G.c, {
                    value: le,
                    style: me,
                    onChange: function(e) {
                        ie(e), k(e)
                    },
                    onClose: function() {
                        return ce(!1)
                    }
                }), a.a.createElement("input", {
                    className: "blind",
                    id: "searchedDate",
                    value: C,
                    onFocus: function() {
                        Z(!0)
                    },
                    onBlur: function() {
                        Z(!1)
                    },
                    onChange: function() {}
                })), a.a.createElement("span", {
                    className: "slct_m"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "prev",
                    onClick: function() {
                        k(H()(C).subtract("1", "days").format("YYYY-MM-DD"))
                    }
                }, u("cal_admin_resource_before_month")), a.a.createElement("button", {
                    type: "button",
                    className: "next",
                    onClick: function() {
                        k(H()(C).add("1", "days").format("YYYY-MM-DD"))
                    }
                }, u("cal_admin_resource_next_month"))), a.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        k(H()().format("YYYY-MM-DD"))
                    }
                }, u("cal_today"))), a.a.createElement("div", {
                    className: "fix_contents resource_type"
                }, D.length > 0 ? a.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        Y(!0)
                    }
                }, u("common.delete"))) : "", a.a.createElement("div", {
                    className: "fix_body"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_head"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th check"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_ly_all01",
                    checked: A,
                    onChange: function() {
                        x(!A)
                    }
                }), a.a.createElement("label", {
                    htmlFor: "check_ly_all01"
                }, a.a.createElement("i", {
                    className: "blind"
                }, u("cal_admin_resource_select_all")))), a.a.createElement("div", {
                    className: "lw_th date"
                }, u("cal_admin_resource_reservation_startday")), a.a.createElement("div", {
                    className: "lw_th time"
                }, u("cal_admin_resource_reservation_starttime")), a.a.createElement("div", {
                    className: "lw_th date"
                }, u("cal_duedate")), a.a.createElement("div", {
                    className: "lw_th time"
                }, u("cal_admin_resource_reservation_endtime")), a.a.createElement("div", {
                    className: "lw_th desc"
                }, u("cal_title")), a.a.createElement("div", {
                    className: "lw_th name"
                }, u("cal_admin_resource_reservation_person")))), a.a.createElement("div", {
                    className: "lw_table_scoll"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist"
                }, E.length > 0 ? E.map((function(e) {
                    var t = "".concat(e.icalUid, "_").concat(e.startDateTime);
                    return a.a.createElement("div", {
                        key: t,
                        className: l()("lw_tr", {
                            selected: !1
                        })
                    }, a.a.createElement("div", {
                        className: "lw_td check"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        checked: D.some((function(t) {
                            return t.icalUid == e.icalUid
                        })),
                        id: t,
                        onChange: function() {
                            return function(e) {
                                if (D.some((function(t) {
                                        return t.icalUid == e.icalUid
                                    }))) {
                                    var t = D.filter((function(t) {
                                        return t.icalUid != e.icalUid
                                    }));
                                    T(t)
                                } else T([].concat(W(D), [e]))
                            }(e)
                        }
                    }), a.a.createElement("label", {
                        htmlFor: t
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, u("com_select")))), a.a.createElement("div", {
                        className: "lw_td date",
                        title: u("cal_admin_resource_reservation_startday")
                    }, Object(S.c)(e.startDateTime, J.a.date)), a.a.createElement("div", {
                        className: "lw_td time",
                        title: u("cal_admin_resource_reservation_starttime")
                    }, Object(S.c)(e.startDateTime, J.a.time)), a.a.createElement("div", {
                        className: "lw_td date",
                        title: u("cal_duedate")
                    }, Object(S.c)(e.endDateTime, J.a.date)), a.a.createElement("div", {
                        className: "lw_td time",
                        title: u("cal_admin_resource_reservation_endtime")
                    }, Object(S.c)(e.endDateTime, J.a.time)), a.a.createElement("div", {
                        className: "lw_td desc",
                        title: u("cal_title")
                    }, a.a.createElement("p", null, e.content)), a.a.createElement("div", {
                        className: "lw_td name",
                        title: u("cal_admin_resource_reservation_person")
                    }, a.a.createElement("p", null, e.masterName)))
                })) : a.a.createElement(c.h, {
                    icon: "data",
                    desc: u("cal_admin_resource_no_reservation")
                }))), D.length > 0 ? a.a.createElement("div", {
                    className: "selected_list_box"
                }, a.a.createElement("div", {
                    className: "count"
                }, a.a.createElement("span", null, "".concat(u("com_select"), " ").concat(D.length)), a.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: function() {
                        return B()
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, u("home.blind.cancel.selectall.btn")))), a.a.createElement("ul", {
                    className: "selected_list"
                }, D.map((function(e) {
                    return a.a.createElement(j, {
                        key: e.icalUid,
                        id: e.icalUid,
                        name: e.content,
                        onRemove: function() {
                            return B(e.icalUid)
                        }
                    })
                })))) : ""))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: o
                }, u("archive.close")))), P ? a.a.createElement(w.a, null, a.a.createElement(N.a, {
                    className: "ly_common",
                    onBlur: function() {}
                }, a.a.createElement("i", {
                    className: "ico_alert"
                }, u("cal_admin_resource_reservation_delete_alert")), a.a.createElement("h3", {
                    className: "tit"
                }, u("cal_admin_resource_reservation_delete")), a.a.createElement("p", {
                    className: "desc"
                }, D.some((function(e) {
                    return !i.isEmpty(e.selectedDate)
                })) ? a.a.createElement(a.a.Fragment, null, u("cal_admin_resource_reservation_delete_noti"), a.a.createElement("br", null), u("cal_admin_resource_reservation_delete_range")) : u("cal_admin_resource_reservation_delete_noti")), D.some((function(e) {
                    return !i.isEmpty(e.selectedDate)
                })) ? a.a.createElement(a.a.Fragment, null, a.a.createElement("ul", {
                    className: "fm_list"
                }, a.a.createElement("li", null, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "chk_del_grp1",
                    checked: F == ae,
                    onChange: function() {
                        return z(ae)
                    }
                }), a.a.createElement("label", {
                    htmlFor: "chk_del_grp1"
                }, u("cal_admin_resource_reservation_delete_one"))), a.a.createElement("li", null, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "chk_del_grp2",
                    checked: F == re,
                    onChange: function() {
                        return z(re)
                    }
                }), a.a.createElement("label", {
                    htmlFor: "chk_del_grp2"
                }, u("cal_admin_resource_reservation_delete_all"))))) : "", a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return Y(!1)
                    }
                }, u("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: X
                }, u("common.confirm"))))) : "")
            }

            function oe(e) {
                var t = e.categoryId,
                    n = e.categoryName,
                    c = e.resourceId,
                    o = e.resourceName,
                    l = e.maxCount,
                    i = e.resourceType,
                    u = e.description,
                    m = e.available,
                    d = e.selectedDomainList,
                    f = e.onClickCloseLayer,
                    b = e.onRemove,
                    p = e.onModify,
                    v = Object(s.a)().t,
                    g = v(m ? "cal_admin_resource_setting_use" : "cal_admin_resource_setting_notuse"),
                    h = Object(y.e)().data.domainId,
                    _ = Object(r.useMemo)((function() {
                        return h !== t
                    }), [h, t]);
                return a.a.createElement(w.a, null, a.a.createElement(N.a, {
                    className: "ly_common ly_page ly_resource_detail",
                    onBlur: function() {}
                }, a.a.createElement("h3", {
                    className: "tit"
                }, v("cal_admin_resource_info")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("div", {
                    className: "float"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_alert",
                    onClick: function() {
                        b(t, c, i)
                    }
                }, v("common.delete"))), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: f
                }, v("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        p(c, t)
                    }
                }, v("common.modify"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "detail_box"
                }, a.a.createElement("div", {
                    className: "detail_item"
                }, a.a.createElement("i", {
                    className: "hd"
                }, v("cal_category")), a.a.createElement("p", null, _ ? n : "")), a.a.createElement("div", {
                    className: "detail_item"
                }, a.a.createElement("i", {
                    className: "hd"
                }, v("cal_admin_resource_name")), a.a.createElement("p", null, o)), a.a.createElement("div", {
                    className: "detail_item"
                }, a.a.createElement("i", {
                    className: "hd"
                }, v("cal_admin_resource_capacity")), a.a.createElement("p", null, l)), a.a.createElement("div", {
                    className: "detail_item"
                }, a.a.createElement("i", {
                    className: "hd"
                }, v("common.desc")), a.a.createElement("p", null, u || a.a.createElement("br", null))), a.a.createElement("div", {
                    className: "detail_item"
                }, a.a.createElement("i", {
                    className: "hd"
                }, v("cal_admin_resource_setting")), a.a.createElement("p", null, g)), m && a.a.createElement("div", {
                    className: "detail_item"
                }, a.a.createElement("i", {
                    className: "hd"
                }, v("cal_admin_resource_company")), a.a.createElement("p", null, a.a.createElement("span", {
                    className: "point"
                }, d.length), v("cal_admin_resource_company_select_no")), a.a.createElement("p", null, d.map((function(e, t) {
                    return "".concat(e.domainName).concat(t < d.length - 1 ? "," : "")
                })))))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: f
                }, v("common.close"))))
            }
            oe.propTypes = {
                categoryId: _.a.string,
                categoryName: _.a.string,
                resourceId: _.a.string,
                resourceName: _.a.string,
                maxCount: _.a.string,
                resourceType: _.a.string,
                description: _.a.string,
                available: _.a.bool,
                selectedDomainList: _.a.array,
                onClickCloseLayer: _.a.func,
                onRemove: _.a.func,
                onModify: _.a.func
            };
            var le = n(144),
                ie = function(e) {
                    var t = e.resource,
                        n = e.handleChangeUseResource,
                        r = Object(le.b)(),
                        c = Object(s.a)().t;
                    return a.a.createElement("div", {
                        className: "switch_cover"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: r,
                        checked: t.available,
                        onChange: function() {
                            return n(t.resourceId, !t.available)
                        }
                    }), a.a.createElement("label", {
                        htmlFor: r
                    }, t.available ? c("cal_admin_resource_setting_use") : c("cal_admin_resource_setting_notuse")))
                };

            function ue(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return se(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? se(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function se(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function me(e) {
                var t = e.resource,
                    n = e.onSelect,
                    c = e.onClick,
                    o = e.onClickReservationManagement,
                    l = e.checked,
                    i = e.handleChangeUseResource,
                    m = t.resourceId,
                    d = t.resourceName,
                    f = t.available,
                    y = t.maxCount,
                    b = t.description,
                    p = t.categoryId,
                    v = Object(s.a)().t,
                    g = v(f ? "cal_admin_resource_setting_use" : "cal_admin_resource_setting_notuse"),
                    h = ue(Object(r.useState)(l), 2),
                    _ = h[0],
                    E = h[1];
                Object(r.useEffect)((function() {
                    E(l)
                }), [l]);
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_td check"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: m,
                    checked: _,
                    onChange: function() {
                        var e = !_;
                        n(m, d, e), E(e)
                    }
                }), a.a.createElement("label", {
                    htmlFor: m
                }, a.a.createElement("i", {
                    className: "blind"
                }, v("common.select")))), a.a.createElement("div", {
                    className: "lw_td name",
                    onClick: function() {
                        c(m, p)
                    }
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: function(e) {
                        return e.preventDefault()
                    }
                }, d), a.a.createElement("div", {
                    className: "infor"
                }, y > 0 && a.a.createElement("span", {
                    className: "capacity"
                }, v("main.mmbr.count", {
                    N: y
                })), b && a.a.createElement("span", {
                    className: "desc"
                }, b))), a.a.createElement("div", {
                    className: "lw_td use",
                    onClick: u.a.noop
                }, a.a.createElement("span", {
                    className: "text_cover"
                }, g), a.a.createElement(ie, {
                    resource: t,
                    handleChangeUseResource: i
                })), a.a.createElement("div", {
                    className: "lw_td mng"
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: function(e) {
                        e.preventDefault(), o(m, p)
                    }
                }, v("cal_admin_resource_reservation_management")))))
            }
            me.propTypes = {
                resource: _.a.object,
                onSelect: _.a.func,
                onClick: _.a.func,
                onClickReservationManagement: _.a.func,
                checked: _.a.bool,
                handleChangeUseResource: _.a.func
            }, me.defaultrProps = {
                checkedAll: !1
            };
            var de = n(1700);

            function fe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ye(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ye(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ye(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function be(e) {
                var t = e.categoryList,
                    n = e.category,
                    c = e.onSave,
                    o = e.onClickCloseLayer,
                    l = e.findCategory,
                    i = Object(s.a)().t,
                    u = fe(Object(r.useState)(n), 2),
                    m = u[0],
                    d = u[1],
                    f = function(e) {
                        d(e)
                    };
                return a.a.createElement(w.a, null, a.a.createElement(N.a, {
                    className: "ly_common ly_page ly_category",
                    onBlur: function() {}
                }, a.a.createElement("h3", {
                    className: "tit"
                }, i("cal_category")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: o
                }, i("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    disabled: !m || m.categoryId === m.domainId,
                    className: "lw_btn_point",
                    onClick: function() {
                        c(m)
                    }
                }, i("common.confirm"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "member_view resource"
                }, a.a.createElement("ul", {
                    className: "org_tree"
                }, t.map((function(e) {
                    return a.a.createElement(P, {
                        key: e.categoryId,
                        selectMode: !0,
                        category: e,
                        onSelect: f,
                        selectedCategoryId: m.categoryId,
                        findCategory: l
                    })
                }))))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: o
                }, i("common.close"))))
            }
            be.propTypes = {
                categoryList: _.a.array,
                category: _.a.object,
                onSave: _.a.func,
                onClickCloseLayer: _.a.func,
                findCategory: _.a.func
            };
            var pe = n(46),
                ve = n(216);

            function ge(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ee(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || _e(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function he(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || _e(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, t) {
                if (e) {
                    if ("string" == typeof e) return Ee(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ee(e, t) : void 0
                }
            }

            function Ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function je(e, t, n, r, a, c, o) {
                try {
                    var l = e[c](o),
                        i = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(i) : Promise.resolve(i).then(r, a)
            }

            function Ie(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var c = e.apply(t, n);

                        function o(e) {
                            je(c, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            je(c, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function Oe(e) {
                var t = e.domainList,
                    n = e.onSave,
                    c = e.onClickCloseLayer,
                    o = Object(s.a)().t,
                    l = Object(y.e)().data,
                    i = l.companyName,
                    u = l.domainId,
                    m = l.tenantDomainList,
                    d = l.instance,
                    f = Object(ve.c)(Ie(regeneratorRuntime.mark((function e() {
                        var t, n;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return t = m.filter((function(e) {
                                        return d === e.instance
                                    })), n = (null == t ? void 0 : t.length) > 1 ? t : [{
                                        domainId: u,
                                        companyName: i
                                    }], e.next = 4, pe.h.filterDomainsByServiceAuth(n, "calendar");
                                case 4:
                                    return e.abrupt("return", e.sent);
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    }))), [m]),
                    b = t.map((function(e) {
                        return {
                            domainId: e.domainId,
                            companyName: e.domainName
                        }
                    })),
                    p = he(Object(r.useState)(b), 2),
                    v = p[0],
                    g = p[1],
                    h = function(e) {
                        if (e) {
                            var t = v.filter((function(t) {
                                return t.domainId != e
                            }));
                            g(t)
                        } else g([])
                    };
                return a.a.createElement(w.a, null, a.a.createElement(N.a, {
                    className: "ly_common ly_page ly_org_tree",
                    onBlur: function() {}
                }, a.a.createElement("div", {
                    className: "tit_box"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, o("cal_admin_resource_company_select"))), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: c
                }, o("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        n(v)
                    }
                }, o("common.confirm"))), a.a.createElement("div", {
                    className: "org_container"
                }, a.a.createElement("section", {
                    className: "organization"
                }, a.a.createElement("ul", {
                    className: "org_tree"
                }, null == f ? void 0 : f.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.domainId
                    }, a.a.createElement("span", {
                        className: "tree_item"
                    }, a.a.createElement("span", {
                        className: "check_cover"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: e.domainId,
                        onChange: function() {
                            return function(e) {
                                if (v.some((function(t) {
                                        return t.domainId == e.domainId
                                    }))) {
                                    var t = v.filter((function(t) {
                                        return t.domainId != e.domainId
                                    }));
                                    g(t)
                                } else g([].concat(ge(v), [e]))
                            }(e)
                        },
                        checked: v.some((function(t) {
                            return t.domainId == e.domainId
                        }))
                    }), a.a.createElement("label", {
                        htmlFor: e.domainId
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, o("common.select")))), a.a.createElement("a", {
                        href: "#",
                        className: "group_name",
                        onClick: function(e) {
                            return e.preventDefault()
                        }
                    }, e.companyName)))
                })))), v.length > 0 ? a.a.createElement("div", {
                    className: "selected_list_box"
                }, a.a.createElement("div", {
                    className: "count"
                }, a.a.createElement("span", null, "".concat(o("common.select"), " ").concat(v.length)), a.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: function() {
                        return h()
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, o("service.message.cancelAllChecked.btn")))), a.a.createElement("ul", {
                    className: "selected_list"
                }, v.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.domainId
                    }, a.a.createElement("a", {
                        href: "#",
                        className: "item",
                        onClick: function(e) {
                            return e.preventDefault()
                        }
                    }, e.companyName), a.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return h(e.domainId)
                        }
                    }, o("common.delete")))
                })))) : ""), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: c
                }, o("common.close"))))
            }

            function Ne(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return we(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? we(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function we(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            Oe.propTypes = {
                domainList: _.a.array,
                onClickCloseLayer: _.a.func,
                onSave: _.a.func
            }, Ce.propTypes = {
                domainId: _.a.string,
                categoryName: _.a.string,
                category: _.a.object,
                resourceId: _.a.string,
                resourceName: _.a.string,
                maxCount: _.a.string,
                description: _.a.string,
                available: _.a.bool,
                selectedDomainList: _.a.array,
                onClickCloseLayer: _.a.func,
                onRemove: _.a.func,
                onSave: _.a.func,
                findCategory: _.a.func,
                categoryList: _.a.array
            }, Ce.defaultProps = {
                available: !0,
                maxCount: "0",
                selectedDomainList: [],
                description: ""
            };
            var Se = function(e, t) {
                return e && e !== t
            };

            function Ce(e) {
                var t = e.domainId,
                    n = e.category,
                    c = e.resourceId,
                    o = e.resourceName,
                    u = e.maxCount,
                    m = e.description,
                    f = e.available,
                    b = e.selectedDomainList,
                    p = e.onClickCloseLayer,
                    v = e.onRemove,
                    g = e.onSave,
                    h = e.findCategory,
                    _ = e.categoryList,
                    E = Object(s.a)().t,
                    j = Object(y.e)().data.companyName,
                    I = !!c,
                    O = !(null == n || !n.categoryId),
                    C = Object(r.useRef)(),
                    k = Object(r.useMemo)((function() {
                        return Se(null == n ? void 0 : n.categoryId, t)
                    }), [n, t]),
                    L = Ne(Object(r.useState)(u), 2),
                    A = L[0],
                    x = L[1],
                    R = Ne(Object(r.useState)(o), 2),
                    D = R[0],
                    T = R[1],
                    M = Ne(Object(r.useState)(m), 2),
                    P = M[0],
                    Y = M[1],
                    U = Ne(Object(r.useState)(f), 2),
                    F = U[0],
                    z = U[1],
                    $ = Ne(Object(r.useState)(O && n), 2),
                    B = $[0],
                    X = $[1],
                    q = Ne(Object(r.useState)(k), 2),
                    V = q[0],
                    H = q[1];
                Object(r.useEffect)((function() {
                    i.isEmpty(c) && (Z([{
                        domainId: t,
                        domainName: j
                    }]), K([{
                        domainId: t,
                        domainName: j
                    }]))
                }), []), Object(r.useEffect)((function() {
                    !V && Se(B.categoryId, t) && H(!0)
                }), [B]);
                var G = Ne(Object(r.useState)(b), 2),
                    J = G[0],
                    K = G[1],
                    W = Ne(Object(r.useState)(b), 2),
                    Q = W[0],
                    Z = W[1],
                    ee = Ne(Object(r.useState)(!1), 2),
                    te = ee[0],
                    ne = ee[1],
                    re = Ne(Object(r.useState)(!1), 2),
                    ae = re[0],
                    ce = re[1],
                    oe = function() {
                        var e = {
                            categoryId: V ? B.categoryId : t,
                            resourceName: D,
                            description: P,
                            available: F,
                            maxCount: A,
                            selectedDomainList: Q
                        };
                        return c && (e.resourceId = c), e
                    },
                    le = function() {
                        null != _ && _.length ? ne(!0) : Object(d.c)((function(e) {
                            return {
                                title: E("cal_admin_resource_category_alert"),
                                type: "alert",
                                onConfirm: e
                            }
                        }))
                    },
                    ie = function() {
                        ne(!1)
                    },
                    ue = function() {
                        return V && (!B.categoryId || !B.categoryName)
                    },
                    se = function() {
                        return A && !String(A).match(/^\d+$/)
                    },
                    me = function() {
                        var e = {
                                maxCount: u,
                                resourceName: o,
                                description: m,
                                available: f,
                                categoryId: O ? n.categoryId : _[0].categoryId,
                                selectedDomainList: J
                            },
                            t = {
                                maxCount: A,
                                resourceName: D,
                                description: P,
                                available: F,
                                categoryId: B.categoryId,
                                selectedDomainList: Q
                            };
                        return !i.isEqual(e, t)
                    };
                return a.a.createElement(w.a, null, a.a.createElement(N.a, {
                    className: "ly_common ly_page ly_resource_add",
                    onBlur: function() {}
                }, a.a.createElement("h3", {
                    className: "tit"
                }, E(c ? "cal_admin_resource_modify" : "cal_admin_resource_add")), a.a.createElement("div", {
                    className: "btn_box"
                }, c ? a.a.createElement("div", {
                    className: "float"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_alert",
                    onClick: function() {
                        v(n.categoryId, c)
                    }
                }, E("common.delete"))) : "", a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return p(me())
                    }
                }, E("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        var e = oe();
                        g(e)
                    },
                    disabled: ue() || i.isEmpty((D || "").trim()) || se() || !me()
                }, E("common.save"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("p", {
                    className: "noti"
                }, a.a.createElement("em", {
                    className: "emp"
                }, E("cal_admin_resource_mandatory"))), a.a.createElement("div", {
                    className: "fm_resource"
                }, a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("i", {
                    className: "hd"
                }, E("cal_category")), a.a.createElement("div", {
                    className: "box has_toggle"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "check_category",
                    name: "check_category",
                    checked: V,
                    onChange: function() {
                        V ? (X(k ? {} : n), H(!1)) : le()
                    }
                }), a.a.createElement("label", {
                    htmlFor: "check_category"
                }, "Using categories"), V && a.a.createElement("p", {
                    className: "current"
                }, a.a.createElement("span", {
                    className: "text_name"
                }, V ? B.categoryName : ""), a.a.createElement("button", {
                    type: "button",
                    className: "btn_category",
                    onClick: le
                }, E("common.change"))))), a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("i", {
                    className: "hd"
                }, a.a.createElement("em", {
                    className: "emp"
                }, E("cal_admin_resource_mandatory")), E("cal_admin_resource_name")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("input", {
                    ref: C,
                    type: "text",
                    className: l()("lw_input", {
                        invalid: !D
                    }),
                    placeholder: E("cal_admin_resource_name"),
                    defaultValue: D,
                    onChange: Object(S.a)(50, (function(e) {
                        e.stopPropagation();
                        var t = e.target.value;
                        T(t)
                    })),
                    maxLength: 50
                }), i.isEmpty((D || "").trim()) ? a.a.createElement("p", {
                    className: "msg_alert"
                }, a.a.createElement("em", null, E("cal_admin_resource_name_write"))) : "")), a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("i", {
                    className: "hd"
                }, E("cal_admin_resource_capacity")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("input", {
                    type: "text",
                    className: l()("lw_input", {
                        invalid: se()
                    }),
                    value: 0 != A ? A : "",
                    onChange: Object(S.a)(5, (function(e) {
                        x(e.target.value)
                    })),
                    maxLength: 5,
                    style: {
                        width: "70px"
                    }
                }), a.a.createElement("span", {
                    className: "unit"
                }, E("audit.monitoring.drive.rule.designateUserCount")), se() ? a.a.createElement("p", {
                    className: "msg_alert"
                }, a.a.createElement("em", null, E("cal_admin_resource_capacity_no"))) : "")), a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("i", {
                    className: "hd"
                }, E("cal_admin_resource_desc")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("textarea", {
                    value: P,
                    onChange: Object(S.a)(99, (function(e) {
                        Y(e.target.value)
                    })),
                    maxLength: 99
                }))), a.a.createElement("div", {
                    className: "sub_fm"
                }, a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("i", {
                    className: "hd"
                }, E("cal_admin_resource_setting"), I && a.a.createElement(de.b, null, E("cal_admin_resource_disable_info1"), a.a.createElement("br", null), E("cal_admin_resource_disable_info2"))), a.a.createElement("div", {
                    className: "box has_toggle"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "chk_set",
                    name: "chk_set",
                    onChange: function() {
                        z(!F)
                    },
                    checked: F
                }), a.a.createElement("label", {
                    htmlFor: "chk_set"
                }, "toggle button"))), F ? a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("i", {
                    className: "hd"
                }, E("cal_admin_resource_company")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("p", {
                    className: "task"
                }, a.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        return ce(!0)
                    }
                }, E("cal_admin_resource_company_select")), a.a.createElement("span", {
                    className: "txt"
                }, a.a.createElement("em", {
                    className: "point"
                }, Q.length), E("cal_admin_resource_company_select_no"))), a.a.createElement("p", {
                    className: "txt_corp"
                }, Q.map((function(e, t) {
                    return "".concat(e.domainName).concat(t < Q.length - 1 ? "," : "")
                }))))) : ""))), te ? a.a.createElement(be, {
                    categoryList: _,
                    category: V ? B : {},
                    onClickCloseLayer: ie,
                    onSave: function(e) {
                        X(e), ie()
                    },
                    findCategory: h
                }) : "", ae ? a.a.createElement(Oe, {
                    domainList: Q,
                    onSave: function(e) {
                        var t = e.map((function(e) {
                            return {
                                domainId: e.domainId,
                                domainName: e.companyName
                            }
                        }));
                        Z(t), ce(!1)
                    },
                    onClickCloseLayer: function() {
                        ce(!1)
                    }
                }) : "", a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        return p(me())
                    }
                }, E("common.close"))))
            }

            function ke(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Le(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Le(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Le(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Ae = function(e) {
                var t = ke(Object(r.useState)([]), 2),
                    n = t[0],
                    a = t[1];
                return [n, function(e) {
                    a(e.map((function(e) {
                        return {
                            category: e,
                            domainId: e.domainId,
                            companyName: e.categoryName
                        }
                    })))
                }, function(t) {
                    var r, a, c;
                    return e === t ? null === (r = n.find((function(t) {
                        return t.domainId === e
                    }))) || void 0 === r ? void 0 : r.category : function e(t, n) {
                        var r;
                        return (r = t.find((function(e) {
                            return e.categoryId === n
                        }))) || t.some((function(t) {
                            return !!(t.childResourceCategoryList && t.childResourceCategoryList.length > 0) && !!(r = e(t.childResourceCategoryList, n))
                        })), r
                    }((null === (c = null === (a = n.find((function(t) {
                        return t.domainId === e
                    }))) || void 0 === a ? void 0 : a.category) || void 0 === c ? void 0 : c.childResourceCategoryList) || [], t)
                }, function(t) {
                    return t === e
                }, function(e) {
                    return null == n ? void 0 : n.map((function(e) {
                        return e.domainId
                    })).includes(e)
                }]
            };

            function xe(e) {
                return (xe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Re() {
                return (Re = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function De(e) {
                return function(e) {
                    if (Array.isArray(e)) return $e(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ze(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Te(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function Me(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Te(Object(n), !0).forEach((function(t) {
                        Pe(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Te(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Pe(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != xe(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != xe(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == xe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Ye(e, t, n, r, a, c, o) {
                try {
                    var l = e[c](o),
                        i = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(i) : Promise.resolve(i).then(r, a)
            }

            function Ue(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var c = e.apply(t, n);

                        function o(e) {
                            Ye(c, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            Ye(c, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function Fe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || ze(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ze(e, t) {
                if (e) {
                    if ("string" == typeof e) return $e(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $e(e, t) : void 0
                }
            }

            function $e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function Be() {
                var e, t;
                Object(I.a)("calendar_resource");
                var n = Object(s.a)().t,
                    o = Object(y.e)(),
                    h = o.ui.view,
                    _ = o.data,
                    E = _.tenantId,
                    N = _.domainId,
                    w = _.companyName,
                    S = {
                        domainId: N,
                        categoryId: N,
                        categoryName: w
                    },
                    C = Fe(Object(r.useState)([]), 2),
                    k = C[0],
                    A = C[1],
                    x = Fe(Object(r.useState)([]), 2),
                    R = x[0],
                    T = x[1],
                    M = Fe(Object(r.useState)(!0), 2),
                    P = M[0],
                    Y = M[1],
                    U = Fe(Object(r.useState)(S), 2),
                    z = U[0],
                    $ = U[1],
                    B = Fe(Object(r.useState)({
                        show: !1,
                        resourceId: ""
                    }), 2),
                    q = B[0],
                    V = B[1],
                    H = Fe(Object(r.useState)({
                        show: !1,
                        resourceId: ""
                    }), 2),
                    G = H[0],
                    J = H[1],
                    K = Fe(Object(r.useState)({
                        show: !1,
                        category: {},
                        add: !1
                    }), 2),
                    W = K[0],
                    Q = K[1],
                    Z = Fe(Object(r.useState)({
                        show: !1,
                        resourceId: ""
                    }), 2),
                    ee = Z[0],
                    te = Z[1],
                    ne = Fe(Object(r.useState)(!1), 2),
                    re = ne[0],
                    ae = ne[1],
                    le = Fe(Object(r.useState)(!1), 2),
                    ie = le[0],
                    ue = le[1],
                    se = Fe(Object(r.useState)(), 2),
                    de = se[0],
                    fe = se[1],
                    ye = Fe(Object(r.useState)(!1), 2),
                    be = ye[0],
                    pe = ye[1],
                    ve = Object(r.useRef)(),
                    ge = ve.current && !Object(i.isEqual)(ve.current, k),
                    he = Object(r.useRef)(),
                    _e = Fe(Ae(N), 4),
                    Ee = _e[0],
                    je = _e[1],
                    Ie = _e[2],
                    Oe = _e[3],
                    Ne = function(e) {
                        e && Oe(z.categoryId) ? ue(!0) : ue(!1)
                    };
                Object(r.useEffect)((function() {
                    var e;
                    z.categoryId ? (e = Oe(z.categoryId) ? "ALL" : "", Ne(!0), ke(z.domainId, z.categoryId, e)) : A([]);
                    pe((null == z ? void 0 : z.domainId) === N)
                }), [z]), Object(r.useEffect)((function() {
                    re ? (T(k.map((function(e) {
                        return {
                            resourceId: e.resourceId,
                            resourceName: e.resourceName,
                            resourceType: e.resourceType
                        }
                    }))), A(k)) : T([])
                }), [re]), Object(r.useEffect)((function() {
                    0 == R.length ? (ae(!1), Ne(!0)) : Ne(!1)
                }), [R]);
                var we, Se, ke = Object(r.useCallback)(function() {
                        var e = Ue(regeneratorRuntime.mark((function e(t, n, r) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        fe(r), A([]), m.a.getResourceList({
                                            tenantId: E,
                                            domainId: t,
                                            categoryId: n
                                        }, r).then((function(e) {
                                            var t = e.data;
                                            $((function(e) {
                                                return e.categoryId == n && (ve.current = t, A(t)), e
                                            }))
                                        }));
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t, n, r) {
                            return e.apply(this, arguments)
                        }
                    }(), [de, be]),
                    Le = function() {
                        m.a.getResourceCategoryList({
                            tenantId: E,
                            domainId: N
                        }).then((function(e) {
                            je(e)
                        }))
                    },
                    xe = function(e, t, n, r, a, c) {
                        return Object(d.c)((function() {
                            return {
                                title: e,
                                description: t,
                                type: n,
                                onConfirm: r,
                                onCancel: a
                            }
                        })).finally((function() {
                            c(), d.c.close()
                        }))
                    },
                    Te = function() {
                        var e = Ue(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        t.resourceId ? m.a.updateResource({
                                            tenantId: E,
                                            domainId: N,
                                            categoryId: t.categoryId,
                                            resourceId: t.resourceId
                                        }, t).then((function() {
                                            ke(z.domainId, z.categoryId, de), Je(), xe(n("cal_admin_resource_reservation_modify_complete"), "", "confirm", d.c.close)
                                        })) : m.a.createResource({
                                            tenantId: E,
                                            domainId: N,
                                            categoryId: t.categoryId
                                        }, t).then((function() {
                                            ke(z.domainId, z.categoryId, de), Je(), xe(n("cal_admin_resource_add_complete"), "", "confirm", d.c.close)
                                        })).catch((function(e) {
                                            var t, r = (null == e || null === (t = e.response) || void 0 === t ? void 0 : t.data) || {},
                                                a = r.code,
                                                c = r.message;
                                            "INTERNAL_SERVER_ERROR" === a && "exceed_max_resource_count" === c && (Je(), Object(d.a)(n("cal_admin_resource_limit")))
                                        }));
                                    case 1:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Ye = function(e, t) {
                        var r = function() {
                            var n = Ue(regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            m.a.deleteResource({
                                                tenantId: E,
                                                domainId: z.domainId,
                                                categoryId: e,
                                                resourceId: t
                                            }).then((function() {
                                                ke(z.domainId, z.categoryId, de), Je(), d.c.close()
                                            }));
                                        case 1:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })));
                            return function() {
                                return n.apply(this, arguments)
                            }
                        }();
                        xe(n("cal_admin_resource_delete"), n("cal_admin_resource_delete_confirm"), "alert", r, d.c.close)
                    },
                    ze = function() {
                        var e = R.map((function(e) {
                                return "".concat(e.resourceId)
                            })).toString(),
                            t = function() {
                                var t = Ue(regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                m.a.deleteResourceList({
                                                    tenantId: E,
                                                    domainId: z.domainId,
                                                    categoryId: z.categoryId
                                                }, e).then((function() {
                                                    ke(z.domainId, z.categoryId, de), T([]), d.c.close()
                                                }));
                                            case 1:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })));
                                return function() {
                                    return t.apply(this, arguments)
                                }
                            }();
                        xe(n("cal_admin_resource_delete"), n("cal_admin_resource_delete_confirm"), "alert", t, d.c.close)
                    },
                    $e = function() {
                        var e = Ue(regeneratorRuntime.mark((function e(t, r) {
                            var a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!(r.childResourceCategoryList.length > 0)) {
                                            e.next = 3;
                                            break
                                        }
                                        return xe(n("cal_admin_resource_delete_error"), "", "alert", d.c.close), e.abrupt("return");
                                    case 3:
                                        a = function() {
                                            var e = Ue(regeneratorRuntime.mark((function e() {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            d.c.close(), m.a.deleteResourceCategory({
                                                                tenantId: E,
                                                                domainId: t,
                                                                categoryId: r.categoryId
                                                            }).then((function(e) {
                                                                200 === e.status && (Je(), Le(), $(Ie(N)), he.current.scrollTop = 0)
                                                            }));
                                                        case 2:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                            return function() {
                                                return e.apply(this, arguments)
                                            }
                                        }(), xe(n("cal_admin_resource_category_delete"), "", "alert", a, d.c.close);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t, n) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Be = function() {
                        var e = Ue(regeneratorRuntime.mark((function e(t, r) {
                            var a, c, o, l, i, u;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (e.prev = 0, !t.categoryId) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.next = 4, m.a.updateResourceCategoryName({
                                            tenantId: E,
                                            domainId: t.domainId,
                                            categoryId: t.categoryId
                                        }, Me(Me({}, t), {}, {
                                            id: t.categoryId,
                                            name: t.categoryName
                                        }));
                                    case 4:
                                        a = e.sent, e.next = 11;
                                        break;
                                    case 7:
                                        return c = {
                                            parentId: r,
                                            resourceCategory: Me(Me({}, t), {}, {
                                                name: t.categoryName
                                            })
                                        }, e.next = 10, m.a.createResourceCategory({
                                            tenantId: E,
                                            domainId: N
                                        }, c);
                                    case 10:
                                        a = e.sent;
                                    case 11:
                                        200 != a.status && 201 != a.status || (xe(n("cal_admin_resource_category_save_complete"), "", "confirm", d.c.close), Le()), e.next = 17;
                                        break;
                                    case 14:
                                        e.prev = 14, e.t0 = e.catch(0), null !== e.t0 && void 0 !== e.t0 && null !== (o = e.t0.response) && void 0 !== o && o.data && (l = e.t0.response.data, i = l.code, u = l.message, "INTERNAL_SERVER_ERROR" === i && "exceed_max_category_count" === u && Object(d.a)(n("cal_admin_resource_category_limit")));
                                    case 17:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 14]
                            ])
                        })));
                        return function(t, n) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Xe = function(e, t, n) {
                        if (n) T([].concat(De(R), [{
                            resourceId: e,
                            resourceName: t
                        }]));
                        else {
                            var r = R.filter((function(t) {
                                return t.resourceId != e
                            }));
                            T(r)
                        }
                    },
                    qe = function(e, t) {
                        T([]), ae(!1), $("string" == typeof t ? {
                            categoryId: t,
                            domainId: e
                        } : Me(Me({}, t), {}, {
                            domainId: e
                        }))
                    },
                    Ve = function(e) {
                        if (e) {
                            var t = R.filter((function(t) {
                                return t.resourceId != e
                            }));
                            T(t)
                        } else T([]), ae(!1)
                    },
                    He = function(e, t) {
                        be && m.a.getResource({
                            tenantId: E,
                            domainId: z.domainId,
                            categoryId: t,
                            resourceId: e
                        }).then((function(n) {
                            var r, a = n.data;
                            V({
                                show: !0,
                                resourceId: e,
                                resourceData: Me(Me({}, a), {}, {
                                    categoryName: null === (r = Ie(t)) || void 0 === r ? void 0 : r.categoryName
                                })
                            })
                        }))
                    },
                    Ge = function(e, t) {
                        te({
                            show: !0,
                            resourceId: e,
                            categoryId: t
                        })
                    },
                    Je = function() {
                        V({
                            show: !1,
                            resourceId: ""
                        }), J({
                            show: !1,
                            resourceId: ""
                        }), Q({
                            show: !1,
                            category: {}
                        }), te({
                            show: !1,
                            resourceId: ""
                        })
                    },
                    Ke = function(e, t) {
                        var n = k.findIndex((function(t) {
                            var n = t.resourceId;
                            return e === n
                        }));
                        A(Object.assign([], k, Pe({}, n, Me(Me({}, k[n]), {}, {
                            available: t
                        }))))
                    },
                    We = function() {
                        var e = Ue(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Qe();
                                    case 2:
                                        A(ve.current);
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Qe = function() {
                        var e = Ue(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!ge) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(v.a)();
                                    case 3:
                                        t && t();
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }();
                return Object(r.useEffect)((function() {
                    Le()
                }), []), a.a.createElement(b.c, {
                    breadcrumbs: [{
                        label: n("audit.listHeader.svc")
                    }]
                }, a.a.createElement(f.b, null, a.a.createElement(b.b, {
                    className: "service fix_layout",
                    title: n("lnb.service.calendar"),
                    guide: "/adm-svccld-facility-qm",
                    tabs: O.a,
                    sticky: !0,
                    onLeave: Qe,
                    task: be ? a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        disabled: u.a.isEmpty(z.categoryId),
                        onClick: function() {
                            J({
                                show: !0
                            })
                        }
                    }, n("cal_admin_resource_add"))) : a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: We,
                        disabled: !ge
                    }, n("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            m.a.updateSharedResources({
                                tenantId: E,
                                domainId: z.domainId,
                                categoryId: z.categoryId
                            }, k.map((function(e) {
                                return {
                                    resourceId: e.resourceId,
                                    available: e.available
                                }
                            }))).then((function() {
                                Object(p.a)(n("common.toast.saved")), ke(z.domainId, z.categoryId, de)
                            }))
                        },
                        disabled: !ge
                    }, n("common.save")))
                }, a.a.createElement("div", {
                    className: l()("member_view resource", {
                        tree_hide: h !== y.d.SMALL && !P,
                        tree_view: h === y.d.SMALL && !P,
                        other_domain: !be
                    })
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold_side",
                    onClick: function() {
                        Y(!P)
                    }
                }, a.a.createElement("i", {
                    className: "tooltip"
                }, n(P ? "common.tooltip.hide" : "common.tooltip.show"))), a.a.createElement("div", {
                    className: "btn_mng"
                }, be ? a.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        z.depth > 4 ? xe(n("cal_admin_resource_category_depth"), "", "alert", d.c.close) : Q({
                            show: !0,
                            category: z,
                            add: !0
                        })
                    }
                }, n("cal_admin_resource_category_add")) : a.a.createElement("span", {
                    className: "tit_text"
                }, n("cal_category"))), a.a.createElement("section", {
                    className: "organization",
                    ref: he
                }, a.a.createElement("h1", {
                    className: "corp_name"
                }, "LINE WORKS"), a.a.createElement("ul", {
                    className: "org_tree"
                }, null == Ee ? void 0 : Ee.map((function(e) {
                    var t = e.domainId,
                        n = e.category,
                        r = e.companyName;
                    return a.a.createElement(F, {
                        key: t,
                        companyName: r,
                        category: n,
                        fetchCategoryList: Le,
                        domainId: t,
                        tenantId: E,
                        parentCategoryId: "",
                        depth: 1,
                        handleSelectCategory: qe,
                        handleRemoveCategory: $e,
                        handleShowModifyLayer: Q,
                        selectedCategoryId: z.categoryId,
                        categoryListRef: he,
                        selected: t === (null == z ? void 0 : z.categoryId),
                        editable: t === N,
                        selectedDomainId: null == z ? void 0 : z.domainId
                    })
                }))), a.a.createElement("li", {
                    className: "empty",
                    style: {
                        display: "none"
                    }
                }, a.a.createElement("strong", {
                    className: "title"
                }, n("cal_admin_resource_request_add")))), a.a.createElement("section", {
                    className: "fix_contents member_list"
                }, a.a.createElement("div", {
                    className: "editing_bar"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: ze
                }, n("common.delete"))), a.a.createElement("div", {
                    className: "fix_head memlist_head"
                }, a.a.createElement("div", {
                    className: "list_head"
                }, a.a.createElement("h1", null, a.a.createElement("span", {
                    className: "group_name"
                }, z.categoryName), a.a.createElement("em", {
                    className: "cnt"
                }, k.length > 0 ? k.length : "")), ie && a.a.createElement(X, {
                    handleClickFilterOption: function(e) {
                        return ke(z.domainId, z.categoryId, e)
                    }
                }))), R.length > 0 ? a.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: Object(g.a)(ze)
                }, n("common.delete"))) : "", a.a.createElement("div", {
                    className: "fix_body"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_head"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th check"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all01",
                    checked: re,
                    onChange: function() {
                        ae(!re)
                    }
                }), a.a.createElement("label", {
                    htmlFor: "check_all01"
                }, a.a.createElement("i", {
                    className: "blind"
                }, n("common.selectall.lbl")))), a.a.createElement("div", {
                    className: "lw_th name"
                }, n("cal_admin_resource_name")), a.a.createElement("div", {
                    className: "lw_th use"
                }, n("cal_admin_resource_setting")), a.a.createElement("div", {
                    className: "lw_th mng"
                }, n("cal_admin_resource_reservation_management")))), a.a.createElement("div", {
                    className: "lw_table_scoll"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist"
                }, k.length > 0 ? k.map((function(e) {
                    return a.a.createElement(me, {
                        key: e.resourceId,
                        resource: e,
                        onSelect: Xe,
                        checked: R.some((function(t) {
                            return t.resourceId == e.resourceId
                        })),
                        onClick: He,
                        onClickReservationManagement: Ge,
                        handleChangeUseResource: Ke
                    })
                })) : a.a.createElement(c.h, {
                    icon: "data",
                    title: n("cal_admin_resource_no_data"),
                    desc: n("cal_admin_resource_no_data_add")
                }))), !be && a.a.createElement("div", {
                    className: "lw_table_under_notice"
                }, a.a.createElement("p", {
                    className: "lw_note"
                }, n("cal_admin_resource_other_noti"))), R.length > 0 ? a.a.createElement("div", {
                    className: "selected_list_box"
                }, a.a.createElement("div", {
                    className: "count"
                }, a.a.createElement("span", null, "".concat(n("common.select"), " ").concat(R.length)), a.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: function() {
                        return Ve()
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, n("service.message.cancelAllChecked.btn")))), a.a.createElement("ul", {
                    className: "selected_list"
                }, R.map((function(e) {
                    return a.a.createElement(j, {
                        key: e.resourceId,
                        id: e.resourceId,
                        name: e.resourceName,
                        onRemove: function() {
                            return Ve(e.resourceId)
                        }
                    })
                })))) : ""))), q.show ? a.a.createElement(oe, Re({}, q.resourceData, {
                    onClickCloseLayer: Je,
                    onRemove: Ye,
                    onModify: function(e, t) {
                        m.a.getResource({
                            tenantId: E,
                            domainId: z.domainId,
                            categoryId: t,
                            resourceId: e
                        }).then((function(t) {
                            var n = t.data;
                            J({
                                show: !0,
                                resourceId: e,
                                resourceData: n
                            })
                        }))
                    }
                })) : "", G.show ? a.a.createElement(Ce, Re({}, G.resourceData, {
                    resourceListState: k,
                    domainId: z.domainId,
                    categoryList: null === (e = Ie(z.domainId)) || void 0 === e ? void 0 : e.childResourceCategoryList,
                    category: Ie(null === (t = G.resourceData) || void 0 === t ? void 0 : t.categoryId) || Ie(z.categoryId),
                    onClickCloseLayer: function() {
                        var e = Ue(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!t) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(v.a)();
                                    case 3:
                                        Je();
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    onRemove: Ye,
                    onSave: Te,
                    findCategory: D
                })) : "", W.show ? a.a.createElement(L, {
                    category: W.add ? {} : W.category,
                    parentCategoryId: W.add ? W.category.categoryId || N : W.category.parentCategoryId,
                    onClickCloseLayer: Je,
                    onRemove: $e,
                    onSave: Be
                }) : "", ee.show ? a.a.createElement(ce, {
                    resource: (we = k, Se = ee.resourceId, we.find((function(e) {
                        return e.resourceId == Se
                    }))),
                    category: Ie(ee.categoryId),
                    onClickCloseLayer: Je
                }) : "")))
            }
        }
    }
]);
//# sourceMappingURL=1188.fb97233db8fd71b9d5d0.js.map