(window.webpackJsonp = window.webpackJsonp || []).push([
    [1272], {
        2165: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                i = a(1691);
            t.a = [{
                label: r.a.createElement(i.a, null, (function(e) {
                    return e("audit.mon.lbl.manageRule")
                })),
                link: "/monitoring/drive/rules"
            }, {
                label: r.a.createElement(i.a, null, (function(e) {
                    return e("audit.mon.lbl.monitoring")
                })),
                link: "/monitoring/drive/logs"
            }]
        },
        2166: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return n
            }));
            var n = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
        },
        2647: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return ae
            }));
            var n = a(0),
                r = a.n(n),
                i = a(214),
                l = a(10),
                o = a(139),
                c = a(143),
                u = a(1694),
                s = a(28),
                m = a(1715),
                d = a(1717),
                f = a(6),
                v = a(1713),
                p = a(15),
                b = a(1693),
                y = a(1726),
                E = a(2019);

            function h(e) {
                var t = E.find((function(t) {
                    return t[0] === e
                }));
                return t ? "".concat(e.split("/")[1], " ").concat(t[1].replace("GMT", "GMT ")) : ""
            }
            var g = a(37),
                N = a(2166),
                w = a(1997),
                O = a(1745),
                _ = a(1992),
                j = a(1929),
                S = a(2165),
                I = a(140);

            function P(e) {
                return (P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var T = ["count", "date", "size", "auditContent"];

            function k(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function D(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? k(Object(a), !0).forEach((function(t) {
                        C(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : k(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function C(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != P(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != P(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == P(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function x(e, t, a, n, r, i, l) {
                try {
                    var o = e[i](l),
                        c = o.value
                } catch (e) {
                    return void a(e)
                }
                o.done ? t(c) : Promise.resolve(c).then(n, r)
            }

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return H(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? H(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function H(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var A = function(e) {
                    return I.DateTime.fromFormat(e, "yyyy-LL-dd HH:mm:ss").toFormat("yyyyLLdd")
                },
                z = function(e) {
                    return e
                };

            function R() {
                var e, t = Object(b.g)().state,
                    a = t.count,
                    i = t.date,
                    l = t.size,
                    u = t.auditContent,
                    s = function(e, t) {
                        if (null == e) return {};
                        var a, n, r = function(e, t) {
                            if (null == e) return {};
                            var a = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== t.indexOf(n)) continue;
                                    a[n] = e[n]
                                } return a
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < i.length; n++) a = i[n], -1 === t.indexOf(a) && {}.propertyIsEnumerable.call(e, a) && (r[a] = e[a])
                        }
                        return r
                    }(t, T),
                    m = Object(p.e)().data,
                    d = m.tenantId,
                    f = m.domainId,
                    v = m.isTenantTopManager,
                    E = m.timezone,
                    N = Object(n.useRef)(),
                    w = function(e) {
                        var t = {};
                        return Object.entries(e).filter((function(e) {
                            var t = L(e, 2),
                                a = t[0],
                                n = t[1];
                            return "domainId" === a || !!n
                        })).forEach((function(e) {
                            var a = L(e, 2),
                                n = a[0],
                                r = a[1];
                            "startDate" === n || "endDate" === n ? t[n] = A(r) : "domainId" === n && r ? (t.rangeName = "domain", t[n] = r) : "domainId" !== n || r ? t[n] = r : (t.rangeName = v ? "tenant" : "domain", t[n] = f)
                        })), t.tenantId = d, t.convert = "Y", t
                    },
                    O = L(Object(n.useState)(), 2),
                    _ = O[0],
                    j = O[1],
                    S = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var a, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, c.c.getLogs("drive", w(t));
                                    case 3:
                                        a = e.sent, n = {
                                            firstKey: a.data.firstKey,
                                            lastKey: a.data.lastKey,
                                            isFirstPage: a.data.isFirstPage,
                                            isLastPage: a.data.isLastPage,
                                            items: a.data.data.map(z),
                                            firstTimestamp: a.data.firstTimestamp,
                                            lastTimestamp: a.data.lastTimestamp
                                        }, j(n), e.next = 11;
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
                                var i = e.apply(t, a);

                                function l(e) {
                                    x(i, n, r, l, o, "next", e)
                                }

                                function o(e) {
                                    x(i, n, r, l, o, "throw", e)
                                }
                                l(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }();
                Object(n.useEffect)((function() {
                    S(D({}, s))
                }), []);
                var I = L(Object(n.useState)(0), 2),
                    P = I[0],
                    k = I[1],
                    C = Object(o.a)().t;
                return r.a.createElement(b.d, {
                    className: "monitoring fix_layout",
                    title: C("audit.mon.drive.detail.title")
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
                }, C("audit.monitoring.drive.monitoringCriteria")), "".concat(C("audit.monitoring.drive.monitoringCriteria"), " / "), r.a.createElement("em", null, u.replace(/[^0-9]/g, "")), C("audit.monitoring.drive.fileCount")), r.a.createElement("p", {
                    className: "info"
                }, r.a.createElement("span", {
                    className: "tit"
                }, C("audit.monitoring.drive.monitoringTime")), "".concat(i, " /"), " ", r.a.createElement("em", null, a), C("audit.mon.lbl.total"), " ", "(".concat(l, ")"))), r.a.createElement("div", {
                    className: "task_sub"
                }, r.a.createElement("p", {
                    className: "txt"
                }, "· ".concat(h(E)))))), r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_filtered"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th num"
                }, "No"), r.a.createElement("div", {
                    className: "lw_th cont"
                }, C("audit.mon.drive.detail.fileName")), r.a.createElement("div", {
                    className: "lw_th date"
                }, C("audit.mon.drive.detail.date")), r.a.createElement("div", {
                    className: "lw_th svctype"
                }, C("audit.listHeader.svctype")), r.a.createElement("div", {
                    className: "lw_th volume"
                }, C("audit.mon.drive.detail.fileSize")), r.a.createElement("div", {
                    className: "lw_th path"
                }, C("audit.mon.drive.detail.fileLoc")))), (null == _ ? void 0 : _.items.length) > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: N
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_filtered"
                }, _.items.map((function(e, t) {
                    return r.a.createElement("div", {
                        key: e.id,
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td num"
                    }, t + 1), r.a.createElement("div", {
                        className: "lw_td cont"
                    }, r.a.createElement("p", {
                        className: "tit"
                    }, r.a.createElement("span", null, e.spath.substring(e.spath.lastIndexOf("/") + 1)))), r.a.createElement("div", {
                        className: "lw_td date"
                    }, e.date), r.a.createElement("div", {
                        className: "lw_td svctype"
                    }, e.service), r.a.createElement("div", {
                        className: "lw_td volume"
                    }, Object(y.h)(e.tSize)), r.a.createElement("div", {
                        className: "lw_td path"
                    }, r.a.createElement("p", null, e.spath.substring(0, e.spath.lastIndexOf("/") + 1))))
                }))))), _ && r.a.createElement("div", {
                    className: "text_pagination"
                }, 0 !== P && r.a.createElement("a", {
                    href: "#",
                    className: "page_prev ico_prev",
                    onClick: Object(g.a)((function() {
                        S(D(D({}, s), {
                            key: _.firstKey,
                            timestamp: _.firstTimestamp,
                            backward: !0
                        })).then((function() {
                            var e, t;
                            k(P - 1), (null == N || null === (e = N.current) || void 0 === e ? void 0 : e.scrollTo) && (null == N || null === (t = N.current) || void 0 === t || t.scrollTo(0, 0)), window.scrollTo(0, 0)
                        }))
                    }))
                }, C("audit.list.prev")), (null == _ || null === (e = _.items) || void 0 === e ? void 0 : e.length) > 0 && !_.isLastPage && r.a.createElement("a", {
                    href: "#",
                    className: "page_next ico_next",
                    onClick: Object(g.a)((function() {
                        S(D(D({}, s), {
                            key: _.lastKey,
                            timestamp: _.lastTimestamp
                        })).then((function() {
                            var e, t;
                            k(P + 1), (null == N || null === (e = N.current) || void 0 === e ? void 0 : e.scrollTo) && (null == N || null === (t = N.current) || void 0 === t || t.scrollTo(0, 0)), window.scrollTo(0, 0)
                        }))
                    }))
                }, C("audit.list.next"))))
            }

            function F(e) {
                return (F = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, i, l, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = i.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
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

            function U(e, t, a, n, r, i, l) {
                try {
                    var o = e[i](l),
                        c = o.value
                } catch (e) {
                    return void a(e)
                }
                o.done ? t(c) : Promise.resolve(c).then(n, r)
            }

            function V(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function G(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? V(Object(a), !0).forEach((function(t) {
                        $(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : V(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function $(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != F(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != F(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == F(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var q = f.a.DRIVE_MANAGER_URL,
                J = "",
                Q = "UPLOAD",
                W = "DOWNLOAD",
                Y = "LINK",
                B = "#downloadLog",
                X = {
                    date: l.a.t("audit.mon.drive.detail.date"),
                    fileName: l.a.t("audit.mon.drive.detail.fileName"),
                    fileSize: l.a.t("audit.mon.drive.detail.fileSize"),
                    filePath: l.a.t("audit.mon.drive.detail.fileLoc"),
                    fileOrigin: l.a.t("audit.mon.drive.detail.viewOriginalFile")
                },
                Z = function(e) {
                    return e
                },
                ee = function(e) {
                    return {
                        date: e.date,
                        fileName: e.fileName,
                        fileSize: e.size,
                        filePath: e.filePath,
                        fileOrigin: function(t) {
                            return r.a.createElement("a", {
                                href: "#",
                                className: "link",
                                onClick: Object(g.a)((function() {
                                    return t({
                                        driveId: e.oid,
                                        auditFileId: e.resno,
                                        ruleNo: e.ruleNo
                                    })
                                }))
                            }, e.fileName)
                        }
                    }
                };

            function te() {
                var e = Object(o.a)().t,
                    t = Object(p.e)().data,
                    a = t.instance,
                    l = t.timezone,
                    m = Object(b.f)(),
                    f = Object(n.useRef)(),
                    E = Object(j.c)(),
                    I = E.data,
                    P = E.handleSubmitSearchForm,
                    T = E.initialQueryParams,
                    k = E.handleClickListItemEventTarget,
                    D = E.searchDetailOpened,
                    C = E.handleChangeSearchDetailOpened,
                    x = E.openedListItemDetail,
                    L = E.handleClickListItemDetailClose,
                    H = E.validateLogSearchForm,
                    A = E.handleErrorLogSearchForm,
                    z = E.openMonitoringReport,
                    F = E.queryData,
                    M = E.handleLogDownload,
                    V = E.handleRuleClick,
                    $ = E.isSmallView,
                    Z = E.currentPageIndex,
                    ee = G(G({}, T), {}, {
                        actionType: J
                    }),
                    te = function(e) {
                        var t = e.driveId,
                            n = e.auditFileId,
                            r = e.ruleNo;
                        Object(d.a)({
                            url: "".concat(q, "/rl/").concat(s.f[a], "/r/v1/drives/").concat(t, "/audit-files/").concat(n, "/download"),
                            method: "get",
                            params: {
                                serviceCd: "AUDIT_MONITORING_LOGS",
                                ruleNo: r
                            }
                        })
                    },
                    ae = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var a, n, r, i, l, o, u, s;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (a = t.id, n = t.actionKey, r = t.count, i = t.email, l = t.date, o = t.linkNo, u = t.size, s = t.auditContent, n !== Q && n !== W) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.next = 4, c.b.checkSessionId();
                                    case 4:
                                        r > 1 ? m.push(B, G(G({}, F), {}, {
                                            startDate: l,
                                            endDate: l,
                                            email: i,
                                            action: "DN",
                                            date: l,
                                            count: r,
                                            size: u,
                                            auditContent: s
                                        })) : k(a)(), e.next = 8;
                                        break;
                                    case 7:
                                        m.push("/security/drive-links#detail/".concat(o));
                                    case 8:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                a = arguments;
                            return new Promise((function(n, r) {
                                var i = e.apply(t, a);

                                function l(e) {
                                    U(i, n, r, l, o, "next", e)
                                }

                                function o(e) {
                                    U(i, n, r, l, o, "throw", e)
                                }
                                l(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }();
                return Object(n.useEffect)((function() {
                    $ ? window.scrollTo(0, 0) : f.current && (f.current.scrollTop = 0)
                }), [Z]), r.a.createElement(b.c, {
                    breadcrumbs: [{
                        label: e("audit.mon.lbl.monitoring")
                    }]
                }, r.a.createElement(b.b, {
                    className: "monitoring fix_layout",
                    headless: D,
                    title: e("audit.mon.drive.contHeader.title"),
                    guide: "/adm-mtrdr-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    tabs: S.a,
                    task: r.a.createElement(r.a.Fragment, null, !$ && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: z
                    }, e("audit.mon.btn.openReport")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onMouseDown: M,
                        disabled: !(I && I.logItems.length > 0)
                    }, e("audit.btn.downloadLogs")))
                }, r.a.createElement("div", {
                    className: "tb_wrap"
                }, r.a.createElement(v.b, {
                    initialValues: ee,
                    validate: H,
                    onError: A,
                    onSubmit: P
                }, r.a.createElement(_.a, {
                    detailOpened: D,
                    onChangeDetailOpened: C
                }, r.a.createElement(_.a.DetailItem, {
                    label: e("audit.monitoring.filter.action_type")
                }, r.a.createElement(v.a, {
                    type: O.g,
                    name: "actionType",
                    options: [{
                        value: J,
                        label: e("audit.lbl.all")
                    }, {
                        value: Q,
                        label: e("audit.log.drive.actionType.UP")
                    }, {
                        value: W,
                        label: e("audit.log.drive.actionType.DN")
                    }, {
                        value: Y,
                        label: e("audit.monitoring.drive.action_type.LINK")
                    }]
                })), r.a.createElement(_.a.DetailItem, {
                    label: e("audit.listHeader.user")
                }, r.a.createElement(v.a, {
                    type: O.i,
                    name: "email",
                    initialValue: ""
                })), r.a.createElement(_.a.DetailItem, {
                    label: e("audit.listHeader.fileName")
                }, r.a.createElement(v.a, {
                    type: O.h,
                    name: "fileName",
                    initialValue: ""
                })), r.a.createElement(_.a.DetailItem, {
                    label: e("audit.listHeader.policyId")
                }, r.a.createElement(v.a, {
                    type: O.h,
                    name: "ruleNo",
                    initialValue: ""
                })))), r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_drive"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th cont"
                }, e("audit.listHeader.fileFolderName")), r.a.createElement("div", {
                    className: "lw_th id"
                }, e("audit.listHeader.policyId")), r.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")), r.a.createElement("div", {
                    className: "lw_th user"
                }, e("audit.listHeader.user")), r.a.createElement("div", {
                    className: "lw_th svctype"
                }, e("audit.listHeader.auditType")), r.a.createElement("div", {
                    className: "lw_th svctype"
                }, e("audit.listHeader.auditContent")), r.a.createElement("div", {
                    className: "lw_th volume"
                }, e("audit.listHeader.fileSize")), r.a.createElement("div", {
                    className: "lw_th path"
                }, e("audit.listHeader.location")))), I && 0 === I.logItems.length && r.a.createElement(i.h, {
                    icon: "search",
                    desc: e("mmbr.list.emptytxt.search")
                }), I && I.logItems.length > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: f
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_drive"
                }, I.logItems.map((function(t) {
                    return r.a.createElement("div", {
                        key: t.id,
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td cont",
                        title: e("audit.listHeader.fileFolderName")
                    }, r.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(g.a)((function() {
                            ae(t)
                        }))
                    }, r.a.createElement("span", null, t.count > 1 ? e("audit.monitoring.drive.domainCount", {
                        n1: t.fileName,
                        n2: t.count - 1
                    }) : t.fileName))), r.a.createElement("div", {
                        className: "lw_td id",
                        title: e("audit.listHeader.policyId")
                    }, r.a.createElement("a", {
                        href: "#",
                        className: "rule",
                        onClick: Object(g.a)((function() {
                            return V(t.ruleNo, t.domainId, t.timestamp || 1)
                        }))
                    }, t.ruleNo)), r.a.createElement("div", {
                        className: "lw_td date",
                        title: e("audit.monitoring.mail.ipfilters.date")
                    }, r.a.createElement(y.a, {
                        date: t.date
                    })), r.a.createElement("div", {
                        className: "lw_td user",
                        title: e("audit.listHeader.user")
                    }, r.a.createElement("div", {
                        className: "box"
                    }, t.name || t.email ? r.a.createElement(w.a, {
                        name: t.name,
                        email: t.email,
                        userId: t.uuid
                    }) : N.a.test(t.uuid) && r.a.createElement("span", {
                        className: "name"
                    }, t.uuid))), r.a.createElement("div", {
                        className: "lw_td svctype",
                        title: e("audit.listHeader.auditType")
                    }, t.action), r.a.createElement("div", {
                        className: "lw_td svctype",
                        title: e("audit.listHeader.auditContent")
                    }, t.auditContent), r.a.createElement("div", {
                        className: "lw_td volume",
                        title: e("audit.listHeader.fileSize")
                    }, t.size), r.a.createElement("div", {
                        className: "lw_td path",
                        title: e("audit.listHeader.location")
                    }, t.filePath))
                }))))), r.a.createElement(j.a, null)), x && r.a.createElement(u.a, null, r.a.createElement("div", {
                    className: "ly_common ly_page ly_info_detail ly_info_detail_drive"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, e("audit.mon.drive.detail.title")), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("dl", {
                    className: "info_list"
                }, Object.entries(x).map((function(e) {
                    var t = K(e, 2),
                        a = t[0],
                        i = t[1];
                    return r.a.createElement(n.Fragment, {
                        key: a
                    }, r.a.createElement("dt", null, X[a]), r.a.createElement("dd", null, "fileOrigin" === a ? i(te) : i))
                })), r.a.createElement("dd", {
                    className: "time"
                }, r.a.createElement("p", null, "· ".concat(h(l)))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: L
                }, e("audit.btn.close")))), r.a.createElement(b.e, {
                    hash: B
                }, r.a.createElement(R, null)))
            }

            function ae() {
                return r.a.createElement(m.c, null, r.a.createElement(j.b, {
                    monitorType: "drive",
                    logToItem: Z,
                    logToDetailItem: ee
                }, r.a.createElement(te, null)))
            }
        }
    }
]);
//# sourceMappingURL=1272.92c4f714151bcc4fc2a4.js.map