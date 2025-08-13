(window.webpackJsonp = window.webpackJsonp || []).push([
    [1197], {
        1759: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return l
            })), a.d(t, "d", (function() {
                return i
            })), a.d(t, "b", (function() {
                return c
            })), a.d(t, "c", (function() {
                return o
            })), a.d(t, "e", (function() {
                return b
            })), a.d(t, "g", (function() {
                return E
            })), a.d(t, "f", (function() {
                return g
            }));
            var n = a(10),
                r = a(44),
                l = function() {
                    return Object(r.c)((function(e) {
                        return {
                            type: "alert",
                            title: n.a.t("audit.mon.label.noRule"),
                            onConfirm: e
                        }
                    }))
                },
                i = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("audit.mon.lbl.authAlert3"),
                        onConfirm: r.c.close
                    })
                },
                c = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("mon.mail.changeorder.multi.alertTitle"),
                        description: n.a.t("mon.mail.changeorder.multi.alertcontent"),
                        onConfirm: r.c.close
                    })
                },
                o = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("audit.mon.label.selectRule"),
                        onConfirm: r.c.close
                    })
                },
                s = a(0),
                u = a.n(s),
                m = a(7),
                d = a.n(m);

            function p(e) {
                return function(e) {
                    if (Array.isArray(e)) return y(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || v(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || v(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                if (e) {
                    if ("string" == typeof e) return y(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? y(e, t) : void 0
                }
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var b = function(e, t) {
                    return e.split(t).map((function(e) {
                        return u.a.createElement("span", {
                            key: e
                        }, e, u.a.createElement("br", null))
                    }))
                },
                h = function(e, t) {
                    return e < t ? -1 : e > t ? 1 : 0
                },
                E = function(e, t) {
                    return Object.entries(e).every((function(e) {
                        var a = f(e, 2),
                            n = a[0],
                            r = a[1],
                            l = t[n],
                            i = d.a.isArray(r) ? p(r).sort(h) : r,
                            c = d.a.isArray(l) ? p(l).sort(h) : l;
                        return d.a.isEqual(i, c)
                    }))
                },
                g = function(e, t) {
                    if (!e || !t) return !1;
                    var a = e.getBoundingClientRect(),
                        n = t.getBoundingClientRect();
                    return a.top < n.bottom && a.bottom > n.top && a.left < n.right && a.right > n.left
                }
        },
        1780: function(e, t, a) {
            "use strict";
            a.d(t, "b", (function() {
                return u
            })), a.d(t, "a", (function() {
                return m
            }));
            var n = a(0),
                r = a.n(n),
                l = a(140);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var o = "yyyy. LL. dd.",
                s = "HH:mm:ss",
                u = function(e) {
                    var t = e.dateTime,
                        a = l.DateTime.fromMillis(t).toFormat(o),
                        n = l.DateTime.fromMillis(t).toFormat(s);
                    return r.a.createElement(r.a.Fragment, null, a, r.a.createElement("br", null), n)
                },
                m = function(e) {
                    var t = i(e.dateTime.split(" "), 2),
                        a = t[0],
                        n = t[1];
                    return r.a.createElement(r.a.Fragment, null, a, r.a.createElement("br", null), n)
                }
        },
        1988: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(214),
                i = a(139);
            t.a = function(e) {
                var t = e.isSearched,
                    a = e.type,
                    n = Object(i.a)().t;
                if (t) return r.a.createElement("div", {
                    className: "list_empty"
                }, r.a.createElement("i", {
                    className: "ico_empty_search"
                }), r.a.createElement("p", null, n("audit.list.noResults")));
                var c = n("audit.list.noResults_desc1");
                return "mail" === a ? c = n("audit.list.noResults_desc2") : "drive" === a && (c = n("audit.list.noResults_desc3")), r.a.createElement(l.h, {
                    icon: "data",
                    title: n("audit.mon.lbl.listCover3"),
                    desc: c
                })
            }
        },
        1989: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(214),
                i = a(139),
                c = a(1755);
            t.a = function(e) {
                var t = e.count,
                    a = e.onClick,
                    n = Object(i.a)().t;
                return r.a.createElement("div", {
                    className: "lw_td filtered",
                    title: n("audit.listHeader.filteredCount")
                }, function() {
                    switch (t) {
                        case c.b:
                            return null;
                        case "error":
                            return r.a.createElement(l.b, {
                                className: "detail",
                                onClick: a
                            }, "error");
                        case 0:
                            return "".concat(t).concat(n("audit.mon.lbl.total"));
                        default:
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement(l.b, {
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
                l = a(15);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var o = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, l) {
                    function i(e) {
                        try {
                            o(n.next(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function c(e) {
                        try {
                            o(n.throw(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function o(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(i, c)
                    }
                    o((n = n.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = Object(l.e)().data.domainId,
                    a = i(Object(n.useState)(0), 2),
                    c = a[0],
                    s = a[1],
                    u = function(t) {
                        return o(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                            var n, l;
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.next = 2, r.g.getSyncStatus(e, t, {
                                            domainId: t
                                        });
                                    case 2:
                                        n = a.sent, l = n.data, s(l.count);
                                    case 5:
                                    case "end":
                                        return a.stop()
                                }
                            }), a)
                        })))
                    };
                return Object(n.useEffect)((function() {
                    u(t)
                }), []), {
                    activeCount: c,
                    loadActiveCount: u
                }
            }
        },
        1991: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a(140),
                l = a(1728),
                i = a(15),
                c = a(1755);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return s(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? s(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var u = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function i(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(n.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        o((n = n.apply(e, t || [])).next())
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
                    return -1 === e || void 0 === e ? "error" : e >= c.c ? "99999+" : e
                };
            t.a = function(e, t) {
                var a = Object(i.e)().data,
                    s = a.domainId,
                    p = a.timezone,
                    f = o(Object(n.useState)(), 2),
                    v = f[0],
                    y = f[1],
                    b = function(t, a) {
                        return u(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var i, c, o;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return i = {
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
                                            timezone: p
                                        }, c = Object.assign({}, a.rl ? {
                                            rl: a.rl
                                        } : {}), n.next = 4, l.g.getRuleFilteredCount(e, a.domainId, i, c).then((function(e) {
                                            return e.data.result
                                        })).catch((function() {
                                            return {}
                                        }));
                                    case 4:
                                        o = n.sent, y(Object.assign(Object.assign({}, t), {
                                            rules: t.rules.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    filteredCount: d(o[e.countId])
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
                    h = function(a) {
                        return u(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var r, i, o, s, u;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return r = a.domainId, i = m(a, ["domainId"]), n.next = 3, l.g.getRules(e, r, i);
                                    case 3:
                                        return o = n.sent, s = o.data.items.map(t), u = {
                                            rules: s.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    domainId: r,
                                                    filteredCount: c.b
                                                })
                                            })),
                                            rulesTotal: o.data.totalCount,
                                            totalPages: o.data.totalPages
                                        }, y(u), n.abrupt("return", u);
                                    case 8:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    },
                    E = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                            domainId: s
                        };
                        return u(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, h(e);
                                    case 2:
                                        return a = t.sent, t.next = 5, b(a, e);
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
                    data: v,
                    reloadData: E
                }
            }
        },
        2161: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(21),
                i = a.n(l),
                c = a(139),
                o = a(1700),
                s = a(1745);
            t.a = function(e) {
                var t = e.useAlarm,
                    a = e.alarmNotiTerm,
                    n = e.alarmList,
                    l = e.maxAlarmCount,
                    u = e.useMailAlarm,
                    m = e.useMessageAlarm,
                    d = e.readonly,
                    p = e.onChange,
                    f = e.onChangeAlarmList,
                    v = Object(c.a)().t;
                return r.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, v("audit.mon.layer.form.activeNoti")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "toggle01",
                    name: "useAlarm",
                    checked: t,
                    onChange: p,
                    disabled: d
                }), r.a.createElement("label", {
                    htmlFor: "toggle01"
                }, "toggle button")))), t && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "lw_tr has_input"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, v("audit.mon.layer.form.notiTerm")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_period_mail",
                    className: i()("lw_selectbox_label", {
                        disabled: d
                    })
                }, function(e) {
                    switch (e) {
                        case "1":
                            return v("audit.mon.layer.report.everyHour");
                        case "6":
                            return v("audit.mon.layer.report.every6Hours");
                        default:
                            return v("audit.mon.layer.report.everyHour")
                    }
                }(a)), r.a.createElement("select", {
                    id: "selectbox_period_mail",
                    className: "lw_selectbox_source",
                    name: "alarmNotiTerm",
                    value: a,
                    onChange: p,
                    disabled: d
                }, r.a.createElement("option", {
                    value: "1"
                }, v("audit.mon.layer.report.everyHour")), r.a.createElement("option", {
                    value: "6"
                }, v("audit.mon.layer.report.every6Hours")))))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, v("audit.mon.layer.detail.receiver"), r.a.createElement(o.d, {
                    useCloseButton: !0
                }, v("audit.mon.layer.form.desc4"))), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement(s.c, {
                    data: n,
                    onChangeData: f,
                    options: {
                        max: l,
                        withGroup: !0,
                        withOrgUnit: !0
                    },
                    disabled: d
                }))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, v("audit.monitoring.rule.notiMethod")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check10",
                    name: "useMailAlarm",
                    checked: u,
                    onChange: p,
                    disabled: d
                }), r.a.createElement("label", {
                    htmlFor: "check10"
                }, v("audit.monitoring.rule.notiByMail"))), r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check11",
                    name: "useMessageAlarm",
                    checked: m,
                    onChange: p,
                    disabled: d
                }), r.a.createElement("label", {
                    htmlFor: "check11"
                }, v("audit.monitoring.rule.notiByMessage")))))))
            }
        },
        2164: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(1691);
            t.a = [{
                label: r.a.createElement(l.a, null, (function(e) {
                    return e("audit.mon.lbl.manageRule")
                })),
                link: "/monitoring/outgoing-mail/rules"
            }, {
                label: r.a.createElement(l.a, null, (function(e) {
                    return e("audit.mon.lbl.monitoring")
                })),
                link: "/monitoring/outgoing-mail/logs"
            }]
        },
        2580: function(e, t, a) {
            "use strict";
            a.r(t);
            var n, r, l, i, c, o, s, u, m, d, p, f, v, y, b, h = a(0),
                E = a.n(h),
                g = a(214),
                A = a(21),
                N = a.n(A),
                T = a(7),
                _ = a.n(T),
                C = a(139),
                O = a(143),
                w = a(1728),
                R = a(1715),
                S = a(44),
                k = a(15),
                j = a(1693),
                D = a(1727),
                I = a(1750),
                x = a(1700),
                P = a(1759),
                L = a(37),
                M = a(1780),
                U = a(1988),
                F = a(1989),
                V = a(1755),
                Y = a(1943),
                H = a(1745),
                B = a(1990),
                G = a(1991),
                J = a(31),
                W = a(1698),
                X = a(1692),
                $ = a(1726);
            ! function(e) {
                e.ALL = "A", e.INTERNAL = "I", e.EXTERNAL = "E"
            }(n || (n = {})),
            function(e) {
                e.EACH = "each", e.EVERY = "every", e.SECURITY_GROUP = "securityGroup"
            }(r || (r = {})),
            function(e) {
                e.SUBJECT_AND_BODY = "X", e.SUBJECT = "H", e.BODY = "B", e.ATTACHMENT_NAME = "A", e.URL = "U"
            }(l || (l = {})),
            function(e) {
                e.SUBJECT_AND_BODY = "X", e.SUBJECT = "S", e.BODY = "B", e.ATTACHMENT_NAME = "N"
            }(i || (i = {})),
            function(e) {
                e.HEADER = "Z", e.ATTACHMENT = "F", e.COUNT = "C", e.SECURITY_GROUP = "P"
            }(c || (c = {})),
            function(e) {
                e.SENDER = "F", e.RECEIVER = "T"
            }(o || (o = {})),
            function(e) {
                e.DISCARD = "D", e.MODIFY = "M", e.APPROVE = "A", e.NONE = "N"
            }(s || (s = {})),
            function(e) {
                e.ADD = "R", e.LEADER = "L"
            }(u || (u = {})),
            function(e) {
                e.DELETE = "D", e.ENCRYPT = "E"
            }(m || (m = {})),
            function(e) {
                e.ATTACH = "T", e.EVERY = "I"
            }(d || (d = {})),
            function(e) {
                e.LEADER = "L", e.MANUAL = "M", e.ACTIVE = "Y", e.DEACTIVE = "N"
            }(p || (p = {})),
            function(e) {
                e.MAIL = "N", e.MESSAGE = "G", e.NOTI_TERM = "P"
            }(f || (f = {})),
            function(e) {
                e.NORMAL = "G"
            }(v || (v = {})),
            function(e) {
                e.MAIN = "M", e.SUB = "S", e.ABSENT = "A", e.NOTICE = "N"
            }(y || (y = {})),
            function(e) {
                e.DISCARD = "S", e.APPROVE = "A"
            }(b || (b = {}));
            var K = function e() {
                    ! function(e, t) {
                        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                    }(this, e), this.title = "", this.targetDomainIds = [], this.isTenantRule = !1, this.checkInternal = !1, this.checkExternal = !0, this.senderPatternType = r.EACH, this.senderList = [], this.receiverList = [], this.receiverCount = "", this.contentsType = l.SUBJECT_AND_BODY, this.actionType = s.DISCARD, this.receiverActionType = u.LEADER, this.attachActionType = m.ENCRYPT, this.contentsValue = "", this.contentsUrlValue = "", this.additionalReceiverList = [], this.attachMailTitle = "", this.everyMailTitle = "", this.useDiscardActionAlarm = !1, this.useReceiverPattern = !1, this.receiverPatternType = o.RECEIVER, this.useSenderPattern = !1, this.useContentsPattern = !1, this.useContentsCase = !1, this.useAttachPattern = !1, this.useAttachAction = !1, this.useReceiverAction = !1, this.useTitleAction = !1, this.titleActionType = d.ATTACH, this.useAlarmLeaderApprove = !1, this.useAlarmManualApprove = !1, this.sendWithoutApprovalIfAbsent = !1, this.discardAlarmValue = "", this.approveType = p.LEADER, this.absentApproverDeputy = "", this.approver = "", this.approverDeputy = "", this.subApproverDeputy = "", this.approveLeaderSub = "N", this.alarmList = [], this.useAlarm = !1, this.alarmNotiTerm = "", this.useMailAlarm = !1, this.useMessageAlarm = !0
                },
                q = function(e) {
                    var t = e.actionType,
                        a = e.readonly,
                        n = e.onChange,
                        r = Object(C.a)().t;
                    return E.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, r("audit.mon.layer.form.setAction")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement($.g, {
                        name: "actionType",
                        value: t,
                        onChange: n,
                        options: [{
                            label: r("audit.mon.form.action.​​blockSending"),
                            value: s.DISCARD
                        }, {
                            label: r("audit.mon.form.action.​​modify"),
                            value: s.MODIFY
                        }, {
                            label: r("audit.mon.form.action.​​accept"),
                            value: s.APPROVE
                        }, {
                            label: r("audit.mon.form.action.​​noAction"),
                            value: s.NONE
                        }],
                        disabled: a
                    }), t === s.DISCARD && E.a.createElement("p", {
                        className: "lw_note"
                    }, r("audit.mon.layer.form.block.sent.desc")), t === s.MODIFY && E.a.createElement("ul", {
                        className: "lw_note_list"
                    }, E.a.createElement("li", null, r("audit.mon.layer.form.modify.sent.desc1")), E.a.createElement("li", null, r("audit.mon.layer.form.modify.sent.desc2"))), t === s.APPROVE && E.a.createElement("p", {
                        className: "lw_note"
                    }, r("audit.mon.layer.form.approve.desc")), t === s.NONE && E.a.createElement("ul", {
                        className: "lw_note_list"
                    }, E.a.createElement(X.a, {
                        i18nKey: "audit.mon.layer.form.noAction.sent.desc",
                        components: [E.a.createElement("li", {
                            key: "0"
                        })]
                    }))))
                },
                z = a(2161),
                Q = function(e) {
                    var t = e.approveType,
                        a = e.approveLeaderSub,
                        n = e.approver,
                        r = e.approverDeputy,
                        l = e.absentApproverDeputy,
                        i = e.subApproverDeputy,
                        c = e.useAlarmLeaderApprove,
                        o = e.useAlarmManualApprove,
                        s = e.sendWithoutApprovalIfAbsent,
                        u = e.readonly,
                        m = e.onChange,
                        d = e.onChangeApprover,
                        f = e.onChangeApproverDeputy,
                        v = e.onChangeSubApproverDeputy,
                        y = e.onChangeAbsentApproverDeputy,
                        b = Object(C.a)().t;
                    return E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, b("audit.mon.layer.form.approver")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("div", {
                        className: "box"
                    }, E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio09",
                        name: "approveType",
                        value: p.LEADER,
                        checked: t === p.LEADER,
                        onChange: m,
                        disabled: u
                    }), E.a.createElement("label", {
                        htmlFor: "radio09"
                    }, b("audit.mon.layer.form.approveByLeader.title")), E.a.createElement(x.d, {
                        useCloseButton: !0
                    }, b("audit.mon.layer.form.approveByLeader.desc"))), t === p.LEADER && E.a.createElement("div", {
                        className: "indent"
                    }, E.a.createElement("p", null, b("audit.mon.layer.form.ifnotexist.desc")), E.a.createElement("div", {
                        className: "sub_box"
                    }, E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio10",
                        name: "approveLeaderSub",
                        value: "N",
                        checked: "N" === a,
                        onChange: m,
                        disabled: u
                    }), E.a.createElement("label", {
                        htmlFor: "radio10"
                    }, b("audit.mon.layer.form.approveByLeader.ifNotExist.pass"))), E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio11",
                        name: "approveLeaderSub",
                        value: "Y",
                        checked: "Y" === a,
                        onChange: m,
                        disabled: u
                    }), E.a.createElement("label", {
                        htmlFor: "radio11"
                    }, b("audit.mon.layer.form.approveByLeader.ifNotExist.substitute"))), "Y" === a && E.a.createElement("div", {
                        className: "indent"
                    }, E.a.createElement("span", {
                        className: "tit"
                    }, b("audit.mon.layer.form.approver")), E.a.createElement("div", {
                        className: "input_wrap"
                    }, E.a.createElement(H.a, {
                        data: r,
                        onChangeData: f,
                        options: {
                            max: 1
                        },
                        disabled: u
                    })), E.a.createElement("span", {
                        className: "tit"
                    }, b("audit.mon.layer.form.subapprover")), E.a.createElement("div", {
                        className: "input_wrap"
                    }, E.a.createElement(H.a, {
                        data: i,
                        onChangeData: v,
                        options: {
                            max: 1
                        },
                        disabled: u
                    })))), E.a.createElement("p", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check13",
                        name: "useAlarmLeaderApprove",
                        checked: c,
                        onChange: m,
                        disabled: u
                    }), E.a.createElement("label", {
                        htmlFor: "check13"
                    }, b("audit.mon.layer.form.desc7"))))), E.a.createElement("div", {
                        className: "box"
                    }, E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio12",
                        name: "approveType",
                        value: p.MANUAL,
                        checked: t === p.MANUAL,
                        onChange: m,
                        disabled: u
                    }), E.a.createElement("label", {
                        htmlFor: "radio12"
                    }, b("audit.mon.layer.form.enterApprover")), E.a.createElement(x.d, {
                        useCloseButton: !0
                    }, b("audit.mon.layer.form.desc6"))), t === p.MANUAL && E.a.createElement("div", {
                        className: "indent"
                    }, E.a.createElement("div", {
                        className: "sub_box"
                    }, E.a.createElement("span", {
                        className: "tit"
                    }, b("audit.mon.layer.form.approver")), E.a.createElement("div", {
                        className: "input_wrap"
                    }, E.a.createElement(H.a, {
                        data: n,
                        onChangeData: d,
                        options: {
                            max: 1
                        },
                        disabled: u
                    })), E.a.createElement("span", {
                        className: "tit"
                    }, b("audit.mon.layer.form.subapprover")), E.a.createElement("div", {
                        className: "input_wrap"
                    }, E.a.createElement(H.a, {
                        data: l,
                        onChangeData: y,
                        options: {
                            max: 1
                        },
                        disabled: u
                    }))), E.a.createElement("p", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check14",
                        name: "sendWithoutApprovalIfAbsent",
                        checked: s,
                        onChange: m,
                        disabled: u
                    }), E.a.createElement("label", {
                        htmlFor: "check14"
                    }, b("mon.sendmail.set.approvedperson.ifAbsent")), E.a.createElement(x.d, {
                        useCloseButton: !0
                    }, b("mon.sendmail.layer.approvedperson.ifAbsent.desc"))), E.a.createElement("p", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check15",
                        name: "useAlarmManualApprove",
                        checked: o,
                        onChange: m,
                        disabled: u
                    }), E.a.createElement("label", {
                        htmlFor: "check15"
                    }, b("audit.mon.layer.form.desc7")))))))
                },
                Z = function(e) {
                    var t = e.useAttachPattern,
                        a = e.readonly,
                        n = e.onChange,
                        r = Object(C.a)().t;
                    return E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, r("audit.monitoring.mail.rule.attachment_file")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_attach",
                        name: "useAttachPattern",
                        checked: t,
                        onChange: n,
                        disabled: a
                    }), E.a.createElement("label", {
                        htmlFor: "check_attach"
                    }, r("mon.form.action.attach_file.Include")))))
                },
                ee = function(e) {
                    var t = e.useContentsPattern,
                        a = e.contentsType,
                        n = e.contentsValue,
                        r = e.contentsUrlValue,
                        i = e.useContentsCase,
                        c = e.readonly,
                        o = e.onChangeSelect,
                        s = e.onChangeInput,
                        u = Object(C.a)().t;
                    return E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, u("audit.mon.layer.form.contentsFilter")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_contents",
                        name: "useContentsPattern",
                        checked: t,
                        onChange: s,
                        disabled: c
                    }), E.a.createElement("label", {
                        htmlFor: "check_contents"
                    }, u("audit.mon.layer.form.config"))), t && E.a.createElement("div", {
                        className: "settings"
                    }, E.a.createElement("span", {
                        className: "tit"
                    }, u("audit.mon.layer.form.contents"), E.a.createElement(x.d, {
                        useCloseButton: !0
                    }, u("audit.mon.layer.form.contentsFilterDesc"))), E.a.createElement("div", {
                        className: "input_wrap"
                    }, E.a.createElement($.g, {
                        name: "contentsType",
                        value: a,
                        onChange: o,
                        options: [{
                            label: u("audit.mon.layer.form.contentsFilter_title_content"),
                            value: l.SUBJECT_AND_BODY
                        }, {
                            label: u("audit.mon.layer.form.contentsFilter_title"),
                            value: l.SUBJECT
                        }, {
                            label: u("audit.mon.layer.form.contentsFilter_content"),
                            value: l.BODY
                        }, {
                            label: u("audit.mon.layer.form.attachment"),
                            value: l.ATTACHMENT_NAME
                        }],
                        disabled: c
                    }), E.a.createElement("div", {
                        className: "input_box"
                    }, E.a.createElement("label", {
                        htmlFor: "inp02",
                        className: "blind"
                    }, u("audit.mon.layer.form.accessibility.contentsText")), E.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        id: "inp02",
                        placeholder: u("audit.mon.layer.form.desc12"),
                        name: "contentsValue",
                        value: n,
                        onChange: s,
                        disabled: c
                    }))), E.a.createElement("span", {
                        className: "check_cover case_option"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_cap",
                        name: "useContentsCase",
                        checked: i,
                        onChange: s,
                        disabled: c
                    }), E.a.createElement("label", {
                        htmlFor: "check_cap"
                    }, u("audit.mon.layer.form.useCase"))), E.a.createElement("span", {
                        className: "tit"
                    }, "URL"), E.a.createElement("div", {
                        className: "input_box"
                    }, E.a.createElement("label", {
                        htmlFor: "inp03",
                        className: "blind"
                    }, "URL"), E.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        id: "inp03",
                        placeholder: u("audit.mon.layer.form.desc13"),
                        name: "contentsUrlValue",
                        value: r,
                        onChange: s,
                        disabled: c
                    })))))
                },
                te = function(e) {
                    var t = e.useDiscardActionAlarm,
                        a = e.discardAlarmValue,
                        n = e.readonly,
                        r = e.onChange,
                        l = Object(C.a)().t;
                    return E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, l("audit.mon.layer.form.sendBlockAlert")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check08",
                        name: "useDiscardActionAlarm",
                        checked: t,
                        onChange: r,
                        disabled: n
                    }), E.a.createElement("label", {
                        htmlFor: "check08"
                    }, l("audit.mon.layer.form.config"))), t && E.a.createElement("div", {
                        className: "settings"
                    }, E.a.createElement("div", {
                        className: "text_wrap"
                    }, E.a.createElement("textarea", {
                        cols: 30,
                        rows: 10,
                        name: "discardAlarmValue",
                        value: a,
                        onChange: r,
                        placeholder: l("audit.mon.layer.form.sendBlockAlertMsg"),
                        disabled: n
                    })))))
                },
                ae = function(e) {
                    var t = e.useReceiverAction,
                        a = e.receiverActionType,
                        n = e.additionalReceiverList,
                        r = e.maxAdditionalReceiver,
                        l = e.useAttachAction,
                        i = e.attachActionType,
                        c = e.useTitleAction,
                        o = e.titleActionType,
                        s = e.attachMailTitle,
                        p = e.everyMailTitle,
                        f = e.readonly,
                        v = e.onChange,
                        y = e.onChangeReceiverList,
                        b = Object(C.a)().t;
                    return E.a.createElement(E.a.Fragment, null, E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, b("audit.mon.layer.form.receiver2")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_receiverAction",
                        name: "useReceiverAction",
                        checked: t,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "check_receiverAction"
                    }, b("audit.mon.layer.form.config"))), t && E.a.createElement("div", {
                        className: "settings"
                    }, E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio03",
                        name: "receiverActionType",
                        value: u.LEADER,
                        checked: a === u.LEADER,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "radio03"
                    }, b("audit.mon.layer.form.addLeaderToReceiver.title")), E.a.createElement(x.d, {
                        useCloseButton: !0
                    }, b("audit.mon.layer.form.addLeaderToReceiver.desc"))), E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "receiverActionAdd",
                        name: "receiverActionType",
                        value: u.ADD,
                        checked: a === u.ADD,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "receiverActionAdd"
                    }, b("audit.mon.layer.form.enterReceiver")), E.a.createElement(x.d, {
                        useCloseButton: !0
                    }, b("audit.mon.layer.form.desc4"))), a === u.ADD && E.a.createElement(H.c, {
                        data: n,
                        onChangeData: y,
                        className: "indent",
                        options: {
                            max: r,
                            withGroup: !0,
                            withOrgUnit: !0
                        },
                        disabled: f
                    })))), E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, b("audit.monitoring.mail.rules.form.change_attachment")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "useAttachAction",
                        name: "useAttachAction",
                        checked: l,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "useAttachAction"
                    }, b("audit.mon.layer.form.config"))), l && E.a.createElement("div", {
                        className: "settings"
                    }, E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio05",
                        name: "attachActionType",
                        value: m.ENCRYPT,
                        checked: i === m.ENCRYPT,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "radio05"
                    }, b("audit.monitoring.mail.rules.form.encrypt_attachment")), E.a.createElement(x.d, {
                        useCloseButton: !0
                    }, b("audit.monitoring.mail.rules.form.encrypt_attachment_desc"))), E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio06",
                        name: "attachActionType",
                        value: m.DELETE,
                        checked: i === m.DELETE,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "radio06"
                    }, b("audit.monitoring.mail.rules.form.delete_attachment")))))), E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, b("audit.monitoring.mail.rules.form.insertText")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check09",
                        name: "useTitleAction",
                        checked: c,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "check09"
                    }, b("audit.mon.layer.form.config"))), c && E.a.createElement("div", {
                        className: "settings"
                    }, E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "titleActionAttach",
                        name: "titleActionType",
                        value: d.ATTACH,
                        checked: o === d.ATTACH,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "titleActionAttach"
                    }, b("audit.monitoring.mail.rules.form.hasAttach"))), o === d.ATTACH && E.a.createElement("div", {
                        className: "input_box indent"
                    }, E.a.createElement("label", {
                        htmlFor: "inp04",
                        className: "blind"
                    }, b("audit.mon.layer.form.accessibility.title")), E.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        id: "inp04",
                        name: "attachMailTitle",
                        value: s,
                        onChange: v,
                        placeholder: b("audit.mon.layer.form.desc11"),
                        disabled: f
                    })), E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio04",
                        name: "titleActionType",
                        value: d.EVERY,
                        checked: o === d.EVERY,
                        onChange: v,
                        disabled: f
                    }), E.a.createElement("label", {
                        htmlFor: "radio04"
                    }, b("audit.monitoring.mail.rules.form.always"))), o === d.EVERY && E.a.createElement("div", {
                        className: "input_box indent"
                    }, E.a.createElement("label", {
                        htmlFor: "inp05",
                        className: "blind"
                    }, b("audit.mon.layer.form.accessibility.title")), E.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        id: "inp05",
                        name: "everyMailTitle",
                        value: p,
                        onChange: v,
                        placeholder: b("audit.mon.layer.form.desc11"),
                        disabled: f
                    }))))))
                },
                ne = function(e) {
                    var t = e.checkInternal,
                        a = e.checkExternal,
                        r = e.readOnly,
                        l = e.onChange,
                        i = Object(C.a)().t;
                    return E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, i("audit.mon.layer.form.outMail.lbl"), E.a.createElement(x.d, null, i("audit.mon.layer.form.outMail.tooltip"))), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_internal",
                        name: "checkInternal",
                        checked: t,
                        value: n.INTERNAL,
                        onChange: l,
                        disabled: r
                    }), E.a.createElement("label", {
                        htmlFor: "check_internal"
                    }, i("audit.mon.layer.form.internalOut"))), E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_external",
                        name: "checkExternal",
                        value: n.EXTERNAL,
                        onChange: l,
                        checked: a,
                        disabled: r
                    }), E.a.createElement("label", {
                        htmlFor: "check_external"
                    }, i("audit.mon.layer.form.externalOut")))))
                },
                re = function(e) {
                    var t = e.useReceiverPattern,
                        a = e.receiverPatternType,
                        n = e.receiverList,
                        r = e.receiverCount,
                        l = e.invalidCountMessage,
                        i = e.readonly,
                        s = e.onChange,
                        u = e.onChagneReceiverList,
                        m = e.onBlurReceiverCount,
                        d = Object(C.a)().t,
                        p = !!l,
                        f = a === o.RECEIVER,
                        v = a === c.COUNT;
                    return E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, d("audit.mon.layer.form.receiver")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_receiver",
                        name: "useReceiverPattern",
                        checked: t,
                        onChange: s,
                        disabled: i
                    }), E.a.createElement("label", {
                        htmlFor: "check_receiver"
                    }, d("audit.mon.layer.form.config"))), t && E.a.createElement(E.a.Fragment, null, E.a.createElement("div", {
                        className: "settings"
                    }, E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio_receiver_email",
                        name: "receiverPatternType",
                        checked: f,
                        value: o.RECEIVER,
                        onChange: s,
                        disabled: i
                    }), E.a.createElement("label", {
                        htmlFor: "radio_receiver_email"
                    }, d("audit.mon.layer.form.enterMailAddressOrDomain"))), f && E.a.createElement(H.b, {
                        data: n,
                        className: "indent",
                        onChangeData: u,
                        disabled: i
                    })), E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio_receiver_count",
                        name: "receiverPatternType",
                        checked: v,
                        value: c.COUNT,
                        onChange: s,
                        disabled: i
                    }), E.a.createElement("label", {
                        htmlFor: "radio_receiver_count"
                    }, d("audit.mon.layer.form.recipientNum.opn")), E.a.createElement(x.d, null, d("audit.mon.layer.form.recipientNum.tooltip"))), v && E.a.createElement("div", {
                        className: "indent"
                    }, E.a.createElement("span", {
                        className: "tit"
                    }, d("audit.mon.layer.form.recipientNum.lbl")), E.a.createElement("div", {
                        className: "input_box"
                    }, E.a.createElement("label", {
                        htmlFor: "input_receiver_count",
                        className: "blind"
                    }, d("audit.mon.layer.form.recipientNum.lbl")), E.a.createElement("input", {
                        type: "text",
                        className: N()("lw_input", {
                            invalid: p
                        }),
                        id: "input_receiver_count",
                        placeholder: d("audit.mon.layer.form.recipientNum.placeholder"),
                        name: "receiverCount",
                        value: r,
                        onBlur: m,
                        onChange: s,
                        disabled: i
                    }), p && E.a.createElement("span", {
                        className: "msg"
                    }, l))))))
                },
                le = function(e) {
                    var t = e.useSenderPattern,
                        a = e.senderPatternType,
                        n = e.securityGroupId,
                        l = e.senderList,
                        i = e.maxSenderCount,
                        c = e.targetDomainIds,
                        o = e.readOnly,
                        s = e.onChange,
                        u = e.onChangeSenderList,
                        m = e.onChangeSecurityGroup,
                        d = Object(C.a)().t,
                        p = a === r.EACH;
                    return E.a.createElement("div", {
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_th"
                    }, d("audit.mon.layer.form.sender")), E.a.createElement("div", {
                        className: "lw_td"
                    }, E.a.createElement("span", {
                        className: "check_cover"
                    }, E.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_sender",
                        name: "useSenderPattern",
                        checked: t,
                        onChange: s,
                        disabled: o
                    }), E.a.createElement("label", {
                        htmlFor: "check_sender"
                    }, d("audit.mon.layer.form.config"))), t && E.a.createElement("div", {
                        className: "settings"
                    }, E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "senderPatternEach",
                        name: "senderPatternType",
                        onChange: s,
                        checked: p,
                        value: r.EACH,
                        disabled: o
                    }), E.a.createElement("label", {
                        htmlFor: "senderPatternEach"
                    }, d("audit.mon.layer.form.selectmmbrs")), E.a.createElement(x.d, {
                        useCloseButton: !0
                    }, "".concat(d("audit.mon.layer.form.desc19"), " ").concat(d("audit.mon.layer.form.desc3")))), p && E.a.createElement(H.c, {
                        data: l,
                        onChangeData: u,
                        options: {
                            max: i
                        },
                        disabled: o
                    }), E.a.createElement(H.f, {
                        useSecurityGroup: a === r.SECURITY_GROUP,
                        securityGroupId: n,
                        targetDomainIds: c,
                        disabled: o,
                        guideUrl: "/adm-mtrmlsend-tt",
                        onChange: m
                    }), E.a.createElement("span", {
                        className: "radio_cover"
                    }, E.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "radio02",
                        name: "senderPatternType",
                        onChange: s,
                        value: r.EVERY,
                        checked: a === r.EVERY,
                        disabled: o
                    }), E.a.createElement("label", {
                        htmlFor: "radio02"
                    }, d("audit.mon.layer.form.allmmbrs"))))))
                },
                ie = function(e) {
                    switch (e) {
                        case l.SUBJECT_AND_BODY:
                            return i.SUBJECT_AND_BODY;
                        case l.SUBJECT:
                            return i.SUBJECT;
                        case l.BODY:
                        case l.URL:
                            return i.BODY;
                        case l.ATTACHMENT_NAME:
                            return i.ATTACHMENT_NAME;
                        default:
                            return
                    }
                };

            function ce(e) {
                return (ce = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function oe(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ce(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != ce(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ce(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function se(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ue(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ue(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ue(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var me = function(e) {
                var t = new K;
                return e ? (t.actionType = e.actionType, t.checkExternal = e.rangeType === n.ALL || e.rangeType === n.EXTERNAL, t.checkInternal = e.rangeType === n.ALL || e.rangeType === n.INTERNAL, t.title = e.title, t.targetDomainIds = e.targetDomainIds, t.useMessageAlarm = !1, t.isTenantRule = !!e.targetTenantId, e.patterns.forEach((function(e) {
                    e.class === c.HEADER && e.subClass === o.SENDER && (e.value && t.senderList.push(e.value.toString()), t.useSenderPattern = !0, t.senderPatternType = e.value ? r.EACH : r.EVERY), e.class === c.HEADER && e.subClass === o.RECEIVER && (t.receiverList.push(e.value.toString()), t.receiverPatternType = o.RECEIVER, t.useReceiverPattern = !0), e.class === c.COUNT && (t.receiverCount = e.value.toString(), t.receiverPatternType = c.COUNT, t.useReceiverPattern = !0), e.class === c.ATTACHMENT && (t.useAttachPattern = e.subClass === v.NORMAL), e.class === c.SECURITY_GROUP && e.subClass === o.SENDER && (t.useSenderPattern = !0, t.senderPatternType = r.SECURITY_GROUP, t.securityGroupId = Number(e.value)), e.class !== l.SUBJECT_AND_BODY && e.class !== l.SUBJECT && e.class !== l.BODY && e.class !== l.ATTACHMENT_NAME || (t.useContentsPattern = !0, t.contentsValue = e.value.toString(), t.contentsType = e.class, t.useContentsCase = "Y" === e.caseUse), e.class === l.URL && e.subClass === ie(l.URL) && (t.useContentsPattern = !0, t.contentsUrlValue = e.value.toString())
                })), e.subactions.forEach((function(a) {
                    if (a.type !== f.MAIL && a.type !== f.MESSAGE || (t.useAlarm = !0, t.alarmList = a.value.split(",")), a.type === f.NOTI_TERM && (t.alarmNotiTerm = a.value), a.type === f.MAIL && (t.useMailAlarm = !0), a.type === f.MESSAGE && (t.useMessageAlarm = !0), e.actionType === s.DISCARD && a.type === b.DISCARD && (t.useDiscardActionAlarm = !0, t.discardAlarmValue = a.value), e.actionType === s.MODIFY && (a.type === u.ADD && (t.useReceiverAction = !0, a.value === u.LEADER ? t.receiverActionType = u.LEADER : (t.receiverActionType = u.ADD, t.additionalReceiverList = a.value.split(","))), a.type !== m.DELETE && a.type !== m.ENCRYPT || (t.useAttachAction = !0, t.attachActionType = a.type), a.type !== d.ATTACH && a.type !== d.EVERY || (t.useTitleAction = !0, t.titleActionType = a.type), a.type === d.ATTACH && (t.attachMailTitle = a.value), a.type === d.EVERY && (t.everyMailTitle = a.value)), e.actionType === s.APPROVE && a.type === b.APPROVE) {
                        var n = a.value.split(" ").reduce((function(e, t) {
                                var a = se(t.split(":"), 2),
                                    n = a[0],
                                    r = a[1];
                                return Object.assign(Object.assign({}, e), oe({}, n, r))
                            }), {}),
                            r = se((n.S || "").split(","), 2),
                            l = r[0],
                            i = void 0 === l ? "" : l,
                            c = r[1],
                            o = void 0 === c ? "" : c;
                        t.approveType = n.M === p.LEADER ? n.M : p.MANUAL, t.approveType === p.LEADER ? (t.approveLeaderSub = n.S ? "Y" : "N", t.approverDeputy = i, t.subApproverDeputy = o, t.useAlarmLeaderApprove = "Y" === n.N) : (t.approver = n.M || "", t.absentApproverDeputy = n.S || "", t.useAlarmManualApprove = "Y" === n.N, t.sendWithoutApprovalIfAbsent = "Y" === n.P)
                    }
                })), t) : t
            };

            function de(e) {
                return function(e) {
                    if (Array.isArray(e)) return pe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return pe(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? pe(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var fe = function(e) {
                    var t = e.checkExternal && e.checkInternal ? n.ALL : e.checkExternal ? n.EXTERNAL : n.INTERNAL,
                        a = [];
                    e.useReceiverPattern && e.receiverPatternType === o.RECEIVER && e.receiverList.forEach((function(e) {
                        a.push({
                            class: c.HEADER,
                            subClass: o.RECEIVER,
                            value: e
                        })
                    })), e.useReceiverPattern && e.receiverPatternType === c.COUNT && a.push({
                        class: c.COUNT,
                        subClass: o.RECEIVER,
                        value: e.receiverCount
                    }), e.useSenderPattern && e.senderPatternType === r.EACH && e.senderList.forEach((function(e) {
                        a.push({
                            class: c.HEADER,
                            subClass: o.SENDER,
                            value: e
                        })
                    })), e.useSenderPattern && e.senderPatternType === r.EVERY && a.push({
                        class: c.HEADER,
                        subClass: o.SENDER,
                        value: ""
                    }), e.useSenderPattern && e.senderPatternType === r.SECURITY_GROUP && a.push({
                        class: c.SECURITY_GROUP,
                        subClass: o.SENDER,
                        value: e.securityGroupId || ""
                    }), e.useAttachPattern && a.push({
                        class: c.ATTACHMENT,
                        subClass: v.NORMAL,
                        value: "-"
                    }), e.useContentsPattern && e.contentsValue && a.push({
                        class: e.contentsType,
                        subClass: ie(e.contentsType),
                        value: e.contentsValue,
                        caseUse: e.useContentsCase ? "Y" : "N"
                    }), e.useContentsPattern && e.contentsUrlValue && a.push({
                        class: l.URL,
                        subClass: ie(l.URL),
                        value: e.contentsUrlValue,
                        caseUse: "Y"
                    });
                    var i = [];
                    if (e.actionType === s.DISCARD && e.useDiscardActionAlarm && i.push({
                            type: b.DISCARD,
                            value: e.discardAlarmValue
                        }), e.actionType === s.MODIFY && (e.useReceiverAction && i.push({
                            type: u.ADD,
                            value: e.receiverActionType === u.ADD ? e.additionalReceiverList.join(",") : u.LEADER
                        }), e.useTitleAction && i.push({
                            type: e.titleActionType,
                            value: e.titleActionType === d.ATTACH ? e.attachMailTitle : e.everyMailTitle
                        }), e.useAttachAction && i.push({
                            type: e.attachActionType,
                            value: "-"
                        })), e.actionType === s.APPROVE)
                        if (e.approveType === p.LEADER) {
                            var m = "M:".concat(e.approveType).concat("N" === e.approveLeaderSub ? "" : " S:".concat(e.approverDeputy).concat(e.subApproverDeputy ? ",".concat(e.subApproverDeputy) : ""), " N:").concat(e.useAlarmLeaderApprove ? "Y" : "N");
                            i.push({
                                type: b.APPROVE,
                                value: m
                            })
                        } else {
                            var y = ["M:".concat(e.approver), "S:".concat(e.absentApproverDeputy), "N:".concat(e.useAlarmManualApprove ? "Y" : "N")].concat(de(e.sendWithoutApprovalIfAbsent ? ["P:Y"] : []));
                            i.push({
                                type: b.APPROVE,
                                value: y.join(" ")
                            })
                        } if (e.useAlarm) {
                        var h = {
                            value: "".concat(e.alarmNotiTerm || 1),
                            type: f.NOTI_TERM
                        };
                        i.push(h);
                        var E = e.alarmList.join(",");
                        e.useMailAlarm && i.push({
                            type: f.MAIL,
                            value: E
                        }), e.useMessageAlarm && i.push({
                            type: f.MESSAGE,
                            value: E
                        })
                    }
                    return {
                        title: e.title,
                        targetDomainIds: e.targetDomainIds,
                        rangeType: t,
                        actionType: e.actionType,
                        patterns: a,
                        subactions: i
                    }
                },
                ve = a(10),
                ye = function(e, t) {
                    if (!e.title) return ve.a.t("audit.mon.lbl.invalidTitle");
                    if (t && !e.targetDomainIds.length) return ve.a.t("audit.mon.lbl.invalidDomain");
                    if (!(e.useReceiverPattern || e.useSenderPattern || e.useContentsPattern || e.useAttachPattern)) return ve.a.t("audit.mon.lbl.invalidPattern");
                    if (e.useReceiverPattern && e.receiverPatternType === o.RECEIVER && !e.receiverList.length || e.useReceiverPattern && e.receiverPatternType === c.COUNT && !e.receiverCount || e.useSenderPattern && !e.senderPatternType || e.useSenderPattern && e.senderPatternType === r.EACH && !e.senderList.length || e.useSenderPattern && e.senderPatternType === r.SECURITY_GROUP && !e.securityGroupId || e.useContentsPattern && !e.contentsValue && !e.contentsUrlValue) return ve.a.t("audit.mon.lbl.invalidPattern");
                    if (e.actionType === s.MODIFY) {
                        if (!e.useReceiverAction && !e.useAttachAction && !e.useTitleAction) return ve.a.t("audit.mon.lbl.invalidAction2");
                        if (e.useReceiverAction && !e.receiverActionType || e.useReceiverAction && e.receiverActionType === u.ADD && !e.additionalReceiverList.length) return ve.a.t("audit.mon.lbl.invalidAction2");
                        if (e.useAttachAction && !e.attachActionType) return ve.a.t("audit.mon.lbl.invalidAction2");
                        if (e.useTitleAction && !e.titleActionType || e.useTitleAction && e.titleActionType === d.ATTACH && !e.attachMailTitle || e.useTitleAction && e.titleActionType === d.EVERY && !e.everyMailTitle) return ve.a.t("audit.mon.lbl.invalidAction2")
                    }
                    return (e.actionType !== s.APPROVE || e.approveType !== p.LEADER || e.approveLeaderSub !== p.ACTIVE || e.approverDeputy) && (e.actionType !== s.APPROVE || e.approveType !== p.MANUAL || e.approver) ? !e.useAlarm || e.alarmList.length && (e.useMailAlarm || e.useMessageAlarm) ? null : ve.a.t("audit.mon.lbl.invalidAction") : ve.a.t("audit.mon.lbl.invalidAction2")
                };

            function be(e) {
                return (be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function he(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != be(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != be(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == be(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function Ee(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ge(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ge(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ge(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Ae = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, l) {
                    function i(e) {
                        try {
                            o(n.next(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function c(e) {
                        try {
                            o(n.throw(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function o(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(i, c)
                    }
                    o((n = n.apply(e, t || [])).next())
                }))
            };

            function Ne(e) {
                var t = this,
                    a = e.onSave,
                    l = void 0 === a ? _.a.noop : a,
                    i = Object(C.a)().t,
                    o = Object(J.h)(),
                    u = Object(k.e)().data,
                    m = u.isTenantTopManager,
                    d = u.tenantDomainList,
                    p = Object(j.g)(),
                    f = p.params,
                    v = f.newOrRuleId,
                    y = f.domainId,
                    b = f.gid,
                    g = f.logTimestamp,
                    A = p.goToBack,
                    N = "new" === v ? "NEW" : "EDIT",
                    T = "new" !== v && g > 0,
                    O = Ee(Object(h.useState)(new K), 2),
                    R = O[0],
                    D = O[1],
                    I = Ee(Object(h.useState)(""), 2),
                    x = I[0],
                    L = I[1],
                    M = Ee(Object(h.useState)(!1), 2),
                    U = M[0],
                    F = M[1],
                    V = Object(h.useRef)(!0),
                    Y = Object(h.useRef)(R),
                    B = Object(h.useRef)(!1),
                    G = T || !m && 0 === v.indexOf("T"),
                    X = G || !U || !!x,
                    $ = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        V.current = e, A()
                    },
                    ie = function(e) {
                        var t = e.target,
                            a = t.type,
                            n = t.name,
                            r = t.value,
                            l = t.checked,
                            i = ["checkbox"].includes(a);
                        D(Object.assign(Object.assign({}, R), he({}, n, i ? l : r)))
                    };
                Object(h.useEffect)((function() {
                    F(!Object(P.g)(R, Y.current))
                }), [R]);
                Object(h.useEffect)((function() {
                    Ae(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, a, n;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if ("NEW" !== N) {
                                        e.next = 3;
                                        break
                                    }
                                    return Y.current = Object.assign(Object.assign({}, R), {
                                        targetDomainIds: d.map((function(e) {
                                            return parseInt(e.domainId, 10)
                                        })),
                                        isTenantRule: m
                                    }), e.abrupt("return", D(Y.current));
                                case 3:
                                    return e.prev = 3, e.next = 6, w.h.resourceRouting({
                                        type: "domain",
                                        value: y
                                    }).getMonitoringRule({
                                        domainId: y,
                                        ruleId: v,
                                        logTimestamp: g
                                    });
                                case 6:
                                    n = e.sent, Y.current = me(n.data), D(Y.current), B.current = "Y" === n.data.activated, e.next = 21;
                                    break;
                                case 12:
                                    if (e.prev = 12, e.t0 = e.catch(3), (null !== (a = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data) && void 0 !== a ? a : {}).code !== w.a.NOT_EXIST) {
                                        e.next = 20;
                                        break
                                    }
                                    return e.next = 18, Object(P.a)();
                                case 18:
                                    return o.goBack(), e.abrupt("return");
                                case 20:
                                    throw e.t0;
                                case 21:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [3, 12]
                        ])
                    })))
                }), []);
                var ce = function() {
                        return $(!0)
                    },
                    oe = function() {
                        return Ae(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, a, n, r, c, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (n = Object.entries(R).reduce((function(e, t) {
                                                var a = Ee(t, 2),
                                                    n = a[0],
                                                    r = a[1];
                                                return Object.assign(Object.assign({}, e), he({}, n, "string" == typeof r ? r.trim() : r))
                                            }), {}), !(r = ye(n, m))) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", Object(S.c)({
                                            title: r,
                                            type: "alert",
                                            onConfirm: S.c.close
                                        }));
                                    case 4:
                                        if (!B.current) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.next = 7, Object(S.c)((function(e, t) {
                                            return {
                                                type: "confirm",
                                                title: i("audit.monitoring.rules.update_activated.confirm"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 7:
                                        if (e.prev = 7, c = fe(n), "NEW" !== N) {
                                            e.next = 14;
                                            break
                                        }
                                        return e.next = 12, w.h.postMonitoringRule(y, c);
                                    case 12:
                                        e.next = 16;
                                        break;
                                    case 14:
                                        return e.next = 16, w.h.putMonitoringRule(y, Object.assign(Object.assign({}, c), {
                                            ruleId: b
                                        }));
                                    case 16:
                                        Y.current = n, e.next = 25;
                                        break;
                                    case 19:
                                        if (e.prev = 19, e.t0 = e.catch(7), o = null !== (a = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data) && void 0 !== a ? a : {}, o.code !== w.a.MAX_COUNT_OVER) {
                                            e.next = 25;
                                            break
                                        }
                                        return e.next = 25, Object(S.c)((function(e) {
                                            return {
                                                type: "alert",
                                                title: i("audit.mon.sentmail.layer.policynumexceed"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 25:
                                        return e.prev = 25, $(), l("NEW" === N), e.finish(25);
                                    case 29:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [7, 19, 25, 29]
                            ])
                        })))
                    },
                    se = function(e, t) {
                        return function(a) {
                            if (t && a.length > t) return Object(S.c)({
                                title: i("audit.lbl.contact.addressLimit", {
                                    maxLength: t
                                }),
                                type: "alert",
                                onConfirm: S.c.close
                            });
                            D(Object.assign(Object.assign({}, R), he({}, e, a)))
                        }
                    },
                    ue = function(e) {
                        return function(t) {
                            var a = t.target.value;
                            D(Object.assign(Object.assign({}, R), he({}, e, a)))
                        }
                    };
                return _.a.isEmpty(R) ? null : E.a.createElement(j.d, {
                    className: "monitoring",
                    supportsSmallView: !1,
                    title: i(T ? "audit.mon.layer.form.viewInlyrtit" : "NEW" === N ? "audit.mon.layer.form.createRule" : "audit.mon.layer.form.editInlyrtit"),
                    task: !T && E.a.createElement(E.a.Fragment, null, E.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: ce
                    }, i("audit.btn.cancel")), E.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: oe,
                        disabled: X
                    }, i("audit.btn.save"))),
                    onLeave: function(e) {
                        return Ae(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!V.current || !U) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(W.a)();
                                    case 3:
                                        return t.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, E.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, E.a.createElement("div", {
                    className: "lw_tr has_input"
                }, E.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.mon.layer.form.ruleTitle")), E.a.createElement("div", {
                    className: "lw_td"
                }, E.a.createElement("div", {
                    className: "input_box"
                }, E.a.createElement("label", {
                    htmlFor: "rule-".concat(v, "-title"),
                    className: "blind"
                }, i("audit.mon.layer.form.ruleTitle")), E.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "rule-".concat(v, "-title"),
                    name: "title",
                    value: R.title,
                    onChange: ie,
                    disabled: G
                }))))), E.a.createElement("h4", {
                    className: "sub_title"
                }, i("audit.mon.layer.form.condition")), E.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, E.a.createElement(H.d, {
                    selection: R.targetDomainIds,
                    onChangeSelection: function(e) {
                        D(Object.assign(Object.assign({}, R), {
                            targetDomainIds: e,
                            securityGroupId: void 0
                        }))
                    },
                    disabled: G || !R.isTenantRule,
                    useSecurityGroup: R.senderPatternType === r.SECURITY_GROUP,
                    securityGroupId: R.securityGroupId,
                    onErrorConfirmed: function() {
                        D(Object.assign(Object.assign({}, R), {
                            targetDomainIds: [],
                            useSenderPattern: !1,
                            senderPatternType: r.EACH,
                            securityGroupId: void 0
                        }))
                    }
                }), E.a.createElement(ne, {
                    checkInternal: R.checkInternal,
                    checkExternal: R.checkExternal,
                    readOnly: G,
                    onChange: function(e) {
                        var t = e.target,
                            a = t.name,
                            r = t.value,
                            l = t.checked;
                        R.useReceiverPattern && R.receiverPatternType === c.COUNT || (l || r !== n.INTERNAL || R.checkExternal) && (l || r !== n.EXTERNAL || R.checkInternal) && D(Object.assign(Object.assign({}, R), he({}, a, l)))
                    }
                }), E.a.createElement(le, {
                    useSenderPattern: R.useSenderPattern,
                    senderPatternType: R.senderPatternType,
                    securityGroupId: R.securityGroupId,
                    senderList: R.senderList,
                    targetDomainIds: m ? R.targetDomainIds : [y],
                    maxSenderCount: 200,
                    readOnly: G,
                    onChange: ie,
                    onChangeSenderList: se("senderList", 200),
                    onChangeSecurityGroup: function(e) {
                        var t = e.useSecurityGroup,
                            a = e.securityGroupId,
                            n = t ? r.SECURITY_GROUP : R.senderPatternType;
                        D(Object.assign(Object.assign({}, R), {
                            senderPatternType: n,
                            securityGroupId: a
                        }))
                    }
                }), E.a.createElement(re, {
                    useReceiverPattern: R.useReceiverPattern,
                    receiverPatternType: R.receiverPatternType,
                    receiverList: R.receiverList,
                    receiverCount: R.receiverCount,
                    invalidCountMessage: x,
                    readonly: G,
                    onChange: function(e) {
                        var t = e.target,
                            a = t.type,
                            n = t.name,
                            r = t.value,
                            l = t.checked,
                            o = ["checkbox"].includes(a);
                        if ("receiverPatternType" === n && r === c.COUNT || R.receiverPatternType === c.COUNT && "useReceiverPattern" === n && l) return Object(S.c)({
                            title: i("audit.mon.layer.form.recipientNum.alert"),
                            type: "alert",
                            onConfirm: S.c.close
                        }), void D(Object.assign(Object.assign({}, R), he({
                            checkExternal: !0,
                            checkInternal: !0
                        }, n, r)));
                        D(Object.assign(Object.assign({}, R), he({}, n, o ? l : r)))
                    },
                    onChagneReceiverList: se("receiverList"),
                    onBlurReceiverCount: function(e) {
                        var t = e.target.value;
                        if (t.match(/\D/)) L(i("audit.mon.layer.form.recipientNum.helpertxt2"));
                        else {
                            var a = parseInt(t, 10);
                            a <= 0 || a > 1e4 ? L(i("audit.mon.layer.form.recipientNum.helpertxt")) : (L(""), D(Object.assign(Object.assign({}, R), {
                                receiverCount: t
                            })))
                        }
                    }
                }), E.a.createElement(ee, {
                    useContentsPattern: R.useContentsPattern,
                    contentsType: R.contentsType,
                    contentsValue: R.contentsValue,
                    contentsUrlValue: R.contentsUrlValue,
                    useContentsCase: R.useContentsCase,
                    readonly: G,
                    onChangeSelect: ue("contentsType"),
                    onChangeInput: ie
                }), E.a.createElement(Z, {
                    useAttachPattern: R.useAttachPattern,
                    readonly: G,
                    onChange: ie
                })), E.a.createElement("h4", {
                    className: "sub_title"
                }, i("audit.mon.layer.form.setAction")), E.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, E.a.createElement(q, {
                    actionType: R.actionType,
                    readonly: G,
                    onChange: ue("actionType")
                }), R.actionType === s.DISCARD && E.a.createElement(te, {
                    useDiscardActionAlarm: R.useDiscardActionAlarm,
                    discardAlarmValue: R.discardAlarmValue,
                    readonly: G,
                    onChange: ie
                }), R.actionType === s.MODIFY && E.a.createElement(ae, {
                    useReceiverAction: R.useReceiverAction,
                    receiverActionType: R.receiverActionType,
                    additionalReceiverList: R.additionalReceiverList,
                    maxAdditionalReceiver: 5,
                    useAttachAction: R.useAttachAction,
                    attachActionType: R.attachActionType,
                    useTitleAction: R.useTitleAction,
                    titleActionType: R.titleActionType,
                    attachMailTitle: R.attachMailTitle,
                    everyMailTitle: R.everyMailTitle,
                    readonly: G,
                    onChange: ie,
                    onChangeReceiverList: se("additionalReceiverList", 5)
                }), R.actionType === s.APPROVE && E.a.createElement(Q, {
                    approveType: R.approveType,
                    approveLeaderSub: R.approveLeaderSub,
                    approver: R.approver,
                    approverDeputy: R.approverDeputy,
                    subApproverDeputy: R.subApproverDeputy,
                    absentApproverDeputy: R.absentApproverDeputy,
                    useAlarmLeaderApprove: R.useAlarmLeaderApprove,
                    useAlarmManualApprove: R.useAlarmManualApprove,
                    sendWithoutApprovalIfAbsent: R.sendWithoutApprovalIfAbsent,
                    readonly: G,
                    onChange: ie,
                    onChangeApprover: se("approver"),
                    onChangeApproverDeputy: se("approverDeputy"),
                    onChangeSubApproverDeputy: se("subApproverDeputy"),
                    onChangeAbsentApproverDeputy: se("absentApproverDeputy")
                })), E.a.createElement("h4", {
                    className: "sub_title"
                }, i("audit.monitoring.rule.notiToAdmin")), E.a.createElement(z.a, {
                    useAlarm: R.useAlarm,
                    alarmNotiTerm: R.alarmNotiTerm,
                    alarmList: R.alarmList,
                    maxAlarmCount: 5,
                    useMailAlarm: R.useMailAlarm,
                    useMessageAlarm: R.useMessageAlarm,
                    readonly: G,
                    onChange: ie,
                    onChangeAlarmList: se("alarmList", 5)
                }), !T && E.a.createElement("div", {
                    className: "btn_area"
                }, E.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: oe,
                    disabled: X
                }, i("audit.btn.save")), E.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: ce
                }, i("audit.btn.cancel"))))
            }
            var Te = a(2164),
                _e = a(140);

            function Ce(e) {
                return (Ce = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Oe(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function we(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Oe(Object(a), !0).forEach((function(t) {
                        Re(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Oe(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function Re(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ce(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != Ce(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ce(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function Se(e, t, a, n, r, l, i) {
                try {
                    var c = e[l](i),
                        o = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(o) : Promise.resolve(o).then(n, r)
            }

            function ke(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return je(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? je(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function je(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function De() {
                var e = Object(j.g)(),
                    t = e.params.ruleId,
                    a = e.state,
                    n = a.title,
                    r = a.filteredCount,
                    l = a.createdTime,
                    i = a.domainId,
                    c = a.rangeName,
                    o = Object(k.e)().data.tenantId,
                    s = ke(Object(h.useState)({
                        ruleNo: t,
                        rangeName: c,
                        tenantId: o,
                        domainId: i,
                        startDate: _e.DateTime.max(_e.DateTime.local().minus({
                            days: 179
                        }), _e.DateTime.fromMillis(l)).toFormat("yyyyLLdd"),
                        endDate: _e.DateTime.local().toFormat("yyyyLLdd")
                    }), 2),
                    u = s[0],
                    m = s[1],
                    d = ke(Object(h.useState)(null), 2),
                    p = d[0],
                    f = d[1],
                    v = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var a, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, w.g.getLogs("outgoing-mail", we(we({}, t), {}, {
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
                                        }, f(n), e.next = 11;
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
                                var l = e.apply(t, a);

                                function i(e) {
                                    Se(l, n, r, i, c, "next", e)
                                }

                                function c(e) {
                                    Se(l, n, r, i, c, "throw", e)
                                }
                                i(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }();
                Object(h.useEffect)((function() {
                    null !== p && (v(u), N.current.scrollTop = 0)
                }), [u]), Object(h.useEffect)((function() {
                    v(u)
                }), []);
                var y = ke(Object(h.useState)(0), 2),
                    b = y[0],
                    g = y[1],
                    A = 0 === b,
                    N = Object(h.createRef)(),
                    T = Object(C.a)().t;
                return E.a.createElement(j.d, {
                    className: "monitoring fix_layout",
                    title: T("audit.mon.layer.filtered.lyrtit")
                }, E.a.createElement("div", {
                    className: "tb_wrap"
                }, E.a.createElement("div", {
                    className: "tb_info_area"
                }, E.a.createElement("div", {
                    className: "search"
                }, E.a.createElement("div", {
                    className: "task"
                }, E.a.createElement("p", {
                    className: "info"
                }, E.a.createElement("span", {
                    className: "tit"
                }, T("audit.listHeader.policyId")), E.a.createElement("em", null, t)), E.a.createElement("p", {
                    className: "info"
                }, E.a.createElement("span", {
                    className: "tit"
                }, T("audit.listHeader.policyTitle")), E.a.createElement("em", null, n))), E.a.createElement("div", {
                    className: "task_sub"
                }, E.a.createElement("p", {
                    className: "txt"
                }, T("audit.lbl.all"), " ", E.a.createElement("em", null, r))))), E.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_filtered"
                }, E.a.createElement("div", {
                    className: "lw_tr thead"
                }, E.a.createElement("div", {
                    className: "lw_th cont"
                }, T("audit.listHeader.title")), E.a.createElement("div", {
                    className: "lw_th date"
                }, T("audit.listHeader.date")), E.a.createElement("div", {
                    className: "lw_th sender"
                }, T("audit.listHeader.sender")), E.a.createElement("div", {
                    className: "lw_th receiver"
                }, T("audit.listHeader.receiver")))), 0 === (null == p ? void 0 : p.items.length) && E.a.createElement("div", {
                    className: "list_empty"
                }, E.a.createElement("i", {
                    className: "ico_empty_search"
                }), E.a.createElement("p", null, T("audit.list.no_sync"))), (null == p ? void 0 : p.items.length) > 0 && E.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: N
                }, E.a.createElement("div", {
                    className: "lw_table tb_cols tb_filtered"
                }, p.items.map((function(e) {
                    return E.a.createElement("div", {
                        className: "lw_tr",
                        key: e.id
                    }, E.a.createElement("div", {
                        className: "lw_td cont"
                    }, E.a.createElement("p", {
                        className: "tit"
                    }, E.a.createElement("span", null, e.subject))), E.a.createElement("div", {
                        className: "lw_td date"
                    }, E.a.createElement(M.a, {
                        dateTime: e.date
                    })), E.a.createElement("div", {
                        className: "lw_td sender"
                    }, E.a.createElement("div", {
                        className: "box"
                    }, E.a.createElement("span", {
                        className: "name"
                    }, e.fromname), E.a.createElement("p", {
                        className: "email"
                    }, e.fromaddr))), E.a.createElement("div", {
                        className: "lw_td receiver"
                    }, E.a.createElement("div", {
                        className: "box"
                    }, E.a.createElement("span", {
                        className: "name"
                    }, e.rcpttoName), E.a.createElement("p", {
                        className: "email"
                    }, e.rcptto))))
                }))))), p && E.a.createElement("div", {
                    className: "text_pagination"
                }, !1 === A && E.a.createElement("a", {
                    href: "#",
                    className: "page_prev ico_prev",
                    onClick: Object(L.a)((function() {
                        m(we(we({}, u), {}, {
                            key: p.firstKey,
                            timestamp: p.firstTimestamp,
                            backward: !0
                        })), g(b - 1)
                    }))
                }, T("audit.list.prev")), !1 === p.isLastPage && E.a.createElement("a", {
                    href: "#",
                    className: "page_next ico_next",
                    onClick: Object(L.a)((function() {
                        m(we(we({}, u), {}, {
                            key: p.lastKey,
                            timestamp: p.lastTimestamp,
                            backward: !1
                        })), g(b + 1)
                    }))
                }, T("audit.list.next"))))
            }

            function Ie(e) {
                return (Ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function xe(e) {
                return function(e) {
                    if (Array.isArray(e)) return Fe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Ue(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, t, a, n, r, l, i) {
                try {
                    var c = e[l](i),
                        o = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(o) : Promise.resolve(o).then(n, r)
            }

            function Le(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var l = e.apply(t, a);

                        function i(e) {
                            Pe(l, n, r, i, c, "next", e)
                        }

                        function c(e) {
                            Pe(l, n, r, i, c, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function Me(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || Ue(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ue(e, t) {
                if (e) {
                    if ("string" == typeof e) return Fe(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Fe(e, t) : void 0
                }
            }

            function Fe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function Ve(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function Ye(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ve(Object(a), !0).forEach((function(t) {
                        He(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Ve(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function He(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ie(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != Ie(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ie(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var Be = "normal",
                Ge = "change_order",
                Je = "none",
                We = "searched",
                Xe = "domain_only",
                $e = function(e) {
                    return Ye(Ye({}, e), {}, {
                        id: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleNo),
                        gid: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleId),
                        countId: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleNo),
                        useCountPattern: e.patternClass.indexOf(c.COUNT) > -1
                    })
                };

            function Ke() {
                var e = Object(C.a)().t,
                    t = Object(j.f)(),
                    a = Object(k.e)().data,
                    n = a.domainId,
                    r = a.isTenantTopManager,
                    l = Object(k.e)().ui.view,
                    i = Object(B.a)("outgoing-mail"),
                    c = i.activeCount,
                    o = i.loadActiveCount,
                    s = Object(G.a)("outgoing-mail", $e),
                    u = s.data,
                    m = s.reloadData,
                    d = Me(Object(h.useState)(n), 2),
                    p = d[0],
                    f = d[1],
                    v = Me(Object(h.useState)({
                        domainId: n
                    }), 2),
                    y = v[0],
                    b = v[1],
                    A = Me(Object(h.useState)(!1), 2),
                    T = A[0],
                    R = A[1],
                    J = Me(Object(h.useState)({
                        isSearchDetailOpened: !1,
                        searchStatus: Je,
                        mode: Be,
                        page: 1,
                        selection: []
                    }), 2),
                    W = J[0],
                    X = J[1],
                    $ = Object(h.useRef)(),
                    K = Object(h.useRef)(!1),
                    q = Object(h.useRef)(),
                    z = l === k.d.SMALL,
                    Q = function(e) {
                        X((function(t) {
                            return Ye(Ye({}, t), e)
                        }))
                    },
                    Z = function() {
                        var t = Le(regeneratorRuntime.mark((function t() {
                            var a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, O.b.checkSessionId();
                                    case 2:
                                        return t.next = 4, Object(S.c)((function(t, a) {
                                            return {
                                                type: "alert",
                                                title: e(T ? "audit.monitoring.rules.delete_activated.confirm" : "audit.mon.lbl.confirmDel"),
                                                onConfirm: t,
                                                onCancel: a
                                            }
                                        }));
                                    case 4:
                                        return a = ne(), t.next = 7, w.h.deleteRules(y.domainId, Ye({
                                            tenantRules: a.tenantRules.join(","),
                                            domainRules: a.domainRules.join(",")
                                        }, $.current ? {
                                            rl: $.current
                                        } : {}));
                                    case 7:
                                        Q({
                                            selection: []
                                        }), m(Ye(Ye({}, y), {}, {
                                            page: W.page
                                        })), o(p);
                                    case 10:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })));
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }(),
                    ee = function(t) {
                        return Le(regeneratorRuntime.mark((function a() {
                            var n, l;
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.next = 2, O.b.checkSessionId();
                                    case 2:
                                        if (n = ne(), r || !n.tenantRules.length) {
                                            a.next = 6;
                                            break
                                        }
                                        return Object(P.d)(), a.abrupt("return");
                                    case 6:
                                        return a.next = 8, Object(S.c)((function(t, a) {
                                            return {
                                                type: "alert",
                                                title: e(T ? "audit.monitoring.rules.deactivate.confirm" : "audit.monitoring.rules.activate.confirm"),
                                                onConfirm: t,
                                                onCancel: a
                                            }
                                        }));
                                    case 8:
                                        return l = Ye({
                                            tenantRules: n.tenantRules.join(","),
                                            domainRules: n.domainRules.join(","),
                                            status: t
                                        }, $.current ? {
                                            rl: $.current
                                        } : {}), a.next = 11, w.h.patchRules(y.domainId, l);
                                    case 11:
                                        Q({
                                            selection: []
                                        }), m(Ye(Ye({}, y), {}, {
                                            page: W.page
                                        })), o(p);
                                    case 14:
                                    case "end":
                                        return a.stop()
                                }
                            }), a)
                        })))
                    },
                    te = function() {
                        var e = Le(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, O.b.checkSessionId();
                                    case 2:
                                        if (!(W.selection.length > 1)) {
                                            e.next = 5;
                                            break
                                        }
                                        return Object(P.b)(), e.abrupt("return");
                                    case 5:
                                        Q({
                                            mode: Ge
                                        });
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    ae = function(e) {
                        return Le(regeneratorRuntime.mark((function t() {
                            var a, n, r, l, i, c, o;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, O.b.checkSessionId();
                                    case 2:
                                        if (0 !== W.selection.length) {
                                            t.next = 5;
                                            break
                                        }
                                        return Object(P.c)(), t.abrupt("return");
                                    case 5:
                                        return t.prev = 5, a = W.selection[0].startsWith("T") ? W.selection[0].slice(1) : W.selection[0], n = {
                                            moveOffset: e
                                        }, t.next = 10, w.h.changeRuleOrder(p, a, n);
                                    case 10:
                                        return r = t.sent, l = r.data.page, t.next = 14, m(Ye(Ye({}, y), {}, {
                                            page: l
                                        }));
                                    case 14:
                                        Q({
                                            page: l
                                        }), t.next = 21;
                                        break;
                                    case 17:
                                        t.prev = 17, t.t0 = t.catch(5), o = null !== (i = null === (c = t.t0.response) || void 0 === c ? void 0 : c.data) && void 0 !== i ? i : {}, "NOT_EXIST" === o.code && Object(P.a)();
                                    case 21:
                                    case "end":
                                        return t.stop()
                                }
                            }), t, null, [
                                [5, 17]
                            ])
                        })))
                    },
                    ne = function() {
                        return W.selection.reduce((function(e, t) {
                            return t.startsWith("T") ? Ye(Ye({}, e), {}, {
                                tenantRules: [].concat(xe(e.tenantRules), [t.slice(1)])
                            }) : Ye(Ye({}, e), {}, {
                                domainRules: [].concat(xe(e.domainRules), [t])
                            })
                        }), {
                            tenantRules: [],
                            domainRules: []
                        })
                    },
                    re = function() {
                        var a = Le(regeneratorRuntime.mark((function a() {
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.next = 2, O.b.checkSessionId();
                                    case 2:
                                        if (!(u.rulesTotal >= V.d)) {
                                            a.next = 4;
                                            break
                                        }
                                        return a.abrupt("return", Object(S.c)({
                                            type: "alert",
                                            title: e("audit.mon.sentmail.layer.policynumexceed"),
                                            onConfirm: S.c.close
                                        }));
                                    case 4:
                                        t.push("#rule/new/".concat(n, "/0/0"));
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
                    le = function(e) {
                        return function() {
                            t.push("#rule/".concat(e.id, "/").concat(e.domainId, "/").concat(e.ruleId, "/0"), {
                                rl: $.current
                            })
                        }
                    },
                    ie = function(e) {
                        return function() {
                            return t.push("#".concat(e.id, "/filtered"), Ye(Ye({}, e), {}, {
                                rangeName: Object(Y.a)(y.domainId, r)
                            }))
                        }
                    };
                return Object(h.useEffect)((function() {
                    W.isSearchDetailOpened && !z && Q({
                        isSearchDetailOpened: !1
                    })
                }), [l]), Object(h.useEffect)((function() {
                    u && (K.current = !0, W.mode === Be && Q({
                        selection: []
                    }), m(Ye(Ye({}, y), {}, {
                        page: W.page
                    })))
                }), [W.page]), Object(h.useEffect)((function() {
                    u && (0 < u.totalPages && u.totalPages < W.page ? Q({
                        page: u.totalPages
                    }) : (K.current || W.mode === Ge) && (K.current = !1, z ? window.scrollTo(0, 0) : q.current && setTimeout((function() {
                        var e = W.selection[0],
                            t = u.rules.findIndex((function(t) {
                                return t.gid === e
                            }));
                        if (e && -1 !== t) {
                            var a = q.current.querySelectorAll(".lw_tr")[t];
                            Object(P.f)(a, q.current) || null == a || a.scrollIntoView({
                                behavior: "smooth"
                            })
                        } else {
                            var n = q.current.querySelector(".lw_tr");
                            if (Object(P.f)(n, q.current)) return;
                            null == n || n.scrollIntoView({
                                behavior: "smooth"
                            })
                        }
                    }), 0)))
                }), [u]), E.a.createElement(j.c, {
                    breadcrumbs: [{
                        label: e("audit.mon.lbl.monitoring")
                    }]
                }, E.a.createElement(j.b, {
                    className: "monitoring fix_layout",
                    headless: W.isSearchDetailOpened,
                    title: e("audit.mon.sentMail.contHeader.title"),
                    guide: "/adm-mtrmlsend-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    tabs: Te.a,
                    task: !z && E.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: re
                    }, e("audit.mon.btn.addRule"))
                }, E.a.createElement("div", {
                    className: "tb_wrap"
                }, E.a.createElement("div", {
                    className: N()("tb_info_area", {
                        open_option: W.isSearchDetailOpened,
                        editing: !_.a.isEmpty(W.selection) || W.mode === Ge
                    })
                }, E.a.createElement(H.e, {
                    query: y,
                    onChangeQuery: b,
                    onSearch: function() {
                        var e = y.domainId !== n,
                            t = Object.keys(y).some((function(e) {
                                return !["domainId", "rl"].includes(e)
                            }));
                        Q({
                            searchStatus: t ? We : e ? Xe : Je
                        }), f(y.domainId), o(y.domainId), 1 === W.page ? m(Ye(Ye({}, y), {}, {
                            page: W.page
                        })) : Q({
                            page: 1
                        }), $.current = y.rl
                    },
                    filters: [{
                        name: "ruleNo",
                        label: e("audit.listHeader.ruleId"),
                        type: H.h,
                        initialValue: ""
                    }, {
                        name: "title",
                        label: e("audit.listHeader.ruleTitle"),
                        type: H.h,
                        initialValue: ""
                    }, {
                        name: "author",
                        label: e("audit.listHeader.author"),
                        type: H.i,
                        initialValue: ""
                    }, {
                        name: "activated",
                        label: e("audit.listHeader.useStatus"),
                        type: H.g,
                        initialValue: "Y",
                        options: [{
                            value: "Y",
                            label: e("audit.mon.lbl.inuse")
                        }, {
                            value: "N",
                            label: e("audit.mon.lbl.stop")
                        }]
                    }],
                    rulesTotal: c,
                    onChangeDetailOpened: function(e) {
                        Q({
                            isSearchDetailOpened: e
                        })
                    }
                }), E.a.createElement("div", {
                    className: "editing_bar"
                }, W.mode !== Ge && E.a.createElement(E.a.Fragment, null, E.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: Z
                }, e("audit.btn.delete")), T ? E.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: ee("off")
                }, e("audit.lbl.disable")) : E.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: ee("on")
                }, e("audit.lbl.enable")), W.searchStatus !== We && E.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: te
                }, e("mon.mail.changeorder.lbl"))), W.mode === Ge && E.a.createElement(E.a.Fragment, null, E.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: ae(w.b.UP)
                }, e("mon.mail.changeorder.front")), E.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: ae(w.b.DOWN)
                }, e("mon.mail.changeorder.Back")), E.a.createElement("div", {
                    className: "side_cover"
                }, E.a.createElement("button", {
                    type: "button",
                    className: "lwds_button",
                    onClick: function() {
                        Q({
                            mode: Be,
                            selection: []
                        })
                    }
                }, e("common.complete")))))), E.a.createElement(I.d, {
                    selection: W.selection,
                    onChangeSelection: function(e) {
                        if (W.mode === Ge && e.length > 1) Object(P.b)();
                        else {
                            var t = e.filter((function(e) {
                                return "Y" === u.rules.find((function(t) {
                                    return t.gid == e
                                })).activated
                            }));
                            R(t.length), Q({
                                selection: e
                            })
                        }
                    }
                }, E.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_mail_policy"
                }, E.a.createElement("div", {
                    className: "lw_tr thead"
                }, E.a.createElement("div", {
                    className: "lw_th chk"
                }, E.a.createElement(I.c, null)), E.a.createElement("div", {
                    className: "lw_th cont"
                }, e("audit.listHeader.ruleTitle")), E.a.createElement("div", {
                    className: "lw_th status"
                }, e("audit.listHeader.useStatus")), E.a.createElement("div", {
                    className: "lw_th filtered"
                }, e("audit.listHeader.filteredCount"), E.a.createElement(g.c, null, e("audit.mon.inRule.search.guide"))), E.a.createElement("div", {
                    className: "lw_th id"
                }, e("audit.listHeader.ruleId")), E.a.createElement("div", {
                    className: "lw_th admin"
                }, e("audit.listHeader.author")), E.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")))), 0 === (null == u ? void 0 : u.rules.length) && E.a.createElement(U.a, {
                    isSearched: W.searchStatus !== Je,
                    type: "mail"
                }), (null == u ? void 0 : u.rules.length) > 0 && E.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: q
                }, E.a.createElement("div", {
                    className: "lw_table tb_cols tb_mail_policy"
                }, u.rules.map((function(t) {
                    return E.a.createElement("div", {
                        key: t.id,
                        className: "lw_tr"
                    }, E.a.createElement("div", {
                        className: "lw_td chk"
                    }, E.a.createElement(I.b, {
                        name: t.gid
                    })), E.a.createElement("div", {
                        className: "lw_td cont"
                    }, E.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(L.a)(le(t))
                    }, E.a.createElement("span", null, t.title)), t.useCountPattern && E.a.createElement(E.a.Fragment, null, " ", E.a.createElement(x.b, {
                        direction: "bottom",
                        className: "fail on",
                        coverClassName: "help_box"
                    }, e("audit.mon.sentMail.recipientNum.rule.tooltip")))), E.a.createElement("div", {
                        className: "lw_td status"
                    }, "Y" === t.activated ? E.a.createElement("em", {
                        className: "point"
                    }, e("audit.mon.lbl.inuse")) : e("audit.mon.lbl.stop")), E.a.createElement(F.a, {
                        count: t.filteredCount,
                        onClick: ie(t)
                    }), E.a.createElement("div", {
                        className: "lw_td id",
                        title: e("audit.listHeader.ruleId")
                    }, t.id), E.a.createElement("div", {
                        className: "lw_td admin"
                    }, E.a.createElement("div", {
                        className: "box"
                    }, E.a.createElement("span", {
                        className: "name"
                    }, t.authorName), E.a.createElement("span", {
                        className: "email"
                    }, t.author))), E.a.createElement("div", {
                        className: "lw_td date"
                    }, E.a.createElement(M.b, {
                        dateTime: t.createdTime
                    })))
                })))))), !(null == u || !u.rulesTotal) && E.a.createElement(D.c, {
                    itemTotal: u.rulesTotal,
                    itemMaxCountPerPage: 50,
                    page: W.page,
                    onChangePage: function(e) {
                        return Q({
                            page: e
                        })
                    }
                })), E.a.createElement(j.e, {
                    hash: "#:ruleId/filtered"
                }, E.a.createElement(De, null)), E.a.createElement(j.e, {
                    hash: "#rule/:newOrRuleId/:domainId/:gid/:logTimestamp",
                    onBack: function() {
                        var e, a = t.location,
                            n = a.state,
                            r = a.pathname;
                        t.push(null !== (e = null == n ? void 0 : n.backPath) && void 0 !== e ? e : r)
                    }
                }, E.a.createElement(Ne, {
                    onSave: function(e) {
                        if (e) {
                            Q({
                                selection: []
                            }), m(Ye(Ye({}, y), {}, {
                                page: W.page
                            }));
                            var t = document.querySelector(".lw_table_scroll");
                            t && (t.scrollTop = 0)
                        } else m(Ye(Ye({}, y), {}, {
                            page: W.page
                        }));
                        o(p)
                    }
                })))
            }
            t.default = function() {
                return E.a.createElement(R.c, null, E.a.createElement(Ke, null))
            }
        }
    }
]);
//# sourceMappingURL=1197.684eeeae0709f2f253dc.js.map