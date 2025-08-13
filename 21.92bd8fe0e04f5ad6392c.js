(window.webpackJsonp = window.webpackJsonp || []).push([
    [21], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n(7),
                i = n.n(a);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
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

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var r = null;
                return "object" !== l(t) || null === t || Object.entries(t).forEach((function(a) {
                    var i = o(a, 2),
                        c = i[0],
                        s = i[1];
                    n(e[c], s) || (r = null != r ? r : {}, "object" === l(e[c]) && "object" === l(s) ? r[c] = u(e[c], t[c], n) : r[c] = s)
                })), r
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var d = {
                added: null,
                removed: null
            };
            var b = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.a.isEqual,
                    n = Object(r.useState)(e),
                    a = f(n, 2),
                    o = a[0],
                    c = a[1],
                    l = Object(r.useState)(d),
                    m = f(l, 2),
                    b = m[0],
                    y = m[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != o) return "object" !== s(e) || "object" !== s(o) ? e === o ? void y(d) : void y({
                            added: e,
                            removed: o
                        }) : void y({
                            added: u(o, e, t),
                            removed: u(e, o, t)
                        });
                        c(e)
                    }
                }), [e]);
                var p = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), y(d)
                };
                return [b, p, o]
            }
        },
        1712: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n(7),
                i = n.n(a),
                o = n(1696),
                c = n(175);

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
                    t % 2 ? u(Object(n), !0).forEach((function(t) {
                        f(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function f(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != l(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != l(r)) return r;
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

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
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
                    l = Object(o.c)(a),
                    u = Object(r.useState)(null),
                    f = m(u, 2),
                    d = f[0],
                    b = f[1],
                    y = Object(r.useState)(null),
                    p = m(y, 2),
                    v = p[0],
                    E = p[1],
                    h = Object(r.useRef)(d),
                    g = Object(r.useRef)(d),
                    O = Object(r.useRef)(e),
                    S = Object(r.useRef)(n),
                    j = Object(r.useRef)(t);
                Object(r.useLayoutEffect)((function() {
                    a.disableInitialLoad || w()
                }), []), Object(r.useEffect)((function() {
                    g.current = d
                }), [d]);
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
                    w = function(e, t, n) {
                        return e && (O.current = e), t && (j.current = t), n && (S.current = n), a.useLoading && c.a.show(), N(O.current).then((function(e) {
                            var t = j.current(e);
                            return h.current = t, g.current = t, b(t), E(null), t
                        })).catch((function(e) {
                            var t = S.current(e);
                            E(t)
                        })).finally((function() {
                            a.useLoading && c.a.hide()
                        }))
                    },
                    _ = function(e, t) {
                        b((function(n) {
                            var r = function e(t, n) {
                                if (!i.a.isPlainObject(t) || !i.a.isPlainObject(n)) return t;
                                var r = s({}, t);
                                for (var a in n) r[a] = Object.prototype.hasOwnProperty.call(t, a) ? e(t[a], n[a]) : n[a];
                                return r
                            }(i.a.isFunction(e) ? e(n) : e, n);
                            return g.current = r, t && k(), r
                        }))
                    },
                    I = function() {
                        b(h.current)
                    },
                    k = function() {
                        h.current = g.current
                    },
                    C = !i.a.isEqual(h.current, g.current),
                    A = function() {
                        return !i.a.isEqual(h.current, g.current)
                    },
                    T = function() {
                        return h.current
                    };
                return {
                    data: d,
                    errorData: v,
                    setData: function(e, t) {
                        var n;
                        return b((function(r) {
                            return n = i.a.isFunction(e) ? e(r) : e, g.current = n, t && k(), n
                        })), n
                    },
                    mergeData: _,
                    reloadData: w,
                    resetData: I,
                    commitData: k,
                    dataChanged: C,
                    isDataChanged: A,
                    getOriginalData: T
                }
            }
        },
        2012: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return ce
            })), n.d(t, "b", (function() {
                return Z
            })), n.d(t, "e", (function() {
                return B
            })), n.d(t, "d", (function() {
                return G
            })), n.d(t, "h", (function() {
                return Y
            })), n.d(t, "i", (function() {
                return $
            })), n.d(t, "g", (function() {
                return q
            })), n.d(t, "j", (function() {
                return J
            })), n.d(t, "f", (function() {
                return K
            })), n.d(t, "c", (function() {
                return Q
            })), n.d(t, "k", (function() {
                return ne
            }));
            var r = n(0),
                a = n.n(r),
                i = n(21),
                o = n.n(i),
                c = n(12),
                l = n.n(c),
                u = n(139),
                s = n(1703),
                f = n(1698),
                m = n(37),
                d = n(215),
                b = n(1694),
                y = n(1696),
                p = n(44),
                v = n(1702),
                E = n(25),
                h = n(214),
                g = n(46),
                O = n(141),
                S = n(2287),
                j = n(15),
                N = n(1706),
                w = n(7),
                _ = n.n(w);

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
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
            var C = function e(t) {
                var n = t.id,
                    i = t.domainId,
                    c = t.name,
                    l = t.display,
                    s = t.nodes,
                    f = void 0 === s ? [] : s,
                    d = t.path,
                    b = t.selection,
                    y = t.includeSubOrgUnits,
                    p = Object(u.a)().t,
                    v = Object(j.e)().data.domainId,
                    E = !!n && b.selectedIds.includes(n),
                    h = y && !!_.a.intersection(d, b.selectedIds).length,
                    g = void 0 === n && void 0 === i,
                    O = void 0 === n && void 0 !== i,
                    S = void 0 !== n,
                    w = !l || h,
                    k = I(Object(r.useState)((function() {
                        return !g && !(O && i === v)
                    })), 2),
                    C = k[0],
                    A = k[1];
                return Object(r.useEffect)((function() {
                    E && A(!1)
                }), [E]), Object(r.useEffect)((function() {
                    n && h && b.unselect(n)
                }), [h]), a.a.createElement("li", {
                    className: o()({
                        fold: C
                    })
                }, a.a.createElement("span", {
                    className: o()("tree_item", {
                        tenant: g,
                        corp: O,
                        closed: S && w
                    })
                }, S && a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement(N.b, {
                    id: n,
                    item: {
                        id: n,
                        name: c
                    },
                    disabled: w,
                    checked: E || l && h
                })), !_.a.isEmpty(f) && a.a.createElement("button", {
                    type: "button",
                    className: "btn_toggle_tree",
                    onClick: function() {
                        return A(!C)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, p("org.blind.openandclose.btn"))), a.a.createElement("a", {
                    href: "#",
                    className: "group_name",
                    onClick: Object(m.a)(S ? function() {
                        w ? A(!1) : E ? b.unselect(n) : b.select(n)
                    } : void 0)
                }, c)), !_.a.isEmpty(f) && a.a.createElement("ul", {
                    className: "sub_group"
                }, f.map((function(t) {
                    var n;
                    return a.a.createElement(e, Object.assign({
                        key: null !== (n = t.id) && void 0 !== n ? n : t.domainId
                    }, t, {
                        selection: b,
                        includeSubOrgUnits: y
                    }))
                }))))
            };

            function A(e, t) {
                return P(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || x(e, t) || T()
            }

            function T() {
                throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }

            function P(e) {
                if (Array.isArray(e)) return e
            }

            function L(e) {
                return function(e) {
                    if (Array.isArray(e)) return R(e)
                }(e) || U(e) || x(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                if (e) {
                    if ("string" == typeof e) return R(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(e, t) : void 0
                }
            }

            function U(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }

            function R(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var D = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function o(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                M = function(e) {
                    return Object.assign(Object.assign({}, e), {
                        nodes: function e(t, n) {
                            if (void 0 !== t) return t.map((function(t) {
                                return Object.assign(Object.assign({}, t), {
                                    path: n,
                                    nodes: e(t.nodes, [].concat(L(null != n ? n : []), L(t.id ? [t.id] : [])))
                                })
                            }))
                        }(e.nodes)
                    })
                },
                F = function(e) {
                    var t = e.onClose,
                        n = e.onConfirm,
                        i = Object(u.a)().t,
                        o = Object(j.e)().data,
                        c = o.companyI18nName,
                        l = o.domainId,
                        s = o.isMultiDomain,
                        f = o.tenantDomainList,
                        m = Object(N.d)({
                            multiple: !0
                        }),
                        y = A(Object(r.useState)(), 2),
                        v = y[0],
                        E = y[1],
                        w = A(Object(r.useState)(!1), 2),
                        _ = w[0],
                        I = w[1],
                        k = m.selectedIds.length;
                    return Object(r.useEffect)((function() {
                        !k || k <= 200 || (Object(p.c)({
                            type: "alert",
                            title: i("orgselection.alert.max", {
                                max: 200
                            }),
                            onConfirm: p.c.close
                        }), m.selectedIds.slice(200).forEach(m.unselect))
                    }), [k]), Object(r.useEffect)((function() {
                        D(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, r, a, i, o, u, m, d, b, y, p;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (s) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.next = 3, O.f.getOrgUnitChart(l);
                                    case 3:
                                        return n = e.sent, r = Object(S.a)(n.data.results, {
                                            domainId: l,
                                            name: c,
                                            level: 0
                                        }), E(M(r)), e.abrupt("return");
                                    case 7:
                                        return e.next = 9, O.f.getTenantSharingOption({
                                            sendAudit: !1
                                        });
                                    case 9:
                                        return a = e.sent, i = null !== (t = a.data.results.find((function(e) {
                                            return "".concat(e.domainId) === l
                                        }))) && void 0 !== t ? t : {}, o = i.organizationRange, u = "TENANT" === o ? f.map((function(e) {
                                            return {
                                                domainId: e.domainId,
                                                name: e.companyName,
                                                level: e.domainLevel
                                            }
                                        })) : [{
                                            domainId: l,
                                            name: c,
                                            level: 1
                                        }], e.next = 14, Promise.all([g.h.getTenantInfo().then((function(e) {
                                            return e.data.tenantNames.tenantName
                                        }))].concat(L(u.map((function(e) {
                                            return O.f.getOrgUnitChart(e.domainId).then((function(t) {
                                                var n = t.data;
                                                return Object(S.a)(n.results, e)
                                            }))
                                        })))));
                                    case 14:
                                        m = e.sent, d = P(v = m) || U(v) || x(v) || T(), b = d[0], y = d.slice(1), p = Object(S.b)(y, {
                                            name: b,
                                            level: 0
                                        }), E(M(p));
                                    case 20:
                                    case "end":
                                        return e.stop()
                                }
                                var v
                            }), e)
                        })))
                    }), []), Object(r.useEffect)((function() {
                        var e = document.querySelector("#root .wrap");
                        if (e) return e.classList.add("noscroll"),
                            function() {
                                return e.classList.remove("noscroll")
                            }
                    }), []), a.a.createElement(b.a, null, a.a.createElement(d.a, {
                        className: "ly_common ly_page ly_org_tree"
                    }, a.a.createElement("div", {
                        className: "tit_box"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, i("chartvisibility.selectorg.lyrtit"))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: t
                    }, i("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return n({
                                includeSubOrgUnits: _,
                                selection: m
                            })
                        }
                    }, i("common.confirm"))), a.a.createElement(N.a.Provider, {
                        value: m
                    }, a.a.createElement("div", {
                        className: "org_container"
                    }, a.a.createElement("header", {
                        className: "org_header"
                    }, a.a.createElement("strong", null), a.a.createElement(h.e, {
                        rootElementType: "span",
                        label: i("chartvisibility.selectorg.includesuborg"),
                        checked: _,
                        onChange: function(e) {
                            var t = e.currentTarget.checked;
                            I(t)
                        }
                    })), a.a.createElement("section", {
                        className: "organization"
                    }, a.a.createElement("ul", {
                        className: "org_tree"
                    }, v && a.a.createElement(C, Object.assign({}, v, {
                        selection: m,
                        includeSubOrgUnits: _
                    })))), m.multiple && m.hasSelected && a.a.createElement("div", {
                        className: "selected_list_box"
                    }, a.a.createElement("div", {
                        className: "count"
                    }, a.a.createElement("span", null, i("common.select"), " ", m.selectedIds.length), a.a.createElement("button", {
                        type: "button",
                        className: "btn_remove_all",
                        onClick: function() {
                            return m.unselectAll()
                        }
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, i("groupcompany.blind.cancelselectall.btn")))), a.a.createElement("ul", {
                        className: "selected_list"
                    }, m.selectedItems.map((function(e) {
                        return a.a.createElement("li", {
                            key: e.id
                        }, a.a.createElement("span", {
                            className: "item groups"
                        }, e.name, _ && a.a.createElement("span", {
                            className: "enclose_sub"
                        }, "(", i("chartvisibility.selectorg.includesuborg"), ")")), a.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: function() {
                                return m.unselect(e.id)
                            }
                        }, i("common.delete")))
                    })))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, i("common.close"))))
                },
                z = n(10),
                B = {
                    USER: "USER",
                    ORGUNIT: "ORGUNIT",
                    EMPLOYMENT_TYPE: "EMPLOYMENT_TYPE"
                },
                G = {
                    NONE: "NONE",
                    IMPOSSIBLE: "IMPOSSIBLE",
                    BELONG: "BELONG",
                    SELECTED: "SELECTED"
                },
                Y = function(e) {
                    switch (e) {
                        default:
                        case B.USER:
                            return z.a.t("chartvisibility.btn.opn.mmbr");
                        case B.ORGUNIT:
                            return z.a.t("chartvisibility.btn.opn.org");
                        case B.EMPLOYMENT_TYPE:
                            return z.a.t("chartvisibility.btn.opn.emptp")
                    }
                },
                $ = function(e) {
                    switch (e) {
                        default:
                        case G.NONE:
                            return "";
                        case G.IMPOSSIBLE:
                            return z.a.t("chartvisibility.visibility.opn.none.tit");
                        case G.BELONG:
                            return z.a.t("chartvisibility.visibility.opn.affiliated.tit");
                        case G.SELECTED:
                            return z.a.t("chartvisibility.visibility.opn.granted.tit")
                    }
                },
                q = function(e, t) {
                    return "".concat(H, "/").concat(e).concat(t ? "?page=".concat(t) : "")
                },
                J = function(e) {
                    return e.data || {}
                },
                H = "/contact/adminapi/v1/accesslimits",
                K = "/security/organization",
                Q = 30;

            function V(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return W(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? W(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function W(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var X = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function o(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Z = function(e) {
                    var t = e.infos,
                        n = e.initScope,
                        i = void 0 === n ? G.IMPOSSIBLE : n,
                        o = e.isModify,
                        c = e.targetType,
                        l = e.onCancel,
                        s = e.onSave,
                        m = V(Object(r.useState)((null == t ? void 0 : t.length) > 0 && o ? t[0].accessLimitType : i), 2),
                        h = m[0],
                        g = m[1],
                        O = V(Object(r.useState)((null == t ? void 0 : t.length) > 0 && o ? t[0].orgUnits : []), 2),
                        S = O[0],
                        j = O[1],
                        N = V(Object(r.useState)(!1), 2),
                        w = N[0],
                        _ = N[1],
                        I = V(Object(r.useState)(!1), 2),
                        k = I[0],
                        C = I[1],
                        A = Object(r.useMemo)((function() {
                            return {
                                checkedScope: h,
                                selectedOrg: S
                            }
                        }), [h, S]),
                        T = V(Object(v.a)(A), 1)[0],
                        P = Object(r.useMemo)((function() {
                            return !(!T.added && !T.removed)
                        }), [T]),
                        L = Object(y.c)(),
                        x = Object(u.a)().t,
                        U = {
                            accessLimitType: G.NONE,
                            ids: t.map((function(e) {
                                return e.id
                            })),
                            orgUnitIds: []
                        },
                        R = function(e) {
                            var t = e.target.value;
                            return g(t)
                        },
                        D = function() {
                            return X(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!P) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(f.a)();
                                        case 3:
                                            l();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement(b.a, null, a.a.createElement("div", {
                        id: "layer_container"
                    }, a.a.createElement("div", {
                        className: "ly_wrap dimmed ".concat(E.a)
                    }, a.a.createElement(d.a, {
                        className: "ly_common ly_limit_organization"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, x("chartvisibility.modify.lyrtit")), a.a.createElement("p", {
                        className: "desc"
                    }, x("chartvisibility.modify.desc")), a.a.createElement("div", {
                        className: "option_area"
                    }, a.a.createElement("div", {
                        className: "option"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "radio",
                        id: "radio1",
                        value: G.IMPOSSIBLE,
                        checked: h === G.IMPOSSIBLE,
                        onChange: R
                    }), a.a.createElement("label", {
                        htmlFor: "radio1"
                    }, x("chartvisibility.visibility.opn.none.tit"), a.a.createElement("span", {
                        className: "infor"
                    }, x("chartvisibility.visibility.opn.none.desc")))), a.a.createElement("div", {
                        className: "option"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "radio",
                        id: "radio2",
                        value: G.BELONG,
                        checked: h === G.BELONG,
                        onChange: R
                    }), a.a.createElement("label", {
                        htmlFor: "radio2"
                    }, x("chartvisibility.visibility.opn.affiliated.tit"), a.a.createElement("span", {
                        className: "infor"
                    }, x("chartvisibility.visibility.opn.affiliated.desc")))), a.a.createElement("div", {
                        className: "option"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "radio",
                        id: "radio3",
                        value: G.SELECTED,
                        checked: h === G.SELECTED,
                        onChange: R
                    }), a.a.createElement("label", {
                        htmlFor: "radio3"
                    }, x("chartvisibility.visibility.opn.granted.tit"), a.a.createElement("span", {
                        className: "infor"
                    }, x("chartvisibility.visibility.opn.granted.desc")))), h === G.SELECTED && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "select_organization"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_select",
                        onClick: function() {
                            return C(!0)
                        }
                    }, x("mmbr.mmbrinfodownload.selectorg.lbl")), S.length > 0 && a.a.createElement("ul", {
                        className: "organization_list"
                    }, S.map((function(e) {
                        return a.a.createElement("li", {
                            key: "modifylayer_".concat(e.id)
                        }, a.a.createElement("a", {
                            href: "#",
                            className: "item",
                            onClick: function(e) {
                                return e.preventDefault()
                            }
                        }, a.a.createElement("span", {
                            className: "org_name"
                        }, e.name, e.includeSubOrgUnits && a.a.createElement("span", {
                            className: "enclose_sub"
                        }, "(", x("chartvisibility.selectorg.includesuborg"), ")")), a.a.createElement("button", {
                            type: "button",
                            className: "btn_delete ico_delete",
                            onClick: function() {
                                return t = e.id, j(S.filter((function(e) {
                                    return e.id !== t
                                })));
                                var t
                            }
                        })))
                    })))), S.length > 0 && a.a.createElement("div", {
                        className: "info_cover"
                    }, x("common.all.lbl"), " ", a.a.createElement("span", {
                        className: "count"
                    }, S.length)))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: D
                    }, x("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            var e = Object.assign(Object.assign({}, U), {
                                accessLimitType: h,
                                orgUnitIds: h === G.SELECTED ? S.map((function(e) {
                                    return e.id
                                })) : [],
                                orgUnits: h === G.SELECTED ? S.map((function(e) {
                                    return {
                                        id: e.id,
                                        includeSubOrgUnits: w
                                    }
                                })) : []
                            });
                            if (h === G.SELECTED && S.length < 1) return Object(p.c)({
                                title: x("chartvisibility.modify.alert.needorgselect"),
                                onConfirm: function() {
                                    p.c.close()
                                }
                            });
                            o ? L.put("/contact/adminapi/v1/accesslimits/".concat(c), e).then((function() {
                                p.c.close(), l(), s()
                            })) : L.post("/contact/adminapi/v1/accesslimits/".concat(c), e).then((function() {
                                p.c.close(), l(), s()
                            }))
                        }
                    }, x("common.save"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: D
                    }, x("common.close")))))), k && a.a.createElement(F, {
                        onClose: function() {
                            return C(!1)
                        },
                        onConfirm: function(e) {
                            var t = e.includeSubOrgUnits,
                                n = e.selection.selectedItems.map((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        includeSubOrgUnits: t
                                    })
                                }));
                            j(n), _(t), C(!1)
                        }
                    }))
                },
                ee = n(1708),
                te = {
                    organization: {
                        type: ee.d.ALL_FREE
                    }
                },
                ne = function() {
                    return Object(ee.e)({
                        freePlanInfo: te
                    })
                };

            function re(e, t, n, r, a, i, o) {
                try {
                    var c = e[i](o),
                        l = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(l) : Promise.resolve(l).then(r, a)
            }

            function ae(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            re(i, r, a, o, c, "next", e)
                        }

                        function c(e) {
                            re(i, r, a, o, c, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function ie(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return oe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function ce(e) {
                var t = e.reloadData,
                    n = Object(u.a)().t,
                    i = ne().isFreePlan,
                    c = ie(Object(r.useState)(!1), 2),
                    l = c[0],
                    d = c[1],
                    b = ie(Object(r.useState)(B.USER), 2),
                    y = b[0],
                    p = b[1],
                    v = ie(Object(r.useState)([]), 2),
                    E = v[0],
                    h = v[1],
                    g = Object(s.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: ae(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(f.a)();
                                        case 3:
                                            g.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, n("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return _(e.selectedItems)
                            }
                        }, n("common.confirm")))
                    }), {
                        title: n("userselection.layertitle"),
                        max: 100
                    }),
                    O = ie(Object(r.useState)(!1), 2),
                    S = O[0],
                    j = O[1],
                    N = Object(r.useRef)(),
                    w = function e(t) {
                        t.target !== N.current && j(!1), document.body.removeEventListener("click", e)
                    },
                    _ = function(e) {
                        g.close(), e.length < 1 || (h(e), d(!0))
                    },
                    I = Object(s.f)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: ae(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(f.a)();
                                        case 3:
                                            I.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, n("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            onClick: k(e.selectedIds)
                        }, n("common.confirm")))
                    }), {
                        title: n("mmbr.selectorg.lyrtit"),
                        multiple: !0,
                        propagateSelection: !0,
                        root: !1
                    }),
                    k = function(e) {
                        return function() {
                            I.close(), e.length < 1 || (h(e.map((function(e) {
                                return {
                                    id: e
                                }
                            }))), d(!0))
                        }
                    },
                    C = Object(s.d)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: ae(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(f.a)();
                                        case 3:
                                            C.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, n("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return A(e.selectedIds)
                            }
                        }, n("common.confirm")))
                    }), {
                        title: n("mmbr.selectempt.lyrtit"),
                        multiple: !0,
                        max: 100
                    }),
                    A = function(e) {
                        C.close(), e.length < 1 || (h(e.map((function(e) {
                            return {
                                id: e
                            }
                        }))), d(!0))
                    },
                    T = function(e) {
                        switch (p(e), e) {
                            default:
                            case B.USER:
                                g.open();
                                break;
                            case B.ORGUNIT:
                                I.open();
                                break;
                            case B.EMPLOYMENT_TYPE:
                                C.open()
                        }
                    };
                return i("organization") ? null : a.a.createElement("div", {
                    className: "btn_drop_cover"
                }, a.a.createElement("button", {
                    type: "button",
                    className: o()("lw_btn_drop", {
                        on: S
                    }),
                    ref: N,
                    onClick: function() {
                        j(!S), S || document.body.addEventListener("click", w)
                    }
                }, n("chartvisibility.btn.add")), a.a.createElement("div", {
                    className: "ly_context"
                }, a.a.createElement("ul", null, a.a.createElement("li", null, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(m.a)((function() {
                        return T(B.USER)
                    }))
                }, n("chartvisibility.btn.opn.mmbr"))), a.a.createElement("li", null, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(m.a)((function() {
                        return T(B.EMPLOYMENT_TYPE)
                    }))
                }, n("chartvisibility.btn.opn.emptp"))), a.a.createElement("li", null, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(m.a)((function() {
                        return T(B.ORGUNIT)
                    }))
                }, n("chartvisibility.btn.opn.org"))))), l ? a.a.createElement(Z, {
                    onCancel: function() {
                        return d(!1)
                    },
                    onSave: function() {
                        return t()
                    },
                    infos: E,
                    isModify: !1,
                    targetType: y
                }) : null)
            }
            ce.propTypes = {
                reloadData: l.a.func.isRequired
            }
        },
        2154: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(1691);
            t.a = [{
                label: a.a.createElement(i.a, null, (function(e) {
                    return e("serviceauth.mmbr.tabtit")
                })),
                link: "/security/organization/member"
            }, {
                label: a.a.createElement(i.a, null, (function(e) {
                    return e("serviceauth.emptp.tabtit")
                })),
                link: "/security/organization/user-type"
            }, {
                label: a.a.createElement(i.a, null, (function(e) {
                    return e("main.shortcut.org.tit")
                })),
                link: "/security/organization/organization"
            }]
        }
    }
]);
//# sourceMappingURL=21.92bd8fe0e04f5ad6392c.js.map