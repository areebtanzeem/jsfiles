(window.webpackJsonp = window.webpackJsonp || []).push([
    [1224], {
        1709: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return r
            })), a.d(t, "g", (function() {
                return l
            })), a.d(t, "c", (function() {
                return i
            })), a.d(t, "b", (function() {
                return c
            })), a.d(t, "d", (function() {
                return u
            })), a.d(t, "f", (function() {
                return m
            })), a.d(t, "e", (function() {
                return d
            }));
            var n = a(140),
                r = ["byte", "KB", "MB", "GB", "TB"];

            function l(e, t) {
                var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var l = r.findIndex((function(e) {
                        return e === a
                    })),
                    i = r.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, i - l)).toFixed(n)
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : c(o(t, e), a)
            }

            function o(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function c(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(a)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(a)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(a)).concat(t, "MB") : "".concat((e / 1024).toFixed(a)).concat(t, "KB")
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    a = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var r = Object.assign({}, a ? {
                    zone: a
                } : {});
                return n.DateTime.fromMillis(e, r).toFormat(t)
            }

            function m(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? n.DateTime.fromISO(e).toFormat(t) : ""
            }

            function d(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        1759: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return l
            })), a.d(t, "d", (function() {
                return i
            })), a.d(t, "b", (function() {
                return o
            })), a.d(t, "c", (function() {
                return c
            })), a.d(t, "e", (function() {
                return v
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
                i = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("audit.mon.lbl.authAlert3"),
                        onConfirm: r.c.close
                    })
                },
                o = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("mon.mail.changeorder.multi.alertTitle"),
                        description: n.a.t("mon.mail.changeorder.multi.alertcontent"),
                        onConfirm: r.c.close
                    })
                },
                c = function() {
                    return Object(r.c)({
                        type: "alert",
                        title: n.a.t("audit.mon.label.selectRule"),
                        onConfirm: r.c.close
                    })
                },
                u = a(0),
                m = a.n(u),
                d = a(7),
                s = a.n(d);

            function f(e) {
                return function(e) {
                    if (Array.isArray(e)) return p(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || y(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = l.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || y(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                if (e) {
                    if ("string" == typeof e) return p(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? p(e, t) : void 0
                }
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var v = function(e, t) {
                    return e.split(t).map((function(e) {
                        return m.a.createElement("span", {
                            key: e
                        }, e, m.a.createElement("br", null))
                    }))
                },
                h = function(e, t) {
                    return e < t ? -1 : e > t ? 1 : 0
                },
                g = function(e, t) {
                    return Object.entries(e).every((function(e) {
                        var a = b(e, 2),
                            n = a[0],
                            r = a[1],
                            l = t[n],
                            i = s.a.isArray(r) ? f(r).sort(h) : r,
                            o = s.a.isArray(l) ? f(l).sort(h) : l;
                        return s.a.isEqual(i, o)
                    }))
                },
                E = function(e, t) {
                    if (!e || !t) return !1;
                    var a = e.getBoundingClientRect(),
                        n = t.getBoundingClientRect();
                    return a.top < n.bottom && a.bottom > n.top && a.left < n.right && a.right > n.left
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
        2162: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                l = a(45),
                i = a(1692),
                o = a(143),
                c = a(1717),
                u = a(6),
                m = a(37),
                d = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function i(e) {
                            try {
                                c(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                c(n.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, o)
                        }
                        c((n = n.apply(e, t || [])).next())
                    }))
                };
            t.a = function(e) {
                var t = e.service,
                    a = e.params;
                return r.a.createElement("a", {
                    href: "#",
                    className: "link",
                    onClick: Object(m.a)((function() {
                        return d(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, o.b.checkSessionId();
                                    case 2:
                                        Object(c.a)({
                                            url: "".concat(u.a.AUDIT_URL, "/audit/watch/monitoring/api/v2/").concat(t, "/download"),
                                            method: "get",
                                            isMobile: l.isMobile,
                                            params: a
                                        });
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }))
                }, r.a.createElement(i.a, {
                    i18nKey: "audit.mon.layer.detail.viewContent"
                }))
            }
        },
        2163: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return i
            }));
            var n = a(1728),
                r = a(1943),
                l = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function i(e) {
                            try {
                                c(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                c(n.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, o)
                        }
                        c((n = n.apply(e, t || [])).next())
                    }))
                },
                i = function(e) {
                    return function(t, a) {
                        return l(void 0, void 0, void 0, regeneratorRuntime.mark((function l() {
                            var i, o, c, u, m;
                            return regeneratorRuntime.wrap((function(l) {
                                for (;;) switch (l.prev = l.next) {
                                    case 0:
                                        return i = a.domainId, o = a.isTenantTopManager, c = a.tenantId, u = {
                                            domainId: i,
                                            tenantId: c,
                                            rangeName: Object(r.a)(i, o),
                                            messageId: t.messageid,
                                            sessionId: t.sessionid,
                                            from: t.fromaddr,
                                            to: t.rcptto
                                        }, l.next = 4, n.g.getMailForwardInfo(e, u);
                                    case 4:
                                        return m = l.sent, l.abrupt("return", {
                                            forwardInfos: m.data.result
                                        });
                                    case 6:
                                    case "end":
                                        return l.stop()
                                }
                            }), l)
                        })))
                    }
                }
        },
        2527: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                l = a(214),
                i = a(1692),
                o = a(139),
                c = a(1694),
                u = a(1715),
                m = a(1713),
                d = a(1693),
                s = a(1700),
                f = a(1726),
                b = a(1709),
                y = a(1997),
                p = a(2162),
                v = a(2163),
                h = a(1759),
                g = a(1992),
                E = a(2159),
                w = a(2009),
                I = a(1929),
                N = a(2160);

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = l.call(a)).done) && (o.push(n.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || O(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e) {
                return function(e) {
                    if (Array.isArray(e)) return S(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || O(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, t) {
                if (e) {
                    if ("string" == typeof e) return S(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? S(e, t) : void 0
                }
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var x = {
                    date: "audit.mon.layer.detail.appliedDate",
                    subject: "audit.mon.layer.detail.title",
                    from: "audit.mon.layer.detail.sender",
                    rcpto: "audit.mon.layer.detail.receiver",
                    mailsize: "audit.mon.layer.detail.mailSize",
                    attachnames: "audit.mon.layer.detail.attachedFile",
                    ruleResult: "audit.mon.layer.detail.result",
                    mailContent: "audit.mon.layer.detail.content"
                },
                A = function(e) {
                    return Object.assign(Object.assign({}, e), {
                        attachnames: e.allAttachments ? Object(h.e)(e.allAttachments, "\n") : Object(h.e)(e.attachnames, ",")
                    })
                },
                C = function(e) {
                    var t = [].concat(j(e.policyResultList), j(e.forwardInfos));
                    return {
                        date: e.date,
                        subject: e.subject,
                        from: r.a.createElement(r.a.Fragment, null, e.fromname, " ", r.a.createElement("span", {
                            className: "email"
                        }, e.fromaddr)),
                        rcpto: r.a.createElement(r.a.Fragment, null, e.rcpttoName, " ", r.a.createElement("span", {
                            className: "email"
                        }, e.rcptto)),
                        mailsize: Object(b.c)(Number(e.mailsize), "byte", " "),
                        attachnames: e.attachnames,
                        ruleResult: t.map((function(e, t) {
                            var a = (e || "").toLocaleLowerCase().startsWith("fail reason");
                            return r.a.createElement(n.Fragment, {
                                key: "result_".concat(t)
                            }, e, " ", a && r.a.createElement(s.d, {
                                direction: "right_top"
                            }, r.a.createElement("p", {
                                className: "msg"
                            }, r.a.createElement(i.a, {
                                i18nKey: "audit.mon.layer.detail.failresult"
                            }))), r.a.createElement("br", null))
                        })),
                        mailContent: r.a.createElement(p.a, {
                            service: "received-mail",
                            params: {
                                email: e.rcptto,
                                restoreId: e.auditrestoreid,
                                rl: e.rl,
                                domainId: e.domainId,
                                ruleNo: e.auditruleid
                            }
                        })
                    }
                },
                M = function() {
                    var e, t = Object(o.a)().t,
                        a = Object(I.c)(),
                        i = a.data,
                        u = a.handleSubmitSearchForm,
                        s = a.initialQueryParams,
                        b = a.searchDetailOpened,
                        p = a.handleChangeSearchDetailOpened,
                        v = a.openedListItemDetail,
                        h = a.handleClickListItemEventTarget,
                        j = a.handleClickListItemDetailClose,
                        O = a.validateLogSearchForm,
                        S = a.handleErrorLogSearchForm,
                        A = a.openMonitoringReport,
                        C = a.handleLogDownload,
                        M = a.handleRuleClick,
                        k = a.isSmallView,
                        F = a.currentPageIndex,
                        R = Object(n.useRef)(null);
                    return Object(n.useEffect)((function() {
                        k ? window.scrollTo(0, 0) : R.current && (R.current.scrollTop = 0)
                    }), [F]), r.a.createElement(d.c, {
                        breadcrumbs: [{
                            label: t("audit.mon.lbl.monitoring")
                        }]
                    }, r.a.createElement(d.b, {
                        className: "monitoring fix_layout",
                        headless: b,
                        title: t("audit.mon.receivedMail.contHeader.title"),
                        guide: "/adm-mtrmlreceive-qm",
                        warnningRibbon: t("audit.policy.guidemessage"),
                        tabs: N.a,
                        task: r.a.createElement(r.a.Fragment, null, !k && r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: A
                        }, t("audit.mon.btn.openReport")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onMouseDown: C,
                            disabled: !(i && i.logItems.length > 0)
                        }, t("audit.btn.downloadLogs")))
                    }, r.a.createElement("div", {
                        className: "tb_wrap"
                    }, r.a.createElement(m.b, {
                        initialValues: s,
                        validate: O,
                        onError: S,
                        onSubmit: u
                    }, r.a.createElement(g.a, {
                        detailOpened: b,
                        onChangeDetailOpened: p
                    }, r.a.createElement(g.a.DetailItem, {
                        label: t("audit.listHeader.policyId")
                    }, r.a.createElement(m.a, {
                        type: E.a,
                        name: "ruleNo",
                        initialValue: ""
                    })), r.a.createElement(g.a.DetailItem, {
                        label: t("audit.log.admin.detail.audit_management_logs_message.sender")
                    }, r.a.createElement(m.a, {
                        type: w.a,
                        name: "fromemail",
                        initialValue: ""
                    })), r.a.createElement(g.a.DetailItem, {
                        label: t("audit.log.admin.detail.audit_monitoring_logs.email")
                    }, r.a.createElement(m.a, {
                        type: w.a,
                        name: "email",
                        initialValue: ""
                    })))), r.a.createElement("div", {
                        className: "lw_table tb_cols_head tb_mail"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th cont"
                    }, t("audit.listHeader.title")), r.a.createElement("div", {
                        className: "lw_th id"
                    }, t("audit.listHeader.policyId")), r.a.createElement("div", {
                        className: "lw_th date"
                    }, t("audit.listHeader.date")), r.a.createElement("div", {
                        className: "lw_th user"
                    }, t("audit.mon.layer.form.sender")), r.a.createElement("div", {
                        className: "lw_th user"
                    }, t("audit.mon.layer.form.receiver")), r.a.createElement("div", {
                        className: "lw_th attach"
                    }, " ", t("audit.listHeader.file")))), i && 0 === i.logItems.length && r.a.createElement(l.h, {
                        icon: "search",
                        desc: t("mmbr.list.emptytxt.search")
                    }), (null === (e = null == i ? void 0 : i.logItems) || void 0 === e ? void 0 : e.length) > 0 && r.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: R
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols tb_mail"
                    }, i.logItems.map((function(e) {
                        return r.a.createElement("div", {
                            key: e.id,
                            className: "lw_tr"
                        }, r.a.createElement("div", {
                            className: "lw_td cont"
                        }, r.a.createElement(l.b, {
                            className: "tit",
                            onClick: h(e.id)
                        }, r.a.createElement("span", null, e.subject))), r.a.createElement("div", {
                            className: "lw_td id",
                            title: t("audit.listHeader.policyId")
                        }, r.a.createElement(l.b, {
                            className: "rule",
                            onClick: function() {
                                M(e.auditruleid, e.domainId, e.timestamp || 1, 1)
                            }
                        }, e.auditruleid)), r.a.createElement("div", {
                            className: "lw_td date",
                            title: t("audit.listHeader.date")
                        }, r.a.createElement(f.a, {
                            date: e.date
                        })), r.a.createElement("div", {
                            className: "lw_td sender",
                            title: t("audit.mon.layer.form.sender")
                        }, r.a.createElement("div", {
                            className: "box"
                        }, r.a.createElement("span", {
                            className: "name"
                        }, e.fromname), r.a.createElement("span", {
                            className: "email"
                        }, e.fromaddr))), r.a.createElement("div", {
                            className: "lw_td receiver"
                        }, r.a.createElement("div", {
                            className: "box"
                        }, r.a.createElement(y.a, {
                            name: e.rcpttoName,
                            email: e.rcptto,
                            userId: e.rcpttoUuid
                        }))), r.a.createElement("div", {
                            className: "lw_td attach",
                            title: t("audit.listHeader.file")
                        }, r.a.createElement("span", {
                            className: "file_name"
                        }, e.attachnames)))
                    }))))), r.a.createElement(I.a, null)), v && r.a.createElement(c.a, null, r.a.createElement("div", {
                        className: "ly_common ly_page ly_info_detail"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, t("audit.mon.layer.detail.lyrtit")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("dl", {
                        className: "info_list"
                    }, Object.entries(v).map((function(e) {
                        var a = _(e, 2),
                            l = a[0],
                            i = a[1];
                        return x[l] ? r.a.createElement(n.Fragment, {
                            key: l
                        }, r.a.createElement("dt", null, t(x[l])), r.a.createElement("dd", null, i)) : null
                    })))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: j
                    }, t("audit.btn.close")))))
                };
            t.default = function() {
                return r.a.createElement(u.c, null, r.a.createElement(I.b, {
                    getExtraDetail: Object(v.a)("incoming-mail"),
                    monitorType: "incoming-mail",
                    logToItem: A,
                    logToDetailItem: C
                }, r.a.createElement(M, null)))
            }
        }
    }
]);
//# sourceMappingURL=1224.f7da18c5d374c6b7f6bb.js.map