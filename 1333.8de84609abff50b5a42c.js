(window.webpackJsonp = window.webpackJsonp || []).push([
    [1333], {
        2522: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, "default", (function() {
                return v
            }));
            var l = t(0),
                i = t.n(l),
                r = t(139),
                n = t(1715),
                c = t(1713),
                d = t(1693),
                s = t(1725),
                m = t(1721),
                u = t(1729),
                o = function(e) {
                    return {
                        id: e.id,
                        action: e.action,
                        date: e.date,
                        userId: e.uuid,
                        userName: e.name,
                        userEmail: e.email,
                        sharedDoc: e.sharedDoc,
                        serviceType: e.serviceType,
                        viewerId: e.viewerUuid,
                        viewerName: e.viewerName,
                        viewerEmail: e.viewerEmail
                    }
                };

            function E() {
                var e = Object(r.a)().t,
                    a = Object(m.d)(),
                    t = a.ready,
                    l = a.openDownloadLayer,
                    n = a.data,
                    o = a.error,
                    E = a.handleSubmitSearchForm,
                    v = a.initialQueryParams,
                    b = a.searchDetailOpened,
                    p = a.handleChangeSearchDetailOpened,
                    h = a.validateSearchForm,
                    w = a.handleErrorSearchForm,
                    g = a.listRef,
                    _ = a.isFreePlan,
                    N = n && 0 === n.logItems.length;
                return i.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.audit")
                    }]
                }, i.a.createElement(d.b, {
                    className: "audit fix_layout",
                    title: e("audit.log.share.contHeader.title"),
                    guide: "/adm-adss-qm",
                    headless: b,
                    warnningRibbon: e("audit.policy.guidemessage"),
                    task: i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            l()
                        },
                        disabled: N || _
                    }, e("audit.btn.downloadLogs"))
                }, t && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "tb_wrap"
                }, i.a.createElement(c.b, {
                    initialValues: v,
                    validate: h,
                    onError: w,
                    onSubmit: E
                }, i.a.createElement(s.g, {
                    detailOpened: b,
                    onChangeDetailOpened: p
                }, i.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.sharedBy")
                }, i.a.createElement(c.a, {
                    type: s.j,
                    name: "email",
                    initialValue: ""
                })), i.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.participant")
                }, i.a.createElement(c.a, {
                    type: s.j,
                    name: "viewerEmail",
                    initialValue: ""
                })), i.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.sharedDoc")
                }, i.a.createElement(c.a, {
                    type: s.i,
                    name: "sharedDoc",
                    initialValue: ""
                })), i.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.svctype")
                }, i.a.createElement(c.a, {
                    type: s.h,
                    name: "serviceType",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "pc",
                        label: e("audit.log.share.serviceType.pc")
                    }, {
                        value: "mobile",
                        label: e("audit.log.admin.serviceType.mobile")
                    }, {
                        value: "web",
                        label: e("audit.log.admin.serviceType.pc")
                    }],
                    initialValue: ""
                })), i.a.createElement(s.g.DetailItem, {
                    label: e("audit.log.filter.action")
                }, i.a.createElement(c.a, {
                    type: s.h,
                    name: "action",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "screen_share",
                        label: e("audit.log.share.action.screen_share")
                    }],
                    initialValue: ""
                })))), i.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_admin"
                }, i.a.createElement("div", {
                    className: "lw_tr thead"
                }, i.a.createElement("div", {
                    className: "lw_th cont"
                }, e("audit.listHeader.sharedDoc")), i.a.createElement("div", {
                    className: "lw_th user"
                }, e("audit.listHeader.sharedBy")), i.a.createElement("div", {
                    className: "lw_th user"
                }, e("audit.listHeader.participant")), i.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")), i.a.createElement("div", {
                    className: "lw_th task"
                }, e("audit.log.filter.action")), i.a.createElement("div", {
                    className: "lw_th svctype"
                }, e("audit.listHeader.svctype")))), o && i.a.createElement(u.d, null), N && i.a.createElement(u.c, null), n && n.logItems.length > 0 && i.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: g
                }, i.a.createElement("div", {
                    className: "lw_table tb_cols tb_admin"
                }, n.logItems.map((function(a) {
                    return i.a.createElement("div", {
                        className: "lw_tr",
                        key: a.id
                    }, i.a.createElement("div", {
                        className: "lw_td cont"
                    }, i.a.createElement("span", null, a.sharedDoc)), i.a.createElement("div", {
                        className: "lw_td user",
                        title: e("audit.listHeader.sharedBy")
                    }, i.a.createElement("div", {
                        className: "box"
                    }, i.a.createElement(u.e, {
                        name: a.userName,
                        email: a.userEmail
                    }))), i.a.createElement("div", {
                        className: "lw_td user",
                        title: e("audit.listHeader.participant")
                    }, i.a.createElement("div", {
                        className: "box"
                    }, i.a.createElement(u.e, {
                        name: a.viewerName,
                        email: a.viewerEmail
                    }))), i.a.createElement("div", {
                        className: "lw_td date",
                        title: e("audit.listHeader.date")
                    }, i.a.createElement(u.a, {
                        date: a.date
                    })), i.a.createElement("div", {
                        className: "lw_td task",
                        title: e("audit.log.filter.action")
                    }, a.action), i.a.createElement("div", {
                        className: "lw_td svctype"
                    }, a.serviceType))
                }))))), i.a.createElement(m.a, null))))
            }

            function v() {
                return i.a.createElement(n.b, null, i.a.createElement(m.b, {
                    logToItem: o,
                    serviceCode: "share"
                }, i.a.createElement(E, null)))
            }
        }
    }
]);
//# sourceMappingURL=1333.8de84609abff50b5a42c.js.map