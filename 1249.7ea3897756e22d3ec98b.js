(window.webpackJsonp = window.webpackJsonp || []).push([
    [1249], {
        1717: function(t, e, n) {
            "use strict";
            n.d(e, "b", (function() {
                return u
            })), n.d(e, "a", (function() {
                return c
            }));
            var r = n(0),
                a = n(45),
                i = n(28),
                o = n(1723),
                l = n(1738);

            function u() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    e = Object(r.useContext)(l.a),
                    n = (null == t ? void 0 : t.isPublic) ? "public" : (null == e ? void 0 : e.menuCode) || "public",
                    o = s(t) ? t.href : void 0;
                return function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return c(Object.assign(Object.assign(Object.assign({}, t), e), {
                        isMobile: i.a && a.isMobile,
                        url: o || "/api/".concat(n).concat(null == e ? void 0 : e.url)
                    }))
                }
            }

            function c(t) {
                var e = t.url;
                t.isMobile && !e.includes("#w_download") && (e += "#w_download");
                var n = t.method || "get",
                    r = function(t) {
                        return "post" === t.method || "POST" === t.method
                    }(t) ? t.data : t.params,
                    a = document.getElementById("downloadModuleIframe"),
                    i = document.getElementById("downloadModuleForm");
                a || (a = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), i ? i.innerHTML = "" : (i = document.createElement("form")).setAttribute("id", "downloadModuleForm"), t.isMobile || (a.setAttribute("style", "display:none;"), a.setAttribute("name", "download_frame"), document.body.appendChild(a)), i.setAttribute("style", "display:none;"), t.isMobile || i.setAttribute("target", "download_frame"), i.setAttribute("action", e), i.setAttribute("method", n), t.contentType && i.setAttribute("enctype", t.contentType), i = Object(o.a)(i, r || {}), document.body.appendChild(i), i.submit()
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
                return o
            }));
            var r = n(1718);

            function a(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = e.iframe,
                    a = e.form,
                    i = t.url,
                    l = t.method,
                    u = void 0 === l ? "get" : l,
                    c = t.target,
                    s = void 0 === c ? n : c,
                    d = t.contentType,
                    b = "GET" === u.toUpperCase() ? t.params : t.data;
                if (!Object(r.b)(i)) throw new Error("Invalid URL: ".concat(i));
                if (n) {
                    var m = document.getElementById(n);
                    m || ((m = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(m)), m.setAttribute("style", "display:none;"), m.setAttribute("name", "".concat(s))
                }
                var f = document.getElementById(a);
                f ? f.innerHTML = "" : ((f = document.createElement("form")).setAttribute("id", a), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("action", i), f.setAttribute("method", u), f.setAttribute("target", null != s ? s : "_self"), d && f.setAttribute("enctype", d), (f = o(f, b || {})).submit()
            }

            function i(t, e) {
                var n = document.createElement("input");
                return n.setAttribute("name", t), n.setAttribute("value", e), n
            }

            function o(t, e) {
                return Object.keys(e).forEach((function(n) {
                    var r = e[n];
                    if (Array.isArray(r)) r.forEach((function(e) {
                        t.appendChild(i(n, e))
                    }));
                    else {
                        var a = i(n, r);
                        t.appendChild(a)
                    }
                })), t
            }
        },
        2499: function(t, e, n) {
            "use strict";
            n.r(e), n.d(e, "default", (function() {
                return E
            }));
            var r = n(0),
                a = n.n(r),
                i = n(45),
                o = n(139),
                l = n(46),
                u = n(1741),
                c = n(44),
                s = n(1717),
                d = n(6),
                b = n(1711),
                m = n(1693),
                f = n(1748);

            function p(t) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function y(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function v(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? y(Object(n), !0).forEach((function(e) {
                        h(t, e, n[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : y(Object(n)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    }))
                }
                return t
            }

            function h(t, e, n) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != p(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(t, e || "default");
                            if ("object" != p(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == p(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = n, t
            }

            function g(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = i.call(n)).done) && (l.push(r.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, a = t
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return O(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? O(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var w = ["externalSentCount", "internalSentCount"],
                j = ["externalReceiveCount", "internalReceiveCount"],
                C = ["useUserCount", "stopUserCount", "readyUserCount", "leaveUserCount"];

            function E() {
                var t = Object(o.a)().t,
                    e = Object(f.j)().download,
                    n = Object(f.k)().isFreePlan,
                    p = Object(b.f)().some((function(t) {
                        return t.id === b.a.MEMBER_USERS
                    })),
                    y = g(Object(r.useState)({
                        sentMail: {
                            startEpochMs: f.c.toMillis(),
                            endEpochMs: f.b.toMillis()
                        },
                        receivedMail: {
                            startEpochMs: f.c.toMillis(),
                            endEpochMs: f.b.toMillis()
                        }
                    }), 2),
                    O = y[0],
                    E = y[1],
                    A = function(t, e) {
                        E((function(n) {
                            return v(v({}, n), {}, h({}, t, e))
                        }))
                    };
                return Object(r.useEffect)((function() {
                    l.h.sendStatisticsAuditLog("mail")
                }), []), a.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: t("gnb.stat")
                    }]
                }, a.a.createElement(m.b, {
                    className: "statistics",
                    title: t("lnb.stat.mail"),
                    guide: "/adm-sttsml-qm",
                    task: a.a.createElement(u.a, {
                        className: "lw_btn_drop",
                        label: t("stat.btn.download"),
                        disabled: n("mail")
                    }, a.a.createElement(u.a.Item, {
                        onClick: function() {
                            return e("mail", O)
                        }
                    }, t("stat.mail.download.mailservice.btn")), a.a.createElement(u.a.Item, {
                        onClick: function() {
                            p ? Object(s.a)({
                                url: "".concat(d.a.AUDIT_URL, "/mail/watch/api/v2/statistics/usage-report"),
                                method: "get",
                                isMobile: i.isMobile
                            }) : Object(c.a)({
                                title: t("stat.alert.download.noauth.header"),
                                description: t("stat.alert.download.noauth.desc")
                            })
                        }
                    }, t("stat.mail.download.mailusage.btn")))
                }, a.a.createElement("div", {
                    className: "statistics_cover"
                }, a.a.createElement(f.d, {
                    id: "sentMail",
                    title: t("stat.mail.sentmail.header"),
                    isVisibleTotalBtn: !0,
                    graphType: "mail-send",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(f.h)(e, {
                            datasetFields: w,
                            maxSizeFields: w
                        })
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.mail.lbl.ext"),
                                data: e.datasets.externalSentCount,
                                fill: !1,
                                borderColor: "#00c73c"
                            }, {
                                label: t("stat.mail.lbl.internal"),
                                data: e.datasets.internalSentCount,
                                fill: !1,
                                borderColor: "#ff514e"
                            }]
                        }
                    },
                    getChartOption: f.g,
                    onSubmitCallback: A
                }), a.a.createElement(f.d, {
                    id: "receivedMail",
                    title: t("stat.mail.receivedmail.header"),
                    isVisibleTotalBtn: !0,
                    graphType: "mail-receive",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(f.h)(e, {
                            datasetFields: j,
                            maxSizeFields: C
                        })
                    },
                    getChartData: function(e) {
                        return {
                            labels: e.labels,
                            datasets: [{
                                label: t("stat.mail.lbl.ext"),
                                data: e.datasets.externalReceiveCount,
                                fill: !1,
                                borderColor: "#ead621"
                            }, {
                                label: t("stat.mail.lbl.internal"),
                                data: e.datasets.internalReceiveCount,
                                fill: !1,
                                borderColor: "#00bdce"
                            }]
                        }
                    },
                    getChartOption: f.g,
                    onSubmitCallback: A
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1249.7ea3897756e22d3ec98b.js.map