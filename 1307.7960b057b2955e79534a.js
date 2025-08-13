(window.webpackJsonp = window.webpackJsonp || []).push([
    [1307], {
        2505: function(e, a, l) {
            "use strict";
            l.r(a);
            var t = l(0),
                n = l.n(t),
                r = l(214),
                i = l(139),
                c = l(1733),
                m = l(1715),
                o = l(1713),
                s = l(1693),
                u = l(1725),
                d = l(1721),
                p = l(1729),
                b = function(e) {
                    return Object.assign(Object.assign({}, e), {
                        detail: Array.isArray(e.detailList) ? Object(d.c)(e.detailList) : null
                    })
                },
                E = function() {
                    var e = Object(i.a)().t,
                        a = Object(d.d)(),
                        l = a.ready,
                        t = a.openDownloadLayer,
                        m = a.initialQueryParams,
                        b = a.validateSearchForm,
                        E = a.handleErrorSearchForm,
                        g = a.handleSubmitSearchForm,
                        v = a.data,
                        h = a.error,
                        y = a.listRef,
                        C = a.handleClickListItemEventTarget,
                        _ = v && 0 === v.logItems.length;
                    return n.a.createElement(s.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, n.a.createElement(s.b, {
                        className: "audit fix_layout",
                        title: e("lnb.audit.approval"),
                        guide: "/adm-adapv-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        task: n.a.createElement(r.d, {
                            label: e("audit.btn.downloadLogs"),
                            type: "outlined",
                            size: "large",
                            onClick: function() {
                                return t()
                            },
                            disabled: _
                        })
                    }, l && n.a.createElement(n.a.Fragment, null, n.a.createElement(r.s, null, n.a.createElement(o.b, {
                        initialValues: m,
                        validate: b,
                        onError: E,
                        onSubmit: g
                    }, n.a.createElement(u.d, null, n.a.createElement(r.o.Item, {
                        label: e("audit.log.approval.label.document_search.title")
                    }, n.a.createElement(o.a, {
                        type: r.j,
                        name: "subject",
                        initialValue: ""
                    })), n.a.createElement(r.o.Item, {
                        label: e("audit.log.approval.label.document_search.result")
                    }, n.a.createElement(o.a, {
                        type: u.e,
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
                    })), n.a.createElement(r.o.Item, {
                        label: e("audit.log.approval.label.document_search.action")
                    }, n.a.createElement(o.a, {
                        type: u.e,
                        name: "action",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "viewDoc",
                            label: e("audit.log.approval.event.viewDoc")
                        }]
                    })), n.a.createElement(r.o.Item, {
                        label: e("audit.log.approval.label.document_search.user")
                    }, n.a.createElement(o.a, {
                        type: u.f,
                        name: "email",
                        initialValue: ""
                    })), n.a.createElement(r.o.Item, {
                        label: e("audit.log.approval.label.document_search.serviceType")
                    }, n.a.createElement(o.a, {
                        type: u.e,
                        name: "serviceType",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "pcweb",
                            label: e("audit.log.approval.serviceType.pcWeb")
                        }, {
                            id: "mobileapp",
                            label: e("audit.log.approval.serviceType.mobileApp")
                        }]
                    })), n.a.createElement(r.o.Item, {
                        label: e("audit.log.approval.label.document_search.dfmName")
                    }, n.a.createElement(o.a, {
                        type: r.j,
                        name: "formName",
                        initialValue: ""
                    })))), v && n.a.createElement(r.s.Head, {
                        style: {
                            paddingRight: "2px"
                        }
                    }, n.a.createElement(r.s.Row, null, n.a.createElement(r.s.Cell, null, e("audit.log.approval.label.document_search.title")), n.a.createElement(r.s.Cell, {
                        size: "medium"
                    }, e("audit.log.approval.label.document_search.result")), n.a.createElement(r.s.Cell, {
                        size: "medium"
                    }, e("audit.log.approval.label.document_search.action")), n.a.createElement(r.s.Cell, {
                        size: "xlarge"
                    }, e("audit.log.approval.label.document_search.user")), n.a.createElement(r.s.Cell, {
                        size: "medium"
                    }, e("audit.log.approval.label.document_search.date")), n.a.createElement(r.s.Cell, {
                        size: "medium"
                    }, e("audit.log.approval.label.document_search.serviceType")), n.a.createElement(r.s.Cell, {
                        size: "medium"
                    }, e("audit.log.approval.label.document_search.dfmName")))), h && n.a.createElement(p.d, null), _ && n.a.createElement(p.c, null), v && v.logItems.length > 0 && n.a.createElement(r.s.Body, {
                        ref: y
                    }, v.logItems.map((function(a) {
                        return n.a.createElement(r.s.Row, {
                            key: a.id
                        }, n.a.createElement(r.s.Cell, null, a.detail ? n.a.createElement(c.a, {
                            className: "ellipsis bold",
                            onClick: function() {
                                return C(a.id)
                            }
                        }, a.subject) : n.a.createElement("span", {
                            className: "ellipsis bold"
                        }, a.subject)), n.a.createElement(r.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.log.approval.label.document_search.result"),
                            pcOnly: !0
                        }, n.a.createElement("span", null, a.result)), n.a.createElement(r.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.log.approval.label.document_search.action")
                        }, n.a.createElement("span", null, a.action)), n.a.createElement(r.s.Cell, {
                            size: "xlarge",
                            cellTitle: e("audit.log.approval.label.document_search.user")
                        }, n.a.createElement("span", {
                            className: "ellipsis"
                        }, a.userName), n.a.createElement(p.b, {
                            email: a.userEmail
                        })), n.a.createElement(r.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.log.approval.label.document_search.date")
                        }, n.a.createElement("span", null, n.a.createElement(p.a, {
                            date: a.date
                        }))), n.a.createElement(r.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.log.approval.label.document_search.serviceType"),
                            pcOnly: !0
                        }, n.a.createElement("span", null, a.serviceType)), n.a.createElement(r.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.log.approval.label.document_search.dfmName"),
                            pcOnly: !0
                        }, n.a.createElement("span", null, a.formName)))
                    })))), n.a.createElement(d.a, null))))
                };
            a.default = function() {
                return n.a.createElement(m.b, null, n.a.createElement(d.b, {
                    serviceCode: "approval",
                    logToItem: b
                }, n.a.createElement(E, null)))
            }
        }
    }
]);
//# sourceMappingURL=1307.7960b057b2955e79534a.js.map