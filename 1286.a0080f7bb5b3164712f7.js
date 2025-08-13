(window.webpackJsonp = window.webpackJsonp || []).push([
    [1286], {
        1942: function(e, a, t) {
            "use strict";
            var l = t(10),
                i = t(6);

            function r(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, l = Array(a); t < a; t++) l[t] = e[t];
                return l
            }
            var n, o = [{
                label: l.a.t("audit.log.receivedMail.contHeader.title"),
                link: "/audit/mail/received"
            }, {
                label: l.a.t("audit.log.sentMail.contHeader.title"),
                link: "/audit/mail/sent"
            }, {
                label: l.a.t("audit.log.deletedMail.contHeader.title"),
                link: "/audit/mail/deleted"
            }].concat(function(e) {
                if (Array.isArray(e)) return r(e)
            }(n = i.e ? [{
                label: l.a.t("audit.log.readMail.contHeader.title"),
                link: "/audit/mail/read"
            }, {
                label: l.a.t("audit.log.readReceiptMail.contHeader.title"),
                link: "/audit/mail/read-receipt"
            }] : []) || function(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }(n) || function(e, a) {
                if (e) {
                    if ("string" == typeof e) return r(e, a);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? r(e, a) : void 0
                }
            }(n) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }());
            a.a = o
        },
        2515: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, "default", (function() {
                return N
            }));
            var l = t(0),
                i = t.n(l),
                r = t(10),
                n = t(139),
                o = t(1715),
                d = t(1713),
                m = t(1693),
                c = t(37),
                u = t(1725),
                s = t(1721),
                b = t(1729),
                p = t(1942);

            function v(e) {
                return (v = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function y(e, a) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var l = Object.getOwnPropertySymbols(e);
                    a && (l = l.filter((function(a) {
                        return Object.getOwnPropertyDescriptor(e, a).enumerable
                    }))), t.push.apply(t, l)
                }
                return t
            }

            function f(e) {
                for (var a = 1; a < arguments.length; a++) {
                    var t = null != arguments[a] ? arguments[a] : {};
                    a % 2 ? y(Object(t), !0).forEach((function(a) {
                        g(e, a, t[a])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : y(Object(t)).forEach((function(a) {
                        Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(t, a))
                    }))
                }
                return e
            }

            function g(e, a, t) {
                return (a = function(e) {
                    var a = function(e, a) {
                        if ("object" != v(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var l = t.call(e, a || "default");
                            if ("object" != v(l)) return l;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == v(a) ? a : a + ""
                }(a)) in e ? Object.defineProperty(e, a, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[a] = t, e
            }
            var E = function(e) {
                var a, t = (g(a = {}, r.a.t("audit.log.mail.detail.mailSN"), e.mailsn), g(a, r.a.t("audit.listHeader.mailbox"), e.folderName), a);
                return f(f({}, e), {}, {
                    detail: t
                })
            };

            function w() {
                var e = Object(s.d)(),
                    a = e.ready,
                    t = e.openDownloadLayer,
                    l = e.data,
                    r = e.error,
                    o = e.handleSubmitSearchForm,
                    v = e.initialQueryParams,
                    y = e.searchDetailOpened,
                    f = e.handleChangeSearchDetailOpened,
                    g = e.handleClickListItemEventTarget,
                    E = e.validateSearchForm,
                    w = e.handleErrorSearchForm,
                    N = e.listRef,
                    h = e.isFreePlan,
                    _ = Object(n.a)().t,
                    O = l && 0 === l.logItems.length;
                return i.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: _("gnb.audit")
                    }]
                }, i.a.createElement(m.b, {
                    className: "audit fix_layout",
                    title: _("audit.log.mail.contHeader.title"),
                    guide: "/adm-adml-qm",
                    warnningRibbon: _("audit.policy.guidemessage"),
                    task: i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            t()
                        },
                        disabled: O || h
                    }, _("audit.btn.downloadLogs")),
                    tabs: p.a
                }, a && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "tb_wrap"
                }, i.a.createElement(d.b, {
                    initialValues: v,
                    validate: E,
                    onError: w,
                    onSubmit: o
                }, i.a.createElement(u.g, {
                    detailOpened: y,
                    onChangeDetailOpened: f
                }, i.a.createElement(u.g.DetailItem, {
                    label: _("audit.listHeader.user")
                }, i.a.createElement(d.a, {
                    type: u.j,
                    name: "email",
                    initialValue: ""
                })), i.a.createElement(u.g.DetailItem, {
                    label: _("audit.listHeader.deleteType")
                }, i.a.createElement(d.a, {
                    type: u.h,
                    name: "deleteType",
                    options: [{
                        value: "",
                        label: _("audit.label.all")
                    }, {
                        value: "direct",
                        label: _("audit.log.mail.deleteType.direct")
                    }, {
                        value: "retrieve",
                        label: _("audit.log.mail.deleteType.retrieve")
                    }, {
                        value: "expire_keep",
                        label: _("audit.log.mail.deleteType.expire_keep")
                    }, {
                        value: "expire_date",
                        label: _("audit.log.mail.deleteType.expire_date")
                    }, {
                        value: "spam",
                        label: _("audit.log.mail.deleteType.spam")
                    }],
                    initialValue: ""
                })), i.a.createElement(u.g.DetailItem, {
                    label: _("audit.listHeader.mailbox")
                }, i.a.createElement(d.a, {
                    type: u.h,
                    name: "folderName",
                    options: [{
                        value: "",
                        label: _("audit.label.all")
                    }, {
                        value: "0",
                        label: _("audit.log.mail.folderName.0")
                    }, {
                        value: "1",
                        label: _("audit.log.mail.folderName.1")
                    }, {
                        value: "2",
                        label: _("audit.log.mail.folderName.2")
                    }, {
                        value: "3",
                        label: _("audit.log.mail.folderName.3")
                    }, {
                        value: "4",
                        label: _("audit.log.mail.folderName.4")
                    }, {
                        value: "5",
                        label: _("audit.log.mail.folderName.5")
                    }, {
                        value: "12",
                        label: _("audit.log.mail.folderName.12")
                    }, {
                        value: "13",
                        label: _("audit.log.mail.folderName.13")
                    }, {
                        value: "memo",
                        label: _("audit.log.mail.folderNameMemo")
                    }, {
                        value: "my",
                        label: _("audit.log.mail.folderNameMy")
                    }],
                    initialValue: ""
                })), i.a.createElement(u.g.DetailItem, {
                    label: _("audit.listHeader.ip")
                }, i.a.createElement(d.a, {
                    type: u.i,
                    name: "ip",
                    initialValue: ""
                })), i.a.createElement(u.g.DetailItem, {
                    label: _("audit.listHeader.svctype")
                }, i.a.createElement(d.a, {
                    type: u.h,
                    name: "serviceType",
                    options: [{
                        value: "",
                        label: _("audit.label.all")
                    }, {
                        value: "pc",
                        label: _("audit.log.mail.serviceType.pc")
                    }, {
                        value: "mobile",
                        label: _("audit.log.mail.serviceType.mobile")
                    }, {
                        value: "pop3",
                        label: _("audit.log.mail.serviceType.pop3")
                    }, {
                        value: "imap",
                        label: _("audit.log.mail.serviceType.imap")
                    }, {
                        value: "api",
                        label: _("audit.log.drive.serviceType.OpenAPI")
                    }, {
                        value: "etc",
                        label: _("audit.log.mail.serviceType.etc")
                    }],
                    initialValue: ""
                })))), i.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_mail"
                }, i.a.createElement("div", {
                    className: "lw_tr thead"
                }, i.a.createElement("div", {
                    className: "lw_th cont"
                }, _("audit.label.title")), i.a.createElement("div", {
                    className: "lw_th clear"
                }, _("audit.listHeader.deleteType")), i.a.createElement("div", {
                    className: "lw_th user"
                }, _("audit.listHeader.user")), i.a.createElement("div", {
                    className: "lw_th date"
                }, _("audit.listHeader.date")), i.a.createElement("div", {
                    className: "lw_th ip"
                }, _("audit.listHeader.ip")), i.a.createElement("div", {
                    className: "lw_th svctype"
                }, _("audit.listHeader.svctype")), i.a.createElement("div", {
                    className: "lw_th mailbox"
                }, _("audit.listHeader.mailbox")))), r && i.a.createElement(b.d, null), O && i.a.createElement(b.c, null), l && l.logItems.length > 0 && i.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: N
                }, i.a.createElement("div", {
                    className: "lw_table tb_cols tb_mail"
                }, l.logItems.map((function(e) {
                    return i.a.createElement("div", {
                        className: "lw_tr",
                        key: e.id
                    }, i.a.createElement("div", {
                        className: "lw_td cont"
                    }, i.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(c.a)((function() {
                            g(e.id)
                        }))
                    }, i.a.createElement("span", null, e.subject))), i.a.createElement("div", {
                        className: "lw_td clear",
                        title: _("audit.listHeader.deleteType")
                    }, e.deleteType), i.a.createElement("div", {
                        className: "lw_td user",
                        title: _("audit.listHeader.user")
                    }, i.a.createElement("div", {
                        className: "box"
                    }, i.a.createElement(b.e, {
                        name: e.name,
                        email: e.email
                    }))), i.a.createElement("div", {
                        className: "lw_td date",
                        title: _("audit.listHeader.date")
                    }, i.a.createElement(b.a, {
                        date: e.date
                    })), i.a.createElement("div", {
                        className: "lw_td ip"
                    }, e.ip), i.a.createElement("div", {
                        className: "lw_td svctype"
                    }, e.serviceType), i.a.createElement("div", {
                        className: "lw_td mailbox"
                    }, e.folderName))
                }))))), i.a.createElement(s.a, null))))
            }

            function N() {
                return i.a.createElement(o.b, null, i.a.createElement(s.b, {
                    logToItem: E,
                    serviceCode: "deleted-mail"
                }, i.a.createElement(w, null)))
            }
        }
    }
]);
//# sourceMappingURL=1286.a0080f7bb5b3164712f7.js.map