(window.webpackJsonp = window.webpackJsonp || []).push([
    [1290], {
        2158: function(e, a, l) {
            "use strict";
            var t = l(10),
                i = [{
                    label: t.a.t("audit.workon.tab_join"),
                    link: "/audit/workson/join-exit"
                }, {
                    label: t.a.t("audit.workon.tab_share"),
                    link: "/audit/workson/share"
                }];
            a.a = i
        },
        2525: function(e, a, l) {
            "use strict";
            l.r(a);
            var t = l(0),
                i = l.n(t),
                n = l(214),
                r = l(139),
                s = l(1715),
                d = l(1713),
                o = l(1693),
                c = l(1726),
                m = l(1725),
                u = l(1721),
                E = l(1729),
                b = l(2158),
                p = function(e) {
                    return Object.assign(Object.assign({}, e), {
                        detail: e.detailList
                    })
                },
                g = function() {
                    var e = Object(r.a)().t,
                        a = Object(u.d)(),
                        l = a.ready,
                        t = a.data,
                        s = a.error,
                        p = a.initialQueryParams,
                        g = a.listRef,
                        w = a.handleClickListItemEventTarget,
                        y = a.handleErrorSearchForm,
                        k = a.handleSubmitSearchForm,
                        I = a.isFreePlan,
                        T = a.openDownloadLayer,
                        v = a.validateSearchForm,
                        H = t && 0 === t.logItems.length;
                    return i.a.createElement(o.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, i.a.createElement(o.b, {
                        className: "audit fix_layout",
                        title: e("lnb.audit.workon"),
                        guide: "/adm-advoip-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        tabs: b.a,
                        task: i.a.createElement(n.d, {
                            label: e("audit.btn.downloadLogs"),
                            disabled: H || I,
                            onClick: function() {
                                T("workson-join-exit")
                            }
                        })
                    }, l && i.a.createElement(i.a.Fragment, null, i.a.createElement(n.s, null, i.a.createElement(d.b, {
                        initialValues: p,
                        validate: v,
                        onError: y,
                        onSubmit: k
                    }, i.a.createElement(m.d, null, i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.user")
                    }, i.a.createElement(d.a, {
                        type: m.f,
                        name: "userEmail",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.act")
                    }, i.a.createElement(d.a, {
                        type: m.e,
                        name: "action",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: e("audit.label.all")
                        }, {
                            id: "START_MEETING",
                            label: e("audit.log.workson.calltype_start")
                        }, {
                            id: "JOIN_MEETING",
                            label: e("audit.log.workson.calltype_join")
                        }, {
                            id: "LEFT_MEETING",
                            label: e("audit.log.workson.calltype_end")
                        }]
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.svctype")
                    }, i.a.createElement(d.a, {
                        type: m.e,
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
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.listHeader.roomId")
                    }, i.a.createElement(d.a, {
                        type: n.j,
                        name: "channelId",
                        initialValue: ""
                    })), i.a.createElement(n.o.Item, {
                        label: e("audit.log.call.detail.URL")
                    }, i.a.createElement(d.a, {
                        type: n.j,
                        name: "meetingUrl",
                        initialValue: "",
                        placeholder: "https://",
                        getFilteredValue: c.i
                    })))), i.a.createElement(n.s.Head, null, i.a.createElement(n.s.Row, null, i.a.createElement(n.s.Cell, {
                        size: "large"
                    }, e("audit.listHeader.act")), i.a.createElement(n.s.Cell, {
                        size: "xlarge"
                    }, e("audit.listHeader.user")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.date")), i.a.createElement(n.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.svctype")), i.a.createElement(n.s.Cell, null, e("audit.listHeader.sessionId")))), s && i.a.createElement(E.d, null), H && i.a.createElement(E.c, null), t && t.logItems.length > 0 && i.a.createElement(n.s.Body, {
                        ref: g
                    }, t.logItems.map((function(a) {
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
                            cellTitle: e("audit.listHeader.user"),
                            size: "xlarge"
                        }, i.a.createElement(E.e, {
                            name: a.userName,
                            email: a.userEmail,
                            newLine: !0
                        })), i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.listHeader.date"),
                            size: "medium"
                        }, i.a.createElement(E.a, {
                            date: a.date
                        })), i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.listHeader.svctype"),
                            size: "medium"
                        }, i.a.createElement("span", null, a.serviceType)), i.a.createElement(n.s.Cell, {
                            cellTitle: e("audit.listHeader.sessionId")
                        }, i.a.createElement("span", null, a.sessionId)))
                    })))), i.a.createElement(u.a, null))))
                };
            a.default = function() {
                return i.a.createElement(s.b, null, i.a.createElement(u.b, {
                    serviceCode: "workson-join-left",
                    logToItem: p
                }, i.a.createElement(g, null)))
            }
        }
    }
]);
//# sourceMappingURL=1290.426b4476c8237988a288.js.map