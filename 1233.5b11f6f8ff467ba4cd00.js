(window.webpackJsonp = window.webpackJsonp || []).push([
    [1233], {
        1717: function(t, e, n) {
            "use strict";
            n.d(e, "b", (function() {
                return i
            })), n.d(e, "a", (function() {
                return l
            }));
            var r = n(0),
                a = n(45),
                o = n(28),
                c = n(1723),
                u = n(1738);

            function i() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    e = Object(r.useContext)(u.a),
                    n = (null == t ? void 0 : t.isPublic) ? "public" : (null == e ? void 0 : e.menuCode) || "public",
                    c = s(t) ? t.href : void 0;
                return function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return l(Object.assign(Object.assign(Object.assign({}, t), e), {
                        isMobile: o.a && a.isMobile,
                        url: c || "/api/".concat(n).concat(null == e ? void 0 : e.url)
                    }))
                }
            }

            function l(t) {
                var e = t.url;
                t.isMobile && !e.includes("#w_download") && (e += "#w_download");
                var n = t.method || "get",
                    r = function(t) {
                        return "post" === t.method || "POST" === t.method
                    }(t) ? t.data : t.params,
                    a = document.getElementById("downloadModuleIframe"),
                    o = document.getElementById("downloadModuleForm");
                a || (a = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), o ? o.innerHTML = "" : (o = document.createElement("form")).setAttribute("id", "downloadModuleForm"), t.isMobile || (a.setAttribute("style", "display:none;"), a.setAttribute("name", "download_frame"), document.body.appendChild(a)), o.setAttribute("style", "display:none;"), t.isMobile || o.setAttribute("target", "download_frame"), o.setAttribute("action", e), o.setAttribute("method", n), t.contentType && o.setAttribute("enctype", t.contentType), o = Object(c.a)(o, r || {}), document.body.appendChild(o), o.submit()
            }

            function s(t) {
                return "string" == typeof t.href
            }
        },
        1718: function(t, e, n) {
            "use strict";
            n.d(e, "b", (function() {
                return r
            })), n.d(e, "a", (function() {
                return a
            }));
            var r = function(t) {
                    if (!t) return !1;
                    try {
                        var e = new URL(t);
                        return ["http:", "https:"].includes(e.protocol)
                    } catch (t) {
                        return !1
                    }
                },
                a = function(t) {
                    if (!t) return !1;
                    try {
                        var e = new URL(t);
                        return Boolean(e)
                    } catch (t) {
                        return !1
                    }
                }
        },
        1723: function(t, e, n) {
            "use strict";
            n.d(e, "b", (function() {
                return a
            })), n.d(e, "a", (function() {
                return c
            }));
            var r = n(1718);

            function a(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = e.iframe,
                    a = e.form,
                    o = t.url,
                    u = t.method,
                    i = void 0 === u ? "get" : u,
                    l = t.target,
                    s = void 0 === l ? n : l,
                    d = t.contentType,
                    m = "GET" === i.toUpperCase() ? t.params : t.data;
                if (!Object(r.b)(o)) throw new Error("Invalid URL: ".concat(o));
                if (n) {
                    var b = document.getElementById(n);
                    b || ((b = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(b)), b.setAttribute("style", "display:none;"), b.setAttribute("name", "".concat(s))
                }
                var f = document.getElementById(a);
                f ? f.innerHTML = "" : ((f = document.createElement("form")).setAttribute("id", a), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("action", o), f.setAttribute("method", i), f.setAttribute("target", null != s ? s : "_self"), d && f.setAttribute("enctype", d), (f = c(f, m || {})).submit()
            }

            function o(t, e) {
                var n = document.createElement("input");
                return n.setAttribute("name", t), n.setAttribute("value", e), n
            }

            function c(t, e) {
                return Object.keys(e).forEach((function(n) {
                    var r = e[n];
                    if (Array.isArray(r)) r.forEach((function(e) {
                        t.appendChild(o(n, e))
                    }));
                    else {
                        var a = o(n, r);
                        t.appendChild(a)
                    }
                })), t
            }
        },
        1928: function(t, e, n) {
            "use strict";
            var r;
            n.d(e, "a", (function() {
                    return r
                })), n.d(e, "c", (function() {
                    return a
                })), n.d(e, "e", (function() {
                    return c
                })), n.d(e, "d", (function() {
                    return o
                })), n.d(e, "b", (function() {
                    return b
                })),
                function(t) {
                    t.NORMAL = "#22d357", t.LACK = "#f0d60c", t.EXCESS = "#fd472b", t.REST = "#515265"
                }(r || (r = {}));
            var a = {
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
                o = function(t) {
                    return t ? t.isExcess ? r.EXCESS : t.isLack ? r.LACK : r.NORMAL : r.NORMAL
                },
                c = function(t) {
                    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    return (Number.isNaN(t) ? 0 : 100 * t).toFixed(e)
                },
                u = n(0),
                i = n.n(u),
                l = n(139),
                s = n(1765);

            function d(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== e); i = !0);
                        } catch (t) {
                            l = !0, a = t
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return m(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }

            function b(t) {
                var e = t.data,
                    n = t.backgroundColor,
                    r = t.doughnutOptions,
                    o = void 0 === r ? {} : r,
                    m = t.width,
                    b = void 0 === m ? 125 : m,
                    f = t.height,
                    p = void 0 === f ? 125 : f,
                    y = t.hoverOptions,
                    v = t.children,
                    h = Object(l.a)().t,
                    g = d(Object(u.useState)(0), 2),
                    E = g[0],
                    O = g[1],
                    C = Object(u.useMemo)((function() {
                        return e.reduce((function(t, e) {
                            return t + e
                        }), 0)
                    }), [e]),
                    j = Object(u.useMemo)((function() {
                        return {
                            datasets: [{
                                borderWidth: 1,
                                data: e,
                                backgroundColor: n,
                                hoverBorderColor: "grey",
                                hoverBorderWidth: 2
                            }]
                        }
                    }), [n, e]);
                return Object(u.useEffect)((function() {
                    var t = document.querySelector("canvas.chartjs-render-monitor");
                    t && (t.style.transform = "scale(1.04)")
                }), []), i.a.createElement("div", {
                    className: "graph"
                }, i.a.createElement(s.a, {
                    data: j,
                    width: b,
                    height: p,
                    options: Object.assign(Object.assign(Object.assign({}, a), o), {
                        onHover: function(t, e) {
                            var n;
                            y && e[0] && O(null === (n = e[0]) || void 0 === n ? void 0 : n.index)
                        }
                    })
                }), i.a.createElement("div", {
                    className: "capacity"
                }, v ? i.a.createElement(i.a.Fragment, null, v) : i.a.createElement(i.a.Fragment, null, i.a.createElement("span", {
                    className: "data"
                }, i.a.createElement("strong", null, c(function(t, e) {
                    return 0 === e || 0 === t || Number.isNaN(t) || Number.isNaN(e) ? 0 : t > e ? 1 : t / e
                }(j.datasets[0].data[E], C))), "%"), i.a.createElement("span", {
                    className: "tit"
                }, y ? y.label[E] : h("stat.drive.usage.inuse.lbl")))))
            }
        },
        2657: function(t, e, n) {
            "use strict";
            n.r(e), n.d(e, "default", (function() {
                return R
            }));
            var r = n(0),
                a = n.n(r),
                o = n(1695),
                c = n.n(o),
                u = n(139),
                i = n(46),
                l = n(141),
                s = n(1699),
                d = n(1693),
                m = n(1748),
                b = n(85),
                f = n.n(b),
                p = n(214),
                y = n(10),
                v = n(1692),
                h = n(31),
                g = n(1717),
                E = n(6),
                O = n(15),
                C = n(84),
                j = n(1765),
                w = n(1928),
                A = n(1704);

            function N(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== e); i = !0);
                        } catch (t) {
                            l = !0, a = t
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return S(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var T = ["4285f4", "05c3a7", "8164e7", "c1c1c1", "61b4c6"],
                M = function(t) {
                    var e = t.etc,
                        n = t.userTypeName;
                    return e ? y.a.t("stat.account.usertype.etc.lbl") : n
                },
                k = function(t) {
                    var e, n = t.userTypeStatistics,
                        o = Object(u.a)().t,
                        c = Object(m.k)().isFreePlan,
                        i = Object(g.b)(),
                        l = Object(h.h)(),
                        s = Object(C.b)(),
                        d = Object(O.e)().data.gsaasProducts,
                        b = N(Object(r.useState)(0), 2),
                        y = b[0],
                        S = b[1],
                        k = 0 !== n.totalCount,
                        P = {
                            labels: n.userTypes.map(M),
                            datasets: [Object.assign(Object.assign({
                                borderWidth: 1
                            }, k ? {
                                data: n.userTypes.map((function(t) {
                                    return t.count
                                })),
                                backgroundColor: T.map((function(t) {
                                    return "#".concat(t)
                                }))
                            } : {
                                data: [1],
                                backgroundColor: ["#515265"]
                            }), {
                                hoverBorderColor: "grey",
                                hoverBorderWidth: 2
                            })]
                        };
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "sub_header"
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, o("stat.account.usertype.tit"), d.hasWhalespace && a.a.createElement(p.c, {
                        showCloseButton: !0
                    }, a.a.createElement("p", {
                        className: "msg"
                    }, o("stat.account.usertype.tooltip")), a.a.createElement(p.b, {
                        onClick: function() {
                            return s.open("".concat(E.a.WHALESPACE_ADMIN_URL, "/stats/user"))
                        }
                    }, o("stat.account.usertype.tooltiplink"))))), a.a.createElement("div", {
                        className: "capacity_cover user_category"
                    }, a.a.createElement("div", {
                        className: "summary"
                    }, a.a.createElement("div", {
                        className: "status"
                    }, n.userTypes.map((function(t, e) {
                        var n;
                        return a.a.createElement("div", {
                            className: "capacity",
                            key: null !== (n = t.userTypeId) && void 0 !== n ? n : e
                        }, a.a.createElement("div", {
                            className: "capacity_title"
                        }, a.a.createElement("span", {
                            className: "text"
                        }, M(t)), t.etc && a.a.createElement(p.c, {
                            direction: "left_bottom",
                            showCloseButton: !0
                        }, a.a.createElement("p", {
                            className: "msg"
                        }, o("stat.account.usertype.etc.tooltip")))), a.a.createElement("span", {
                            className: "data color_".concat(T[e])
                        }, a.a.createElement(v.a, {
                            i18nKey: "stat.account.usertype.count",
                            values: {
                                N: Object(A.a)(t.count)
                            },
                            components: [a.a.createElement("strong", {
                                key: 0
                            })]
                        })))
                    }))), a.a.createElement("div", {
                        className: "graph"
                    }, a.a.createElement(j.a, {
                        data: P,
                        width: 125,
                        height: 125,
                        options: Object.assign(Object.assign({}, w.c), {
                            onHover: function(t, e) {
                                e[0] && S(e[0].index)
                            }
                        })
                    }), a.a.createElement("div", {
                        className: "capacity"
                    }, a.a.createElement("span", {
                        className: "data"
                    }, a.a.createElement("strong", null, (e = n.userTypes[y], k ? Math.round(e.count / n.totalCount * 100) : 0)), "%"), k && a.a.createElement("span", {
                        className: "tit"
                    }, M(n.userTypes[y])))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_download",
                        onClick: function() {
                            return i({
                                url: "/contact/adminapi/v1/user-types/statistics/download",
                                method: "get",
                                headers: {
                                    accept: "application/vnd.ms-excel,text/csv;"
                                },
                                responseType: "blob",
                                paramsSerializer: function(t) {
                                    return f.a.stringify(t)
                                }
                            })
                        },
                        disabled: c("account")
                    }, o("stat.btn.download")))), a.a.createElement("p", {
                        className: "lw_note"
                    }, a.a.createElement(v.a, {
                        i18nKey: "stat.account.usertype.desc",
                        components: [a.a.createElement(p.b, {
                            key: "0",
                            className: "link",
                            onClick: function() {
                                return l.push("/member/job/user-types")
                            }
                        })]
                    })))
                };

            function P(t) {
                return (P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function B(t) {
                return function(t) {
                    if (Array.isArray(t)) return x(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || _(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function F(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? U(Object(n), !0).forEach((function(e) {
                        L(t, e, n[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : U(Object(n)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    }))
                }
                return t
            }

            function L(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != P(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != P(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == P(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }

            function I(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, u = [],
                            i = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (u.push(r.value), u.length !== e); i = !0);
                        } catch (t) {
                            l = !0, a = t
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(t, e) || _(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(t, e) {
                if (t) {
                    if ("string" == typeof t) return x(t, e);
                    var n = {}.toString.call(t).slice(8, -1);
                    return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? x(t, e) : void 0
                }
            }

            function x(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var D = ["awaitingUserCount", "useUserCount", "stopUserCount", "readyUserCount", "leaveUserCount"];

            function R() {
                var t = Object(u.a)().t,
                    e = Object(m.j)().download,
                    n = Object(m.k)().isFreePlan,
                    o = I(Object(r.useState)(), 2),
                    b = o[0],
                    f = o[1],
                    p = I(Object(r.useState)({
                        member: {
                            startEpochMs: m.c.toMillis(),
                            endEpochMs: m.b.toMillis()
                        },
                        memberByStatus: {
                            startEpochMs: m.c.toMillis(),
                            endEpochMs: m.b.toMillis()
                        }
                    }), 2),
                    y = p[0],
                    v = p[1],
                    h = function(t, e) {
                        v((function(n) {
                            return F(F({}, n), {}, L({}, t, e))
                        }))
                    },
                    g = function(t, e, n, r) {
                        return Object(m.g)(t, e, n, r, null, {
                            yAxesCallBack: function(t) {
                                return t || 0
                            }
                        })
                    };
                return Object(r.useEffect)((function() {
                    i.h.sendStatisticsAuditLog("account"), l.f.getUserTypeStatistics().then((function(t) {
                        f(t.data)
                    }))
                }), []), a.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }],
                    banners: B(n("account") ? [s.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(d.b, {
                    className: "statistics",
                    title: t("lnb.stat.account"),
                    guide: "/adm-sttsacct-qm",
                    task: a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return e("account", y)
                        },
                        disabled: n("account")
                    }, t("stat.btn.download"))
                }, a.a.createElement("div", {
                    className: "statistics_cover account"
                }, (null == b ? void 0 : b.useUserType) && a.a.createElement(k, {
                    userTypeStatistics: b
                }), a.a.createElement(m.d, {
                    service: "account",
                    id: "member",
                    title: t("stat.account.count.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "account",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData,
                            n = {
                                total: e.map((function(t) {
                                    return null === t.userCount && null === t.countByPayType ? null : t.userCount || 0 + t.countByPayType || 0
                                })),
                                userCount: e.map((function(t) {
                                    return t.userCount
                                })),
                                payType: e.map((function(t) {
                                    return t.payType
                                })),
                                countByMaxUser: e.map((function(t) {
                                    return "C" === t.payType ? t.countByPayType : null
                                })),
                                countByLicence: e.map((function(t) {
                                    return "L" === t.payType ? t.countByPayType : null
                                }))
                            };
                        return {
                            labels: e.map((function(t) {
                                return c()(t.epochMs).format(m.e)
                            })),
                            datasets: n,
                            maxSize: Math.max.apply(Math, B(n.total))
                        }
                    },
                    getChartData: function(e) {
                        var n = [{
                            label: t("stat.account.count.total"),
                            data: e.datasets.userCount,
                            fill: !1,
                            borderColor: "#00c73c",
                            needNotFormat: !0,
                            formatPattern: function(t) {
                                return t || 0
                            }
                        }];
                        return e.datasets.payType.includes("C") && e.datasets.countByMaxUser.some((function(t) {
                            return null !== t
                        })) && n.push({
                            label: t("stat.account.count.maxuser"),
                            data: e.datasets.countByMaxUser,
                            fill: !1,
                            borderColor: "#ff514e",
                            needNotFormat: !0,
                            formatPattern: function(t) {
                                return t || 0
                            }
                        }), e.datasets.payType.includes("L") && e.datasets.countByLicence.some((function(t) {
                            return null !== t
                        })) && n.push({
                            label: t("stat.account.count.license"),
                            data: e.datasets.countByLicence,
                            fill: !1,
                            borderColor: "#aa67d1",
                            needNotFormat: !0,
                            formatPattern: function(t) {
                                return t || 0
                            }
                        }), {
                            labels: e.labels,
                            datasets: n
                        }
                    },
                    getChartOption: g,
                    onSubmitCallback: h
                }), a.a.createElement(m.d, {
                    service: "account",
                    id: "memberByStatus",
                    title: t("stat.account.countbystatus.header"),
                    isVisibleTotalBtn: !0,
                    graphType: "account-status",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(m.h)(e, {
                            datasetFields: D,
                            maxSizeFields: D
                        })
                    },
                    getChartData: function(e) {
                        var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.account.countbystatus.lbl.inuse"),
                                data: e.datasets.useUserCount,
                                fill: n,
                                borderColor: "#ead621",
                                backgroundColor: n && ["rgba(234, 214, 33, 0.2)"],
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return t || 0
                                }
                            }, {
                                label: t("mmbr.mmbrinfo.attr.waiting"),
                                data: e.datasets.awaitingUserCount,
                                fill: n,
                                borderColor: "#786dd8",
                                backgroundColor: n && ["rgba(120, 109, 216, 0.2)"],
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return t || 0
                                }
                            }, {
                                label: t("stat.account.countbystatus.lbl.suspended"),
                                data: e.datasets.stopUserCount,
                                fill: n,
                                borderColor: "#00bdce",
                                backgroundColor: n && ["rgba(0, 189, 206, 0.2)"],
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return t || 0
                                }
                            }, {
                                label: t("stat.account.countbystatus.lbl.pending"),
                                data: e.datasets.readyUserCount,
                                fill: n,
                                borderColor: "#00c73c",
                                backgroundColor: n && ["rgba(0, 199, 60, 0.2)"],
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return t || 0
                                }
                            }, {
                                label: t("stat.account.countbystatus.lbl.deleted"),
                                data: e.datasets.leaveUserCount,
                                fill: n,
                                borderColor: "#ff514e",
                                backgroundColor: n && ["rgba(255, 81, 78, 0.2)"],
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return t || 0
                                }
                            }]
                        }
                    },
                    totalBtnOption: {
                        needNotFormat: !0,
                        formatPattern: function(t) {
                            return t || 0
                        }
                    },
                    getChartOption: g,
                    onSubmitCallback: h
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1233.5b11f6f8ff467ba4cd00.js.map