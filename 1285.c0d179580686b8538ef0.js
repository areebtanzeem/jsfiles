(window.webpackJsonp = window.webpackJsonp || []).push([
    [1285], {
        1942: function(e, a, t) {
            "use strict";
            var l = t(10),
                r = t(6);

            function i(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, l = Array(a); t < a; t++) l[t] = e[t];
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
            }(n) || function(e, a) {
                if (e) {
                    if ("string" == typeof e) return i(e, a);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? i(e, a) : void 0
                }
            }(n) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }());
            a.a = c
        },
        2516: function(e, a, t) {
            "use strict";
            t.r(a);
            var l = t(0),
                r = t.n(l),
                i = t(214),
                n = t(10),
                c = t(139),
                m = t(1715),
                d = t(1713),
                o = t(1693),
                u = t(1725),
                s = t(1721),
                b = t(1729),
                v = t(1942);

            function p(e) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function g(e, a, t) {
                return (a = function(e) {
                    var a = function(e, a) {
                        if ("object" != p(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var l = t.call(e, a || "default");
                            if ("object" != p(l)) return l;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === a ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == p(a) ? a : a + ""
                }(a)) in e ? Object.defineProperty(e, a, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[a] = t, e
            }
            var f = function(e) {
                    var a, t = (g(a = {}, n.a.t("audit.log.mail.detail.headFrom"), "".concat(e.fromname, "\n").concat(e.fromaddr)), g(a, n.a.t("audit.log.mail.detail.envFrom"), "".concat(e.envfromName, "\n").concat(e.envfrom)), g(a, n.a.t("audit.log.mail.detail.mailSN"), e.mailSn), g(a, n.a.t("audit.log.mail.detail.size"), e.mailSize), g(a, n.a.t("audit.log.mail.detail.attachCount"), e.attachCount), g(a, n.a.t("audit.listHeader.mailbox"), e.folderName), g(a, n.a.t("audit.label.range.ip"), e.ip), a);
                    return Object.assign(Object.assign({}, e), {
                        detail: t
                    })
                },
                E = function() {
                    var e = Object(c.a)().t,
                        a = Object(s.d)(),
                        t = a.ready,
                        l = a.openDownloadLayer,
                        n = a.data,
                        m = a.error,
                        p = a.handleSubmitSearchForm,
                        g = a.initialQueryParams,
                        f = a.searchDetailOpened,
                        E = a.handleChangeSearchDetailOpened,
                        y = a.handleClickListItemEventTarget,
                        w = a.validateSearchForm,
                        h = a.handleErrorSearchForm,
                        N = a.listRef,
                        _ = a.isFreePlan,
                        S = n && 0 === n.logItems.length;
                    return r.a.createElement(o.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, r.a.createElement(o.b, {
                        className: "audit fix_layout",
                        title: e("audit.log.mail.contHeader.title"),
                        guide: "/adm-adml-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        task: r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                return l()
                            },
                            disabled: S || _
                        }, e("audit.btn.downloadLogs")),
                        tabs: v.a
                    }, t && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "tb_wrap"
                    }, r.a.createElement(d.b, {
                        initialValues: g,
                        validate: w,
                        onError: h,
                        onSubmit: p
                    }, r.a.createElement(u.g, {
                        detailOpened: f,
                        onChangeDetailOpened: E
                    }, r.a.createElement(u.g.DetailItem, {
                        label: e("audit.label.range.sender")
                    }, r.a.createElement(d.a, {
                        type: u.j,
                        name: "senderEmail",
                        initialValue: ""
                    })), r.a.createElement(u.g.DetailItem, {
                        label: e("audit.label.range.readMember")
                    }, r.a.createElement(d.a, {
                        type: u.j,
                        name: "readerEmail",
                        initialValue: ""
                    })), r.a.createElement(u.g.DetailItem, {
                        label: e("audit.label.range.ip")
                    }, r.a.createElement(d.a, {
                        type: u.i,
                        name: "ip",
                        initialValue: ""
                    })), r.a.createElement(u.g.DetailItem, {
                        label: e("audit.label.range.serviceType")
                    }, r.a.createElement(d.a, {
                        type: u.h,
                        name: "serviceType",
                        options: [{
                            value: "",
                            label: e("audit.label.all")
                        }, {
                            value: "pc",
                            label: e("audit.log.mail.serviceType.pc")
                        }, {
                            value: "mobile",
                            label: e("audit.log.mail.serviceType.mobile")
                        }, {
                            value: "api",
                            label: e("audit.log.drive.serviceType.OpenAPI")
                        }],
                        initialValue: ""
                    })))), r.a.createElement("div", {
                        className: "lw_table tb_cols_head tb_mail"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th cont"
                    }, e("audit.label.title")), r.a.createElement("div", {
                        className: "lw_th user"
                    }, e("audit.label.range.sender")), r.a.createElement("div", {
                        className: "lw_th user"
                    }, e("audit.label.range.readMember")), r.a.createElement("div", {
                        className: "lw_th date"
                    }, e("audit.listHeader.date")), r.a.createElement("div", {
                        className: "lw_th ip"
                    }, e("audit.label.range.ip")), r.a.createElement("div", {
                        className: "lw_th svctype"
                    }, e("audit.label.range.serviceType")))), m && r.a.createElement(b.d, null), S && r.a.createElement(b.c, null), n && n.logItems.length > 0 && r.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: N
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols tb_mail"
                    }, n.logItems.map((function(a) {
                        return r.a.createElement("div", {
                            className: "lw_tr",
                            key: a.id
                        }, r.a.createElement("div", {
                            className: "lw_td cont"
                        }, r.a.createElement(i.b, {
                            className: "tit",
                            onClick: function() {
                                y(a.id)
                            }
                        }, r.a.createElement("span", null, a.subject))), r.a.createElement("div", {
                            className: "lw_td user",
                            title: e("audit.label.range.sender")
                        }, r.a.createElement("div", {
                            className: "box"
                        }, r.a.createElement(b.e, {
                            name: a.fromname,
                            email: a.fromaddr
                        }))), r.a.createElement("div", {
                            className: "lw_td user",
                            title: e("audit.label.range.readMember")
                        }, r.a.createElement("div", {
                            className: "box"
                        }, r.a.createElement(b.e, {
                            name: a.readerName,
                            email: a.readerEmail
                        }))), r.a.createElement("div", {
                            className: "lw_td date",
                            title: e("audit.listHeader.date")
                        }, r.a.createElement(b.a, {
                            date: a.date
                        })), r.a.createElement("div", {
                            className: "lw_td ip"
                        }, a.ip), r.a.createElement("div", {
                            className: "lw_td svctype"
                        }, a.serviceType))
                    }))))), r.a.createElement(s.a, null))))
                };
            a.default = function() {
                return r.a.createElement(m.b, null, r.a.createElement(s.b, {
                    logToItem: f,
                    serviceCode: "read-mail"
                }, r.a.createElement(E, null)))
            }
        }
    }
]);
//# sourceMappingURL=1285.c0d179580686b8538ef0.js.map