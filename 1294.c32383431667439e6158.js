(window.webpackJsonp = window.webpackJsonp || []).push([
    [1294], {
        2156: function(t, e, r) {
            "use strict";
            r.d(e, "a", (function() {
                return a
            }));
            var n = r(145),
                a = [{
                    label: Object(n.b)("stat.contact.clientPartner.tabtitle"),
                    link: "/statistics/contact/client-partner"
                }, {
                    label: Object(n.b)("stat.contact.group.tabtitle"),
                    link: "/statistics/contact/group"
                }]
        },
        2504: function(t, e, r) {
            "use strict";
            r.r(e), r.d(e, "default", (function() {
                return S
            }));
            var n = r(0),
                a = r.n(n),
                o = r(139),
                i = r(46),
                l = r(1699),
                c = r(6),
                u = r(1693),
                s = r(1748),
                b = r(2156);

            function f(t) {
                return (f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function p(t) {
                return function(t) {
                    if (Array.isArray(t)) return g(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || y(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != f(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != f(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == f(e) ? e : e + ""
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
                            u = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (l.push(n.value), l.length !== e); c = !0);
                        } catch (t) {
                            u = !0, a = t
                        } finally {
                            try {
                                if (!c && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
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
                    if ("string" == typeof t) return g(t, e);
                    var r = {}.toString.call(t).slice(8, -1);
                    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? g(t, e) : void 0
                }
            }

            function g(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var h = ["internalGroupCount"],
                v = ["externalGroupCount"];

            function S() {
                var t = Object(o.a)().t,
                    e = Object(s.j)().download,
                    r = Object(s.k)().isFreePlan,
                    f = m(Object(n.useState)({
                        internalGroup: {
                            startEpochMs: s.c.toMillis(),
                            endEpochMs: s.b.toMillis()
                        },
                        externalGroup: {
                            startEpochMs: s.c.toMillis(),
                            endEpochMs: s.b.toMillis()
                        }
                    }), 2),
                    y = f[0],
                    g = f[1],
                    S = function(t, e) {
                        g((function(r) {
                            return Object.assign(Object.assign({}, r), d({}, t, e))
                        }))
                    };
                return Object(n.useEffect)((function() {
                    i.h.sendStatisticsAuditLog("group")
                }), []), a.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }],
                    banners: p(r("contact") ? [l.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(u.b, {
                    tabs: b.a,
                    className: "statistics",
                    title: t("lnb.stat.contact"),
                    guide: "/adm-sttsgrp-qm",
                    task: a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return e("group", y)
                        },
                        disabled: r("contact")
                    }, t("stat.btn.download"))
                }, a.a.createElement("div", {
                    className: "statistics_cover"
                }, a.a.createElement(s.d, {
                    service: "contact",
                    id: "internalGroup",
                    title: t("stat.internalgroup.count.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "internal-group",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(s.h)(e, {
                            datasetFields: h,
                            maxSizeFields: h
                        })
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.internalgroup.count.header"),
                                data: e.datasets.internalGroupCount,
                                fill: !1,
                                borderColor: "#00c73c"
                            }]
                        }
                    },
                    getChartOption: s.g,
                    onSubmitCallback: S
                }), !c.e && a.a.createElement(s.d, {
                    service: "contact",
                    id: "externalGroup",
                    title: t("stat.externalgroup.count.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "external-group",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(s.h)(e, {
                            datasetFields: v,
                            maxSizeFields: v
                        })
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.externalgroup.count.header"),
                                data: e.datasets.externalGroupCount,
                                fill: !1,
                                borderColor: "#00c73c"
                            }]
                        }
                    },
                    getChartOption: s.g,
                    onSubmitCallback: S
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1294.c32383431667439e6158.js.map