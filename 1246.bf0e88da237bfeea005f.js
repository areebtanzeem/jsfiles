(window.webpackJsonp = window.webpackJsonp || []).push([
    [1246], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n(7),
                c = n.n(a);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t, n) {
                var r = null;
                return "object" !== u(t) || null === t || Object.entries(t).forEach((function(a) {
                    var c = o(a, 2),
                        i = c[0],
                        s = c[1];
                    n(e[i], s) || (r = null != r ? r : {}, "object" === u(e[i]) && "object" === u(s) ? r[i] = l(e[i], t[i], n) : r[i] = s)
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
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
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
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    o = a[0],
                    i = a[1],
                    u = Object(r.useState)(d),
                    f = m(u, 2),
                    b = f[0],
                    p = f[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != o) return "object" !== s(e) || "object" !== s(o) ? e === o ? void p(d) : void p({
                            added: e,
                            removed: o
                        }) : void p({
                            added: l(o, e, t),
                            removed: l(e, o, t)
                        });
                        i(e)
                    }
                }), [e]);
                var h = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    i(t), p(d)
                };
                return [b, h, o]
            }
        },
        1712: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n(7),
                c = n.n(a),
                o = n(1696),
                i = n(175);

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? l(Object(n), !0).forEach((function(t) {
                        m(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function m(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != u(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != u(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == u(t) ? t : t + ""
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
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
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

            function b(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(e) {
                        return e
                    },
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(e) {
                        return e
                    },
                    a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    u = Object(o.c)(a),
                    l = Object(r.useState)(null),
                    m = f(l, 2),
                    d = m[0],
                    b = m[1],
                    p = Object(r.useState)(null),
                    h = f(p, 2),
                    v = h[0],
                    y = h[1],
                    g = Object(r.useRef)(d),
                    E = Object(r.useRef)(d),
                    O = Object(r.useRef)(e),
                    S = Object(r.useRef)(n),
                    j = Object(r.useRef)(t);
                Object(r.useLayoutEffect)((function() {
                    a.disableInitialLoad || N()
                }), []), Object(r.useEffect)((function() {
                    E.current = d
                }), [d]);
                var w = function(e) {
                        if (c.a.isString(e)) return u.get(e);
                        if (c.a.isPlainObject(e)) return u(e);
                        if (c.a.isFunction(e)) return Promise.resolve(e());
                        if (Array.isArray(e)) {
                            var t = e.map((function(e) {
                                if (c.a.isString(e)) return u.get(e);
                                if (c.a.isPlainObject(e)) return u(e);
                                if (c.a.isFunction(e)) return Promise.resolve(e());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(t)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    N = function(e, t, n) {
                        return e && (O.current = e), t && (j.current = t), n && (S.current = n), a.useLoading && i.a.show(), w(O.current).then((function(e) {
                            var t = j.current(e);
                            return g.current = t, E.current = t, b(t), y(null), t
                        })).catch((function(e) {
                            var t = S.current(e);
                            y(t)
                        })).finally((function() {
                            a.useLoading && i.a.hide()
                        }))
                    },
                    A = function(e, t) {
                        b((function(n) {
                            var r = function e(t, n) {
                                if (!c.a.isPlainObject(t) || !c.a.isPlainObject(n)) return t;
                                var r = s({}, t);
                                for (var a in n) r[a] = Object.prototype.hasOwnProperty.call(t, a) ? e(t[a], n[a]) : n[a];
                                return r
                            }(c.a.isFunction(e) ? e(n) : e, n);
                            return E.current = r, t && _(), r
                        }))
                    },
                    x = function() {
                        b(g.current)
                    },
                    _ = function() {
                        g.current = E.current
                    },
                    C = !c.a.isEqual(g.current, E.current),
                    k = function() {
                        return !c.a.isEqual(g.current, E.current)
                    },
                    I = function() {
                        return g.current
                    };
                return {
                    data: d,
                    errorData: v,
                    setData: function(e, t) {
                        var n;
                        return b((function(r) {
                            return n = c.a.isFunction(e) ? e(r) : e, E.current = n, t && _(), n
                        })), n
                    },
                    mergeData: A,
                    reloadData: N,
                    resetData: x,
                    commitData: _,
                    dataChanged: C,
                    isDataChanged: k,
                    getOriginalData: I
                }
            }
        },
        1750: function(e, t, n) {
            "use strict";
            n.d(t, "e", (function() {
                return O
            })), n.d(t, "d", (function() {
                return S
            })), n.d(t, "c", (function() {
                return j
            })), n.d(t, "b", (function() {
                return w
            })), n.d(t, "a", (function() {
                return N
            }));
            var r = n(0),
                a = n.n(r),
                c = n(21),
                o = n.n(c),
                i = n(7),
                u = n.n(i),
                l = n(12),
                s = n.n(l),
                m = n(144),
                f = ["name", "disabled"],
                d = ["label", "text", "partial"];

            function b(e, t) {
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
                    var c = Object.getOwnPropertySymbols(e);
                    for (r = 0; r < c.length; r++) n = c[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                }
                return a
            }

            function p() {
                return (p = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function h(e) {
                return function(e) {
                    if (Array.isArray(e)) return g(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || y(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || y(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                if (e) {
                    if ("string" == typeof e) return g(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
                }
            }

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var E = Object(r.createContext)();

            function O() {
                var e = Object(r.useContext)(E);
                return {
                    names: e.names,
                    addName: e.addName,
                    removeName: e.removeName,
                    selection: e.selection,
                    onChangeSelection: e.onChangeSelection
                }
            }

            function S(e) {
                var t = e.selection,
                    n = e.onChangeSelection,
                    c = e.children,
                    o = v(Object(r.useState)([]), 2),
                    i = o[0],
                    u = o[1];
                return a.a.createElement(E.Provider, {
                    value: {
                        names: i,
                        addName: function(e) {
                            u((function(t) {
                                return t.includes(e) ? t : [].concat(h(t), [e])
                            }))
                        },
                        removeName: function(e) {
                            u((function(t) {
                                return t.filter((function(t) {
                                    return t !== e
                                }))
                            }))
                        },
                        selection: t,
                        onChangeSelection: n
                    }
                }, c)
            }

            function j(e) {
                var t = Object.assign({}, e),
                    n = function() {
                        var e = Object(r.useContext)(E),
                            t = e.names,
                            n = e.selection,
                            a = e.onChangeSelection,
                            c = !u.a.isEmpty(t) && t.length === n.length;
                        return {
                            names: t,
                            checked: c,
                            handleChange: function(e) {
                                var n = e.target.checked;
                                a(n ? h(t) : [])
                            }
                        }
                    }(),
                    c = n.checked,
                    o = n.handleChange;
                return a.a.createElement(N, p({
                    label: "전체 선택",
                    checked: c,
                    onChange: o
                }, t))
            }

            function w(e) {
                var t = e.name,
                    n = e.disabled,
                    c = void 0 !== n && n,
                    o = b(e, f),
                    i = Object(r.useContext)(E),
                    u = i.addName,
                    l = i.removeName,
                    s = i.selection,
                    m = i.onChangeSelection,
                    d = s.includes(t);
                return Object(r.useEffect)((function() {
                    c ? l(t) : u(t)
                }), [c]), Object(r.useEffect)((function() {
                    return function() {
                        l(t)
                    }
                }), []), a.a.createElement(N, p({
                    label: "선택",
                    name: t,
                    disabled: c,
                    checked: d,
                    onChange: function(e) {
                        var n = e.target.checked ? [].concat(h(s), [t]) : s.filter((function(e) {
                            return e !== t
                        }));
                        m(n)
                    }
                }, o))
            }

            function N(e) {
                var t = e.label,
                    n = e.text,
                    r = e.partial,
                    c = void 0 !== r && r,
                    i = b(e, d),
                    u = Object(m.b)();
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("input", p({
                    type: "checkbox",
                    className: o()("lw_checkbox", {
                        partial: c
                    }),
                    id: u
                }, i)), a.a.createElement("label", {
                    htmlFor: u
                }, n || a.a.createElement("span", {
                    className: "blind"
                }, t)))
            }
            S.propTypes = {
                selection: s.a.array.isRequired,
                onChangeSelection: s.a.func.isRequired,
                children: s.a.node.isRequired
            }, w.propTypes = {
                name: s.a.any.isRequired,
                disabled: s.a.bool
            }, N.propTypes = {
                label: s.a.string.isRequired,
                text: s.a.string,
                partial: s.a.bool
            }
        },
        2582: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return ft
            }));
            var r = n(0),
                a = n.n(r),
                c = n(214),
                o = n(21),
                i = n.n(o),
                u = n(7),
                l = n.n(u),
                s = n(12),
                m = n.n(s),
                f = n(139),
                d = n(31),
                b = n(1696),
                p = n(1741),
                h = n(44),
                v = n(1702),
                y = n(142),
                g = n(1708),
                E = n(15),
                O = n(1693),
                S = n(1697),
                j = n(1698),
                w = n(37),
                N = n(1711),
                A = function(e) {
                    var t = Object(N.h)(),
                        n = Object(E.e)().data.isGsaas,
                        a = Object(f.a)().t;
                    return Object(r.useMemo)((function() {
                        var n = [{
                                id: "admin",
                                label: a("gnb.admin"),
                                activated: !0
                            }],
                            r = [].concat(n);
                        if (e) {
                            var c = e.map((function(e) {
                                    return e.lnbs
                                })).flat(),
                                o = function(e) {
                                    var n, r, a = null === (n = t.find((function(t) {
                                        return t.id === e
                                    }))) || void 0 === n ? void 0 : n.code;
                                    return !!(null === (r = c.find((function(e) {
                                        return (null == e ? void 0 : e.code) === a
                                    }))) || void 0 === r ? void 0 : r.accessible)
                                },
                                i = [{
                                    id: "member",
                                    label: a("lnb.service.hr"),
                                    activated: o(N.a.SERVICE_SUPPORT_MEMBER)
                                }, {
                                    id: "workflow",
                                    label: a("lnb.service.manageapproval"),
                                    activated: o(N.a.SERVICE_SUPPORT_WORKFLOW)
                                }, {
                                    id: "reserve",
                                    label: a("lnb.service.managereservation"),
                                    activated: o(N.a.SERVICE_SUPPORT_RESERVE)
                                }, {
                                    id: "pledge",
                                    label: a("lnb.service.pledge"),
                                    activated: o(N.a.SERVICE_SUPPORT_PLEDGE)
                                }, {
                                    id: "timeclock",
                                    label: a("lnb.service.attendance"),
                                    activated: o(N.a.SERVICE_SUPPORT_TIMECLOCK)
                                }, {
                                    id: "salary",
                                    label: a("lnb.service.salary"),
                                    activated: o(N.a.SERVICE_SUPPORT_SALARY)
                                }, {
                                    id: "rms",
                                    label: a("lnb.service.performancereview"),
                                    activated: o(N.a.SERVICE_SUPPORT_PERFORMANCE_REVIEW)
                                }, {
                                    id: "expense",
                                    label: a("lnb.service.expense"),
                                    activated: o(N.a.SERVICE_SUPPORT_EXPENSE)
                                }, {
                                    id: "bizcost",
                                    label: a("lnb.service.expenditure"),
                                    activated: o(N.a.SERVICE_SUPPORT_BIZCOST)
                                }, {
                                    id: "budget",
                                    label: a("lnb.service.budget"),
                                    activated: o(N.a.SERVICE_SUPPORT_BUDGET)
                                }, {
                                    id: "finance",
                                    label: a("lnb.service.accounting"),
                                    activated: o(N.a.SERVICE_SUPPORT_FINANCE)
                                }, {
                                    id: "sales",
                                    label: a("lnb.service.sales"),
                                    activated: o(N.a.SERVICE_SUPPORT_SALES)
                                }, {
                                    id: "tax",
                                    label: a("lnb.service.electaxinvoice"),
                                    activated: o(N.a.SERVICE_SUPPORT_TAX)
                                }, {
                                    id: "sca",
                                    label: a("lnb.service.managesupport"),
                                    activated: o(N.a.SERVICE_SUPPORT_SCA)
                                }];
                            r.push.apply(r, i)
                        }
                        return r.filter((function(e) {
                            return e.activated
                        }))
                    }), [a, n, e])
                },
                x = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        r = e.options,
                        o = e.disabled,
                        i = e.task,
                        u = Object(f.a)().t;
                    return a.a.createElement("div", {
                        className: "category_cover"
                    }, a.a.createElement(c.p, {
                        options: r,
                        selectedId: t,
                        onSelect: function(e) {
                            n(String(e.id))
                        },
                        disabled: o
                    }), !o && a.a.createElement("p", {
                        className: "sub_text"
                    }, u("adminauth.description.dropdown")), a.a.createElement("div", {
                        className: "task_area"
                    }, i))
                },
                _ = n(10),
                C = n(1694),
                k = function() {
                    return Object(h.c)({
                        type: "alert",
                        title: _.a.t("common.exception.tit"),
                        description: _.a.t("common.exception.desc"),
                        onConfirm: h.c.close
                    })
                },
                I = n(228),
                P = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function o(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, i)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                R = function(e, t) {
                    return {
                        authName: e,
                        authorityDetailIds: t.authorityDetails.filter((function(e) {
                            return e.hasAuth
                        })).map((function(e) {
                            return e.authId
                        }))
                    }
                },
                D = function(e, t, n) {
                    return P(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                        return regeneratorRuntime.wrap((function(r) {
                            for (;;) switch (r.prev = r.next) {
                                case 0:
                                    return r.abrupt("return", I.a.setSupportAuths(n.authoritySequence, n.menuKey, t, R(e, n)));
                                case 1:
                                case "end":
                                    return r.stop()
                            }
                        }), r)
                    })))
                },
                T = {
                    admin: {
                        type: g.d.ALL_FREE
                    }
                },
                q = function() {
                    return Object(g.e)({
                        freePlanInfo: T
                    })
                };

            function M(e, t, n, r, a, c, o) {
                try {
                    var i = e[c](o),
                        u = i.value
                } catch (e) {
                    return void n(e)
                }
                i.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function U(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var c = e.apply(t, n);

                        function o(e) {
                            M(c, r, a, o, i, "next", e)
                        }

                        function i(e) {
                            M(c, r, a, o, i, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return F(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? F(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var V = "OVER_MAX_AUTH_COUNT",
                B = "INVALID_PARAMETER",
                $ = "ALREADY_EXIST",
                Y = "BAD_REQUEST";

            function z(e) {
                var t = e.opened,
                    n = e.authSequence,
                    c = e.authName,
                    o = e.setAuthorityForm,
                    i = e.validate,
                    u = void 0 === i ? function() {
                        return ""
                    } : i,
                    l = e.onSave,
                    s = Object(f.a)().t,
                    m = L(Object(r.useState)(c), 2),
                    d = m[0],
                    p = m[1],
                    v = Object(r.useRef)(c),
                    y = L(Object(r.useState)(""), 2),
                    g = y[0],
                    E = y[1],
                    O = Object(b.c)();
                Object(r.useEffect)((function() {
                    p(c), E(""), v.current = c
                }), [t]);
                var S = function() {
                        var e = U(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (d === v.current) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(j.a)();
                                    case 3:
                                        o({
                                            opened: !1,
                                            authName: ""
                                        }), p("");
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    w = Object(r.useRef)(!1),
                    N = function() {
                        var e = U(regeneratorRuntime.mark((function e() {
                            var t, r, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!(t = u(d))) {
                                            e.next = 4;
                                            break
                                        }
                                        return E(t), e.abrupt("return");
                                    case 4:
                                        if (r = d.trim(), !w.current) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 7:
                                        if (w.current = !0, e.prev = 8, n) {
                                            e.next = 14;
                                            break
                                        }
                                        return e.next = 12, O.post("/admin/admin-auth/auths", {
                                            authName: r,
                                            accessSiteIds: [],
                                            menuCounts: []
                                        });
                                    case 12:
                                        e.next = 16;
                                        break;
                                    case 14:
                                        return e.next = 16, O.patch("".concat("/admin/admin-auth/auths", "/").concat(n), {
                                            authName: r
                                        });
                                    case 16:
                                        o({
                                            opened: !1,
                                            authName: ""
                                        }), l(n, r), e.next = 34;
                                        break;
                                    case 20:
                                        e.prev = 20, e.t0 = e.catch(8), a = e.t0.response.data.code, e.t1 = a, e.next = e.t1 === V ? 26 : e.t1 === $ ? 28 : e.t1 === Y ? 30 : (e.t1 === B || e.t1, 32);
                                        break;
                                    case 26:
                                        return Object(h.c)({
                                            type: "alert",
                                            title: _.a.t("admineauth.authlist.add.alert"),
                                            onConfirm: h.c.close
                                        }), e.abrupt("break", 34);
                                    case 28:
                                        return E(s("adminauth.addtemplate.ertxt.overlap")), e.abrupt("break", 34);
                                    case 30:
                                        return E(s("adminauth.addtemplate.ertxt.nospecialchar")), e.abrupt("break", 34);
                                    case 32:
                                        return k(), e.abrupt("break", 34);
                                    case 34:
                                        return e.prev = 34, w.current = !1, e.finish(34);
                                    case 37:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [8, 20, 34, 37]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return a.a.createElement(a.a.Fragment, null, t && a.a.createElement(C.a, {
                    className: "layer_container"
                }, a.a.createElement("div", {
                    className: "ly_wrap dimmed"
                }, a.a.createElement("div", {
                    className: "ly_common ly_security_authorization "
                }, a.a.createElement("h3", {
                    className: "tit"
                }, s(n ? "adminauth.more.modifyname" : "adminauth.btn.addtemplate")), a.a.createElement("div", {
                    className: "input_wrap"
                }, a.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: s("adminauth.addtemplate.plhd"),
                    maxLength: 50,
                    value: d,
                    onChange: function(e) {
                        var t = e.target.value;
                        E(u(t)), p(t)
                    }
                }), a.a.createElement("label", {
                    className: "blind"
                }, s("admineauth.input.authname.lbl"))), g && a.a.createElement("p", {
                    className: "alert"
                }, g), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: S
                }, s("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: N
                }, s("common.confirm"))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: S
                }, s("common.close"))))))
            }
            z.propTypes = {
                opened: m.a.bool.isRequired,
                authSequence: m.a.number,
                authName: m.a.string,
                setAuthorityForm: m.a.func.isRequired,
                validate: m.a.func,
                onSave: m.a.func
            };
            var X = n(140),
                G = n(1712),
                H = n(1719);

            function W(e) {
                return (W = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function K(e, t, n, r, a, c, o) {
                try {
                    var i = e[c](o),
                        u = i.value
                } catch (e) {
                    return void n(e)
                }
                i.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function J(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var c = e.apply(t, n);

                        function o(e) {
                            K(c, r, a, o, i, "next", e)
                        }

                        function i(e) {
                            K(c, r, a, o, i, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function Q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function ee(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function te(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ee(Object(n), !0).forEach((function(t) {
                        ne(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ee(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function ne(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != W(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != W(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == W(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var re = "/admin/delegate/domains",
                ae = function(e) {
                    return te(te({}, e), {}, {
                        expireDate: X.DateTime.fromISO(e.delegateExpirationDate).toLocaleString(X.DateTime.DATE_FULL),
                        expireDateYear: X.DateTime.fromISO(e.delegateExpirationDate).year,
                        expireDateMonth: X.DateTime.fromISO(e.delegateExpirationDate).month,
                        expireDateDay: X.DateTime.fromISO(e.delegateExpirationDate).day
                    })
                };

            function ce(e) {
                var t = e.fetchDelegationData,
                    n = Object(f.a)().t,
                    c = Object(b.c)(),
                    o = Object(E.e)().data.userIdNo,
                    u = Object(O.g)().params.managerId,
                    l = Q(Object(r.useState)({}), 2),
                    s = l[0],
                    m = l[1],
                    d = Q(Object(r.useState)({
                        name: ""
                    }), 2),
                    p = d[0],
                    v = d[1],
                    y = Object(G.a)("".concat(re, "/info"), (function(e) {
                        return ae(e.data)
                    })),
                    g = y.data,
                    S = y.setData,
                    j = y.reloadData;
                Object(r.useEffect)((function() {
                    c.post("/contact/adminapi/v1/users/by-ids", {
                        userIds: [u],
                        excludeAdditionalUser: !0,
                        searchOnlyDomain: !1
                    }).then((function(e) {
                        var t = e.data;
                        m({
                            name: t[0].name,
                            email: t[0].accountId
                        })
                    }))
                }), []);
                var w = function() {
                        var e = J(regeneratorRuntime.mark((function e() {
                            var r, a, i, u;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (p.id) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", Object(h.c)({
                                            title: n("adminauth.supremeadmin.errtxt.blank"),
                                            type: "alert",
                                            onConfirm: h.c.close
                                        }));
                                    case 2:
                                        if (p.id != o) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", Object(h.c)({
                                            title: n("adminauth.supremedelegate.select.alert"),
                                            type: "alert",
                                            onConfirm: h.c.close
                                        }));
                                    case 4:
                                        return e.prev = 4, e.next = 7, c.post("".concat(re, "/mail"), {
                                            userIdNo: p.id
                                        });
                                    case 7:
                                        r = e.sent, a = r.data, S(ae(a)), t(!0), e.next = 17;
                                        break;
                                    case 13:
                                        e.prev = 13, e.t0 = e.catch(4), "NOT_EXIST_PRIVATE_EMAIL" === (null === e.t0 || void 0 === e.t0 || null === (i = e.t0.response) || void 0 === i || null === (u = i.data) || void 0 === u ? void 0 : u.code) && Object(h.c)({
                                            title: n("adminauth.supremeadmin.alert.noemail"),
                                            type: "alert",
                                            onConfirm: h.c.close
                                        }), v({
                                            name: ""
                                        });
                                    case 17:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [4, 13]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    N = function() {
                        var e = J(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(h.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: n("adminauth.supremeadmin.cancel.layertitle"),
                                                description: n("adminauth.supremeadmin.confirmcancel"),
                                                confirmLabel: n("btn.canceldelegation"),
                                                onConfirm: e,
                                                cancelLabel: n("common.close"),
                                                onCancel: t
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, c.post("".concat(re, "/cancel"));
                                    case 4:
                                        t(!0), j();
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return a.a.createElement(O.d, {
                    className: "security",
                    title: n("adminauth.supremedelegate.lyrtit")
                }, a.a.createElement("ol", {
                    className: "lw_step_box step_box_empowerment"
                }, a.a.createElement("li", {
                    className: i()("item", {
                        fold: null == g ? void 0 : g.delegatingYn
                    })
                }, a.a.createElement("h4", {
                    className: "tit"
                }, n("adminauth.supremedelegate.select.header")), a.a.createElement("em", {
                    className: "target_user"
                }, null == g ? void 0 : g.toBeTopManagerName), a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold"
                }, a.a.createElement("i", null, n("common.opn.open"))), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("strong", {
                    className: "sub_tit"
                }, n("adminauth.supremedelegate.select.desc1")), a.a.createElement("p", {
                    className: "desc"
                }, n("adminauth.supremedelegate.select.desc2")), a.a.createElement("div", {
                    className: "srch_member"
                }, a.a.createElement("div", {
                    className: "task is_typing"
                }, a.a.createElement(H.c, {
                    name: "toBeTopManagerName",
                    placeholder: n("adminauth.supremedelegate.select.plhd"),
                    value: p.name,
                    params: {
                        kinds: ["DOMAIN_USER"]
                    },
                    getValueFromItem: function(e) {
                        return e.id
                    },
                    getLabelFromItem: function(e) {
                        return e.name
                    },
                    onChange: function(e) {
                        var t = e.target,
                            n = t.name,
                            r = t.value;
                        v(n ? te(te({}, p), {}, {
                            id: r
                        }) : {
                            name: p.name
                        })
                    }
                }))), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_next",
                    onClick: w
                }, n("common.next"))))), a.a.createElement("li", {
                    className: i()("item", {
                        fold: !(null != g && g.delegatingYn)
                    })
                }, a.a.createElement("h4", {
                    className: "tit"
                }, n("adminauth.supremedelegate.accept.header")), a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold"
                }, a.a.createElement("i", null, n("common.opn.open"))), (null == g ? void 0 : g.delegatingYn) && a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: n("adminauth.supremedelegate.accept.system", {
                            name: '<strong class="target">' + g.toBeTopManagerName + "</strong>",
                            interpolation: {
                                escapeValue: !1
                            }
                        })
                    }
                }), a.a.createElement("strong", {
                    className: "warning"
                }, n("adminauth.supremedelegate.until", {
                    yyyy: g.expireDateYear,
                    mm: g.expireDateMonth,
                    dd: g.expireDateDay
                })), a.a.createElement("div", {
                    className: "send_area"
                }, a.a.createElement("span", {
                    className: "user"
                }, a.a.createElement("span", {
                    className: "name"
                }, s.name), " ", a.a.createElement("em", null, s.email)), a.a.createElement("i", {
                    className: "ico_arrow"
                }), a.a.createElement("span", {
                    className: "user recipient"
                }, a.a.createElement("span", {
                    className: "name"
                }, g.toBeTopManagerName), " ", a.a.createElement("em", null, g.toBeTopManagerEmail))), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_cancel",
                    onClick: N
                }, n("btn.canceldelegation")))))))
            }
            ce.propTypes = {
                fetchDelegationData: m.a.func.isRequired
            };
            var oe = n(1703),
                ie = n(175),
                ue = n(1727),
                le = n(1691),
                se = "detail",
                me = "managers",
                fe = [{
                    label: a.a.createElement(le.a, null, (function(e) {
                        return e("adminauth.setting.tabtit")
                    })),
                    value: se
                }, {
                    label: a.a.createElement(le.a, null, (function(e) {
                        return e("adminauth.adminlist.tabtit")
                    })),
                    value: me
                }];

            function de(e) {
                var t = e.task,
                    n = e.selectedTab,
                    r = e.setSelectedTab;
                return a.a.createElement("div", {
                    className: "tab_cover"
                }, a.a.createElement("ul", {
                    className: "tab_list",
                    role: "tablist"
                }, fe.map((function(e) {
                    var t = e.label,
                        c = e.value;
                    return a.a.createElement("li", {
                        key: c,
                        className: i()({
                            selected: c === n
                        })
                    }, a.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        onClick: Object(w.a)((function() {
                            return r(c)
                        }))
                    }, t))
                }))), a.a.createElement("div", {
                    className: "task_area"
                }, t))
            }

            function be(e) {
                return (be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function pe(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function he(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? pe(Object(n), !0).forEach((function(t) {
                        ve(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : pe(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function ve(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != be(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != be(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == be(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ye(e, t, n, r, a, c, o) {
                try {
                    var i = e[c](o),
                        u = i.value
                } catch (e) {
                    return void n(e)
                }
                i.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function ge(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var c = e.apply(t, n);

                        function o(e) {
                            ye(c, r, a, o, i, "next", e)
                        }

                        function i(e) {
                            ye(c, r, a, o, i, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function Ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Oe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Oe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            de.propTypes = {
                task: m.a.node,
                selectedTab: m.a.string,
                setSelectedTab: m.a.func
            };
            var Se = function(e) {
                    return "/admin/admin-auth/auths/".concat(e, "/users")
                },
                je = function(e, t) {
                    return {
                        userIds: void 0 === t ? e : e.slice(20 * (t - 1), 20 * t),
                        excludeAdditionalUser: !0,
                        searchOnlyDomain: !1,
                        excludeResignedUser: !1,
                        excludeAwaitingUser: !1
                    }
                };

            function we(e) {
                var t, n, o, u = e.authSequence,
                    s = e.authName,
                    m = e.delegationData,
                    d = e.fetchDelegationData,
                    p = void 0 === d ? l.a.noop : d,
                    v = e.setSelectedTab,
                    y = void 0 === v ? l.a.noop : v,
                    g = e.isEmptyAuth,
                    S = e.onConfirmEmptyAuthAlert,
                    w = void 0 === S ? l.a.noop : S,
                    N = Object(f.a)().t,
                    A = Ee(Object(r.useState)({}), 2),
                    x = A[0],
                    _ = A[1],
                    C = function() {
                        var e = ge(regeneratorRuntime.mark((function e() {
                            var t, n, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, ie.a.show(), e.next = 4, I.get(Se(u));
                                    case 4:
                                        if (t = e.sent, n = t.data, 1 !== M || !n.userIdNos.length) {
                                            e.next = 12;
                                            break
                                        }
                                        return e.next = 9, I.post("/contact/adminapi/v1/users/by-ids", je(n.userIdNos, 1));
                                    case 9:
                                        e.t0 = e.sent, e.next = 13;
                                        break;
                                    case 12:
                                        e.t0 = [];
                                    case 13:
                                        r = e.t0, _({
                                            topAdminAuth: n.topAdminAuth,
                                            managers: (null == r ? void 0 : r.data) || [],
                                            userIdNos: n.userIdNos
                                        }), U(1), p(n.topAdminAuth);
                                    case 17:
                                        return e.prev = 17, ie.a.hide(), e.finish(17);
                                    case 20:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 17, 20]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    I = Object(b.c)(),
                    P = Object(O.f)(),
                    R = Object(E.e)(),
                    D = R.data.domainId,
                    T = R.ui.view,
                    q = Ee(Object(r.useState)(1), 2),
                    M = q[0],
                    U = q[1];
                Object(r.useEffect)((function() {
                    C()
                }), [u]), Object(r.useEffect)((function() {
                    var e = function() {
                        var e = ge(regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, I.post("/contact/adminapi/v1/users/by-ids", je(x.userIdNos, M));
                                    case 2:
                                        t = e.sent, n = t.data, _(he(he({}, x), {}, {
                                            managers: n
                                        }));
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                    x.userIdNos && e(), T === E.d.SMALL ? window.scrollTo(0, 0) : $.current.scrollTop = 0
                }), [M]);
                var L = (null == x ? void 0 : x.topAdminAuth) && m.hasDelegateAuth,
                    F = Object(oe.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: ge(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(j.a)();
                                        case 3:
                                            F.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, N("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                V(e.selectedItems)
                            }
                        }, N("common.confirm")))
                    }), {
                        inTenantRange: !0,
                        excludeAdditionalUser: !0
                    }),
                    V = function() {
                        var e = ge(regeneratorRuntime.mark((function e(t) {
                            var n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (F.close(), !g) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.abrupt("return", Object(h.c)({
                                            title: N("adminauth.mmbr.alert.notset.lyrtit"),
                                            description: "".concat(N("adminauth.mmbr.alert.notset.desc01", {
                                                auth: s
                                            }), " ").concat(N("adminauth.mmbr.alert.notset.desc02")),
                                            type: "alert",
                                            onConfirm: function() {
                                                h.c.close(), w()
                                            }
                                        }));
                                    case 3:
                                        if (n = t.filter((function(e) {
                                                return e.domainId === parseInt(D) || "USER" !== e.authorityLevel
                                            })).map((function(e) {
                                                return "".concat(e.domainId, ":").concat(e.id)
                                            })), !(t.length > n.length)) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.next = 7, Object(h.c)((function(e) {
                                            return {
                                                type: "confirm",
                                                title: N("adminauth.adminlist.alert.desc.tenant"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 7:
                                        if (0 !== n.length) {
                                            e.next = 9;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 9:
                                        return e.next = 11, I.post(Se(u), {
                                            contactAuthLevel: 100,
                                            domainId: D,
                                            userIdNosWithDomainId: n
                                        });
                                    case 11:
                                        C();
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    B = function() {
                        P.push("#delegate/".concat(x.managers[0].id))
                    },
                    $ = Object(r.createRef)(),
                    Y = (null == x ? void 0 : x.topAdminAuth) && m.hasDelegateAuth,
                    z = (null == x ? void 0 : x.topAdminAuth) && !m.hasDelegateAuth && m.delegatingYn;
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "settings_header"
                }, a.a.createElement("em", {
                    className: "title"
                }, s), a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement(Ne, {
                    isDelegatable: L,
                    isTopAdminAuth: null == x ? void 0 : x.topAdminAuth,
                    className: "lw_btn_point",
                    onClickDelegate: B,
                    onClickAddManager: F.open
                }))), a.a.createElement(de, {
                    setSelectedTab: y,
                    selectedTab: me,
                    task: a.a.createElement(Ne, {
                        isDelegatable: L,
                        isTopAdminAuth: null == x ? void 0 : x.topAdminAuth,
                        onClickDelegate: B,
                        onClickAddManager: F.open
                    })
                }), a.a.createElement("div", {
                    className: "tb_info_area"
                }, a.a.createElement("span", {
                    className: "text"
                }, s, a.a.createElement("em", {
                    className: "count"
                }, null == x || null === (t = x.userIdNos) || void 0 === t ? void 0 : t.length))), a.a.createElement("div", {
                    className: "lw_table tb_security_cols_head tb_administrator"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th profile"
                }, a.a.createElement("i", {
                    className: "blind"
                }, N("common.profile"))), a.a.createElement("div", {
                    className: "lw_th user"
                }, N("serviceauth.mmbr.name.lbl")), a.a.createElement("div", {
                    className: "lw_th team"
                }, N("serviceauth.mmbr.orgposition.lbl")), a.a.createElement("div", {
                    className: "lw_th authority"
                }, N("serviceauth.mmbr.auth.lbl")))), a.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: $
                }, null != x && null !== (n = x.managers) && void 0 !== n && n.length ? a.a.createElement("div", {
                    className: "lw_table tb_security_cols tb_administrator"
                }, x.managers.map((function(e) {
                    var t, n = "RESIGN" === e.status;
                    return a.a.createElement("div", {
                        className: i()("lw_tr", {
                            removed: n
                        }),
                        key: e.id
                    }, a.a.createElement("div", {
                        className: "lw_td profile"
                    }, a.a.createElement("span", {
                        className: "thumb_cover"
                    }, a.a.createElement("img", {
                        src: e.photoUrl,
                        alt: N("common.profile")
                    }))), a.a.createElement("div", {
                        className: "lw_td user"
                    }, a.a.createElement("strong", {
                        className: "name"
                    }, e.name, a.a.createElement("span", {
                        className: "en_name"
                    }, e.i18nName), n && a.a.createElement("span", {
                        className: "label_remove"
                    }, "(", N("common.mmbr.remove"), ")")), a.a.createElement("span", {
                        className: "email"
                    }, e.accountId)), a.a.createElement("div", {
                        className: "lw_td team"
                    }, a.a.createElement("span", {
                        className: "team_name"
                    }, e.orgUnitName), a.a.createElement("span", {
                        className: "position"
                    }, e.positionName)), a.a.createElement("div", {
                        className: "lw_td authority"
                    }, a.a.createElement("strong", {
                        className: "title"
                    }, N("serviceauth.mmbr.auth.lbl")), Y && a.a.createElement("button", {
                        type: "button",
                        onClick: B
                    }, m.delegatingYn ? N("adminauth.adminlist.status.pending") : N("groupcompany.delegate.btn.delegate")), z && a.a.createElement("span", null, N("adminauth.adminlist.status.pending")), !(null != x && x.topAdminAuth) && a.a.createElement("button", {
                        type: "button",
                        className: "revoked",
                        onClick: (t = e.id, ge(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(h.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: N("adminauth.removeauth.lyrtit"),
                                                description: N("adminauth.removeauth.desc", {
                                                    auth: s
                                                }),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, I.delete("".concat(Se(u), "/").concat(t));
                                    case 4:
                                        if (!e.sent.data) {
                                            e.next = 9;
                                            break
                                        }
                                        return k(), e.abrupt("return");
                                    case 9:
                                        C();
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        }))))
                    }, N("adminauth.removeauth.btn.remove"))))
                }))) : a.a.createElement(c.h, {
                    icon: "data",
                    title: N("adminauth.mmbr.emptytxt.tit"),
                    desc: N("adminauth.mmbr.emptytxt.desc")
                })), !(null == x || null === (o = x.userIdNos) || void 0 === o || !o.length) && a.a.createElement(ue.c, {
                    itemTotal: x.userIdNos.length,
                    itemMaxCountPerPage: 20,
                    page: M,
                    onChangePage: U
                }))
            }

            function Ne(e) {
                var t = e.isDelegatable,
                    n = e.showDelegation,
                    r = void 0 === n || n,
                    c = e.isTopAdminAuth,
                    o = e.className,
                    i = e.onClickDelegate,
                    u = e.onClickAddManager,
                    l = Object(f.a)().t;
                return t ? r && a.a.createElement("button", {
                    type: "button",
                    className: o,
                    onClick: i
                }, l("adminauth.supremedelegate.lyrtit")) : !c && a.a.createElement("button", {
                    type: "button",
                    className: o,
                    onClick: u
                }, l("adminauth.adminlist.btn.add"))
            }
            we.propTypes = {
                authSequence: m.a.number.isRequired,
                authName: m.a.string,
                setSelectedTab: m.a.func,
                delegationData: m.a.object,
                fetchDelegationData: m.a.func,
                isEmptyAuth: m.a.bool,
                onConfirmEmptyAuthAlert: m.a.func
            }, Ne.propTypes = {
                isDelegatable: m.a.bool,
                showDelegation: m.a.bool,
                isTopAdminAuth: m.a.bool,
                className: m.a.string,
                onClickDelegate: m.a.func,
                onClickAddManager: m.a.func
            };
            var Ae = n(1750);

            function xe(e) {
                return function(e) {
                    if (Array.isArray(e)) return _e(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _e(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _e(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Ce = function(e) {
                var t = e.menu,
                    n = Object(f.a)().t,
                    r = Object(Ae.e)(),
                    c = r.names,
                    o = r.selection,
                    i = r.onChangeSelection,
                    u = !l.a.isEmpty(o),
                    s = u && o.length < t.lnbs.length;
                return a.a.createElement(Ae.a, {
                    label: n("form.template.blind.selectall"),
                    checked: u,
                    partial: s,
                    onChange: function(e) {
                        var t = e.target.checked;
                        i(t || s ? xe(c) : [])
                    }
                })
            };

            function ke(e) {
                return (ke = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ie(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ke(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != ke(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ke(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Pe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Re(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Re(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Re(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var De = function(e) {
                var t, n = e.menu,
                    c = e.codes,
                    o = e.setCodes,
                    u = Object(f.a)().t,
                    l = Pe(Object(r.useState)(!1), 2),
                    s = l[0],
                    m = l[1];
                return a.a.createElement("li", {
                    className: i()("item", {
                        expanded: s
                    })
                }, n.lnbs && 0 !== n.lnbs.length && a.a.createElement("button", {
                    type: "button",
                    className: "btn_expand",
                    onClick: function() {
                        m(!s)
                    }
                }, u(s ? "common.opn.open" : "common.opn.fold")), a.a.createElement(Ae.d, {
                    selection: c[n.code],
                    onChangeSelection: (t = n.code, function(e) {
                        o(Object.assign(Object.assign({}, c), Ie({}, t, e)))
                    })
                }, n.lnbs && 0 !== n.lnbs.length ? a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "status"
                }, a.a.createElement("span", {
                    className: "chk"
                }, a.a.createElement(Ce, {
                    menu: n
                })), a.a.createElement("span", {
                    className: "service_title"
                }, n.name, " (", a.a.createElement("em", {
                    className: "count"
                }, c[n.code].length), "/", a.a.createElement("span", {
                    className: "total"
                }, n.selectableCount), ")")), a.a.createElement("ul", {
                    className: "authority_tree"
                }, n.lnbs && n.lnbs.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.code
                    }, a.a.createElement("span", {
                        className: "tree_item"
                    }, a.a.createElement("span", {
                        className: "service"
                    }, a.a.createElement(Ae.b, {
                        name: e.code,
                        text: e.name
                    }))))
                })))) : a.a.createElement("div", {
                    className: "status"
                }, a.a.createElement("span", {
                    className: "chk"
                }, a.a.createElement(Ae.b, {
                    name: n.code
                })), a.a.createElement("span", {
                    className: "service_title"
                }, n.name))))
            };

            function Te(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return qe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function qe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Me = function(e) {
                var t = e.isEditing,
                    n = e.authName,
                    o = e.menuData,
                    i = e.onChange,
                    u = Object(f.a)().t,
                    l = Te(Object(r.useState)({}), 2),
                    s = l[0],
                    m = l[1],
                    d = Te(Object(r.useState)([]), 2),
                    b = d[0],
                    p = d[1],
                    h = Object(r.useMemo)((function() {
                        return 0 === Object.values(s).flat().length
                    }), [s]);
                Object(r.useEffect)((function() {
                    var e = o.authorityDetails.reduce((function(e, t) {
                        var n, r = t.authId,
                            a = t.authName,
                            c = t.authLevel,
                            o = t.hasAuth,
                            i = t.parentAuthId;
                        return 1 === c ? (n = {
                            code: r,
                            name: a,
                            accessible: o,
                            selectable: !0,
                            accessibleCount: 0,
                            selectableCount: 0,
                            lnbs: []
                        }, e.concat(n)) : e.map((function(e) {
                            return e.code === i ? (e.lnbs.push({
                                code: r,
                                accessible: o,
                                name: a
                            }), Object.assign(Object.assign({}, e), {
                                accessibleCount: e.accessibleCount + (o ? 1 : 0),
                                selectableCount: e.selectableCount + 1
                            })) : e
                        }))
                    }), []);
                    p(e), m(Object.fromEntries(e.map((function(e) {
                        if (0 === e.lnbs.length) return [e.code, e.accessible ? [e.code] : []];
                        var t = e.lnbs.reduce((function(e, t) {
                            return t.accessible && e.push(t.code), e
                        }), []);
                        return [e.code, t]
                    }))))
                }), [o]);
                var v = function(e) {
                    var t = Object.entries(e).filter((function(e) {
                            return Te(e, 2)[1].length > 0
                        })).flat(2),
                        n = Object.assign(Object.assign({}, o), {
                            authorityDetails: o.authorityDetails.map((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    hasAuth: t.includes(e.authId)
                                })
                            }))
                        });
                    i(n), m(e)
                };
                return a.a.createElement("div", {
                    className: "lw_table_scroll"
                }, t ? a.a.createElement("ul", {
                    className: "settings_list"
                }, null == b ? void 0 : b.map((function(e) {
                    return a.a.createElement(De, {
                        key: e.code,
                        menu: e,
                        codes: s,
                        setCodes: v
                    })
                }))) : h ? a.a.createElement(c.h, {
                    icon: "data",
                    title: u("adminauth.authlist.emptytxt.tit", {
                        auth: n
                    }),
                    desc: u("adminauth.authlist.emptytxt.desc2")
                }) : a.a.createElement("div", {
                    className: "lw_table tb_rows tb_authority"
                }, null == b ? void 0 : b.map((function(e) {
                    var t;
                    return e.accessible && a.a.createElement("div", {
                        className: "lw_tr",
                        key: e.code
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement("span", {
                        className: "service_title"
                    }, e.name, " ", 0 !== e.accessibleCount && a.a.createElement(a.a.Fragment, null, "(", a.a.createElement("em", {
                        className: "count"
                    }, e.accessibleCount), "/", a.a.createElement("span", {
                        className: "total"
                    }, e.selectableCount), ")"), 0 === e.accessibleCount && a.a.createElement(a.a.Fragment, null, "(", a.a.createElement("em", {
                        className: "count"
                    }, "1"), "/", a.a.createElement("span", {
                        className: "total"
                    }, "1"), ")"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("ul", {
                        className: "service_list"
                    }, null === (t = e.lnbs) || void 0 === t ? void 0 : t.map((function(e) {
                        return e.accessible && a.a.createElement("li", {
                            key: e.code
                        }, e.name)
                    })))))
                }))))
            };

            function Ue(e) {
                return (Ue = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Le(e, t, n, r, a, c, o) {
                try {
                    var i = e[c](o),
                        u = i.value
                } catch (e) {
                    return void n(e)
                }
                i.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function Fe(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var c = e.apply(t, n);

                        function o(e) {
                            Le(c, r, a, o, i, "next", e)
                        }

                        function i(e) {
                            Le(c, r, a, o, i, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function Ve(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || Xe(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Be(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function $e(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Be(Object(n), !0).forEach((function(t) {
                        Ye(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Be(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Ye(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ue(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Ue(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ue(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ze(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ge(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Xe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Xe(e, t) {
                if (e) {
                    if ("string" == typeof e) return Ge(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ge(e, t) : void 0
                }
            }

            function Ge(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var He = {
                    partners: a.a.createElement(le.a, null, (function(e) {
                        return e("common.partnerconsole")
                    })),
                    developers: "Developers"
                },
                We = function(e) {
                    return {
                        basicAuths: e.basicAdminAuths,
                        customAuths: e.userDefinedAdminAuths
                    }
                },
                Ke = function(e, t) {
                    return l.a.concat(e.basicAuths, e.customAuths).find((function(e) {
                        return e.authSequence === t
                    })) || e.basicAuths[0]
                },
                Je = function(e) {
                    var t = e.aCodes,
                        n = e.codes,
                        r = e.rawMenus,
                        a = {},
                        c = r.map((function(e) {
                            var r = e.lnbs.filter((function(e) {
                                    return -1 !== n.indexOf(e.code)
                                })).map((function(e) {
                                    return {
                                        code: e.code,
                                        name: e.name,
                                        accessible: -1 !== t.indexOf(e.code)
                                    }
                                })),
                                c = r.filter((function(e) {
                                    return e.accessible
                                })).map((function(e) {
                                    return e.code
                                })),
                                o = c.length,
                                i = r.length;
                            return a[e.code] = c, {
                                code: e.code,
                                name: e.name,
                                lnbs: r,
                                accessibleCount: o,
                                selectableCount: i,
                                selectable: -1 !== n.indexOf(e.code),
                                accessible: -1 !== t.indexOf(e.code) && !!o
                            }
                        }));
                    return {
                        accessibleMenuCodes: a,
                        menus: c
                    }
                },
                Qe = function(e) {
                    var t = e.aCodes;
                    return e.rawSites.reduce((function(e, n) {
                        if (!He[n.accessSiteId]) return e;
                        var r = -1 !== t.indexOf(n.accessSiteId);
                        return {
                            sites: [].concat(ze(e.sites), [{
                                code: n.accessSiteId,
                                name: He[n.accessSiteId],
                                accessible: r,
                                selectable: !0,
                                accessibleCount: r ? 1 : 0,
                                selectableCount: 1
                            }]),
                            accessibleSiteIds: $e($e({}, e.accessibleSiteIds), {}, Ye({}, n.accessSiteId, r ? [n.accessSiteId] : []))
                        }
                    }), {
                        sites: [],
                        accessibleSiteIds: {}
                    })
                };

            function Ze(e, t, n, r, a, c, o) {
                try {
                    var i = e[c](o),
                        u = i.value
                } catch (e) {
                    return void n(e)
                }
                i.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function et(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return tt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? tt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function tt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var nt = function() {
                var e = Object(b.c)(),
                    t = et(Object(r.useState)({}), 2),
                    n = t[0],
                    a = t[1];
                return {
                    data: n,
                    fetchData: function() {
                        var t, n = (t = regeneratorRuntime.mark((function t(n) {
                            var r, c;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (n) {
                                            t.next = 2;
                                            break
                                        }
                                        return t.abrupt("return");
                                    case 2:
                                        return t.prev = 2, ie.a.show(), t.next = 6, e.get("/admin/delegate/domains/status");
                                    case 6:
                                        r = t.sent, c = r.data, a(c);
                                    case 9:
                                        return t.prev = 9, ie.a.hide(), t.finish(9);
                                    case 12:
                                    case "end":
                                        return t.stop()
                                }
                            }), t, null, [
                                [2, , 9, 12]
                            ])
                        })), function() {
                            var e = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var c = t.apply(e, n);

                                function o(e) {
                                    Ze(c, r, a, o, i, "next", e)
                                }

                                function i(e) {
                                    Ze(c, r, a, o, i, "throw", e)
                                }
                                o(void 0)
                            }))
                        });
                        return function(e) {
                            return n.apply(this, arguments)
                        }
                    }()
                }
            };

            function rt(e) {
                return (rt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function at() {
                return (at = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function ct(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function ot(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ct(Object(n), !0).forEach((function(t) {
                        it(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ct(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function it(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != rt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != rt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == rt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ut(e, t, n, r, a, c, o) {
                try {
                    var i = e[c](o),
                        u = i.value
                } catch (e) {
                    return void n(e)
                }
                i.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function lt(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var c = e.apply(t, n);

                        function o(e) {
                            ut(c, r, a, o, i, "next", e)
                        }

                        function i(e) {
                            ut(c, r, a, o, i, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function st(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, i = [],
                            u = !0,
                            l = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (i.push(r.value), i.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return mt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? mt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function mt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function ft() {
                var e, t, n, o, u, s = Object(f.a)().t,
                    m = Object(E.e)(),
                    _ = m.ui.view,
                    C = m.data.domainId,
                    R = q().isFreePlan,
                    T = Object(d.j)().authSequence,
                    M = Object(b.c)(),
                    U = function() {
                        var e = Ve(Object(r.useState)({}), 2),
                            t = e[0],
                            n = e[1],
                            a = Ve(Object(r.useState)({}), 2),
                            c = a[0],
                            o = a[1],
                            i = Ve(Object(r.useState)({}), 2),
                            u = i[0],
                            l = i[1],
                            s = Ve(Object(r.useState)({}), 2),
                            m = s[0],
                            f = s[1],
                            d = Object(b.c)(),
                            p = Object(N.e)(),
                            h = function() {
                                var e = Fe(regeneratorRuntime.mark((function e(t) {
                                    var r, a, c, o, i;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.prev = 0, ie.a.show(), e.next = 4, d.get("/admin/admin-auth/auths");
                                            case 4:
                                                return r = e.sent, a = We(r.data), n(a), c = t ? Ke(a, parseInt(t)) : a.basicAuths[0], o = c.authSequence, i = c.authName, e.next = 10, v(o, i);
                                            case 10:
                                                return e.prev = 10, ie.a.hide(), e.finish(10);
                                            case 13:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [0, , 10, 13]
                                    ])
                                })));
                                return function(t) {
                                    return e.apply(this, arguments)
                                }
                            }(),
                            v = function() {
                                var e = Fe(regeneratorRuntime.mark((function e(t, n) {
                                    var r, a, c, i, u, s, m, b, h, v, y, g, E, O;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.prev = 0, ie.a.show(), e.next = 4, Promise.all([d.get("".concat("/admin/admin-auth/auths", "/").concat(t, "/accessible-menucodes")), d.get("".concat("/admin/admin-auth/auths", "/").concat(t, "/menucodes")), d.get("/admin/admin-auth/access-sites")]);
                                            case 4:
                                                r = e.sent, a = Ve(r, 3), c = a[0].data, i = a[1].data, u = a[2].data, s = Je({
                                                    aCodes: c,
                                                    codes: i,
                                                    rawMenus: p
                                                }), m = s.menus, b = s.accessibleMenuCodes, h = Qe({
                                                    aCodes: c,
                                                    rawSites: u
                                                }), v = h.sites, y = h.accessibleSiteIds, g = [].concat(ze(m), ze(v)), E = !g.some((function(e) {
                                                    return e.accessible
                                                })), o({
                                                    menus: g,
                                                    authSequence: t,
                                                    authName: n,
                                                    isEmpty: E
                                                }), O = $e($e({}, b), y), l(O), f(O);
                                            case 17:
                                                return e.prev = 17, ie.a.hide(), e.finish(17);
                                            case 20:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [0, , 17, 20]
                                    ])
                                })));
                                return function(t, n) {
                                    return e.apply(this, arguments)
                                }
                            }(),
                            y = function() {
                                var e = Fe(regeneratorRuntime.mark((function e() {
                                    var t, r;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, d.get("/admin/admin-auth/auths");
                                            case 2:
                                                return t = e.sent, r = We(t.data), n(r), e.abrupt("return", r);
                                            case 6:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })));
                                return function() {
                                    return e.apply(this, arguments)
                                }
                            }();
                        return {
                            fetchData: h,
                            list: t,
                            fetchList: y,
                            detail: c,
                            fetchDetail: v,
                            setDetail: o,
                            accessibleCodes: u,
                            setAccessibleCodes: l,
                            lastAccessibleCodes: m
                        }
                    }(),
                    L = U.fetchData,
                    F = U.list,
                    V = U.fetchList,
                    B = U.detail,
                    $ = U.fetchDetail,
                    Y = U.setDetail,
                    X = U.accessibleCodes,
                    G = U.setAccessibleCodes,
                    H = U.lastAccessibleCodes,
                    W = A(B.menus),
                    K = st(Object(r.useState)(se), 2),
                    J = K[0],
                    Q = K[1],
                    Z = st(Object(r.useState)("admin"), 2),
                    ee = Z[0],
                    te = Z[1],
                    ne = nt(),
                    re = ne.data,
                    ae = ne.fetchData,
                    oe = Object(r.useRef)(),
                    ue = _ === E.d.SMALL;
                Object(r.useEffect)((function() {
                    L(T)
                }), []);
                var le = st(Object(r.useState)({
                        opened: !1,
                        authName: ""
                    }), 2),
                    fe = le[0],
                    be = le[1],
                    pe = st(Object(r.useState)(), 2),
                    he = pe[0],
                    ve = pe[1],
                    ye = st(Object(v.a)(he), 3),
                    ge = ye[0],
                    Ee = ye[1],
                    Oe = ye[2],
                    Se = !(!ge.add && !ge.removed),
                    je = Object(r.useMemo)((function() {
                        return "admin" === ee ? B.isEmpty : !(null == he || !he.authorityDetails.every((function(e) {
                            return !e.hasAuth
                        })))
                    }), [ee, B.isEmpty, he]);
                Object(r.useEffect)((function() {
                    if ("admin" === ee) return ve(void 0);
                    var e = B.authSequence,
                        t = !!F.basicAuths.find((function(t) {
                            return t.authSequence === e
                        }));
                    (function(e, t, n, r) {
                        return P(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                            var c, o;
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.next = 2, I.a.getSupportAuths(e, t, n, r);
                                    case 2:
                                        return c = a.sent, o = c.data, a.abrupt("return", o);
                                    case 5:
                                    case "end":
                                        return a.stop()
                                }
                            }), a)
                        })))
                    })(B.authSequence, ee, C, t).then((function(e) {
                        ve(e), Ee(e)
                    }))
                }), [ee, B.authSequence]);
                var Ne = function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                        return function() {
                            R("admin") ? Ze(!0) : !e && F.customAuths && F.customAuths.length >= 50 ? Object(h.c)({
                                title: s("admineauth.authlist.add.alert"),
                                type: "alert",
                                onConfirm: h.c.close
                            }) : be({
                                opened: !0,
                                authSequence: e,
                                authName: t
                            })
                        }
                    },
                    Ae = function(e) {
                        return lt(regeneratorRuntime.mark((function t() {
                            var n, r, a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, M.get("".concat("/admin/admin-auth/auths", "/").concat(e, "/users"));
                                    case 2:
                                        if (r = t.sent, null == (a = r.data) || null === (n = a.userIdNos) || void 0 === n || !n.length) {
                                            t.next = 7;
                                            break
                                        }
                                        return t.next = 7, Object(h.c)((function(e, t) {
                                            return {
                                                title: s("adminauth.deletetemplate.lyrtit"),
                                                description: s("adminauth.deletetemplate.desc"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 7:
                                        return t.next = 9, M.delete("".concat("/admin/admin-auth/auths", "/").concat(e));
                                    case 9:
                                        if (!t.sent.data) {
                                            t.next = 13;
                                            break
                                        }
                                        return k(), t.abrupt("return");
                                    case 13:
                                        if (ue && Ce(!0), Object(S.a)(s("adminauth.toast.deleted")), e !== B.authSequence) {
                                            t.next = 21;
                                            break
                                        }
                                        return te("admin"), t.next = 19, Ye(!1, {
                                            needsAlertCancel: !1
                                        });
                                    case 19:
                                        return t.next = 21, $(F.basicAuths[0].authSequence, F.basicAuths[0].authName);
                                    case 21:
                                        V();
                                    case 22:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    xe = st(Object(r.useState)(!0), 2),
                    _e = xe[0],
                    Ce = xe[1],
                    ke = st(Object(r.useState)(!1), 2),
                    Ie = ke[0],
                    Pe = ke[1],
                    Re = function(e, t) {
                        return lt(regeneratorRuntime.mark((function n() {
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return n.next = 2, Ye(!1);
                                    case 2:
                                        return n.next = 4, $(e, t);
                                    case 4:
                                        te("admin"), Q(se), ue && Ce(!1);
                                    case 7:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    },
                    Te = function(e, t) {
                        return lt(regeneratorRuntime.mark((function n() {
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        if (!e) {
                                            n.next = 3;
                                            break
                                        }
                                        return n.next = 3, $(e, t);
                                    case 3:
                                        Q(se), Ye(!0), ue && Ce(!1);
                                    case 6:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    },
                    qe = function() {
                        Ye(!1)
                    },
                    Ue = function() {
                        var e = lt(regeneratorRuntime.mark((function e() {
                            var t, n, r, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ("admin" !== ee) {
                                            e.next = 16;
                                            break
                                        }
                                        if ((t = Object.values(X).reduce((function(e, t) {
                                                return e.concat(t)
                                            }), [])).length) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", Object(h.c)({
                                            title: s("adminauth.modifytemplate.errtxt.blank"),
                                            type: "alert",
                                            onConfirm: h.c.close
                                        }));
                                    case 4:
                                        return n = B.authSequence, r = B.authName, e.next = 7, M.patch("".concat("/admin/admin-auth/auths", "/").concat(n), {
                                            accessSiteIds: t,
                                            authName: r,
                                            modifyAdmin: "admin"
                                        });
                                    case 7:
                                        if (a = e.sent, !a.data) {
                                            e.next = 12;
                                            break
                                        }
                                        return k(), e.abrupt("return");
                                    case 12:
                                        return e.next = 14, $(n, r);
                                    case 14:
                                        e.next = 19;
                                        break;
                                    case 16:
                                        return e.next = 18, D(B.authName, C, he);
                                    case 18:
                                        Ee(he);
                                    case 19:
                                        Pe(!1);
                                    case 20:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Le = function() {
                        var e = lt(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Ye(!1);
                                    case 2:
                                        Q(t);
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Be = function() {
                        var e = lt(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!Ie) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Ye(!1);
                                    case 3:
                                        t();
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
                    Ye = function() {
                        var e = lt(regeneratorRuntime.mark((function e(t) {
                            var n, r, a, c, o, i = arguments;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (n = i.length > 1 && void 0 !== i[1] ? i[1] : {}, r = n.selectedAll, a = void 0 !== r && r, c = n.needsAlertCancel, o = void 0 === c || c, !Ie || t || l.a.isEqual(H, X) && !Se) {
                                            e.next = 7;
                                            break
                                        }
                                        if (!o) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.next = 6, Object(j.a)();
                                    case 6:
                                        "admin" === ee ? G(H) : (ve(Oe), Ee(Oe));
                                    case 7:
                                        Pe(t), mt(a);
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Xe = !Ie && -1 === (null == F || null === (e = F.basicAuths) || void 0 === e ? void 0 : e.map((function(e) {
                        return e.authSequence
                    })).indexOf(null == B ? void 0 : B.authSequence)),
                    Ge = st(Object(r.useState)(!1), 2),
                    He = Ge[0],
                    Ze = Ge[1],
                    et = Object(r.useRef)(),
                    tt = Object(y.d)((function(e) {
                        var t = e.target;
                        et.current.contains(t) || Ze(!1)
                    })),
                    rt = function() {
                        var e = lt(regeneratorRuntime.mark((function e(t, n) {
                            var r, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, V();
                                    case 2:
                                        if (r = e.sent, t) {
                                            e.next = 14;
                                            break
                                        }
                                        return a = r.customAuths.find((function(e) {
                                            return e.authName === n
                                        })).authSequence, e.next = 7, $(a, n);
                                    case 7:
                                        Pe(!0), mt(!0), Q(se), te("admin"), ue && (Ce(!1), window.scrollTo(0, 0)), e.next = 15;
                                        break;
                                    case 14:
                                        t === B.authSequence && Y(ot(ot({}, B), {}, {
                                            authName: n
                                        }));
                                    case 15:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t, n) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    ct = st(Object(r.useState)(!1), 2),
                    ut = ct[0],
                    mt = ct[1];
                return Object(r.useEffect)((function() {
                    if (ut) {
                        var e = B.menus.reduce((function(e, t) {
                            return ot(ot({}, e), {}, it({}, t.code, t.lnbs ? t.lnbs.map((function(e) {
                                return e.code
                            })) : [t.code]))
                        }), {});
                        G(e), mt(!1)
                    }
                }), [ut]), a.a.createElement(O.c, {
                    breadcrumbs: [{
                        label: s("gnb.security")
                    }]
                }, a.a.createElement(O.b, {
                    className: "security fix_layout",
                    title: s("adminauth.pgtit"),
                    guide: "/adm-secadm-qa",
                    task: ue && Ie && a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: qe
                    }, s("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: Ue
                    }, s("common.save"))),
                    onLeave: Be
                }, a.a.createElement("div", {
                    className: i()("security_view", {
                        tree_view: ue && _e,
                        tree_hide: !ue && !_e
                    })
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold_side",
                    onClick: function() {
                        Ce(!_e)
                    }
                }, a.a.createElement("i", {
                    className: "tooltip"
                }, s(_e ? "serviceauth.blind.hideauth.btn" : "serviceauth.blind.openauth.btn"))), a.a.createElement("div", {
                    className: "authority_cover",
                    ref: oe
                }, a.a.createElement("div", {
                    className: "tooltip_cover btn_cover"
                }, a.a.createElement("button", {
                    type: "button",
                    className: i()("lw_btn btn_add_authority", {
                        disabled: R("admin")
                    }),
                    onClick: Ne(),
                    ref: et
                }, s("adminauth.btn.addtemplate")), He && a.a.createElement(g.c, {
                    layerRef: tt,
                    style: {
                        top: 50
                    }
                })), a.a.createElement("ul", {
                    className: "authority_list"
                }, null == F || null === (t = F.basicAuths) || void 0 === t ? void 0 : t.map((function(e) {
                    return a.a.createElement("li", {
                        className: i()("item", {
                            selected: e.authSequence === (null == B ? void 0 : B.authSequence)
                        }),
                        key: e.authSequence
                    }, a.a.createElement("a", {
                        href: "#",
                        onClick: Object(w.a)(Re(e.authSequence, e.authName)),
                        className: "authority_name"
                    }, e.authName))
                }))), a.a.createElement("ul", {
                    className: "authority_list"
                }, null == F || null === (n = F.customAuths) || void 0 === n ? void 0 : n.map((function(e) {
                    return a.a.createElement("li", {
                        className: i()("item", {
                            selected: e.authSequence === (null == B ? void 0 : B.authSequence)
                        }),
                        key: e.authSequence
                    }, a.a.createElement("a", {
                        href: "#",
                        onClick: Object(w.a)(Re(e.authSequence, e.authName)),
                        className: "authority_name"
                    }, e.authName), a.a.createElement(dt, {
                        listRef: oe
                    }, a.a.createElement(p.c.Item, {
                        onClick: Ne(e.authSequence, e.authName)
                    }, s("adminauth.more.modifyname")), a.a.createElement(p.c.Item, {
                        onClick: Te(e.authSequence, e.authName)
                    }, s("adminauth.more.modifytemplate")), a.a.createElement(p.c.Item, {
                        onClick: Ae(e.authSequence)
                    }, s("adminauth.more.deletetemplate"))))
                })))), a.a.createElement("div", {
                    className: "settings_cover"
                }, J === se && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "settings_header"
                }, a.a.createElement("em", {
                    className: "title"
                }, B.authName), a.a.createElement("div", {
                    className: "task_area"
                }, Xe && !Ie && a.a.createElement(p.a, {
                    className: "lw_btn_drop btn_more",
                    label: s("mmbr.btn.more.dropdown")
                }, a.a.createElement(p.a.Item, {
                    onClick: Ne(B.authSequence, B.authName)
                }, s("adminauth.more.modifyname")), a.a.createElement(p.a.Item, {
                    onClick: Te(B.authSequence, B.authName)
                }, s("adminauth.more.modifytemplate")), a.a.createElement(p.a.Item, {
                    onClick: Ae(B.authSequence)
                }, s("adminauth.more.deletetemplate"))))), a.a.createElement(de, {
                    setSelectedTab: Le,
                    selectedTab: se,
                    task: 1 === W.length && (Xe ? a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        onClick: Te()
                    }, s("serviceauth.changesetting.btn"))) : Ie && a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        onClick: qe
                    }, s("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_point",
                        onClick: Ue
                    }, s("common.save"))))
                }), W.length > 1 && a.a.createElement(x, {
                    value: ee,
                    onChange: function(e) {
                        te(e)
                    },
                    options: W,
                    disabled: Ie,
                    task: Xe ? a.a.createElement(c.d, {
                        size: "medium",
                        label: s("serviceauth.changesetting.btn"),
                        onClick: Te()
                    }) : Ie && a.a.createElement(a.a.Fragment, null, a.a.createElement(c.d, {
                        size: "medium",
                        label: s("common.cancel"),
                        onClick: qe
                    }), a.a.createElement(c.d, {
                        type: "contained",
                        size: "medium",
                        label: s("common.save"),
                        onClick: Ue
                    }))
                }), "admin" === ee && a.a.createElement("div", {
                    className: "lw_table_scroll"
                }, Ie ? a.a.createElement("ul", {
                    className: "settings_list"
                }, null == B || null === (o = B.menus) || void 0 === o ? void 0 : o.map((function(e) {
                    return a.a.createElement(De, {
                        key: e.code,
                        menu: e,
                        codes: X,
                        setCodes: G
                    })
                }))) : null != B && B.isEmpty ? a.a.createElement(c.h, {
                    icon: "data",
                    title: s("adminauth.authlist.emptytxt.tit", {
                        auth: B.authName
                    }),
                    desc: s("adminauth.authlist.emptytxt.desc2")
                }) : a.a.createElement("div", {
                    className: "lw_table tb_rows tb_authority"
                }, null == B || null === (u = B.menus) || void 0 === u ? void 0 : u.map((function(e) {
                    var t;
                    return e.accessible && a.a.createElement("div", {
                        className: "lw_tr",
                        key: e.code
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement("span", {
                        className: "service_title"
                    }, e.name, " ", 0 !== e.accessibleCount && a.a.createElement(a.a.Fragment, null, "(", a.a.createElement("em", {
                        className: "count"
                    }, e.accessibleCount), "/", a.a.createElement("span", {
                        className: "total"
                    }, e.selectableCount), ")"))), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("ul", {
                        className: "service_list"
                    }, null === (t = e.lnbs) || void 0 === t ? void 0 : t.map((function(e) {
                        return e.accessible && a.a.createElement("li", {
                            key: e.code
                        }, e.name)
                    })))))
                })))), "admin" !== ee && he && a.a.createElement(Me, {
                    isEditing: Ie,
                    authName: B.authName,
                    menuData: he,
                    onChange: function(e) {
                        ve(e)
                    }
                })), J === me && a.a.createElement(we, {
                    authName: B.authName,
                    authSequence: B.authSequence,
                    delegationData: re,
                    fetchDelegationData: ae,
                    setSelectedTab: Q,
                    isEmptyAuth: je,
                    onConfirmEmptyAuthAlert: function() {
                        Q(se), Ye(!0, {
                            selectedAll: !0
                        })
                    }
                }))), a.a.createElement(z, at({}, fe, {
                    setAuthorityForm: be,
                    onSave: rt,
                    validate: function(e) {
                        if (!(e = e.trim())) return s("adminauth.addtemplate.ernoname");
                        var t = fe.authSequence,
                            n = F.basicAuths.some((function(n) {
                                return n.authSequence !== t && n.authName === e
                            })),
                            r = F.customAuths && F.customAuths.some((function(n) {
                                return n.authSequence !== t && n.authName === e
                            }));
                        return n || r ? s("adminauth.addtemplate.ertxt.overlap") : ""
                    }
                }))), a.a.createElement(O.e, {
                    hash: "#delegate/:managerId"
                }, a.a.createElement(ce, {
                    fetchDelegationData: ae
                })))
            }

            function dt(e) {
                var t = e.listRef,
                    n = e.children,
                    c = Object(r.useRef)({}),
                    o = st(Object(r.useState)(!1), 2),
                    i = o[0],
                    u = o[1];
                return Object(r.useLayoutEffect)((function() {
                    i && c.current.getBoundingClientRect().top + t.current.getBoundingClientRect().top + c.current.clientHeight > t.current.getBoundingClientRect().top + t.current.clientHeight && (t.current.scrollTop = t.current.scrollTop + 150)
                }), [i]), a.a.createElement(p.c, {
                    isBubbleDisabled: !0,
                    setIsVisible: u,
                    buttonRef: c
                }, n)
            }
            dt.propTypes = {
                listRef: m.a.object,
                children: m.a.node
            }
        }
    }
]);
//# sourceMappingURL=1246.bf0e88da237bfeea005f.js.map