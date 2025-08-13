(window.webpackJsonp = window.webpackJsonp || []).push([
    [1284], {
        1942: function(e, a, t) {
            "use strict";
            var l = t(10),
                i = t(6);

            function r(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, l = Array(a); t < a; t++) l[t] = e[t];
                return l
            }
            var n, d = [{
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
            a.a = d
        },
        2517: function(e, a, t) {
            "use strict";
            t.r(a);
            var l = t(0),
                i = t.n(l),
                r = t(139),
                n = t(1715),
                d = t(1713),
                c = t(1693),
                m = t(1725),
                s = t(1721),
                o = t(1729),
                u = t(1942),
                b = function(e) {
                    return Object.assign({}, e)
                },
                E = function() {
                    var e = Object(r.a)().t,
                        a = Object(s.d)(),
                        t = a.ready,
                        l = a.openDownloadLayer,
                        n = a.data,
                        b = a.error,
                        E = a.handleSubmitSearchForm,
                        v = a.initialQueryParams,
                        g = a.searchDetailOpened,
                        p = a.handleChangeSearchDetailOpened,
                        w = a.validateSearchForm,
                        f = a.handleErrorSearchForm,
                        h = a.listRef,
                        _ = a.isFreePlan,
                        N = n && 0 === n.logItems.length;
                    return i.a.createElement(c.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, i.a.createElement(c.b, {
                        className: "audit fix_layout",
                        title: e("audit.log.mail.contHeader.title"),
                        guide: "/adm-adml-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        task: i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                return l()
                            },
                            disabled: N || _
                        }, e("audit.btn.downloadLogs")),
                        tabs: u.a
                    }, t && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                        className: "tb_wrap"
                    }, i.a.createElement(d.b, {
                        initialValues: v,
                        validate: w,
                        onError: f,
                        onSubmit: E
                    }, i.a.createElement(m.g, {
                        detailOpened: g,
                        onChangeDetailOpened: p
                    }, i.a.createElement(m.g.DetailItem, {
                        label: e("audit.listHeader.originalSender")
                    }, i.a.createElement(d.a, {
                        type: m.j,
                        name: "originalSenderEmail",
                        initialValue: ""
                    })), i.a.createElement(m.g.DetailItem, {
                        label: e("audit.listHeader.receiver")
                    }, i.a.createElement(d.a, {
                        type: m.j,
                        name: "receiverEmail",
                        initialValue: ""
                    })), i.a.createElement(m.g.DetailItem, {
                        label: e("audit.listHeader.ip")
                    }, i.a.createElement(d.a, {
                        type: m.i,
                        name: "ip",
                        initialValue: ""
                    })))), i.a.createElement("div", {
                        className: "lw_table tb_cols_head tb_mail"
                    }, i.a.createElement("div", {
                        className: "lw_tr thead"
                    }, i.a.createElement("div", {
                        className: "lw_th cont"
                    }, e("audit.label.title")), i.a.createElement("div", {
                        className: "lw_th user"
                    }, e("audit.listHeader.originalSender")), i.a.createElement("div", {
                        className: "lw_th status"
                    }, e("audit.listHeader.mailsn")), i.a.createElement("div", {
                        className: "lw_th user"
                    }, e("audit.listHeader.receiver")), i.a.createElement("div", {
                        className: "lw_th date"
                    }, e("audit.listHeader.date")), i.a.createElement("div", {
                        className: "lw_th ip"
                    }, e("audit.listHeader.ip")))), b && i.a.createElement(o.d, null), N && i.a.createElement(o.c, null), n && n.logItems.length > 0 && i.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: h
                    }, i.a.createElement("div", {
                        className: "lw_table tb_cols tb_mail"
                    }, n.logItems.map((function(a) {
                        return i.a.createElement("div", {
                            className: "lw_tr",
                            key: a.id
                        }, i.a.createElement("div", {
                            className: "lw_td cont"
                        }, i.a.createElement("span", null, a.subject)), i.a.createElement("div", {
                            className: "lw_td user",
                            title: e("audit.listHeader.originalSender")
                        }, i.a.createElement("div", {
                            className: "box"
                        }, i.a.createElement(o.e, {
                            name: a.originalSenderName,
                            email: a.originalSenderEmail
                        }))), i.a.createElement("div", {
                            className: "lw_td status",
                            title: e("audit.listHeader.mailsn")
                        }, i.a.createElement("span", null, a.mailSN)), i.a.createElement("div", {
                            className: "lw_td user",
                            title: e("audit.listHeader.receiver")
                        }, i.a.createElement("div", {
                            className: "box"
                        }, i.a.createElement(o.e, {
                            name: a.rcptname,
                            email: a.rcptto
                        }))), i.a.createElement("div", {
                            className: "lw_td date",
                            title: e("audit.listHeader.date")
                        }, i.a.createElement(o.a, {
                            date: a.date
                        })), i.a.createElement("div", {
                            className: "lw_td ip"
                        }, a.ip))
                    }))))), i.a.createElement(s.a, null))))
                };
            a.default = function() {
                return i.a.createElement(n.b, null, i.a.createElement(s.b, {
                    logToItem: b,
                    serviceCode: "read-receipt-mail"
                }, i.a.createElement(E, null)))
            }
        }
    }
]);
//# sourceMappingURL=1284.63b8f2c72dc85cdb1209.js.map