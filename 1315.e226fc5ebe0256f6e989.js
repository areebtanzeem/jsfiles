(window.webpackJsonp = window.webpackJsonp || []).push([
    [1315], {
        2521: function(e, l, a) {
            "use strict";
            a.r(l);
            var t = a(0),
                i = a.n(t),
                n = a(214),
                r = a(139),
                o = a(1715),
                u = a(1713),
                m = a(1693),
                c = a(1725),
                d = a(1721),
                s = a(1729),
                p = function(e) {
                    return Object.assign({}, e)
                },
                g = function() {
                    var e = Object(r.a)().t,
                        l = Object(d.d)(),
                        a = l.ready,
                        t = l.openDownloadLayer,
                        o = l.initialQueryParams,
                        p = l.validateSearchForm,
                        g = l.handleErrorSearchForm,
                        b = l.handleSubmitSearchForm,
                        E = l.data,
                        y = l.error,
                        w = l.listRef,
                        v = E && 0 === E.logItems.length;
                    return i.a.createElement(m.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, i.a.createElement(m.b, {
                        className: "audit fix_layout",
                        title: e("lnb.audit.payroll"),
                        guide: "/adm-adprl-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        task: i.a.createElement(n.d, {
                            label: e("audit.btn.downloadLogs"),
                            type: "outlined",
                            size: "large",
                            onClick: function() {
                                return t()
                            },
                            disabled: v
                        })
                    }, a && i.a.createElement(i.a.Fragment, null, i.a.createElement(n.s, null, i.a.createElement(u.b, {
                        initialValues: o,
                        validate: p,
                        onError: g,
                        onSubmit: b
                    }, i.a.createElement(c.d, null, i.a.createElement(n.o.Item, {
                        label: e("audit.log.payroll.label.pageview.menu")
                    }, i.a.createElement(u.a, {
                        type: n.j,
                        name: "menu",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.log.payroll.label.pageview.result")
                    }, i.a.createElement(u.a, {
                        type: c.e,
                        name: "result",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "SUCCESS",
                            label: e("audit.log.approval.result.success")
                        }, {
                            id: "FAIL",
                            label: e("audit.log.approval.result.fail")
                        }]
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.log.payroll.label.pageview.action")
                    }, i.a.createElement(u.a, {
                        type: c.e,
                        name: "action",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "add",
                            label: e("audit.log.payroll.action.add")
                        }, {
                            id: "download",
                            label: e("audit.log.payroll.action.download")
                        }, {
                            id: "search",
                            label: e("audit.log.payroll.action.inquiry")
                        }, {
                            id: "issue",
                            label: e("audit.log.payroll.action.issue")
                        }, {
                            id: "print",
                            label: e("audit.log.payroll.action.print")
                        }, {
                            id: "register",
                            label: e("audit.log.payroll.action.register")
                        }, {
                            id: "upload",
                            label: e("audit.log.payroll.action.upload")
                        }, {
                            id: "view",
                            label: e("audit.log.payroll.action.view")
                        }]
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.log.payroll.label.pageview.user")
                    }, i.a.createElement(u.a, {
                        type: c.f,
                        name: "email",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.log.payroll.label.pageview.submenu")
                    }, i.a.createElement(u.a, {
                        type: n.j,
                        name: "submenu",
                        initialValue: ""
                    })))), E && i.a.createElement(n.s.Head, {
                        style: {
                            paddingRight: "2px"
                        }
                    }, i.a.createElement(n.s.Row, null, i.a.createElement(n.s.Cell, {
                        size: "xlarge"
                    }, e("audit.log.payroll.label.pageview.menu")), i.a.createElement(n.s.Cell, {
                        size: "small"
                    }, e("audit.log.payroll.label.pageview.result")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.log.payroll.label.pageview.action")), i.a.createElement(n.s.Cell, {
                        size: "large"
                    }, e("audit.log.payroll.label.pageview.user")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.log.payroll.label.pageview.date")), i.a.createElement(n.s.Cell, null, e("audit.log.payroll.label.pageview.submenu")))), y && i.a.createElement(s.d, null), v && i.a.createElement(s.c, null), E && E.logItems.length > 0 && i.a.createElement(n.s.Body, {
                        ref: w
                    }, E.logItems.map((function(l) {
                        return i.a.createElement(n.s.Row, {
                            key: l.id
                        }, i.a.createElement(n.s.Cell, {
                            size: "xlarge"
                        }, i.a.createElement("span", {
                            className: "ellipsis bold"
                        }, l.menu)), i.a.createElement(n.s.Cell, {
                            size: "small",
                            cellTitle: e("audit.log.payroll.label.pageview.result"),
                            pcOnly: !0
                        }, i.a.createElement("span", null, l.result)), i.a.createElement(n.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.log.payroll.label.pageview.action")
                        }, i.a.createElement("span", null, l.action)), i.a.createElement(n.s.Cell, {
                            size: "large",
                            cellTitle: e("audit.log.payroll.label.pageview.user")
                        }, i.a.createElement("span", {
                            className: "ellipsis"
                        }, l.name), i.a.createElement(s.b, {
                            email: l.email
                        })), i.a.createElement(n.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.log.payroll.label.pageview.date")
                        }, i.a.createElement("span", null, i.a.createElement(s.a, {
                            date: l.date
                        }))), i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.log.payroll.label.pageview.submenu"),
                            pcOnly: !0
                        }, i.a.createElement("span", null, l.submenu)))
                    })))), i.a.createElement(d.a, null))))
                };
            l.default = function() {
                return i.a.createElement(o.b, null, i.a.createElement(d.b, {
                    serviceCode: "payroll",
                    logToItem: p
                }, i.a.createElement(g, null)))
            }
        }
    }
]);
//# sourceMappingURL=1315.e226fc5ebe0256f6e989.js.map