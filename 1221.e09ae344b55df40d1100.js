(window.webpackJsonp = window.webpackJsonp || []).push([
    [1221], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return v
            })), n.d(t, "c", (function() {
                return y
            })), n.d(t, "e", (function() {
                return N
            })), n.d(t, "d", (function() {
                return S.a
            })), n.d(t, "b", (function() {
                return w.a
            }));
            var a = n(0),
                r = n.n(a),
                i = n(214),
                c = n(21),
                o = n.n(c),
                l = n(45),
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
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var v = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        c = e.direction,
                        p = e.message,
                        v = e.children,
                        b = Object(u.a)().t,
                        h = Object(m.c)(),
                        y = f(Object(a.useState)(!1), 2),
                        E = y[0],
                        g = y[1],
                        O = Object(a.useRef)(null),
                        _ = Object(a.useRef)(!1),
                        A = function() {
                            _.current = !1, setTimeout((function() {
                                _.current || g(!1)
                            }), 100)
                        },
                        N = l.isMobile ? {
                            onClick: function() {
                                g((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                _.current = !0, g(!0)
                            },
                            onMouseLeave: A
                        };
                    return Object(d.e)(O, A), n ? r.a.createElement("div", Object.assign({
                        ref: O,
                        className: o()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, N), v, E && r.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(c)
                    }, "freeplan" === t ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "msg"
                    }, r.a.createElement(s.a, {
                        i18nKey: "tooltip.fr01",
                        components: [r.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), r.a.createElement(i.b, {
                        onClick: h
                    }, b("tooltip.fr02"))) : p && r.a.createElement("p", {
                        className: "msg"
                    }, p))) : r.a.createElement(r.a.Fragment, null, v)
                },
                b = function(e, t) {
                    var n = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) t.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (n[a[r]] = e[a[r]])
                    }
                    return n
                },
                h = function(e) {
                    var t = e.children,
                        n = e.className;
                    return r.a.createElement("div", {
                        className: n
                    }, t)
                },
                y = function(e) {
                    var t = e.children,
                        n = e.open,
                        i = e.desc,
                        c = e.close,
                        o = e.Tag,
                        l = void 0 === o ? h : o,
                        s = e.className,
                        m = void 0 === s ? "help_box" : s,
                        d = e.shouldShow,
                        f = void 0 !== d && d,
                        p = e.iconClassName,
                        v = void 0 === p ? "ico_help" : p,
                        y = e.iconDesc,
                        E = void 0 === y ? "help" : y,
                        g = e.style,
                        O = void 0 === g ? {} : g,
                        _ = b(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        A = Object(u.a)().t,
                        N = a.Fragment === l ? {} : {
                            className: m
                        },
                        S = Object(a.useRef)(null),
                        w = Object(a.useRef)(null),
                        j = Object(a.useCallback)((function(e) {
                            S.current && S.current.contains(e.target) || w.current && w.current.contains(e.target) || c()
                        }), []);
                    return Object(a.useEffect)((function() {
                        return document.body.addEventListener("click", j),
                            function() {
                                document.body.removeEventListener("click", j)
                            }
                    }), []), r.a.createElement(l, Object.assign({}, N), r.a.createElement("a", Object.assign({
                        href: "#",
                        className: v
                    }, _, {
                        ref: S
                    }), E), t, f && r.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: w
                    }, r.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, i), r.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: _.onClose
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, A("common.closetooltip.label.btn")))))
                };

            function E(e) {
                return (E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function g(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != E(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != E(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == E(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return A(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? A(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function N() {
                var e = _(Object(a.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? g(Object(n), !0).forEach((function(t) {
                            O(e, t, n[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {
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
            var S = n(1701),
                w = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var a = n(0),
                r = n.n(a),
                i = n(21),
                c = n.n(i),
                o = n(12),
                l = n.n(o),
                u = n(139),
                s = n(142),
                m = n(37);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function p(e) {
                var t = e.children,
                    n = e.direction,
                    i = e.useCloseButton,
                    o = void 0 !== i && i,
                    l = e.className,
                    f = void 0 === l ? "" : l,
                    p = e.isDisabled,
                    v = void 0 !== p && p,
                    b = e.initialOpened,
                    h = void 0 !== b && b,
                    y = e.onToggle,
                    E = void 0 === y ? function() {} : y,
                    g = Object(u.a)().t,
                    O = d(Object(a.useState)(h), 2),
                    _ = O[0],
                    A = O[1],
                    N = Object(a.useRef)(),
                    S = Object(s.d)((function(e) {
                        var t = e.target;
                        N.current.contains(t) || A(!1)
                    }));
                return Object(a.useEffect)((function() {
                    E(_)
                }), [_]), r.a.createElement("div", {
                    className: "tooltip_cover"
                }, r.a.createElement("a", {
                    href: "#",
                    className: c()("ico_help", {
                        on: _
                    }, f),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !v && A((function(e) {
                            return !e
                        }))
                    })),
                    style: v ? {
                        cursor: "default"
                    } : null,
                    ref: N
                }, r.a.createElement("i", {
                    className: "blind"
                }, g("common.help"))), _ && r.a.createElement("div", {
                    className: c()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: S,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, o && r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return A(!1)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, g("common.closetooltip.label.btn")))))
            }
            p.propTypes = {
                children: l.a.node.isRequired,
                direction: l.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: l.a.bool,
                className: l.a.any,
                isDisabled: l.a.bool,
                initialOpened: l.a.bool,
                onToggle: l.a.func
            }
        },
        1712: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var a = n(0),
                r = n(7),
                i = n.n(r),
                c = n(1696),
                o = n(175);

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? u(Object(n), !0).forEach((function(t) {
                        m(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function m(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != l(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != l(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == l(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function p(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(e) {
                        return e
                    },
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(e) {
                        return e
                    },
                    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    l = Object(c.c)(r),
                    u = Object(a.useState)(null),
                    m = d(u, 2),
                    f = m[0],
                    p = m[1],
                    v = Object(a.useState)(null),
                    b = d(v, 2),
                    h = b[0],
                    y = b[1],
                    E = Object(a.useRef)(f),
                    g = Object(a.useRef)(f),
                    O = Object(a.useRef)(e),
                    _ = Object(a.useRef)(n),
                    A = Object(a.useRef)(t);
                Object(a.useLayoutEffect)((function() {
                    r.disableInitialLoad || S()
                }), []), Object(a.useEffect)((function() {
                    g.current = f
                }), [f]);
                var N = function(e) {
                        if (i.a.isString(e)) return l.get(e);
                        if (i.a.isPlainObject(e)) return l(e);
                        if (i.a.isFunction(e)) return Promise.resolve(e());
                        if (Array.isArray(e)) {
                            var t = e.map((function(e) {
                                if (i.a.isString(e)) return l.get(e);
                                if (i.a.isPlainObject(e)) return l(e);
                                if (i.a.isFunction(e)) return Promise.resolve(e());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(t)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    S = function(e, t, n) {
                        return e && (O.current = e), t && (A.current = t), n && (_.current = n), r.useLoading && o.a.show(), N(O.current).then((function(e) {
                            var t = A.current(e);
                            return E.current = t, g.current = t, p(t), y(null), t
                        })).catch((function(e) {
                            var t = _.current(e);
                            y(t)
                        })).finally((function() {
                            r.useLoading && o.a.hide()
                        }))
                    },
                    w = function(e, t) {
                        p((function(n) {
                            var a = function e(t, n) {
                                if (!i.a.isPlainObject(t) || !i.a.isPlainObject(n)) return t;
                                var a = s({}, t);
                                for (var r in n) a[r] = Object.prototype.hasOwnProperty.call(t, r) ? e(t[r], n[r]) : n[r];
                                return a
                            }(i.a.isFunction(e) ? e(n) : e, n);
                            return g.current = a, t && C(), a
                        }))
                    },
                    j = function() {
                        p(E.current)
                    },
                    C = function() {
                        E.current = g.current
                    },
                    k = !i.a.isEqual(E.current, g.current),
                    L = function() {
                        return !i.a.isEqual(E.current, g.current)
                    },
                    I = function() {
                        return E.current
                    };
                return {
                    data: f,
                    errorData: h,
                    setData: function(e, t) {
                        var n;
                        return p((function(a) {
                            return n = i.a.isFunction(e) ? e(a) : e, g.current = n, t && C(), n
                        })), n
                    },
                    mergeData: w,
                    reloadData: S,
                    resetData: j,
                    commitData: C,
                    dataChanged: k,
                    isDataChanged: L,
                    getOriginalData: I
                }
            }
        },
        1743: function(e, t, n) {
            "use strict";
            n.d(t, "p", (function() {
                return s
            })), n.d(t, "o", (function() {
                return m
            })), n.d(t, "l", (function() {
                return d
            })), n.d(t, "i", (function() {
                return f
            })), n.d(t, "m", (function() {
                return p
            })), n.d(t, "n", (function() {
                return v
            })), n.d(t, "c", (function() {
                return b
            })), n.d(t, "d", (function() {
                return h
            })), n.d(t, "k", (function() {
                return y
            })), n.d(t, "j", (function() {
                return E
            })), n.d(t, "f", (function() {
                return g
            })), n.d(t, "g", (function() {
                return O
            })), n.d(t, "h", (function() {
                return _
            })), n.d(t, "b", (function() {
                return A
            })), n.d(t, "e", (function() {
                return N
            })), n.d(t, "a", (function() {
                return S
            }));
            var a = n(0),
                r = n.n(a),
                i = n(10),
                c = n(1691),
                o = n(120),
                l = n(6),
                u = n(4),
                s = {
                    contact: i.a.t("common.service.contact"),
                    home: i.a.t("common.service.board"),
                    message: i.a.t("common.service.message"),
                    mail: i.a.t("common.service.mail"),
                    calendar: i.a.t("common.service.calendar"),
                    task: i.a.t("common.service.task"),
                    form: i.a.t("common.service.form"),
                    drive: i.a.t("common.service.drive"),
                    cnote: i.a.t("serviceauth.template.clovanote.lbl"),
                    worksai: i.a.t("common.service.aistudio"),
                    approval: i.a.t("common.service.approval"),
                    reservation: i.a.t("serviceauth.template.reservation.lbl"),
                    mywork: i.a.t("common.service.mywork"),
                    support: i.a.t("serviceauth.template.supporthome.lbl"),
                    whale: i.a.t("serviceauth.template.whale.lbl"),
                    wclass: i.a.t("serviceauth.template.whaleclass.lbl"),
                    teamboard: i.a.t("serviceauth.template.teamboard.lbl"),
                    classroom: i.a.t("serviceauth.template.classroom.lbl")
                },
                m = {
                    MOBILE_APP: i.a.t("serviceauth.template.opn.mobileapp"),
                    PC_APP: i.a.t("serviceauth.template.opn.pcapp"),
                    PC_WEB: i.a.t("serviceauth.template.opn.pcweb"),
                    OS: i.a.t("serviceauth.template.opn.os")
                },
                d = {
                    HOME: {
                        key: "home",
                        name: "home",
                        nameLabel: "serviceauth.template.home.lbl"
                    },
                    MESSAGE: {
                        key: "message",
                        name: "message",
                        nameLabel: "serviceauth.template.message.lbl"
                    },
                    MAIL: {
                        key: "mail",
                        name: "mail",
                        nameLabel: "serviceauth.template.mail.lbl"
                    },
                    CALENDAR: {
                        key: "calendar",
                        name: "calendar",
                        nameLabel: "serviceauth.template.calendar.lbl"
                    },
                    CONTACT: {
                        key: "contact",
                        name: "contact",
                        nameLabel: ""
                    },
                    DRIVE: {
                        key: "drive",
                        name: "drive",
                        nameLabel: "serviceauth.template.drive.lbl"
                    },
                    TASK: {
                        key: "task",
                        name: "task",
                        nameLabel: "serviceauth.template.task.lbl"
                    },
                    FORM: {
                        key: "form",
                        name: "form",
                        nameLabel: "serviceauth.template.form.lbl"
                    }
                },
                f = {
                    CNOTE: {
                        key: "cnote",
                        name: "cnote",
                        nameLabel: "serviceauth.template.clovanote.lbl"
                    },
                    AISTUDIO: {
                        key: "worksai",
                        name: "worksai",
                        nameLabel: "serviceauth.template.worksai.lbl"
                    }
                },
                p = {
                    APPROVAL: {
                        key: "approval",
                        name: "approval",
                        nameLabel: "serviceauth.template.approval.lbl"
                    },
                    RESERVE: {
                        key: "reservation",
                        name: "reservation",
                        nameLabel: "serviceauth.template.reservation.lbl"
                    },
                    MYSPACE: {
                        key: "mywork",
                        name: "mywork",
                        nameLabel: "serviceauth.template.myspace.lbl"
                    },
                    SUPPORTHOME: {
                        key: "support",
                        name: "support",
                        nameLabel: "serviceauth.template.supporthome.lbl"
                    }
                },
                v = {
                    WHALE: {
                        key: "whale",
                        name: "whale",
                        nameLabel: "serviceauth.template.whale.lbl"
                    },
                    WCLASS: {
                        key: "wclass",
                        name: "wclass",
                        nameLabel: "serviceauth.template.whaleclass.lbl"
                    },
                    TEAMBOARD: {
                        key: "teamboard",
                        name: "teamboard",
                        nameLabel: "serviceauth.template.teamboard.lbl"
                    },
                    CLASSROOM: {
                        key: "classroom",
                        name: "classroom",
                        nameLabel: "serviceauth.template.classroom.lbl"
                    }
                },
                b = {
                    MAIL: {
                        key: "MA",
                        serviceKey: d.MAIL.key,
                        name: "mail",
                        nameLabel: "serviceauth.template.mail.lbl"
                    },
                    MESSAGE: {
                        key: "ME",
                        serviceKey: d.MESSAGE.key,
                        name: "message",
                        nameLabel: "serviceauth.template.message.lbl"
                    },
                    HOME: {
                        key: "HO",
                        serviceKey: d.HOME.key,
                        name: "home",
                        nameLabel: "serviceauth.template.home.lbl"
                    },
                    CALENDAR: {
                        key: "CA",
                        serviceKey: d.CALENDAR.key,
                        name: "calendar",
                        nameLabel: "serviceauth.template.calendar.lbl"
                    },
                    DRIVE: {
                        key: "DR",
                        serviceKey: d.DRIVE.key,
                        name: "drive",
                        nameLabel: "common.service.drivefree"
                    },
                    CONTACT: {
                        key: "CO",
                        serviceKey: d.CONTACT.key,
                        name: "contact",
                        nameLabel: "common.service.contact"
                    },
                    TASK: {
                        key: "TA",
                        serviceKey: d.TASK.key,
                        name: "task",
                        nameLabel: "serviceauth.template.task.lbl"
                    },
                    FORM: {
                        key: "FO",
                        serviceKey: d.FORM.key,
                        name: "form",
                        nameLabel: "serviceauth.template.form.lbl"
                    },
                    APPROVAL: {
                        key: "AP",
                        serviceKey: p.APPROVAL.key,
                        name: "approval",
                        nameLabel: "serviceauth.template.approval.lbl"
                    },
                    MYWORK: {
                        key: "MY",
                        serviceKey: p.MYSPACE.key,
                        name: "mywork",
                        nameLabel: "serviceauth.template.myspace.lbl"
                    }
                },
                h = [b.HOME, b.MESSAGE, b.MAIL, b.CALENDAR, b.CONTACT, b.DRIVE, b.TASK, b.FORM, b.APPROVAL, b.MYWORK],
                y = [d.HOME, d.MESSAGE, d.MAIL, d.CALENDAR, d.CONTACT, d.DRIVE, d.TASK, d.FORM],
                E = {
                    CONTACT_WEB: "contact_web",
                    ONE_CONTACT: "one_contact",
                    HOME_WEB: "home_web",
                    ONE_HOME: "one_home",
                    MESSAGE_WEB: "message_web",
                    ONE_MESSAGE: "one_message",
                    ONE_PC: "one_pc",
                    MAIL_WEB: "mail_web",
                    ONE_MAIL: "one_mail",
                    CALENDAR_WEB: "calendar_web",
                    ONE_CALENDAR: "one_calendar",
                    TASK_WEB: "task_web",
                    ONE_TASK: "one_task",
                    FORM_WEB: "form_web",
                    ONE_FORM: "one_form",
                    DRIVE_WEB: "drive_web",
                    ONE_DRIVE: "one_drive",
                    DRIVE_CLIENT: "drive_client",
                    ONE_APP: "one_app",
                    HELP_WEB: "help_web",
                    ONE_NOTICE: "one_notice",
                    ADMIN_WEB: "admin_web",
                    CNOTE_MOBILE: "cnote_mobile",
                    CNOTE_WEB: "cnote_web",
                    ONE_AISTUDIO: "one_worksai",
                    AISTUDIO_WEB: "worksai_web",
                    APPROVAL_WEB: "approval_web",
                    APPROVAL_MOBILE: "approval_mobile",
                    RESERVATION_WEB: "reservation_web",
                    RESERVATION_MOBILE: "reservation_mobile",
                    MYWORK_WEB: "mywork_web",
                    MYWORK_MOBILE: "mywork_mobile",
                    SUPPORT_WEB: "support_web",
                    WHALE_PC: "whale_pc",
                    WHALE_MOBILE: "whale_mobile",
                    WHALE_OS: "whale_os",
                    WCLASS_WEB: "wclass_web",
                    WCLASS_MOBILE: "wclass_mobile",
                    TEAMBOARD_WEB: "teamboard_web",
                    CLASSROOM_WEB: "classroom_web"
                },
                g = {
                    GSUITE: {
                        VALUE: "gsuite",
                        NAME: "G-Suite"
                    },
                    OFFICE: {
                        VALUE: "office365",
                        NAME: "Office 365"
                    },
                    MANUAL: {
                        VALUE: "manual",
                        NAME: "수동 설정",
                        NAMELABEL: "serviceauth.3rdmailsetting.opn.other"
                    }
                },
                O = {
                    SSL: {
                        VALUE: "SSL",
                        NAME: "SSL"
                    },
                    TLS: {
                        VALUE: "TLS",
                        NAME: "TLS"
                    },
                    STARTTLS: {
                        VALUE: "STARTTLS",
                        NAME: "STARTTLS"
                    },
                    NONE: {
                        VALUE: "NONE",
                        NAME: r.a.createElement(c.a, null, (function(e) {
                            return e("mmbr.mmbrinfo.emptp.opn.none")
                        })),
                        NAMELABEL: "mmbr.mmbrinfo.emptp.opn.none"
                    }
                },
                _ = {
                    IMAP: {
                        key: o.a.USE_IMAP,
                        name: "IMAP/SMTP",
                        tooltipLabel: i.a.t("serviceauth.template.3rdmail.imap.tooltip")
                    },
                    POP: {
                        key: o.a.USE_POP3,
                        name: "POP/SMTP",
                        tooltipLabel: i.a.t("serviceauth.template.3rdmail.pop.tooltip")
                    },
                    AUTO_FORWARD: {
                        key: o.a.USE_AUTO_FORWARD_MAIL,
                        name: "자동 전달",
                        tooltipLabel: i.a.t("serviceauth.template.fwd.tooltip"),
                        nameLabel: "serviceauth.template.fwd.lbl"
                    },
                    EXTERNAL_FORWARD: {
                        key: o.a.USE_AUTO_FORWARD_MAIL,
                        name: "외부 전달",
                        nameLabel: "serviceauth.template.3rdfwd.lbl",
                        sub: !0
                    }
                },
                A = {
                    CAL_DEV: {
                        key: o.a.USE_CALDAV_SYNC,
                        name: "CalDAV",
                        tooltipLabel: i.a.t("serviceauth.template.caldav.tooltip", {
                            url: l.e ? "caldav.gov-naverworks.com" : l.g ? "caldav.calendar.navercorp.com" : "caldav.worksmobile.com"
                        })
                    }
                },
                N = {
                    key: o.a.USE_EXTERNAL_IMAP
                },
                S = [u.f.COR_STD, u.f.COR_STD_P, u.f.COR_T, u.f.WORKS_ADVANCED, u.f.WORKS_ADVANCED_TRIAL]
        },
        1927: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return o
            })), n.d(t, "f", (function() {
                return l
            })), n.d(t, "b", (function() {
                return p
            })), n.d(t, "e", (function() {
                return y
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "d", (function() {
                return O
            }));
            var a = n(10),
                r = n(7),
                i = n.n(r),
                c = n(1743);

            function o(e) {
                var t;
                if (["contact_web", "form_web", "task_web"].includes(e)) {
                    var n = a.a.t("serviceauth.template.opn.pcweb"),
                        r = a.a.t("serviceauth.template.opn.pcapp");
                    return "".concat(n, "/").concat(r)
                }
                if (["whale_pc"].includes(e)) return a.a.t("serviceauth.template.opn.pcweb");
                if (["one_notice", "one_pc"].includes(e)) return a.a.t("serviceauth.template.opn.pcapp");
                var i = function(e) {
                    return e.startsWith("one_") || e.endsWith("_mobile") ? "MOBILE_APP" : e.endsWith("_client") || e.endsWith("_pc") ? "PC_APP" : e.endsWith("_web") ? "PC_WEB" : e.endsWith("_os") ? "OS" : void 0
                }(e);
                return null !== (t = c.o[null != i ? i : ""]) && void 0 !== t ? t : ""
            }

            function l(e) {
                var t = ["one", "mobile", "web", "client", "pc", "os"];
                return i.a.sortBy(e, (function(e) {
                    return "one_pc" === e.serviceCode ? t.length + 1 : t.findIndex((function(t) {
                        return e.serviceCode.includes(t)
                    }))
                }))
            }
            var u = n(6);

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function d(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? m(Object(n), !0).forEach((function(t) {
                        f(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function f(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != s(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != s(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == s(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var p = function(e, t) {
                var n = t.hasMail,
                    r = t.hasDrive,
                    i = {
                        mail: a.a.t("serviceauth.mixed.mail.alert.chgtemplate"),
                        drive: a.a.t("serviceauth.mixed.drive.alert.chgtemplate"),
                        calendar: a.a.t("serviceauth.mixed.cal.alert.chgtemplate")
                    };
                return n || delete i.mail, r && u.c || delete i.drive, e.services.filter((function(e) {
                    return "N" === e.authYn
                })).filter((function(e) {
                    var t = e.service;
                    return !!i[t]
                })).map((function(e) {
                    return d(d({}, e), {}, {
                        description: i[e.service]
                    })
                }))
            };

            function v(e) {
                return function(e) {
                    if (Array.isArray(e)) return b(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var h = function(e, t) {
                    var n;
                    return null === (n = e.serviceAuthList.find((function(e) {
                        return e.serviceCode === t
                    }))) || void 0 === n ? void 0 : n.authYn
                },
                y = function(e, t) {
                    return [c.j.ONE_APP, c.j.ONE_PC].concat(v(u.c ? [c.j.DRIVE_CLIENT] : [])).some((function(n) {
                        return t ? "N" === h(e, n) && "Y" === h(t, n) : "N" === h(e, n)
                    }))
                },
                E = n(212);

            function g(e) {
                var t = Object(E.b)(e);
                return {
                    serviceCode: t,
                    label: c.p[t]
                }
            }

            function O(e, t) {
                return l(t.filter((function(t) {
                    return g(t.serviceCode).serviceCode === e
                })))
            }
        },
        2577: function(e, t, n) {
            "use strict";
            n.r(t);
            var a, r = n(0),
                i = n.n(r),
                c = n(139),
                o = n(46),
                l = n(141),
                u = n(1699),
                s = n(15),
                m = n(1693),
                d = n(1698),
                f = n(214),
                p = n(21),
                v = n.n(p),
                b = n(10),
                h = n(7),
                y = n.n(h),
                E = n(120),
                g = n(1694),
                O = n(1696),
                _ = n(44),
                A = n(6),
                N = n(4),
                S = n(216),
                w = n(1697),
                j = n(1700),
                C = n(1998),
                k = n(12),
                L = n.n(k),
                I = n(1741);
            ! function(e) {
                e.AUTHORITY = "AUTHORITY", e.USER_TYPE = "USER_TYPE", e.MEMBER = "MEMBER"
            }(a || (a = {}));
            var T = [{
                    label: b.a.t("serviceauth.template.tabtit"),
                    value: a.AUTHORITY
                }, {
                    label: b.a.t("serviceauth.emptp.tabtit"),
                    value: a.USER_TYPE
                }, {
                    label: b.a.t("serviceauth.mmbr.tabtit"),
                    value: a.MEMBER
                }],
                P = n(1708),
                M = {
                    service: {
                        type: P.d.INCLUDE_PAID,
                        products: [N.e.ROGER]
                    }
                },
                x = function() {
                    return Object(P.e)({
                        freePlanInfo: M
                    })
                },
                R = n(218),
                D = {
                    feature: {
                        invisibleProducts: [N.e.WHALESPACE, N.e.NOTE, N.e.NOTE_AI, N.e.AISTUDIO]
                    }
                },
                Y = function() {
                    return Object(R.c)({
                        visibleInfo: D
                    })
                },
                V = n(109),
                U = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, i) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                };

            function F(e) {
                var t = this,
                    n = e.currentName,
                    a = e.templateId,
                    r = e.templates,
                    i = e.onConfirm,
                    l = e.setForceUpdate,
                    u = Object(c.a)().t,
                    s = Object(V.b)(se),
                    m = function(e) {
                        var t = e.trim(),
                            n = !!r.find((function(e) {
                                return e.templateName === t
                            }));
                        if ("" === t) throw new Error(u("serviceauth.alert.inputname.desc"));
                        if (n) throw new Error(u("adminauth.addtemplate.erdupli"))
                    };
                return {
                    open: function() {
                        var e = void 0 === a;
                        null == l || l(), s.open({
                            isAdd: e,
                            currentName: n,
                            validateCallback: m,
                            onConfirm: function(n) {
                                return U(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var r, c, l, m, d;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (t.prev = 0, !e) {
                                                    t.next = 10;
                                                    break
                                                }
                                                return t.next = 4, o.h.createServiceAuthorityTemplate(n);
                                            case 4:
                                                l = t.sent, m = l.data, s.close(), i(m.templateId), t.next = 14;
                                                break;
                                            case 10:
                                                return t.next = 12, o.h.setServiceAuthorityTemplateName(n, a);
                                            case 12:
                                                s.close(), i();
                                            case 14:
                                                t.next = 21;
                                                break;
                                            case 16:
                                                if (t.prev = 16, t.t0 = t.catch(0), d = null !== (c = null === (r = t.t0.response) || void 0 === r ? void 0 : r.data) && void 0 !== c ? c : {}, "BAD_REQUEST" !== d.code) {
                                                    t.next = 21;
                                                    break
                                                }
                                                throw new Error(u("adminauth.addtemplate.ertxt.default"));
                                            case 21:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t, null, [
                                        [0, 16]
                                    ])
                                })))
                            },
                            onCancel: s.close
                        })
                    }
                }
            }
            var B = n(32),
                W = n(1743),
                H = {
                    CORE: [N.e.CORE, N.e.WORKS],
                    HOME: [N.e.CORE, N.e.APPROVAL, N.e.WORKS],
                    MAIL: [N.f.COR_STD, N.f.COR_STD_P, N.f.COR_T, N.f.WORKS_ADVANCED, N.f.WORKS_ADVANCED_TRIAL],
                    DRIVE: [N.f.COR_STD, N.f.COR_STD_P, N.f.COR_T, N.f.WORKS_ADVANCED, N.f.WORKS_ADVANCED_TRIAL, N.e.DRIVE],
                    DOWNLOAD_DRIVE: [N.e.CORE, N.e.DRIVE, N.e.WORKS]
                },
                K = function() {
                    var e = Object(s.e)().data,
                        t = e.gsaasProducts,
                        n = e.optionProducts,
                        a = e.product,
                        r = e.services,
                        i = function(e) {
                            return function(i) {
                                if (A.e) switch (i) {
                                    case W.l.CALENDAR:
                                    case W.l.FORM:
                                    case W.l.HOME:
                                    case W.l.MESSAGE:
                                    case W.l.TASK:
                                        return !0;
                                    case W.l.CONTACT:
                                        return "download" === e || !a.isLite;
                                    case W.l.MAIL:
                                        return a.isBasic;
                                    case W.l.DRIVE:
                                    default:
                                        return !1
                                }
                                if (Object.values(W.l).includes(i)) switch (i) {
                                    case W.l.CONTACT:
                                    case W.l.HOME:
                                        return t.has(H.HOME);
                                    case W.l.DRIVE:
                                        return t.has("download" === e ? H.DOWNLOAD_DRIVE : H.DRIVE) || n.has(B.a.DRIVE);
                                    case W.l.MAIL:
                                        return t.has(H.MAIL);
                                    default:
                                        return t.has(H.CORE)
                                }
                                if (Object.values(W.m).includes(i)) switch (i) {
                                    case W.m.RESERVE:
                                        return n.some((function(e) {
                                            return "RSV" === e.optionProductId
                                        }));
                                    default:
                                        return t.hasSupport
                                }
                                return Object.values(W.n).includes(i) ? t.hasWhalespace : Object.values(W.i).includes(i) ? r.has(i.name) : void 0
                            }
                        },
                        c = A.e ? W.l : Object.assign(Object.assign(Object.assign(Object.assign({}, W.l), W.m), W.n), W.i);
                    return {
                        visibleServiceList: Object.values(c).filter(i()),
                        visibleDownloadServiceList: Object.values(Object.assign(Object.assign({}, W.l), W.m)).filter(i("download"))
                    }
                };

            function G(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return $(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var q = Object(r.createContext)({}),
                X = function() {
                    return Object(r.useContext)(q)
                },
                z = function(e) {
                    var t = e.children,
                        n = G(Object(r.useState)({
                            hasUserType: !1,
                            currentTab: a.AUTHORITY,
                            currentTemplateId: "0",
                            isChangeAuthorityPageOpened: !1,
                            isEditing: !1,
                            isTemplateListOpened: !1,
                            isDataChanged: !1
                        }), 2),
                        c = n[0],
                        o = n[1];
                    return i.a.createElement(q.Provider, {
                        value: Object.assign(Object.assign({}, c), {
                            updatePageState: function(e) {
                                o((function(t) {
                                    return Object.assign(Object.assign({}, t), e)
                                }))
                            }
                        })
                    }, t)
                };

            function J(e, t, n, a, r, i, c) {
                try {
                    var o = e[i](c),
                        l = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(l) : Promise.resolve(l).then(a, r)
            }

            function Q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Z(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Z(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var ee = "combo",
                te = "context";

            function ne(e) {
                var t = e.templates,
                    n = e.reloadTemplates,
                    o = e.templateId,
                    l = e.templateName,
                    u = e.buttonType,
                    s = e.listRef,
                    m = e.setForceUpdate,
                    d = Object(c.a)().t,
                    f = Object(O.c)(),
                    p = X().updatePageState,
                    v = Q(Object(r.useState)(!1), 2),
                    b = v[0],
                    h = v[1],
                    y = Object(r.useRef)();
                Object(r.useLayoutEffect)((function() {
                    b && y.current.getBoundingClientRect().top + s.current.getBoundingClientRect().top + y.current.clientHeight > s.current.getBoundingClientRect().top + s.current.clientHeight && (s.current.scrollTop = s.current.scrollTop + 150)
                }), [b]);
                var E = 0 == o,
                    g = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t, a) {
                            var r, i, c, o, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return m && m(), r = "", e.next = 4, f.get("/admin/authority/templates/".concat(t, "/members"));
                                    case 4:
                                        return i = e.sent, c = i.data, e.next = 8, f.get("/admin/authority/templates/".concat(t, "/employments"));
                                    case 8:
                                        o = e.sent, l = o.data, c.length > 0 && (r = d("serviceauth.ertxt.deletetemplate")), l.length > 0 && (r = d("serviceauth.ertxt.cannotdelete.alreadyauth.tit")), r ? Object(_.c)({
                                            title: r,
                                            description: d("serviceauth.ertxt.deletetemplate2"),
                                            onConfirm: _.c.close
                                        }) : f.delete("/admin/authority/templates/".concat(t), {
                                            data: {
                                                templateName: a
                                            }
                                        }).then((function() {
                                            Object(w.a)(d("serviceauth.alert.deletetemplate", {
                                                N: a
                                            })), _.c.close(), p({
                                                currentTemplateId: "0"
                                            }), n()
                                        }));
                                    case 13:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(a, r) {
                                var i = e.apply(t, n);

                                function c(e) {
                                    J(i, a, r, c, o, "next", e)
                                }

                                function o(e) {
                                    J(i, a, r, c, o, "throw", e)
                                }
                                c(void 0)
                            }))
                        });
                        return function(e, n) {
                            return t.apply(this, arguments)
                        }
                    }(),
                    A = F({
                        currentName: l,
                        templateId: o,
                        templates: t,
                        onConfirm: n,
                        setForceUpdate: m
                    });
                return i.a.createElement(ae, {
                    buttonType: u,
                    buttonRef: y,
                    setIsVisible: h
                }, !E && i.a.createElement(re, null, i.a.createElement("a", {
                    href: "#",
                    onClick: function(e) {
                        e.preventDefault(), A.open()
                    }
                }, d("serviceauth.more.modifyname"))), i.a.createElement(re, null, i.a.createElement("a", {
                    href: "#",
                    onClick: function(e) {
                        e.preventDefault(),
                            function(e) {
                                p({
                                    currentTab: a.AUTHORITY,
                                    currentTemplateId: e,
                                    isEditing: !0
                                }), null == m || m()
                            }(o)
                    }
                }, d("serviceauth.more.modifytemplate"))), !E && i.a.createElement(re, null, i.a.createElement("a", {
                    href: "#",
                    onClick: function(e) {
                        e.preventDefault(), g(o, l)
                    }
                }, d("serviceauth.more.deletetemplate"))))
            }

            function ae(e) {
                var t = e.children,
                    n = e.buttonType,
                    a = e.buttonRef,
                    r = e.setIsVisible;
                switch (n) {
                    case ee:
                        return i.a.createElement(I.a, {
                            className: "lw_btn_drop btn_more"
                        }, t);
                    case te:
                    default:
                        return i.a.createElement(I.c, {
                            isBubbleDisabled: !0,
                            buttonRef: a,
                            setIsVisible: r
                        }, t)
                }
            }

            function re(e) {
                var t = e.children,
                    n = Object(s.e)().ui.view;
                return i.a.createElement("li", {
                    onClick: function(e) {
                        s.d.SMALL !== n && e.stopPropagation(), e.preventDefault()
                    }
                }, t, " ")
            }

            function ie(e) {
                var t = e.children,
                    n = e.navigationItems,
                    a = Object(c.a)().t,
                    r = Object(s.e)().ui.view,
                    o = X(),
                    l = o.isTemplateListOpened,
                    u = o.updatePageState;
                return i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: v()("security_view", {
                        tree_hide: r === s.d.SMALL ? !l : l,
                        tree_view: r === s.d.SMALL && l
                    })
                }, i.a.createElement("button", {
                    type: "button",
                    className: v()("btn_fold_side", {
                        open: l
                    }),
                    onClick: function() {
                        u({
                            isTemplateListOpened: !l
                        })
                    }
                }, i.a.createElement("i", {
                    className: "tooltip"
                }, a(l ? "serviceauth.blind.openauth.btn" : "serviceauth.blind.hideauth.btn"))), n, i.a.createElement("div", {
                    className: "settings_cover"
                }, t)), i.a.createElement("div", {
                    className: "note_cover"
                }, i.a.createElement("p", {
                    className: "lw_note"
                }, a("serviceauth.bottomtxt"))))
            }
            ne.propTypes = {
                templates: L.a.array,
                reloadTemplates: L.a.func,
                templateId: L.a.string,
                templateName: L.a.string,
                buttonType: L.a.string,
                listRef: L.a.object,
                setForceUpdate: L.a.func
            }, ae.propTypes = {
                children: L.a.node,
                buttonType: L.a.string,
                buttonRef: L.a.object,
                setIsVisible: L.a.func
            }, re.propTypes = {
                children: L.a.node
            }, ie.propTypes = {
                title: L.a.string,
                navigationItems: L.a.node,
                children: L.a.node
            };
            var ce = n(37);

            function oe(e) {
                var t = e.title,
                    n = e.task,
                    r = e.mobileTask,
                    c = e.handleOnleave,
                    o = X(),
                    l = o.hasUserType,
                    u = o.currentTab,
                    s = o.updatePageState;
                return i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "settings_header"
                }, i.a.createElement("em", {
                    className: "title"
                }, t), i.a.createElement("div", {
                    className: "task_area"
                }, r)), i.a.createElement("div", {
                    className: "tab_cover"
                }, i.a.createElement("ul", {
                    className: "tab_list",
                    role: "tablist"
                }, T.map((function(e) {
                    var t = e.label,
                        n = e.value,
                        r = n === a.USER_TYPE,
                        o = n === u;
                    return !r || l ? i.a.createElement("li", {
                        key: n,
                        className: v()({
                            selected: o
                        })
                    }, i.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        onClick: Object(ce.a)(o ? y.a.noop : function() {
                            c((function() {
                                s({
                                    currentTab: n
                                })
                            }))
                        })
                    }, t)) : null
                }))), i.a.createElement("div", {
                    className: "task_area"
                }, n)))
            }
            oe.propTypes = {
                title: L.a.string,
                task: L.a.node,
                mobileTask: L.a.node,
                handleOnleave: L.a.func
            };
            var le, ue = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, i) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                se = function(e) {
                    var t = e.currentName,
                        n = e.isAdd,
                        a = e.validateCallback,
                        o = e.onConfirm,
                        l = e.onCancel,
                        u = Object(c.a)().t,
                        s = Object(r.useRef)(null),
                        m = Object(r.useRef)(null),
                        f = function() {
                            return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (m.current) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            if (m.current.value === (null != t ? t : "")) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 6, Object(d.a)();
                                        case 6:
                                            l();
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return i.a.createElement(V.a, null, i.a.createElement("div", {
                        className: "ly_wrap dimmed"
                    }, i.a.createElement("div", {
                        className: "ly_common ly_security_authorization "
                    }, i.a.createElement("h3", {
                        className: "tit"
                    }, u(n ? "adminauth.btn.addtemplate" : "adminauth.more.modifyname")), i.a.createElement("div", {
                        className: "input_wrap"
                    }, i.a.createElement("input", {
                        ref: m,
                        type: "text",
                        className: "lw_input",
                        placeholder: u("serviceauth.addtemplate.plhd"),
                        defaultValue: t,
                        maxLength: 50,
                        onBlur: function() {
                            s.current && (s.current.innerText = "")
                        }
                    }), i.a.createElement("label", {
                        className: "blind"
                    }, u("serviceauth.input.authname.lbl"))), i.a.createElement("p", {
                        ref: s,
                        className: "alert"
                    }), i.a.createElement("div", {
                        className: "btn_box"
                    }, i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: f
                    }, u("common.cancel")), i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return ue(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (m.current) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            if ("" === (n = m.current.value) || n !== t) {
                                                e.next = 6;
                                                break
                                            }
                                            return l(), e.abrupt("return");
                                        case 6:
                                            return e.prev = 6, a(n), e.next = 10, o(n);
                                        case 10:
                                            e.next = 16;
                                            break;
                                        case 12:
                                            e.prev = 12, e.t0 = e.catch(6), (r = s.current) && (r.innerText = e.t0.message);
                                        case 16:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [6, 12]
                                ])
                            })))
                        }
                    }, u("common.confirm"))), i.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: f
                    }, u("common.close")))))
                },
                me = n(1927);

            function de(e) {
                return (de = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function fe(e) {
                return function(e) {
                    if (Array.isArray(e)) return be(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ve(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || ve(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ve(e, t) {
                if (e) {
                    if ("string" == typeof e) return be(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? be(e, t) : void 0
                }
            }

            function be(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function he(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != de(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != de(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == de(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ye = (he(le = {}, W.j.ONE_APP, [N.e.CORE, N.e.WORKS, N.e.APPROVAL, N.e.WHALESPACE]), he(le, W.j.ONE_DRIVE, [N.e.DRIVE]), he(le, W.j.CNOTE_MOBILE, [N.e.NOTE, N.e.NOTE_AI]), he(le, W.j.ONE_AISTUDIO, [N.e.AISTUDIO]), le),
                Ee = function(e) {
                    return A.e ? [W.j.ONE_APP] : Object.entries(ye).reduce((function(t, n) {
                        var a = pe(n, 2),
                            r = a[0],
                            i = a[1];
                        return e.has(i) ? [].concat(fe(t), [r]) : t
                    }), [])
                },
                ge = function(e, t) {
                    return e.serviceCode.indexOf(t) >= 0 || W.l.MESSAGE.key === t && W.j.ONE_PC === e.serviceCode
                },
                Oe = function(e) {
                    var t = W.d.map((function(e) {
                        return e.serviceKey
                    }));
                    return e.map((function(e) {
                        var n, a = null !== (n = t.find((function(t) {
                                return e.serviceKey === t
                            }))) && void 0 !== n ? n : "",
                            r = t.indexOf(a);
                        return Object.assign(Object.assign({}, e), {
                            index: r
                        })
                    })).sort((function(e, t) {
                        return e.index - t.index
                    }))
                },
                _e = function(e, t, n) {
                    y.a.each(t, (function(t) {
                        var a = y.a.find(e, (function(e) {
                            return e[n] === t[n]
                        }));
                        a ? y.a.extend(a, t) : e.push(t)
                    }))
                },
                Ae = function(e, t) {
                    var n, a;
                    return "N" === (null === (a = null === (n = null == e ? void 0 : e.services) || void 0 === n ? void 0 : n.find((function(e) {
                        return e.service === t
                    }))) || void 0 === a ? void 0 : a.authYn)
                },
                Ne = function(e) {
                    return e ? "N" : "Y"
                },
                Se = function(e) {
                    return e ? b.a.t("common.use") : b.a.t("common.notuse")
                },
                we = function(e) {
                    return (e.endsWith("mobile") || e.indexOf("one") > -1) && e !== W.j.ONE_APP && e !== W.j.ONE_PC
                },
                je = function(e, t) {
                    var n, a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "N",
                        r = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                        i = "N" === (null === (n = t.find((function(e) {
                            return e.serviceCode === W.j.ONE_APP
                        }))) || void 0 === n ? void 0 : n.authYn);
                    return t.filter((function(t) {
                        return ge(t, e)
                    })).map((function(e) {
                        var t = e.serviceCode;
                        return Object.assign(Object.assign({}, e), {
                            authYn: !r && we(t) ? Ne(i) : a
                        })
                    }))
                },
                Ce = function(e, t) {
                    var n, a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "N";
                    switch (e) {
                        case W.l.MAIL.key:
                            n = Object.values(W.h);
                            break;
                        case W.l.CALENDAR.key:
                            n = Object.values(W.b);
                            break;
                        default:
                            n = []
                    }
                    return Object.entries(n.reduce((function(e, t) {
                        var n;
                        return e[t.key] = Object.assign(null !== (n = e[t.key]) && void 0 !== n ? n : {}, t.sub ? {
                            authValue: a
                        } : {
                            authYn: a
                        }), e
                    }), {})).map((function(e) {
                        var t = pe(e, 2),
                            n = t[0],
                            a = t[1];
                        return Object.assign(a, {
                            functionCode: n
                        })
                    }))
                };

            function ke(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function Ie(e) {
                var t, n = e.data,
                    a = e.serviceList,
                    r = e.isViewMode,
                    o = e.updateListData,
                    l = Object(c.a)().t,
                    u = function(e) {
                        var t = e.serviceKey;
                        return Object.values(a).map((function(e) {
                            return e.key
                        })).includes(t)
                    },
                    s = null == n || null === (t = n.functionAuthList) || void 0 === t ? void 0 : t.find((function(e) {
                        return e.functionCode === E.a.DISABLE_MOBILE_APP_FILE_DOWNLOAD
                    })),
                    m = "Y" === (null == s ? void 0 : s.authYn),
                    d = function(e) {
                        var t, n;
                        if (y.a.isEmpty(e)) return [];
                        var a = e.functionAuthList.find((function(e) {
                                return e.functionCode === E.a.DISABLE_MOBILE_APP_FILE_DOWNLOAD
                            })),
                            r = null !== (t = null == a || null === (n = a.authValue) || void 0 === n ? void 0 : n.split("|")) && void 0 !== t ? t : [];
                        return r.find((function(e) {
                            return e.startsWith("TA")
                        })) || r.push("TA=N"), r.filter((function(e) {
                            return "SA" !== e.serviceId
                        })).map((function(e) {
                            var t, n, a, r = ke(e.split("="), 2),
                                i = r[0],
                                c = r[1],
                                o = Object.values(W.c).find((function(e) {
                                    return e.key === i
                                }));
                            return {
                                serviceId: i,
                                name: null !== (t = null == o ? void 0 : o.name) && void 0 !== t ? t : "",
                                nameLabel: null !== (n = null == o ? void 0 : o.nameLabel) && void 0 !== n ? n : "",
                                authYn: c,
                                serviceKey: null !== (a = null == o ? void 0 : o.serviceKey) && void 0 !== a ? a : ""
                            }
                        }))
                    }(n) || [],
                    f = d.filter(u).filter((function(e) {
                        return "Y" === e.authYn
                    })),
                    p = Object.values(W.c).filter(u);
                return i.a.createElement(i.a.Fragment, null, i.a.createElement("h4", {
                    className: "sub_title"
                }, l("serviceauth.feature.header")), i.a.createElement("div", {
                    className: "lw_table tb_security"
                }, i.a.createElement("div", {
                    className: "lw_tr"
                }, i.a.createElement("div", {
                    className: "lw_th"
                }, l("serviceauth.feature.mobilefiledownload.lbl")), i.a.createElement("div", {
                    className: "lw_td"
                }, r && !!f.length && i.a.createElement("span", {
                    className: "status",
                    dangerouslySetInnerHTML: {
                        __html: l("serviceauth.feature.mobilefiledownload.opn", {
                            ServiceName: '<em class="selected_option">\n                      '.concat(Oe(f).map((function(e) {
                                var t = e.name,
                                    n = e.nameLabel;
                                return n ? l(n) : t
                            })).join(", "), "\n                    </em>"),
                            interpolation: {
                                escapeValue: !1
                            }
                        })
                    }
                }), r && !f.length && i.a.createElement(i.a.Fragment, null, l("filesecurity.mobileapp.restrictdownload.status.off")), !r && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "staus_toggle"
                }, i.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "mobileAppUse",
                    checked: m,
                    onChange: function() {
                        var e = m ? "N" : "Y";
                        o("functionAuthList", {
                            functionCode: E.a.DISABLE_MOBILE_APP_FILE_DOWNLOAD,
                            authYn: e,
                            authValue: p.map((function(t) {
                                var n = t.key;
                                return "".concat(n, "=").concat(e)
                            })).join("|")
                        }, "functionCode")
                    }
                }), i.a.createElement("label", {
                    htmlFor: "mobileAppUse"
                }, l("acessauthority.detail.chip.mobile"))), i.a.createElement("ul", {
                    className: "checkbox_list"
                }, Oe(p).map((function(e) {
                    var t = e.key,
                        n = e.name,
                        a = e.nameLabel,
                        r = d.find((function(e) {
                            return e.serviceId === t
                        }));
                    return i.a.createElement("li", {
                        key: t,
                        className: "checkbox"
                    }, i.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "download_".concat(t),
                        disabled: !m,
                        checked: "Y" === (null == r ? void 0 : r.authYn),
                        onChange: function() {
                            ! function(e) {
                                _e(d, [{
                                    serviceId: e,
                                    authYn: "Y" === (null == r ? void 0 : r.authYn) ? "N" : "Y"
                                }], "serviceId");
                                var t = d.every((function(e) {
                                    return "N" === e.authYn
                                })) ? "N" : "Y";
                                o("functionAuthList", {
                                    functionCode: E.a.DISABLE_MOBILE_APP_FILE_DOWNLOAD,
                                    authValue: d.map((function(e) {
                                        var t = e.serviceId,
                                            n = e.authYn;
                                        return "".concat(t, "=").concat(n)
                                    })).join("|"),
                                    authYn: t
                                }, "functionCode")
                            }(t)
                        }
                    }), i.a.createElement("label", {
                        htmlFor: "download_".concat(t)
                    }, a ? l(a) : n))
                }))))))))
            }

            function Te(e) {
                return (Te = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Pe(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function Me(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Pe(Object(n), !0).forEach((function(t) {
                        xe(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Pe(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function xe(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Te(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != Te(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Te(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Re(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return De(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? De(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function De(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            Ie.propTypes = {
                data: L.a.object,
                serviceList: L.a.array,
                isViewMode: L.a.bool,
                updateListData: L.a.func
            };
            var Ye = {
                imapPort: null,
                imapSecureProtocol: null,
                imapServer: null,
                smtpPort: null,
                smtpSecureProtocol: null,
                smtpServer: null
            };

            function Ve(e) {
                var t, n, a, o, l = e.data,
                    u = e.domain,
                    s = e.closeHandler,
                    m = e.saveHandler,
                    d = e.confirmHandler,
                    f = Object(c.a)().t,
                    p = Re(Object(r.useState)({
                        type: W.f.GSUITE.VALUE,
                        imapSecureProtocol: W.g.SSL.VALUE,
                        smtpSecureProtocol: W.g.SSL.VALUE
                    }), 2),
                    v = p[0],
                    h = p[1],
                    E = Re(Object(r.useState)(""), 2),
                    g = E[0],
                    O = E[1];
                Object(r.useEffect)((function() {
                    O(""), !y.a.isEmpty(l) && h(Object.assign(Me({}, v), l.externalImapInfo))
                }), []), Object(r.useEffect)((function() {
                    m(v)
                }), [v]);
                return i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "ly_common ly_fadein ly_page ly_security_external_mail"
                }, i.a.createElement("h3", {
                    className: "tit"
                }, f("serviceauth.3rdmailsetting.lyrtit")), i.a.createElement("div", {
                    className: "btn_box"
                }, i.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: s
                }, f("common.cancel")), i.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        try {
                            ! function() {
                                if (v.type === W.f.MANUAL.VALUE) {
                                    if (!v.imapServer) throw new Error(f("serviceauth.3rdmailsetting.alert.recv.tit"));
                                    if (!v.imapPort) throw new Error(f("serviceauth.3rdmailsetting.alert.recvport.tit"));
                                    if (!v.smtpPort) throw new Error(f("serviceauth.3rdmailsetting.alert.send.tit"))
                                }
                            }(), d()
                        } catch (t) {
                            var e = t.message;
                            O(e)
                        }
                    }
                }, f("common.save"))), i.a.createElement("div", {
                    className: "scroller",
                    style: {
                        marginBottom: "50px"
                    }
                }, i.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: f("serviceauth.3rdmailsetting.desc")
                    }
                }), i.a.createElement("div", {
                    className: "cont warning"
                }, i.a.createElement("div", {
                    className: "example_box"
                }, i.a.createElement("span", {
                    className: "email"
                }, f("common.servicename"), " ID @ ", i.a.createElement("em", null, u)), i.a.createElement("span", {
                    className: "rule"
                }, f("serviceauth.3rdmailsetting.accountinfo"))), i.a.createElement("div", {
                    className: "option_box"
                }, Object.values(W.f).map((function(e) {
                    var t = e.VALUE,
                        n = e.NAME,
                        a = e.NAMELABEL;
                    return i.a.createElement("div", {
                        key: t,
                        className: "option",
                        onClick: function() {
                            var e = {
                                type: t
                            };
                            t !== W.f.MANUAL.VALUE && (e = Me(Me({}, e), Ye)), h(Object.assign(Me({}, v), e))
                        }
                    }, i.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_radio",
                        name: "server_type",
                        id: t,
                        checked: (null == v ? void 0 : v.type) === t,
                        readOnly: !0
                    }), i.a.createElement("label", {
                        htmlFor: "{value}"
                    }, a ? b.a.t(a) : n))
                }))), (null == v ? void 0 : v.type) === W.f.MANUAL.VALUE && i.a.createElement(i.a.Fragment, null, i.a.createElement("table", {
                    className: "tb_manual_settings"
                }, i.a.createElement("caption", null, i.a.createElement("span", {
                    className: "blind"
                }, f("serviceauth.3rdmailsetting.manual.caption"))), i.a.createElement("tbody", null, i.a.createElement("tr", null, i.a.createElement("th", {
                    scope: "row"
                }, f("serviceauth.3rdmailsetting.imap.lbl")), i.a.createElement("td", null, i.a.createElement("div", {
                    className: "box"
                }, i.a.createElement("label", {
                    className: "title",
                    id: "server_address"
                }, f("serviceauth.3rdmailsetting.address.lbl")), i.a.createElement("span", {
                    className: "input_wrap"
                }, i.a.createElement("input", {
                    type: "text",
                    id: "server_address",
                    className: "lw_input",
                    placeholder: "imap.company.com",
                    disabled: "",
                    value: v.imapServer,
                    onChange: function(e) {
                        h(Object.assign(Me({}, v), {
                            imapServer: e.target.value
                        }))
                    }
                }))), i.a.createElement("div", {
                    className: "box"
                }, i.a.createElement("span", {
                    className: "title"
                }, f("serviceauth.3rdmailsetting.security.lbl")), i.a.createElement("span", {
                    className: "input_wrap"
                }, i.a.createElement("div", {
                    className: "lw_selectbox authority_selectbox"
                }, i.a.createElement("label", {
                    htmlFor: "imap_security_type",
                    className: "lw_selectbox_label"
                }, null !== (t = null === (n = Object.values(W.g).find((function(e) {
                    var t = e.VALUE;
                    return v.imapSecureProtocol === t
                }))) || void 0 === n ? void 0 : n.NAME) && void 0 !== t ? t : W.g.SSL.NAME), i.a.createElement("select", {
                    id: "imap_security_type",
                    className: "lw_selectbox_source",
                    onChange: function(e) {
                        h(Object.assign(Me({}, v), {
                            imapSecureProtocol: e.target.value
                        }))
                    }
                }, Object.values(W.g).map((function(e) {
                    var t = e.VALUE,
                        n = e.NAME,
                        a = e.NAMELABEL;
                    return i.a.createElement("option", {
                        key: t,
                        value: t
                    }, a ? f(a) : n)
                })))))), i.a.createElement("div", {
                    className: "box"
                }, i.a.createElement("label", {
                    className: "title",
                    id: "imap_port"
                }, f("serviceauth.3rdmailsetting.port.lbl")), i.a.createElement("span", {
                    className: "input_wrap"
                }, i.a.createElement("input", {
                    type: "text",
                    id: "imap_port",
                    className: "lw_input",
                    placeholder: "465",
                    value: v.imapPort,
                    onChange: function(e) {
                        h(Object.assign(Me({}, v), {
                            imapPort: e.target.value
                        }))
                    }
                }))))), i.a.createElement("tr", null, i.a.createElement("th", {
                    scope: "row"
                }, f("serviceauth.3rdmailsetting.smtp.lbl")), i.a.createElement("td", null, i.a.createElement("div", {
                    className: "box"
                }, i.a.createElement("label", {
                    className: "title",
                    id: "sendAdress"
                }, f("serviceauth.3rdmailsetting.address.lbl")), i.a.createElement("span", {
                    className: "input_wrap"
                }, i.a.createElement("input", {
                    type: "text",
                    id: "sendAdress",
                    className: "lw_input",
                    placeholder: "smtp.company.com",
                    value: v.smtpServer,
                    onChange: function(e) {
                        h(Object.assign(Me({}, v), {
                            smtpServer: e.target.value
                        }))
                    }
                }))), i.a.createElement("div", {
                    className: "box"
                }, i.a.createElement("span", {
                    className: "title"
                }, f("serviceauth.3rdmailsetting.security.lbl")), i.a.createElement("span", {
                    className: "input_wrap"
                }, i.a.createElement("div", {
                    className: "lw_selectbox authority_selectbox"
                }, i.a.createElement("label", {
                    htmlFor: "smtp_secure_type",
                    className: "lw_selectbox_label"
                }, null !== (a = null === (o = Object.values(W.g).find((function(e) {
                    var t = e.VALUE;
                    return v.smtpSecureProtocol === t
                }))) || void 0 === o ? void 0 : o.NAME) && void 0 !== a ? a : W.g.SSL.NAME), i.a.createElement("select", {
                    id: "smtp_secure_type",
                    className: "lw_selectbox_source",
                    onChange: function(e) {
                        h(Object.assign(Me({}, v), {
                            smtpSecureProtocol: e.target.value
                        }))
                    }
                }, Object.values(W.g).map((function(e) {
                    var t = e.VALUE,
                        n = e.NAME,
                        a = e.NAMELABEL;
                    return i.a.createElement("option", {
                        key: t,
                        value: t
                    }, a ? f(a) : n)
                })))))), i.a.createElement("div", {
                    className: "box"
                }, i.a.createElement("label", {
                    className: "title",
                    id: "smtp_port"
                }, f("serviceauth.3rdmailsetting.port.lbl")), i.a.createElement("span", {
                    className: "input_wrap"
                }, i.a.createElement("input", {
                    type: "text",
                    id: "smtp_port",
                    className: "lw_input",
                    placeholder: "465",
                    value: v.smtpPort,
                    onChange: function(e) {
                        h(Object.assign(Me({}, v), {
                            smtpPort: e.target.value
                        }))
                    }
                }))))))), g && i.a.createElement("p", {
                    className: "alert"
                }, g)))), i.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        s()
                    }
                }, f("common.close"))))
            }
            Ve.propTypes = {
                data: L.a.object,
                domain: L.a.string,
                closeHandler: L.a.func,
                confirmHandler: L.a.func,
                saveHandler: L.a.func
            };
            var Ue = n(1692),
                Fe = function(e, t) {
                    var n, a, r;
                    return "N" === (null === (n = e.services.find((function(e) {
                        return e.service === t
                    }))) || void 0 === n ? void 0 : n.authYn) || t === W.l.MAIL.key && "Y" === (null === (r = null === (a = null == e ? void 0 : e.functionAuthList) || void 0 === a ? void 0 : a.find((function(e) {
                        return e.functionCode === W.e.key
                    }))) || void 0 === r ? void 0 : r.authYn)
                },
                Be = function(e, t) {
                    return e === W.j.ONE_MESSAGE || !(!e.startsWith("one") && !e.endsWith("mobile") || e === W.j.ONE_PC) && t
                },
                We = function(e, t, n) {
                    var a;
                    if (t === W.h.EXTERNAL_FORWARD.key && n) return "N" === (null === (a = e.functionAuthList.find((function(e) {
                        return e.functionCode === W.h.AUTO_FORWARD.key
                    }))) || void 0 === a ? void 0 : a.authYn)
                },
                He = function(e) {
                    var t = e.data,
                        n = e.serviceTypeKey,
                        a = e.isViewMode,
                        r = e.updateListData,
                        c = e.canChange,
                        o = void 0 === c || c,
                        l = e.isMobileAppDisabled,
                        u = Object(me.f)(t.serviceAuthList.filter((function(e) {
                            return ge(e, n)
                        })));
                    return i.a.createElement(i.a.Fragment, null, u.map((function(e) {
                        var c = e.serviceCode,
                            u = e.authYn;
                        return "Y" !== u && a ? null : i.a.createElement("li", {
                            key: c
                        }, i.a.createElement("button", {
                            type: "button",
                            className: v()({
                                app: a,
                                toggle_app: !a,
                                selected: "Y" === u
                            }),
                            disabled: !a && (Be(c, l) || Fe(t, n) || !o),
                            onClick: c === W.j.ONE_MESSAGE ? void 0 : function() {
                                a || r("serviceAuthList", {
                                    serviceCode: c,
                                    authYn: "Y" === u ? "N" : "Y"
                                }, "serviceCode")
                            }
                        }, Object(me.a)(c)))
                    })))
                },
                Ke = function(e) {
                    var t = e.data,
                        n = e.optionList,
                        a = e.isViewMode,
                        r = e.updateListData,
                        c = e.canChange;
                    return y.a.isEmpty(t) ? null : i.a.createElement(i.a.Fragment, null, n.map((function(e, n) {
                        var o = e.key,
                            l = e.sub,
                            u = e.name,
                            s = e.nameLabel,
                            m = e.tooltipLabel,
                            d = t.functionAuthList.find((function(e) {
                                return e.functionCode === o
                            }));
                        return i.a.createElement("li", {
                            key: "".concat(o, "_").concat(n)
                        }, i.a.createElement("span", {
                            className: v()({
                                option: !0,
                                sub_item: !a && l
                            })
                        }, !a && i.a.createElement(i.a.Fragment, null, i.a.createElement("input", {
                            type: "checkbox",
                            className: "lw_checkbox",
                            id: "checkbox_".concat(null == d ? void 0 : d.functionCode).concat(l ? "sub" : ""),
                            checked: l ? "Y" === (null == d ? void 0 : d.authYn) && (null == d ? void 0 : d.authValue) === String("Y") : "Y" === (null == d ? void 0 : d.authYn),
                            onChange: function() {
                                d && r("functionAuthList", l ? {
                                    functionCode: d.functionCode,
                                    authValue: d.authValue === String("Y") ? "N" : "Y"
                                } : {
                                    functionCode: d.functionCode,
                                    authYn: "Y" === d.authYn ? "N" : "Y",
                                    authValue: o === W.h.AUTO_FORWARD ? "Y" === d.authYn ? "Y" : "N" : d.authValue
                                }, "functionCode")
                            },
                            disabled: We(t, o, l) || !c
                        }), i.a.createElement("label", {
                            htmlFor: "checkbox_".concat(null == d ? void 0 : d.functionCode).concat(l ? "sub" : "")
                        }, s ? b.a.t(s) : u)), a && i.a.createElement(i.a.Fragment, null, "".concat(s ? b.a.t(s) : u, " "), i.a.createElement("em", {
                            className: "selected_option"
                        }, Se(l ? (null == d ? void 0 : d.authValue) === String("Y") : "Y" === (null == d ? void 0 : d.authYn))))), null != m && i.a.createElement(j.d, {
                            useCloseButton: !0
                        }, i.a.createElement("div", {
                            className: "msg"
                        }, i.a.createElement("span", null, i.a.createElement(Ue.a, null, m)))))
                    })))
                },
                Ge = function(e) {
                    var t, n, a = e.data,
                        r = e.serviceType,
                        o = e.isViewMode,
                        l = e.optionList,
                        u = e.updateListData,
                        s = e.availableServiceTypeList,
                        m = e.toggleDisabled,
                        d = e.isUseExternalMail,
                        f = e.canChange,
                        p = void 0 === f || f,
                        h = e.isMobileAppDisabled,
                        E = Object(c.a)().t;
                    if (!a) return null;
                    var g = null === (n = null === (t = a.services) || void 0 === t ? void 0 : t.find((function(e) {
                            return e.service === r.key
                        }))) || void 0 === n ? void 0 : n.authYn,
                        O = a.mixed;
                    return s.includes(r) ? i.a.createElement("div", {
                        className: "lw_tr"
                    }, i.a.createElement("div", {
                        className: "lw_th"
                    }, r.nameLabel ? b.a.t(r.nameLabel) : r.name, r.key === W.l.MAIL.key && !o && d && i.a.createElement(j.d, {
                        className: "ico_warning",
                        useCloseButton: !0
                    }, i.a.createElement("div", {
                        className: "msg"
                    }, i.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: E("serviceauth.modifytemplate.mail.tooltip")
                        }
                    })))), i.a.createElement("div", {
                        className: "lw_td"
                    }, i.a.createElement("div", {
                        className: v()("box", {
                            has_toggle: !o
                        })
                    }, i.a.createElement("ul", {
                        className: "app_list"
                    }, !Fe(a, r.key) && i.a.createElement(He, {
                        data: a,
                        serviceTypeKey: r.key,
                        isViewMode: o,
                        updateListData: u,
                        canChange: p,
                        isMobileAppDisabled: h
                    })), o && O ? i.a.createElement("div", {
                        className: "status"
                    }, i.a.createElement("em", {
                        className: "selected_option"
                    }, Se("Y" === g))) : O && i.a.createElement("div", {
                        className: "staus_toggle ".concat(m ? "disabled" : "")
                    }, i.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: r.key,
                        checked: "Y" === g,
                        disabled: m,
                        onChange: function() {
                            u("services", {
                                service: r.key,
                                authYn: "Y" === g ? "N" : "Y"
                            }, "service")
                        }
                    }), i.a.createElement("label", {
                        htmlFor: r.key
                    }, E("mmbr.accesslog.status.mobileapp")))), !y.a.isEmpty(l) && !Fe(a, r.key) && i.a.createElement("ul", {
                        className: "option_list"
                    }, i.a.createElement(Ke, {
                        data: a,
                        optionList: l,
                        isViewMode: o,
                        updateListData: u,
                        canChange: p
                    })))) : null
                };

            function $e(e) {
                return ($e = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function qe(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function Xe(e, t) {
                if (t && ("object" == $e(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return ze(e)
            }

            function ze(e) {
                if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return e
            }

            function Je(e) {
                var t = "function" == typeof Map ? new Map : void 0;
                return (Je = function(e) {
                    if (null === e || ! function(e) {
                            try {
                                return -1 !== Function.toString.call(e).indexOf("[native code]")
                            } catch (t) {
                                return "function" == typeof e
                            }
                        }(e)) return e;
                    if ("function" != typeof e) throw new TypeError("Super expression must either be null or a function");
                    if (void 0 !== t) {
                        if (t.has(e)) return t.get(e);
                        t.set(e, n)
                    }

                    function n() {
                        return Qe(e, arguments, tt(this).constructor)
                    }
                    return n.prototype = Object.create(e.prototype, {
                        constructor: {
                            value: n,
                            enumerable: !1,
                            writable: !0,
                            configurable: !0
                        }
                    }), et(n, e)
                })(e)
            }

            function Qe(e, t, n) {
                if (Ze()) return Reflect.construct.apply(null, arguments);
                var a = [null];
                a.push.apply(a, t);
                var r = new(e.bind.apply(e, a));
                return n && et(r, n.prototype), r
            }

            function Ze() {
                try {
                    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                } catch (e) {}
                return (Ze = function() {
                    return !!e
                })()
            }

            function et(e, t) {
                return (et = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function tt(e) {
                return (tt = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var nt = function(e) {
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
                    }), t && et(e, t)
                }(r, e);
                var t, n, a = (t = r, n = Ze(), function() {
                    var e, a = tt(t);
                    if (n) {
                        var r = tt(this).constructor;
                        e = Reflect.construct(a, arguments, r)
                    } else e = a.apply(this, arguments);
                    return Xe(this, e)
                });

                function r() {
                    var e, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
                        n = arguments.length > 1 ? arguments[1] : void 0;
                    qe(this, r);
                    for (var i = arguments.length, c = new Array(i > 2 ? i - 2 : 0), o = 2; o < i; o++) c[o - 2] = arguments[o];
                    return e = a.call.apply(a, [this].concat(c)), Error.captureStackTrace && Error.captureStackTrace(ze(e), r), e.title = t, e.child = n, e
                }
                return r
            }(Je(Error));

            function at(e) {
                return (at = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function rt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || ct(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function it(e) {
                return function(e) {
                    if (Array.isArray(e)) return ot(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ct(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ct(e, t) {
                if (e) {
                    if ("string" == typeof e) return ot(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ot(e, t) : void 0
                }
            }

            function ot(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function lt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != at(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != at(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == at(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ut = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, i) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                st = function(e, t) {
                    return [W.l.MAIL.key, W.l.DRIVE.key, W.l.CALENDAR.key].filter((function(n) {
                        return a = n, "Y" === (null === (r = e.services.find((function(e) {
                            return e.service === a
                        }))) || void 0 === r ? void 0 : r.authYn) && "N" === (null === (i = t.services.find((function(e) {
                            return e.service === a
                        }))) || void 0 === i ? void 0 : i.authYn);
                        var a, r, i
                    }))
                },
                mt = function(e, t, n, a) {
                    var r, i = (lt(r = {}, W.l.MAIL.key, [W.h.IMAP.key, W.h.POP.key]), lt(r, W.l.CALENDAR.key, a ? [W.b.CAL_DEV.key] : []), r),
                        c = function(a) {
                            var r, c, o, l, u, s, m;
                            return "Y" === (null === (c = null === (r = e.services) || void 0 === r ? void 0 : r.find((function(e) {
                                return e.service === a
                            }))) || void 0 === c ? void 0 : c.authYn) && function(e, t) {
                                return e.serviceAuthList.filter((function(e) {
                                    var n = e.serviceCode,
                                        a = e.authYn;
                                    return n.indexOf(t) > -1 && "Y" === a || t === W.l.MESSAGE.key && n === W.j.ONE_PC && "Y" === a
                                }))
                            }(e, a).length + (null !== (u = null === (l = null === (o = i[a]) || void 0 === o ? void 0 : o.filter((function(t) {
                                return function(e, t) {
                                    return e.functionAuthList.find((function(e) {
                                        var n = e.functionCode,
                                            a = e.authYn;
                                        return n === t && "Y" === a
                                    }))
                                }(e, t)
                            }))) || void 0 === l ? void 0 : l.length) && void 0 !== u ? u : 0) === 0 && !(!t && a === W.l.MAIL.key && "Y" === (null === (m = null === (s = null == e ? void 0 : e.functionAuthList) || void 0 === s ? void 0 : s.find((function(e) {
                                return e.functionCode === W.e.key
                            }))) || void 0 === m ? void 0 : m.authYn)) && n.map((function(e) {
                                return e.key
                            })).includes(a)
                        };
                    return [W.l.MESSAGE, W.l.MAIL, W.l.CALENDAR, W.l.TASK, W.m.APPROVAL, W.m.RESERVE, W.m.MYSPACE, W.i.CNOTE, W.i.AISTUDIO].filter((function(e) {
                        return c(e.key)
                    })).map((function(e) {
                        return e.nameLabel
                    }))
                },
                dt = function(e, t, n, a, r) {
                    var c = mt(e, n, a, r);
                    if (c.length > 0) throw new nt(i.a.createElement(i.a.Fragment, null, b.a.t("serviceauth.modifytemplate.alert.noclient.tit")), i.a.createElement("ul", {
                        className: "lw_note_list"
                    }, c.map((function(e, t) {
                        return i.a.createElement("li", {
                            key: t,
                            dangerouslySetInnerHTML: {
                                __html: "".concat(b.a.t(e))
                            }
                        })
                    }))));
                    if (!e.externalImapInfo && t) throw new nt(b.a.t("serviceauth.modifytemplate.alert.no3rdmailserver"));
                    return !0
                },
                ft = function(e, t, n, a, r, c) {
                    return ut(void 0, void 0, void 0, regeneratorRuntime.mark((function o() {
                        var l, u, s, m, d;
                        return regeneratorRuntime.wrap((function(o) {
                            for (;;) switch (o.prev = o.next) {
                                case 0:
                                    return l = st(e, t), u = null != r ? r : [], s = function(e) {
                                        var t = e.target,
                                            n = t.checked,
                                            a = t.value;
                                        u = it(u.filter((function(e) {
                                            return e !== a
                                        }))), n && u.push(a)
                                    }, m = a && (null == l ? void 0 : l.length) > 0, d = i.a.createElement("span", null, i.a.createElement("strong", null, b.a.t("serviceauth.modifytemplate.confirm1.deleted")), i.a.createElement("br", null), Object(me.e)(t, e) ? b.a.t("serviceauth.changeauth.confirm.logout") : b.a.t("serviceauth.changeauth.confirm.nologout"), m && i.a.createElement(i.a.Fragment, null, i.a.createElement("br", null), i.a.createElement("br", null), b.a.t("serviceauth.modifytemplate.confirm2.deleted"))), o.abrupt("return", Object(_.c)((function(r, o) {
                                        return {
                                            title: i.a.createElement(i.a.Fragment, null, b.a.t("serviceauth.modifytemplate.alert.changeauth.tit", {
                                                N: n
                                            })),
                                            description: d,
                                            children: m ? i.a.createElement("ul", {
                                                className: "chk_list"
                                            }, l.map((function(e) {
                                                var t = rt(e, 2),
                                                    n = t[0],
                                                    a = t[1];
                                                return i.a.createElement("li", {
                                                    className: "fm",
                                                    key: "deletepolicy_".concat(n)
                                                }, i.a.createElement("input", {
                                                    type: "checkbox",
                                                    className: "lw_checkbox",
                                                    id: "deletepolicy_".concat(n),
                                                    value: n,
                                                    defaultChecked: u.includes(n),
                                                    onChange: s
                                                }), i.a.createElement("label", {
                                                    htmlFor: "deletepolicy_".concat(n)
                                                }, b.a.t(a)))
                                            }))) : null,
                                            onCancel: o,
                                            onConfirm: function() {
                                                if (!m || u.length === l.length) return r("SUCCESS");
                                                Object(_.c)({
                                                    title: b.a.t("serviceauth.mixedplan.alert.unchecked"),
                                                    onConfirm: function() {
                                                        _.c.close(), r(pt(e, t, 1, u, c, a, n))
                                                    }
                                                })
                                            }
                                        }
                                    })));
                                case 6:
                                case "end":
                                    return o.stop()
                            }
                        }), o)
                    })))
                },
                pt = function(e, t, n, a, r, i, c, o, l) {
                    return ut(void 0, void 0, void 0, regeneratorRuntime.mark((function u() {
                        var s;
                        return regeneratorRuntime.wrap((function(u) {
                            for (;;) switch (u.prev = u.next) {
                                case 0:
                                    if ((s = null != n ? n : 0) <= 0 && dt(t, r, i, o, l), !(s <= 1)) {
                                        u.next = 5;
                                        break
                                    }
                                    return u.next = 5, ft(e, t, c, i, a, r);
                                case 5:
                                    return u.abrupt("return", new Promise((function(e) {
                                        return e("SUCCESS")
                                    })));
                                case 6:
                                case "end":
                                    return u.stop()
                            }
                        }), u)
                    })))
                },
                vt = pt;

            function bt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ht(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ht(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ht(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var yt = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, i) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                Et = N.e.CORE,
                gt = N.e.WORKS,
                Ot = N.e.APPROVAL,
                _t = N.e.NOTE,
                At = N.e.NOTE_AI,
                Nt = N.e.AISTUDIO,
                St = function(e) {
                    var t, n, a, l = e.taskBtnInfo,
                        u = e.templateId,
                        m = e.templates,
                        d = e.title,
                        p = e.handleOnleave,
                        h = e.reloadTemplates,
                        N = "/admin/authority/templates/".concat(u, "/auth"),
                        k = Object(c.a)().t,
                        L = Object(s.e)().data,
                        I = L.isMixedPlan,
                        T = L.domain,
                        P = L.isDomainUse,
                        M = L.product,
                        R = L.isGsaas,
                        D = L.gsaasProducts,
                        V = L.accessPolicyStatus,
                        U = X(),
                        F = U.isEditing,
                        B = U.updatePageState,
                        H = x().isFreePlan,
                        G = Y().isVisible,
                        $ = K(),
                        q = $.visibleServiceList,
                        z = $.visibleDownloadServiceList,
                        J = Object(O.c)(),
                        Q = bt(Object(r.useState)(), 2),
                        Z = Q[0],
                        te = Q[1],
                        ae = bt(Object(r.useState)(), 2),
                        re = ae[0],
                        ie = ae[1],
                        ce = bt(Object(r.useState)(!1), 2),
                        le = ce[0],
                        ue = ce[1],
                        se = bt(Object(r.useState)(F), 2),
                        de = se[0],
                        fe = se[1],
                        pe = bt(Object(r.useState)(!1), 2),
                        ve = pe[0],
                        be = pe[1],
                        he = Object(r.useRef)(),
                        ye = Object(r.useRef)(),
                        ge = Object(r.useMemo)((function() {
                            return "0" === u
                        }), [u]),
                        Oe = Object(r.useMemo)((function() {
                            return Object(C.b)(T)
                        }), [T]),
                        Ne = !A.e && D.has(W.a),
                        ke = R ? D.hasCoreStandard : M.isLite && P || M.isBasic || M.isPremium || M.isStandard && P || M.isAdvanced,
                        Le = Ee(D),
                        Te = function(e) {
                            return D.products.some((function(t) {
                                var n = t.productGroupId,
                                    a = t.isFree;
                                return e.includes(n) && !a
                            }))
                        },
                        Pe = function() {
                            return yt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (P) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return", !1);
                                        case 2:
                                            return e.next = 4, o.h.getDomainAliasList(!1).then((function(e) {
                                                return e.data
                                            }));
                                        case 4:
                                            if ((t = e.sent).length) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.abrupt("return", !1);
                                        case 7:
                                            return e.abrupt("return", t.some((function(e) {
                                                return e.status === o.d.IN_PRIMARY_SWITCHING
                                            })));
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        Me = Object(S.b)(Pe),
                        xe = Object(r.useMemo)((function() {
                            var e, t;
                            return I && "Y" === (null === (t = null === (e = null == Z ? void 0 : Z.services) || void 0 === e ? void 0 : e.find((function(e) {
                                return e.service === W.l.MAIL.key
                            }))) || void 0 === t ? void 0 : t.authYn) || !ge || Me
                        }), [Z, Me]),
                        Re = Object(r.useMemo)((function() {
                            var e, t;
                            return "Y" === (null === (t = null === (e = null == Z ? void 0 : Z.functionAuthList) || void 0 === e ? void 0 : e.find((function(e) {
                                return e.functionCode === W.e.key
                            }))) || void 0 === t ? void 0 : t.authYn) && !Oe
                        }), [Z]),
                        De = Object(r.useMemo)((function() {
                            return !y.a.isEmpty(Z) && !y.a.isEqual(ye.current, Z)
                        }), [Z]),
                        Ye = function(e, t, n, a, r) {
                            return function(e, t, n, a, r, i, c, o) {
                                var l, u, s = a,
                                    m = function(e) {
                                        var t = Object.assign({}, s);
                                        t[e] = null, s = t
                                    },
                                    d = function(e, t) {
                                        var n = Object.assign({}, s),
                                            a = Object.assign(n[e] ? n[e] : {}, t);
                                        n[e] = a, s = n
                                    },
                                    f = function(e, t, n) {
                                        var a = function(t, a) {
                                                var r = t[e];
                                                _e(r, [a], n), t[e] = r
                                            },
                                            r = Object.assign({}, s);
                                        y.a.isArray(t) ? t.forEach((function(e) {
                                            return a(r, e)
                                        })) : a(r, t), s = r
                                    };
                                if (c) {
                                    if ("N" === (null === (l = s.functionAuthList.find((function(e) {
                                            return e.functionCode === W.e.key
                                        }))) || void 0 === l ? void 0 : l.authYn) && m("externalImapInfo"), "Y" === (null === (u = s.functionAuthList.find((function(e) {
                                            return e.functionCode === W.e.key
                                        }))) || void 0 === u ? void 0 : u.authYn))
                                        if (s.externalImapInfo.type !== W.f.MANUAL.VALUE) {
                                            d("externalImapInfo", Object.assign(Object.assign({}, s.externalImapInfo), {
                                                imapPort: null,
                                                imapSecureProtocol: null,
                                                imapServer: null,
                                                smtpPort: null,
                                                smtpSecureProtocol: null,
                                                smtpServer: null
                                            }))
                                        } else d("externalImapInfo", Object.assign({
                                            imapSecureProtocol: W.g.SSL.VALUE,
                                            smtpSecureProtocol: W.g.SSL.VALUE
                                        }, y.a.omitBy(s.externalImapInfo, y.a.isEmpty)));
                                    i && s.services.filter((function(e) {
                                        return "N" === e.authYn
                                    })).forEach((function(e) {
                                        var t = e.service;
                                        f("serviceAuthList", je(t, s.serviceAuthList, "N", !0), "serviceCode")
                                    }))
                                } else ["services", "serviceAuthList", "functionAuthList"].includes(e) ? f(e, t, n) : d(e, t),
                                    function(e, t) {
                                        if (t.service && "Y" === t.authYn) {
                                            var n = t.service;
                                            f("serviceAuthList", je(n, s.serviceAuthList, "Y"), "serviceCode"), n !== W.l.MAIL.key && n !== W.l.CALENDAR.key || f("functionAuthList", Ce(n, s.functionAuthList, "Y"), "functionCode")
                                        }
                                        if (t.serviceCode === W.j.ONE_APP) {
                                            var a = [];
                                            s.serviceAuthList.forEach((function(e) {
                                                if (we(e.serviceCode)) {
                                                    var n = Object(me.c)(e.serviceCode).serviceCode,
                                                        r = !["home", "mail", "calendar", "contact", "drive", "message", "form", "task"].includes(n) || !Ae(s, n);
                                                    a.push(Object.assign(Object.assign({}, e), {
                                                        authYn: "Y" === t.authYn && r ? "Y" : "N"
                                                    }))
                                                }
                                            })), f("serviceAuthList", a, "serviceCode")
                                        }
                                        t.service === W.l.MAIL.key && (i && "Y" !== t.authYn || (f("functionAuthList", {
                                            functionCode: W.e.key,
                                            authYn: "Y" === t.authYn ? "N" : "Y"
                                        }, "functionCode"), "Y" === t.authYn && m("externalImapInfo"))), t.functionCode === W.h.AUTO_FORWARD.key && "N" === t.authYn && f("functionAuthList", {
                                            functionCode: W.h.EXTERNAL_FORWARD.key,
                                            authValue: "N"
                                        }, "functionCode"), t.functionCode === W.e.key && (i || f("services", {
                                            service: W.l.MAIL.key,
                                            authYn: "Y" === t.authYn ? "N" : "Y"
                                        }, "service"), "N" === t.authYn && f("serviceAuthList", je(W.l.MAIL.key, s.serviceAuthList, "Y"), "serviceCode"), f("functionAuthList", Ce(W.l.MAIL.key, s.functionAuthList, "Y" === t.authYn ? "N" : "Y"), "functionCode"))
                                    }(0, t);
                                r(s), null == o || o(s)
                            }(e, t, n, Z, te, I, a, r)
                        },
                        Ue = function(e) {
                            I && !ge && o.h.getServiceAuthTemplate("0").then((function(e) {
                                ie(e)
                            })), J.get(N).then((function(t) {
                                var n = t.data;
                                ye.current = y.a.cloneDeep(n), te(n);
                                var a = n.serviceAuthList.filter((function(e) {
                                    return Le.includes(e.serviceCode)
                                })).some((function(e) {
                                    return "Y" === e.authYn
                                }));
                                ue(a), fe(e)
                            }))
                        },
                        Fe = function() {
                            var e, t, n = "Y" === (null === (t = null === (e = null == Z ? void 0 : Z.functionAuthList) || void 0 === e ? void 0 : e.find((function(e) {
                                return e.functionCode === E.a.USE_EXTERNAL_IMAP
                            }))) || void 0 === t ? void 0 : t.authYn);
                            Oe && ge && n && Ye("functionAuthList", {
                                functionCode: W.e.key,
                                authYn: "N"
                            }, "functionCode", void 0, void 0), Ye(null, null, null, !0, (function(e) {
                                J.put(N, e).then((function() {
                                    return Object(_.c)((function(e) {
                                        return {
                                            title: b.a.t("serviceauth.changecomplete.tit"),
                                            description: b.a.t("serviceauth.changecomplete.desc"),
                                            onConfirm: e
                                        }
                                    }))
                                })).then((function() {
                                    return Object(w.a)(k("common.toast.saved"))
                                })).then((function() {
                                    B({
                                        isEditing: !1
                                    }), Ue(!1)
                                }))
                            }))
                        },
                        Be = function() {
                            return yt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            Ue(!1);
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        We = function() {
                            return yt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Pe();
                                        case 2:
                                            if (!e.sent) {
                                                e.next = 5;
                                                break
                                            }
                                            return Object(_.a)({
                                                title: "alert.not_avaliable.primary_domain_switching"
                                            }), e.abrupt("return");
                                        case 5:
                                            return e.prev = 5, e.next = 8, vt(ye.current, Z, null, [], Re, I, d, q, Ne);
                                        case 8:
                                            e.sent && Fe(), e.next = 15;
                                            break;
                                        case 12:
                                            e.prev = 12, e.t0 = e.catch(5), e.t0 && e.t0.title && Object(_.c)({
                                                title: e.t0.title,
                                                children: e.t0.child,
                                                onConfirm: _.c.close
                                            });
                                        case 15:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [5, 12]
                                ])
                            })))
                        };
                    return Object(r.useEffect)((function() {
                        B({
                            isDataChanged: De
                        })
                    }), [De]), Object(r.useEffect)((function() {
                        l.saveClicked && We(), l.cancelClicked && Be()
                    }), [l]), Object(r.useEffect)((function() {
                        var e;
                        (null === (e = null == ye ? void 0 : ye.current) || void 0 === e ? void 0 : e.templateId) !== String(u) ? Ue(F) : fe(F)
                    }), [u, F]), Object(r.useEffect)((function() {
                        B({
                            isEditing: de
                        })
                    }), [de]), i.a.createElement(i.a.Fragment, null, i.a.createElement(oe, {
                        title: d,
                        mobileTask: !F && !H("service") && i.a.createElement(ne, {
                            templates: m,
                            reloadTemplates: h,
                            templateId: u,
                            templateName: d,
                            buttonType: ee
                        }),
                        handleOnleave: p,
                        task: !H("service") && (de ? i.a.createElement(i.a.Fragment, null, i.a.createElement("button", {
                            type: "button",
                            onClick: Be
                        }, k("common.cancel")), i.a.createElement("button", {
                            type: "button",
                            className: "btn_point",
                            onClick: We,
                            disabled: !De
                        }, k("common.save"))) : i.a.createElement("button", {
                            type: "button",
                            onClick: function() {
                                fe(!0)
                            },
                            disabled: D.isEmpty
                        }, k("serviceauth.changesetting.btn")))
                    }), i.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, i.a.createElement("div", {
                        className: v()("security_service_cover", {
                            ui_freeplus: H("service")
                        })
                    }, i.a.createElement("h4", {
                        className: "sub_title"
                    }, k("serviceauth.template.header.usage")), D.isEmpty ? i.a.createElement(f.h, {
                        icon: "data",
                        title: k("serviceauth.emptyp.noprod.tit"),
                        desc: k("serviceauth.emptyp.noprod.desc")
                    }) : i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, i.a.createElement("div", {
                        className: "lw_tr"
                    }, i.a.createElement("div", {
                        className: "lw_th"
                    }, k("mmbr.accesslog.status.mobileapp")), i.a.createElement("div", {
                        className: "lw_td"
                    }, i.a.createElement("div", {
                        className: v()("box", {
                            has_toggle: de
                        })
                    }, de ? i.a.createElement("div", {
                        className: "staus_toggle"
                    }, i.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "mobile_app_use",
                        checked: le,
                        onChange: function(e) {
                            var t = e.target.checked;
                            Le.forEach((function(e) {
                                Ye("serviceAuthList", {
                                    serviceCode: e,
                                    authYn: t ? "Y" : "N"
                                }, "serviceCode", void 0, void 0)
                            })), ue(t)
                        }
                    }), i.a.createElement("label", {
                        htmlFor: "mobile_app_use"
                    }, k("mmbr.accesslog.status.mobileapp"))) : i.a.createElement("div", {
                        className: "status"
                    }, i.a.createElement("em", {
                        className: "selected_option"
                    }, Se(le)))))), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.l.HOME,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.l.HOME.key),
                        canChange: A.e || Te([Et, gt, Ot]),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.l.MESSAGE,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: I,
                        canChange: A.e || Te([Et, gt]),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.l.MAIL,
                        optionList: A.e ? [W.h.AUTO_FORWARD] : Object.values(W.h),
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.l.MAIL.key),
                        isUseExternalMail: Re,
                        isMobileAppDisabled: !le
                    }), !A.e && A.f && ke && i.a.createElement("div", {
                        className: "lw_tr"
                    }, i.a.createElement("div", {
                        className: "lw_th"
                    }, k("serviceauth.connect.externalmail.lbl"), i.a.createElement(j.d, {
                        useCloseButton: !0
                    }, i.a.createElement("div", {
                        className: "msg"
                    }, i.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: k("serviceauth.template.3rdmail.tooltip")
                        }
                    })))), i.a.createElement("div", {
                        className: "lw_td"
                    }, i.a.createElement("div", {
                        className: v()("box", {
                            has_toggle: de
                        })
                    }, de ? i.a.createElement("div", {
                        className: "btn_cover"
                    }, ge && i.a.createElement("button", {
                        type: "button",
                        className: "btn_server_settings",
                        disabled: !Re,
                        onClick: function() {
                            be(!0)
                        }
                    }, k("serviceauth.modifytemplate.btn.3rdmailserver")), Re && i.a.createElement("p", {
                        className: "desc"
                    }, (null === (t = null == Z ? void 0 : Z.externalImapInfo) || void 0 === t ? void 0 : t.type) ? k("serviceauth.template.3rdmailserver.complete", {
                        Server: null === (n = Z.externalImapInfo) || void 0 === n ? void 0 : n.type
                    }) : k("serviceauth.modifytemplate.notify.3rdmailserver"))) : Re && i.a.createElement("div", {
                        className: "btn_cover"
                    }, i.a.createElement("p", {
                        className: "desc"
                    }, k("serviceauth.template.3rdmailserver.complete", {
                        Server: null === (a = null == Z ? void 0 : Z.externalImapInfo) || void 0 === a ? void 0 : a.type
                    }))), de ? (ge || I) && i.a.createElement("div", {
                        className: "staus_toggle ".concat(xe ? "disabled" : "")
                    }, i.a.createElement("input", {
                        type: "checkbox",
                        className: v()("lw_toggle", {
                            disabled: Oe
                        }),
                        id: "externalImapInfo",
                        disabled: xe,
                        checked: Re,
                        onChange: function() {
                            Oe ? Object(_.a)({
                                title: k("alert.not_avaliable.provided_domain")
                            }) : Me ? Object(_.a)({
                                title: "alert.not_avaliable.primary_domain_switching"
                            }) : Ye("functionAuthList", {
                                functionCode: W.e.key,
                                authYn: Re ? "N" : "Y"
                            }, "functionCode", void 0, void 0)
                        }
                    }), i.a.createElement("label", {
                        htmlFor: "externalImapInfo"
                    }, k("mmbr.accesslog.status.mobileapp"))) : i.a.createElement("div", {
                        className: "status"
                    }, i.a.createElement("em", {
                        className: "selected_option"
                    }, Se(Re)))))), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.l.CALENDAR,
                        optionList: Ne ? Object.values(W.b) : [],
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.l.CALENDAR.key),
                        canChange: A.e || Te([Et, gt]),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.l.DRIVE,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.l.DRIVE.key),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.l.TASK,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.l.TASK.key),
                        canChange: A.e || Te([Et, gt]),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.l.FORM,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.l.FORM.key),
                        canChange: A.e || Te([Et, gt]),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.m.APPROVAL,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.m.APPROVAL.key),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.m.RESERVE,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.m.RESERVE.key),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.m.MYSPACE,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.m.MYSPACE.key),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.m.SUPPORTHOME,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.m.SUPPORTHOME.key),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.n.WHALE,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.n.WHALE.key),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.n.WCLASS,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.n.WCLASS.key),
                        canChange: !1,
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.n.TEAMBOARD,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.n.TEAMBOARD.key),
                        canChange: !1,
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.n.CLASSROOM,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.n.CLASSROOM.key),
                        canChange: !1,
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.i.CNOTE,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.i.CNOTE.key),
                        canChange: Te([_t, At]),
                        isMobileAppDisabled: !le
                    }), i.a.createElement(Ge, {
                        data: Z,
                        serviceType: W.i.AISTUDIO,
                        isViewMode: !de,
                        updateListData: Ye,
                        availableServiceTypeList: q,
                        toggleDisabled: !ge && Ae(re, W.i.AISTUDIO.key),
                        canChange: Te([Nt]),
                        isMobileAppDisabled: !le
                    })), G("feature") && "IN_USE" !== V && i.a.createElement(Ie, {
                        data: Z,
                        serviceList: z,
                        isViewMode: !de,
                        updateListData: Ye
                    })), i.a.createElement("div", {
                        className: "infor"
                    }, i.a.createElement("p", {
                        className: "lw_note"
                    }, k("serviceauth.bottomtxt"))))), ve && i.a.createElement(g.a, null, i.a.createElement(Ve, {
                        data: Z,
                        domain: T,
                        updateObjData: Ye,
                        closeHandler: function() {
                            be(!1)
                        },
                        saveHandler: function(e) {
                            he.current = e
                        },
                        confirmHandler: function() {
                            Ye("externalImapInfo", he.current, void 0, void 0, void 0), he.current = null, be(!1)
                        }
                    })))
                },
                wt = n(1712);

            function jt(e) {
                return (jt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ct(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != jt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != jt(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == jt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function kt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Lt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Lt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Lt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var It = {
                    mailImap: {
                        optionCode: "mail_imap",
                        functionCode: E.a.USE_IMAP,
                        optionName: "IMAP/SMTP"
                    },
                    mailPop: {
                        optionCode: "mail_pop",
                        functionCode: E.a.USE_POP3,
                        optionName: "POP/SMTP"
                    },
                    mailAutoForwarding: {
                        optionCode: "mail_auto_forwarding",
                        functionCode: E.a.USE_AUTO_FORWARD_MAIL,
                        optionName: b.a.t("serviceauth.mail.auto.forwarding.opt")
                    },
                    mailExternalForwarding: {
                        optionCode: "mail_external_forwarding",
                        optionName: b.a.t("serviceauth.mail.ext.forwarding.opt")
                    },
                    mailMobileExternalInterlocking: {
                        optionCode: "mail_mobile_external_interlocking",
                        functionCode: E.a.USE_EXTERNAL_IMAP,
                        optionName: b.a.t("serviceauth.connect.externalmail.lbl")
                    },
                    calendarCaldev: {
                        optionCode: "calendar_caldav",
                        functionCode: E.a.USE_CALDAV_SYNC,
                        optionName: "CalDAV"
                    }
                },
                Tt = y.a.pick(It, ["mailAutoForwarding"]),
                Pt = function(e, t) {
                    return Object(me.f)(t.filter((function(t) {
                        var n = t.serviceCode;
                        return n.indexOf(e) > -1 || e === W.l.MESSAGE.key && n === W.j.ONE_PC
                    })))
                },
                Mt = function(e, t, n) {
                    var a = t.filter((function(t) {
                            return t.optionCode.indexOf(e) >= 0
                        })),
                        r = a.find((function(e) {
                            return e.functionCode === E.a.USE_AUTO_FORWARD_MAIL
                        }));
                    return "mail" === e ? a.filter((function(e) {
                        return !n || e.functionCode === E.a.USE_EXTERNAL_IMAP
                    })).map((function(e) {
                        return "mail_external_forwarding" === e.optionCode ? Object.assign(Object.assign({}, e), {
                            authYn: null == r ? void 0 : r.authValue
                        }) : Object.assign({}, e)
                    })) : a
                },
                xt = function(e, t) {
                    return e.map((function(e) {
                        return Object.assign(Object.assign({}, e), t.find((function(t) {
                            return t.functionCode === e.functionCode
                        })))
                    }))
                },
                Rt = function(e, t) {
                    var n = e.services,
                        a = e.serviceAuthList,
                        r = e.functionAuthList;
                    return n.map((function(e) {
                        var n = e.service,
                            i = e.authYn;
                        return {
                            service: n,
                            authYn: i,
                            orderIdx: W.k.findIndex((function(e) {
                                return e.key === n
                            })),
                            clientList: Pt(n, a),
                            advancedOptions: Mt(n, xt(Object.values(A.e ? Tt : It), r), t)
                        }
                    })).sort((function(e, t) {
                        return e.orderIdx - t.orderIdx
                    }))
                },
                Dt = function(e) {
                    var t, n = e.functionAuthList.find((function(e) {
                        return e.functionCode === E.a.DISABLE_MOBILE_APP_FILE_DOWNLOAD
                    }));
                    if (!n) throw new Error;
                    var a = n.authValue ? null === (t = n.authValue) || void 0 === t ? void 0 : t.split("|") : [],
                        r = W.d.map((function(e) {
                            return e.key
                        })),
                        i = a.map((function(e) {
                            var t = kt(e.split("="), 2),
                                n = t[0];
                            return {
                                serviceId: n,
                                authYn: t[1],
                                index: r.indexOf(n)
                            }
                        })).filter((function(e) {
                            return !(!A.c && e.serviceId === W.c.DRIVE.key)
                        })).sort((function(e, t) {
                            return e.index - t.index
                        }));
                    return Object.assign(Object.assign({}, n), {
                        serviceList: i
                    })
                },
                Yt = function(e) {
                    if ("mail" === e.service) {
                        var t = e.advancedOptions.find((function(e) {
                            return e.functionCode === E.a.USE_EXTERNAL_IMAP
                        }));
                        return "Y" === (null == t ? void 0 : t.authYn) ? Object.assign(Object.assign({}, e), {
                            advancedOptions: [],
                            externalOption: t
                        }) : e
                    }
                    return e
                },
                Vt = function(e, t, n) {
                    var a = e.serviceAuthList.filter((function(e) {
                        return n.includes(e.serviceCode)
                    })).some((function(e) {
                        return "Y" === e.authYn
                    }));
                    return {
                        mixed: e.mixed,
                        services: Rt(e, t).filter((function(e) {
                            return "contact" !== e.service
                        })).map(Yt),
                        downloadOption: Dt(e),
                        isMobileAppOn: a
                    }
                },
                Ut = function(e, t) {
                    var n = {
                            mail: b.a.t("serviceauth.mixed.mail.alert.chgtemplate"),
                            drive: b.a.t("serviceauth.mixed.drive.alert.chgtemplate"),
                            calendar: b.a.t("serviceauth.mixed.cal.alert.chgtemplate")
                        },
                        a = t.services.filter((function(e) {
                            return "N" === e.authYn
                        })).map((function(e) {
                            return e.service
                        }));
                    return e.services.filter((function(e) {
                        return "Y" === e.authYn
                    })).filter((function(e) {
                        var t = e.service;
                        return !!a.find((function(e) {
                            return e === t
                        }))
                    })).filter((function(e) {
                        var t = e.service;
                        return !!n[t]
                    })).map((function(e) {
                        return Object.assign(Object.assign({}, e), {
                            description: n[e.service]
                        })
                    }))
                },
                Ft = function(e) {
                    return Object.values(W.c).reduce((function(e, t) {
                        var n = t.key,
                            a = t.nameLabel;
                        return Object.assign(Object.assign({}, e), Ct({}, n, a))
                    }), {})[e]
                };

            function Bt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Wt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Wt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Wt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Ht = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, i) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                Kt = function(e) {
                    var t, n = e.templates,
                        a = e.templateId,
                        l = Object(c.a)().t,
                        u = Object(m.g)(),
                        d = u.goToBack,
                        f = u.params,
                        p = u.state,
                        h = f.tabType,
                        y = f.id,
                        E = Object(s.e)().data,
                        g = E.gsaasProducts,
                        N = E.product,
                        S = E.isDomainUse,
                        w = E.services,
                        j = E.isMixedPlan,
                        C = E.accessPolicyStatus,
                        k = Object(m.f)(),
                        L = X().updatePageState,
                        I = Y().isVisible,
                        T = K().visibleServiceList,
                        P = Bt(Object(r.useState)(), 2),
                        M = P[0],
                        x = P[1],
                        R = Bt(Object(r.useState)(null === (t = null == n ? void 0 : n.find((function(e) {
                            return e.templateId !== a
                        }))) || void 0 === t ? void 0 : t.templateId), 2),
                        D = R[0],
                        V = R[1],
                        U = Object(O.c)(),
                        F = "/admin/authority/templates",
                        B = "".concat(F, "/").concat(D, "/auth"),
                        H = "".concat(F, "/").concat(a, "/").concat(h, "/").concat(y),
                        G = !A.e && ((N.isLite || N.isStandard) && S),
                        $ = Ee(g),
                        q = Object(wt.a)(B, (function(e) {
                            return Vt(e.data, G, $)
                        })),
                        z = q.data,
                        J = q.reloadData,
                        Q = !D || !p;
                    Object(r.useEffect)((function() {
                        Q && k.replace("/security/service"), o.h.getServiceAuthTemplate(a).then((function(e) {
                            x(Vt(e, !1, $))
                        })), L({
                            isChangeAuthorityPageOpened: !0
                        })
                    }), []), Object(r.useEffect)((function() {
                        M && J(B)
                    }), [D]);
                    var Z, ee = function(e, t) {
                            var n, a = null === (n = null == M ? void 0 : M.services) || void 0 === n ? void 0 : n.find((function(t) {
                                    var n = t.service;
                                    return e === n
                                })),
                                r = (null == a ? void 0 : a.authYn) !== t;
                            return {
                                changed_option: r,
                                selected_option: !r
                            }
                        },
                        te = function(e) {
                            var t, n = e.serviceList;
                            if (!M) return [];
                            var a = null === (t = null == M ? void 0 : M.downloadOption) || void 0 === t ? void 0 : t.serviceList,
                                r = j ? !(N.isFree || N.isLite || N.isStandard) : w.has("mail");
                            return n.filter((function(e) {
                                return "Y" === e.authYn
                            })).filter((function(e) {
                                var t = e.serviceId;
                                return !!Ft(t) && (!!r || "MA" !== t)
                            })).map((function(e) {
                                var t, n, r = e.serviceId,
                                    i = e.authYn,
                                    c = (null === (n = r, t = a.find((function(e) {
                                        return e.serviceId === n
                                    }))) || void 0 === t ? void 0 : t.authYn) === i ? '<em class="selected_option">{service}</em>' : '<em class="changed_option">{service}</em>',
                                    o = b.a.t(Ft(r));
                                return c.replace(/{service}/, o)
                            }))
                        },
                        ne = T.map((function(e) {
                            var t;
                            if (!z) return e;
                            var n = e.key,
                                a = null !== (t = z.services.find((function(e) {
                                    return e.service === n
                                }))) && void 0 !== t ? t : {};
                            return Object.assign(Object.assign({}, e), a)
                        })),
                        ae = null == n ? void 0 : n.find((function(e) {
                            return e.templateId === a
                        })),
                        re = null == n ? void 0 : n.find((function(e) {
                            return e.templateId === D
                        })),
                        ie = function() {
                            L({
                                isChangeAuthorityPageOpened: !1
                            }), d()
                        };
                    return Q ? null : i.a.createElement(m.d, {
                        title: l("serviceauth.emptp.changeauth.pgtit"),
                        className: "security",
                        goToBack: ie,
                        task: i.a.createElement(i.a.Fragment, null, i.a.createElement("button", {
                            type: "button",
                            className: "btn_cancel",
                            onClick: ie
                        }, l("common.cancel")), i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            onClick: function e() {
                                return Ht(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var n, r, c, o, u, s, m, f;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, U.get("".concat(F, "/").concat(a, "/auth"));
                                            case 2:
                                                return n = t.sent, r = n.data, t.next = 6, U.get("".concat(F, "/").concat(D, "/auth"));
                                            case 6:
                                                c = t.sent, o = c.data, "deletedServicesOption", u = Ut(M, z), s = u.length > 0 && z.mixed, m = "", m = Object(me.e)(o, r) ? l("employments" === h ? "serviceauth.emptp.changeauth.confirm.logout" : "serviceauth.mmbr.changeauth.confirm.logout") : l("employments" === h ? "serviceauth.emptp.changeauth.confirm.nologout" : "serviceauth.mmbr.changeauth.confirm.nologout"), f = s ? " ".concat(l("serviceauth.mixed.mem.alert.chgtemplate")) : "", Object(_.c)({
                                                    title: l("employments" === h ? "serviceauth.emptp.changeauth.confirm.tit" : "serviceauth.mmbr.modifytemplate.confirm"),
                                                    description: "".concat(m).concat(f),
                                                    children: i.a.createElement("form", {
                                                        id: "deletedServicesOption"
                                                    }, i.a.createElement("ul", {
                                                        className: "chk_list"
                                                    }, null == u ? void 0 : u.map((function(e) {
                                                        var t = e.service,
                                                            n = e.description;
                                                        return i.a.createElement("li", {
                                                            key: t,
                                                            className: "fm"
                                                        }, i.a.createElement("input", {
                                                            type: "checkbox",
                                                            className: "lw_checkbox",
                                                            id: "chk_del_".concat(t),
                                                            name: t
                                                        }), i.a.createElement("label", {
                                                            htmlFor: "chk_del_".concat(t)
                                                        }, n))
                                                    })))),
                                                    onCancel: _.c.close,
                                                    onConfirm: function() {
                                                        if ((null == z ? void 0 : z.mixed) && u && document.forms.deletedServicesOption.querySelectorAll("input:checked").length !== u.length) return void Object(_.c)({
                                                            title: l("serviceauth.mixedplan.alert.unchecked"),
                                                            onConfirm: function() {
                                                                e()
                                                            }
                                                        });
                                                        U.post(H, {
                                                            newTemplateId: D
                                                        }).then((function() {
                                                            _.c.close(), Object(_.c)({
                                                                title: l("serviceauth.changecomplete.tit"),
                                                                description: l("serviceauth.changecomplete.desc"),
                                                                onConfirm: function() {
                                                                    _.c.close(), L({
                                                                        isChangeAuthorityPageOpened: !1
                                                                    }), d()
                                                                }
                                                            })
                                                        }))
                                                    }
                                                });
                                            case 15:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        }, l("common.save")))
                    }, i.a.createElement("div", {
                        className: "service_authorization_area"
                    }, i.a.createElement("p", {
                        className: "desc",
                        dangerouslySetInnerHTML: {
                            __html: l("serviceauth.changenauth.desc", {
                                N: '<span className="target">'.concat(p.name, "</span>"),
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), i.a.createElement("div", {
                        className: "select_area"
                    }, i.a.createElement("span", {
                        className: "authority"
                    }, null == ae ? void 0 : ae.templateName), i.a.createElement("i", {
                        className: "ico_arrow"
                    }), i.a.createElement("div", {
                        className: "lw_selectbox authority_selectbox"
                    }, i.a.createElement("label", {
                        htmlFor: "authorityTemplatesSelectBox",
                        className: "lw_selectbox_label"
                    }, null == re ? void 0 : re.templateName), i.a.createElement("select", {
                        id: "authorityTemplatesSelectBox",
                        className: "lw_selectbox_source",
                        onChange: function(e) {
                            var t = e.target;
                            return V(t.value)
                        }
                    }, null == n ? void 0 : n.filter((function(e) {
                        return e.templateId !== a
                    })).filter((function(e) {
                        return e.templateId !== a
                    })).map((function(e) {
                        var t = e.templateName,
                            n = e.templateId;
                        return i.a.createElement("option", {
                            key: n,
                            value: n
                        }, t)
                    })))))), i.a.createElement("div", {
                        className: "security_service_cover"
                    }, i.a.createElement("h4", {
                        className: "sub_title"
                    }, l("serviceauth.template.header.usage")), i.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, i.a.createElement("div", {
                        className: "lw_tr"
                    }, i.a.createElement("div", {
                        className: "lw_th"
                    }, l("filesecurity.mobileapp.header")), i.a.createElement("div", {
                        className: "lw_td"
                    }, i.a.createElement("div", {
                        className: "box"
                    }, i.a.createElement("div", {
                        className: "status"
                    }, i.a.createElement("em", {
                        className: v()({
                            changed_option: (null == M ? void 0 : M.isMobileAppOn) !== (null == z ? void 0 : z.isMobileAppOn),
                            selected_option: (null == M ? void 0 : M.isMobileAppOn) === (null == z ? void 0 : z.isMobileAppOn)
                        })
                    }, (null == z ? void 0 : z.isMobileAppOn) ? l("serviceauth.template.opn.use") : l("serviceauth.template.opn.notuse")))))), ne.map((function(e) {
                        var t = e.service,
                            n = e.clientList,
                            a = e.advancedOptions,
                            r = e.authYn,
                            c = e.externalOption,
                            o = e.nameLabel;
                        return o ? i.a.createElement("div", {
                            key: t,
                            className: "lw_tr"
                        }, i.a.createElement("div", {
                            className: "lw_th"
                        }, l(o)), i.a.createElement("div", {
                            className: "lw_td"
                        }, i.a.createElement("div", {
                            className: "box"
                        }, i.a.createElement("ul", {
                            className: "app_list"
                        }, "Y" === r && n.map((function(e) {
                            var t = e.serviceCode,
                                n = e.authYn;
                            return "Y" === r && "Y" === n && i.a.createElement("li", {
                                key: t
                            }, i.a.createElement("span", {
                                className: "app"
                            }, Object(me.a)(t)))
                        })), "Y" === r && (null == a ? void 0 : a.map((function(e) {
                            var t = e.optionName,
                                n = e.optionCode,
                                a = e.authYn;
                            return function(e) {
                                return "calendar_caldav" !== e || !A.e && g.has(W.a)
                            }(n) && "Y" === a && i.a.createElement("li", {
                                key: n
                            }, i.a.createElement("span", {
                                className: "app"
                            }, t))
                        }))), c && i.a.createElement("li", {
                            key: c.optionCode
                        }, i.a.createElement("span", {
                            className: "app"
                        }, c.optionName))), i.a.createElement("div", {
                            className: "status"
                        }, (null == z ? void 0 : z.mixed) && i.a.createElement("em", {
                            className: v()(ee(t, r))
                        }, l("Y" === r ? "serviceauth.template.opn.use" : "serviceauth.template.opn.notuse")))))) : null
                    }))), I("feature") && "IN_USE" !== C && i.a.createElement(i.a.Fragment, null, i.a.createElement("h4", {
                        className: "sub_title"
                    }, l("serviceauth.feature.header")), i.a.createElement("div", {
                        className: "lw_table tb_security"
                    }, i.a.createElement("div", {
                        className: "lw_tr"
                    }, i.a.createElement("div", {
                        className: "lw_th"
                    }, l("serviceauth.feature.mobilefiledownload.lbl")), "Y" === (null == z ? void 0 : z.downloadOption.authYn) ? i.a.createElement("div", {
                        className: "lw_td",
                        dangerouslySetInnerHTML: {
                            __html: (Z = te(null == z ? void 0 : z.downloadOption), Z.length ? l("serviceauth.feature.mobilefiledownload.opn", {
                                ServiceName: Z.join(", "),
                                interpolation: {
                                    escapeValue: !1
                                }
                            }) : l("filesecurity.mobileapp.restrictdownload.status.off"))
                        }
                    }) : i.a.createElement("div", null, l("filesecurity.mobileapp.restrictdownload.status.off")))))))
                },
                Gt = n(1703),
                $t = n(1727),
                qt = n(47),
                Xt = n(220);

            function zt(e) {
                var t = e.templateId,
                    n = e.user,
                    a = e.handleClickModifyBtn,
                    r = e.handleClickDeleteBtn,
                    o = e.disabled,
                    l = Object(c.a)().t,
                    u = "RESIGN" === n.status;
                return !!n && i.a.createElement("div", {
                    className: v()("lw_tr", {
                        removed: u
                    })
                }, i.a.createElement("div", {
                    className: "lw_td profile"
                }, i.a.createElement("span", {
                    className: "thumb_cover"
                }, i.a.createElement("img", {
                    src: n.photoUrl,
                    alt: "profile"
                }))), i.a.createElement("div", {
                    className: "lw_td user"
                }, i.a.createElement("strong", {
                    className: "name"
                }, n.name, i.a.createElement("span", {
                    className: "en_name"
                }, n.i18nName), u && i.a.createElement("span", {
                    className: "label_remove"
                }, "(", l("common.mmbr.remove"), ")")), i.a.createElement("span", {
                    className: "team_name"
                }, n.orgUnitName), i.a.createElement("span", {
                    className: "email"
                }, n.accountId)), i.a.createElement("div", {
                    className: "lw_td team"
                }, i.a.createElement("span", {
                    className: "team_name"
                }, n.orgUnitName), i.a.createElement("span", {
                    className: "position"
                }, n.positionName)), i.a.createElement("div", {
                    className: "lw_td authority"
                }, i.a.createElement("strong", {
                    className: "title"
                }, l("home.addboard.auth.authority")), i.a.createElement("div", {
                    className: "task"
                }, i.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        return a(n)
                    },
                    disabled: o || u
                }, l("common.change")), t > 0 && i.a.createElement(i.a.Fragment, null, i.a.createElement("span", {
                    className: "bar"
                }), i.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        return r(n.id)
                    }
                }, l("serviceauth.mmbr.tabelaction.removeauth"))))))
            }
            zt.propTypes = {
                templateId: L.a.string,
                user: L.a.object,
                handleClickModifyBtn: L.a.func,
                handleClickDeleteBtn: L.a.func,
                disabled: L.a.bool
            };
            var Jt = n(215),
                Qt = n(1719);

            function Zt() {
                return (Zt = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }
            var en = ["DOMAIN_USER"];

            function tn(e) {
                var t = e.handleClickSearchedItem,
                    n = e.handleBlurSearchInput,
                    a = Object(c.a)().t,
                    r = Object(O.c)(),
                    o = Object(Qt.k)({
                        kinds: en
                    }),
                    l = o.searchedContacts,
                    u = o.searchContacts,
                    s = o.setSearchedContacts,
                    m = Object(Qt.i)(l),
                    d = m.scrollRef,
                    f = m.focusedItem,
                    p = m.focusedItemIndex,
                    v = m.resetFocusItem,
                    b = m.focusNextItem,
                    h = m.focusPrevItem,
                    y = function(e) {
                        r.get("".concat("/admin/authority/templates/members", "/").concat(e.id)).then((function(n) {
                            var a = n.data;
                            return t({
                                templateId: a.templateId,
                                contactItem: e
                            })
                        }))
                    };
                return i.a.createElement(Jt.a, {
                    className: "tb_search_area search_member full",
                    style: {
                        display: "block"
                    },
                    onBlur: n
                }, i.a.createElement("div", {
                    className: "search_bar"
                }, i.a.createElement("div", {
                    className: "input_wrap"
                }, i.a.createElement("input", {
                    onInput: function(e) {
                        var t = e.target;
                        u(t.value.trim()), v()
                    },
                    onBlur: function() {
                        s([]), v()
                    },
                    onKeyDown: function(e) {
                        if (l.length) switch (e.keyCode) {
                            case Qt.d.UP:
                                h();
                                break;
                            case Qt.d.DOWN:
                                b();
                                break;
                            case Qt.d.ENTER:
                                y(f), v()
                        }
                    },
                    type: "text",
                    placeholder: a("mmbr.search.plhd")
                }))), i.a.createElement("div", {
                    className: "ly_autocomplete"
                }, (null == l ? void 0 : l.length) > 0 && i.a.createElement("ul", {
                    className: "member_list",
                    ref: d
                }, null == l ? void 0 : l.map((function(e, t) {
                    return i.a.createElement(Qt.b, Zt({
                        key: e.accountId
                    }, e, {
                        focus: t === p,
                        onMouseDown: function() {
                            return y(e)
                        }
                    }))
                })))))
            }
            tn.propTypes = {
                handleClickSearchedItem: L.a.func.isRequired,
                handleBlurSearchInput: L.a.func.isRequired
            };
            var nn = tn;

            function an(e, t, n, a, r, i, c) {
                try {
                    var o = e[i](c),
                        l = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(l) : Promise.resolve(l).then(a, r)
            }

            function rn(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var i = e.apply(t, n);

                        function c(e) {
                            an(i, a, r, c, o, "next", e)
                        }

                        function o(e) {
                            an(i, a, r, c, o, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function cn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return on(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? on(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function on(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function ln(e) {
                var t = e.title,
                    n = e.templateId,
                    a = e.templates,
                    o = e.handleOnleave,
                    l = Object(c.a)().t,
                    u = Object(O.c)(),
                    p = Object(m.f)(),
                    b = Object(s.e)(),
                    h = b.ui.view,
                    y = b.data,
                    E = y.product,
                    g = y.services,
                    N = y.optionProducts,
                    S = X(),
                    w = S.isChangeAuthorityPageOpened,
                    j = S.updatePageState,
                    C = x().isFreePlan,
                    k = cn(Object(r.useState)(!1), 2),
                    L = k[0],
                    I = k[1],
                    T = cn(Object(r.useState)(""), 2),
                    P = T[0],
                    M = T[1],
                    R = cn(Object(r.useState)(1), 2),
                    D = R[0],
                    Y = R[1],
                    V = cn(Object(r.useState)([]), 2),
                    U = V[0],
                    F = V[1],
                    W = cn(Object(r.useState)(0), 2),
                    H = W[0],
                    K = W[1],
                    G = "/admin/authority/templates/".concat(n, "/members"),
                    $ = Object(r.useRef)(),
                    q = function() {
                        var e = rn(regeneratorRuntime.mark((function e() {
                            var t, n, a, r, i, c, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, u.get("".concat(G, "/total-count"));
                                    case 2:
                                        return t = e.sent, n = t.data, K(n), a = Math.ceil(n / 20) || 1, Y(r = D <= a ? D : 1), e.next = 10, u.get("".concat(G, "?page=").concat(r, "&limit=").concat(20));
                                    case 10:
                                        if (i = e.sent, c = i.data, M(""), 0 !== c.length) {
                                            e.next = 16;
                                            break
                                        }
                                        return F([]), e.abrupt("return");
                                    case 16:
                                        o = c.map((function(e) {
                                            var t = e.userIdNo;
                                            return Number(t)
                                        })), Promise.all(Object(Xt.a)(o, 100).map((function(e) {
                                            return u.post("/contact/adminapi/v1/users/by-ids", {
                                                excludeResignedUser: !1,
                                                excludeAwaitingUser: !1,
                                                userIds: e
                                            }, {
                                                params: qt.a
                                            })
                                        }))).then((function(e) {
                                            return e.reduce((function(e, t) {
                                                return {
                                                    data: e.data.concat(t.data)
                                                }
                                            }), {
                                                data: []
                                            })
                                        })).then((function(e) {
                                            var t = e.data;
                                            return F(t)
                                        }));
                                    case 18:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                Object(r.useEffect)((function() {
                    L || w || q(), $.current.scrollTop = 0, h === s.d.SMALL && window.scrollTo(0, 0)
                }), [n, D, w]), Object(r.useEffect)((function() {
                    Y(1)
                }), [n]);
                var z = function() {
                        var e = rn(regeneratorRuntime.mark((function e(t) {
                            var a, r, i, c, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, u.get("/admin/authority/templates/".concat(n, "/auth"));
                                    case 2:
                                        return a = e.sent, r = a.data, e.next = 6, u.get("/admin/authority/templates/0/auth");
                                    case 6:
                                        i = e.sent, c = i.data, o = Object(me.e)(c, r) ? l("serviceauth.mmbr.changeauth.confirm.logout") : l("serviceauth.mmbr.changeauth.confirm.nologout"), Object(_.c)({
                                            title: l("serviceauth.mmbr.removeauth.confirm.title"),
                                            description: o,
                                            onCancel: _.c.close,
                                            onConfirm: function() {
                                                u.delete("".concat(G, "/").concat(t)).then((function() {
                                                    q()
                                                })), _.c.close()
                                            }
                                        });
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    J = Object(Gt.g)((function(e) {
                        return i.a.createElement(i.a.Fragment, null, i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: rn(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(d.a)();
                                        case 3:
                                            J.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, l("common.cancel")), i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                J.close(), Q((function() {
                                    u.post(G, e.selectedItems.map((function(e) {
                                        return e.id + ""
                                    }))).then((function() {
                                        q(), _.c.close()
                                    }))
                                }))
                            }
                        }, l("common.confirm")))
                    }), {
                        title: l("appdirectory.setting.lbl.selectmmbr"),
                        max: 100
                    }),
                    Q = function e(t) {
                        u.get("/admin/authority/templates/".concat(n, "/auth")).then((function(n) {
                            var a = n.data,
                                r = Object(me.b)(a, {
                                    hasMail: E.isPremium || E.isAdvanced || g.has("mail"),
                                    hasDrive: A.c && (E.isBasic || E.isPremium || E.isAdvanced || g.has("drive") || N.has(B.a.DRIVE))
                                }),
                                c = (null == a ? void 0 : a.mixed) && r.length > 0,
                                o = c ? " ".concat(l("serviceauth.mixed.mem.alert.chgtemplate")) : "",
                                u = Object(me.e)(a) ? l("serviceauth.changeauth.logout.desc") : l("serviceauth.changeauth.nologout.desc");
                            Object(_.c)({
                                title: l("serviceauth.mmbr.modifytemplate.confirm"),
                                description: u + o,
                                onCancel: _.c.close,
                                children: i.a.createElement("form", {
                                    id: "deletedServicesOption"
                                }, i.a.createElement("ul", {
                                    className: "chk_list"
                                }, null == r ? void 0 : r.map((function(e) {
                                    var t = e.service,
                                        n = e.description;
                                    return i.a.createElement("li", {
                                        key: t,
                                        className: "fm"
                                    }, i.a.createElement("input", {
                                        type: "checkbox",
                                        className: "lw_checkbox",
                                        id: "chk_del_".concat(t),
                                        name: t
                                    }), i.a.createElement("label", {
                                        htmlFor: "chk_del_".concat(t)
                                    }, n))
                                })))),
                                onConfirm: function() {
                                    if (c && document.forms.deletedServicesOption.querySelectorAll("input:checked").length !== r.length) return void Object(_.c)({
                                        title: l("serviceauth.mixedplan.alert.unchecked"),
                                        onConfirm: function() {
                                            return e(t)
                                        }
                                    });
                                    t()
                                }
                            })
                        }))
                    },
                    Z = function(e) {
                        p.push("#".concat(n, "/members/").concat(e.id), e)
                    };
                return i.a.createElement(i.a.Fragment, null, i.a.createElement(oe, {
                    title: t,
                    handleOnleave: o,
                    task: "0" !== n && i.a.createElement("button", {
                        type: "button",
                        className: "btn_point",
                        onClick: function() {
                            return J.open()
                        }
                    }, l("serviceauth.mmbr.btn.add")),
                    mobileTask: "0" !== n && i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return J.open()
                        }
                    }, l("serviceauth.mmbr.btn.add"))
                }), L && i.a.createElement(nn, {
                    handleClickSearchedItem: function(e) {
                        var t = e.templateId,
                            n = e.contactItem;
                        j({
                            currentTemplateId: t
                        }), F([n]), M(n.name), I(!1), Y(1)
                    },
                    handleBlurSearchInput: function() {
                        return I(!1)
                    }
                }), i.a.createElement("div", {
                    className: v()("tb_info_area", {
                        ui_freeplus: C("service")
                    })
                }, P ? i.a.createElement(i.a.Fragment, null, i.a.createElement("span", {
                    className: "text"
                }, P, i.a.createElement("em", {
                    className: "count"
                }, "1")), i.a.createElement("div", {
                    className: "task"
                }, i.a.createElement("button", {
                    type: "button",
                    className: "btn_search_reset",
                    onClick: function() {
                        M(""), Y(1), q()
                    }
                }, i.a.createElement("i", null, l("common.search"))))) : i.a.createElement(i.a.Fragment, null, i.a.createElement("span", {
                    className: "text"
                }, l("serviceauth.mmbr.total"), i.a.createElement("em", {
                    className: "count"
                }, H)), i.a.createElement("div", {
                    className: "task"
                }, i.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: function() {
                        return I(!0)
                    }
                }, i.a.createElement("i", null, l("common.search")))))), i.a.createElement("div", {
                    className: "lw_table tb_security_cols_head tb_service_member"
                }, i.a.createElement("div", {
                    className: "lw_tr thead"
                }, i.a.createElement("div", {
                    className: v()("lw_th profile", {
                        ui_freeplus: C("service")
                    })
                }, i.a.createElement("i", {
                    className: "blind"
                }, l("common.profile"))), i.a.createElement("div", {
                    className: v()("lw_th user", {
                        ui_freeplus: C("service")
                    })
                }, l("serviceauth.mmbr.name.lbl")), i.a.createElement("div", {
                    className: v()("lw_th team", {
                        ui_freeplus: C("service")
                    })
                }, l("serviceauth.mmbr.orgposition.lbl")), i.a.createElement("div", {
                    className: v()("lw_th authority", {
                        ui_freeplus: C("service")
                    })
                }, l("home.addboard.auth.authority")))), i.a.createElement("div", {
                    className: v()("lw_table_scroll ", {
                        ui_freeplus: C("service")
                    }),
                    ref: $
                }, 0 === (null == U ? void 0 : U.length) ? i.a.createElement(f.h, {
                    icon: "data",
                    title: l("serviceauth.mmbr.emptytxt.tit"),
                    desc: l("serviceauth.mmbr.emptytxt.desc")
                }) : i.a.createElement("div", {
                    className: "lw_table tb_security_cols tb_service_member"
                }, null == U ? void 0 : U.map((function(e) {
                    return i.a.createElement(zt, {
                        key: e.id,
                        user: e,
                        templateId: n,
                        handleClickDeleteBtn: z,
                        handleClickModifyBtn: Z,
                        disabled: (null == a ? void 0 : a.length) <= 1
                    })
                })))), H > 20 && !P && i.a.createElement($t.c, {
                    itemTotal: H,
                    itemMaxCountPerPage: 20,
                    page: D,
                    onChangePage: Y
                }))
            }

            function un(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return sn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? sn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function sn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            ln.propTypes = {
                title: L.a.string,
                templateId: L.a.string,
                templates: L.a.array,
                handleOnleave: L.a.func
            };
            var mn = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, i) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                dn = function(e) {
                    var t = e.templates,
                        n = void 0 === t ? [] : t,
                        o = e.handleOnleave,
                        l = e.reloadTemplates,
                        u = Object(c.a)().t,
                        m = Object(s.e)().ui.view,
                        d = X(),
                        f = d.currentTemplateId,
                        p = d.updatePageState,
                        b = x().isFreePlan,
                        h = F({
                            templates: n,
                            onConfirm: function(e) {
                                return mn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, l();
                                            case 2:
                                                p({
                                                    currentTab: a.AUTHORITY,
                                                    currentTemplateId: e,
                                                    isEditing: !1
                                                });
                                            case 3:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        }),
                        E = un(Object(r.useState)(!1), 2),
                        g = E[0],
                        O = E[1],
                        _ = Object(r.useRef)(null),
                        A = un(y.a.partition(n, (function(e) {
                            return "Y" === e.defaultTemplateYn
                        })), 2),
                        N = A[0],
                        S = A[1],
                        w = function() {
                            m === s.d.SMALL && p({
                                isTemplateListOpened: !1
                            })
                        };
                    return i.a.createElement("div", {
                        className: "authority_cover",
                        ref: _
                    }, i.a.createElement("div", {
                        className: "btn_cover"
                    }, i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn btn_add_authority",
                        onClick: h.open,
                        disabled: b("service")
                    }, u("serviceauth.btn.addtemplate"))), i.a.createElement("ul", {
                        className: "authority_list"
                    }, null == N ? void 0 : N.map((function(e) {
                        var t = e.templateName,
                            n = e.templateId;
                        return i.a.createElement("li", {
                            key: "".concat(n),
                            className: v()("item", {
                                selected: n === f
                            }),
                            onClick: function() {
                                return o((function() {
                                    p({
                                        currentTemplateId: n
                                    }), w()
                                }))
                            }
                        }, i.a.createElement("a", {
                            href: "#",
                            className: "authority_name",
                            onClick: Object(ce.a)()
                        }, t))
                    }))), i.a.createElement("ul", {
                        className: "authority_list"
                    }, null == S ? void 0 : S.map((function(e) {
                        var t = e.templateName,
                            a = e.templateId;
                        return i.a.createElement("li", {
                            key: "".concat(a, "_").concat(g ? "1" : "0"),
                            className: v()("item", {
                                selected: a === f
                            }),
                            onClick: function() {
                                return o((function() {
                                    p({
                                        currentTemplateId: a,
                                        isEditing: !1
                                    }), w()
                                }))
                            }
                        }, i.a.createElement("a", {
                            href: "#",
                            className: "authority_name",
                            onClick: Object(ce.a)()
                        }, t), i.a.createElement(ne, {
                            templates: n,
                            reloadTemplates: l,
                            templateId: a,
                            templateName: t,
                            listRef: _,
                            setForceUpdate: function() {
                                return O(!g)
                            }
                        }))
                    }))))
                };

            function fn(e) {
                return function(e) {
                    if (Array.isArray(e)) return hn(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || bn(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pn(e, t, n, a, r, i, c) {
                try {
                    var o = e[i](c),
                        l = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(l) : Promise.resolve(l).then(a, r)
            }

            function vn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || bn(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function bn(e, t) {
                if (e) {
                    if ("string" == typeof e) return hn(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? hn(e, t) : void 0
                }
            }

            function hn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function yn(e) {
                var t = e.title,
                    n = e.templateId,
                    a = e.templates,
                    o = e.handleOnleave,
                    l = Object(c.a)().t,
                    u = X().isChangeAuthorityPageOpened,
                    d = vn(Object(r.useState)([]), 2),
                    p = d[0],
                    b = d[1],
                    h = vn(Object(r.useState)([]), 2),
                    y = h[0],
                    E = h[1],
                    g = vn(Object(r.useState)(!1), 2),
                    N = g[0],
                    S = g[1],
                    w = Object(O.c)(),
                    j = Object(m.f)(),
                    C = Object(s.e)().data,
                    k = C.product,
                    L = C.services,
                    I = C.optionProducts,
                    T = x().isFreePlan,
                    P = "/admin/authority/templates",
                    M = "".concat(P, "/").concat(n, "/employments"),
                    R = function() {
                        w.get(M).then((function(e) {
                            var t = e.data;
                            return b(t)
                        })), w.get("/contact/adminapi/v1/user-types?sendAudit=false").then((function(e) {
                            var t = e.data;
                            return E(t)
                        }))
                    };
                Object(r.useEffect)((function() {
                    u || R()
                }), [n, u]);
                var D = function(e) {
                        return y.find((function(t) {
                            return t.id === Number(e)
                        }))
                    },
                    Y = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var a, r, i, c, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, w.get("".concat(P, "/0/auth"));
                                    case 2:
                                        return a = e.sent, r = a.data, e.next = 6, w.get("".concat(P, "/").concat(n, "/auth"));
                                    case 6:
                                        i = e.sent, c = i.data, o = Object(me.e)(r, c) ? l("serviceauth.emptp.changeauth.confirm.logout") : l("serviceauth.emptp.changeauth.confirm.nologout"), Object(_.c)({
                                            title: l("serviceauth.emptp.removeauth.confirm"),
                                            description: o,
                                            onCancel: _.c.close,
                                            onConfirm: function() {
                                                w.delete("".concat(M, "/").concat(t)).then((function() {
                                                    R()
                                                })), _.c.close()
                                            }
                                        });
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(a, r) {
                                var i = e.apply(t, n);

                                function c(e) {
                                    pn(i, a, r, c, o, "next", e)
                                }

                                function o(e) {
                                    pn(i, a, r, c, o, "throw", e)
                                }
                                c(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }(),
                    V = function e() {
                        var t = [],
                            n = function(e) {
                                var n = e.target,
                                    a = n.checked,
                                    r = n.value;
                                t = fn(t.filter((function(e) {
                                    return e !== r
                                }))), a && t.push(r)
                            };
                        Object(_.c)({
                            className: "ly_fadein ly_page ly_base_select ly_employment_type",
                            onCancel: _.c.close,
                            title: '<div class="tit_box">'.concat(l("serviceauth.emptp.add.lyrtit"), "</div>"),
                            children: i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                                className: "scroller",
                                style: {
                                    marginBottom: "10px"
                                }
                            }, i.a.createElement("ul", {
                                className: "check_list"
                            }, y.map((function(e) {
                                var t = e.id,
                                    a = e.name;
                                return i.a.createElement("li", {
                                    key: t
                                }, i.a.createElement("input", {
                                    type: "checkbox",
                                    className: "lw_checkbox",
                                    id: "employment_type_".concat(t),
                                    value: t,
                                    onChange: n
                                }), i.a.createElement("label", {
                                    htmlFor: "employment_type_".concat(t)
                                }, a))
                            })))), i.a.createElement("p", {
                                className: "lw_note"
                            }, l("serviceauth.emptp.add.desc1"), " ", i.a.createElement("a", {
                                href: "/member/job/user-types"
                            }, l("serviceauth.emptp.add.desc2")), " ", l("serviceauth.emptp.add.desc3")), i.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: _.c.close
                            }, l("common.close"))),
                            onConfirm: function() {
                                if (0 === t.length) return Object(_.c)({
                                    title: l("serviceauth.addemptp.alert"),
                                    onConfirm: e
                                });
                                U((function() {
                                    w.post(M, t).then((function() {
                                        R(), _.c.close()
                                    }))
                                }))
                            }
                        })
                    },
                    U = function e(t) {
                        w.get("/admin/authority/templates/".concat(n, "/auth")).then((function(n) {
                            var a = n.data,
                                r = Object(me.b)(a, {
                                    hasMail: k.isPremium || k.isAdvanced || L.has("mail"),
                                    hasDrive: A.c && (k.isBasic || k.isPremium || k.isAdvanced || L.has("drive") || I.has(B.a.DRIVE))
                                }),
                                c = (null == a ? void 0 : a.mixed) && r.length > 0,
                                o = c ? " ".concat(l("serviceauth.mixed.mem.alert.chgtemplate")) : "",
                                u = Object(me.e)(a) ? l("serviceauth.emptp.changeauth.confirm.logout") : l("serviceauth.emptp.changeauth.confirm.nologout");
                            Object(_.c)({
                                title: l("serviceauth.emptp.changeauth.confirm.tit"),
                                description: u + o,
                                onCancel: _.c.close,
                                children: i.a.createElement("form", {
                                    id: "deletedServicesOption"
                                }, i.a.createElement("ul", {
                                    className: "chk_list"
                                }, null == r ? void 0 : r.map((function(e) {
                                    var t = e.service,
                                        n = e.description;
                                    return i.a.createElement("li", {
                                        key: t,
                                        className: "fm"
                                    }, i.a.createElement("input", {
                                        type: "checkbox",
                                        className: "lw_checkbox",
                                        id: "chk_del_".concat(t),
                                        name: t
                                    }), i.a.createElement("label", {
                                        htmlFor: "chk_del_".concat(t)
                                    }, n))
                                })))),
                                onConfirm: function() {
                                    if (c && document.forms.deletedServicesOption.querySelectorAll("input:checked").length !== r.length) return void Object(_.c)({
                                        title: l("serviceauth.mixedplan.alert.unchecked"),
                                        onConfirm: function() {
                                            return e(t)
                                        }
                                    });
                                    t()
                                }
                            })
                        }))
                    };
                return i.a.createElement(i.a.Fragment, null, i.a.createElement(oe, {
                    title: t,
                    handleOnleave: o,
                    task: "0" !== n && i.a.createElement("button", {
                        type: "button",
                        className: "btn_point",
                        onClick: V
                    }, l("serviceauth.emptp.btn.add")),
                    mobileTask: "0" !== n && i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: V
                    }, l("serviceauth.emptp.btn.add"))
                }), i.a.createElement("div", {
                    className: "tb_info_area lw_th"
                }, i.a.createElement("span", {
                    className: "text"
                }, l("serviceauth.emptp.total.tit"), i.a.createElement("em", {
                    className: "count"
                }, null == p ? void 0 : p.length), i.a.createElement("div", {
                    className: "help_box"
                }, i.a.createElement("a", {
                    className: "ico_help",
                    onClick: function() {
                        return S(!N)
                    }
                }), N && i.a.createElement(Jt.a, {
                    onBlur: function() {
                        return S(!1)
                    },
                    className: "ly_tooltip"
                }, i.a.createElement("p", {
                    className: "msg",
                    dangerouslySetInnerHTML: {
                        __html: l("serviceauth.emptp.total.tooltip")
                    }
                }), i.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        return S(!1)
                    }
                }, i.a.createElement("i", {
                    className: "blind"
                }, l("common.tooltip.close"))))))), i.a.createElement("div", {
                    className: "lw_table tb_security_cols_head tb_service_employment"
                }, i.a.createElement("div", {
                    className: "lw_tr thead"
                }, i.a.createElement("div", {
                    className: v()("lw_th employment_type", {
                        ui_freeplus: T("service")
                    })
                }, l("serviceauth.emptp.tabtit")), i.a.createElement("div", {
                    className: v()("lw_th authority", {
                        ui_freeplus: T("service")
                    })
                }, l("home.addboard.auth.authority")))), i.a.createElement("div", {
                    className: v()("lw_table_scroll", {
                        ui_freeplus: T("service")
                    })
                }, p.length > 0 ? i.a.createElement("div", {
                    className: "lw_table tb_security_cols tb_service_employment"
                }, p.map((function(e) {
                    var t, r = e.employmentNo,
                        c = e.otherTemplateMemberCount;
                    return i.a.createElement("div", {
                        key: r,
                        className: "lw_tr"
                    }, i.a.createElement("div", {
                        className: "lw_td employment_type"
                    }, i.a.createElement("strong", null, null === (t = D(r)) || void 0 === t ? void 0 : t.name, c > 0 && i.a.createElement("span", {
                        className: "infor"
                    }, "(", i.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: l("serviceauth.emptp.exception.mem", {
                                n: "<em>" + c + "</em>",
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), ")"))), c > 0 && i.a.createElement("div", {
                        className: "lw_td limit_inquiry"
                    }, i.a.createElement("strong", {
                        className: "title"
                    }, i.a.createElement("span", {
                        dangerouslySetInnerHTML: {
                            __html: l("serviceauth.emptp.exception.mem", {
                                n: c,
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }))), i.a.createElement("div", {
                        className: "lw_td authority"
                    }, i.a.createElement("strong", {
                        className: "title"
                    }, l("home.addboard.auth.authority")), i.a.createElement("div", {
                        className: "task"
                    }, i.a.createElement("button", {
                        type: "button",
                        onClick: function() {
                            return function(e) {
                                j.push("#".concat(n, "/employments/").concat(e), D(e))
                            }(r)
                        },
                        disabled: a.length <= 1
                    }, l("common.change")), n > 0 && i.a.createElement(i.a.Fragment, null, i.a.createElement("span", {
                        className: "bar"
                    }), i.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return Y(r)
                        }
                    }, l("adminauth.removeauth.btn.remove"))))))
                }))) : i.a.createElement(f.h, {
                    icon: "data",
                    title: l("serviceauth.emptp.emptytxt.tit"),
                    desc: l("serviceauth.emptp.emptytxt.desc")
                })))
            }

            function En(e) {
                return function(e) {
                    if (Array.isArray(e)) return _n(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || On(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function gn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(n)).done) && (o.push(a.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || On(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function On(e, t) {
                if (e) {
                    if ("string" == typeof e) return _n(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _n(e, t) : void 0
                }
            }

            function _n(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            yn.propTypes = {
                title: L.a.string,
                templateId: L.a.string,
                templates: L.a.array,
                handleOnleave: L.a.func
            };
            var An = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, i) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                Nn = function() {
                    var e = Object(c.a)().t,
                        t = Object(s.e)().ui.view,
                        n = X(),
                        f = n.currentTab,
                        p = n.currentTemplateId,
                        v = n.isEditing,
                        b = n.isDataChanged,
                        h = n.updatePageState,
                        y = x().isFreePlan,
                        E = gn(Object(r.useState)(!1), 2),
                        g = E[0],
                        O = E[1],
                        _ = gn(Object(r.useState)({
                            cancelClicked: !1,
                            saveClicked: !1
                        }), 2),
                        A = _[0],
                        N = _[1],
                        S = gn(Object(r.useState)([]), 2),
                        w = S[0],
                        j = S[1],
                        C = function() {
                            return An(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            o.h.getServiceAuthorityTemplates().then((function(t) {
                                                var n = t.data.map((function(t) {
                                                    return "0" === t.templateId ? Object.assign(Object.assign({}, t), {
                                                        templateName: e("serviceauth.defaulttemplate.lbl")
                                                    }) : t
                                                }));
                                                j(n)
                                            }));
                                        case 1:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        k = Object(r.useCallback)((function(e) {
                            return An(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!b) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(d.a)();
                                        case 3:
                                            e(), h({
                                                isEditing: !1,
                                                isDataChanged: !1
                                            });
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }), [b]);
                    return Object(r.useEffect)((function() {
                        f !== a.AUTHORITY && h({
                            isEditing: !1
                        }), t === s.d.SMALL && v && f === a.AUTHORITY ? O(!0) : O(!1)
                    }), [f, t, v]), Object(r.useEffect)((function() {
                        C(), l.f.getUserTypes().then((function(e) {
                            var t = e.data;
                            h({
                                hasUserType: t.length > 0
                            })
                        }))
                    }), []), i.a.createElement(m.c, {
                        breadcrumbs: [{
                            label: e("gnb.security")
                        }],
                        banners: En(y("service") ? [u.b.BLOCK_FREE_PLAN] : [])
                    }, i.a.createElement(m.b, {
                        className: "security fix_layout",
                        title: e("serviceauth.pgtit"),
                        guide: "/adm-secsvc-qm",
                        onLeave: function(e) {
                            return An(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (f !== a.AUTHORITY || !b) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(d.a)();
                                        case 3:
                                            return t.abrupt("return", e());
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        task: g && i.a.createElement(i.a.Fragment, null, i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                return An(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (!b) {
                                                    e.next = 3;
                                                    break
                                                }
                                                return e.next = 3, Object(d.a)();
                                            case 3:
                                                N({
                                                    cancelClicked: !0,
                                                    saveClicked: !1
                                                }), O(!1), h({
                                                    isEditing: !1
                                                });
                                            case 6:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, e("common.cancel")), i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !b,
                            onClick: function() {
                                N({
                                    cancelClicked: !1,
                                    saveClicked: !0
                                })
                            }
                        }, e("common.save")))
                    }, w && i.a.createElement(ie, {
                        navigationItems: i.a.createElement(dn, {
                            templates: w,
                            reloadTemplates: C,
                            handleOnleave: k
                        })
                    }, function(e) {
                        var t, n = null === (t = null == w ? void 0 : w.find((function(e) {
                                return e.templateId === p
                            }))) || void 0 === t ? void 0 : t.templateName,
                            r = {
                                templateId: p,
                                templates: w,
                                title: n,
                                handleOnleave: k
                            };
                        switch (e) {
                            case a.AUTHORITY:
                                return i.a.createElement(St, Object.assign({}, r, {
                                    taskBtnInfo: A,
                                    reloadTemplates: C
                                }));
                            case a.USER_TYPE:
                                return i.a.createElement(yn, Object.assign({}, r));
                            case a.MEMBER:
                                return i.a.createElement(ln, Object.assign({}, r))
                        }
                    }(f))), i.a.createElement(m.e, {
                        hash: "#:currentTemplateId/:tabType/:id"
                    }, i.a.createElement(Kt, {
                        templates: w,
                        templateId: p
                    })))
                };
            t.default = function() {
                return i.a.createElement(z, null, i.a.createElement(Nn, null))
            }
        }
    }
]);
//# sourceMappingURL=1221.e09ae344b55df40d1100.js.map