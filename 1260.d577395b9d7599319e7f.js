(window.webpackJsonp = window.webpackJsonp || []).push([
    [1260], {
        1928: function(t, e, a) {
            "use strict";
            var n;
            a.d(e, "a", (function() {
                    return n
                })), a.d(e, "c", (function() {
                    return r
                })), a.d(e, "e", (function() {
                    return o
                })), a.d(e, "d", (function() {
                    return c
                })), a.d(e, "b", (function() {
                    return b
                })),
                function(t) {
                    t.NORMAL = "#22d357", t.LACK = "#f0d60c", t.EXCESS = "#fd472b", t.REST = "#515265"
                }(n || (n = {}));
            var r = {
                    responsive: !1,
                    cutout: "80%",
                    plugins: {
                        legend: {
                            display: !1
                        },
                        tooltip: {
                            enabled: !1
                        }
                    }
                },
                c = function(t) {
                    return t ? t.isExcess ? n.EXCESS : t.isLack ? n.LACK : n.NORMAL : n.NORMAL
                },
                o = function(t) {
                    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    return (Number.isNaN(t) ? 0 : 100 * t).toFixed(e)
                },
                l = a(0),
                i = a.n(l),
                s = a(139),
                u = a(1765);

            function m(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var a = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != a) {
                        var n, r, c, o, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(t)).next, 0 === e) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (l.push(n.value), l.length !== e); i = !0);
                        } catch (t) {
                            s = !0, r = t
                        } finally {
                            try {
                                if (!i && null != a.return && (o = a.return(), Object(o) !== o)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return f(t, e);
                        var a = {}.toString.call(t).slice(8, -1);
                        return "Object" === a && t.constructor && (a = t.constructor.name), "Map" === a || "Set" === a ? Array.from(t) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? f(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var a = 0, n = Array(e); a < e; a++) n[a] = t[a];
                return n
            }

            function b(t) {
                var e = t.data,
                    a = t.backgroundColor,
                    n = t.doughnutOptions,
                    c = void 0 === n ? {} : n,
                    f = t.width,
                    b = void 0 === f ? 125 : f,
                    d = t.height,
                    p = void 0 === d ? 125 : d,
                    y = t.hoverOptions,
                    v = t.children,
                    E = Object(s.a)().t,
                    g = m(Object(l.useState)(0), 2),
                    h = g[0],
                    N = g[1],
                    O = Object(l.useMemo)((function() {
                        return e.reduce((function(t, e) {
                            return t + e
                        }), 0)
                    }), [e]),
                    j = Object(l.useMemo)((function() {
                        return {
                            datasets: [{
                                borderWidth: 1,
                                data: e,
                                backgroundColor: a,
                                hoverBorderColor: "grey",
                                hoverBorderWidth: 2
                            }]
                        }
                    }), [a, e]);
                return Object(l.useEffect)((function() {
                    var t = document.querySelector("canvas.chartjs-render-monitor");
                    t && (t.style.transform = "scale(1.04)")
                }), []), i.a.createElement("div", {
                    className: "graph"
                }, i.a.createElement(u.a, {
                    data: j,
                    width: b,
                    height: p,
                    options: Object.assign(Object.assign(Object.assign({}, r), c), {
                        onHover: function(t, e) {
                            var a;
                            y && e[0] && N(null === (a = e[0]) || void 0 === a ? void 0 : a.index)
                        }
                    })
                }), i.a.createElement("div", {
                    className: "capacity"
                }, v ? i.a.createElement(i.a.Fragment, null, v) : i.a.createElement(i.a.Fragment, null, i.a.createElement("span", {
                    className: "data"
                }, i.a.createElement("strong", null, o(function(t, e) {
                    return 0 === e || 0 === t || Number.isNaN(t) || Number.isNaN(e) ? 0 : t > e ? 1 : t / e
                }(j.datasets[0].data[h], O))), "%"), i.a.createElement("span", {
                    className: "tit"
                }, y ? y.label[h] : E("stat.drive.usage.inuse.lbl")))))
            }
        },
        2156: function(t, e, a) {
            "use strict";
            a.d(e, "a", (function() {
                return r
            }));
            var n = a(145),
                r = [{
                    label: Object(n.b)("stat.contact.clientPartner.tabtitle"),
                    link: "/statistics/contact/client-partner"
                }, {
                    label: Object(n.b)("stat.contact.group.tabtitle"),
                    link: "/statistics/contact/group"
                }]
        },
        2630: function(t, e, a) {
            "use strict";
            a.r(e);
            var n = a(0),
                r = a.n(n),
                c = a(139),
                o = a(46),
                l = a(141),
                i = a(1699),
                s = a(6),
                u = a(1693),
                m = a(1748),
                f = a(2156),
                b = a(21),
                d = a.n(b),
                p = a(1692),
                y = a(28),
                v = a(15),
                E = a(84),
                g = a(1928),
                h = a(1705),
                N = a(214),
                O = a(142),
                j = a(218);

            function C(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var a = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != a) {
                        var n, r, c, o, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(t)).next, 0 === e) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (l.push(n.value), l.length !== e); i = !0);
                        } catch (t) {
                            s = !0, r = t
                        } finally {
                            try {
                                if (!i && null != a.return && (o = a.return(), Object(o) !== o)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return S(t, e);
                        var a = {}.toString.call(t).slice(8, -1);
                        return "Object" === a && t.constructor && (a = t.constructor.name), "Map" === a || "Set" === a ? Array.from(t) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? S(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var a = 0, n = Array(e); a < e; a++) n[a] = t[a];
                return n
            }
            var w = function() {
                    var t = Object(c.a)().t,
                        e = Object(v.e)().data.region,
                        a = C(Object(n.useState)(!0), 2),
                        o = a[0],
                        l = a[1],
                        i = Object(n.useRef)(null),
                        s = Object(O.d)((function() {
                            return l(!1)
                        }));
                    return Object(j.b)({
                        parentRef: i,
                        repaint: o
                    }), r.a.createElement("div", {
                        ref: i,
                        className: "infor"
                    }, r.a.createElement(N.b, {
                        className: "ico_warning",
                        onClick: function() {
                            return l(!0)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, t("common.alert.warning"))), r.a.createElement("em", null, t("stat.contact.asof.noti")), o && r.a.createElement("div", {
                        className: "ly_tooltip",
                        ref: s
                    }, r.a.createElement("strong", {
                        className: "warn_tit"
                    }, t("stat.contact.asof.tooltip2.desc1")), r.a.createElement("p", {
                        className: "msg"
                    }, t("stat.contact.asof.tooltip2.desc2")), r.a.createElement(E.a, {
                        href: "/service/contact/shared"
                    }, t("stat.contact.asof.tooltip2.link1")), r.a.createElement("br", null), "jp" === e && !y.a && r.a.createElement(E.a, {
                        href: "/pay/options"
                    }, t("stat.contact.asof.tooltip2.link2")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: function() {
                            return l(!1)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, t("common.tooltip.close")))))
                },
                A = function(t) {
                    var e = t.count,
                        a = Object(c.a)().t,
                        o = Object(v.e)().data.region,
                        l = Object(n.useMemo)((function() {
                            return {
                                isExcess: e.ratio >= .9,
                                isLack: e.ratio >= .8 && e.ratio < .9
                            }
                        }), [e]);
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, a("stat.contact.asof.tit"))), r.a.createElement("div", {
                        className: "capacity_cover"
                    }, r.a.createElement("div", {
                        className: "summary"
                    }, r.a.createElement("div", {
                        className: d()("status", {
                            excess: l.isExcess,
                            lack: l.isLack
                        })
                    }, r.a.createElement("div", {
                        className: "capacity"
                    }, r.a.createElement("div", {
                        className: "capacity_title"
                    }, r.a.createElement("span", {
                        className: "text"
                    }, a("stat.contact.asof.lbl.inuse")), r.a.createElement(h.a, null, a("stat.contact.asof.tooltip1"))), r.a.createElement("span", {
                        className: "data used"
                    }, r.a.createElement(p.a, {
                        i18nKey: "stat.contact.asof.count",
                        values: {
                            n: e.inUse.toLocaleString()
                        },
                        components: [r.a.createElement("strong", null)]
                    }))), r.a.createElement("div", {
                        className: "capacity"
                    }, r.a.createElement("div", {
                        className: "capacity_title"
                    }, r.a.createElement("span", {
                        className: "text"
                    }, a("stat.contact.asof.lbl.available"))), r.a.createElement("span", {
                        className: "data"
                    }, r.a.createElement(p.a, {
                        i18nKey: "stat.contact.asof.count",
                        values: {
                            n: (e.total - e.inUse).toLocaleString()
                        },
                        components: [r.a.createElement("strong", null)]
                    }))), r.a.createElement("div", {
                        className: "capacity"
                    }, r.a.createElement("div", {
                        className: "capacity_title"
                    }, r.a.createElement("span", {
                        className: "text"
                    }, a("stat.contact.asof.lbl.total"))), r.a.createElement("span", {
                        className: "data"
                    }, r.a.createElement(p.a, {
                        i18nKey: "stat.contact.asof.count",
                        values: {
                            n: e.total.toLocaleString()
                        },
                        components: [r.a.createElement("strong", null)]
                    }))), l.isExcess && r.a.createElement(w, null)), r.a.createElement(g.b, {
                        data: [e.inUse, e.total - e.inUse],
                        backgroundColor: [Object(g.d)(l), g.a.REST],
                        doughnutOptions: {
                            cutout: "85%"
                        },
                        hoverOptions: {
                            label: [a("stat.contact.asof.lbl.inuse"), a("stat.contact.asof.lbl.available")]
                        }
                    }))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", null, r.a.createElement(p.a, {
                        i18nKey: "stat.contact.asof.footer1",
                        components: [r.a.createElement(E.a, {
                            className: "link",
                            href: "/service/contact/shared"
                        })]
                    })), "jp" === o && !y.a && r.a.createElement("li", null, r.a.createElement(p.a, {
                        i18nKey: "stat.contact.asof.footer2",
                        components: [r.a.createElement(E.a, {
                            className: "link",
                            href: "/pay/options"
                        })]
                    }))))
                },
                k = a(1695),
                _ = a.n(k);

            function x(t) {
                return function(t) {
                    if (Array.isArray(t)) return L(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return L(t, e);
                        var a = {}.toString.call(t).slice(8, -1);
                        return "Object" === a && t.constructor && (a = t.constructor.name), "Map" === a || "Set" === a ? Array.from(t) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? L(t, e) : void 0
                    }
                }(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var a = 0, n = Array(e); a < e; a++) n[a] = t[a];
                return n
            }
            var M = function(t) {
                    var e = t.onSubmitCallback,
                        a = Object(c.a)().t,
                        o = Object(n.useMemo)((function() {
                            return {
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return t || 0
                                }
                            }
                        }), []);
                    return r.a.createElement(m.d, {
                        service: "contact",
                        id: "contact",
                        title: a("stat.contact.date.tit"),
                        isVisibleTotalBtn: !0,
                        graphType: "contact",
                        totalBtnOption: o,
                        onCallBackDataMapper: function(t) {
                            var e = t.data.graphData,
                                a = e.reduce((function(t, e) {
                                    var a = e.sharedContactCnt;
                                    return Math.max(t, a || 0)
                                }), 0),
                                n = Object.assign(Object.assign({
                                    total: e.map((function(t) {
                                        return t.sharedContactCnt || 0
                                    }))
                                }, s.e ? {} : {
                                    lineContactCnt: e.map((function(t) {
                                        return t.lineContactCnt || 0
                                    })),
                                    worksAtContactCnt: e.map((function(t) {
                                        return t.worksAtContactCnt || 0
                                    }))
                                }), {
                                    notLinkedContactCnt: e.map((function(t) {
                                        return t.notLinkedContactCnt || 0
                                    }))
                                });
                            return {
                                labels: e.map((function(t) {
                                    return _()(t.epochMs).format(m.e)
                                })),
                                datasets: n,
                                maxSize: a
                            }
                        },
                        onSubmitCallback: e,
                        getChartData: function(t) {
                            return {
                                labels: t.labels,
                                datasets: [].concat(x(s.e ? [] : [Object.assign({
                                    label: a("stat.contact.type.lbl.line"),
                                    data: t.datasets.lineContactCnt,
                                    fill: !1,
                                    borderColor: "#00c73c"
                                }, o), Object.assign({
                                    label: a("stat.contact.type.lbl.lw"),
                                    data: t.datasets.worksAtContactCnt,
                                    fill: !1,
                                    borderColor: "#00BDCE"
                                }, o)]), [Object.assign({
                                    label: a("stat.contact.type.lbl.general"),
                                    data: t.datasets.notLinkedContactCnt,
                                    fill: !1,
                                    borderColor: "#515265"
                                }, o)])
                            }
                        },
                        getChartOption: function(t, e, a, n) {
                            return Object(m.g)(t, e, a, n, null, {
                                yAxesCallBack: function(t) {
                                    return t || 0
                                }
                            })
                        }
                    })
                },
                I = ["stat.contact.type.lbl.line", "stat.contact.type.lbl.lw", "stat.contact.type.lbl.general"],
                U = ["#00c73c", "#00BDCE", "#515265"],
                T = function(t) {
                    var e = t.count,
                        a = Object(c.a)().t,
                        o = Object(n.useMemo)((function() {
                            return [e.lineContactCnt, e.worksAtContactCnt, e.notLinkedContactCnt]
                        }), [e]),
                        l = o.every((function(t) {
                            return 0 === t
                        }));
                    return r.a.createElement("div", {
                        className: "detail"
                    }, r.a.createElement("div", {
                        className: "sub_header"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, a("stat.contact.type.tit"))), r.a.createElement("div", {
                        className: "usage_cover"
                    }, r.a.createElement("div", {
                        className: "usage_box file_type"
                    }, r.a.createElement("div", {
                        className: "graph_wrap"
                    }, r.a.createElement("div", {
                        className: "graph"
                    }, r.a.createElement(g.b, {
                        data: o,
                        backgroundColor: U,
                        doughnutOptions: {
                            cutout: "85%"
                        },
                        hoverOptions: {
                            label: I.map((function(t) {
                                return a(t)
                            }))
                        }
                    }, l && r.a.createElement("span", {
                        className: "tit"
                    }, r.a.createElement(p.a, {
                        i18nKey: "stat.contact.type.no_data"
                    }))))), r.a.createElement("div", {
                        className: "legend_area"
                    }, r.a.createElement("ul", {
                        className: "legend"
                    }, o.map((function(t, n) {
                        return r.a.createElement("li", {
                            key: "".concat(I[n]),
                            className: "legend_item"
                        }, r.a.createElement("span", {
                            className: "legend_title"
                        }, r.a.createElement("em", {
                            className: "legend_icon",
                            style: {
                                backgroundColor: U[n]
                            }
                        }), a(I[n])), r.a.createElement("strong", {
                            className: "ratio"
                        }, r.a.createElement("em", null, Object(g.e)(t / e.inUse)), " %"), r.a.createElement("span", {
                            className: "count"
                        }, a("stat.contact.type.count", {
                            n: t.toLocaleString()
                        })))
                    })))))))
                };

            function B(t) {
                return (B = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function R(t) {
                return function(t) {
                    if (Array.isArray(t)) return D(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || F(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(t, e, a) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != B(t) || !t) return t;
                        var a = t[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(t, e || "default");
                            if ("object" != B(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == B(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = a, t
            }

            function P(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var a = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != a) {
                        var n, r, c, o, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(t)).next, 0 === e) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (l.push(n.value), l.length !== e); i = !0);
                        } catch (t) {
                            s = !0, r = t
                        } finally {
                            try {
                                if (!i && null != a.return && (o = a.return(), Object(o) !== o)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return l
                    }
                }(t, e) || F(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(t, e) {
                if (t) {
                    if ("string" == typeof t) return D(t, e);
                    var a = {}.toString.call(t).slice(8, -1);
                    return "Object" === a && t.constructor && (a = t.constructor.name), "Map" === a || "Set" === a ? Array.from(t) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? D(t, e) : void 0
                }
            }

            function D(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var a = 0, n = Array(e); a < e; a++) n[a] = t[a];
                return n
            }
            var $ = function(t, e, a, n) {
                return new(a || (a = Promise))((function(r, c) {
                    function o(t) {
                        try {
                            i(n.next(t))
                        } catch (t) {
                            c(t)
                        }
                    }

                    function l(t) {
                        try {
                            i(n.throw(t))
                        } catch (t) {
                            c(t)
                        }
                    }

                    function i(t) {
                        var e;
                        t.done ? r(t.value) : (e = t.value, e instanceof a ? e : new a((function(t) {
                            t(e)
                        }))).then(o, l)
                    }
                    i((n = n.apply(t, e || [])).next())
                }))
            };
            e.default = function() {
                var t = Object(c.a)().t,
                    e = Object(m.j)().download,
                    a = Object(m.k)().isFreePlan,
                    b = P(Object(n.useState)(), 2),
                    d = b[0],
                    p = b[1],
                    y = P(Object(n.useState)(), 2),
                    v = y[0],
                    E = y[1],
                    g = P(Object(n.useState)({
                        contact: {
                            startEpochMs: m.c.toMillis(),
                            endEpochMs: m.b.toMillis()
                        }
                    }), 2),
                    h = g[0],
                    N = g[1];
                return Object(n.useEffect)((function() {
                    o.h.sendStatisticsAuditLog("contact"), $(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var e, a;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.next = 2, l.f.getContactsUsage().then((function(t) {
                                        return {
                                            total: t.maxLimit,
                                            inUse: t.count,
                                            ratio: t.count / t.maxLimit
                                        }
                                    }));
                                case 2:
                                    if (e = t.sent, p(e), s.e) {
                                        t.next = 9;
                                        break
                                    }
                                    return t.next = 7, l.f.getContactsUsageByType();
                                case 7:
                                    a = t.sent, E(Object.assign(Object.assign({}, e), a));
                                case 9:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })))
                }), []), r.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }],
                    banners: R(a("contact") ? [i.b.BLOCK_FREE_PLAN] : [])
                }, r.a.createElement(u.b, {
                    tabs: f.a,
                    className: "statistics",
                    title: t("lnb.stat.contact"),
                    guide: "/adm-sttsct-qm",
                    task: r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return e("contact", h)
                        },
                        disabled: a("contact")
                    }, t("stat.btn.download"))
                }, d && r.a.createElement("div", {
                    className: "statistics_cover customer_contact"
                }, d && r.a.createElement(A, {
                    count: d
                }), v && r.a.createElement(T, {
                    count: v
                }), r.a.createElement(M, {
                    onSubmitCallback: function(t, e) {
                        N((function(a) {
                            return Object.assign(Object.assign({}, a), K({}, t, e))
                        }))
                    }
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1260.d577395b9d7599319e7f.js.map