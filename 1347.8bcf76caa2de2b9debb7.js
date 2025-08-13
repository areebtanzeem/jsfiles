(window.webpackJsonp = window.webpackJsonp || []).push([
    [1347], {
        2502: function(t, e, r) {
            "use strict";
            r.r(e), r.d(e, "default", (function() {
                return h
            }));
            var n = r(0),
                o = r.n(n),
                a = r(139),
                i = r(46),
                l = r(1699),
                c = r(1693),
                u = r(1748);

            function f(t) {
                return (f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function s(t) {
                return function(t) {
                    if (Array.isArray(t)) return v(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || d(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function m(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? b(Object(r), !0).forEach((function(e) {
                        y(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : b(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }

            function y(t, e, r) {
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

            function p(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var n, o, a, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (a = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = a.call(r)).done) && (l.push(n.value), l.length !== e); c = !0);
                        } catch (t) {
                            u = !0, o = t
                        } finally {
                            try {
                                if (!c && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return l
                    }
                }(t, e) || d(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(t, e) {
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
            var O = ["createCount"];

            function h() {
                var t = Object(a.a)().t,
                    e = Object(u.j)().download,
                    r = Object(u.k)().isFreePlan,
                    f = p(Object(n.useState)({
                        form: {
                            startEpochMs: u.c.toMillis(),
                            endEpochMs: u.b.toMillis()
                        }
                    }), 2),
                    b = f[0],
                    d = f[1];
                return Object(n.useEffect)((function() {
                    i.h.sendStatisticsAuditLog("form")
                }), []), o.a.createElement(c.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }],
                    banners: s(r("form") ? [l.b.BLOCK_FREE_PLAN] : [])
                }, o.a.createElement(c.b, {
                    className: "statistics",
                    title: t("lnb.stat.up.form"),
                    guide: "/adm-sttsfm-qm",
                    task: o.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return e("form", b)
                        },
                        disabled: r("form")
                    }, t("stat.btn.download"))
                }, o.a.createElement("div", {
                    className: "statistics_cover"
                }, o.a.createElement(u.d, {
                    service: "form",
                    id: "form",
                    title: t("stat.form.count.lbl"),
                    isVisibleTotalBtn: !1,
                    graphType: "form",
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
                                label: t("stat.form.count.lbl"),
                                data: e.datasets.createCount,
                                fill: !1,
                                borderColor: "#00c73c"
                            }]
                        }
                    },
                    getChartOption: u.g,
                    onSubmitCallback: function(t, e) {
                        d((function(r) {
                            return m(m({}, r), {}, y({}, t, e))
                        }))
                    }
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1347.8bcf76caa2de2b9debb7.js.map