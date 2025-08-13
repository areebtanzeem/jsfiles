(window.webpackJsonp = window.webpackJsonp || []).push([
    [1334], {
        2524: function(e, a, t) {
            "use strict";
            t.r(a), t.d(a, "default", (function() {
                return v
            }));
            var l = t(0),
                i = t.n(l),
                n = t(21),
                r = t.n(n),
                c = t(139),
                m = t(1715),
                s = t(1713),
                d = t(1693),
                u = t(1725),
                o = t(1721),
                p = t(1729),
                b = function(e) {
                    return e
                };

            function E() {
                var e = Object(c.a)().t,
                    a = Object(o.d)(),
                    t = a.ready,
                    l = a.openDownloadLayer,
                    n = a.data,
                    m = a.error,
                    b = a.handleSubmitSearchForm,
                    E = a.initialQueryParams,
                    v = a.searchDetailOpened,
                    _ = a.handleChangeSearchDetailOpened,
                    g = a.validateSearchForm,
                    w = a.handleErrorSearchForm,
                    y = a.listRef,
                    h = a.isFreePlan,
                    f = n && 0 === n.logItems.length;
                return i.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.audit")
                    }]
                }, i.a.createElement(d.b, {
                    className: "audit fix_layout",
                    title: e("audit.log.template.contHeader.title"),
                    guide: "/adm-adtpl-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    headless: v,
                    task: i.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            l()
                        },
                        disabled: f || h
                    }, e("audit.btn.downloadLogs"))
                }, t && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "tb_wrap"
                }, i.a.createElement(s.b, {
                    initialValues: E,
                    validate: g,
                    onError: w,
                    onSubmit: b
                }, i.a.createElement(u.g, {
                    detailOpened: v,
                    onChangeDetailOpened: _
                }, i.a.createElement(u.g.DetailItem, {
                    label: e("audit.listHeader.user")
                }, i.a.createElement(s.a, {
                    type: u.j,
                    name: "email",
                    initialValue: ""
                })), i.a.createElement(u.g.DetailItem, {
                    label: e("audit.log.filter.action")
                }, i.a.createElement(s.a, {
                    type: u.h,
                    name: "action",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "create_template_frame",
                        label: e("audit.log.template.actionType.create")
                    }, {
                        value: "modify_template_frame",
                        label: e("audit.log.template.actionType.modify")
                    }, {
                        value: "copy_template_frame",
                        label: e("audit.log.template.actionType.copy")
                    }, {
                        value: "delete_template_frame",
                        label: e("audit.log.template.actionType.delete")
                    }],
                    initialValue: ""
                })), i.a.createElement(u.g.DetailItem, {
                    label: e("audit.listHeader.templateTitle")
                }, i.a.createElement(s.a, {
                    type: u.i,
                    name: "subject",
                    initialValue: ""
                })), i.a.createElement(u.g.DetailItem, {
                    label: e("audit.listHeader.svctype")
                }, i.a.createElement(s.a, {
                    type: u.h,
                    name: "service",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "mobile",
                        label: e("audit.log.form.service.mobile")
                    }, {
                        value: "pc",
                        label: e("audit.log.form.service.pc")
                    }, {
                        value: "pc_app",
                        label: e("audit.log.form.service.pc_app")
                    }],
                    initialValue: ""
                })), i.a.createElement(u.g.DetailItem, {
                    label: e("audit.listHeader.result")
                }, i.a.createElement(s.a, {
                    type: u.h,
                    name: "result",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "SUCCESS",
                        label: e("audit.resultType.SUCCESS")
                    }, {
                        value: "FAIL",
                        label: e("audit.resultType.FAIL")
                    }],
                    initialValue: ""
                })))), i.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_template"
                }, i.a.createElement("div", {
                    className: "lw_tr thead"
                }, i.a.createElement("div", {
                    className: "lw_th cont"
                }, e("audit.label.title")), i.a.createElement("div", {
                    className: "lw_th status"
                }, e("audit.listHeader.result")), i.a.createElement("div", {
                    className: "lw_th task"
                }, e("audit.log.filter.action")), i.a.createElement("div", {
                    className: "lw_th user"
                }, e("audit.listHeader.user")), i.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")), i.a.createElement("div", {
                    className: "lw_th svctype"
                }, e("audit.listHeader.svctype")))), m && i.a.createElement(p.d, null), f && i.a.createElement(p.c, null), n && n.logItems.length > 0 && i.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: y
                }, i.a.createElement("div", {
                    className: "lw_table tb_cols tb_template"
                }, n.logItems.map((function(a) {
                    return i.a.createElement("div", {
                        className: "lw_tr",
                        key: a.id
                    }, i.a.createElement("div", {
                        className: "lw_td cont"
                    }, i.a.createElement("span", null, a.subject)), i.a.createElement("div", {
                        className: "lw_td status"
                    }, i.a.createElement("strong", {
                        className: r()({
                            fail: "FAIL" === a.resultKey
                        })
                    }, a.result)), i.a.createElement("div", {
                        className: "lw_td task",
                        title: e("audit.log.filter.action")
                    }, a.action), i.a.createElement("div", {
                        className: "lw_td user",
                        title: e("audit.listHeader.user")
                    }, i.a.createElement("div", {
                        className: "box"
                    }, i.a.createElement(p.e, {
                        name: a.name,
                        email: a.email
                    }))), i.a.createElement("div", {
                        className: "lw_td date",
                        title: e("audit.listHeader.date")
                    }, i.a.createElement(p.a, {
                        date: a.date
                    })), i.a.createElement("div", {
                        className: "lw_td svctype",
                        title: e("audit.listHeader.svctype")
                    }, a.service))
                }))))), i.a.createElement(o.a, null))))
            }

            function v() {
                return i.a.createElement(m.b, null, i.a.createElement(o.b, {
                    logToItem: b,
                    serviceCode: "template",
                    useConvert: !0
                }, i.a.createElement(E, null)))
            }
        }
    }
]);
//# sourceMappingURL=1334.401d3fc5a7fcbf1545aa.js.map