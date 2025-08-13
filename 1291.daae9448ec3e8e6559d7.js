(window.webpackJsonp = window.webpackJsonp || []).push([
    [1291], {
        2158: function(e, a, t) {
            "use strict";
            var l = t(10),
                i = [{
                    label: l.a.t("audit.workon.tab_join"),
                    link: "/audit/workson/join-exit"
                }, {
                    label: l.a.t("audit.workon.tab_share"),
                    link: "/audit/workson/share"
                }];
            a.a = i
        },
        2526: function(e, a, t) {
            "use strict";
            t.r(a);
            var l = t(0),
                i = t.n(l),
                n = t(214),
                r = t(139),
                s = t(1715),
                d = t(1713),
                c = t(1693),
                o = t(1725),
                m = t(1721),
                u = t(1729),
                b = t(2158),
                E = function(e) {
                    return Object.assign(Object.assign({}, e), {
                        detail: e.detailList
                    })
                },
                p = function() {
                    var e = Object(r.a)().t,
                        a = Object(m.d)(),
                        t = a.ready,
                        l = a.data,
                        s = a.error,
                        E = a.initialQueryParams,
                        p = a.listRef,
                        w = a.handleClickListItemEventTarget,
                        g = a.handleErrorSearchForm,
                        y = a.handleSubmitSearchForm,
                        k = a.isFreePlan,
                        h = a.openDownloadLayer,
                        v = a.validateSearchForm,
                        H = l && 0 === l.logItems.length;
                    return i.a.createElement(c.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, i.a.createElement(c.b, {
                        className: "audit fix_layout",
                        title: e("lnb.audit.workon"),
                        guide: "/adm-advoip-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        tabs: b.a,
                        task: i.a.createElement(n.d, {
                            label: e("audit.btn.downloadLogs"),
                            disabled: H || k,
                            onClick: function() {
                                return h()
                            }
                        })
                    }, t && i.a.createElement(i.a.Fragment, null, i.a.createElement(n.s, null, i.a.createElement(d.b, {
                        initialValues: E,
                        validate: v,
                        onError: g,
                        onSubmit: y
                    }, i.a.createElement(o.d, null, i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.sharedBy")
                    }, i.a.createElement(d.a, {
                        type: o.f,
                        name: "userEmail",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.participant")
                    }, i.a.createElement(d.a, {
                        type: o.f,
                        name: "viewerEmail",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.act")
                    }, i.a.createElement(d.a, {
                        type: o.e,
                        name: "action",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "SCREEN_SHARE",
                            label: e("audit.log.workson.sharetype.screenshare")
                        }, {
                            id: "YOUTUBE_SHARE",
                            label: e("audit.log.workson.sharetype.youtube")
                        }, {
                            id: "WHITEBOARD_SHARE",
                            label: e("audit.log.workson.sharetype.whiteboard")
                        }]
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.svctype")
                    }, i.a.createElement(d.a, {
                        type: o.e,
                        name: "serviceType",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "mobileapp",
                            label: e("audit.log.workson.serviceType.mobile_app")
                        }, {
                            id: "mobileweb",
                            label: e("audit.log.workson.serviceType.mobile_web")
                        }, {
                            id: "pcapp",
                            label: e("audit.log.workson.serviceType.pc_app")
                        }, {
                            id: "pcweb",
                            label: e("audit.log.workson.serviceType.pc_web")
                        }]
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.sessionId")
                    }, i.a.createElement(d.a, {
                        type: n.j,
                        name: "sessionId",
                        initialValue: ""
                    })))), i.a.createElement(n.s.Head, null, i.a.createElement(n.s.Row, null, i.a.createElement(n.s.Cell, {
                        size: "large"
                    }, e("audit.listHeader.act")), i.a.createElement(n.s.Cell, {
                        size: "xlarge"
                    }, e("audit.listHeader.sharedBy")), i.a.createElement(n.s.Cell, {
                        size: "xlarge"
                    }, e("audit.listHeader.participant")), i.a.createElement(n.s.Cell, {
                        size: "xlarge"
                    }, e("audit.listHeader.date")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.svctype")))), s && i.a.createElement(u.d, null), H && i.a.createElement(u.c, null), l && l.logItems.length > 0 && i.a.createElement(n.s.Body, {
                        ref: p
                    }, l.logItems.map((function(a) {
                        return i.a.createElement(n.s.Row, {
                            key: a.id
                        }, i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.listHeader.act"),
                            size: "large"
                        }, a.detail ? i.a.createElement(n.b, {
                            className: "ellipsis bold",
                            onClick: function() {
                                w(a.id)
                            }
                        }, a.action) : i.a.createElement("span", {
                            className: "ellipsis bold"
                        }, a.action)), i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.listHeader.sharedBy"),
                            size: "xlarge"
                        }, i.a.createElement(u.e, {
                            name: a.userName,
                            email: a.userEmail,
                            newLine: !0
                        })), i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.listHeader.participant"),
                            size: "xlarge"
                        }, i.a.createElement(u.e, {
                            name: a.viewerName,
                            email: a.viewerEmail,
                            newLine: !0
                        })), i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.listHeader.date"),
                            size: "xlarge"
                        }, i.a.createElement(u.a, {
                            date: a.date
                        })), i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.listHeader.svctype"),
                            size: "medium"
                        }, a.serviceType))
                    })))), i.a.createElement(m.a, null))))
                };
            a.default = function() {
                return i.a.createElement(s.b, null, i.a.createElement(m.b, {
                    serviceCode: "workson-share",
                    logToItem: E
                }, i.a.createElement(p, null)))
            }
        }
    }
]);
//# sourceMappingURL=1291.daae9448ec3e8e6559d7.js.map