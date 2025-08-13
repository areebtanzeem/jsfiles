(window.webpackJsonp = window.webpackJsonp || []).push([
    [1332], {
        2520: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return w
            }));
            var l = a(0),
                n = a.n(l),
                r = a(21),
                i = a.n(r),
                o = a(139),
                c = a(1715),
                d = a(1713),
                m = a(1693),
                u = a(37),
                s = a(1725),
                b = a(1721),
                v = a(1729);

            function p(e) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function E(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var l = Object.getOwnPropertySymbols(e);
                    t && (l = l.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, l)
                }
                return a
            }

            function y(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? E(Object(a), !0).forEach((function(t) {
                        g(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : E(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function g(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != p(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var l = a.call(e, t || "default");
                            if ("object" != p(l)) return l;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == p(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var f = function(e) {
                return y(y({}, e), {}, {
                    subject: e.subject || "-",
                    boardName: e.boardName || "-",
                    detail: Object(b.c)(e.subjectDetailList)
                })
            };

            function _() {
                var e = Object(o.a)().t,
                    t = Object(b.d)(),
                    a = t.ready,
                    l = t.openDownloadLayer,
                    r = t.data,
                    c = t.error,
                    p = t.handleSubmitSearchForm,
                    E = t.initialQueryParams,
                    y = t.searchDetailOpened,
                    g = t.handleChangeSearchDetailOpened,
                    f = t.handleClickListItemEventTarget,
                    _ = t.validateSearchForm,
                    w = t.handleErrorSearchForm,
                    N = t.listRef,
                    h = t.isFreePlan,
                    j = r && 0 === r.logItems.length;
                return n.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: e("gnb.audit")
                    }]
                }, n.a.createElement(m.b, {
                    className: "audit fix_layout",
                    title: e("audit.log.note.contHeader.title"),
                    guide: "/adm-adnt-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    task: n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            l()
                        },
                        disabled: j || h
                    }, e("audit.btn.downloadLogs"))
                }, a && n.a.createElement(n.a.Fragment, null, n.a.createElement("div", {
                    className: "tb_wrap"
                }, n.a.createElement(d.b, {
                    initialValues: E,
                    validate: _,
                    onError: w,
                    onSubmit: p
                }, n.a.createElement(s.g, {
                    detailOpened: y,
                    onChangeDetailOpened: g
                }, n.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.user")
                }, n.a.createElement(d.a, {
                    type: s.j,
                    name: "email",
                    initialValue: ""
                })), n.a.createElement(s.g.DetailItem, {
                    label: e("audit.log.filter.action")
                }, n.a.createElement(d.a, {
                    type: s.h,
                    name: "action",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "note_add",
                        label: e("audit.log.note.action.note_add")
                    }, {
                        value: "note_modify",
                        label: e("audit.log.note.action.note_modify")
                    }, {
                        value: "note_move",
                        label: e("audit.log.note.action.note_move")
                    }, {
                        value: "note_recycle_bin",
                        label: e("audit.log.note.action.note_recycle_bin")
                    }, {
                        value: "note_retrieve",
                        label: e("audit.log.note.action.note_retrieve")
                    }, {
                        value: "note_delete",
                        label: e("audit.log.note.action.note_delete")
                    }, {
                        value: "board_add",
                        label: e("audit.log.note.action.board_add")
                    }, {
                        value: "board_modify",
                        label: e("audit.log.note.action.board_modify")
                    }, {
                        value: "board_delete",
                        label: e("audit.log.note.action.board_delete")
                    }],
                    initialValue: ""
                })), n.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.teamroomName")
                }, n.a.createElement(d.a, {
                    type: s.c,
                    name: "teamroomName",
                    initialValue: ""
                })), n.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.subject")
                }, n.a.createElement(d.a, {
                    type: s.i,
                    name: "subject",
                    initialValue: ""
                })), n.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.boardName2")
                }, n.a.createElement(d.a, {
                    type: s.i,
                    name: "boardName",
                    initialValue: ""
                })), n.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.result")
                }, n.a.createElement(d.a, {
                    type: s.h,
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
                })), n.a.createElement(s.g.DetailItem, {
                    label: e("audit.listHeader.svctype")
                }, n.a.createElement(d.a, {
                    type: s.h,
                    name: "service",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "pc",
                        label: e("audit.log.note.service.pc")
                    }, {
                        value: "mobile",
                        label: e("audit.log.note.service.mobile")
                    }, {
                        value: "api",
                        label: e("audit.log.note.service.api")
                    }],
                    initialValue: ""
                })))), n.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_note"
                }, n.a.createElement("div", {
                    className: "lw_tr thead"
                }, n.a.createElement("div", {
                    className: "lw_th cont"
                }, e("audit.label.title")), n.a.createElement("div", {
                    className: "lw_th status"
                }, e("audit.listHeader.result")), n.a.createElement("div", {
                    className: "lw_th task"
                }, e("audit.log.filter.action")), n.a.createElement("div", {
                    className: "lw_th user"
                }, e("audit.listHeader.user")), n.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")), n.a.createElement("div", {
                    className: "lw_th svctype"
                }, e("audit.listHeader.svctype")), n.a.createElement("div", {
                    className: "lw_th board"
                }, e("audit.listHeader.boardName2")), n.a.createElement("div", {
                    className: "lw_th group"
                }, e("audit.listHeader.teamroomName")))), c && n.a.createElement(v.d, null), j && n.a.createElement(v.c, null), r && r.logItems.length > 0 && n.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: N
                }, n.a.createElement("div", {
                    className: "lw_table tb_cols tb_note"
                }, r.logItems.map((function(t) {
                    return n.a.createElement("div", {
                        className: "lw_tr",
                        key: t.id
                    }, n.a.createElement("div", {
                        className: "lw_td cont"
                    }, t.detail ? n.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(u.a)((function() {
                            f(t.id)
                        }))
                    }, n.a.createElement("span", null, t.subject)) : n.a.createElement("span", null, t.subject)), n.a.createElement("div", {
                        className: "lw_td status"
                    }, n.a.createElement("strong", {
                        className: i()({
                            fail: "FAIL" === t.resultKey
                        })
                    }, t.result)), n.a.createElement("div", {
                        className: "lw_td task",
                        title: e("audit.listHeader.act")
                    }, t.action), n.a.createElement("div", {
                        className: "lw_td user",
                        title: e("audit.listHeader.user")
                    }, n.a.createElement("div", {
                        className: "box"
                    }, n.a.createElement(v.e, {
                        name: t.name,
                        email: t.email
                    }))), n.a.createElement("div", {
                        className: "lw_td date",
                        title: e("audit.listHeader.date")
                    }, n.a.createElement(v.a, {
                        date: t.date
                    })), n.a.createElement("div", {
                        className: "lw_td svctype"
                    }, t.service), n.a.createElement("div", {
                        className: "lw_td board"
                    }, t.boardName), n.a.createElement("div", {
                        className: "lw_td group"
                    }, t.teamroomName))
                }))))), n.a.createElement(b.a, null))))
            }

            function w() {
                return n.a.createElement(c.b, null, n.a.createElement(b.b, {
                    logToItem: f,
                    serviceCode: "note"
                }, n.a.createElement(_, null)))
            }
        }
    }
]);
//# sourceMappingURL=1332.c1d852c79f6fcce07811.js.map