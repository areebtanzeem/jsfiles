(window.webpackJsonp = window.webpackJsonp || []).push([
    [1219], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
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

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var r = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(a) {
                    var o = c(a, 2),
                        l = o[0],
                        s = o[1];
                    n(e[l], s) || (r = null != r ? r : {}, "object" === i(e[l]) && "object" === i(s) ? r[l] = u(e[l], t[l], n) : r[l] = s)
                })), r
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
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
            var d = {
                added: null,
                removed: null
            };
            var b = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    c = a[0],
                    l = a[1],
                    i = Object(r.useState)(d),
                    f = m(i, 2),
                    b = f[0],
                    p = f[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== s(e) || "object" !== s(c) ? e === c ? void p(d) : void p({
                            added: e,
                            removed: c
                        }) : void p({
                            added: u(c, e, t),
                            removed: u(e, c, t)
                        });
                        l(e)
                    }
                }), [e]);
                var v = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    l(t), p(d)
                };
                return [b, v, c]
            }
        },
        1722: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return y
            })), n.d(t, "a", (function() {
                return g
            })), n.d(t, "b", (function() {
                return w
            })), n.d(t, "d", (function() {
                return E
            })), n.d(t, "e", (function() {
                return k
            }));
            var r = n(0),
                a = n.n(r),
                o = n(12),
                c = n.n(o),
                l = n(139),
                i = ["id"];

            function u() {
                return (u = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function s(e) {
                return function(e) {
                    if (Array.isArray(e)) return d(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || f(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || f(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                if (e) {
                    if ("string" == typeof e) return d(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
                }
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var b = Object(r.createContext)({});

            function p(e, t, n) {
                var r = t[n];
                return e.some((function(e) {
                    return r === e[n]
                }))
            }

            function v(e, t) {
                return e.filter((function(e) {
                    return !t.current.has(e)
                }))
            }

            function y(e) {
                var t = e.list,
                    n = void 0 === t ? {} : t,
                    o = e.idName,
                    c = e.labelName,
                    l = e.children,
                    i = e.maxCount,
                    u = e.onChange,
                    f = e.onLimit,
                    d = m(Object(r.useState)([]), 2),
                    y = d[0],
                    h = d[1],
                    g = m(Object(r.useState)(null), 2),
                    w = g[0],
                    E = g[1],
                    k = Object(r.useRef)(new Set),
                    x = function(e) {
                        i < e.length ? f() : h(e)
                    };
                if (k.current) {
                    var O = k.current;
                    O.has(n) || (O.clear(), O.add(n))
                }
                return Object(r.useEffect)((function() {
                    var e = v(n, k);
                    e.length ? E(!!y.length && !e.some((function(e) {
                        return !p(y, e, o)
                    }))) : E(null)
                }), [n, y]), Object(r.useEffect)((function() {
                    u(y)
                }), [y]), a.a.createElement(b.Provider, {
                    value: {
                        selection: y,
                        idName: o,
                        labelName: c,
                        checkedAll: w,
                        toggleAll: function() {
                            var e = v(n, k),
                                t = y.filter((function(t) {
                                    var n = t[o];
                                    return !e.some((function(e) {
                                        return n === e[o]
                                    }))
                                }));
                            if (!w) {
                                var r = t.concat.apply(t, s(e)).length;
                                if (i < r) {
                                    var a = r - i;
                                    return f(), e.splice(e.length - a), t.unshift.apply(t, s(e)), void h(t)
                                }
                                t.unshift.apply(t, s(e)), x(t)
                            } else x(t)
                        },
                        toggle: function(e) {
                            var t = e[o],
                                n = y.findIndex((function(e) {
                                    return t === e[o]
                                })),
                                r = y.concat(); - 1 < n ? r.splice(n, 1) : k.current.has(e) || r.unshift(e), x(r)
                        },
                        isCheck: function(e) {
                            return p(y, e, o)
                        },
                        clearSelection: function() {
                            return h([])
                        },
                        enableItem: function(e) {
                            return k.current.delete(e)
                        },
                        disableItem: function(e) {
                            return k.current.add(e)
                        }
                    }
                }, l)
            }

            function h(e) {
                var t = e.id,
                    n = function(e, t) {
                        if (null == e) return {};
                        var n, r, a = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var r in e)
                                if ({}.hasOwnProperty.call(e, r)) {
                                    if (-1 !== t.indexOf(r)) continue;
                                    n[r] = e[r]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (r = 0; r < o.length; r++) n = o[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                        }
                        return a
                    }(e, i),
                    r = Object(l.a)().t;
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("input", u({
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: t
                }, n)), a.a.createElement("label", {
                    htmlFor: t
                }, a.a.createElement("span", {
                    className: "blind"
                }, r("common.select"))))
            }

            function g(e) {
                var t = e.id,
                    n = e.item,
                    o = e.disabled,
                    c = Object(r.useContext)(b),
                    l = c.selection,
                    i = c.idName,
                    u = c.toggle,
                    s = c.enableItem,
                    m = c.disableItem;
                return Object(r.useEffect)((function() {
                    o ? m(n) : s(n)
                }), [n, o]), a.a.createElement(h, {
                    id: t || "selection_check_".concat(n[i]),
                    checked: !o && p(l, n, i),
                    disabled: o,
                    onChange: function() {
                        return u(n)
                    }
                })
            }

            function w(e) {
                var t = e.id,
                    n = Object(r.useContext)(b),
                    o = n.checkedAll,
                    c = n.toggleAll;
                return a.a.createElement(h, {
                    id: t,
                    checked: !!o,
                    disabled: null === o,
                    onChange: function() {
                        return c()
                    }
                })
            }

            function E() {
                var e = Object(l.a)().t,
                    t = Object(r.useContext)(b),
                    n = t.selection,
                    o = t.idName,
                    c = t.labelName,
                    i = t.toggle,
                    u = t.clearSelection,
                    s = n.length;
                return s ? a.a.createElement("div", {
                    className: "selected_list_box",
                    style: {
                        display: "block"
                    }
                }, a.a.createElement("div", {
                    className: "count"
                }, a.a.createElement("span", null, e("mmbr.selected.status", {
                    N: s
                })), a.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: u
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("common.delete")))), a.a.createElement("ul", {
                    className: "selected_list"
                }, n.map((function(e) {
                    return a.a.createElement("li", {
                        key: e[o]
                    }, a.a.createElement("span", {
                        className: "item"
                    }, e[c]), a.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return i(e)
                        }
                    }, "삭제"))
                })))) : null
            }

            function k() {
                var e = Object(r.useContext)(b),
                    t = e.selection,
                    n = e.toggle,
                    a = e.isCheck,
                    o = e.clearSelection,
                    c = e.idName,
                    l = e.labelName;
                return {
                    selection: t,
                    clearSelection: o,
                    toggle: n,
                    isCheck: a,
                    selectionCount: t.length || 0,
                    idName: c,
                    labelName: l
                }
            }
            y.propTypes = {
                list: c.a.array.isRequired,
                idName: c.a.string.isRequired,
                labelName: c.a.string.isRequired,
                children: c.a.node,
                maxCount: c.a.number,
                onChange: c.a.func,
                onLimit: c.a.func
            }, y.defaultProps = {
                maxCount: 100,
                onChange: function() {},
                onLimit: function() {}
            }, h.propTypes = {
                id: c.a.string.isRequired
            }, g.propTypes = {
                id: c.a.string,
                item: c.a.object,
                disabled: c.a.bool
            }, g.defaultProps = {
                disabled: !1
            }, w.propTypes = {
                id: c.a.string
            }, w.defaultProps = {
                id: "selection_check_all"
            }
        },
        2050: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n(25);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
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
            var l = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function c(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        try {
                            i(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, l)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };
            t.a = function() {
                var e = o(Object(r.useState)([]), 2),
                    t = e[0],
                    c = e[1],
                    i = Object(r.useCallback)((function() {
                        return l(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r, o, c, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, n.e(1355).then(n.t.bind(null, 2277, 3));
                                    case 2:
                                        return t = e.sent, r = t.default, o = r.map((function(e) {
                                            return {
                                                label: e[0],
                                                isoCode: e[1],
                                                en_US: e[2],
                                                ko_KR: e[3],
                                                ja_JP: e[4],
                                                imgCode: e[7],
                                                imgSrc: "https://static.worksmobile.net/static/pwe/nworks/ico/ico_nation".concat(e[7], ".gif")
                                            }
                                        })), c = ["ko_KR", "ja_JP"].includes(a.a), l = o.map((function(e) {
                                            var t = "ko_KR" === a.a ? e.ko_KR : "ja_JP" === a.a ? e.ja_JP : e.en_US,
                                                n = t.toLowerCase();
                                            return c && (n += e.en_US.toLowerCase()), {
                                                name: t,
                                                key: "".concat(e.isoCode).concat(e.en_US),
                                                isoCode: e.isoCode,
                                                imgSrc: e.imgSrc,
                                                en_US: e.en_US,
                                                targetString: n
                                            }
                                        })), e.abrupt("return", l);
                                    case 8:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [a.a]);
                return Object(r.useEffect)((function() {
                    i().then((function(e) {
                        return c(e)
                    }))
                }), [i]), t
            }
        },
        2152: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                c = n.n(o),
                l = n(142),
                i = n(146),
                u = n(1746);
            t.a = function(e) {
                var t = e.countries,
                    n = e.selectedValue,
                    o = e.filterText,
                    s = e.onSelect,
                    m = e.cursor,
                    f = e.onChangeCursor,
                    d = e.onFocusItem,
                    b = e.onClickOutside,
                    p = e.style,
                    v = Object(l.d)((function(e) {
                        f(null), b(e)
                    })),
                    y = Object(r.useMemo)((function() {
                        if ("" === o) return t;
                        f(null);
                        var e = o.toLowerCase();
                        return t.filter((function(t) {
                            return t.targetString.includes(e)
                        }))
                    }), [t, o]);
                Object(r.useEffect)((function() {
                    null !== m && (m >= y.length ? f(0) : m < 0 ? f(y.length - 1) : (d(y[m]), Object(i.a)(v.current, m)))
                }), [m]);
                return 0 === y.length ? null : a.a.createElement("ul", {
                    className: "nation_list",
                    style: Object.assign({
                        display: "block"
                    }, null != p ? p : {}),
                    ref: v
                }, y.map((function(e, t) {
                    return a.a.createElement("li", {
                        key: e.key,
                        className: c()({
                            disabled: n.includes(e.isoCode),
                            focus: null !== m && t === m
                        }),
                        onClick: (r = e, function(e) {
                            e.stopPropagation(), s(r)
                        }),
                        onMouseOver: function() {
                            return f(t)
                        }
                    }, a.a.createElement("span", {
                        className: "nation"
                    }, a.a.createElement("img", {
                        src: e.imgSrc,
                        alt: e.name
                    }), a.a.createElement(u.a, {
                        keyword: null != o ? o : ""
                    }, e.name)));
                    var r
                })))
            }
        },
        2153: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return l
            }));
            var r, a = n(10),
                o = n(46),
                c = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                };
            ! function(e) {
                e.BLANK = "Enter the IP address or IP band", e.FORMAT = "Invalid IP format", e.PRIVATE_IP = "Enter the IP address or IP band that corresponds to the Global IP or NAT IP"
            }(r || (r = {}));
            var l = function(e, t) {
                return c(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                    var c, l, i, u, s;
                    return regeneratorRuntime.wrap((function(n) {
                        for (;;) switch (n.prev = n.next) {
                            case 0:
                                if (n.prev = 0, !t.includes(e)) {
                                    n.next = 3;
                                    break
                                }
                                return n.abrupt("return", {
                                    title: a.a.t("networksecurity.restrictip.input.ertxt.overlap")
                                });
                            case 3:
                                return n.next = 5, o.h.validateNetworkSecurityIp(e);
                            case 5:
                                return n.abrupt("return", void 0);
                            case 8:
                                if (n.prev = 8, n.t0 = n.catch(0), i = null !== (l = null === (c = n.t0.response) || void 0 === c ? void 0 : c.data) && void 0 !== l ? l : {}, u = i.code, s = i.message, "BAD_REQUEST" !== u) {
                                    n.next = 18;
                                    break
                                }
                                if (s !== r.BLANK) {
                                    n.next = 14;
                                    break
                                }
                                return n.abrupt("return", {
                                    title: a.a.t("networksecurity.restrictip.input.ertxt.none")
                                });
                            case 14:
                                if (s !== r.FORMAT) {
                                    n.next = 16;
                                    break
                                }
                                return n.abrupt("return", {
                                    title: a.a.t("networksecurity.restrictip.input.ertxt.incorrect")
                                });
                            case 16:
                                if (s !== r.PRIVATE_IP) {
                                    n.next = 18;
                                    break
                                }
                                return n.abrupt("return", {
                                    title: a.a.t("networksecurity.restrictip.input.ertxt.official")
                                });
                            case 18:
                                return n.abrupt("return", {
                                    title: a.a.t("default.error.msg"),
                                    description: "code: ".concat(u, ", message: ").concat(s)
                                });
                            case 19:
                            case "end":
                                return n.stop()
                        }
                    }), n, null, [
                        [0, 8]
                    ])
                })))
            }
        },
        2605: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return oe
            }));
            var r = n(0),
                a = n.n(r),
                o = n(214),
                c = n(21),
                l = n.n(c),
                i = n(139),
                u = n(1699),
                s = n(44),
                m = n(1702),
                f = n(6),
                d = n(175),
                b = n(1693),
                p = n(84),
                v = n(216),
                y = n(1697),
                h = n(147),
                g = n(1698),
                w = n(2152),
                E = n(2050);

            function k(e) {
                return function(e) {
                    if (Array.isArray(e)) return j(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || O(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || O(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, t) {
                if (e) {
                    if ("string" == typeof e) return j(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? j(e, t) : void 0
                }
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var N = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        c = Object(i.a)().t,
                        l = Object(E.a)(),
                        u = x(Object(r.useState)(""), 2),
                        m = u[0],
                        f = u[1],
                        d = x(Object(r.useState)(!1), 2),
                        b = d[0],
                        p = d[1],
                        v = x(Object(r.useState)(null), 2),
                        y = v[0],
                        h = v[1],
                        g = Object(r.useRef)(),
                        O = Object(r.useRef)(null),
                        j = Object(r.useMemo)((function() {
                            var e;
                            return null === (e = l.find((function(e) {
                                return e.name === m
                            }))) || void 0 === e ? void 0 : e.isoCode
                        }), [m]),
                        N = function(e) {
                            var r;
                            if (t.length >= 100) Object(s.a)({
                                title: c("networksecurity.overseas.login.block.alert1")
                            });
                            else if ("" !== e && !t.includes(e)) {
                                var a = [e].concat(k(t));
                                n(a), p(!1), f(""), h(null), null === (r = O.current) || void 0 === r || r.blur()
                            }
                        },
                        _ = function(e) {
                            return function() {
                                var r = t.filter((function(t) {
                                    return t !== e
                                }));
                                n(r)
                            }
                        };
                    return a.a.createElement("div", {
                        className: "whitelist"
                    }, a.a.createElement("div", {
                        className: "subtitle"
                    }, c("networksecurity.login.blocking.exempt.lbl"), a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, c("networksecurity.login.blocking.exempt.tooltip")))), a.a.createElement("div", {
                        className: "task"
                    }, a.a.createElement(o.j, {
                        value: m,
                        placeholder: c("networksecurity.login.blocking.exempt.plhd"),
                        ref: O,
                        onKeyDown: function(e) {
                            var t, n;
                            if (b || p(!0), "ArrowDown" !== e.key)
                                if ("ArrowUp" !== e.key) "Enter" === e.key && (N(null != j ? j : ""), null !== y && f(null !== (n = null === (t = g.current) || void 0 === t ? void 0 : t.name) && void 0 !== n ? n : ""));
                                else {
                                    if (null === y) return;
                                    h(y - 1)
                                }
                            else h(null === y ? 0 : y + 1)
                        },
                        onChange: function(e) {
                            return f(e.target.value)
                        },
                        onFocus: function() {
                            return p(!0)
                        }
                    }, a.a.createElement(o.d, {
                        label: c("common.add"),
                        disabled: !j,
                        onClick: function() {
                            j && N(j)
                        }
                    })), b && a.a.createElement(w.a, {
                        countries: l,
                        selectedValue: t,
                        filterText: m,
                        onSelect: function(e) {
                            f(e.name), p(!1), h(null)
                        },
                        cursor: y,
                        onChangeCursor: function(e) {
                            return h(e)
                        },
                        onFocusItem: function(e) {
                            g.current = e
                        },
                        onClickOutside: function(e) {
                            e.target !== O.current && (e.stopPropagation(), p(!1))
                        }
                    })), a.a.createElement("ul", {
                        className: "added_nation"
                    }, t.map((function(e) {
                        var t = l.find((function(t) {
                            return t.isoCode === e
                        }));
                        if (t) {
                            var n = t.name,
                                r = t.imgSrc,
                                o = t.isoCode,
                                i = t.key;
                            return a.a.createElement("li", {
                                key: i,
                                className: "item",
                                onClick: function(e) {
                                    return e.stopPropagation()
                                }
                            }, a.a.createElement("span", {
                                className: "nation"
                            }, a.a.createElement("img", {
                                src: r,
                                alt: n
                            }), " ", n), a.a.createElement("button", {
                                type: "button",
                                className: "btn_delete",
                                onClick: _(o)
                            }, a.a.createElement("i", {
                                className: "blind"
                            }, c("common.delete"))))
                        }
                    }))))
                },
                _ = n(1731),
                S = n(1703),
                C = n(1727),
                A = n(1722),
                I = n(141),
                P = n(28),
                R = n(15),
                T = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                U = function(e) {
                    var t = e.data,
                        n = e.onDelete,
                        c = e.reloadData,
                        u = Object(i.a)().t,
                        s = Object(R.e)().ui.view,
                        m = Object(A.e)(),
                        f = m.selectionCount,
                        d = m.clearSelection,
                        b = m.isCheck,
                        p = m.selection,
                        v = Object(r.useRef)(null),
                        y = function() {
                            setTimeout((function() {
                                c()
                            }), 500)
                        },
                        h = Object(S.e)((function() {
                            return a.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    h.close(), y()
                                }
                            }, u("common.close"))
                        }));
                    return Object(r.useEffect)((function() {
                        if (R.d.SMALL === s) document.querySelector(".fix_layout").scrollTop = 0;
                        else {
                            var e = v.current;
                            e && (e.scrollTop = 0)
                        }
                    }), [null == t ? void 0 : t.users]), a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "security_view"
                    }, a.a.createElement("div", {
                        className: l()("tb_wrap", {
                            edit_mode: !!f
                        })
                    }, !!f && a.a.createElement("div", {
                        className: "tb_edit_area",
                        style: {
                            display: "block"
                        }
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return T(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, n(p.map((function(e) {
                                                return {
                                                    userIdNo: String(e.id),
                                                    name: e.name,
                                                    email: e.accountId
                                                }
                                            })));
                                        case 2:
                                            d();
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, u("mobilesecurity.mdmexcpt.tblaction.delete"))), a.a.createElement("div", {
                        className: "tb_info_area"
                    }, a.a.createElement("span", {
                        className: "chk"
                    }, a.a.createElement(A.b, {
                        id: "excluded-users"
                    })), a.a.createElement("span", {
                        className: "text"
                    }, u("networksecurity.ipexception.mmbrlist.lbl"), " ", a.a.createElement("em", {
                        className: "count"
                    }, null == t ? void 0 : t.totalUsers))), a.a.createElement("div", {
                        className: "lw_table tb_security_cols_head tb_except_member"
                    }, a.a.createElement("div", {
                        className: "lw_tr thead"
                    }, a.a.createElement("div", {
                        className: "lw_th chk"
                    }, a.a.createElement("span", {
                        className: "chk_all"
                    }, a.a.createElement(A.b, {
                        id: "excluded-users"
                    }))), a.a.createElement("div", {
                        className: "lw_th profile"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, u("common.profile"))), a.a.createElement("div", {
                        className: "lw_th user"
                    }, u("networksecurity.ipexception.name.lbl")), a.a.createElement("div", {
                        className: "lw_th team"
                    }, u("networksecurity.ipexception.team.lbl")), a.a.createElement("div", {
                        className: "lw_th manage"
                    }, u("networksecurity.ipexception.manage.lbl")))), a.a.createElement("div", {
                        ref: v,
                        className: "lw_table_scroll"
                    }, !!(null == t ? void 0 : t.users) && !!(null == t ? void 0 : t.users.length) && a.a.createElement("div", {
                        className: "lw_table tb_security_cols tb_except_member"
                    }, t.users.map((function(e) {
                        var t = e.status === I.e.RESIGN;
                        return a.a.createElement("div", {
                            key: e.id,
                            className: l()("lw_tr", {
                                selected: b(e),
                                removed: t
                            })
                        }, a.a.createElement("div", {
                            className: "lw_td chk"
                        }, a.a.createElement(A.a, {
                            item: e
                        })), a.a.createElement("div", {
                            className: "lw_td profile"
                        }, a.a.createElement("span", {
                            className: "thumb_cover"
                        }, a.a.createElement("img", {
                            src: e.photoUrl || P.d,
                            alt: "profile"
                        }))), a.a.createElement("div", {
                            className: "lw_td user"
                        }, a.a.createElement(o.b, {
                            onClick: function() {
                                h.open({
                                    id: e.id,
                                    onDelete: y
                                })
                            }
                        }, a.a.createElement("strong", {
                            className: "name"
                        }, e.name, a.a.createElement("span", {
                            className: "en_name"
                        }, e.i18nName), t && a.a.createElement("span", {
                            className: "label_remove"
                        }, "(", u("common.mmbr.remove"), ")")), a.a.createElement("span", {
                            className: "email"
                        }, e.accountId))), a.a.createElement("div", {
                            className: "lw_td team"
                        }, a.a.createElement("span", {
                            className: "team_name"
                        }, e.orgUnitName, e.positionName && " / ".concat(e.positionName))), a.a.createElement("div", {
                            className: "lw_td manage"
                        }, a.a.createElement("div", {
                            className: "task"
                        }, a.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            disabled: !!f,
                            onClick: function() {
                                n([{
                                    userIdNo: String(e.id),
                                    name: e.name,
                                    email: e.accountId
                                }])
                            }
                        }, u("mobilesecurity.mdmexcpt.tblaction.delete")))))
                    }))), !!(null == t ? void 0 : t.isEmpty) && a.a.createElement(o.h, {
                        icon: "data",
                        title: u("networksecurity.emptyp.nommbr.tit"),
                        desc: u("networksecurity.emptyp.nommbr.desc")
                    })), a.a.createElement(A.d, null))))
                };

            function L(e) {
                return function(e) {
                    if (Array.isArray(e)) return F(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return F(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? F(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var M = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                D = function(e) {
                    return M(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var n, r, a, o;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.next = 2, _.b.getExcluededUsers(e, 20);
                                case 2:
                                    if (n = t.sent, r = n.content, a = [], !(r.length > 0)) {
                                        t.next = 10;
                                        break
                                    }
                                    return t.next = 8, I.f.getUsersInfo({
                                        userIds: r,
                                        excludeAwaitingUser: !1,
                                        excludeResignedUser: !1
                                    });
                                case 8:
                                    o = t.sent, a = r.reduce((function(e, t) {
                                        var n = o.find((function(e) {
                                            return String(e.id) === t
                                        }));
                                        return n ? [].concat(L(e), [n]) : e
                                    }), []);
                                case 10:
                                    return t.abrupt("return", {
                                        users: a,
                                        isFirst: n.first,
                                        isLast: n.last,
                                        isEmpty: n.empty,
                                        totalPages: n.totalPages,
                                        totalUsers: n.totalElements
                                    });
                                case 11:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })))
                };

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return K(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? K(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var q = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                B = function() {
                    var e, t = Object(i.a)().t,
                        n = $(Object(r.useState)(), 2),
                        o = n[0],
                        c = n[1],
                        l = $(Object(r.useState)(1), 2),
                        u = l[0],
                        m = l[1],
                        f = Object(S.g)((function(e) {
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    return q(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (!e.hasSelected) {
                                                        t.next = 3;
                                                        break
                                                    }
                                                    return t.next = 3, Object(g.a)();
                                                case 3:
                                                    f.close();
                                                case 4:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }
                            }, t("common.cancel")), a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    ! function(e) {
                                        q(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                            return regeneratorRuntime.wrap((function(t) {
                                                for (;;) switch (t.prev = t.next) {
                                                    case 0:
                                                        return d.a.show(), t.next = 3, _.b.addExcluededUsers(e);
                                                    case 3:
                                                        return t.next = 5, p(u);
                                                    case 5:
                                                    case "end":
                                                        return t.stop()
                                                }
                                            }), t)
                                        })))
                                    }(e.selectedItems.map((function(e) {
                                        return {
                                            userIdNo: e.id,
                                            name: e.name,
                                            email: e.accountId
                                        }
                                    }))), f.close()
                                }
                            }, t("common.confirm")))
                        }), {
                            max: 100
                        }),
                        p = function(e) {
                            return q(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.abrupt("return", D(e).then((function(e) {
                                                c(e), d.a.hide()
                                            })));
                                        case 1:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        };
                    Object(r.useEffect)((function() {
                        u < 1 ? m(1) : p(u)
                    }), [u]);
                    var v = function() {
                        m(0)
                    };
                    return a.a.createElement(A.c, {
                        list: null !== (e = null == o ? void 0 : o.users) && void 0 !== e ? e : [],
                        idName: "id",
                        labelName: "name",
                        onLimit: function() {
                            return Object(s.a)({
                                title: t("userselection.alert.max.people", {
                                    max: 100
                                })
                            })
                        }
                    }, a.a.createElement(b.d, {
                        className: "security fix_layout",
                        title: t("networksecurity.ipexception.header"),
                        task: a.a.createElement("button", {
                            type: "button",
                            className: "btn_add",
                            onClick: function() {
                                f.open()
                            }
                        }, t("networksecurity.ipexception.addmmbr.lbl"))
                    }, a.a.createElement(U, {
                        data: o,
                        onDelete: function(e) {
                            return q(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.next = 2, Object(s.c)((function(e, n) {
                                                return {
                                                    title: t("networksecurity.ipexception.deletealert.tit"),
                                                    description: t("networksecurity.ipexception.deletealert.desc"),
                                                    checks: [t("networksecurity.ipexception.deletealert.checkbox")],
                                                    onConfirm: e,
                                                    onCancel: n
                                                }
                                            }));
                                        case 2:
                                            return d.a.show(), n.next = 5, _.b.removeExcluededUsers(e);
                                        case 5:
                                            v(), Object(y.a)(t("common.toast.saved"));
                                        case 7:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        },
                        reloadData: v
                    }), !!o && !!o.totalUsers && a.a.createElement(C.c, {
                        itemTotal: o.totalUsers,
                        itemMaxCountPerPage: 20,
                        page: u,
                        onChangePage: function(e) {
                            return m(e)
                        }
                    })))
                },
                J = n(46);

            function V(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return G(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? G(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function G(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var H = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                z = function(e, t, n) {
                    return H(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                        var a;
                        return regeneratorRuntime.wrap((function(r) {
                            for (;;) switch (r.prev = r.next) {
                                case 0:
                                    a = e.allowsAllIP && e.blocksOverseas, Promise.all([J.h.setNetworkSecurity({
                                        allowedFromAllIp: e.allowsAllIP,
                                        ips: e.allowedIPs,
                                        exceptionCountry: e.blockingExceptionCountries.map((function(e) {
                                            var t, r;
                                            return null !== (r = null === (t = n.find((function(t) {
                                                return t.isoCode === e
                                            }))) || void 0 === t ? void 0 : t.en_US) && void 0 !== r ? r : e
                                        })),
                                        countryLoginRestriction: a
                                    }), _.b.changeBlockOverseas({
                                        isOn: a,
                                        exceptionCountryListToAdd: e.blockingExceptionCountries.filter((function(e) {
                                            return !t.blockingExceptionCountries.includes(e)
                                        })),
                                        exceptionCountryListToRemove: t.blockingExceptionCountries.filter((function(t) {
                                            return !e.blockingExceptionCountries.includes(t)
                                        }))
                                    })]);
                                case 2:
                                case "end":
                                    return r.stop()
                            }
                        }), r)
                    })))
                },
                Q = n(1708),
                W = {
                    network: {
                        type: Q.d.ALL_FREE
                    }
                },
                X = function() {
                    return Object(Q.e)({
                        freePlanInfo: W
                    })
                },
                Y = n(2153);

            function Z(e) {
                return function(e) {
                    if (Array.isArray(e)) return ne(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || te(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || te(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function te(e, t) {
                if (e) {
                    if ("string" == typeof e) return ne(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ne(e, t) : void 0
                }
            }

            function ne(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var re = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                ae = f.a.GUIDE_DOCS_URL;

            function oe() {
                var e = this,
                    t = Object(i.a)().t,
                    n = X().isFreePlan,
                    c = ee(Object(v.d)(void 0), 3),
                    f = c[0],
                    w = c[1],
                    k = c[2],
                    x = ee(Object(m.a)(f), 3),
                    O = x[0],
                    j = x[1],
                    S = x[2],
                    C = !(!O.added && !O.removed),
                    A = ee(Object(r.useState)(""), 2),
                    I = A[0],
                    P = A[1],
                    R = ee(Object(r.useState)(!1), 2),
                    T = R[0],
                    U = R[1],
                    L = Object(E.a)(),
                    F = Object(b.f)(),
                    M = ee(Object(r.useState)(0), 2),
                    D = M[0],
                    $ = M[1],
                    K = function() {
                        return _.b.getTotalExcludedUsers().then($)
                    },
                    q = Object(r.useRef)(!1);
                Object(r.useEffect)((function() {
                    "" === F.location.hash && K()
                }), [F.location.hash]), Object(r.useEffect)((function() {
                    H(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, n, r, a;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, Promise.all([J.h.getNetworkSecurity(), _.b.getBlockOverseas()]);
                                case 2:
                                    return t = e.sent, n = V(t, 2), r = n[0], a = n[1], e.abrupt("return", {
                                        allowsAllIP: r.allowedFromAllIp,
                                        allowedIPs: r.ips,
                                        blocksOverseas: a.isOn,
                                        blockingExceptionCountries: a.exceptionCountryList
                                    });
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    }))).then((function(e) {
                        return k(e)
                    }))
                }), []);
                return a.a.createElement(b.c, {
                    breadcrumbs: [{
                        label: t("gnb.security")
                    }],
                    banners: Z(n("network") ? [u.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(b.b, {
                    className: "security",
                    bodyClassName: l()({
                        ui_freeplus: n("network")
                    }),
                    taskClassName: l()({
                        ui_freeplus: n("network")
                    }),
                    title: t("lnb.security.network"),
                    guide: "/adm-secnetwork-qm",
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        disabled: !C,
                        onClick: function() {
                            return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Object(g.a)();
                                        case 2:
                                            k(S), P(""), U(!1);
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, t("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        disabled: !C || !(null == f ? void 0 : f.allowsAllIP) && 0 === (null == f ? void 0 : f.allowedIPs.length),
                        onClick: function() {
                            return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (f && S) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            if (!f.allowsAllIP || !f.blocksOverseas || 0 !== f.blockingExceptionCountries.length) {
                                                e.next = 5;
                                                break
                                            }
                                            return Object(s.a)({
                                                title: t("networksecurity.overseas.login.block.alert2")
                                            }), e.abrupt("return");
                                        case 5:
                                            if (n = !1, !f.allowsAllIP || !f.blocksOverseas || S.blocksOverseas) {
                                                e.next = 10;
                                                break
                                            }
                                            return n = !0, e.next = 10, Object(s.a)((function(e, n) {
                                                return {
                                                    title: t("networksecurity.overseas.login.block.alert.tit"),
                                                    description: [t("networksecurity.overseas.login.block.alert.desc"), t("common.alert.desc.servicenoti")],
                                                    onConfirm: e,
                                                    onCancel: n
                                                }
                                            }));
                                        case 10:
                                            if (f.allowsAllIP || !S.allowsAllIP && !S.allowedIPs.some((function(e) {
                                                    return !f.allowedIPs.includes(e)
                                                }))) {
                                                e.next = 14;
                                                break
                                            }
                                            return n = !0, e.next = 14, Object(s.a)((function(e, n) {
                                                return {
                                                    title: t("networksecurity.restrictip.alert.tit"),
                                                    description: t("networksecurity.restrictip.alert.desc"),
                                                    onConfirm: e,
                                                    onCancel: n
                                                }
                                            }));
                                        case 14:
                                            if (n) {
                                                e.next = 17;
                                                break
                                            }
                                            return e.next = 17, Object(s.c)((function(e, n) {
                                                return {
                                                    title: t("common.alert.confirmsave.tit"),
                                                    description: t("common.alert.confirmsave.desc.five"),
                                                    onConfirm: e,
                                                    onCancel: n
                                                }
                                            }));
                                        case 17:
                                            return e.prev = 17, d.a.show(), e.next = 21, z(f, S, L).catch((function(e) {
                                                if (200 !== e.response.status) throw new Error(t("default.error.msg2"))
                                            }));
                                        case 21:
                                            if (f.allowsAllIP) {
                                                e.next = 26;
                                                break
                                            }
                                            return e.next = 24, Object(h.a)(1e3);
                                        case 24:
                                            return e.next = 26, K();
                                        case 26:
                                            Object(y.a)(t("common.toast.saved")), j(f), U(!1), e.next = 35;
                                            break;
                                        case 31:
                                            e.prev = 31, e.t0 = e.catch(17), r = e.t0.message, Object(s.c)({
                                                title: r,
                                                onConfirm: s.c.close
                                            });
                                        case 35:
                                            return e.prev = 35, d.a.hide(), e.finish(35);
                                        case 38:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [17, 31, 35, 38]
                                ])
                            })))
                        }
                    }, t("common.save"))),
                    onLeave: function(t, n) {
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!C || window.location.pathname === n.pathname && "#excluded-users" === n.hash || q.current) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(g.a)();
                                    case 3:
                                        return q.current = !1, e.abrupt("return", t());
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, f && a.a.createElement("div", {
                    className: "lw_table tb_security"
                }, a.a.createElement("div", {
                    className: l()("lw_tr", {
                        expanded: T
                    }),
                    onClick: function(e) {
                        var t = e.target;
                        if (t instanceof HTMLElement && function e(t, n) {
                                var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function() {
                                    return !0
                                };
                                return t && r(t) ? n(t) ? t : e(t.parentElement, n, r) : null
                            }(t, (function(e) {
                                return !!e.dataset.lwdsAtom
                            }), (function(t) {
                                return t !== e.currentTarget
                            }))) return;
                        t instanceof HTMLElement && t.dataset.lwdsAtom || U((function(e) {
                            return !e
                        }))
                    }
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, t("networksecurity.restrictip.lbl")), a.a.createElement("div", {
                    className: "lw_td"
                }, f.allowsAllIP ? a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                    className: "status"
                }, t("networksecurity.restrictip.opn.all")), f.blocksOverseas && !!f.blockingExceptionCountries.length && a.a.createElement("div", {
                    className: "sub_status"
                }, a.a.createElement("ul", {
                    className: "ip_list"
                }, t("networksecurity.overseas.login.block.view.status", {
                    N: f.blockingExceptionCountries.map((function(e) {
                        var t;
                        return null === (t = L.find((function(t) {
                            return t.isoCode === e
                        }))) || void 0 === t ? void 0 : t.name
                    })).join(", ")
                })))) : a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                    className: "status"
                }, t("networksecurity.restrictip.opn.specific")), !(null == S ? void 0 : S.allowsAllIP) && a.a.createElement("div", {
                    className: "status"
                }, a.a.createElement(o.d, {
                    label: a.a.createElement(a.a.Fragment, null, t("networksecurity.restrictip.lbl.exceptmanage"), " ", a.a.createElement("em", {
                        className: "positive"
                    }, D)),
                    size: "medium",
                    onClick: function() {
                        return F.push("#excluded-users")
                    }
                })), a.a.createElement("div", {
                    className: "sub_status"
                }, a.a.createElement("ul", {
                    className: "ip_list"
                }, f.allowedIPs.map((function(e) {
                    return a.a.createElement("li", {
                        key: e
                    }, e)
                }))))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function(e) {
                        e.stopPropagation(), U((function(e) {
                            return !e
                        }))
                    }
                }, t("common.opn.fold")), a.a.createElement("div", {
                    className: "option_box"
                }, a.a.createElement("div", {
                    className: "radio"
                }, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    name: "ip_rule",
                    id: "ip_rule_radio1",
                    checked: f.allowsAllIP,
                    onChange: function() {
                        return w({
                            allowsAllIP: !0
                        })
                    }
                }), a.a.createElement("label", {
                    htmlFor: "ip_rule_radio1"
                }, t("networksecurity.restrictip.opn.all"))), f.allowsAllIP && a.a.createElement("div", {
                    className: "block_overseas_login"
                }, a.a.createElement("div", {
                    className: "subtitle"
                }, t("networksecurity.overseas.login.block.lbl")), a.a.createElement(o.r, {
                    label: "toggle button",
                    checked: f.blocksOverseas,
                    onChange: function() {
                        return w({
                            blocksOverseas: !f.blocksOverseas
                        })
                    }
                }), a.a.createElement("ul", {
                    className: "lw_note_list"
                }, a.a.createElement("li", null, t("networksecurity.overseas.login.block.status.1")), a.a.createElement("li", null, t("networksecurity.overseas.login.block.status.2")), a.a.createElement("li", null, t("networksecurity.overseas.login.block.status.3"))), f.blocksOverseas && a.a.createElement(N, {
                    value: f.blockingExceptionCountries,
                    onChange: function(e) {
                        return w({
                            blockingExceptionCountries: e
                        })
                    }
                })), a.a.createElement("div", {
                    className: "radio"
                }, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    name: "ip_rule",
                    id: "ip_rule_radio2",
                    checked: !f.allowsAllIP,
                    onChange: function() {
                        return w({
                            allowsAllIP: !1
                        })
                    }
                }), a.a.createElement("label", {
                    htmlFor: "ip_rule_radio2"
                }, t("networksecurity.restrictip.opn.specific"))), !f.allowsAllIP && a.a.createElement("div", {
                    className: "ip_box"
                }, a.a.createElement("ul", {
                    className: "lw_note_list"
                }, a.a.createElement("li", null, t("networksecurity.restrictip.desc1"), " ", a.a.createElement(p.a, {
                    href: "".concat(ae, "/adm-secnetwork-ip-detail"),
                    className: "link"
                }, t("networksecurity.restrictip.desc.link"))), a.a.createElement("li", null, t("networksecurity.restrictip.desc2")), a.a.createElement("li", null, t("networksecurity.restrictip.desc4"))), a.a.createElement("div", {
                    className: "task"
                }, a.a.createElement("span", {
                    className: "input_wrap"
                }, a.a.createElement("label", {
                    className: "blind",
                    htmlFor: "ip_inp"
                }, t("networksecurity.restrictip.input.plhd")), a.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "ip_inp",
                    placeholder: t("networksecurity.restrictip.input.plhd"),
                    value: I,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        P(t.value)
                    },
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                })), a.a.createElement("button", {
                    type: "button",
                    className: "btn_add",
                    onClick: function(t) {
                        return re(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (t.stopPropagation(), f) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 3:
                                        return e.next = 5, Object(Y.a)(I, f.allowedIPs);
                                    case 5:
                                        if (!(n = e.sent)) {
                                            e.next = 9;
                                            break
                                        }
                                        return Object(s.c)(Object.assign(Object.assign({}, n), {
                                            onConfirm: s.c.close
                                        })), e.abrupt("return");
                                    case 9:
                                        w({
                                            allowedIPs: f.allowedIPs.concat(I)
                                        }), P("");
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    disabled: !I
                }, t("common.add"))), a.a.createElement("ul", {
                    className: "added_ip_list"
                }, f.allowedIPs.map((function(e) {
                    return a.a.createElement("li", {
                        key: e,
                        className: "item"
                    }, e, a.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function(t) {
                            return function(e, t) {
                                e.stopPropagation(), f && w({
                                    allowedIPs: f.allowedIPs.filter((function(e) {
                                        return e !== t
                                    }))
                                })
                            }(t, e)
                        }
                    }, t("common.delete")))
                }))))))))), a.a.createElement(b.e, {
                    hash: "#excluded-users",
                    onBack: function() {
                        q.current = !0, F.push(F.location.pathname)
                    }
                }, a.a.createElement(B, null)))
            }
        }
    }
]);
//# sourceMappingURL=1219.8fc9f95cb6c328bae6fd.js.map