(window.webpackJsonp = window.webpackJsonp || []).push([
    [6], {
        1745: function(e, t, n) {
            "use strict";
            n.d(t, "g", (function() {
                return r.a
            })), n.d(t, "h", (function() {
                return a.a
            })), n.d(t, "i", (function() {
                return o.a
            })), n.d(t, "e", (function() {
                return w
            })), n.d(t, "d", (function() {
                return _.a
            })), n.d(t, "b", (function() {
                return R
            })), n.d(t, "c", (function() {
                return U
            })), n.d(t, "a", (function() {
                return L
            })), n.d(t, "f", (function() {
                return se
            }));
            var r = n(2008),
                a = n(2159),
                o = n(2009),
                l = n(0),
                i = n.n(l),
                c = n(21),
                u = n.n(c),
                s = n(12),
                m = n.n(s),
                f = n(139),
                d = n(1708),
                b = n(15),
                y = n(1740),
                p = ["type", "label", "initialValue"];

            function v(e) {
                return (v = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function g() {
                return (g = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function h(e) {
                return function(e) {
                    if (Array.isArray(e)) return E(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return E(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? E(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function O(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function j(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? O(Object(n), !0).forEach((function(t) {
                        N(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : O(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function N(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != v(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != v(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == v(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var S = function(e, t) {
                var n;
                return y.d[null == t || null === (n = t.find((function(t) {
                    return t.domainId === e
                }))) || void 0 === n ? void 0 : n.instance]
            };

            function w(e) {
                var t, n, a, o = e.query,
                    l = e.onChangeQuery,
                    c = e.onSearch,
                    s = e.filters,
                    m = e.rulesTotal,
                    y = e.onChangeDetailOpened,
                    v = e.isFreePlan,
                    E = void 0 !== v && v,
                    O = Object(b.e)().data,
                    w = O.domainId,
                    _ = O.isTenantTopManager,
                    C = O.tenantDomainList,
                    I = null !== (t = o.domainId) && void 0 !== t ? t : w,
                    A = S(I, C),
                    k = function(e) {
                        var t = e.target.value;
                        l(j(j({}, o), {}, {
                            domainId: t,
                            rl: S(t, C)
                        }))
                    },
                    x = Object.keys(o).find((function(e) {
                        return "domainId" !== e && "rl" !== e
                    })) || "",
                    P = function(e) {
                        var t = e.target.value,
                            n = s.find((function(e) {
                                return e.name === t
                            }));
                        return l(n ? N({
                            domainId: I,
                            rl: A
                        }, t, n.initialValue) : {
                            domainId: I,
                            rl: A
                        })
                    },
                    T = s.find((function(e) {
                        return e.name === x
                    })) || {},
                    R = T.type,
                    D = T.label,
                    G = (T.initialValue, function(e, t) {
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
                    }(T, p)),
                    q = function(e) {
                        var t = e.target,
                            n = t.name,
                            r = t.value;
                        l(N({
                            domainId: I,
                            rl: A
                        }, n, r))
                    },
                    U = Object(f.a)().t;
                return i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "search"
                }, i.a.createElement("div", {
                    className: "task"
                }, _ && i.a.createElement(r.a, {
                    name: "domainId",
                    value: null !== (n = o.domainId) && void 0 !== n ? n : w,
                    onChange: k,
                    options: C.map((function(e) {
                        return {
                            value: e.domainId,
                            label: e.companyName
                        }
                    }))
                }), i.a.createElement("div", {
                    className: "srch_box"
                }, i.a.createElement(r.a, {
                    name: "filterName",
                    className: u()({
                        sel_item: R
                    }),
                    value: x,
                    onChange: P,
                    options: [{
                        value: "",
                        label: "- ".concat(U("audit.log.filter.filterName"), " -")
                    }].concat(h(s.map((function(e) {
                        return {
                            value: e.name,
                            label: e.label
                        }
                    }))))
                }), R && i.a.createElement(R, g({
                    name: x,
                    value: o[x],
                    onChange: q
                }, G))), i.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: c
                }, U("audit.btn.search")), " ", E && i.a.createElement(d.b, null)), i.a.createElement("div", {
                    className: "task_sub"
                }, !!m && i.a.createElement("p", {
                    className: "txt"
                }, U("audit.mon.lbl.currentRule"), " ", i.a.createElement("em", null, m)), i.a.createElement("button", {
                    type: "button",
                    className: "btn_more_option btn_m",
                    onClick: function() {
                        return y(!0)
                    }
                }, U("audit.btn.detail"))), i.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        y(!1)
                    }
                }, i.a.createElement("i", {
                    className: "blind"
                }, U("audit.lbl.pageBack")))), i.a.createElement("div", {
                    className: "search_option"
                }, i.a.createElement("ul", null, _ && i.a.createElement("li", null, i.a.createElement("span", {
                    className: "item_label"
                }, U("audit.mon.lbl.domain")), i.a.createElement(r.a, {
                    name: "domainId",
                    value: null !== (a = o.domainId) && void 0 !== a ? a : w,
                    onChange: k,
                    options: C.map((function(e) {
                        return {
                            value: e.domainId,
                            label: e.companyName
                        }
                    }))
                })), i.a.createElement("li", null, i.a.createElement("span", {
                    className: "item_label"
                }, U("audit.log.filter.filterName")), i.a.createElement("div", {
                    className: "srch_box"
                }, i.a.createElement(r.a, {
                    name: "filterName",
                    value: x,
                    onChange: P,
                    options: [{
                        value: "",
                        label: "- ".concat(U("audit.log.filter.filterName"), " -")
                    }].concat(h(s.map((function(e) {
                        return {
                            value: e.name,
                            label: e.label
                        }
                    }))))
                }))), R && i.a.createElement("li", null, i.a.createElement("span", {
                    className: "item_label"
                }, D), i.a.createElement(R, g({
                    name: x,
                    value: o[x],
                    onChange: q
                }, G)))), i.a.createElement("div", {
                    className: "task_area"
                }, i.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return y(!1)
                    }
                }, U("audit.btn.close")), i.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        c(), y(!1)
                    }
                }, U("audit.btn.search")))))
            }
            w.propTypes = {
                query: m.a.object.isRequired,
                onChangeQuery: m.a.func.isRequired,
                onSearch: m.a.func.isRequired,
                filters: m.a.arrayOf(m.a.object).isRequired,
                rulesTotal: m.a.number,
                onChangeDetailOpened: m.a.func.isRequired,
                isFreePlan: m.a.bool
            };
            var _ = n(2193),
                C = n(44);

            function I(e) {
                return function(e) {
                    if (Array.isArray(e)) return x(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || k(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || k(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                if (e) {
                    if ("string" == typeof e) return x(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? x(e, t) : void 0
                }
            }

            function x(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var P = /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6}$/,
                T = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

            function R(e) {
                var t = e.data,
                    n = e.className,
                    r = e.onChangeData,
                    a = e.disabled,
                    o = void 0 !== a && a,
                    c = Object(f.a)().t,
                    s = A(Object(l.useState)(""), 2),
                    m = s[0],
                    d = s[1],
                    b = function(e) {
                        return function() {
                            r(e ? t.filter((function(t) {
                                return t !== e
                            })) : [])
                        }
                    },
                    y = function() {
                        return -1 !== t.indexOf(m) ? c("audit.label.duplicatedAddress", {
                            n: m
                        }) : function(e) {
                            return P.test(e) || T.test(e)
                        }(m) ? void 0 : c("audit.monitoring.mail.rules.form.alert_valid_domain_contact")
                    };
                return i.a.createElement("div", {
                    className: u()("srch_member", n)
                }, i.a.createElement("div", {
                    className: "task "
                }, i.a.createElement("input", {
                    type: "text",
                    value: m,
                    onChange: function(e) {
                        var t = e.target.value;
                        d(t)
                    },
                    placeholder: c("audit.monitoring.mail.rules.form.enter_domain_contact"),
                    disabled: o
                }), i.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        var e = y();
                        if (e) return Object(C.c)({
                            title: e,
                            type: "alert",
                            onConfirm: C.c.close
                        });
                        r([].concat(I(t), [m])), d("")
                    },
                    disabled: o
                }, c("audit.btn.addEmail"))), i.a.createElement("ul", {
                    className: "member_list results"
                }, t.map((function(e) {
                    return i.a.createElement("li", {
                        className: "has_txt",
                        key: e
                    }, i.a.createElement("div", {
                        className: "infor"
                    }, i.a.createElement("div", {
                        className: "txt"
                    }, i.a.createElement("span", {
                        className: "email"
                    }, e))), i.a.createElement("button", {
                        type: "button",
                        className: "remove",
                        onClick: b(e),
                        disabled: o
                    }, i.a.createElement("i", null, c("home.label.mmbr.notchecked.btn"))))
                }))), i.a.createElement("button", {
                    type: "button",
                    className: "btn_all_del",
                    onClick: b(),
                    disabled: o
                }, c("audit.btn.deleteAll")))
            }
            R.propTypes = {
                data: m.a.arrayOf(m.a.string).isRequired,
                className: m.a.string,
                onChangeData: m.a.func.isRequired,
                disabled: m.a.bool
            };
            var D = n(1703);

            function G(e) {
                return function(e) {
                    if (Array.isArray(e)) return q(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return q(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? q(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function U(e) {
                var t = e.data,
                    n = e.onChangeData,
                    r = e.className,
                    a = e.options,
                    o = e.disabled,
                    l = void 0 !== o && o,
                    c = Object(D.g)((function(e) {
                        return i.a.createElement(i.a.Fragment, null, i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: c.close
                        }, d("audit.btn.cancel")), i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return s(e.selectedItems)
                            }
                        }, d("audit.btn.submit")))
                    }), a),
                    s = function(e) {
                        c.close();
                        var r = [],
                            a = e.find((function(e) {
                                var n = e.accountId || e.email,
                                    a = -1 !== t.indexOf(n);
                                return a || r.push(n), a
                            }));
                        if (a) return Object(C.c)({
                            title: d("audit.label.duplicatedAddress", {
                                n: a.accountId || a.email
                            }),
                            type: "alert",
                            onConfirm: C.c.close
                        });
                        n([].concat(G(t), r))
                    },
                    m = function(e) {
                        return function() {
                            n(e ? t.filter((function(t) {
                                return t !== e
                            })) : [])
                        }
                    },
                    d = Object(f.a)().t;
                return i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: u()("srch_member", r)
                }, i.a.createElement("button", {
                    type: "button",
                    className: "btn_contact",
                    onClick: function() {
                        c.open()
                    },
                    disabled: l
                }, d("audit.btn.contact")), i.a.createElement("ul", {
                    className: "member_list results"
                }, t.map((function(e) {
                    return i.a.createElement("li", {
                        className: "has_txt",
                        key: e
                    }, i.a.createElement("div", {
                        className: "infor"
                    }, i.a.createElement("div", {
                        className: "txt"
                    }, i.a.createElement("span", {
                        className: "email"
                    }, e))), i.a.createElement("button", {
                        type: "button",
                        className: "remove",
                        onClick: m(e),
                        disabled: l
                    }, i.a.createElement("i", null, d("home.label.mmbr.notchecked.btn"))))
                }))), i.a.createElement("button", {
                    type: "button",
                    className: "btn_all_del",
                    onClick: m(),
                    disabled: l
                }, d("audit.btn.deleteAll"))))
            }

            function M(e) {
                return (M = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function F(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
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

            function $(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function z(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != M(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != M(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == M(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            U.propTypes = {
                data: m.a.arrayOf(m.a.string).isRequired,
                onChangeData: m.a.func.isRequired,
                className: m.a.string,
                options: m.a.shape({
                    max: m.a.number
                }),
                disabled: m.a.bool
            };

            function L(e) {
                var t = e.data,
                    n = e.onChangeData,
                    r = e.options,
                    a = e.disabled,
                    o = void 0 !== a && a,
                    l = Object(f.a)().t,
                    c = Object(D.g)((function(e) {
                        return i.a.createElement(i.a.Fragment, null, i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: c.close
                        }, l("common.cancel")), i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return u(e.selectedItems)
                            }
                        }, l("common.confirm")))
                    }), function(e) {
                        for (var t = 1; t < arguments.length; t++) {
                            var n = null != arguments[t] ? arguments[t] : {};
                            t % 2 ? $(Object(n), !0).forEach((function(t) {
                                z(e, t, n[t])
                            })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $(Object(n)).forEach((function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                            }))
                        }
                        return e
                    }({}, r)),
                    u = function(e) {
                        c.close();
                        var t = F(e, 1)[0].accountId;
                        n(t)
                    };
                return i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "srch_member single"
                }, i.a.createElement("ul", {
                    className: "member_list results"
                }, t && i.a.createElement("li", {
                    className: "has_txt"
                }, i.a.createElement("div", {
                    className: "infor"
                }, i.a.createElement("div", {
                    className: "txt"
                }, i.a.createElement("span", {
                    className: "email"
                }, t))), i.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        n("")
                    },
                    disabled: o
                }, i.a.createElement("i", null, l("home.label.mmbr.notchecked.btn")))))), i.a.createElement("button", {
                    type: "button",
                    className: "btn_contact",
                    onClick: function() {
                        c.open()
                    },
                    disabled: o
                }, l("common.service.contact")))
            }
            L.propTypes = {
                data: m.a.string.isRequired,
                onChangeData: m.a.func.isRequired,
                className: m.a.string,
                options: m.a.shape({
                    max: m.a.number
                }),
                disabled: m.a.bool
            };
            var Z = n(1692),
                V = n(1728),
                B = n(6),
                J = n(144),
                Q = n(84),
                Y = n(109),
                H = n(143);

            function W(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return X(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? X(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ee = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, i)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                te = function() {
                    return Promise.resolve("")
                };

            function ne(e) {
                return "security_group_".concat(e)
            }
            var re = function(e) {
                    var t = e.onClose,
                        n = e.onConfirm,
                        r = e.getValidateMessageOnConfirm,
                        a = void 0 === r ? te : r,
                        o = e.initialSelectedGroup,
                        c = void 0 === o ? "" : o,
                        u = e.domainId,
                        s = W(Object(l.useState)(), 2),
                        m = s[0],
                        f = s[1],
                        d = W(Object(l.useState)(), 2),
                        b = d[0],
                        y = d[1],
                        p = Object(l.useRef)(!1),
                        v = Object(l.useRef)(null);
                    return Object(l.useEffect)((function() {
                        H.d.getSecurityGroups({
                            domainId: u,
                            sendAudit: !1
                        }).then((function(e) {
                            var t, n, r = e.data;
                            if (0 === r.length) throw new Error("NO_GROUPS");
                            var a = r.find((function(e) {
                                return e.groupId === parseInt(c, 10)
                            })) || r[0];
                            if (y(a), f(r), v.current) {
                                var o = (null === (n = null === (t = v.current.querySelector("#".concat(ne(a.groupId)))) || void 0 === t ? void 0 : t.parentElement) || void 0 === n ? void 0 : n.offsetTop) || 0;
                                v.current.scrollTop = Math.max(o - 100, 0)
                            }
                        })).catch((function(e) {
                            var n, r, a = (null === (r = null === (n = e.response) || void 0 === n ? void 0 : n.data) || void 0 === r ? void 0 : r.code) || e.message,
                                o = {
                                    title: ""
                                };
                            switch (a) {
                                case "NO_GROUPS":
                                    o = {
                                        title: i.a.createElement(Z.a, {
                                            i18nKey: "securitygroup.nogroup.title"
                                        })
                                    };
                                    break;
                                default:
                                    o = {
                                        title: i.a.createElement(Z.a, {
                                            i18nKey: "common.error.500.temp-error"
                                        }),
                                        description: a
                                    }
                            }
                            Object(C.c)(Object.assign(Object.assign({}, o), {
                                type: "alert",
                                onConfirm: function() {
                                    C.c.close(), t()
                                }
                            }))
                        }))
                    }), []), m ? i.a.createElement(Y.a, null, i.a.createElement("div", {
                        className: "ly_common ly_page ly_base_select"
                    }, i.a.createElement("div", {
                        className: "tit_box"
                    }, i.a.createElement("h3", {
                        className: "tit"
                    }, i.a.createElement(Z.a, {
                        i18nKey: "audit.mon.layer.form.securitygroup.layer.lbl"
                    }))), i.a.createElement("div", {
                        className: "btn_box"
                    }, i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            t()
                        }
                    }, i.a.createElement(Z.a, {
                        i18nKey: "common.cancel"
                    })), i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return e = b, ee(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r, o;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!p.current) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return", !1);
                                        case 2:
                                            return p.current = !0, t.next = 5, a(e);
                                        case 5:
                                            r = t.sent, p.current = !1, r ? (o = "string" == typeof r ? {
                                                title: r
                                            } : r, Object(C.c)(Object.assign(Object.assign({}, o), {
                                                onConfirm: C.c.close
                                            }))) : n(e);
                                        case 8:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })));
                            var e
                        }
                    }, i.a.createElement(Z.a, {
                        i18nKey: "common.confirm"
                    }))), i.a.createElement("div", {
                        className: "scroller",
                        ref: v
                    }, m && 0 === m.length && i.a.createElement("p", {
                        className: "empty_msg"
                    }, i.a.createElement(Z.a, {
                        i18nKey: "securitygroup.nogroup.title"
                    })), m && i.a.createElement("ul", {
                        className: "check_list"
                    }, m.map((function(e) {
                        var t = e.groupId,
                            n = e.groupName,
                            r = ne(t);
                        return i.a.createElement("li", {
                            key: t
                        }, i.a.createElement("input", {
                            name: "SECURITY_GROUP_SELECTION",
                            type: "radio",
                            className: "lw_radio",
                            id: r,
                            value: t,
                            checked: t === (null == b ? void 0 : b.groupId),
                            onChange: function() {
                                y(e)
                            }
                        }), i.a.createElement("label", {
                            htmlFor: r
                        }, n))
                    })))), i.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, i.a.createElement(Z.a, {
                        i18nKey: "common.close"
                    })))) : null
                },
                ae = Object(Y.b)(re),
                oe = n(1700),
                le = n(37);

            function ie(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ce(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ce(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ce(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ue = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, i)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                se = function(e) {
                    var t = e.useSecurityGroup,
                        n = e.securityGroupId,
                        r = e.targetDomainIds,
                        a = e.disabled,
                        o = void 0 !== a && a,
                        c = e.guideUrl,
                        s = e.onChange,
                        m = ie(Object(l.useState)(), 2),
                        d = m[0],
                        b = m[1],
                        y = Object(f.a)().t,
                        p = Object(J.b)(),
                        v = Object(Q.b)();
                    Object(l.useEffect)((function() {
                        n ? function(e) {
                            ue(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, V.g.getSecurityGroupById(r[0], e);
                                        case 2:
                                            n = t.sent, b(n);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }(n) : b(void 0)
                    }), [n]);
                    return B.d ? i.a.createElement(i.a.Fragment, null, i.a.createElement("span", {
                        className: "radio_cover"
                    }, i.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: p,
                        name: "senderPatternType",
                        onChange: function(e) {
                            var t = e.target.checked;
                            return t && 0 === r.length ? Object(C.a)({
                                title: y("audit.mon.layer.form.securitygroup.groupcompany.alert3"),
                                confirmLabel: y("common.close"),
                                onConfirm: C.c.close
                            }) : t && r.length > 1 ? Object(C.a)({
                                title: y("audit.mon.layer.form.securitygroup.groupcompany.alert1"),
                                confirmLabel: y("common.close"),
                                onConfirm: C.c.close
                            }) : void s({
                                useSecurityGroup: t,
                                securityGroupId: null == d ? void 0 : d.groupId
                            })
                        },
                        checked: t,
                        disabled: o
                    }), i.a.createElement("label", {
                        htmlFor: p
                    }, i.a.createElement(Z.a, {
                        i18nKey: "audit.mon.layer.form.securitygroup.lbl"
                    })), i.a.createElement(oe.d, {
                        useCloseButton: !0
                    }, i.a.createElement("p", {
                        className: "msg"
                    }, y("audit.mon.layer.form.securitygroup.tooltip1"), i.a.createElement("a", {
                        href: "#",
                        onClick: Object(le.a)((function() {
                            return v.open("".concat(B.a.GUIDE_DOCS_URL).concat(c))
                        }))
                    }, y("audit.mon.layer.form.securitygroup.tooltip2"))))), t && i.a.createElement("div", {
                        className: "security_group_cover"
                    }, i.a.createElement("button", {
                        type: "button",
                        className: "btn_group_select",
                        disabled: o || 1 !== r.length,
                        onClick: function() {
                            ae.open({
                                onConfirm: function(e) {
                                    b(e), s({
                                        useSecurityGroup: t,
                                        securityGroupId: e.groupId
                                    }), ae.close()
                                },
                                onClose: ae.close,
                                initialSelectedGroup: "".concat(null == d ? void 0 : d.groupId),
                                domainId: r[0]
                            })
                        }
                    }, i.a.createElement(Z.a, {
                        i18nKey: "audit.mon.layer.form.securitygroup.btn"
                    })), i.a.createElement("div", {
                        className: "selected_list_box"
                    }, i.a.createElement("ul", {
                        className: "selected_list"
                    }, d ? i.a.createElement("li", null, i.a.createElement("span", {
                        className: u()("item", {
                            removed: !d.groupName,
                            disabled: o
                        })
                    }, d.groupName || y("audit.mon.layer.form.securitygroup.deleted")), i.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        disabled: o,
                        onClick: function() {
                            b(void 0), s({
                                useSecurityGroup: t
                            })
                        }
                    }, i.a.createElement(Z.a, {
                        i18nKey: "common.delete"
                    }))) : null)))) : null
                }
        },
        2193: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(139),
                l = n(1696),
                i = n(44),
                c = n(15),
                u = n(1750),
                s = n(1700),
                m = n(10),
                f = n(12),
                d = n.n(f),
                b = ["name", "disabled"];

            function y() {
                return (y = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function p(e) {
                return function(e) {
                    if (Array.isArray(e)) return v(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return v(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function g(e) {
                var t = e.name,
                    n = e.disabled,
                    o = void 0 !== n && n,
                    l = function(e, t) {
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
                    }(e, b),
                    i = Object(u.e)(),
                    c = i.addName,
                    s = i.removeName,
                    f = i.selection,
                    d = i.onChangeSelection,
                    v = f.includes(t);
                return Object(r.useEffect)((function() {
                    return c(t),
                        function() {
                            s(t)
                        }
                }), []), a.a.createElement(u.a, y({
                    label: m.a.t("archive.search.select"),
                    name: t,
                    disabled: o,
                    checked: v,
                    onChange: function(e) {
                        var n = e.target.checked ? [].concat(p(f), [t]) : f.filter((function(e) {
                            return e !== t
                        }));
                        d(n)
                    }
                }, l))
            }

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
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
            g.propTypes = {
                name: d.a.any.isRequired,
                disabled: d.a.bool
            };
            var O = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function l(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        try {
                            c(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, i)
                    }
                    c((r = r.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = e.selection,
                    n = e.onChangeSelection,
                    m = e.disabled,
                    f = void 0 !== m && m,
                    d = e.showTooltip,
                    b = void 0 === d || d,
                    y = e.useSecurityGroup,
                    p = e.securityGroupId,
                    v = e.onErrorConfirmed,
                    E = Object(c.e)().data,
                    j = E.isTenantTopManager,
                    N = E.tenantDomainList,
                    S = Object(s.e)(),
                    w = function() {
                        var e = Object(c.e)().data.isTenantTopManager,
                            t = h(Object(r.useState)(""), 2),
                            n = t[0],
                            a = t[1],
                            o = Object(l.c)();
                        return Object(r.useEffect)((function() {
                            if (!e) return a("");
                            O(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, o.get("/admin/common/tenants/info");
                                        case 2:
                                            n = e.sent, r = n.data, a(null === (t = null == r ? void 0 : r.tenantNames) || void 0 === t ? void 0 : t.tenantName);
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), []), n
                    }(),
                    _ = Object(o.a)().t;
                return a.a.createElement(a.a.Fragment, null, j && a.a.createElement("div", {
                    className: "lw_tr has_input"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, _("audit.mon.layer.form.ruleScope"), b && a.a.createElement(s.c, Object.assign({
                    className: "lw_th",
                    desc: _("audit.monitoring.rule.target_domain_desc"),
                    Tag: function(e) {
                        var t = e.children;
                        return a.a.createElement(a.a.Fragment, null, t)
                    },
                    style: {
                        top: 34,
                        left: 35
                    }
                }, S))), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("div", {
                    className: "policy_range_box"
                }, a.a.createElement("div", {
                    className: "hd"
                }, "".concat(_("audit.lbl.company"), " / ").concat(_("audit.lbl.domain"))), a.a.createElement("div", {
                    className: "scrl"
                }, a.a.createElement(u.d, {
                    selection: t,
                    onChangeSelection: function(e) {
                        return y && 1 !== e.length ? e.length > t.length ? Object(i.a)(_("audit.mon.layer.form.securitygroup.groupcompany.alert1")) : void Object(i.c)(Object.assign({
                            title: _("audit.mon.layer.form.securitygroup.groupcompany.".concat(p ? "alert2" : "alert1")),
                            type: "alert",
                            onConfirm: function() {
                                i.c.close(), v()
                            }
                        }, p ? {
                            onCancel: i.c.close
                        } : null)) : n(e)
                    }
                }, a.a.createElement("ul", null, a.a.createElement("li", {
                    className: "corp"
                }, a.a.createElement(u.c, {
                    text: w,
                    disabled: f
                })), N.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.domainId
                    }, a.a.createElement(g, {
                        disabled: f,
                        name: parseInt(e.domainId, 10),
                        text: "".concat(e.companyName, " / ").concat(e.domain, " (").concat(e.domainId, ")")
                    }))
                })))))))))
            }
        }
    }
]);
//# sourceMappingURL=6.5d3e3d585efa7e074754.js.map