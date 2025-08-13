(window.webpackJsonp = window.webpackJsonp || []).push([
    [1273], {
        1712: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var a = n(0),
                r = n(7),
                o = n.n(r),
                l = n(1696),
                c = n(175);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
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
                        if ("object" != i(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != i(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == i(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function d(e) {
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
                    i = Object(l.c)(r),
                    u = Object(a.useState)(null),
                    m = f(u, 2),
                    b = m[0],
                    d = m[1],
                    p = Object(a.useState)(null),
                    y = f(p, 2),
                    h = y[0],
                    v = y[1],
                    g = Object(a.useRef)(b),
                    E = Object(a.useRef)(b),
                    N = Object(a.useRef)(e),
                    O = Object(a.useRef)(n),
                    w = Object(a.useRef)(t);
                Object(a.useLayoutEffect)((function() {
                    r.disableInitialLoad || _()
                }), []), Object(a.useEffect)((function() {
                    E.current = b
                }), [b]);
                var S = function(e) {
                        if (o.a.isString(e)) return i.get(e);
                        if (o.a.isPlainObject(e)) return i(e);
                        if (o.a.isFunction(e)) return Promise.resolve(e());
                        if (Array.isArray(e)) {
                            var t = e.map((function(e) {
                                if (o.a.isString(e)) return i.get(e);
                                if (o.a.isPlainObject(e)) return i(e);
                                if (o.a.isFunction(e)) return Promise.resolve(e());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(t)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    _ = function(e, t, n) {
                        return e && (N.current = e), t && (w.current = t), n && (O.current = n), r.useLoading && c.a.show(), S(N.current).then((function(e) {
                            var t = w.current(e);
                            return g.current = t, E.current = t, d(t), v(null), t
                        })).catch((function(e) {
                            var t = O.current(e);
                            v(t)
                        })).finally((function() {
                            r.useLoading && c.a.hide()
                        }))
                    },
                    j = function(e, t) {
                        d((function(n) {
                            var a = function e(t, n) {
                                if (!o.a.isPlainObject(t) || !o.a.isPlainObject(n)) return t;
                                var a = s({}, t);
                                for (var r in n) a[r] = Object.prototype.hasOwnProperty.call(t, r) ? e(t[r], n[r]) : n[r];
                                return a
                            }(o.a.isFunction(e) ? e(n) : e, n);
                            return E.current = a, t && x(), a
                        }))
                    },
                    k = function() {
                        d(g.current)
                    },
                    x = function() {
                        g.current = E.current
                    },
                    C = !o.a.isEqual(g.current, E.current),
                    P = function() {
                        return !o.a.isEqual(g.current, E.current)
                    },
                    I = function() {
                        return g.current
                    };
                return {
                    data: b,
                    errorData: h,
                    setData: function(e, t) {
                        var n;
                        return d((function(a) {
                            return n = o.a.isFunction(e) ? e(a) : e, E.current = n, t && x(), n
                        })), n
                    },
                    mergeData: j,
                    reloadData: _,
                    resetData: k,
                    commitData: x,
                    dataChanged: C,
                    isDataChanged: P,
                    getOriginalData: I
                }
            }
        },
        1722: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return h
            })), n.d(t, "a", (function() {
                return g
            })), n.d(t, "b", (function() {
                return E
            })), n.d(t, "d", (function() {
                return N
            })), n.d(t, "e", (function() {
                return O
            }));
            var a = n(0),
                r = n.n(a),
                o = n(12),
                l = n.n(o),
                c = n(139),
                i = ["id"];

            function u() {
                return (u = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function s(e) {
                return function(e) {
                    if (Array.isArray(e)) return b(e)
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
                        var a, r, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || f(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                if (e) {
                    if ("string" == typeof e) return b(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
                }
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var d = Object(a.createContext)({});

            function p(e, t, n) {
                var a = t[n];
                return e.some((function(e) {
                    return a === e[n]
                }))
            }

            function y(e, t) {
                return e.filter((function(e) {
                    return !t.current.has(e)
                }))
            }

            function h(e) {
                var t = e.list,
                    n = void 0 === t ? {} : t,
                    o = e.idName,
                    l = e.labelName,
                    c = e.children,
                    i = e.maxCount,
                    u = e.onChange,
                    f = e.onLimit,
                    b = m(Object(a.useState)([]), 2),
                    h = b[0],
                    v = b[1],
                    g = m(Object(a.useState)(null), 2),
                    E = g[0],
                    N = g[1],
                    O = Object(a.useRef)(new Set),
                    w = function(e) {
                        i < e.length ? f() : v(e)
                    };
                if (O.current) {
                    var S = O.current;
                    S.has(n) || (S.clear(), S.add(n))
                }
                return Object(a.useEffect)((function() {
                    var e = y(n, O);
                    e.length ? N(!!h.length && !e.some((function(e) {
                        return !p(h, e, o)
                    }))) : N(null)
                }), [n, h]), Object(a.useEffect)((function() {
                    u(h)
                }), [h]), r.a.createElement(d.Provider, {
                    value: {
                        selection: h,
                        idName: o,
                        labelName: l,
                        checkedAll: E,
                        toggleAll: function() {
                            var e = y(n, O),
                                t = h.filter((function(t) {
                                    var n = t[o];
                                    return !e.some((function(e) {
                                        return n === e[o]
                                    }))
                                }));
                            if (!E) {
                                var a = t.concat.apply(t, s(e)).length;
                                if (i < a) {
                                    var r = a - i;
                                    return f(), e.splice(e.length - r), t.unshift.apply(t, s(e)), void v(t)
                                }
                                t.unshift.apply(t, s(e)), w(t)
                            } else w(t)
                        },
                        toggle: function(e) {
                            var t = e[o],
                                n = h.findIndex((function(e) {
                                    return t === e[o]
                                })),
                                a = h.concat(); - 1 < n ? a.splice(n, 1) : O.current.has(e) || a.unshift(e), w(a)
                        },
                        isCheck: function(e) {
                            return p(h, e, o)
                        },
                        clearSelection: function() {
                            return v([])
                        },
                        enableItem: function(e) {
                            return O.current.delete(e)
                        },
                        disableItem: function(e) {
                            return O.current.add(e)
                        }
                    }
                }, c)
            }

            function v(e) {
                var t = e.id,
                    n = function(e, t) {
                        if (null == e) return {};
                        var n, a, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== t.indexOf(a)) continue;
                                    n[a] = e[a]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < o.length; a++) n = o[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, i),
                    a = Object(c.a)().t;
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("input", u({
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: t
                }, n)), r.a.createElement("label", {
                    htmlFor: t
                }, r.a.createElement("span", {
                    className: "blind"
                }, a("common.select"))))
            }

            function g(e) {
                var t = e.id,
                    n = e.item,
                    o = e.disabled,
                    l = Object(a.useContext)(d),
                    c = l.selection,
                    i = l.idName,
                    u = l.toggle,
                    s = l.enableItem,
                    m = l.disableItem;
                return Object(a.useEffect)((function() {
                    o ? m(n) : s(n)
                }), [n, o]), r.a.createElement(v, {
                    id: t || "selection_check_".concat(n[i]),
                    checked: !o && p(c, n, i),
                    disabled: o,
                    onChange: function() {
                        return u(n)
                    }
                })
            }

            function E(e) {
                var t = e.id,
                    n = Object(a.useContext)(d),
                    o = n.checkedAll,
                    l = n.toggleAll;
                return r.a.createElement(v, {
                    id: t,
                    checked: !!o,
                    disabled: null === o,
                    onChange: function() {
                        return l()
                    }
                })
            }

            function N() {
                var e = Object(c.a)().t,
                    t = Object(a.useContext)(d),
                    n = t.selection,
                    o = t.idName,
                    l = t.labelName,
                    i = t.toggle,
                    u = t.clearSelection,
                    s = n.length;
                return s ? r.a.createElement("div", {
                    className: "selected_list_box",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("div", {
                    className: "count"
                }, r.a.createElement("span", null, e("mmbr.selected.status", {
                    N: s
                })), r.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: u
                }, r.a.createElement("i", {
                    className: "blind"
                }, e("common.delete")))), r.a.createElement("ul", {
                    className: "selected_list"
                }, n.map((function(e) {
                    return r.a.createElement("li", {
                        key: e[o]
                    }, r.a.createElement("span", {
                        className: "item"
                    }, e[l]), r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return i(e)
                        }
                    }, "삭제"))
                })))) : null
            }

            function O() {
                var e = Object(a.useContext)(d),
                    t = e.selection,
                    n = e.toggle,
                    r = e.isCheck,
                    o = e.clearSelection,
                    l = e.idName,
                    c = e.labelName;
                return {
                    selection: t,
                    clearSelection: o,
                    toggle: n,
                    isCheck: r,
                    selectionCount: t.length || 0,
                    idName: l,
                    labelName: c
                }
            }
            h.propTypes = {
                list: l.a.array.isRequired,
                idName: l.a.string.isRequired,
                labelName: l.a.string.isRequired,
                children: l.a.node,
                maxCount: l.a.number,
                onChange: l.a.func,
                onLimit: l.a.func
            }, h.defaultProps = {
                maxCount: 100,
                onChange: function() {},
                onLimit: function() {}
            }, v.propTypes = {
                id: l.a.string.isRequired
            }, g.propTypes = {
                id: l.a.string,
                item: l.a.object,
                disabled: l.a.bool
            }, g.defaultProps = {
                disabled: !1
            }, E.propTypes = {
                id: l.a.string
            }, E.defaultProps = {
                id: "selection_check_all"
            }
        },
        2603: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "alertLimitSelection", (function() {
                return Ne
            })), n.d(t, "default", (function() {
                return Oe
            }));
            var a = n(0),
                r = n.n(a),
                o = n(10),
                l = n(139),
                c = n(44),
                i = n(25),
                u = n(1693),
                s = n(1722),
                m = n(12),
                f = n.n(m),
                b = n(214),
                d = n(2261),
                p = n.n(d),
                y = n(1696),
                h = n(15),
                v = n(175),
                g = n(1727),
                E = n(1746),
                N = n(220),
                O = n(1694),
                w = n(1712),
                S = n(1703),
                _ = n(1719),
                j = ["allMember", "allowUserList", "onClickDelete", "params", "getValueFromItem", "getLabelFromItem"];

            function k() {
                return (k = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }
            var x = {
                kinds: ["DOMAIN_USER"]
            };

            function C(e) {
                var t = e.allMember,
                    n = e.allowUserList,
                    a = e.onClickDelete,
                    o = e.params,
                    c = e.getValueFromItem,
                    i = e.getLabelFromItem,
                    u = function(e, t) {
                        if (null == e) return {};
                        var n, a, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== t.indexOf(a)) continue;
                                    n[a] = e[a]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < o.length; a++) n = o[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, j),
                    s = Object(l.a)().t,
                    m = Object(S.e)((function() {
                        return r.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return f()
                            }
                        }, s("common.close"))
                    })),
                    f = function() {
                        m.close()
                    };
                return r.a.createElement("div", {
                    className: "srch_member"
                }, r.a.createElement("div", {
                    className: "task is_typing"
                }, r.a.createElement(_.c, k({
                    params: Object.assign({}, x, o),
                    getValueFromItem: c,
                    getLabelFromItem: i
                }, u))), !t && r.a.createElement("ul", {
                    className: "member_list results"
                }, n.map((function(e) {
                    return r.a.createElement("li", {
                        className: "has_txt",
                        key: e.id
                    }, r.a.createElement("div", {
                        className: "infor",
                        onClick: function() {
                            m.open({
                                id: e.id
                            })
                        }
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("strong", {
                        className: "name"
                    }, e.name)), r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("span", {
                        className: "team"
                    }, e.orgUnitName ? " ".concat(e.orgUnitName) : ""))), r.a.createElement("button", {
                        type: "button",
                        className: "remove",
                        onClick: function() {
                            return a(e.id)
                        }
                    }, r.a.createElement("i", null, s("bot.common.cancelselect.btn"))))
                }))))
            }

            function P(e) {
                return (P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function I(e, t, n, a, r, o, l) {
                try {
                    var c = e[o](l),
                        i = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function D(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var o = e.apply(t, n);

                        function l(e) {
                            I(o, a, r, l, c, "next", e)
                        }

                        function c(e) {
                            I(o, a, r, l, c, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            C.propTypes = {
                allMember: f.a.bool,
                allowUserList: f.a.array,
                onClickDelete: f.a.func,
                params: f.a.any,
                name: f.a.string.isRequired,
                value: f.a.string.isRequired,
                onChange: f.a.func.isRequired,
                getValueFromItem: f.a.func,
                getLabelFromItem: f.a.func
            }, C.defaultProps = {
                params: {},
                getValueFromItem: function(e) {
                    return e.id
                },
                getLabelFromItem: function(e) {
                    return e.name
                }
            };

            function R(e) {
                var t = e.botInfo,
                    n = e.onClose,
                    o = e.reloadData,
                    u = e.clearSelection,
                    s = Object(l.a)().t,
                    m = Object(y.c)(),
                    f = A(Object(a.useState)(!1), 2),
                    b = f[0],
                    d = f[1],
                    p = A(Object(a.useState)(null), 2),
                    h = p[0],
                    v = p[1],
                    g = A(Object(a.useState)([]), 2),
                    E = g[0],
                    _ = g[1],
                    j = Object(w.a)({
                        url: "/botapi/internal/admin/getBotInfo",
                        method: "post",
                        headers: {
                            "X-WORKS-ADMIN-VERSION": "2"
                        },
                        data: {
                            botNo: t,
                            language: de(i.a)
                        }
                    }, (function(e) {
                        return e.data
                    })),
                    k = j.data,
                    x = j.mergeData,
                    I = A(Object(a.useState)(!1), 2),
                    L = I[0],
                    R = I[1],
                    F = function() {
                        var e = D(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(c.c)((function(e, t) {
                                            return {
                                                title: s("bot.delete.alert.title", {
                                                    N: 1
                                                }),
                                                children: r.a.createElement("ul", {
                                                    className: "lw_note_list"
                                                }, r.a.createElement("li", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: s("bot.delete.alert.desc1")
                                                    }
                                                }), r.a.createElement("li", null, s("bot.delete.alert.desc2")), r.a.createElement("li", null, s("bot.delete.alert.desc3"))),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, m.post("/botapi/internal/admin/removeBot", {
                                            botNo: t
                                        }, {
                                            headers: {
                                                "X-WORKS-ADMIN-VERSION": "2"
                                            }
                                        }).catch((function() {
                                            return Object(c.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: s("bot.delete.alert.error.tit"),
                                                    description: s("bot.delete.alert.error.desc"),
                                                    onConfirm: t
                                                }
                                            }))
                                        }));
                                    case 4:
                                        return e.next = 6, Object(c.c)((function(e) {
                                            return {
                                                title: s("bot.alert.delete.tit"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 6:
                                        n(null), o(), u();
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    M = Object(S.g)((function(e) {
                        return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: M.close
                        }, s("common.cancel")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                var t = k.allowUserNoList;
                                e.selectedItems.map((function(e) {
                                    return t.push(e.id)
                                })), x({
                                    allowUserNoList: t
                                }), M.close()
                            }
                        }, s("common.confirm")))
                    }), {
                        max: 100
                    });

                function U(e) {
                    return Promise.all(Object(N.a)(e, 100).map((function(e) {
                        return m.post("/contact/adminapi/v1/users/by-ids", {
                            userIds: e,
                            searchOnlyDomain: !1
                        })
                    }))).then((function(e) {
                        return e.reduce((function(e, t) {
                            return {
                                data: e.data.concat(t.data)
                            }
                        }), {
                            data: []
                        })
                    }))
                }
                return Object(a.useEffect)((function() {
                    function e() {
                        return (e = D(regeneratorRuntime.mark((function e() {
                            var t, n, a, r, o, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (h) {
                                            e.next = 10;
                                            break
                                        }
                                        if (k.managerList[0]) {
                                            e.next = 5;
                                            break
                                        }
                                        v([]), e.next = 10;
                                        break;
                                    case 5:
                                        return e.next = 7, U([k.managerList[0]]);
                                    case 7:
                                        a = e.sent, r = a.data, v({
                                            name: r.length ? null === (t = r[0]) || void 0 === t ? void 0 : t.name : "",
                                            organization: r.length ? null === (n = r[0]) || void 0 === n ? void 0 : n.orgUnitName : ""
                                        });
                                    case 10:
                                        if (!k.allowUserNoList.length || 0 === k.allowUserNoList[0]) {
                                            e.next = 18;
                                            break
                                        }
                                        return e.next = 13, U(k.allowUserNoList);
                                    case 13:
                                        o = e.sent, l = o.data, _(l), e.next = 19;
                                        break;
                                    case 18:
                                        k.allowUserNoList.length || _([]);
                                    case 19:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))).apply(this, arguments)
                    }
                    k && function() {
                        e.apply(this, arguments)
                    }()
                }), [k]), Object(a.useEffect)((function() {
                    R(k && k.allowUserNoList && 0 === k.allowUserNoList[0])
                }), [k]), k && h && r.a.createElement(O.a, null, r.a.createElement("div", {
                    className: "ly_common ly_page ly_fadein ly_bot_detail"
                }, r.a.createElement("div", {
                    className: "tit_box"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, s("bot.info.lyrtit"))), r.a.createElement("div", {
                    className: "btn_box"
                }, b ? r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return n(null)
                    }
                }, s("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: D(regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, m.post("/botapi/internal/admin/updateBotStatus", {
                                        botNo: t,
                                        status: k.status,
                                        allowUserNoList: k.allowUserNoList
                                    }, {
                                        headers: {
                                            "X-WORKS-ADMIN-VERSION": "2"
                                        }
                                    });
                                case 2:
                                    n(null), o();
                                case 4:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }, s("common.save"))) : r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "float"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_alert",
                    onClick: F
                }, s("bot.selected.delete"))), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return n(null)
                    }
                }, s("common.close")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return d(!0)
                    }
                }, s("common.modify")))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "member main"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thum_area"
                }, r.a.createElement("img", {
                    src: k.photoUrl,
                    alt: ""
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("h4", {
                    className: "name"
                }, k.name)), r.a.createElement("p", {
                    className: "caption"
                }, k.description))), r.a.createElement("div", {
                    className: "cont"
                }, r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, s("bot.lbl.mmbr")), r.a.createElement("p", {
                    className: "has_team",
                    key: (null == h ? void 0 : h.name) || ""
                }, r.a.createElement("strong", null, (null == h ? void 0 : h.name) || ""), r.a.createElement("span", null, (null == h ? void 0 : h.organization) || ""))), r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, s("bot.info.policy.tit")), k.supportGroupJoin ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", null, s("bot.info.policy.type.oneton", {
                    interpolation: {
                        escapeValue: !1
                    }
                })), r.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: s("bot.info.policy.type.onetonDesc")
                    }
                })) : r.a.createElement(r.a.Fragment, null, r.a.createElement("p", null, s("bot.info.policy.type.onetoone", {
                    interpolation: {
                        escapeValue: !1
                    }
                })), r.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: s("bot.info.policy.type.onetooneDesc")
                    }
                }))), r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, s("bot.lbl.auth")), !b && (L ? r.a.createElement("p", null, s("bot.info.auth.opn.all")) : r.a.createElement("p", {
                    dangerouslySetInnerHTML: {
                        __html: s("bot.info.auth.opn.specific", {
                            N: '<strong className="point">'.concat(k.allowUserNoList.length, "</strong>")
                        })
                    }
                })), b && r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                    className: "fm_chk"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "bot1_1",
                    name: "bot1",
                    checked: L,
                    disabled: k.supportGroupJoin,
                    onChange: function() {
                        x({
                            allowUserNoList: [0]
                        }), R(!0)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "bot1_1"
                }, s("bot.info.auth.opn.all"))), r.a.createElement("p", {
                    className: "fm_chk"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "bot1_2",
                    name: "bot1",
                    checked: !L,
                    disabled: k.supportGroupJoin,
                    onChange: function() {
                        x({
                            allowUserNoList: []
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "bot1_2"
                }, s("bot.info.auth.opn.specificSet"))), !k.supportGroupJoin && !L && r.a.createElement(C, {
                    allMember: L,
                    allowUserList: E,
                    onClickDelete: function(e) {
                        var t = k.allowUserNoList,
                            n = t.findIndex((function(t) {
                                return t === e
                            }));
                        t.splice(n, 1), x({
                            allowUserNoList: t
                        })
                    },
                    name: "searchUser",
                    value: "",
                    onChange: function(e) {
                        var t = e.target.value,
                            n = k.allowUserNoList;
                        if ("object" === P(t)) {
                            if (n.find((function(e) {
                                    return e === t.id
                                }))) return;
                            n.push(t.id), x({
                                allowUserNoList: n
                            })
                        }
                    },
                    getValueFromItem: function(e) {
                        return e
                    },
                    getLabelFromItem: function() {
                        return ""
                    }
                }, r.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        M.open()
                    }
                }, s("common.service.contact"))))), r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, s("bot.info.public.lbl")), b ? r.a.createElement("p", {
                    className: "fm"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "bot2",
                    name: "bot2",
                    value: 2 === k.status,
                    checked: 2 === k.status,
                    onChange: function() {
                        var e;
                        e = 1 === k.status ? 2 : 1, x({
                            status: e
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "bot2"
                }, s("bot.common.set.btn"))) : r.a.createElement("p", null, 2 === k.status ? s("bot.info.public.public") : s("bot.info.public.private")), 2 === k.status && r.a.createElement("p", {
                    className: "desc"
                }, s("bot.info.public.desc"))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        return n(!1)
                    }
                }, s("common.close"))))
            }

            function F(e) {
                return (F = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function M(e, t, n, a, r, o, l) {
                try {
                    var c = e[o](l),
                        i = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function U(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var o = e.apply(t, n);

                        function l(e) {
                            M(o, a, r, l, c, "next", e)
                        }

                        function c(e) {
                            M(o, a, r, l, c, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function T(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function V(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? T(Object(n), !0).forEach((function(t) {
                        W(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : T(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function W(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != F(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != F(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == F(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function B(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            R.propTypes = {
                botInfo: f.a.number,
                onClose: f.a.func,
                reloadData: f.a.func,
                clearSelection: f.a.func
            }, H.propTypes = {
                selection: f.a.array,
                totalCount: f.a.number,
                subPage: f.a.bool,
                onClickSearch: f.a.func,
                reloadData: f.a.func,
                mainReloadData: f.a.func,
                clearSelection: f.a.func,
                mergeData: f.a.func,
                setSearchField: f.a.func,
                setFilterSearch: f.a.func,
                onChangePage: f.a.func,
                offSearchMode: f.a.bool,
                setOffSearchMode: f.a.func
            };
            var X = "/botapi/internal/admin/registerBot";

            function q() {
                return Object(c.c)((function(e) {
                    return {
                        title: o.a.t("bot.alert.add.tit"),
                        onConfirm: e
                    }
                }))
            }

            function $(e) {
                var t = e.searchAll,
                    n = e.searchName,
                    a = e.searchNo,
                    r = e.searchDesc,
                    o = 0,
                    l = "";
                return t ? n || a || r || (o = 7, l = t) : t || (n && (o += 1, l = l.concat(n)), a && (o += 2, l = "" === l ? a : l.concat(" ".concat(a))), r && (o += 4, l = "" === l ? r : l.concat(" ".concat(r)))), {
                    searchField: o,
                    filterSearch: l
                }
            }
            var z = {
                searchAll: "",
                searchName: "",
                searchNo: "",
                searchDesc: ""
            };

            function H(e) {
                var t = e.selection,
                    n = e.totalCount,
                    o = e.subPage,
                    u = e.reloadData,
                    m = e.mainReloadData,
                    f = e.clearSelection,
                    b = e.mergeData,
                    d = e.setSearchField,
                    v = e.setFilterSearch,
                    g = e.onChangePage,
                    E = e.offSearchMode,
                    N = e.setOffSearchMode,
                    O = Object(l.a)().t,
                    w = B(Object(a.useState)(V({}, z)), 2),
                    S = w[0],
                    _ = w[1],
                    j = B(Object(a.useState)(!1), 2),
                    k = j[0],
                    x = j[1],
                    C = B(Object(a.useState)(!1), 2),
                    P = C[0],
                    I = C[1],
                    D = B(Object(a.useState)(!1), 2),
                    A = D[0],
                    L = D[1],
                    R = Object(y.c)(),
                    F = Object(h.e)().ui,
                    M = function() {
                        var e = U(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(c.c)((function(e, n) {
                                            return {
                                                title: O("bot.delete.alert.title", {
                                                    N: t.length
                                                }),
                                                children: r.a.createElement("ul", {
                                                    className: "lw_note_list"
                                                }, r.a.createElement("li", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: O("bot.delete.alert.desc1")
                                                    }
                                                }), r.a.createElement("li", null, O("bot.delete.alert.desc2")), r.a.createElement("li", null, O("bot.delete.alert.desc3"))),
                                                onConfirm: e,
                                                onCancel: n
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, Promise.all(t.map(function() {
                                            var e = U(regeneratorRuntime.mark((function e(t) {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return e.next = 2, R.post("/botapi/internal/admin/removeBot", {
                                                                botNo: t.botNo
                                                            }, {
                                                                headers: {
                                                                    "X-WORKS-ADMIN-VERSION": "2"
                                                                }
                                                            });
                                                        case 2:
                                                            return e.abrupt("return", e.sent);
                                                        case 3:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                            return function(t) {
                                                return e.apply(this, arguments)
                                            }
                                        }())).catch((function() {
                                            return Object(c.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: O("bot.delete.alert.error.tit"),
                                                    description: O("bot.delete.alert.error.desc"),
                                                    onConfirm: t
                                                }
                                            }))
                                        }));
                                    case 4:
                                        return e.next = 6, Object(c.c)((function(e) {
                                            return {
                                                title: O("bot.alert.delete.tit"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 6:
                                        u(), g(1), "function" == typeof m && m(), f();
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    T = function() {
                        var e = U(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, Promise.all(t.map(function() {
                                            var e = U(regeneratorRuntime.mark((function e(t) {
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            return e.next = 2, R.post(X, {
                                                                botNo: t.botNo
                                                            }, {
                                                                headers: {
                                                                    "X-WORKS-ADMIN-VERSION": "2"
                                                                }
                                                            });
                                                        case 2:
                                                            return e.abrupt("return", e.sent);
                                                        case 3:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e)
                                            })));
                                            return function(t) {
                                                return e.apply(this, arguments)
                                            }
                                        }()));
                                    case 3:
                                        return e.prev = 3, e.next = 6, q();
                                    case 6:
                                        return u(), g(1), "function" == typeof m && m(), f(), e.finish(3);
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 3, 11]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    W = function(e) {
                        var t = V({}, S);
                        t[e.target.name] = e.target.value, _(t)
                    },
                    K = function() {
                        var e = U(regeneratorRuntime.mark((function e(t) {
                            var n, a, r, o, l, c;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return n = t.page, a = t.subPage, r = t.searchField, o = t.filterSearch, e.next = 3, R.post("/botapi/internal/admin/botSearch/v2", {
                                            register: !a,
                                            language: de(i.a),
                                            pageIndex: n,
                                            pagePerLength: 20,
                                            searchField: r,
                                            filterSearch: o
                                        }, {
                                            headers: {
                                                "X-WORKS-ADMIN-VERSION": "2"
                                            }
                                        });
                                    case 3:
                                        return l = e.sent, c = l.data, e.abrupt("return", c);
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }();
                return Object(a.useEffect)((function() {
                    L(!!t.length)
                })), Object(a.useEffect)((function() {
                    if (h.d.SMALL === F.view) {
                        var e = p()(document.getElementsByClassName("wrap")[0]);
                        k && !P ? e.addClass("noscroll") : e.removeClass("noscroll")
                    }
                }), [k, P]), Object(a.useEffect)((function() {
                    E && (x(!1), I(!1), N(!1))
                }), [E]), r.a.createElement(r.a.Fragment, null, !P && r.a.createElement("div", {
                    className: "fix_head memlist_head"
                }, r.a.createElement("div", {
                    className: "list_head"
                }, h.d.SMALL === F.view && r.a.createElement(s.b, {
                    id: o ? "bot-sub" : "bot"
                }), r.a.createElement("h1", null, r.a.createElement("span", {
                    className: "group_name"
                }, O("bot.lbl.total.txt")), r.a.createElement("em", {
                    className: "cnt"
                }, n)), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: function() {
                        return x(!0)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, O("mmbr.search.plhd")))))), !o && A && r.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: M
                }, O("mmbr.selected.delete"))), o && A && r.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_add",
                    onClick: T
                }, O("bot.addbot.pgtit"))), k && !P && r.a.createElement("div", {
                    className: "search_cover"
                }, r.a.createElement("span", {
                    className: "lw_search open_option"
                }, r.a.createElement("label", {
                    htmlFor: "search_input",
                    className: "blind"
                }, O("bot.search.header")), r.a.createElement("input", {
                    id: "search_input",
                    type: "text",
                    className: "lw_input",
                    placeholder: O("bot.search.header"),
                    disabled: !0
                }), r.a.createElement("button", {
                    type: "button",
                    className: "btn_more_option",
                    onClick: function() {
                        return x(!1)
                    }
                }, O("common.detail"))), r.a.createElement("div", {
                    className: "search_option",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("span", {
                    className: "item_label"
                }, O("bot.lbl.total.txt")), r.a.createElement("div", null, r.a.createElement("input", {
                    name: "searchAll",
                    type: "text",
                    className: "lw_input",
                    placeholder: O("bot.lbl.total.txt"),
                    onChange: W
                }))), r.a.createElement("li", null, r.a.createElement("span", {
                    className: "item_label"
                }, O("bot.lbl.name")), r.a.createElement("div", null, r.a.createElement("input", {
                    name: "searchName",
                    type: "text",
                    className: "lw_input",
                    placeholder: O("bot.lbl.name"),
                    onChange: W
                }))), r.a.createElement("li", null, r.a.createElement("span", {
                    className: "item_label"
                }, O("bot.lbl.no")), r.a.createElement("div", null, r.a.createElement("input", {
                    name: "searchNo",
                    type: "text",
                    className: "lw_input",
                    placeholder: O("bot.lbl.no"),
                    onChange: W
                }))), r.a.createElement("li", null, r.a.createElement("span", {
                    className: "item_label"
                }, O("common.desc")), r.a.createElement("div", null, r.a.createElement("input", {
                    name: "searchDesc",
                    type: "text",
                    className: "lw_input",
                    placeholder: O("bot.lbl.desc"),
                    onChange: W
                })))), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return x(!1)
                    }
                }, O("common.close")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: U(regeneratorRuntime.mark((function e() {
                        var t, n, a, r;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (t = $(S), n = t.searchField, a = t.filterSearch, d(n), v(a), n && a) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.abrupt("return");
                                case 5:
                                    return e.next = 7, K({
                                        page: 1,
                                        subPage: o,
                                        searchField: n,
                                        filterSearch: a
                                    });
                                case 7:
                                    r = e.sent, b(V(V({}, r), {}, {
                                        botList: r.botList.map((function(e) {
                                            return V(V({}, e), {}, {
                                                defaultName: e.name.default
                                            })
                                        })),
                                        keyword: S
                                    })), I(!0);
                                case 10:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }, O("archive.issue.search"))))), k && P && r.a.createElement("div", {
                    className: "fix_head memlist_head"
                }, r.a.createElement("div", {
                    className: "search_result_head"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: U(regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    x(!1), I(!1), u();
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }, r.a.createElement("i", {
                    className: "blind"
                }, O("bot.addbot.goback"))), S.searchAll && r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, S.searchAll)), S.searchName && r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, S.searchName), r.a.createElement("span", {
                    className: "option"
                }, "(", O("bot.lbl.name"), ")")), S.searchNo && r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, S.searchNo), r.a.createElement("span", {
                    className: "option"
                }, "(", O("bot.lbl.no"), ")")), S.searchDesc && r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, S.searchDesc), r.a.createElement("span", {
                    className: "option"
                }, "(", O("bot.lbl.desc"), ")")), r.a.createElement("em", {
                    className: "cnt"
                }, n), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_search_reset",
                    onClick: U(regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return _(V({}, z)), e.next = 3, u();
                                case 3:
                                    h.d.SMALL === F.view ? x(!0) : x(!1), I(!1);
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }, r.a.createElement("i", {
                    className: "blind"
                }, O("bot.common.cancelsearch.btn")))))))
            }

            function J(e, t, n, a, r, o, l) {
                try {
                    var c = e[o](l),
                        i = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function G(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var o = e.apply(t, n);

                        function l(e) {
                            J(o, a, r, l, c, "next", e)
                        }

                        function c(e) {
                            J(o, a, r, l, c, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function Q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function Z(e) {
                var t = e.botInfo,
                    n = e.onClose,
                    o = e.reloadData,
                    c = e.clearSelection,
                    u = Object(l.a)().t,
                    s = Object(y.c)(),
                    m = Q(Object(a.useState)(null), 2),
                    f = m[0],
                    b = m[1],
                    d = Object(w.a)({
                        url: "/botapi/internal/admin/getBotInfo",
                        method: "post",
                        headers: {
                            "X-WORKS-ADMIN-VERSION": "2"
                        },
                        data: {
                            botNo: t,
                            language: de(i.a)
                        }
                    }, (function(e) {
                        return e.data
                    })).data;
                return Object(a.useEffect)((function() {
                    function e() {
                        return (e = G(regeneratorRuntime.mark((function e() {
                            var t, n, a, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (d.managerList[0]) {
                                            e.next = 4;
                                            break
                                        }
                                        b([]), e.next = 9;
                                        break;
                                    case 4:
                                        return e.next = 6, s.post("/contact/adminapi/v1/users/by-ids", {
                                            userIds: [d.managerList[0]],
                                            searchOnlyDomain: !1
                                        });
                                    case 6:
                                        a = e.sent, r = a.data, b({
                                            name: r.length ? null === (t = r[0]) || void 0 === t ? void 0 : t.name : "",
                                            organization: r.length ? null === (n = r[0]) || void 0 === n ? void 0 : n.orgUnitName : ""
                                        });
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))).apply(this, arguments)
                    }
                    d && function() {
                        e.apply(this, arguments)
                    }()
                }), [d]), d && f && r.a.createElement(O.a, null, r.a.createElement("div", {
                    className: "ly_common ly_page ly_fadein ly_bot_detail"
                }, r.a.createElement("div", {
                    className: "tit_box"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, u("bot.info.lyrtit"))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return n(null)
                    }
                }, u("common.close")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: G(regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, s.post(X, {
                                        botNo: t
                                    }, {
                                        headers: {
                                            "X-WORKS-ADMIN-VERSION": "2"
                                        }
                                    });
                                case 2:
                                    return e.next = 4, q();
                                case 4:
                                    n(null), o(), c();
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }, u("bot.btn.add"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "member main"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thum_area"
                }, r.a.createElement("img", {
                    src: d.photoUrl,
                    alt: ""
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("h4", {
                    className: "name"
                }, d.name)), r.a.createElement("p", {
                    className: "caption"
                }, d.description))), r.a.createElement("div", {
                    className: "cont"
                }, r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, u("bot.lbl.mmbr")), r.a.createElement("p", {
                    className: "has_team",
                    key: (null == f ? void 0 : f.name) || ""
                }, r.a.createElement("strong", null, (null == f ? void 0 : f.name) || ""), r.a.createElement("span", null, (null == f ? void 0 : f.organization) || ""))), r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, u("bot.info.policy.tit")), d.supportGroupJoin ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", null, u("bot.info.policy.type.oneton", {
                    interpolation: {
                        escapeValue: !1
                    }
                })), r.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: u("bot.info.policy.type.onetonDesc")
                    }
                })) : r.a.createElement(r.a.Fragment, null, r.a.createElement("p", null, u("bot.info.policy.type.onetoone", {
                    interpolation: {
                        escapeValue: !1
                    }
                })), r.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: u("bot.info.policy.type.onetooneDesc")
                    }
                }))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        return n(!1)
                    }
                }, u("common.close"))))
            }

            function ee(e) {
                return (ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function te(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function ne(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? te(Object(n), !0).forEach((function(t) {
                        ae(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : te(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function ae(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ee(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != ee(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ee(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            Z.propTypes = {
                botInfo: f.a.number,
                onClose: f.a.func,
                reloadData: f.a.func,
                clearSelection: f.a.func
            };
            var re = "/botapi/internal/admin/getBotList";

            function oe(e, t, n) {
                var a = n.startsWith("zh") ? de(n) : n.split("_")[0];
                return Object(w.a)({
                    url: re,
                    method: "post",
                    headers: {
                        "X-WORKS-ADMIN-VERSION": "2"
                    },
                    data: {
                        register: t,
                        language: n,
                        pageIndex: e,
                        pagePerLength: 20
                    }
                }, (function(e) {
                    var t = e.data;
                    return ne(ne({}, t), {}, {
                        botList: t.botList.map((function(e) {
                            return ne(ne({}, e), {}, {
                                defaultName: e.name[a] || e.name.default
                            })
                        }))
                    })
                }))
            }

            function le(e) {
                return (le = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ce(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function ie(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ce(Object(n), !0).forEach((function(t) {
                        ue(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ce(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function ue(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != le(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != le(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == le(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function se(e, t, n, a, r, o, l) {
                try {
                    var c = e[o](l),
                        i = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function me(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var o = e.apply(t, n);

                        function l(e) {
                            se(o, a, r, l, c, "next", e)
                        }

                        function c(e) {
                            se(o, a, r, l, c, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function fe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return be(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? be(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function be(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function de(e) {
                return e.startsWith("zh") ? e.replace("_", "-") : e.split("_")[0]
            }

            function pe(e) {
                var t = e.totalCount,
                    n = e.page,
                    o = e.setPage,
                    c = e.data,
                    u = e.subPage,
                    m = void 0 !== u && u,
                    f = e.onClickSearch,
                    d = e.reloadData,
                    O = e.mainReloadData,
                    w = e.mergeData,
                    S = Object(l.a)().t,
                    _ = fe(Object(a.useState)(null), 2),
                    j = _[0],
                    k = _[1],
                    x = fe(Object(a.useState)(null), 2),
                    C = x[0],
                    P = x[1],
                    I = fe(Object(a.useState)(null), 2),
                    D = I[0],
                    A = I[1],
                    L = fe(Object(a.useState)(null), 2),
                    F = L[0],
                    M = L[1],
                    U = fe(Object(a.useState)(!1), 2),
                    T = U[0],
                    V = U[1],
                    W = Object(s.e)(c.botList),
                    B = W.selection,
                    K = W.clearSelection,
                    $ = Object(y.c)(),
                    z = i.a.startsWith("zh") ? de(i.a) : i.a.split("_")[0],
                    J = Object(h.e)().ui,
                    G = Object(a.useRef)();

                function Q(e) {
                    return Y.apply(this, arguments)
                }

                function Y() {
                    return (Y = me(regeneratorRuntime.mark((function e(t) {
                        var n, a;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (o(t), c.keyword) {
                                        e.next = 6;
                                        break
                                    }
                                    return e.next = 4, d({
                                        url: re,
                                        method: "post",
                                        data: {
                                            register: !m,
                                            language: de(i.a),
                                            pageIndex: t,
                                            pagePerLength: 20
                                        }
                                    });
                                case 4:
                                    e.next = 11;
                                    break;
                                case 6:
                                    return e.next = 8, $.post("/botapi/internal/admin/botSearch/v2", {
                                        register: !m,
                                        language: de(i.a),
                                        pageIndex: t,
                                        pagePerLength: 20,
                                        searchField: D,
                                        filterSearch: F
                                    }, {
                                        headers: {
                                            "X-WORKS-ADMIN-VERSION": "2"
                                        }
                                    });
                                case 8:
                                    n = e.sent, a = n.data, w(ie(ie({}, a), {}, {
                                        botList: a.botList.map((function(e) {
                                            return ie(ie({}, e), {}, {
                                                defaultName: e.name[z] || e.name.default
                                            })
                                        })),
                                        keyword: c.keyword
                                    }));
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))).apply(this, arguments)
                }

                function ee(e) {
                    return Promise.all(Object(N.a)(e, 100).map((function(e) {
                        return $.post("/contact/adminapi/v1/users/by-ids", {
                            userIds: e,
                            searchOnlyDomain: !1
                        })
                    }))).then((function(e) {
                        return e.reduce((function(e, t) {
                            return {
                                data: e.data.concat(t.data)
                            }
                        }), {
                            data: []
                        })
                    }))
                }
                return Object(a.useEffect)((function() {
                    function e() {
                        return (e = me(regeneratorRuntime.mark((function e() {
                            var t, n, a, r, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ((t = c.botList).length) {
                                            e.next = 4;
                                            break
                                        }
                                        return k(ie({}, c)), e.abrupt("return");
                                    case 4:
                                        return n = t.map((function(e) {
                                            return e.managerList.length && e.managerList[0]
                                        })), e.prev = 5, v.a.show(), e.next = 9, ee(n);
                                    case 9:
                                        a = e.sent, r = a.data, o = t.map((function(e) {
                                            var t = r.find((function(t) {
                                                return t.id === e.managerList[0]
                                            }));
                                            return ie(ie({}, e), {}, {
                                                managerName: (null == t ? void 0 : t.name) || ""
                                            })
                                        })), v.a.hide(), k(ie(ie({}, c), {}, {
                                            botList: o
                                        })), e.next = 19;
                                        break;
                                    case 16:
                                        e.prev = 16, e.t0 = e.catch(5), console.warn(e.t0);
                                    case 19:
                                        return e.prev = 19, h.d.SMALL === J.view ? m ? document.getElementsByClassName("contents sub")[0].scrollTo(0, 0) : window.scrollTo(0, 0) : h.d.SMALL !== J.view && G.current && (G.current.scrollTop = 0), e.finish(19);
                                    case 22:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [5, 16, 19, 22]
                            ])
                        })))).apply(this, arguments)
                    }! function() {
                        e.apply(this, arguments)
                    }()
                }), [c]), Object(a.useEffect)((function() {
                    if (h.d.SMALL === J.view) {
                        var e = p()(document.getElementsByClassName("wrap")[0]);
                        C ? e.addClass("noscroll") : e.removeClass("noscroll")
                    }
                }), [C]), j && r.a.createElement(r.a.Fragment, null, r.a.createElement("section", {
                    className: "fix_contents member_list bot_type"
                }, r.a.createElement(H, {
                    selection: B,
                    totalCount: t,
                    subPage: m,
                    onClickSearch: f,
                    reloadData: d,
                    mainReloadData: O,
                    clearSelection: K,
                    mergeData: w,
                    setSearchField: A,
                    setFilterSearch: M,
                    onChangePage: Q,
                    offSearchMode: T,
                    setOffSearchMode: V
                }), r.a.createElement("div", {
                    className: "fix_body"
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_head"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th check"
                }, r.a.createElement(s.b, {
                    id: m ? "bot-sub" : "bot"
                })), r.a.createElement("div", {
                    className: "lw_th profile"
                }, S("bot.lbl.image")), r.a.createElement("div", {
                    className: "lw_th user_name"
                }, S("bot.lbl.name")), r.a.createElement("div", {
                    className: "lw_th bot_desc"
                }, S("bot.lbl.desc")), r.a.createElement("div", {
                    className: "lw_th bot_num"
                }, S("bot.lbl.no")), !m && r.a.createElement("div", {
                    className: "lw_th bot_use"
                }, S("bot.lbl.auth")), r.a.createElement("div", {
                    className: "lw_th bot_admin"
                }, S("bot.lbl.mmbr")), m && r.a.createElement("div", {
                    className: "lw_th bot_add"
                }, S("bot.addbot.pgtit")))), r.a.createElement("div", {
                    className: "lw_table_scoll",
                    ref: G
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist"
                }, 0 === j.botList.length && (c.keyword ? r.a.createElement(b.h, {
                    icon: "search",
                    desc: S("bot.search.noresult")
                }) : r.a.createElement(b.h, {
                    icon: "data",
                    title: S("bot.data.noresult.title"),
                    desc: S("bot.data.noresult.desc")
                })), j.botList.map((function(e) {
                    return r.a.createElement("div", {
                        key: e.botNo,
                        value: e.botNo,
                        className: "lw_tr _item",
                        onClick: function(t) {
                            p()(t.target).closest("._checkbox, ._add").length || P(e.botNo)
                        }
                    }, r.a.createElement("div", {
                        className: "lw_td check _checkbox"
                    }, r.a.createElement(s.a, {
                        item: e
                    })), r.a.createElement("div", {
                        className: "lw_td profile"
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: e.photoUrl,
                        alt: ""
                    }))), r.a.createElement("div", {
                        className: "lw_td user_name"
                    }, r.a.createElement("span", {
                        className: "name_cover"
                    }, r.a.createElement("a", {
                        className: "name"
                    }, c.keyword && (c.keyword.searchAll || c.keyword.searchName) ? r.a.createElement(E.a, {
                        keyword: c.keyword.searchAll || c.keyword.searchName
                    }, "".concat(e.name[z] || e.name.default)) : e.name[z] || e.name.default), 1 === e.status && r.a.createElement("i", {
                        className: "ico_private"
                    }, "private"))), r.a.createElement("div", {
                        className: "lw_td bot_desc"
                    }, r.a.createElement("p", null, c.keyword && (c.keyword.searchAll || c.keyword.searchDesc) ? r.a.createElement(E.a, {
                        keyword: c.keyword.searchAll || c.keyword.searchDesc
                    }, "".concat(e.description[z] || e.description.default)) : e.description[z] || e.description.default)), r.a.createElement("div", {
                        className: "lw_td bot_num",
                        title: "Bot No."
                    }, c.keyword && (c.keyword.searchAll || c.keyword.searchNo) ? r.a.createElement(E.a, {
                        keyword: c.keyword.searchAll || c.keyword.searchNo
                    }, "".concat(e.botNo)) : e.botNo), !m && r.a.createElement("div", {
                        className: "lw_td bot_use",
                        title: S("bot.info.auth.lbl")
                    }, -1 === e.memberCnt ? S("bot.info.auth.opn.all") : S("main.invitation.count", {
                        N: e.memberCnt
                    })), r.a.createElement("div", {
                        className: "lw_td bot_admin",
                        title: S("bot.lbl.mmbr")
                    }, r.a.createElement("p", null, [e.managerName])), m && r.a.createElement("div", {
                        className: "lw_td bot_add _add",
                        title: S("bot.btn.add")
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: function() {
                            var e = me(regeneratorRuntime.mark((function e(t) {
                                var n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return t.preventDefault(), n = p()(t.target).closest("._item").attr("value"), e.next = 4, $.post(X, {
                                                botNo: parseInt(n, 10)
                                            }, {
                                                headers: {
                                                    "X-WORKS-ADMIN-VERSION": "2"
                                                }
                                            });
                                        case 4:
                                            return e.next = 6, q();
                                        case 6:
                                            d(), V(!0);
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })));
                            return function(t) {
                                return e.apply(this, arguments)
                            }
                        }()
                    }, S("bot.addbot.tableaction.add"))))
                })))), r.a.createElement(s.d, null))), r.a.createElement(g.c, {
                    itemTotal: t,
                    itemMaxCountPerPage: 20,
                    page: n,
                    onChangePage: Q
                }), C && (m ? r.a.createElement(Z, {
                    botInfo: C,
                    onClose: P,
                    reloadData: d,
                    clearSelection: K
                }) : r.a.createElement(R, {
                    botInfo: C,
                    onClose: P,
                    reloadData: d,
                    clearSelection: K
                })))
            }

            function ye(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return he(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? he(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function he(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function ve(e) {
                var t = e.reloadData,
                    n = Object(l.a)().t,
                    o = Object(u.f)(),
                    c = ye(Object(a.useState)(1), 2),
                    m = c[0],
                    f = c[1],
                    b = oe(m, !1, de(i.a)),
                    d = b.data,
                    p = b.reloadData,
                    y = b.mergeData;
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(u.d, {
                    title: n("bot.addbot.pgtit"),
                    className: "service fix_layout",
                    goToBack: function() {
                        o.push("/service/bot"), t()
                    }
                }, r.a.createElement("p", {
                    className: "bot_txt"
                }, n("bot.addbot.desc")), r.a.createElement(s.c, {
                    list: d && d.botList || [],
                    idName: "botNo",
                    labelName: "defaultName",
                    onLimit: Ne
                }, d && d.botList && r.a.createElement(pe, {
                    totalCount: d.totalNum,
                    page: m,
                    setPage: f,
                    data: d,
                    subPage: !0,
                    reloadData: p,
                    mainReloadData: t,
                    mergeData: y
                }))))
            }

            function ge(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ee(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ee(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            pe.propTypes = {
                totalCount: f.a.number,
                page: f.a.number,
                setPage: f.a.func,
                data: f.a.object,
                subPage: f.a.bool,
                onClickSearch: f.a.func,
                reloadData: f.a.func,
                mainReloadData: f.a.func,
                mergeData: f.a.func
            }, ve.propTypes = {
                reloadData: f.a.func
            };

            function Ne() {
                Object(c.c)((function(e) {
                    return {
                        type: "alert",
                        title: o.a.t("mmbr.alert.maxselect.tit"),
                        description: o.a.t("mmbr.alert.maxselect.desc"),
                        onConfirm: e
                    }
                }))
            }

            function Oe() {
                var e = Object(l.a)().t,
                    t = Object(u.f)(),
                    n = Object(a.useCallback)((function() {
                        return t.push("#add-bot")
                    }), []),
                    o = ge(Object(a.useState)(1), 2),
                    c = o[0],
                    m = o[1],
                    f = oe(c, !0, de(i.a)),
                    b = f.data,
                    d = f.mergeData,
                    p = f.reloadData;
                return r.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }]
                }, r.a.createElement(u.b, {
                    title: "Bot",
                    guide: "/adm-svcbot-bot",
                    className: "service fix_layout",
                    task: r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: n
                    }, e("bot.btn.add"))
                }, r.a.createElement(s.c, {
                    list: b && b.botList || [],
                    idName: "botNo",
                    labelName: "defaultName",
                    onLimit: Ne
                }, b && b.botList && r.a.createElement(pe, {
                    totalCount: b.totalNum,
                    page: c,
                    setPage: m,
                    data: b,
                    onClickSearch: d,
                    reloadData: p,
                    mergeData: d
                }))), r.a.createElement(u.e, {
                    hash: "#add-bot"
                }, r.a.createElement(ve, {
                    reloadData: p
                })))
            }
        }
    }
]);
//# sourceMappingURL=1273.52d28d47440c20179c1a.js.map