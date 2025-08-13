(window.webpackJsonp = window.webpackJsonp || []).push([
    [1287], {
        1942: function(e, t, a) {
            "use strict";
            var l = a(10),
                r = a(6);

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, l = Array(t); a < t; a++) l[a] = e[a];
                return l
            }
            var n, c = [{
                label: l.a.t("audit.log.receivedMail.contHeader.title"),
                link: "/audit/mail/received"
            }, {
                label: l.a.t("audit.log.sentMail.contHeader.title"),
                link: "/audit/mail/sent"
            }, {
                label: l.a.t("audit.log.deletedMail.contHeader.title"),
                link: "/audit/mail/deleted"
            }].concat(function(e) {
                if (Array.isArray(e)) return i(e)
            }(n = r.e ? [{
                label: l.a.t("audit.log.readMail.contHeader.title"),
                link: "/audit/mail/read"
            }, {
                label: l.a.t("audit.log.readReceiptMail.contHeader.title"),
                link: "/audit/mail/read-receipt"
            }] : []) || function(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }(n) || function(e, t) {
                if (e) {
                    if ("string" == typeof e) return i(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? i(e, t) : void 0
                }
            }(n) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }());
            t.a = c
        },
        2518: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return O
            }));
            var l = a(0),
                r = a.n(l),
                i = a(21),
                n = a.n(i),
                c = a(10),
                o = a(139),
                m = a(1715),
                d = a(1713),
                s = a(1693),
                u = a(37),
                b = a(1725),
                f = a(1721),
                p = a(1729),
                v = a(1942);

            function E(e) {
                return (E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function y(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var l = Object.getOwnPropertySymbols(e);
                    t && (l = l.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, l)
                }
                return a
            }

            function g(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? y(Object(a), !0).forEach((function(t) {
                        w(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : y(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function w(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != E(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var l = a.call(e, t || "default");
                            if ("object" != E(l)) return l;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == E(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var h = function(e) {
                var t, a, l, r = null !== (t = e.allAttachCounts) && void 0 !== t ? t : parseInt(e.attachcnt, 10) + parseInt(e.inlinecnt, 10),
                    i = (w(a = {}, c.a.t("audit.log.mail.detail.headFrom"), "".concat(e.fromname, "\n").concat(e.fromaddr)), w(a, c.a.t("audit.log.mail.detail.envFrom"), "".concat(e.envfromName, "\n").concat(e.envfrom)), w(a, c.a.t("audit.log.mail.detail.mailSN"), e.mailsn), w(a, c.a.t("audit.log.mail.detail.size"), e.mailsize ? e.mailsize.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : "-"), w(a, c.a.t("audit.log.mail.detail.attachCount"), "".concat(r)), w(a, c.a.t("audit.listHeader.mailbox"), e.folderName), w(a, c.a.t("audit.log.mail.detail.autoForward"), (l = e.forwardinfos, Array.isArray(l) && null != l && l.length ? l.join("\n") : "-")), a);
                return g(g({}, e), {}, {
                    fromName: e.fromname,
                    fromEmail: e.fromaddr,
                    toName: e.rcpttoName,
                    toEmail: e.rcptto,
                    ip: e.ip || "-",
                    detail: i
                })
            };

            function N() {
                var e = Object(f.d)(),
                    t = e.ready,
                    a = e.openDownloadLayer,
                    l = e.data,
                    i = e.error,
                    c = e.handleSubmitSearchForm,
                    m = e.initialQueryParams,
                    E = e.searchDetailOpened,
                    y = e.handleChangeSearchDetailOpened,
                    g = e.handleClickListItemEventTarget,
                    w = e.validateSearchForm,
                    h = e.handleErrorSearchForm,
                    N = e.listRef,
                    O = e.isFreePlan,
                    _ = Object(o.a)().t,
                    S = l && 0 === l.logItems.length;
                return r.a.createElement(s.c, {
                    breadcrumbs: [{
                        label: _("gnb.audit")
                    }]
                }, r.a.createElement(s.b, {
                    className: "audit fix_layout",
                    title: _("audit.log.mail.contHeader.title"),
                    guide: "/adm-adml-qm",
                    warnningRibbon: _("audit.policy.guidemessage"),
                    task: r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            a()
                        },
                        disabled: S || O
                    }, _("audit.btn.downloadLogs")),
                    tabs: v.a
                }, t && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "tb_wrap"
                }, r.a.createElement(d.b, {
                    initialValues: m,
                    validate: w,
                    onError: h,
                    onSubmit: c
                }, r.a.createElement(b.g, {
                    detailOpened: E,
                    onChangeDetailOpened: y
                }, r.a.createElement(b.g.DetailItem, {
                    label: _("audit.listHeader.sender")
                }, r.a.createElement(d.a, {
                    type: b.j,
                    name: "fromemail",
                    initialValue: ""
                })), r.a.createElement(b.g.DetailItem, {
                    label: _("audit.listHeader.receiver")
                }, r.a.createElement(d.a, {
                    type: b.j,
                    name: "email",
                    initialValue: ""
                })), r.a.createElement(b.g.DetailItem, {
                    label: _("audit.listHeader.senderIp")
                }, r.a.createElement(d.a, {
                    type: b.i,
                    name: "ip",
                    initialValue: ""
                })))), r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_mail"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th cont"
                }, _("audit.label.title")), r.a.createElement("div", {
                    className: "lw_th user"
                }, _("audit.listHeader.sender")), r.a.createElement("div", {
                    className: "lw_th user"
                }, _("audit.listHeader.receiver")), r.a.createElement("div", {
                    className: "lw_th date"
                }, _("audit.listHeader.date")), r.a.createElement("div", {
                    className: "lw_th status"
                }, _("audit.listHeader.recvResult")), r.a.createElement("div", {
                    className: "lw_th ip"
                }, _("audit.listHeader.senderIp")))), i && r.a.createElement(p.d, null), S && r.a.createElement(p.c, null), l && l.logItems.length > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: N
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_mail"
                }, l.logItems.map((function(e) {
                    return r.a.createElement("div", {
                        className: "lw_tr",
                        key: e.id
                    }, r.a.createElement("div", {
                        className: "lw_td cont"
                    }, r.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(u.a)((function() {
                            g(e.id)
                        }))
                    }, r.a.createElement("span", null, e.subject))), r.a.createElement("div", {
                        className: "lw_td user",
                        title: _("audit.listHeader.sender")
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement(p.e, {
                        name: e.fromName,
                        email: e.fromEmail
                    }))), r.a.createElement("div", {
                        className: "lw_td user",
                        title: _("audit.listHeader.receiver")
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement(p.e, {
                        name: e.toName,
                        email: e.toEmail
                    }))), r.a.createElement("div", {
                        className: "lw_td date",
                        title: _("audit.listHeader.date")
                    }, r.a.createElement(p.a, {
                        date: e.date
                    })), r.a.createElement("div", {
                        className: "lw_td status",
                        title: _("audit.listHeader.recvResult")
                    }, r.a.createElement("strong", {
                        className: n()({
                            fail: "SUCCESS" !== e.actionKey
                        })
                    }, e.action), "DISCARD" === e.actionKey && e.resultDetail && r.a.createElement("span", {
                        className: "reason"
                    }, e.resultDetail)), r.a.createElement("div", {
                        className: "lw_td ip"
                    }, e.ip))
                }))))), r.a.createElement(f.a, null))))
            }

            function O() {
                return r.a.createElement(m.b, null, r.a.createElement(f.b, {
                    logToItem: h,
                    serviceCode: "received-mail"
                }, r.a.createElement(N, null)))
            }
        }
    }
]);
//# sourceMappingURL=1287.a7f2284caa0e2cd6abcd.js.map