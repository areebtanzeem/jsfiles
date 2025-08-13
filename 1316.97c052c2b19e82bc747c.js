(window.webpackJsonp = window.webpackJsonp || []).push([
    [1316], {
        2523: function(e, a, t) {
            "use strict";
            t.r(a);
            var l = t(0),
                i = t.n(l),
                n = t(214),
                c = t(21),
                r = t.n(c),
                s = t(139),
                m = t(1715),
                d = t(1713),
                u = t(1693),
                o = t(1725),
                b = t(1721),
                E = t(1729),
                v = function(e) {
                    return Object.assign(Object.assign({}, e), {
                        detail: Object(b.c)(e.contentDetailList)
                    })
                },
                p = function() {
                    var e = Object(s.a)().t,
                        a = Object(b.d)(),
                        t = a.ready,
                        l = a.openDownloadLayer,
                        c = a.data,
                        m = a.error,
                        v = a.handleSubmitSearchForm,
                        p = a.initialQueryParams,
                        g = a.searchDetailOpened,
                        w = a.handleChangeSearchDetailOpened,
                        _ = a.handleClickListItemEventTarget,
                        N = a.validateSearchForm,
                        h = a.handleErrorSearchForm,
                        y = a.listRef,
                        k = a.isFreePlan,
                        I = c && 0 === c.logItems.length;
                    return i.a.createElement(u.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, i.a.createElement(u.b, {
                        className: "audit fix_layout",
                        title: e("audit.log.task.contHeader.title"),
                        guide: "/adm-adtsk-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        task: i.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                l()
                            },
                            disabled: I || k
                        }, e("audit.btn.downloadLogs"))
                    }, t && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                        className: "tb_wrap"
                    }, i.a.createElement(d.b, {
                        initialValues: p,
                        validate: N,
                        onError: h,
                        onSubmit: v
                    }, i.a.createElement(o.g, {
                        detailOpened: g,
                        onChangeDetailOpened: w
                    }, i.a.createElement(o.g.DetailItem, {
                        label: e("audit.label.title")
                    }, i.a.createElement(d.a, {
                        type: o.i,
                        name: "content",
                        initialValue: ""
                    })), i.a.createElement(o.g.DetailItem, {
                        label: e("audit.listHeader.result")
                    }, i.a.createElement(d.a, {
                        type: o.h,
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
                    })), i.a.createElement(o.g.DetailItem, {
                        label: e("audit.listHeader.act")
                    }, i.a.createElement(d.a, {
                        type: o.h,
                        name: "action",
                        options: [{
                            value: "",
                            label: e("audit.label.all")
                        }, {
                            value: "add",
                            label: e("audit.log.task.action.create")
                        }, {
                            value: "modify",
                            label: e("audit.log.task.action.edit")
                        }, {
                            value: "actor_complete",
                            label: e("audit.log.task.actionType.Completion")
                        }, {
                            value: "actor_revoke",
                            label: e("audit.log.task.actionType.Incomplete")
                        }, {
                            value: "complete",
                            label: e("audit.log.task.action.complete")
                        }, {
                            value: "revoke",
                            label: e("audit.log.task.actionType.taskIncomplete")
                        }, {
                            value: "delete",
                            label: e("audit.log.task.action.delete")
                        }],
                        initialValue: ""
                    })), i.a.createElement(o.g.DetailItem, {
                        label: e("audit.listHeader.user")
                    }, i.a.createElement(d.a, {
                        type: o.j,
                        name: "email",
                        initialValue: ""
                    })), i.a.createElement(o.g.DetailItem, {
                        label: e("audit.listHeader.svctype")
                    }, i.a.createElement(d.a, {
                        type: o.h,
                        name: "serviceType",
                        options: [{
                            value: "",
                            label: e("audit.label.all")
                        }, {
                            value: "pc",
                            label: e("audit.log.note.service.pc")
                        }, {
                            value: "mobile",
                            label: e("audit.log.note.service.mobile")
                        }],
                        initialValue: ""
                    })), i.a.createElement(o.g.DetailItem, {
                        label: e("audit.listHeader.teamgroup")
                    }, i.a.createElement(d.a, {
                        type: o.i,
                        name: "teamroomName",
                        initialValue: ""
                    })))), i.a.createElement("div", {
                        className: "lw_table tb_cols_head tb_cal"
                    }, i.a.createElement("div", {
                        className: "lw_tr thead"
                    }, i.a.createElement("div", {
                        className: "lw_th cont"
                    }, e("audit.label.title")), i.a.createElement("div", {
                        className: "lw_th status"
                    }, e("audit.listHeader.result")), i.a.createElement("div", {
                        className: "lw_th task"
                    }, e("audit.listHeader.act")), i.a.createElement("div", {
                        className: "lw_th user"
                    }, e("audit.listHeader.user")), i.a.createElement("div", {
                        className: "lw_th date"
                    }, e("audit.listHeader.date")), i.a.createElement("div", {
                        className: "lw_th svctype"
                    }, e("audit.listHeader.svctype")), i.a.createElement("div", {
                        className: "lw_th group"
                    }, e("audit.listHeader.teamgroup")))), m && i.a.createElement(E.d, null), I && i.a.createElement(E.c, null), c && c.logItems.length > 0 && i.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: y
                    }, i.a.createElement("div", {
                        className: "lw_table tb_cols tb_cal"
                    }, c.logItems.map((function(a) {
                        return i.a.createElement("div", {
                            className: "lw_tr",
                            key: a.id
                        }, i.a.createElement("div", {
                            className: "lw_td cont"
                        }, a.detail ? i.a.createElement(n.b, {
                            className: "tit",
                            onClick: function() {
                                _(a.id)
                            }
                        }, i.a.createElement("span", null, a.content)) : i.a.createElement("span", {
                            className: "tit"
                        }, i.a.createElement("span", null, a.content))), i.a.createElement("div", {
                            className: "lw_td status"
                        }, i.a.createElement("strong", {
                            className: r()({
                                fail: "FAIL" === a.resultKey
                            })
                        }, a.result)), i.a.createElement("div", {
                            className: "lw_td task",
                            title: e("audit.listHeader.act")
                        }, a.action), i.a.createElement("div", {
                            className: "lw_td user",
                            title: e("audit.listHeader.user")
                        }, i.a.createElement("div", {
                            className: "box"
                        }, i.a.createElement(E.e, {
                            name: a.name,
                            email: a.email
                        }))), i.a.createElement("div", {
                            className: "lw_td date",
                            title: e("audit.listHeader.date")
                        }, i.a.createElement(E.a, {
                            date: a.date
                        })), i.a.createElement("div", {
                            className: "lw_td svctype"
                        }, a.serviceType), i.a.createElement("div", {
                            className: "lw_td group"
                        }, a.teamroomName))
                    }))))), i.a.createElement(b.a, null))))
                };
            a.default = function() {
                return i.a.createElement(m.b, null, i.a.createElement(b.b, {
                    logToItem: v,
                    serviceCode: "task"
                }, i.a.createElement(p, null)))
            }
        }
    }
]);
//# sourceMappingURL=1316.97c052c2b19e82bc747c.js.map