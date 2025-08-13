(window.webpackJsonp = window.webpackJsonp || []).push([
    [1327], {
        2506: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return j
            }));
            var l = a(0),
                r = a.n(l),
                n = a(21),
                i = a.n(n),
                o = a(10),
                c = a(139),
                u = a(1715),
                m = a(1713),
                d = a(1693),
                s = a(37),
                b = a(1725),
                v = a(1721),
                f = a(1729);

            function y(e) {
                return (y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function p(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var l = Object.getOwnPropertySymbols(e);
                    t && (l = l.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, l)
                }
                return a
            }

            function g(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? p(Object(a), !0).forEach((function(t) {
                        h(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : p(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function h(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != y(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var l = a.call(e, t || "default");
                            if ("object" != y(l)) return l;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == y(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function E(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var l, r, n, i, o = [],
                            c = !0,
                            u = !1;
                        try {
                            if (n = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (l = n.call(a)).done) && (o.push(l.value), o.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, l = Array(t); a < t; a++) l[a] = e[a];
                return l
            }
            var w = function(e) {
                var t = e.subjectDetailList.length ? e.subjectDetailList.reduce((function(e, t) {
                    var a = E(Object.entries(t), 1),
                        l = E(a[0], 2),
                        r = l[0],
                        n = l[1],
                        i = "home_recycle_bin" === n ? o.a.t("audit.log.home.detail.home_board_title.home_recycle_bin") : n;
                    return g(g({}, e), {}, h({}, r, i))
                }), {}) : null;
                return g(g({}, e), {}, {
                    detail: t
                })
            };

            function O() {
                var e = Object(c.a)().t,
                    t = Object(v.d)(),
                    a = t.ready,
                    l = t.openDownloadLayer,
                    n = t.data,
                    o = t.error,
                    u = t.handleSubmitSearchForm,
                    y = t.initialQueryParams,
                    p = t.searchDetailOpened,
                    g = t.handleChangeSearchDetailOpened,
                    h = t.handleClickListItemEventTarget,
                    E = t.validateSearchForm,
                    _ = t.handleErrorSearchForm,
                    w = t.listRef,
                    O = t.isFreePlan,
                    j = n && 0 === n.logItems.length;
                return r.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.audit")
                    }]
                }, r.a.createElement(d.b, {
                    className: "audit fix_layout",
                    title: e("audit.log.home.contHeader.title"),
                    guide: "/adm-adhm-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    task: r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            l("board")
                        },
                        disabled: j || O
                    }, e("audit.btn.downloadLogs"))
                }, a && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "tb_wrap"
                }, r.a.createElement(m.b, {
                    initialValues: y,
                    validate: E,
                    onError: _,
                    onSubmit: u
                }, r.a.createElement(b.g, {
                    detailOpened: p,
                    onChangeDetailOpened: g
                }, r.a.createElement(b.g.DetailItem, {
                    label: e("audit.listHeader.user")
                }, r.a.createElement(m.a, {
                    type: b.j,
                    name: "email",
                    initialValue: ""
                })), r.a.createElement(b.g.DetailItem, {
                    label: e("audit.log.filter.action")
                }, r.a.createElement(m.a, {
                    type: b.h,
                    name: "action",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "add",
                        label: e("audit.log.home.action.add")
                    }, {
                        value: "modify",
                        label: e("audit.log.home.action.modify")
                    }, {
                        value: "move",
                        label: e("audit.log.home.action.move")
                    }, {
                        value: "recycle_bin",
                        label: e("audit.log.home.action.recycle_bin")
                    }, {
                        value: "retrieve",
                        label: e("audit.log.home.action.retrieve")
                    }, {
                        value: "delete",
                        label: e("audit.log.home.action.delete")
                    }, {
                        value: "comment_file_add",
                        label: e("audit.log.home.action.comment_file_add")
                    }, {
                        value: "comment_file_modify",
                        label: e("audit.log.home.action.comment_file_modify")
                    }, {
                        value: "comment_delete",
                        label: e("audit.log.home.action.comment_delete")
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
                })), r.a.createElement(b.g.DetailItem, {
                    label: e("audit.listHeader.target")
                }, r.a.createElement(m.a, {
                    type: b.i,
                    name: "subject",
                    initialValue: ""
                })), r.a.createElement(b.g.DetailItem, {
                    label: e("audit.listHeader.result")
                }, r.a.createElement(m.a, {
                    type: b.h,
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
                })), r.a.createElement(b.g.DetailItem, {
                    label: e("audit.listHeader.svctype")
                }, r.a.createElement(m.a, {
                    type: b.h,
                    name: "service",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "pc",
                        label: e("audit.log.home.service.pc")
                    }, {
                        value: "mobile",
                        label: e("audit.log.home.service.mobile")
                    }, {
                        value: "api",
                        label: e("audit.log.home.service.api")
                    }],
                    initialValue: ""
                })))), r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_home"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th cont"
                }, e("audit.listHeader.target")), r.a.createElement("div", {
                    className: "lw_th status"
                }, e("audit.listHeader.result")), r.a.createElement("div", {
                    className: "lw_th task"
                }, e("audit.log.filter.action")), r.a.createElement("div", {
                    className: "lw_th user"
                }, e("audit.listHeader.user")), r.a.createElement("div", {
                    className: "lw_th date"
                }, e("audit.listHeader.date")), r.a.createElement("div", {
                    className: "lw_th svctype"
                }, e("audit.listHeader.svctype")))), o && r.a.createElement(f.d, null), j && r.a.createElement(f.c, null), n && n.logItems.length > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: w
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_home"
                }, n.logItems.map((function(t, a) {
                    return r.a.createElement("div", {
                        className: "lw_tr",
                        key: a
                    }, r.a.createElement("div", {
                        className: "lw_td cont"
                    }, t.detail ? r.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(s.a)((function() {
                            h(t.id)
                        }))
                    }, t.subject) : r.a.createElement("span", null, t.subject)), r.a.createElement("div", {
                        className: "lw_td status"
                    }, r.a.createElement("strong", {
                        className: i()({
                            fail: "FAIL" === t.resultKey
                        })
                    }, t.result)), r.a.createElement("div", {
                        className: "lw_td task",
                        title: e("audit.log.filter.action")
                    }, t.action), r.a.createElement("div", {
                        className: "lw_td user",
                        title: e("audit.listHeader.user")
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement(f.e, {
                        name: t.name,
                        email: t.email
                    }))), r.a.createElement("div", {
                        className: "lw_td date",
                        title: e("audit.listHeader.date")
                    }, r.a.createElement(f.a, {
                        date: t.date
                    })), r.a.createElement("div", {
                        className: "lw_td svctype"
                    }, t.service))
                }))))), r.a.createElement(v.a, null))))
            }

            function j() {
                return r.a.createElement(u.b, null, r.a.createElement(v.b, {
                    logToItem: w,
                    serviceCode: "home"
                }, r.a.createElement(O, null)))
            }
        }
    }
]);
//# sourceMappingURL=1327.ab3db9a0f52cccfd3fdd.js.map