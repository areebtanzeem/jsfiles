(window.webpackJsonp = window.webpackJsonp || []).push([
    [1345], {
        2497: function(t, e, r) {
            "use strict";
            r.r(e), r.d(e, "default", (function() {
                return O
            }));
            var n = r(0),
                a = r.n(n),
                o = r(139),
                i = r(46),
                l = r(1699),
                c = r(1693),
                s = r(1748);

            function u(t) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function b(t) {
                return function(t) {
                    if (Array.isArray(t)) return h(t)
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

            function d(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? f(Object(r), !0).forEach((function(e) {
                        p(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : f(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }

            function p(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != u(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != u(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == u(e) ? e : e + ""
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
                        var n, a, o, i, l = [],
                            c = !0,
                            s = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (l.push(n.value), l.length !== e); c = !0);
                        } catch (t) {
                            s = !0, a = t
                        } finally {
                            try {
                                if (!c && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(t, e) || y(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(t, e) {
                if (t) {
                    if ("string" == typeof t) return h(t, e);
                    var r = {}.toString.call(t).slice(8, -1);
                    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? h(t, e) : void 0
                }
            }

            function h(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var g = ["postCount"],
                v = ["accessCount"];

            function O() {
                var t = Object(o.a)().t,
                    e = Object(s.j)().download,
                    r = Object(s.k)().isFreePlan,
                    u = m(Object(n.useState)({
                        registeredArticle: {
                            startEpochMs: s.c.toMillis(),
                            endEpochMs: s.b.toMillis()
                        },
                        readArticle: {
                            startEpochMs: s.c.toMillis(),
                            endEpochMs: s.b.toMillis()
                        }
                    }), 2),
                    f = u[0],
                    y = u[1],
                    h = function(t, e) {
                        y((function(r) {
                            return d(d({}, r), {}, p({}, t, e))
                        }))
                    };
                return Object(n.useEffect)((function() {
                    i.h.sendStatisticsAuditLog("home")
                }), []), a.a.createElement(c.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }],
                    banners: b(r("board") ? [l.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(c.b, {
                    className: "statistics",
                    title: t("lnb.stat.home"),
                    guide: "/adm-sttshm-qm",
                    task: a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return e("home", f)
                        },
                        disabled: r("board")
                    }, t("stat.btn.download"))
                }, a.a.createElement("div", {
                    className: "statistics_cover"
                }, a.a.createElement(s.d, {
                    service: "board",
                    id: "registeredArticle",
                    title: t("stat.home.postcount.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "home-post",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(s.h)(e, {
                            datasetFields: g,
                            maxSizeFields: g
                        })
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.home.postcount.header"),
                                data: e.datasets.postCount,
                                fill: !1,
                                borderColor: "#00c73c"
                            }]
                        }
                    },
                    getChartOption: s.g,
                    onSubmitCallback: h
                }), a.a.createElement(s.d, {
                    service: "board",
                    id: "readArticle",
                    title: t("stat.home.readcount.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "home-post-read",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(s.h)(e, {
                            datasetFields: v,
                            maxSizeFields: v
                        })
                    },
                    getChartData: function(e) {
                        var r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.home.readcount.header"),
                                data: e.datasets.accessCount,
                                fill: r,
                                borderColor: "#00c73c",
                                backgroundColor: r && ["rgba(0, 199, 60, 0.2)"]
                            }]
                        }
                    },
                    getChartOption: s.g,
                    onSubmitCallback: h
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1345.c8ad0bdae406029fbdde.js.map