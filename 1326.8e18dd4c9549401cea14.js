(window.webpackJsonp = window.webpackJsonp || []).push([
    [1326], {
        2503: function(t, e, r) {
            "use strict";
            r.r(e), r.d(e, "default", (function() {
                return v
            }));
            var n = r(0),
                a = r.n(n),
                o = r(139),
                i = r(46),
                l = r(1699),
                u = r(1693),
                c = r(1748);

            function s(t) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function b(t) {
                return function(t) {
                    if (Array.isArray(t)) return y(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || m(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(t, e, r) {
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

            function d(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = o.call(r)).done) && (l.push(n.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, a = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(t, e) || m(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(t, e) {
                if (t) {
                    if ("string" == typeof t) return y(t, e);
                    var r = {}.toString.call(t).slice(8, -1);
                    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? y(t, e) : void 0
                }
            }

            function y(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var p = ["createCount"];

            function v() {
                var t = Object(o.a)().t,
                    e = Object(c.j)().download,
                    r = Object(c.k)().isFreePlan,
                    s = d(Object(n.useState)({
                        task: {
                            startEpochMs: c.c.toMillis(),
                            endEpochMs: c.b.toMillis()
                        }
                    }), 2),
                    m = s[0],
                    y = s[1];
                return Object(n.useEffect)((function() {
                    i.h.sendStatisticsAuditLog("task")
                }), []), a.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }],
                    banners: b(r("task") ? [l.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(u.b, {
                    className: "statistics",
                    title: t("lnb.stat.task"),
                    guide: "/adm-sttstsk-qm",
                    task: a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return e("task", m)
                        },
                        disabled: r("task")
                    }, t("stat.btn.download"))
                }, a.a.createElement("div", {
                    className: "statistics_cover"
                }, a.a.createElement(c.d, {
                    service: "task",
                    id: "task",
                    title: t("stat.todo.count.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "task",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(c.h)(e, {
                            datasetFields: p,
                            maxSizeFields: p
                        })
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.todo.count.header"),
                                data: e.datasets.createCount,
                                fill: !1,
                                borderColor: "#00c73c"
                            }]
                        }
                    },
                    getChartOption: c.g,
                    onSubmitCallback: function(t, e) {
                        y((function(r) {
                            return Object.assign(Object.assign({}, r), f({}, t, e))
                        }))
                    }
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1326.8e18dd4c9549401cea14.js.map