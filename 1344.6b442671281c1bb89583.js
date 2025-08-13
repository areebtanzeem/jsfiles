(window.webpackJsonp = window.webpackJsonp || []).push([
    [1344], {
        2496: function(t, e, r) {
            "use strict";
            r.r(e), r.d(e, "default", (function() {
                return g
            }));
            var n = r(0),
                a = r.n(n),
                o = r(139),
                i = r(46),
                c = r(1699),
                l = r(1693),
                u = r(1748);

            function s(t) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function b(t) {
                return function(t) {
                    if (Array.isArray(t)) return v(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || y(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function p(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? f(Object(r), !0).forEach((function(e) {
                        d(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : f(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }

            function d(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != s(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != s(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == s(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }

            function m(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                l = !1
                            } else
                                for (; !(l = (n = o.call(r)).done) && (c.push(n.value), c.length !== e); l = !0);
                        } catch (t) {
                            u = !0, a = t
                        } finally {
                            try {
                                if (!l && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(t, e) || y(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(t, e) {
                if (t) {
                    if ("string" == typeof t) return v(t, e);
                    var r = {}.toString.call(t).slice(8, -1);
                    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? v(t, e) : void 0
                }
            }

            function v(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var h = ["uv"],
                O = ["mobileUv"];

            function g() {
                var t = Object(o.a)().t,
                    e = Object(u.j)().download,
                    r = Object(u.k)().isFreePlan,
                    s = m(Object(n.useState)({
                        activeUser: {
                            startEpochMs: u.c.toMillis(),
                            endEpochMs: u.b.toMillis()
                        },
                        appActiveUser: {
                            startEpochMs: u.c.toMillis(),
                            endEpochMs: u.b.toMillis()
                        }
                    }), 2),
                    f = s[0],
                    y = s[1],
                    v = function(t, e) {
                        y((function(r) {
                            return p(p({}, r), {}, d({}, t, e))
                        }))
                    },
                    g = function(t, e, r, n) {
                        return Object(u.g)(t, e, r, n, null, {
                            yAxesCallBack: function(t) {
                                return t || 0
                            }
                        })
                    };
                return Object(n.useEffect)((function() {
                    i.h.sendStatisticsAuditLog("active-user")
                }), []), a.a.createElement(l.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }],
                    banners: b(r("active-user") ? [c.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(l.b, {
                    className: "statistics",
                    title: t("lnb.stat.activeuser"),
                    guide: "/adm-sttsau-qm",
                    task: a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return e("active-user", f)
                        },
                        disabled: r("active-user")
                    }, t("stat.btn.download"))
                }, a.a.createElement("div", {
                    className: "statistics_cover"
                }, a.a.createElement(u.d, {
                    service: "active-user",
                    id: "activeUser",
                    title: t("stat.activeuser.count.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "active-user",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(u.h)(e, {
                            datasetFields: h,
                            maxSizeFields: h
                        })
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.activeuser.count.header"),
                                data: e.datasets.uv,
                                fill: !1,
                                borderColor: "#00c73c",
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return t || 0
                                }
                            }]
                        }
                    },
                    getChartOption: g,
                    onSubmitCallback: v
                }), a.a.createElement(u.d, {
                    service: "active-user",
                    id: "appActiveUser",
                    title: t("stat.activeuser.appcount.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "active-app-user",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(u.h)(e, {
                            datasetFields: O,
                            maxSizeFields: O
                        })
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.activeuser.appcount.header"),
                                data: e.datasets.mobileUv,
                                fill: !1,
                                borderColor: "#00c73c",
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return t || 0
                                }
                            }]
                        }
                    },
                    getChartOption: g,
                    onSubmitCallback: v
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1344.6b442671281c1bb89583.js.map