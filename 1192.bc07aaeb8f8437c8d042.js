(window.webpackJsonp = window.webpackJsonp || []).push([
    [1192], {
        1759: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return i
            })), a.d(t, "d", (function() {
                return l
            })), a.d(t, "b", (function() {
                return o
            })), a.d(t, "c", (function() {
                return c
            })), a.d(t, "e", (function() {
                return v
            })), a.d(t, "g", (function() {
                return E
            })), a.d(t, "f", (function() {
                return h
            }));
            var n = a(10),
                r = a(44),
                i = function() {
                    return Object(r.c)((function(e) {
                        return {
                            type: "alert",
                            title: n.a.t("audit.mon.label.noRule"),
                            onConfirm: e
                        }
                    }))
                },
                l = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("audit.mon.lbl.authAlert3"),
                        onConfirm: r.c.close
                    })
                },
                o = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("mon.mail.changeorder.multi.alertTitle"),
                        description: n.a.t("mon.mail.changeorder.multi.alertcontent"),
                        onConfirm: r.c.close
                    })
                },
                c = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("audit.mon.label.selectRule"),
                        onConfirm: r.c.close
                    })
                },
                u = a(0),
                s = a.n(u),
                m = a(7),
                d = a.n(m);

            function f(e) {
                return function(e) {
                    if (Array.isArray(e)) return b(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || y(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || y(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                if (e) {
                    if ("string" == typeof e) return b(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? b(e, t) : void 0
                }
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var v = function(e, t) {
                    return e.split(t).map((function(e) {
                        return s.a.createElement("span", {
                            key: e
                        }, e, s.a.createElement("br", null))
                    }))
                },
                g = function(e, t) {
                    return e < t ? -1 : e > t ? 1 : 0
                },
                E = function(e, t) {
                    return Object.entries(e).every((function(e) {
                        var a = p(e, 2),
                            n = a[0],
                            r = a[1],
                            i = t[n],
                            l = d.a.isArray(r) ? f(r).sort(g) : r,
                            o = d.a.isArray(i) ? f(i).sort(g) : i;
                        return d.a.isEqual(l, o)
                    }))
                },
                h = function(e, t) {
                    if (!e || !t) return !1;
                    var a = e.getBoundingClientRect(),
                        n = t.getBoundingClientRect();
                    return a.top < n.bottom && a.bottom > n.top && a.left < n.right && a.right > n.left
                }
        },
        1774: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return u
            }));
            var n = a(0),
                r = a.n(n),
                i = a(12),
                l = a.n(i),
                o = ["options", "value", "onChange", "getLabel"];

            function c() {
                return (c = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a)({}).hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function u(e) {
                var t = e.options,
                    a = e.value,
                    n = e.onChange,
                    i = e.getLabel,
                    l = function(e, t) {
                        if (null == e) return {};
                        var a, n, r = function(e, t) {
                            if (null == e) return {};
                            var a = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== t.indexOf(n)) continue;
                                    a[n] = e[n]
                                } return a
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < i.length; n++) a = i[n], -1 === t.indexOf(a) && {}.propertyIsEnumerable.call(e, a) && (r[a] = e[a])
                        }
                        return r
                    }(e, o);
                return r.a.createElement("select", c({}, l, {
                    value: i ? i(a) : a,
                    onChange: function(e) {
                        var a = e.currentTarget;
                        n(t[a.selectedIndex])
                    }
                }), t.map((function(e) {
                    return r.a.createElement("option", {
                        key: e
                    }, i ? i(e) : e)
                })))
            }
            u.propTypes = {
                options: l.a.arrayOf(l.a.string).isRequired,
                value: l.a.string.isRequired,
                onChange: l.a.func,
                getLabel: l.a.func
            };
            a(1932)
        },
        1780: function(e, t, a) {
            "use strict";
            a.d(t, "b", (function() {
                return s
            })), a.d(t, "a", (function() {
                return m
            }));
            var n = a(0),
                r = a.n(n),
                i = a(140);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var c = "yyyy. LL. dd.",
                u = "HH:mm:ss",
                s = function(e) {
                    var t = e.dateTime,
                        a = i.DateTime.fromMillis(t).toFormat(c),
                        n = i.DateTime.fromMillis(t).toFormat(u);
                    return r.a.createElement(r.a.Fragment, null, a, r.a.createElement("br", null), n)
                },
                m = function(e) {
                    var t = l(e.dateTime.split(" "), 2),
                        a = t[0],
                        n = t[1];
                    return r.a.createElement(r.a.Fragment, null, a, r.a.createElement("br", null), n)
                }
        },
        1988: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                i = a(214),
                l = a(139);
            t.a = function(e) {
                var t = e.isSearched,
                    a = e.type,
                    n = Object(l.a)().t;
                if (t) return r.a.createElement("div", {
                    className: "list_empty"
                }, r.a.createElement("i", {
                    className: "ico_empty_search"
                }), r.a.createElement("p", null, n("audit.list.noResults")));
                var o = n("audit.list.noResults_desc1");
                return "mail" === a ? o = n("audit.list.noResults_desc2") : "drive" === a && (o = n("audit.list.noResults_desc3")), r.a.createElement(i.h, {
                    icon: "data",
                    title: n("audit.mon.lbl.listCover3"),
                    desc: o
                })
            }
        },
        1989: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                i = a(214),
                l = a(139),
                o = a(1755);
            t.a = function(e) {
                var t = e.count,
                    a = e.onClick,
                    n = Object(l.a)().t;
                return r.a.createElement("div", {
                    className: "lw_td filtered",
                    title: n("audit.listHeader.filteredCount")
                }, function() {
                    switch (t) {
                        case o.b:
                            return null;
                        case "error":
                            return r.a.createElement(i.b, {
                                className: "detail",
                                onClick: a
                            }, "error");
                        case 0:
                            return "".concat(t).concat(n("audit.mon.lbl.total"));
                        default:
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement(i.b, {
                                className: "detail",
                                onClick: a
                            }, t), n("audit.mon.lbl.total"))
                    }
                }())
            }
        },
        1990: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a(1728),
                i = a(15);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var c = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, i) {
                    function l(e) {
                        try {
                            c(n.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function o(e) {
                        try {
                            c(n.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(l, o)
                    }
                    c((n = n.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = Object(i.e)().data.domainId,
                    a = l(Object(n.useState)(0), 2),
                    o = a[0],
                    u = a[1],
                    s = function(t) {
                        return c(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                            var n, i;
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.next = 2, r.g.getSyncStatus(e, t, {
                                            domainId: t
                                        });
                                    case 2:
                                        n = a.sent, i = n.data, u(i.count);
                                    case 5:
                                    case "end":
                                        return a.stop()
                                }
                            }), a)
                        })))
                    };
                return Object(n.useEffect)((function() {
                    s(t)
                }), []), {
                    activeCount: o,
                    loadActiveCount: s
                }
            }
        },
        1991: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a(140),
                i = a(1728),
                l = a(15),
                o = a(1755);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? u(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var s = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, i) {
                        function l(e) {
                            try {
                                c(n.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                c(n.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        c((n = n.apply(e, t || [])).next())
                    }))
                },
                m = function(e, t) {
                    var a = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (a[n] = e[n]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (n = Object.getOwnPropertySymbols(e); r < n.length; r++) t.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[r]) && (a[n[r]] = e[n[r]])
                    }
                    return a
                },
                d = function(e) {
                    return -1 === e || void 0 === e ? "error" : e >= o.c ? "99999+" : e
                };
            t.a = function(e, t) {
                var a = Object(l.e)().data,
                    u = a.domainId,
                    f = a.timezone,
                    p = c(Object(n.useState)(), 2),
                    y = p[0],
                    b = p[1],
                    v = function(t, a) {
                        return s(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var l, o, c;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return l = {
                                            rules: t.rules.map((function(e) {
                                                return {
                                                    ruleNo: e.countId,
                                                    createdDate: r.DateTime.fromMillis(e.createdTime).toFormat("yyyyLLddHHmmss")
                                                }
                                            })),
                                            startDate: r.DateTime.local().minus({
                                                days: 179
                                            }).toFormat("yyyyLLdd"),
                                            endDate: r.DateTime.local().toFormat("yyyyLLdd"),
                                            timezone: f
                                        }, o = Object.assign({}, a.rl ? {
                                            rl: a.rl
                                        } : {}), n.next = 4, i.g.getRuleFilteredCount(e, a.domainId, l, o).then((function(e) {
                                            return e.data.result
                                        })).catch((function() {
                                            return {}
                                        }));
                                    case 4:
                                        c = n.sent, b(Object.assign(Object.assign({}, t), {
                                            rules: t.rules.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    filteredCount: d(c[e.countId])
                                                })
                                            }))
                                        }));
                                    case 6:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    },
                    g = function(a) {
                        return s(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var r, l, c, u, s;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return r = a.domainId, l = m(a, ["domainId"]), n.next = 3, i.g.getRules(e, r, l);
                                    case 3:
                                        return c = n.sent, u = c.data.items.map(t), s = {
                                            rules: u.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    domainId: r,
                                                    filteredCount: o.b
                                                })
                                            })),
                                            rulesTotal: c.data.totalCount,
                                            totalPages: c.data.totalPages
                                        }, b(s), n.abrupt("return", s);
                                    case 8:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    },
                    E = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                            domainId: u
                        };
                        return s(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, g(e);
                                    case 2:
                                        return a = t.sent, t.next = 5, v(a, e);
                                    case 5:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    };
                return Object(n.useEffect)((function() {
                    E()
                }), []), {
                    data: y,
                    reloadData: E
                }
            }
        },
        2165: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                i = a(1691);
            t.a = [{
                label: r.a.createElement(i.a, null, (function(e) {
                    return e("audit.mon.lbl.manageRule")
                })),
                link: "/monitoring/drive/rules"
            }, {
                label: r.a.createElement(i.a, null, (function(e) {
                    return e("audit.mon.lbl.monitoring")
                })),
                link: "/monitoring/drive/logs"
            }]
        },
        2166: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return n
            }));
            var n = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
        },
        2606: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                i = a(214),
                l = a(21),
                o = a.n(l),
                c = a(10),
                u = a(7),
                s = a.n(u),
                m = a(139),
                d = a(143),
                f = a(1728),
                p = a(1715),
                y = a(44),
                b = a(15),
                v = a(1693),
                g = a(1727),
                E = a(1750),
                h = a(37),
                N = a(1780),
                T = a(1988),
                _ = a(1989),
                O = a(1755),
                w = a(1943),
                j = a(1745),
                I = a(1990),
                S = a(1991),
                C = a(2165),
                R = a(140),
                x = a(2166);

            function M(e) {
                return (M = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function k(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function A(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? k(Object(a), !0).forEach((function(t) {
                        D(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : k(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function D(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != M(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != M(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == M(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function F(e, t, a, n, r, i, l) {
                try {
                    var o = e[i](l),
                        c = o.value
                } catch (e) {
                    return void a(e)
                }
                o.done ? t(c) : Promise.resolve(c).then(n, r)
            }

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return U(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? U(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function P() {
                var e = Object(v.g)(),
                    t = e.params.ruleId,
                    a = e.state,
                    i = a.title,
                    l = a.filteredCount,
                    o = a.createdTime,
                    c = a.domainId,
                    u = a.rangeName,
                    s = Object(b.e)().data.tenantId,
                    d = L(Object(n.useState)({
                        ruleNo: t,
                        rangeName: u,
                        tenantId: s,
                        domainId: c,
                        startDate: R.DateTime.max(R.DateTime.local().minus({
                            days: 179
                        }), R.DateTime.fromMillis(o)).toFormat("yyyyLLdd"),
                        endDate: R.DateTime.local().toFormat("yyyyLLdd")
                    }), 2),
                    p = d[0],
                    y = d[1],
                    g = L(Object(n.useState)(null), 2),
                    E = g[0],
                    T = g[1],
                    _ = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var a, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, f.g.getLogs("drive", A(A({}, t), {}, {
                                            convert: "Y"
                                        }));
                                    case 3:
                                        a = e.sent, n = {
                                            firstKey: a.data.firstKey,
                                            lastKey: a.data.lastKey,
                                            firstTimestamp: a.data.firstTimestamp,
                                            lastTimestamp: a.data.lastTimestamp,
                                            isLastPage: a.data.isLastPage,
                                            items: a.data.data
                                        }, T(n), e.next = 11;
                                        break;
                                    case 8:
                                        return e.prev = 8, e.t0 = e.catch(0), e.abrupt("return");
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 8]
                            ])
                        })), function() {
                            var t = this,
                                a = arguments;
                            return new Promise((function(n, r) {
                                var i = e.apply(t, a);

                                function l(e) {
                                    F(i, n, r, l, o, "next", e)
                                }

                                function o(e) {
                                    F(i, n, r, l, o, "throw", e)
                                }
                                l(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }();
                Object(n.useEffect)((function() {
                    null !== E && (_(p), S.current.scrollTop = 0)
                }), [p]), Object(n.useEffect)((function() {
                    _(p)
                }), []);
                var O = L(Object(n.useState)(0), 2),
                    w = O[0],
                    j = O[1],
                    I = 0 === w,
                    S = Object(n.createRef)(),
                    C = Object(m.a)().t;
                return r.a.createElement(v.d, {
                    className: "monitoring fix_layout",
                    title: C("audit.mon.layer.filtered.lyrtit")
                }, r.a.createElement("div", {
                    className: "tb_wrap"
                }, r.a.createElement("div", {
                    className: "tb_info_area"
                }, r.a.createElement("div", {
                    className: "search"
                }, r.a.createElement("div", {
                    className: "task"
                }, r.a.createElement("p", {
                    className: "info"
                }, r.a.createElement("span", {
                    className: "tit"
                }, C("audit.listHeader.policyId")), r.a.createElement("em", null, t)), r.a.createElement("p", {
                    className: "info"
                }, r.a.createElement("span", {
                    className: "tit"
                }, C("audit.listHeader.policyTitle")), r.a.createElement("em", null, i))), r.a.createElement("div", {
                    className: "task_sub"
                }, r.a.createElement("p", {
                    className: "txt"
                }, C("audit.lbl.all"), " ", r.a.createElement("em", null, l))))), r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_filtered"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th num"
                }, "No"), r.a.createElement("div", {
                    className: "lw_th cont"
                }, C("audit.listHeader.fileFolderName")), r.a.createElement("div", {
                    className: "lw_th date"
                }, C("audit.listHeader.date")), r.a.createElement("div", {
                    className: "lw_th user"
                }, C("audit.listHeader.user")), r.a.createElement("div", {
                    className: "lw_th volume"
                }, C("audit.listHeader.capacity")), r.a.createElement("div", {
                    className: "lw_th path"
                }, C("audit.mon.drive.detail.fileLoc")))), 0 === (null == E ? void 0 : E.items.length) && r.a.createElement("div", {
                    className: "list_empty"
                }, r.a.createElement("i", {
                    className: "ico_empty_search"
                }), r.a.createElement("p", null, C("audit.list.no_sync"))), (null == E ? void 0 : E.items.length) > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: S
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_filtered"
                }, E.items.map((function(e, t) {
                    return r.a.createElement("div", {
                        key: e.id,
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td num"
                    }, t + 1), r.a.createElement("div", {
                        className: "lw_td cont"
                    }, r.a.createElement("p", {
                        className: "tit"
                    }, r.a.createElement("span", null, e.count > 1 ? C("audit.monitoring.drive.domainCount", {
                        n1: e.fileName,
                        n2: e.count - 1
                    }) : e.fileName))), r.a.createElement("div", {
                        className: "lw_td date"
                    }, r.a.createElement(N.a, {
                        dateTime: e.date
                    })), r.a.createElement("div", {
                        className: "lw_td user"
                    }, r.a.createElement("div", {
                        className: "box"
                    }, e.name || e.email ? r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                        className: "name"
                    }, e.name), r.a.createElement("p", {
                        className: "email"
                    }, e.email)) : x.a.test(e.uuid) && r.a.createElement("span", {
                        className: "name"
                    }, e.uuid))), r.a.createElement("div", {
                        className: "lw_td volume"
                    }, e.size), r.a.createElement("div", {
                        className: "lw_td path"
                    }, r.a.createElement("p", null, e.filePath)))
                }))))), E && r.a.createElement("div", {
                    className: "text_pagination"
                }, !1 === I && r.a.createElement("a", {
                    href: "#",
                    className: "page_prev ico_prev",
                    onClick: Object(h.a)((function() {
                        y(A(A({}, p), {}, {
                            key: E.firstKey,
                            timestamp: E.firstTimestamp,
                            backward: !0
                        })), j(w - 1)
                    }))
                }, C("audit.list.prev")), !1 === E.isLastPage && r.a.createElement("a", {
                    href: "#",
                    className: "page_next ico_next",
                    onClick: Object(h.a)((function() {
                        y(A(A({}, p), {}, {
                            key: E.lastKey,
                            timestamp: E.lastTimestamp,
                            backward: !1
                        })), j(w + 1)
                    }))
                }, C("audit.list.next"))))
            }
            var B, q = a(12),
                G = a.n(q),
                z = a(31),
                H = a(1774),
                K = a(2098),
                W = a(1726),
                V = a(1759),
                Y = a(1698);
            ! function(e) {
                e.EACH = "each", e.SECURITY_GROUP = "securityGroup"
            }(B || (B = {}));
            var Z = a(215),
                $ = a(1691),
                X = "DOWNLOAD",
                J = "UPLOAD",
                Q = "LINK",
                ee = [{
                    label: r.a.createElement($.a, null, (function(e) {
                        return e("audit.monitoring.drive.action_type.DOWNLOAD")
                    })),
                    link: X
                }, {
                    label: r.a.createElement($.a, null, (function(e) {
                        return e("audit.monitoring.drive.action_type.UPLOAD")
                    })),
                    link: J
                }, {
                    label: r.a.createElement($.a, null, (function(e) {
                        return e("audit.monitoring.drive.action_type.LINK")
                    })),
                    link: Q
                }],
                te = "SIZE",
                ae = "COUNT",
                ne = "PATTERN",
                re = "NAME_AND_CONTENT",
                ie = "NAME",
                le = "CONTENT",
                oe = "EXTENSION";

            function ce(e) {
                var t = e.actionType,
                    a = e.auditType,
                    n = e.patternType,
                    i = e.patternKeyword,
                    l = e.handleChange,
                    c = e.visibleTooltipName,
                    u = e.setVisibleTooltipName,
                    d = e.limitSizeGb,
                    f = e.limitCount,
                    p = e.readOnly,
                    y = Object(m.a)().t,
                    b = function(e) {
                        switch (e) {
                            default:
                            case re:
                                return y("audit.mon.layer.form.nameAndContent");
                            case ie:
                                return y("audit.mon.drive.detail.fileName");
                            case le:
                                return y("audit.mon.layer.form.content");
                            case oe:
                                return y("audit.mon.layer.form.extension")
                        }
                    };
                return s.a.isEmpty(t) ? null : r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, y("audit.monitoring.drive.rule.auditType.title")), r.a.createElement("div", {
                    className: "lw_td"
                }, t === X || t === Q ? r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "radio01",
                    name: "auditType",
                    value: te,
                    checked: a === te,
                    onChange: l,
                    disabled: p
                }), r.a.createElement("label", {
                    htmlFor: "radio01"
                }, y("audit.monitoring.drive.rule.auditType.size1")), r.a.createElement("div", {
                    className: "help_box"
                }, r.a.createElement("a", {
                    href: "#",
                    className: o()("ico_help", {
                        on: c === xe.FILE_SIZE
                    }),
                    onClick: Object(h.a)((function() {
                        return u(xe.FILE_SIZE)
                    }))
                }), c === xe.FILE_SIZE ? r.a.createElement(Z.a, {
                    className: "ly_tooltip",
                    onBlur: function() {
                        return u("")
                    }
                }, r.a.createElement("p", {
                    className: "msg"
                }, y(t === X ? "audit.monitoring.drive.rule.auditType.sizeCountDesc" : "audit.monitoring.drive.rule.auditType.linkDesc")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return u("")
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, y("common.tooltip.close")))) : null)), a === te ? r.a.createElement("div", {
                    className: "input_wrap indent"
                }, r.a.createElement("div", {
                    className: "input_box file"
                }, r.a.createElement("label", {
                    htmlFor: "inp02",
                    className: "blind"
                }, y("audit.monitoring.drive.rule.auditType.size1")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp02",
                    name: "limitSizeGb",
                    disabled: p,
                    value: d,
                    onChange: l,
                    onBlur: function(e) {
                        var t = e.target,
                            a = t.name,
                            n = t.value,
                            r = parseFloat(n);
                        r = r > 999 ? 999 : r <= 0 ? 0 : isNaN(r) ? 1 : parseInt(10 * r) / 10, l({
                            target: {
                                name: a,
                                value: r
                            }
                        })
                    }
                })), r.a.createElement("span", {
                    className: "txt"
                }, y("audit.monitoring.drive.rule.auditType.size2"))) : null) : null, t === X ? r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "radio02",
                    name: "auditType",
                    disabled: p,
                    value: ae,
                    checked: a === ae,
                    onChange: l
                }), r.a.createElement("label", {
                    htmlFor: "radio02"
                }, y("audit.monitoring.drive.rule.auditType.count1")), r.a.createElement("div", {
                    className: "help_box"
                }, r.a.createElement("a", {
                    href: "#",
                    className: o()("ico_help", {
                        on: c === xe.FILE_COUNT
                    }),
                    onClick: Object(h.a)((function() {
                        return u(xe.FILE_COUNT)
                    }))
                }, y("common.help")), c === xe.FILE_COUNT ? r.a.createElement(Z.a, {
                    className: "ly_tooltip",
                    onBlur: function() {
                        return u("")
                    }
                }, r.a.createElement("p", {
                    className: "msg"
                }, y("audit.monitoring.drive.rule.auditType.sizeCountDesc")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return u("")
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, y("common.tooltip.close")))) : null)), a === ae ? r.a.createElement("div", {
                    className: "input_wrap indent"
                }, r.a.createElement("div", {
                    className: "input_box file"
                }, r.a.createElement("label", {
                    htmlFor: "inp03",
                    className: "blind"
                }, y("audit.log.mail.detail.attachCount")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp03",
                    name: "limitCount",
                    value: f,
                    disabled: p,
                    onChange: l,
                    onBlur: function(e) {
                        var t = e.target,
                            a = t.name,
                            n = t.value,
                            r = parseInt(n);
                        r > 9999 ? r = 9999 : r <= 0 ? r = 0 : isNaN(r) && (r = 1), l({
                            target: {
                                name: a,
                                value: r
                            }
                        })
                    }
                })), r.a.createElement("span", {
                    className: "txt"
                }, y("audit.monitoring.drive.rule.auditType.count2"))) : null) : null, r.a.createElement("span", {
                    className: "radio_cover"
                }, t !== J ? r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "radio03",
                    name: "auditType",
                    disabled: p,
                    value: ne,
                    checked: a === ne,
                    onChange: l
                }) : null, r.a.createElement("label", {
                    htmlFor: "radio03"
                }, y("audit.mon.layer.form.contentsFilter")), r.a.createElement("div", {
                    className: "help_box"
                }, r.a.createElement("a", {
                    href: "#",
                    className: o()("ico_help", {
                        on: c === xe.CONTENT_FILTER
                    }),
                    onClick: Object(h.a)((function() {
                        return u(xe.CONTENT_FILTER)
                    }))
                }, y("common.help")), c === xe.CONTENT_FILTER ? r.a.createElement(Z.a, {
                    className: "ly_tooltip",
                    onBlur: function() {
                        return u("")
                    }
                }, r.a.createElement("p", {
                    className: "msg"
                }, y(t === Q ? "audit.mon.layer.form.contentsFilterDesc_linkshare" : "audit.mon.layer.form.contentsFilterDesc")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return u("")
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, y("common.tooltip.close")))) : null)), a === ne ? r.a.createElement("div", {
                    className: "input_wrap indent"
                }, r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_id01",
                    className: "lw_selectbox_label"
                }, b(n)), r.a.createElement("select", {
                    id: "selectbox_id01",
                    className: "lw_selectbox_source",
                    name: "patternType",
                    onChange: l,
                    disabled: p
                }, r.a.createElement("option", {
                    value: re
                }, b(re)), r.a.createElement("option", {
                    value: ie
                }, b(ie)), r.a.createElement("option", {
                    value: le
                }, b(le)), r.a.createElement("option", {
                    value: oe
                }, b(oe)))), r.a.createElement("div", {
                    className: "input_box"
                }, r.a.createElement("label", {
                    htmlFor: "inp04",
                    className: "blind"
                }, y("audit.mon.layer.form.accessibility.contentsText")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp04",
                    name: "patternKeyword",
                    disabled: p,
                    placeholder: y("audit.mon.layer.form.desc12"),
                    value: i,
                    onChange: l
                }))) : null))
            }
            ce.propTypes = {
                actionType: G.a.string.isRequired,
                auditType: G.a.string.isRequired,
                patternType: G.a.string.isRequired,
                patternKeyword: G.a.string.isRequired,
                handleChange: G.a.func.isRequired,
                visibleTooltipName: G.a.string.isRequired,
                setVisibleTooltipName: G.a.func.isRequired,
                limitSizeGb: G.a.oneOfType([G.a.number, G.a.string]).isRequired,
                limitCount: G.a.oneOfType([G.a.number, G.a.string]).isRequired,
                readOnly: G.a.bool.isRequired
            };
            var ue = a(1719);

            function se() {
                return (se = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a)({}).hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function me(e) {
                return function(e) {
                    if (Array.isArray(e)) return ye(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || pe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function de(e) {
                return (de = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function fe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || pe(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pe(e, t) {
                if (e) {
                    if ("string" == typeof e) return ye(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ye(e, t) : void 0
                }
            }

            function ye(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function be(e) {
                var t = e.useSpecifyMember,
                    a = e.handleChange,
                    i = e.additionalReceiverList,
                    l = e.setReceiverList,
                    c = e.readOnly,
                    u = e.memberType,
                    s = e.targetDomainIds,
                    d = e.securityGroupId,
                    f = e.onChangeSecurityGroup,
                    p = Object(m.a)().t,
                    y = fe(Object(n.useState)(!1), 2),
                    b = y[0],
                    v = y[1];
                return r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, p("audit.monitoring.drive.rule.designateUser")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "useSpecifyMember",
                    name: "useSpecifyMember",
                    disabled: c,
                    checked: t,
                    onChange: a
                }), r.a.createElement("label", {
                    htmlFor: "useSpecifyMember"
                }, p("audit.mon.layer.form.config"))), t ? r.a.createElement("div", {
                    className: "settings"
                }, r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "memberTypeEach",
                    name: "memberType",
                    onChange: a,
                    checked: u === B.EACH,
                    value: B.EACH,
                    disabled: c
                }), r.a.createElement("label", {
                    htmlFor: "memberTypeEach"
                }, p("audit.mon.layer.form.selectmmbrs"))), u === B.EACH && r.a.createElement("div", {
                    className: "srch_member"
                }, r.a.createElement("div", {
                    className: o()("task", {
                        is_typing: b
                    })
                }, r.a.createElement(ue.c, {
                    params: {
                        kinds: ["DOMAIN_USER"]
                    },
                    name: "userInput",
                    placeholder: p("audit.monitoring.drive.rule.insertName"),
                    getLabelFromItem: function() {
                        return ""
                    },
                    value: "",
                    onChange: function(e) {
                        var t = e.target.value;
                        "object" === de(t) && (!i.find((function(e) {
                            return e.id === t.id
                        })) && l([].concat(me(i), [t])));
                        v(!0)
                    },
                    onBlur: function() {
                        return v(!1)
                    }
                })), r.a.createElement("ul", {
                    className: "member_list results"
                }, i.map((function(e) {
                    return r.a.createElement(ve, se({
                        key: "user_list-".concat(e.id)
                    }, e, {
                        deleteItemById: function(e) {
                            return l(i.filter((function(t) {
                                return t.id !== e
                            })))
                        }
                    }))
                }))), i.length > 0 ? r.a.createElement("button", {
                    type: "button",
                    className: "btn_all_del",
                    onClick: function() {
                        return l([])
                    }
                }, p("audit.btn.deleteAll")) : null), r.a.createElement(j.f, {
                    useSecurityGroup: u === B.SECURITY_GROUP,
                    securityGroupId: d,
                    targetDomainIds: s,
                    disabled: c,
                    guideUrl: "/adm-mtrdr-tt",
                    onChange: f
                })) : null))
            }

            function ve(e) {
                var t = e.deleteItemById,
                    a = e.name,
                    n = e.id,
                    i = e.orgUnitName,
                    l = e.organizationName,
                    o = e.accountId,
                    c = e.levelName,
                    u = Object(m.a)().t;
                return r.a.createElement("li", {
                    className: "has_thmb"
                }, r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name"
                }, a)), r.a.createElement("div", {
                    className: "txt"
                }, c ? r.a.createElement("strong", {
                    className: "position"
                }, r.a.createElement("em", null, c)) : null, i ? r.a.createElement("span", {
                    className: "team"
                }, i) : null, l ? r.a.createElement("span", {
                    className: "corp"
                }, l) : null, r.a.createElement("span", {
                    className: "email"
                }, o))), r.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        return t(n)
                    }
                }, r.a.createElement("i", null, u("audit.mon.layer.form.accessibility.unselectMmbr"))))
            }
            be.propTypes = {
                useSpecifyMember: G.a.bool.isRequired,
                handleChange: G.a.func.isRequired,
                additionalReceiverList: G.a.array.isRequired,
                setReceiverList: G.a.func.isRequired,
                readOnly: G.a.bool.isRequired,
                memberType: G.a.string.isRequired,
                targetDomainIds: G.a.array.isRequired,
                securityGroupId: G.a.oneOfType([G.a.string, G.a.number]),
                onChangeSecurityGroup: G.a.func.isRequired
            }, ve.propTypes = {
                deleteItemById: G.a.func.isRequired,
                name: G.a.string.isRequired,
                id: G.a.oneOfType([G.a.number, G.a.string]).isRequired,
                orgUnitName: G.a.string.isRequired,
                organizationName: G.a.string.isRequired,
                accountId: G.a.string.isRequired,
                levelName: G.a.string.isRequired
            };
            var ge = a(1703);

            function Ee(e) {
                return function(e) {
                    if (Array.isArray(e)) return he(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return he(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? he(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function he(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function Ne(e) {
                var t, a, n = e.additionalReceiverManagerList,
                    i = e.changeData,
                    l = e.useNoticeToUser,
                    c = e.useNoticeToManager,
                    u = e.handleChange,
                    s = e.visibleTooltipName,
                    d = e.setVisibleTooltipName,
                    f = e.notifyByMailForUser,
                    p = e.notifyByMessageForUser,
                    b = e.notifyByMailForManager,
                    v = e.notifyByMessageForManager,
                    g = e.actionUploaderWarning,
                    E = e.readOnly,
                    N = Object(m.a)().t;
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, N("audit.monitoring.drive.rule.notifyUser")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "useNoticeToUser",
                    name: "useNoticeToUser",
                    checked: l,
                    onChange: u,
                    disabled: E
                }), r.a.createElement("label", {
                    htmlFor: "useNoticeToUser"
                }, N("audit.mon.layer.form.config"))), l ? r.a.createElement("div", {
                    className: "settings"
                }, r.a.createElement("span", {
                    className: "tit"
                }, N("audit.monitoring.drive.rule.mailContent")), r.a.createElement("div", {
                    className: "input_box"
                }, r.a.createElement("label", {
                    htmlFor: "inp05",
                    className: "blind"
                }, N("audit.monitoring.drive.rule.mailContent")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp05",
                    placeholder: N("audit.monitoring.drive.rule.insertMailContent"),
                    name: "actionUploaderWarning",
                    value: g,
                    onChange: u,
                    disabled: E,
                    maxLength: 255
                })), r.a.createElement("span", {
                    className: "tit"
                }, N("audit.monitoring.rule.notiMethod")), r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check03",
                    name: "notifyByMailForUser",
                    checked: f,
                    onChange: u,
                    disabled: E
                }), r.a.createElement("label", {
                    htmlFor: "check03"
                }, N("audit.monitoring.rule.notiByMail"))), r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check04",
                    name: "notifyByMessageForUser",
                    checked: p,
                    onChange: u,
                    disabled: E
                }), r.a.createElement("label", {
                    htmlFor: "check04"
                }, N("audit.monitoring.rule.notiByMessage")))) : null)), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, N("audit.monitoring.drive.rule.notifyAdmin")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "useNoticeToManager",
                    name: "useNoticeToManager",
                    checked: c,
                    onChange: u,
                    disabled: E
                }), r.a.createElement("label", {
                    htmlFor: "useNoticeToManager"
                }, N("audit.mon.layer.form.config"))), c ? r.a.createElement("div", {
                    className: "settings"
                }, r.a.createElement("span", {
                    className: "tit"
                }, N("audit.monitoring.rule.notiReceiver"), r.a.createElement("div", {
                    className: "help_box"
                }, r.a.createElement("a", {
                    href: "#",
                    className: o()("ico_help", {
                        on: s === xe.ALARM_RECEIVER
                    }),
                    onClick: Object(h.a)((function() {
                        return d(xe.ALARM_RECEIVER)
                    }))
                }, N("common.help")), s === xe.ALARM_RECEIVER ? r.a.createElement(Z.a, {
                    className: "ly_tooltip",
                    onBlur: function() {
                        return d("")
                    }
                }, r.a.createElement("p", {
                    className: "msg"
                }, N("audit.mon.layer.form.desc4")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return d("")
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, N("common.tooltip.close")))) : null)), r.a.createElement(Te, {
                    data: n,
                    onChangeData: (t = "additionalReceiverManagerList", a = 5, function(e) {
                        if (a && e.length > a) return Object(y.c)({
                            title: N("audit.label.contact.addressLimit", {
                                maxLength: a
                            }),
                            type: "alert",
                            onConfirm: y.c.close
                        });
                        i(t, e)
                    }),
                    options: {
                        max: 5 - n.length,
                        withGroup: !1,
                        withOrgUnit: !1
                    },
                    disabled: E
                }), r.a.createElement("span", {
                    className: "tit"
                }, N("audit.monitoring.rule.notiMethod")), r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check06",
                    name: "notifyByMailForManager",
                    onChange: u,
                    checked: b,
                    disabled: E
                }), r.a.createElement("label", {
                    htmlFor: "check06"
                }, N("audit.monitoring.rule.notiByMail"))), r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check07",
                    name: "notifyByMessageForManager",
                    checked: v,
                    onChange: u,
                    disabled: E
                }), r.a.createElement("label", {
                    htmlFor: "check07"
                }, N("audit.monitoring.rule.notiByMessage")))) : null)))
            }

            function Te(e) {
                var t = e.data,
                    a = e.onChangeData,
                    n = e.className,
                    i = e.options,
                    l = e.disabled,
                    c = void 0 !== l && l,
                    u = Object(m.a)().t,
                    d = Object(ge.g)((function(e) {
                        return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: d.close
                        }, u("common.cancel")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return f(e.selectedItems)
                            }
                        }, u("common.confirm")))
                    }), i),
                    f = function(e) {
                        d.close();
                        var n = e.map((function(e) {
                                return e
                            })),
                            r = s.a.uniqBy([].concat(Ee(t), Ee(n)), "id");
                        if (r.length > 5) return Object(y.c)({
                            title: u("audit.label.contact.addressLimit", {
                                maxLength: i.max
                            }),
                            type: "alert",
                            onConfirm: y.c.close
                        });
                        a(r)
                    },
                    p = function(e) {
                        return function() {
                            a(e ? t.filter((function(t) {
                                return t.accountId !== e.accountId
                            })) : [])
                        }
                    };
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: o()("srch_member", n)
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_contact",
                    onClick: function() {
                        d.open()
                    },
                    disabled: c || 0 === i.max
                }, u("audit.btn.contact")), r.a.createElement("ul", {
                    className: "member_list results receiver"
                }, t.map((function(e) {
                    return r.a.createElement("li", {
                        className: "has_txt",
                        key: "manger_list-".concat(e.accountId)
                    }, r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("span", {
                        className: "email"
                    }, e.accountId))), r.a.createElement("button", {
                        type: "button",
                        className: "remove",
                        onClick: p(e),
                        disabled: c
                    }, r.a.createElement("i", null, u("audit.mon.layer.form.accessibility.unselectMmbr"))))
                }))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_all_del",
                    onClick: p(),
                    disabled: c
                }, u("audit.btn.deleteAll"))))
            }

            function _e(e) {
                return (_e = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Oe(e, t, a, n, r, i, l) {
                try {
                    var o = e[i](l),
                        c = o.value
                } catch (e) {
                    return void a(e)
                }
                o.done ? t(c) : Promise.resolve(c).then(n, r)
            }

            function we(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var i = e.apply(t, a);

                        function l(e) {
                            Oe(i, n, r, l, o, "next", e)
                        }

                        function o(e) {
                            Oe(i, n, r, l, o, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function je(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function Ie(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? je(Object(a), !0).forEach((function(t) {
                        Se(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : je(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function Se(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != _e(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != _e(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == _e(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function Ce(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Re(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Re(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Re(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            Ne.propTypes = {
                additionalReceiverManagerList: G.a.array.isRequired,
                changeData: G.a.func.isRequired,
                useNoticeToUser: G.a.bool.isRequired,
                useNoticeToManager: G.a.bool.isRequired,
                handleChange: G.a.func.isRequired,
                visibleTooltipName: G.a.string.isRequired,
                setVisibleTooltipName: G.a.func.isRequired,
                notifyByMailForUser: G.a.bool.isRequired,
                notifyByMessageForUser: G.a.bool.isRequired,
                notifyByMailForManager: G.a.bool.isRequired,
                notifyByMessageForManager: G.a.bool.isRequired,
                actionUploaderWarning: G.a.string.isRequired,
                readOnly: G.a.bool.isRequired
            }, Te.propTypes = {
                data: G.a.arrayOf(G.a.object).isRequired,
                onChangeData: G.a.func.isRequired,
                className: G.a.string,
                options: G.a.shape({
                    max: G.a.number
                }),
                disabled: G.a.bool
            };
            var xe = {
                    APPLY_RANGE: "tooltipApplyRange",
                    FILE_SIZE: "tooltipFileSize",
                    FILE_COUNT: "tooltipFileCount",
                    CONTENT_FILTER: "tooltipContentFilter",
                    ALARM_RECEIVER: "tooltipAlarmReceiver"
                },
                Me = "yyyy. LL. dd";

            function ke(e) {
                var t = e.onSave,
                    a = void 0 === t ? s.a.noop : t,
                    i = Object(m.a)().t,
                    l = Object(z.h)(),
                    o = Object(b.e)().data,
                    u = o.domainId,
                    d = o.timezone,
                    p = o.isTenantTopManager,
                    g = o.tenantDomainList,
                    E = Object(v.g)(),
                    h = E.params,
                    N = h.newOrRuleId,
                    T = h.ruleDomainId,
                    _ = h.logTimestamp,
                    O = E.goToBack,
                    w = "new" === N ? "NEW" : "EDIT",
                    I = "new" !== N && _ > 0,
                    S = Object(n.useRef)(),
                    C = {
                        actionType: X,
                        title: "",
                        patternType: re,
                        auditType: te,
                        patternKeyword: "",
                        limitSizeGb: 1,
                        limitCount: 100,
                        actionUploaderWarning: "",
                        targetDomainIds: p ? g.map((function(e) {
                            return parseInt(e.domainId)
                        })) : [parseInt(u)],
                        isTenantRule: p,
                        memberType: B.EACH,
                        ruleNo: -1,
                        ruleId: -1,
                        useSpecifyMember: !1,
                        useNoticeToUser: !1,
                        useNoticeToManager: !1,
                        additionalReceiverManagerList: [],
                        additionalReceiverList: [],
                        notifyByMailForUser: !1,
                        notifyByMessageForUser: !1,
                        notifyByMailForManager: !1,
                        notifyByMessageForManager: !1
                    },
                    x = I || !p && 0 === N.indexOf("T"),
                    M = Object(K.b)(),
                    k = Ce(Object(n.useState)(!1), 2),
                    A = k[0],
                    D = k[1],
                    F = Ce(Object(n.useState)({}), 2),
                    L = F[0],
                    U = F[1],
                    P = function(e) {
                        var t = e.target,
                            a = t.type,
                            n = t.name,
                            r = t.value,
                            i = t.checked;
                        U(Ie(Ie({}, L), {}, Se({}, n, "checkbox" === a ? i : r)))
                    },
                    q = Object(n.useRef)(!0),
                    G = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        q.current = e, O()
                    },
                    Z = Ce(Object(n.useState)(""), 2),
                    $ = Z[0],
                    Q = Z[1],
                    ie = Ce(Object(n.useState)(R.DateTime.local().toFormat(Me)), 2),
                    le = ie[0],
                    oe = ie[1],
                    ue = Ce(Object(n.useState)(R.DateTime.local().plus({
                        months: 1
                    }).toFormat(Me)), 2),
                    se = ue[0],
                    me = ue[1],
                    de = Ce(Object(n.useState)(!0), 2),
                    fe = de[0],
                    pe = de[1],
                    ye = Ce(Object(n.useState)(d), 2),
                    ve = ye[0],
                    ge = ye[1],
                    Ee = Ce(Object(n.useState)(!1), 2),
                    he = Ee[0],
                    Te = Ee[1],
                    _e = Object(n.useRef)(L),
                    Oe = Object(n.useRef)({
                        selectedTimeZoneId: ve,
                        startExpireRuleDate: le,
                        endExpireRuleDate: se,
                        unuseDueDate: fe
                    }),
                    je = function(e) {
                        Oe.current = Ie(Ie({}, Oe.current), e)
                    };

                function Re(e) {
                    var t = M.find((function(t) {
                        return t[0] === e
                    }));
                    return t ? {
                        timezone: t[1].match(/\(GMT(.+)\)/).length >= 2 ? t[1].match(/\(GMT(.+)\)/)[1] : t[1],
                        timezoneId: e,
                        timezoneFullValue: "".concat(t[2][0], " ").concat(t[1])
                    } : {
                        timezone: "",
                        timezoneId: e,
                        timezoneFullValue: ""
                    }
                }
                Object(n.useEffect)((function() {
                    var e = function(e) {
                            var t = e.selectedTimeZoneId,
                                a = e.startExpireRuleDate,
                                n = e.endExpireRuleDate,
                                r = e.unuseDueDate;
                            return Ie({
                                selectedTimeZoneId: t,
                                startExpireRuleDate: a
                            }, r ? {
                                unuseDueDate: r
                            } : {
                                endExpireRuleDate: n
                            })
                        },
                        t = e({
                            selectedTimeZoneId: ve,
                            startExpireRuleDate: le,
                            endExpireRuleDate: se,
                            unuseDueDate: fe
                        }),
                        a = e(Oe.current);
                    Te(!Object(V.g)(L, _e.current) || !Object(V.g)(t, a))
                }), [L, fe, ve, le, se]), Object(n.useEffect)((function() {
                    R.DateTime.fromString(se, Me).diff(R.DateTime.fromString(le, Me), "days").values.days < 0 && me(le)
                }), [le]);
                var xe = function(e) {
                        var t, a = Ie({}, C);
                        if (a = Ie(Ie({}, a), {}, {
                                actionType: e.actionType || C.actionType,
                                additionalReceiverManagerList: e.notificationTargetEmails ? e.notificationTargetEmails.split(",").map((function(e) {
                                    return {
                                        accountId: e
                                    }
                                })) : [],
                                useSpecifyMember: (null === (t = e.designatedUserNotificationList) || void 0 === t ? void 0 : t.length) > 0,
                                notifyByMailForManager: "A" === e.sendType || "M" === e.sendType,
                                notifyByMessageForManager: "A" === e.sendType || "S" === e.sendType,
                                useNoticeToManager: !!e.sendType && "N" !== e.sendType,
                                notifyByMailForUser: "A" === e.sendUploaderType || "M" === e.sendUploaderType,
                                notifyByMessageForUser: "A" === e.sendUploaderType || "S" === e.sendUploaderType,
                                useNoticeToUser: !!e.sendUploaderType && "N" !== e.sendUploaderType,
                                targetDomainIds: e.targetDomainIds || C.targetDomainIds,
                                title: e.title || C.title,
                                ruleNo: e.ruleNo || C.ruleNo,
                                ruleId: e.ruleId || C.ruleId,
                                auditType: e.auditType || te,
                                limitSizeGb: parseInt(e.limitSizeMb / 1024 * 10) / 10 || C.limitSizeGb,
                                limitCount: e.limitCount || C.limitCount,
                                patternKeyword: e.patternKeyword || C.patternKeyword,
                                patternType: e.patternType || re,
                                actionUploaderWarning: e.actionUploaderWarning || C.actionUploaderWarning,
                                isTenantRule: !!e.targetTenantId
                            }), e.designatedUserNotificationList && (e.designatedUserNotificationIds.startsWith("p") ? (a.securityGroupId = e.designatedUserNotificationIds.substring(1), a.memberType = B.SECURITY_GROUP) : (a.additionalReceiverList = e.designatedUserNotificationList.map((function(e) {
                                return {
                                    name: e.name,
                                    id: e.uuid,
                                    orgUnitName: e.groupName,
                                    organizationName: e.organization,
                                    accountId: e.email,
                                    levelName: e.position
                                }
                            })), a.memberType = B.EACH)), ge(e.timezoneId), je({
                                selectedTimeZoneId: e.timezoneId
                            }), e.appliedTime) {
                            var n = R.DateTime.fromString(e.appliedTime, "yyyy-LL-dd").toFormat(Me);
                            oe(n), je({
                                startExpireRuleDate: n
                            })
                        }
                        if (e.expiredTime) {
                            var r = R.DateTime.fromString(e.expiredTime, "yyyy-LL-dd").toFormat(Me);
                            me(r), pe(!1), je({
                                endExpireRuleDate: r,
                                unuseDueDate: !1
                            })
                        } else pe(!0), je({
                            unuseDueDate: !0
                        });
                        return p || (a = Ie(Ie({}, a), {}, {
                            targetDomainIds: [parseInt(u)]
                        })), a
                    },
                    ke = function() {
                        var e = we(regeneratorRuntime.mark((function e() {
                            var t, a, n, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ("NEW" !== w) {
                                            e.next = 4;
                                            break
                                        }
                                        return _e.current = C, U(_e.current), e.abrupt("return");
                                    case 4:
                                        return e.prev = 4, e.next = 7, f.c.resourceRouting({
                                            type: "domain",
                                            value: T
                                        }).getMonitoringRule({
                                            domainId: T,
                                            ruleId: N,
                                            logTimestamp: _
                                        });
                                    case 7:
                                        t = e.sent, _e.current = xe(t.data), U(_e.current), S.current = "Y" === t.data.activated, e.next = 22;
                                        break;
                                    case 13:
                                        if (e.prev = 13, e.t0 = e.catch(4), r = null !== (a = null === (n = e.t0.response) || void 0 === n ? void 0 : n.data) && void 0 !== a ? a : {}, r.code !== f.a.NOT_EXIST) {
                                            e.next = 21;
                                            break
                                        }
                                        return e.next = 19, Object(V.a)();
                                    case 19:
                                        return l.goBack(), e.abrupt("return");
                                    case 21:
                                        throw e.t0;
                                    case 22:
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
                    }();
                Object(n.useEffect)((function() {
                    ke()
                }), []);
                var Ae = Ce(Object(n.useState)(""), 2),
                    De = Ae[0],
                    Fe = Ae[1];
                Object(n.useEffect)((function() {
                    s.a.isEmpty(L) || Fe((function() {
                        return "".concat(x ? c.a.t("audit.mon.btn.viewMsgRule") : c.a.t("audit.mon.btn.addDriveRule"), "(").concat(c.a.t("audit.monitoring.drive.action_type.".concat(L.actionType)), ")")
                    }))
                }), [L.actionType]);
                var Le = function() {
                        return G(!0)
                    },
                    Ue = function() {
                        var e = we(regeneratorRuntime.mark((function e() {
                            var t, n, r, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!A) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (!1 !== (t = Pe())) {
                                            e.next = 5;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 5:
                                        if (!S.current) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.next = 8, Object(y.c)((function(e, t) {
                                            return {
                                                type: "confirm",
                                                title: i("audit.monitoring.rules.update_activated.confirm"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 8:
                                        if (D(!0), e.prev = 9, "NEW" !== w) {
                                            e.next = 15;
                                            break
                                        }
                                        return e.next = 13, f.c.postMonitoringRule(T, t);
                                    case 13:
                                        e.next = 17;
                                        break;
                                    case 15:
                                        return e.next = 17, f.c.putMonitoringRule(T, t);
                                    case 17:
                                        _e.current = L, D(!1), e.next = 27;
                                        break;
                                    case 21:
                                        if (e.prev = 21, e.t0 = e.catch(9), l = null !== (n = null === (r = e.t0.response) || void 0 === r ? void 0 : r.data) && void 0 !== n ? n : {}, l.code !== f.a.MAX_COUNT_OVER) {
                                            e.next = 27;
                                            break
                                        }
                                        return e.next = 27, Object(y.c)((function(e) {
                                            return {
                                                type: "alert",
                                                title: i("audit.mon.drive.layer.policynumexceed"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 27:
                                        return e.prev = 27, G(), a("NEW" === w), e.finish(27);
                                    case 31:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [9, 21, 27, 31]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Pe = function() {
                        var e = Ie(Ie({
                            patternCaseSensitive: "N"
                        }, Re(ve)), {}, {
                            actionType: L.actionType
                        });
                        if (delete e.timezoneFullValue, "EDIT" === w) {
                            var t = "string" == typeof N ? parseInt(N.replace("T", "")) : L.ruleNo;
                            e = Ie(Ie({}, e), {}, {
                                ruleNo: t,
                                ruleId: L.ruleId
                            })
                        }
                        e = Ie(Ie({}, e), {}, {
                            appliedTime: R.DateTime.fromString(le, Me).toFormat("yyyy-LL-dd"),
                            expiredTime: fe ? "" : R.DateTime.fromString(se, Me).toFormat("yyyy-LL-dd")
                        });
                        var a = L.title.trim();
                        if (!a) return Object(y.c)({
                            title: i("audit.mon.label.invalidTitle"),
                            type: "alert",
                            onConfirm: y.c.close
                        }), !1;
                        if (e = Ie(Ie({}, e), {}, {
                                title: a
                            }), 0 === L.targetDomainIds.length) return Object(y.c)({
                            title: i("audit.mon.label.invalidDomain"),
                            type: "alert",
                            onConfirm: y.c.close
                        }), !1;
                        e = Ie(Ie({}, e), {}, {
                            targetDomainIds: L.targetDomainIds
                        });
                        var n = L.patternKeyword.trim();
                        if (L.auditType === te) e = Ie(Ie({}, e), {}, {
                            auditType: L.auditType,
                            limitSizeMb: Math.ceil(1024 * L.limitSizeGb),
                            patternKeyword: n,
                            patternType: L.patternType
                        });
                        else if (L.auditType === ae) e = Ie(Ie({}, e), {}, {
                            auditType: L.auditType,
                            limitCount: L.limitCount,
                            patternKeyword: n,
                            patternType: L.patternType
                        });
                        else if (L.auditType === ne) {
                            if (!L.patternType || !n) return Object(y.c)({
                                title: i("audit.mon.label.invalidPattern"),
                                type: "alert",
                                onConfirm: y.c.close
                            }), !1;
                            e = Ie(Ie({}, e), {}, {
                                auditType: L.auditType,
                                patternKeyword: n,
                                patternType: L.patternType
                            })
                        }
                        if (L.useSpecifyMember) {
                            if (L.memberType === B.EACH && 0 === L.additionalReceiverList.length || L.memberType === B.SECURITY_GROUP && !L.securityGroupId) return Object(y.c)({
                                title: i("audit.mon.label.invalidPattern"),
                                type: "alert",
                                onConfirm: y.c.close
                            }), !1;
                            var r = L.memberType === B.EACH ? L.additionalReceiverList.map((function(e) {
                                return e.id
                            })).join(",") : "".concat("p").concat(L.securityGroupId);
                            e.designatedUserNotificationIds = r
                        }
                        if (L.useNoticeToUser) {
                            var l = L.notifyByMailForUser && L.notifyByMessageForUser ? "A" : L.notifyByMailForUser ? "M" : L.notifyByMessageForUser ? "S" : "",
                                o = L.actionUploaderWarning.trim();
                            if ("" === l || "" === o) return Object(y.c)({
                                title: i("audit.mon.label.invalidAction2"),
                                type: "alert",
                                onConfirm: y.c.close
                            }), !1;
                            e = Ie(Ie({}, e), {}, {
                                sendUploaderType: l,
                                actionUploaderWarning: o
                            })
                        }
                        if (L.useNoticeToManager) {
                            var c = L.notifyByMailForManager && L.notifyByMessageForManager ? "A" : L.notifyByMailForManager ? "M" : L.notifyByMessageForManager ? "S" : "";
                            if ("" === c || 0 === L.additionalReceiverManagerList.length) return Object(y.c)({
                                title: i("audit.mon.label.invalidAction"),
                                type: "alert",
                                onConfirm: y.c.close
                            }), !1;
                            e = Ie(Ie({}, e), {}, {
                                sendType: c,
                                actionUploaderWarning: L.actionUploaderWarning,
                                notificationTargetEmails: L.additionalReceiverManagerList.map((function(e) {
                                    return e.accountId
                                })).join(",")
                            })
                        }
                        return e
                    };
                return s.a.isEmpty(L) ? null : r.a.createElement(v.d, {
                    className: "monitoring",
                    title: De,
                    tabs: "NEW" === w ? ee : ee.map((function(e) {
                        return Ie(Ie({}, e), {}, {
                            disabled: L.actionType !== e.link
                        })
                    })),
                    tab: L.actionType,
                    supportsSmallView: !1,
                    onChangeTab: function(e) {
                        !I && function(e) {
                            _e.current = C, U(Ie(Ie({}, C), {}, e === J ? {
                                actionType: e,
                                auditType: ne
                            } : {
                                actionType: e
                            }))
                        }(e)
                    },
                    task: !I && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: Le
                    }, i("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: x || !he || A,
                        onClick: Ue
                    }, i("common.save"))),
                    onLeave: function() {
                        var e = we(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!q.current || !he) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(Y.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }()
                }, r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, r.a.createElement("div", {
                    className: "lw_tr has_input"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.mon.layer.form.ruleTitle")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "input_box"
                }, r.a.createElement("label", {
                    htmlFor: "rule-".concat(N, "-title"),
                    className: "blind"
                }, i("audit.mon.layer.form.ruleTitle")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "rule-".concat(N, "-title"),
                    name: "title",
                    value: L.title,
                    onChange: P,
                    disabled: x
                }))))), r.a.createElement("h4", {
                    className: "sub_title"
                }, i("audit.mon.layer.form.condition")), r.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, r.a.createElement(j.d, {
                    selection: L.targetDomainIds,
                    onChangeSelection: function(e) {
                        U(Ie(Ie({}, L), {}, {
                            targetDomainIds: e.map((function(e) {
                                return parseInt(e)
                            })),
                            securityGroupId: void 0
                        }))
                    },
                    disabled: x || !L.isTenantRule,
                    useSecurityGroup: L.memberType === B.SECURITY_GROUP,
                    securityGroupId: L.securityGroupId,
                    onErrorConfirmed: function() {
                        U(Ie(Ie({}, L), {}, {
                            targetDomainIds: [],
                            useSpecifyMember: !1,
                            memberType: B.EACH,
                            securityGroupId: void 0
                        }))
                    }
                }), r.a.createElement(ce, {
                    actionType: L.actionType,
                    auditType: L.auditType,
                    patternType: L.patternType,
                    patternKeyword: L.patternKeyword,
                    limitSizeGb: L.limitSizeGb,
                    limitCount: L.limitCount,
                    handleChange: P,
                    visibleTooltipName: $,
                    setVisibleTooltipName: Q,
                    readOnly: x
                }), r.a.createElement(be, {
                    useSpecifyMember: L.useSpecifyMember,
                    additionalReceiverList: L.additionalReceiverList,
                    memberType: L.memberType,
                    securityGroupId: L.securityGroupId,
                    setReceiverList: function(e) {
                        return U(Ie(Ie({}, L), {}, {
                            additionalReceiverList: e
                        }))
                    },
                    handleChange: P,
                    readOnly: x,
                    targetDomainIds: p ? L.targetDomainIds : [T],
                    onChangeSecurityGroup: function(e) {
                        var t = e.useSecurityGroup,
                            a = e.securityGroupId;
                        U(Ie(Ie({}, L), {}, {
                            memberType: t ? B.SECURITY_GROUP : L.memberType,
                            securityGroupId: a
                        }))
                    }
                })), r.a.createElement("h4", {
                    className: "sub_title"
                }, i("audit.monitoring.drive.rule.appliedPeriod")), r.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, r.a.createElement("div", {
                    className: "lw_tr has_input"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.monitoring.drive.rule.period")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "input_wrap"
                }, r.a.createElement("div", {
                    className: "input_box date"
                }, r.a.createElement("label", {
                    htmlFor: "inp_start_date",
                    className: "blind"
                }, i("audit.log.calendar.detail.CREATE_OR_MODIFY_SCHEDULE.startDateTime")), r.a.createElement(W.b, {
                    name: "dateFrom",
                    value: le,
                    id: "inp_start_date",
                    disabled: x,
                    readOnly: !0,
                    onChange: function(e) {
                        var t = e.target;
                        R.DateTime.fromString(t.value, Me).diff(R.DateTime.local(), "days").values.days < 0 ? oe(R.DateTime.local().toFormat(Me)) : oe(t.value)
                    }
                })), r.a.createElement("span", {
                    className: "hyphen"
                }, r.a.createElement("i", null, "-")), r.a.createElement("div", {
                    className: "input_box date"
                }, r.a.createElement("label", {
                    htmlFor: "inp_end_date",
                    className: "blind"
                }, i("audit.log.calendar.detail.CREATE_OR_MODIFY_SCHEDULE.endDateTime")), r.a.createElement(W.b, {
                    name: "dateFrom",
                    value: fe ? "" : se,
                    id: "inp_end_date",
                    disabled: x || fe,
                    readOnly: !0,
                    onChange: function(e) {
                        var t = e.target;
                        R.DateTime.fromString(t.value, Me).diff(R.DateTime.fromString(le, Me), "days").values.days < 0 ? me(le) : me(t.value)
                    }
                })), r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "chk_duedate",
                    checked: fe,
                    disabled: x,
                    onChange: function(e) {
                        var t = e.target.checked;
                        pe(t)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "chk_duedate"
                }, i("audit.monitoring.drive.rule.notSetExpiredDate")))))), r.a.createElement("div", {
                    className: "lw_tr has_input"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.monitoring.drive.rule.timezone")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "lw_selectbox selectbox_time"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_id01",
                    className: "lw_selectbox_label"
                }, Re(ve).timezoneFullValue), r.a.createElement(H.a, {
                    id: "selectbox_id01",
                    className: "lw_selectbox_source",
                    options: M.map((function(e) {
                        return e[0]
                    })),
                    value: ve,
                    getLabel: function(e) {
                        return Re(e).timezoneFullValue
                    },
                    onChange: function(e) {
                        return ge(e)
                    },
                    disabled: x
                }))))), r.a.createElement("h4", {
                    className: "sub_title"
                }, i("audit.monitoring.rule.notiToAdmin")), r.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, r.a.createElement(Ne, {
                    additionalReceiverManagerList: L.additionalReceiverManagerList,
                    changeData: function(e, t) {
                        return U(Ie(Ie({}, L), {}, Se({}, e, t)))
                    },
                    useNoticeToUser: L.useNoticeToUser,
                    useNoticeToManager: L.useNoticeToManager,
                    handleChange: P,
                    visibleTooltipName: $,
                    setVisibleTooltipName: Q,
                    actionUploaderWarning: L.actionUploaderWarning,
                    notifyByMailForUser: L.notifyByMailForUser,
                    notifyByMessageForUser: L.notifyByMessageForUser,
                    notifyByMailForManager: L.notifyByMailForManager,
                    notifyByMessageForManager: L.notifyByMessageForManager,
                    readOnly: x
                })), r.a.createElement("div", {
                    className: "btn_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: x || !he || A,
                    onClick: Ue
                }, i("common.save")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: Le
                }, i("common.cancel")))))
            }

            function Ae(e) {
                return (Ae = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function De(e) {
                return function(e) {
                    if (Array.isArray(e)) return Be(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Pe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Fe(e, t, a, n, r, i, l) {
                try {
                    var o = e[i](l),
                        c = o.value
                } catch (e) {
                    return void a(e)
                }
                o.done ? t(c) : Promise.resolve(c).then(n, r)
            }

            function Le(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var i = e.apply(t, a);

                        function l(e) {
                            Fe(i, n, r, l, o, "next", e)
                        }

                        function o(e) {
                            Fe(i, n, r, l, o, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function Ue(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || Pe(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, t) {
                if (e) {
                    if ("string" == typeof e) return Be(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Be(e, t) : void 0
                }
            }

            function Be(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function qe(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function Ge(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? qe(Object(a), !0).forEach((function(t) {
                        ze(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : qe(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function ze(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ae(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != Ae(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ae(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            ke.propTypes = {
                onSave: G.a.func
            };
            var He = function(e) {
                var t;
                return Ge(Ge({}, e), {}, {
                    id: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleId),
                    no: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleNo),
                    countId: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleNo),
                    scope: (null === (t = e.designatedUserNotificationList) || void 0 === t ? void 0 : t.length) > 0 ? e.designatedUserNotificationList.map((function(e) {
                        return e.name
                    })).join(",") : c.a.t("audit.monitoring.drive.allMembers")
                })
            };

            function Ke() {
                var e = Object(m.a)().t,
                    t = Object(v.f)(),
                    a = Object(b.e)().data,
                    l = a.domainId,
                    c = a.isTenantTopManager,
                    u = Object(b.e)().ui.view,
                    p = Object(I.a)("drive"),
                    R = p.activeCount,
                    x = p.loadActiveCount,
                    M = Object(S.a)("drive", He),
                    k = M.data,
                    A = M.reloadData,
                    D = Ue(Object(n.useState)(l), 2),
                    F = D[0],
                    L = D[1],
                    U = Ue(Object(n.useState)({
                        domainId: l
                    }), 2),
                    B = U[0],
                    q = U[1],
                    G = Ue(Object(n.useState)(1), 2),
                    z = G[0],
                    H = G[1],
                    K = Ue(Object(n.useState)(!1), 2),
                    W = K[0],
                    V = K[1],
                    Y = Ue(Object(n.useState)(!1), 2),
                    Z = Y[0],
                    $ = Y[1],
                    X = Ue(Object(n.useState)([]), 2),
                    J = X[0],
                    Q = X[1],
                    ee = Object(n.useRef)(),
                    te = Object(n.createRef)(),
                    ae = u === b.d.SMALL,
                    ne = function() {
                        var t = Le(regeneratorRuntime.mark((function t() {
                            var a, n;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, d.b.checkSessionId();
                                    case 2:
                                        return a = J.some((function(e) {
                                            return "Y" === k.rules.find((function(t) {
                                                return t.id === e
                                            })).activated
                                        })), t.next = 5, Object(y.c)((function(t, n) {
                                            return {
                                                type: "alert",
                                                title: e(a ? "audit.monitoring.rules.delete_activated.confirm" : "audit.mon.lbl.confirmDel"),
                                                onConfirm: t,
                                                onCancel: n
                                            }
                                        }));
                                    case 5:
                                        n = J.reduce((function(e, t) {
                                            return t.startsWith("T") ? Ge(Ge({}, e), {}, {
                                                tenantRules: [].concat(De(e.tenantRules), [t.slice(1)])
                                            }) : Ge(Ge({}, e), {}, {
                                                domainRules: [].concat(De(e.domainRules), [t])
                                            })
                                        }), {
                                            domainId: B.domainId,
                                            tenantRules: [],
                                            domainRules: []
                                        }), f.c.deleteRules(B.domainId, Ge({
                                            tenantRules: n.tenantRules.join(","),
                                            domainRules: n.domainRules.join(",")
                                        }, ee.current ? {
                                            rl: ee.current
                                        } : {})).then((function() {
                                            Q([]), A(Ge(Ge({}, B), {}, {
                                                page: z
                                            })), x(F)
                                        }));
                                    case 7:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })));
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }(),
                    re = function() {
                        var a = Le(regeneratorRuntime.mark((function a() {
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.next = 2, d.b.checkSessionId();
                                    case 2:
                                        if (!(k.rulesTotal >= O.d)) {
                                            a.next = 4;
                                            break
                                        }
                                        return a.abrupt("return", Object(y.c)({
                                            type: "alert",
                                            title: e("audit.mon.drive.layer.policynumexceed"),
                                            onConfirm: y.c.close
                                        }));
                                    case 4:
                                        t.push("#rule/new/".concat(l, "/0"));
                                    case 5:
                                    case "end":
                                        return a.stop()
                                }
                            }), a)
                        })));
                        return function() {
                            return a.apply(this, arguments)
                        }
                    }(),
                    ie = function(e) {
                        return function() {
                            t.push("#rule/".concat(e.no, "/").concat(e.domainId, "/0"), {
                                rl: ee.current
                            })
                        }
                    },
                    le = function(e) {
                        return function() {
                            return t.push("#".concat(e.no, "/filtered"), Ge(Ge({}, e), {}, {
                                rangeName: Object(w.a)(B.domainId, c)
                            }))
                        }
                    };
                return Object(n.useEffect)((function() {
                    Z && u !== b.d.SMALL && $(!1)
                }), [u]), Object(n.useEffect)((function() {
                    k && (Q([]), A(Ge(Ge({}, B), {}, {
                        page: z
                    })), ae ? window.scrollTo(0, 0) : null != te && te.current && (te.current.scrollTop = 0))
                }), [z]), Object(n.useEffect)((function() {
                    k && z > k.totalPages && k.totalPages > 0 && H(k.totalPages)
                }), [k]), r.a.createElement(v.c, {
                    breadcrumbs: [{
                        label: e("audit.mon.lbl.monitoring")
                    }]
                }, r.a.createElement(v.b, {
                    className: "monitoring fix_layout",
                    headless: Z,
                    title: e("audit.log.drive.contHeader.title"),
                    guide: "/adm-mtrdr-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    tabs: C.a,
                    task: !ae && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: re
                    }, e("audit.mon.btn.addDriveRule"))
                }, r.a.createElement("div", {
                    className: "tb_wrap"
                }, r.a.createElement("div", {
                    className: o()("tb_info_area", {
                        open_option: Z,
                        editing: !s.a.isEmpty(J)
                    })
                }, r.a.createElement(j.e, {
                    query: B,
                    onChangeQuery: q,
                    onSearch: function() {
                        V(!0), L(B.domainId), x(B.domainId), 1 === z ? A(Ge(Ge({}, B), {}, {
                            page: z
                        })) : H(1), ee.current = B.rl
                    },
                    filters: [{
                        name: "actionType",
                        label: e("audit.monitoring.filter.action_type"),
                        type: j.g,
                        initialValue: "UPLOAD",
                        options: [{
                            value: "UPLOAD",
                            label: e("audit.monitoring.drive.action_type.UPLOAD")
                        }, {
                            value: "DOWNLOAD",
                            label: e("audit.monitoring.drive.action_type.DOWNLOAD")
                        }, {
                            value: "LINK",
                            label: e("audit.monitoring.drive.action_type.LINK")
                        }]
                    }, {
                        name: "title",
                        label: e("audit.log.admin.detail.audit_monitoring_rules.title"),
                        type: j.h,
                        initialValue: ""
                    }, {
                        name: "author",
                        label: e("audit.monitoring.mail.ipfilters.author"),
                        type: j.i,
                        initialValue: ""
                    }, {
                        name: "activated",
                        label: e("audit.log.admin.detail.form_manager_entrust.status"),
                        type: j.g,
                        initialValue: "Y",
                        options: [{
                            value: "Y",
                            label: e("audit.mon.lbl.inuse")
                        }, {
                            value: "N",
                            label: e("audit.mon.lbl.stop")
                        }]
                    }],
                    rulesTotal: R,
                    onChangeDetailOpened: $
                }), r.a.createElement("div", {
                    className: "editing_bar"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: ne
                }, e("audit.btn.delete")))), r.a.createElement(E.d, {
                    selection: J,
                    onChangeSelection: Q
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_drive_policy"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th chk"
                }, r.a.createElement(E.c, null)), r.a.createElement("div", {
                    className: "lw_th cont"
                }, e("audit.listHeader.ruleTitle")), r.a.createElement("div", {
                    className: "lw_th status"
                }, e("audit.listHeader.useStatus")), r.a.createElement("div", {
                    className: "lw_th filtered"
                }, e("audit.listHeader.filteredCount"), r.a.createElement(i.c, null, e("audit.mon.inRule.search.guide"))), r.a.createElement("div", {
                    className: "lw_th id"
                }, e("audit.listHeader.ruleId")), r.a.createElement("div", {
                    className: "lw_th scope"
                }, e("audit.listHeader.target")), r.a.createElement("div", {
                    className: "lw_th svctype"
                }, e("audit.listHeader.auditType")), r.a.createElement("div", {
                    className: "lw_th svctype"
                }, e("audit.listHeader.auditContent")), r.a.createElement("div", {
                    className: "lw_th term"
                }, e("audit.listHeader.appliedDate")), r.a.createElement("div", {
                    className: "lw_th admin"
                }, e("audit.listHeader.author")), r.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")))), 0 === (null == k ? void 0 : k.rules.length) && r.a.createElement(T.a, {
                    isSearched: W,
                    type: "drive"
                }), (null == k ? void 0 : k.rules.length) > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: te
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_drive_policy"
                }, k.rules.map((function(t) {
                    return r.a.createElement("div", {
                        key: t.id,
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td chk"
                    }, r.a.createElement(E.b, {
                        name: t.id
                    })), r.a.createElement("div", {
                        className: "lw_td cont"
                    }, r.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(h.a)(ie(t))
                    }, r.a.createElement("span", null, t.title))), r.a.createElement("div", {
                        className: "lw_td status"
                    }, "Y" === t.activated ? r.a.createElement("em", {
                        className: "point"
                    }, e("audit.mon.lbl.inuse")) : e("audit.mon.lbl.stop")), r.a.createElement(_.a, {
                        count: t.filteredCount,
                        onClick: le(t)
                    }), r.a.createElement("div", {
                        className: "lw_td id",
                        title: e("audit.listHeader.ruleId")
                    }, t.no), r.a.createElement("div", {
                        className: "lw_td scope"
                    }, t.scope), r.a.createElement("div", {
                        className: "lw_td svctype"
                    }, e("audit.monitoring.drive.action_type.".concat(t.actionType))), r.a.createElement("div", {
                        className: "lw_td svctype"
                    }, "SIZE" === t.auditType && "".concat(Math.round(10 * (t.limitSizeMb / 1024).toFixed(2)) / 10).concat(e("audit.monitoring.drive.audit_content.SIZE")), "COUNT" === t.auditType && e("audit.monitoring.drive.fileCount", {
                        n: t.limitCount
                    }), "PATTERN" === t.auditType && t.patternKeyword), r.a.createElement("div", {
                        className: "lw_td term"
                    }, r.a.createElement("span", {
                        className: "period"
                    }, "".concat(t.appliedTime || "", " ~ ").concat(t.expiredTime || "")), " ", r.a.createElement("span", {
                        className: "time"
                    }, "(".concat(t.timezoneId, " GMT").concat(t.timezone, ")"))), r.a.createElement("div", {
                        className: "lw_td admin"
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("span", {
                        className: "name"
                    }, t.authorName), r.a.createElement("span", {
                        className: "email"
                    }, t.author))), r.a.createElement("div", {
                        className: "lw_td date"
                    }, r.a.createElement(N.b, {
                        dateTime: t.createdTime
                    })))
                })))))), !(null == k || !k.rulesTotal) && r.a.createElement(g.c, {
                    itemTotal: k.rulesTotal,
                    itemMaxCountPerPage: 50,
                    page: z,
                    onChangePage: H
                })), r.a.createElement(v.e, {
                    hash: "#:ruleId/filtered"
                }, r.a.createElement(P, null)), r.a.createElement(v.e, {
                    hash: "#rule/:newOrRuleId/:ruleDomainId/:logTimestamp",
                    onBack: function() {
                        var e, a = t.location,
                            n = a.state,
                            r = a.pathname;
                        t.push(null !== (e = null == n ? void 0 : n.backPath) && void 0 !== e ? e : r)
                    }
                }, r.a.createElement(ke, {
                    onSave: function(e) {
                        if (e) {
                            Q([]), A(Ge(Ge({}, B), {}, {
                                page: z
                            }));
                            var t = document.querySelector(".lw_table_scroll");
                            t && (t.scrollTop = 0)
                        } else A(Ge(Ge({}, B), {}, {
                            page: z
                        }));
                        x(F)
                    }
                })))
            }
            t.default = function() {
                return r.a.createElement(p.c, null, r.a.createElement(Ke, null))
            }
        }
    }
]);
//# sourceMappingURL=1192.bc07aaeb8f8437c8d042.js.map