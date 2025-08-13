(window.webpackJsonp = window.webpackJsonp || []).push([
    [1196], {
        1759: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return l
            })), a.d(t, "d", (function() {
                return c
            })), a.d(t, "b", (function() {
                return i
            })), a.d(t, "c", (function() {
                return o
            })), a.d(t, "e", (function() {
                return y
            })), a.d(t, "g", (function() {
                return g
            })), a.d(t, "f", (function() {
                return E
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
                c = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("audit.mon.lbl.authAlert3"),
                        onConfirm: r.c.close
                    })
                },
                i = function() {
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

            function f(e) {
                return function(e) {
                    if (Array.isArray(e)) return b(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || v(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || v(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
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
            var y = function(e, t) {
                    return e.split(t).map((function(e) {
                        return u.a.createElement("span", {
                            key: e
                        }, e, u.a.createElement("br", null))
                    }))
                },
                h = function(e, t) {
                    return e < t ? -1 : e > t ? 1 : 0
                },
                g = function(e, t) {
                    return Object.entries(e).every((function(e) {
                        var a = p(e, 2),
                            n = a[0],
                            r = a[1],
                            l = t[n],
                            c = d.a.isArray(r) ? f(r).sort(h) : r,
                            i = d.a.isArray(l) ? f(l).sort(h) : l;
                        return d.a.isEqual(c, i)
                    }))
                },
                E = function(e, t) {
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

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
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
                    var t = c(e.dateTime.split(" "), 2),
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
                c = a(139);
            t.a = function(e) {
                var t = e.isSearched,
                    a = e.type,
                    n = Object(c.a)().t;
                if (t) return r.a.createElement("div", {
                    className: "list_empty"
                }, r.a.createElement("i", {
                    className: "ico_empty_search"
                }), r.a.createElement("p", null, n("audit.list.noResults")));
                var i = n("audit.list.noResults_desc1");
                return "mail" === a ? i = n("audit.list.noResults_desc2") : "drive" === a && (i = n("audit.list.noResults_desc3")), r.a.createElement(l.h, {
                    icon: "data",
                    title: n("audit.mon.lbl.listCover3"),
                    desc: i
                })
            }
        },
        1989: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(214),
                c = a(139),
                i = a(1755);
            t.a = function(e) {
                var t = e.count,
                    a = e.onClick,
                    n = Object(c.a)().t;
                return r.a.createElement("div", {
                    className: "lw_td filtered",
                    title: n("audit.listHeader.filteredCount")
                }, function() {
                    switch (t) {
                        case i.b:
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

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var o = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, l) {
                    function c(e) {
                        try {
                            o(n.next(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function i(e) {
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
                        }))).then(c, i)
                    }
                    o((n = n.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = Object(l.e)().data.domainId,
                    a = c(Object(n.useState)(0), 2),
                    i = a[0],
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
                    activeCount: i,
                    loadActiveCount: u
                }
            }
        },
        1991: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a(140),
                l = a(1728),
                c = a(15),
                i = a(1755);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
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
                        function c(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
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
                            }))).then(c, i)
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
                    return -1 === e || void 0 === e ? "error" : e >= i.c ? "99999+" : e
                };
            t.a = function(e, t) {
                var a = Object(c.e)().data,
                    s = a.domainId,
                    f = a.timezone,
                    p = o(Object(n.useState)(), 2),
                    v = p[0],
                    b = p[1],
                    y = function(t, a) {
                        return u(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var c, i, o;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return c = {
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
                                        }, i = Object.assign({}, a.rl ? {
                                            rl: a.rl
                                        } : {}), n.next = 4, l.g.getRuleFilteredCount(e, a.domainId, c, i).then((function(e) {
                                            return e.data.result
                                        })).catch((function() {
                                            return {}
                                        }));
                                    case 4:
                                        o = n.sent, b(Object.assign(Object.assign({}, t), {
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
                            var r, c, o, s, u;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return r = a.domainId, c = m(a, ["domainId"]), n.next = 3, l.g.getRules(e, r, c);
                                    case 3:
                                        return o = n.sent, s = o.data.items.map(t), u = {
                                            rules: s.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    domainId: r,
                                                    filteredCount: i.b
                                                })
                                            })),
                                            rulesTotal: o.data.totalCount,
                                            totalPages: o.data.totalPages
                                        }, b(u), n.abrupt("return", u);
                                    case 8:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    },
                    g = function() {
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
                                        return a = t.sent, t.next = 5, y(a, e);
                                    case 5:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    };
                return Object(n.useEffect)((function() {
                    g()
                }), []), {
                    data: v,
                    reloadData: g
                }
            }
        },
        2160: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(1691);
            t.a = [{
                label: r.a.createElement(l.a, null, (function(e) {
                    return e("audit.mon.lbl.manageRule")
                })),
                link: "/monitoring/incoming-mail/rules"
            }, {
                label: r.a.createElement(l.a, null, (function(e) {
                    return e("audit.mon.lbl.monitoring")
                })),
                link: "/monitoring/incoming-mail/logs"
            }]
        },
        2161: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(21),
                c = a.n(l),
                i = a(139),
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
                    f = e.onChange,
                    p = e.onChangeAlarmList,
                    v = Object(i.a)().t;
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
                    onChange: f,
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
                    className: c()("lw_selectbox_label", {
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
                    onChange: f,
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
                    onChangeData: p,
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
                    onChange: f,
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
                    onChange: f,
                    disabled: d
                }), r.a.createElement("label", {
                    htmlFor: "check11"
                }, v("audit.monitoring.rule.notiByMessage")))))))
            }
        },
        2600: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                l = a(214),
                c = a(21),
                i = a.n(c),
                o = a(7),
                s = a.n(o),
                u = a(139),
                m = a(143),
                d = a(1728),
                f = a(1715),
                p = a(44),
                v = a(15),
                b = a(1693),
                y = a(1727),
                h = a(1750),
                g = a(1759),
                E = a(37),
                w = a(1780),
                _ = a(1988),
                N = a(1989),
                O = a(1755),
                T = a(1943),
                k = a(1745),
                j = a(1990),
                A = a(1991),
                x = a(2160),
                C = a(140);

            function S(e) {
                return (S = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function I(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function R(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? I(Object(a), !0).forEach((function(t) {
                        P(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : I(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function P(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != S(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != S(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == S(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function D(e, t, a, n, r, l, c) {
                try {
                    var i = e[l](c),
                        o = i.value
                } catch (e) {
                    return void a(e)
                }
                i.done ? t(o) : Promise.resolve(o).then(n, r)
            }

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return M(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? M(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function F() {
                var e = Object(b.g)(),
                    t = e.params.ruleId,
                    a = e.state,
                    l = a.title,
                    c = a.filteredCount,
                    i = a.createdTime,
                    o = a.domainId,
                    s = a.rangeName,
                    m = Object(v.e)().data.tenantId,
                    f = L(Object(n.useState)({
                        ruleNo: t,
                        rangeName: s,
                        tenantId: m,
                        domainId: o,
                        startDate: C.DateTime.max(C.DateTime.local().minus({
                            days: 179
                        }), C.DateTime.fromMillis(i)).toFormat("yyyyLLdd"),
                        endDate: C.DateTime.local().toFormat("yyyyLLdd")
                    }), 2),
                    p = f[0],
                    y = f[1],
                    h = L(Object(n.useState)(null), 2),
                    g = h[0],
                    _ = h[1],
                    N = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var a, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, d.g.getLogs("incoming-mail", R(R({}, t), {}, {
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
                                        }, _(n), e.next = 11;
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

                                function c(e) {
                                    D(l, n, r, c, i, "next", e)
                                }

                                function i(e) {
                                    D(l, n, r, c, i, "throw", e)
                                }
                                c(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }();
                Object(n.useEffect)((function() {
                    null !== g && (N(p), A.current.scrollTop = 0)
                }), [p]), Object(n.useEffect)((function() {
                    N(p)
                }), []);
                var O = L(Object(n.useState)(0), 2),
                    T = O[0],
                    k = O[1],
                    j = 0 === T,
                    A = Object(n.createRef)(),
                    x = Object(u.a)().t;
                return r.a.createElement(b.d, {
                    className: "monitoring fix_layout",
                    title: x("audit.mon.layer.filtered.lyrtit")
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
                }, x("audit.listHeader.policyId")), r.a.createElement("em", null, t)), r.a.createElement("p", {
                    className: "info"
                }, r.a.createElement("span", {
                    className: "tit"
                }, x("audit.listHeader.policyTitle")), r.a.createElement("em", null, l))), r.a.createElement("div", {
                    className: "task_sub"
                }, r.a.createElement("p", {
                    className: "txt"
                }, x("audit.lbl.all"), " ", r.a.createElement("em", null, c))))), r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_filtered"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th cont"
                }, x("audit.listHeader.title")), r.a.createElement("div", {
                    className: "lw_th date"
                }, x("audit.listHeader.date")), r.a.createElement("div", {
                    className: "lw_th sender"
                }, x("audit.listHeader.sender")), r.a.createElement("div", {
                    className: "lw_th receiver"
                }, x("audit.listHeader.receiver")))), 0 === (null == g ? void 0 : g.items.length) && r.a.createElement("div", {
                    className: "list_empty"
                }, r.a.createElement("i", {
                    className: "ico_empty_search"
                }), r.a.createElement("p", null, x("audit.list.no_sync"))), (null == g ? void 0 : g.items.length) > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: A
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_filtered"
                }, g.items.map((function(e) {
                    return r.a.createElement("div", {
                        className: "lw_tr",
                        key: e.id
                    }, r.a.createElement("div", {
                        className: "lw_td cont"
                    }, r.a.createElement("p", {
                        className: "tit"
                    }, r.a.createElement("span", null, e.subject))), r.a.createElement("div", {
                        className: "lw_td date"
                    }, r.a.createElement(w.a, {
                        dateTime: e.date
                    })), r.a.createElement("div", {
                        className: "lw_td sender"
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("span", {
                        className: "name"
                    }, e.fromname), r.a.createElement("p", {
                        className: "email"
                    }, e.fromaddr))), r.a.createElement("div", {
                        className: "lw_td receiver"
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("span", {
                        className: "name"
                    }, e.rcpttoName), r.a.createElement("p", {
                        className: "email"
                    }, e.rcptto))))
                }))))), g && r.a.createElement("div", {
                    className: "text_pagination"
                }, !1 === j && r.a.createElement("a", {
                    href: "#",
                    className: "page_prev ico_prev",
                    onClick: Object(E.a)((function() {
                        y(R(R({}, p), {}, {
                            key: g.firstKey,
                            timestamp: g.firstTimestamp,
                            backward: !0
                        })), k(T - 1)
                    }))
                }, x("audit.list.prev")), !1 === g.isLastPage && r.a.createElement("a", {
                    href: "#",
                    className: "page_next ico_next",
                    onClick: Object(E.a)((function() {
                        y(R(R({}, p), {}, {
                            key: g.lastKey,
                            timestamp: g.lastTimestamp,
                            backward: !1
                        })), k(T + 1)
                    }))
                }, x("audit.list.next"))))
            }
            var H = a(12),
                U = a.n(H),
                V = a(1692),
                G = a(31),
                B = a(1700),
                Y = a(1726),
                W = a(1698),
                K = a(2161),
                $ = "A",
                q = "I",
                X = "E",
                Z = "D",
                z = "M",
                J = "S",
                Q = "N",
                ee = "T",
                te = "I",
                ae = "R",
                ne = "C",
                re = "each",
                le = "P",
                ce = "X",
                ie = "H",
                oe = "B",
                se = "A",
                ue = "U",
                me = "N",
                de = "G",
                fe = "P",
                pe = {
                    title: "",
                    targetDomainIds: [],
                    checkInternal: !1,
                    checkExternal: !0,
                    senderList: [],
                    useReceiverPattern: !1,
                    useSenderPattern: !1,
                    useContentsPattern: !1,
                    useAttachPattern: !1,
                    useReceiverAction: !1,
                    receiverList: [],
                    receiverPatternType: re,
                    contentsType: ce,
                    actionType: Z,
                    receiverActionType: ae,
                    contentsValue: "",
                    useContentsCase: !1,
                    contentsUrlValue: "",
                    additionalReceiverList: [],
                    replacingReceiverList: [],
                    useTitleAction: !1,
                    titleActionType: ee,
                    attachMailTitle: "",
                    everyMailTitle: "",
                    alarmList: [],
                    useAlarm: !1,
                    useMailAlarm: !1,
                    useMessageAlarm: !0
                },
                ve = function(e) {
                    switch (e) {
                        case ce:
                            return "X";
                        case ie:
                            return "S";
                        case oe:
                        case ue:
                            return "B";
                        case se:
                            return "N";
                        case "F":
                            return "G";
                        default:
                            return ""
                    }
                },
                be = function(e) {
                    var t = s.a.cloneDeep(pe);
                    return e ? (t.actionType = e.actionType, t.checkExternal = e.rangeType === $ || e.rangeType === X, t.checkInternal = e.rangeType === $ || e.rangeType === q, t.title = e.title, t.targetDomainIds = e.targetDomainIds, t.useMessageAlarm = !1, t.isTenantRule = !!e.targetTenantId, e.patterns.forEach((function(e) {
                        "Z" === e.class && ("F" === e.subClass && (t.senderList.push(e.value), t.useSenderPattern = !0), "T" === e.subClass && (t.receiverList.push(e.value), t.useReceiverPattern = !0, t.receiverPAtternType = re)), e.class === le && (t.useReceiverPattern = !0, t.receiverPatternType = le, t.securityGroupId = e.value), "F" === e.class && e.subClass === ve("F") && (t.useAttachPattern = !0), e.class !== ce && e.class !== ie && e.class !== oe && e.class !== se || (t.useContentsPattern = !0, t.contentsValue = e.value, t.contentsType = e.class, t.useContentsCase = "Y" === e.caseUse), e.class === ue && e.subClass == ve(ue) && (t.useContentsPattern = !0, t.contentsUrlValue = e.value)
                    })), e.subactions.forEach((function(a) {
                        a.type != me && a.type != de || (t.useAlarm = !0, t.alarmList = a.value.split(",")), a.type === me && (t.useMailAlarm = !0), a.type === de && (t.useMessageAlarm = !0), a.type === fe && (t.alarmNotiTerm = a.value), e.actionType === z && (a.type !== ae && a.type !== ne || (t.useReceiverAction = !0, t.receiverActionType = a.type), a.type === ae && (t.additionalReceiverList = a.value.split(",")), a.type === ne && (t.replacingReceiverList = a.value.split(",")), "D" === a.type && (t.useAttachAction = !0), a.type !== ee && a.type !== te || (t.useTitleAction = !0, t.titleActionType = a.type), a.type === ee && (t.attachMailTitle = a.value), a.type === te && (t.everyMailTitle = a.value))
                    })), t) : t
                },
                ye = a(1691);

            function he(e, t) {
                if (!e.title) return r.a.createElement(ye.a, null, (function(e) {
                    return e("audit.mon.lbl.invalidTitle")
                }));
                if (t && !e.targetDomainIds.length) return r.a.createElement(ye.a, null, (function(e) {
                    return e("audit.mon.lbl.invalidDomain")
                }));
                if (!(e.useSenderPattern || e.useReceiverPattern || e.useContentsPattern || e.useAttachPattern)) return r.a.createElement(ye.a, null, (function(e) {
                    return e("audit.mon.lbl.invalidPattern")
                }));
                if (e.useSenderPattern && !e.senderList.length || e.useContentsPattern && !e.contentsValue && !e.contentsUrlValue) return r.a.createElement(ye.a, null, (function(e) {
                    return e("audit.mon.lbl.invalidPattern")
                }));
                if (e.useReceiverPattern && (e.receiverPatternType === re && !e.receiverList.length || e.receiverPatternType === le && !e.securityGroupId)) return r.a.createElement(ye.a, null, (function(e) {
                    return e("audit.mon.lbl.invalidPattern")
                }));
                if (e.actionType === z) {
                    if (!e.useReceiverAction && !e.useAttachAction && !e.useTitleAction) return r.a.createElement(ye.a, null, (function(e) {
                        return e("audit.mon.lbl.invalidAction2")
                    }));
                    if (e.useReceiverAction && e.receiverActionType === ae && !e.additionalReceiverList.length || e.useReceiverAction && e.receiverActionType === ne && !e.replacingReceiverList.length) return r.a.createElement(ye.a, null, (function(e) {
                        return e("audit.mon.lbl.invalidAction2")
                    }));
                    if (e.useTitleAction && e.titleActionType === ee && !e.attachMailTitle || e.useTitleAction && e.titleActionType === te && !e.everyMailTitle) return r.a.createElement(ye.a, null, (function(e) {
                        return e("audit.mon.lbl.invalidAction2")
                    }))
                }
                return !e.useAlarm || e.alarmList.length && (e.useMailAlarm || e.useMessageAlarm) ? void 0 : r.a.createElement(ye.a, null, (function(e) {
                    return e("audit.mon.lbl.invalidAction")
                }))
            }
            var ge = function(e) {
                var t = e.checkExternal && e.checkInternal ? $ : e.checkExternal ? X : q,
                    a = [];
                if (e.useReceiverPattern) switch (e.receiverPatternType) {
                    case re:
                        e.receiverList.forEach((function(e) {
                            a.push({
                                class: "Z",
                                subClass: "T",
                                value: e
                            })
                        }));
                        break;
                    case le:
                        a.push({
                            class: le,
                            subClass: "T",
                            value: e.securityGroupId
                        })
                }
                e.useSenderPattern && e.senderList.forEach((function(e) {
                    a.push({
                        class: "Z",
                        subClass: "F",
                        value: e
                    })
                })), e.useAttachPattern && a.push({
                    class: "F",
                    subClass: ve("F"),
                    value: "-"
                }), e.useContentsPattern && e.contentsValue && a.push({
                    class: e.contentsType,
                    subClass: ve(e.contentsType),
                    value: e.contentsValue,
                    caseUse: e.useContentsCase ? "Y" : "N"
                }), e.useContentsPattern && e.contentsUrlValue && a.push({
                    class: ue,
                    subClass: ve(ue),
                    value: e.contentsUrlValue,
                    caseUse: "Y"
                });
                var n = [];
                if (e.actionType === z) {
                    if (e.useReceiverAction) {
                        var r = e.receiverActionType === ae ? e.additionalReceiverList : e.replacingReceiverList;
                        n.push({
                            type: e.receiverActionType,
                            value: r.join(",")
                        })
                    }
                    e.useTitleAction && n.push({
                        type: e.titleActionType,
                        value: e.titleActionType === ee ? e.attachMailTitle : e.everyMailTitle
                    }), e.useAttachAction && n.push({
                        type: "D",
                        value: "-"
                    })
                }
                if (e.useAlarm) {
                    var l = {
                        value: "".concat(e.alarmNotiTerm || 1),
                        type: fe
                    };
                    n.push(l);
                    var c = e.alarmList.join(",");
                    e.useMailAlarm && n.push({
                        type: me,
                        value: c
                    }), e.useMessageAlarm && n.push({
                        type: de,
                        value: c
                    })
                }
                return {
                    title: e.title,
                    targetDomainIds: e.targetDomainIds,
                    rangeType: t,
                    actionType: e.actionType,
                    patterns: a,
                    subactions: n
                }
            };

            function Ee(e) {
                return (Ee = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function we(e, t, a, n, r, l, c) {
                try {
                    var i = e[l](c),
                        o = i.value
                } catch (e) {
                    return void a(e)
                }
                i.done ? t(o) : Promise.resolve(o).then(n, r)
            }

            function _e(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var l = e.apply(t, a);

                        function c(e) {
                            we(l, n, r, c, i, "next", e)
                        }

                        function i(e) {
                            we(l, n, r, c, i, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function Ne(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function Oe(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ne(Object(a), !0).forEach((function(t) {
                        Te(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Ne(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function Te(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ee(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != Ee(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ee(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function ke(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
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

            function Ae(e) {
                var t = e.onSave,
                    a = void 0 === t ? s.a.noop : t,
                    l = Object(u.a)().t,
                    c = Object(G.h)(),
                    i = Object(v.e)().data,
                    o = i.isTenantTopManager,
                    m = i.tenantDomainList,
                    f = Object(b.g)(),
                    y = f.params,
                    h = y.newOrRuleId,
                    E = y.domainId,
                    w = y.gid,
                    _ = y.logTimestamp,
                    N = f.goToBack,
                    O = "new" === h ? "NEW" : "EDIT",
                    T = "new" !== h && _ > 0,
                    j = T || !o && 0 === h.indexOf("T"),
                    A = Object(n.useRef)(!0),
                    x = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        A.current = e, N()
                    },
                    C = ke(Object(n.useState)({}), 2),
                    S = C[0],
                    I = C[1],
                    R = Object(n.useRef)(),
                    P = Object(n.useRef)(S),
                    D = function(e) {
                        var t = e.target,
                            a = t.type,
                            n = t.name,
                            r = t.value,
                            l = t.checked,
                            c = ["checkbox"].includes(a);
                        I(Oe(Oe({}, S), {}, Te({}, n, c ? l : r)))
                    },
                    L = ke(Object(n.useState)(!1), 2),
                    M = L[0],
                    F = L[1];
                Object(n.useEffect)((function() {
                    F(!Object(g.g)(S, P.current))
                }), [S]);
                var H = function() {
                    var e = _e(regeneratorRuntime.mark((function e() {
                        var t, a, n, r;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if ("NEW" !== O) {
                                        e.next = 4;
                                        break
                                    }
                                    return P.current = Oe(Oe({}, pe), {}, {
                                        targetDomainIds: m.map((function(e) {
                                            return parseInt(e.domainId, 10)
                                        })),
                                        isTenantRule: o
                                    }), I(P.current), e.abrupt("return");
                                case 4:
                                    return e.prev = 4, e.next = 7, d.d.resourceRouting({
                                        type: "domain",
                                        value: E
                                    }).getMonitoringRule(Oe({
                                        domainId: E,
                                        ruleId: h
                                    }, parseInt(_, 10) && {
                                        logTimestamp: _
                                    }));
                                case 7:
                                    t = e.sent, P.current = be(t.data), I(P.current), R.current = "Y" === t.data.activated, e.next = 22;
                                    break;
                                case 13:
                                    if (e.prev = 13, e.t0 = e.catch(4), r = null !== (a = null === (n = e.t0.response) || void 0 === n ? void 0 : n.data) && void 0 !== a ? a : {}, r.code !== d.a.NOT_EXIST) {
                                        e.next = 21;
                                        break
                                    }
                                    return e.next = 19, Object(g.a)();
                                case 19:
                                    return c.goBack(), e.abrupt("return");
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
                    H()
                }), []);
                var U = function() {
                        return x(!0)
                    },
                    $ = function() {
                        var e = _e(regeneratorRuntime.mark((function e() {
                            var t, n, r, c, i, s;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (t = Object.entries(S).reduce((function(e, t) {
                                                var a = ke(t, 2),
                                                    n = a[0],
                                                    r = a[1];
                                                return Oe(Oe({}, e), {}, Te({}, n, "string" == typeof r ? r.trim() : r))
                                            }), {}), !(n = he(t, o))) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", Object(p.c)({
                                            type: "alert",
                                            title: n,
                                            onConfirm: p.c.close
                                        }));
                                    case 4:
                                        if (!R.current) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.next = 7, Object(p.c)((function(e, t) {
                                            return {
                                                type: "confirm",
                                                title: l("audit.monitoring.rules.update_activated.confirm"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 7:
                                        if (e.prev = 7, r = ge(t), "NEW" !== O) {
                                            e.next = 14;
                                            break
                                        }
                                        return e.next = 12, d.d.postMonitoringRule(E, r);
                                    case 12:
                                        e.next = 16;
                                        break;
                                    case 14:
                                        return e.next = 16, d.d.putMonitoringRule(E, Oe(Oe({}, r), {}, {
                                            ruleId: w
                                        }));
                                    case 16:
                                        P.current = t, e.next = 25;
                                        break;
                                    case 19:
                                        if (e.prev = 19, e.t0 = e.catch(7), s = null !== (c = null === (i = e.t0.response) || void 0 === i ? void 0 : i.data) && void 0 !== c ? c : {}, s.code !== d.a.MAX_COUNT_OVER) {
                                            e.next = 25;
                                            break
                                        }
                                        return e.next = 25, Object(p.c)((function(e) {
                                            return {
                                                type: "alert",
                                                title: l("audit.mon.receivedmail.layer.policynumexceed"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 25:
                                        return e.prev = 25, x(), a("NEW" === O), e.finish(25);
                                    case 29:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [7, 19, 25, 29]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    ue = function(e) {
                        var t = e.target,
                            a = t.name,
                            n = t.value,
                            r = t.checked;
                        (r || n !== q || S.checkExternal) && (r || n !== X || S.checkInternal) && I(Oe(Oe({}, S), {}, Te({}, a, r)))
                    },
                    me = function(e, t) {
                        return function(a) {
                            if (t && a.length > t) return Object(p.c)({
                                title: l("audit.lbl.contact.addressLimit", {
                                    maxLength: t
                                }),
                                type: "alert",
                                onConfirm: p.c.close
                            });
                            I(Oe(Oe({}, S), {}, Te({}, e, a)))
                        }
                    },
                    de = function(e) {
                        return function(t) {
                            var a = t.target.value;
                            I(Oe(Oe({}, S), {}, Te({}, e, a)))
                        }
                    };
                return s.a.isEmpty(S) ? null : r.a.createElement(b.d, {
                    className: "monitoring",
                    supportsSmallView: !1,
                    title: l(T ? "audit.mon.layer.form.viewInlyrtit" : "NEW" === O ? "audit.mon.layer.form.createRule" : "audit.mon.layer.form.editInlyrtit"),
                    task: !T && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: U
                    }, l("audit.btn.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: $,
                        disabled: j || !M
                    }, l("audit.btn.save"))),
                    onLeave: function() {
                        var e = _e(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!A.current || !M) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(W.a)();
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
                }, r.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, r.a.createElement("div", {
                    className: "lw_tr has_input"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.mon.layer.form.ruleTitle")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "input_box"
                }, r.a.createElement("label", {
                    htmlFor: "rule-".concat(h, "-title"),
                    className: "blind"
                }, l("audit.mon.layer.form.ruleTitle")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "rule-".concat(h, "-title"),
                    name: "title",
                    value: S.title,
                    onChange: D,
                    disabled: j
                }))))), r.a.createElement("h4", {
                    className: "sub_title"
                }, l("audit.mon.layer.form.condition")), r.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, r.a.createElement(k.d, {
                    selection: S.targetDomainIds,
                    onChangeSelection: function(e) {
                        I(Oe(Oe({}, S), {}, {
                            targetDomainIds: e,
                            securityGroupId: void 0
                        }))
                    },
                    disabled: j || !S.isTenantRule,
                    useSecurityGroup: S.receiverPatternType === le,
                    securityGroupId: S.securityGroupId,
                    onErrorConfirmed: function() {
                        I(Oe(Oe({}, S), {}, {
                            targetDomainIds: [],
                            useReceiverPattern: !1,
                            receiverPatternType: re,
                            securityGroupId: void 0
                        }))
                    }
                }), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.mon.layer.form.inMail")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_internal",
                    name: "checkInternal",
                    checked: S.checkInternal,
                    value: q,
                    onChange: ue,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check_internal"
                }, l("audit.mon.layer.form.internalIn"))), r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_external",
                    name: "checkExternal",
                    value: X,
                    onChange: ue,
                    checked: S.checkExternal,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check_external"
                }, l("audit.mon.layer.form.extIn"))))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.mon.layer.form.sender")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_sender",
                    name: "useSenderPattern",
                    checked: S.useSenderPattern,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check_sender"
                }, l("audit.mon.layer.form.config"))), (null == S ? void 0 : S.useSenderPattern) && r.a.createElement("div", {
                    className: "settings"
                }, r.a.createElement(k.b, {
                    disabled: j,
                    data: S.senderList,
                    onChangeData: me("senderList")
                })))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.mon.layer.form.receiver"), r.a.createElement(B.d, {
                    useCloseButton: !0
                }, "".concat(l("audit.mon.layer.form.desc19"), " ").concat(l("audit.mon.layer.form.desc3")))), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_receiver",
                    name: "useReceiverPattern",
                    checked: S.useReceiverPattern,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check_receiver"
                }, l("audit.mon.layer.form.config"))), (null == S ? void 0 : S.useReceiverPattern) && r.a.createElement("div", {
                    className: "settings"
                }, r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "receiverPatternEach",
                    name: "receiverPatternType",
                    onChange: D,
                    checked: S.receiverPatternType === re,
                    value: re,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "receiverPatternEach"
                }, l("audit.mon.layer.form.selectmmbrs")), r.a.createElement(B.d, {
                    useCloseButton: !0
                }, "".concat(l("audit.mon.layer.form.desc19"), " ").concat(l("audit.mon.layer.form.desc3")))), S.receiverPatternType === re && r.a.createElement(k.c, {
                    data: S.receiverList,
                    onChangeData: me("receiverList", 200),
                    options: {
                        max: 200
                    },
                    disabled: j
                }), r.a.createElement(k.f, {
                    useSecurityGroup: S.receiverPatternType === le,
                    securityGroupId: S.securityGroupId,
                    targetDomainIds: o ? S.targetDomainIds : [E],
                    guideUrl: "/adm-mtrmlreceive-tt",
                    onChange: function(e) {
                        var t = e.useSecurityGroup,
                            a = e.securityGroupId,
                            n = t ? le : S.receiverPatternType;
                        I(Oe(Oe({}, S), {}, {
                            receiverPatternType: n,
                            securityGroupId: a
                        }))
                    },
                    disabled: j
                })))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.mon.layer.form.contentsFilter")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_contents",
                    name: "useContentsPattern",
                    checked: S.useContentsPattern,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check_contents"
                }, l("audit.mon.layer.form.config"))), (null == S ? void 0 : S.useContentsPattern) && r.a.createElement("div", {
                    className: "settings"
                }, r.a.createElement("span", {
                    className: "tit"
                }, l("audit.mon.layer.form.contents"), r.a.createElement(B.d, {
                    useCloseButton: !0
                }, l("audit.mon.layer.form.contentsFilterDesc"))), r.a.createElement("div", {
                    className: "input_wrap"
                }, r.a.createElement(Y.g, {
                    name: "contentsType",
                    value: S.contentsType,
                    onChange: de("contentsType"),
                    options: [{
                        label: l("audit.mon.layer.form.contentsFilter_title_content"),
                        value: ce
                    }, {
                        label: l("audit.mon.layer.form.contentsFilter_title"),
                        value: ie
                    }, {
                        label: l("audit.mon.layer.form.contentsFilter_content"),
                        value: oe
                    }, {
                        label: l("audit.mon.layer.form.attachment"),
                        value: se
                    }],
                    disabled: j
                }), r.a.createElement("div", {
                    className: "input_box"
                }, r.a.createElement("label", {
                    htmlFor: "inp02",
                    className: "blind"
                }, l("audit.mon.layer.form.accessibility.contentsText")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp02",
                    placeholder: l("audit.mon.layer.form.desc12"),
                    name: "contentsValue",
                    value: S.contentsValue,
                    onChange: D,
                    disabled: j
                }))), r.a.createElement("span", {
                    className: "check_cover case_option"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_cap",
                    name: "useContentsCase",
                    checked: S.useContentsCase,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check_cap"
                }, l("audit.mon.layer.form.useCase"))), r.a.createElement("span", {
                    className: "tit"
                }, "URL"), r.a.createElement("div", {
                    className: "input_box"
                }, r.a.createElement("label", {
                    htmlFor: "inp03",
                    className: "blind"
                }, "URL"), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp03",
                    placeholder: l("audit.mon.layer.form.desc13"),
                    name: "contentsUrlValue",
                    value: S.contentsUrlValue,
                    onChange: D,
                    disabled: j
                }))))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.monitoring.mail.rule.attachment_file")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_attach",
                    name: "useAttachPattern",
                    checked: S.useAttachPattern,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check_attach"
                }, l("mon.form.action.attach_file.Include")))))), r.a.createElement("h4", {
                    className: "sub_title"
                }, l("audit.mon.layer.form.setAction")), r.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, r.a.createElement("div", {
                    className: "lw_tr has_input"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.mon.layer.form.setAction")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement(Y.g, {
                    name: "actionType",
                    value: S.actionType,
                    onChange: de("actionType"),
                    options: [{
                        label: l("audit.mon.form.action.​​blockReception"),
                        value: Z
                    }, {
                        label: l("audit.mon.form.action.​​modify"),
                        value: z
                    }, {
                        label: l("audit.mon.form.action.​​move"),
                        value: J
                    }, {
                        label: l("audit.mon.form.action.​​noAction"),
                        value: Q
                    }],
                    disabled: j
                }), S.actionType === Z && r.a.createElement("p", {
                    className: "lw_note"
                }, l("audit.mon.layer.form.block.received.desc")), S.actionType === z && r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, l("audit.mon.layer.form.modify.received.desc1")), r.a.createElement("li", null, l("audit.mon.layer.form.modify.received.desc2"))), S.actionType === J && r.a.createElement("p", {
                    className: "lw_note"
                }, l("audit.mon.layer.form.move.desc")), S.actionType === Q && r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement(V.a, {
                    i18nKey: "audit.mon.layer.form.noAction.received.desc",
                    components: [r.a.createElement("li", {
                        key: "0"
                    })]
                })))), S.actionType === z && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.mon.layer.form.receiver2")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check07",
                    name: "useReceiverAction",
                    checked: S.useReceiverAction,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check07"
                }, l("audit.mon.layer.form.config"))), S.useReceiverAction && r.a.createElement("div", {
                    className: "settings"
                }, r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "radio01",
                    name: "receiverActionType",
                    value: ae,
                    checked: S.receiverActionType === ae,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "radio01"
                }, l("audit.mon.layer.form.addReceiver")), r.a.createElement(B.d, {
                    useCloseButton: !0
                }, l("audit.mon.layer.form.desc4"))), S.receiverActionType === ae && r.a.createElement(k.c, {
                    data: S.additionalReceiverList,
                    onChangeData: me("additionalReceiverList", 5),
                    className: "indent",
                    options: {
                        max: 5,
                        withGroup: !0,
                        withOrgUnit: !0
                    },
                    disabled: j
                }), r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "radio02",
                    name: "receiverActionType",
                    value: ne,
                    checked: S.receiverActionType === ne,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "radio02"
                }, l("audit.mon.layer.form.changeReceiver")), r.a.createElement(B.d, {
                    useCloseButton: !0
                }, l("audit.mon.layer.form.desc4"))), S.receiverActionType === ne && r.a.createElement(k.c, {
                    data: S.replacingReceiverList,
                    onChangeData: me("replacingReceiverList", 5),
                    className: "indent",
                    options: {
                        max: 5,
                        withGroup: !0,
                        withOrgUnit: !0
                    },
                    disabled: j
                })))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.monitoring.mail.rules.form.delete_attachment")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check08",
                    name: "useAttachAction",
                    checked: S.useAttachAction,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check08"
                }, l("audit.mon.layer.form.config"))))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("audit.monitoring.mail.rules.form.insertText")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check09",
                    name: "useTitleAction",
                    checked: S.useTitleAction,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "check09"
                }, l("audit.mon.layer.form.config"))), S.useTitleAction && r.a.createElement("div", {
                    className: "settings"
                }, r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "radio03",
                    name: "titleActionType",
                    value: ee,
                    checked: S.titleActionType === ee,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "radio03"
                }, l("audit.monitoring.mail.rules.form.hasAttach"))), S.titleActionType === ee && r.a.createElement("div", {
                    className: "input_box indent"
                }, r.a.createElement("label", {
                    htmlFor: "inp04",
                    className: "blind"
                }, l("audit.mon.layer.form.accessibility.title")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp04",
                    name: "attachMailTitle",
                    value: S.attachMailTitle,
                    onChange: D,
                    placeholder: l("audit.mon.layer.form.desc11"),
                    disabled: j
                })), r.a.createElement("span", {
                    className: "radio_cover"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "radio04",
                    name: "titleActionType",
                    value: te,
                    checked: S.titleActionType === te,
                    onChange: D,
                    disabled: j
                }), r.a.createElement("label", {
                    htmlFor: "radio04"
                }, l("audit.monitoring.mail.rules.form.always"))), S.titleActionType === te && r.a.createElement("div", {
                    className: "input_box indent"
                }, r.a.createElement("label", {
                    htmlFor: "inp05",
                    className: "blind"
                }, l("audit.mon.layer.form.accessibility.title")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp05",
                    name: "everyMailTitle",
                    value: S.everyMailTitle,
                    onChange: D,
                    placeholder: l("audit.mon.layer.form.desc11"),
                    disabled: j
                }))))))), r.a.createElement("h4", {
                    className: "sub_title"
                }, l("audit.monitoring.rule.notiToAdmin")), r.a.createElement(K.a, {
                    useAlarm: S.useAlarm,
                    alarmList: S.alarmList,
                    alarmNotiTerm: S.alarmNotiTerm,
                    maxAlarmCount: 5,
                    useMailAlarm: S.useMailAlarm,
                    useMessageAlarm: S.useMessageAlarm,
                    readonly: j,
                    onChange: D,
                    onChangeAlarmList: me("alarmList", 5)
                }), !T && r.a.createElement("div", {
                    className: "btn_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: $,
                    disabled: j || !M
                }, l("audit.btn.save")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: U
                }, l("audit.btn.cancel"))))
            }

            function xe(e) {
                return (xe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ce(e) {
                return function(e) {
                    if (Array.isArray(e)) return De(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Pe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Se(e, t, a, n, r, l, c) {
                try {
                    var i = e[l](c),
                        o = i.value
                } catch (e) {
                    return void a(e)
                }
                i.done ? t(o) : Promise.resolve(o).then(n, r)
            }

            function Ie(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var l = e.apply(t, a);

                        function c(e) {
                            Se(l, n, r, c, i, "next", e)
                        }

                        function i(e) {
                            Se(l, n, r, c, i, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function Re(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (i.push(n.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || Pe(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, t) {
                if (e) {
                    if ("string" == typeof e) return De(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? De(e, t) : void 0
                }
            }

            function De(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function Le(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function Me(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Le(Object(a), !0).forEach((function(t) {
                        Fe(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Le(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function Fe(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != xe(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != xe(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == xe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            Ae.propTypes = {
                onSave: U.a.func
            };
            var He = "normal",
                Ue = "change_order",
                Ve = "none",
                Ge = "searched",
                Be = "domain_only",
                Ye = function(e) {
                    return Me(Me({}, e), {}, {
                        id: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleNo),
                        gid: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleId),
                        countId: "".concat(e.targetTenantId ? "T" : "").concat(e.ruleNo)
                    })
                };

            function We() {
                var e = Object(u.a)().t,
                    t = Object(b.f)(),
                    a = Object(v.e)().data,
                    c = a.domainId,
                    o = a.isTenantTopManager,
                    f = Object(v.e)().ui.view,
                    C = Object(j.a)("incoming-mail"),
                    S = C.activeCount,
                    I = C.loadActiveCount,
                    R = Object(A.a)("incoming-mail", Ye),
                    P = R.data,
                    D = R.reloadData,
                    L = Re(Object(n.useState)(c), 2),
                    M = L[0],
                    H = L[1],
                    U = Re(Object(n.useState)({
                        domainId: c
                    }), 2),
                    V = U[0],
                    G = U[1],
                    B = Re(Object(n.useState)(!1), 2),
                    Y = B[0],
                    W = B[1],
                    K = Re(Object(n.useState)({
                        isSearchDetailOpened: !1,
                        searchStatus: Ve,
                        mode: He,
                        page: 1,
                        selection: []
                    }), 2),
                    $ = K[0],
                    q = K[1],
                    X = Object(n.useRef)(),
                    Z = Object(n.useRef)(!1),
                    z = Object(n.useRef)(),
                    J = f === v.d.SMALL,
                    Q = function(e) {
                        q((function(t) {
                            return Me(Me({}, t), e)
                        }))
                    },
                    ee = function() {
                        var t = Ie(regeneratorRuntime.mark((function t() {
                            var a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, m.b.checkSessionId();
                                    case 2:
                                        return t.next = 4, Object(p.c)((function(t, a) {
                                            return {
                                                type: "alert",
                                                title: e(Y ? "audit.monitoring.rules.delete_activated.confirm" : "audit.mon.lbl.confirmDel"),
                                                onConfirm: t,
                                                onCancel: a
                                            }
                                        }));
                                    case 4:
                                        return a = re(), t.next = 7, d.d.deleteRules(V.domainId, Me({
                                            tenantRules: a.tenantRules.join(","),
                                            domainRules: a.domainRules.join(",")
                                        }, X.current ? {
                                            rl: X.current
                                        } : {}));
                                    case 7:
                                        Q({
                                            selection: []
                                        }), D(Me(Me({}, V), {}, {
                                            page: $.page
                                        })), I(M);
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
                    te = function(t) {
                        return Ie(regeneratorRuntime.mark((function a() {
                            var n, r;
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.next = 2, m.b.checkSessionId();
                                    case 2:
                                        if (n = re(), o || !n.tenantRules.length) {
                                            a.next = 6;
                                            break
                                        }
                                        return Object(g.d)(), a.abrupt("return");
                                    case 6:
                                        return a.next = 8, Object(p.c)((function(t, a) {
                                            return {
                                                title: e(Y ? "audit.monitoring.rules.deactivate.confirm" : "audit.monitoring.rules.activate.confirm"),
                                                type: "alert",
                                                onConfirm: t,
                                                onCancel: a
                                            }
                                        }));
                                    case 8:
                                        return r = Me({
                                            tenantRules: n.tenantRules.join(","),
                                            domainRules: n.domainRules.join(","),
                                            status: t
                                        }, X.current ? {
                                            rl: X.current
                                        } : {}), a.next = 11, d.d.patchRules(V.domainId, r);
                                    case 11:
                                        Q({
                                            selection: []
                                        }), D(Me(Me({}, V), {}, {
                                            page: $.page
                                        })), I(M);
                                    case 14:
                                    case "end":
                                        return a.stop()
                                }
                            }), a)
                        })))
                    },
                    ae = function() {
                        var e = Ie(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.b.checkSessionId();
                                    case 2:
                                        if (!($.selection.length > 1)) {
                                            e.next = 5;
                                            break
                                        }
                                        return Object(g.b)(), e.abrupt("return");
                                    case 5:
                                        Q({
                                            mode: Ue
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
                    ne = function(e) {
                        return Ie(regeneratorRuntime.mark((function t() {
                            var a, n, r, l, c, i, o;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, m.b.checkSessionId();
                                    case 2:
                                        if (0 !== $.selection.length) {
                                            t.next = 5;
                                            break
                                        }
                                        return Object(g.c)(), t.abrupt("return");
                                    case 5:
                                        return t.prev = 5, a = $.selection[0].startsWith("T") ? $.selection[0].slice(1) : $.selection[0], n = {
                                            moveOffset: e
                                        }, t.next = 10, d.d.changeRuleOrder(M, a, n);
                                    case 10:
                                        return r = t.sent, l = r.data.page, t.next = 14, D(Me(Me({}, V), {}, {
                                            page: l
                                        }));
                                    case 14:
                                        Q({
                                            page: l
                                        }), t.next = 21;
                                        break;
                                    case 17:
                                        t.prev = 17, t.t0 = t.catch(5), o = null !== (c = null === (i = t.t0.response) || void 0 === i ? void 0 : i.data) && void 0 !== c ? c : {}, "NOT_EXIST" === o.code && Object(g.a)();
                                    case 21:
                                    case "end":
                                        return t.stop()
                                }
                            }), t, null, [
                                [5, 17]
                            ])
                        })))
                    },
                    re = function() {
                        return $.selection.reduce((function(e, t) {
                            return t.startsWith("T") ? Me(Me({}, e), {}, {
                                tenantRules: [].concat(Ce(e.tenantRules), [t.slice(1)])
                            }) : Me(Me({}, e), {}, {
                                domainRules: [].concat(Ce(e.domainRules), [t])
                            })
                        }), {
                            tenantRules: [],
                            domainRules: []
                        })
                    },
                    le = function() {
                        var a = Ie(regeneratorRuntime.mark((function a() {
                            return regeneratorRuntime.wrap((function(a) {
                                for (;;) switch (a.prev = a.next) {
                                    case 0:
                                        return a.next = 2, m.b.checkSessionId();
                                    case 2:
                                        if (!(P.rulesTotal >= O.d)) {
                                            a.next = 4;
                                            break
                                        }
                                        return a.abrupt("return", Object(p.c)({
                                            type: "alert",
                                            title: e("audit.mon.receivedmail.layer.policynumexceed"),
                                            onConfirm: p.c.close
                                        }));
                                    case 4:
                                        t.push("#rule/new/".concat(c, "/0/0"));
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
                    ce = function(e) {
                        return function() {
                            t.push("#rule/".concat(e.id, "/").concat(e.domainId, "/").concat(e.ruleId, "/0"), {
                                rl: X.current
                            })
                        }
                    },
                    ie = function(e) {
                        return function() {
                            return t.push("#".concat(e.id, "/filtered"), Me(Me({}, e), {}, {
                                rangeName: Object(T.a)(V.domainId, o)
                            }))
                        }
                    };
                return Object(n.useEffect)((function() {
                    $.isSearchDetailOpened && !J && Q({
                        isSearchDetailOpened: !1
                    })
                }), [f]), Object(n.useEffect)((function() {
                    P && (Z.current = !0, $.mode === He && Q({
                        selection: []
                    }), D(Me(Me({}, V), {}, {
                        page: $.page
                    })))
                }), [$.page]), Object(n.useEffect)((function() {
                    P && (0 < P.totalPages && P.totalPages < $.page ? Q({
                        page: P.totalPages
                    }) : (Z.current || $.mode === Ue) && (Z.current = !1, J ? window.scrollTo(0, 0) : z.current && setTimeout((function() {
                        var e = $.selection[0],
                            t = P.rules.findIndex((function(t) {
                                return t.gid === e
                            }));
                        if (e && -1 !== t) {
                            var a = z.current.querySelectorAll(".lw_tr")[t];
                            Object(g.f)(a, z.current) || null == a || a.scrollIntoView({
                                behavior: "smooth"
                            })
                        } else {
                            var n = z.current.querySelector(".lw_tr");
                            if (Object(g.f)(n, z.current)) return;
                            null == n || n.scrollIntoView({
                                behavior: "smooth"
                            })
                        }
                    }), 0)))
                }), [P]), r.a.createElement(b.c, {
                    breadcrumbs: [{
                        label: e("audit.mon.lbl.monitoring")
                    }]
                }, r.a.createElement(b.b, {
                    className: "monitoring fix_layout",
                    headless: $.isSearchDetailOpened,
                    title: e("audit.mon.receivedMail.contHeader.title"),
                    guide: "/adm-mtrmlreceive-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    tabs: x.a,
                    task: !J && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: le
                    }, e("audit.mon.btn.addRule"))
                }, r.a.createElement("div", {
                    className: "tb_wrap"
                }, r.a.createElement("div", {
                    className: i()("tb_info_area", {
                        open_option: $.isSearchDetailOpened,
                        editing: !s.a.isEmpty($.selection) || $.mode === Ue
                    })
                }, r.a.createElement(k.e, {
                    query: V,
                    onChangeQuery: G,
                    onSearch: function() {
                        var e = V.domainId !== c,
                            t = Object.keys(V).some((function(e) {
                                return !["domainId", "rl"].includes(e)
                            }));
                        Q({
                            searchStatus: t ? Ge : e ? Be : Ve
                        }), H(V.domainId), I(V.domainId), 1 === $.page ? D(Me(Me({}, V), {}, {
                            page: $.page
                        })) : Q({
                            page: 1
                        }), X.current = V.rl
                    },
                    filters: [{
                        name: "ruleNo",
                        label: e("audit.listHeader.ruleId"),
                        type: k.h,
                        initialValue: ""
                    }, {
                        name: "title",
                        label: e("audit.listHeader.ruleTitle"),
                        type: k.h,
                        initialValue: ""
                    }, {
                        name: "author",
                        label: e("audit.listHeader.author"),
                        type: k.i,
                        initialValue: ""
                    }, {
                        name: "activated",
                        label: e("audit.listHeader.useStatus"),
                        type: k.g,
                        initialValue: "Y",
                        options: [{
                            value: "Y",
                            label: e("audit.mon.lbl.inuse")
                        }, {
                            value: "N",
                            label: e("audit.mon.lbl.stop")
                        }]
                    }],
                    rulesTotal: S,
                    onChangeDetailOpened: function(e) {
                        Q({
                            isSearchDetailOpened: e
                        })
                    }
                }), r.a.createElement("div", {
                    className: "editing_bar"
                }, $.mode !== Ue && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: ee
                }, e("audit.btn.delete")), Y ? r.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: te("off")
                }, e("audit.lbl.disable")) : r.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: te("on")
                }, e("audit.lbl.enable")), $.searchStatus !== Ge && r.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: ae
                }, e("mon.mail.changeorder.lbl"))), $.mode === Ue && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: ne(d.b.UP)
                }, e("mon.mail.changeorder.front")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: ne(d.b.DOWN)
                }, e("mon.mail.changeorder.Back")), r.a.createElement("div", {
                    className: "side_cover"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lwds_button",
                    onClick: function() {
                        Q({
                            mode: He,
                            selection: []
                        })
                    }
                }, e("common.complete")))))), r.a.createElement(h.d, {
                    selection: $.selection,
                    onChangeSelection: function(e) {
                        if ($.mode === Ue && e.length > 1) Object(g.b)();
                        else {
                            var t = e.filter((function(e) {
                                return "Y" === P.rules.find((function(t) {
                                    return t.gid == e
                                })).activated
                            }));
                            W(t.length), Q({
                                selection: e
                            })
                        }
                    }
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_mail_policy"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th chk"
                }, r.a.createElement(h.c, null)), r.a.createElement("div", {
                    className: "lw_th cont"
                }, e("audit.listHeader.ruleTitle")), r.a.createElement("div", {
                    className: "lw_th status"
                }, e("audit.listHeader.useStatus")), r.a.createElement("div", {
                    className: "lw_th filtered"
                }, e("audit.listHeader.filteredCount"), r.a.createElement(l.c, null, e("audit.mon.inRule.search.guide"))), r.a.createElement("div", {
                    className: "lw_th id"
                }, e("audit.listHeader.ruleId")), r.a.createElement("div", {
                    className: "lw_th admin"
                }, e("audit.listHeader.author")), r.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")))), 0 === (null == P ? void 0 : P.rules.length) && r.a.createElement(_.a, {
                    isSearched: $.searchStatus !== Ve,
                    type: "mail"
                }), (null == P ? void 0 : P.rules.length) > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: z
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_mail_policy"
                }, P.rules.map((function(t) {
                    return r.a.createElement("div", {
                        key: t.id,
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td chk"
                    }, r.a.createElement(h.b, {
                        name: t.gid
                    })), r.a.createElement("div", {
                        className: "lw_td cont"
                    }, r.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(E.a)(ce(t))
                    }, r.a.createElement("span", null, t.title))), r.a.createElement("div", {
                        className: "lw_td status"
                    }, "Y" === t.activated ? r.a.createElement("em", {
                        className: "point"
                    }, e("audit.mon.lbl.inuse")) : e("audit.mon.lbl.stop")), r.a.createElement(N.a, {
                        count: t.filteredCount,
                        onClick: ie(t)
                    }), r.a.createElement("div", {
                        className: "lw_td id",
                        title: e("audit.listHeader.ruleId")
                    }, t.id), r.a.createElement("div", {
                        className: "lw_td admin"
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("span", {
                        className: "name"
                    }, t.authorName), r.a.createElement("span", {
                        className: "email"
                    }, t.author))), r.a.createElement("div", {
                        className: "lw_td date"
                    }, r.a.createElement(w.b, {
                        dateTime: t.createdTime
                    })))
                })))))), !(null == P || !P.rulesTotal) && r.a.createElement(y.c, {
                    itemTotal: P.rulesTotal,
                    itemMaxCountPerPage: 50,
                    page: $.page,
                    onChangePage: function(e) {
                        return Q({
                            page: e
                        })
                    }
                })), r.a.createElement(b.e, {
                    hash: "#:ruleId/filtered"
                }, r.a.createElement(F, null)), r.a.createElement(b.e, {
                    hash: "#rule/:newOrRuleId/:domainId/:gid/:logTimestamp",
                    onBack: function() {
                        var e, a = t.location,
                            n = a.state,
                            r = a.pathname;
                        t.push(null !== (e = null == n ? void 0 : n.backPath) && void 0 !== e ? e : r)
                    }
                }, r.a.createElement(Ae, {
                    onSave: function(e) {
                        if (e) {
                            Q({
                                selection: []
                            }), D(Me(Me({}, V), {}, {
                                page: $.page
                            }));
                            var t = document.querySelector(".lw_table_scroll");
                            t && (t.scrollTop = 0)
                        } else D(Me(Me({}, V), {}, {
                            page: $.page
                        }));
                        I(M)
                    }
                })))
            }
            t.default = function() {
                return r.a.createElement(f.c, null, r.a.createElement(We, null))
            }
        }
    }
]);
//# sourceMappingURL=1196.913a5c846e46242ec9ea.js.map