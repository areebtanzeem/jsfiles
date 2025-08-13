(window.webpackJsonp = window.webpackJsonp || []).push([
    [1329], {
        2661: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return A
            }));
            var l = a(0),
                r = a.n(l),
                n = a(21),
                c = a.n(n),
                i = a(139),
                o = a(1715),
                u = a(6),
                d = a(1713),
                s = a(1693),
                m = a(37),
                b = a(1725),
                g = a(1721),
                v = a(1729),
                _ = a(1694);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var l, r, n, c, i = [],
                            o = !0,
                            u = !1;
                        try {
                            if (n = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (l = n.call(a)).done) && (i.push(l.value), i.length !== t); o = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (c = a.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, l = Array(t); a < t; a++) l[a] = e[a];
                return l
            }
            var y = function(e) {
                var t = e.itemDetail,
                    a = e.onClose,
                    n = Object(i.a)().t;
                return r.a.createElement(_.a, null, r.a.createElement("div", {
                    className: "ly_common ly_page ly_info_detail"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, n("audit.lbl.detail2")), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("dl", {
                    className: "info_list"
                }, Object.entries(t).map((function(e) {
                    var t = f(e, 2),
                        a = t[0],
                        n = t[1];
                    return n ? r.a.createElement(l.Fragment, {
                        key: a
                    }, r.a.createElement("dt", null, a), r.a.createElement("dd", {
                        className: c()({
                            mail_list: null == n ? void 0 : n.includes("\n")
                        })
                    }, n)) : null
                })))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: a
                }, n("audit.btn.close"))))
            };

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function E(e) {
                return function(e) {
                    if (Array.isArray(e)) return w(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? w(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, l = Array(t); a < t; a++) l[a] = e[a];
                return l
            }

            function N(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var l = Object.getOwnPropertySymbols(e);
                    t && (l = l.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, l)
                }
                return a
            }

            function O(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? N(Object(a), !0).forEach((function(t) {
                        S(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : N(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function S(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != h(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var l = a.call(e, t || "default");
                            if ("object" != h(l)) return l;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == h(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }
            var j = function(e) {
                return O(O({}, e), {}, {
                    detail: Object(g.c)(e.detailList)
                })
            };

            function I() {
                var e = Object(i.a)().t,
                    t = Object(g.d)(),
                    a = t.ready,
                    l = t.openDownloadLayer,
                    n = t.data,
                    o = t.error,
                    _ = t.handleSubmitSearchForm,
                    f = t.initialQueryParams,
                    p = t.searchDetailOpened,
                    y = t.handleChangeSearchDetailOpened,
                    h = t.handleClickListItemEventTarget,
                    w = t.validateSearchForm,
                    N = t.handleErrorSearchForm,
                    O = t.listRef,
                    S = t.isFreePlan,
                    j = n && 0 === n.logItems.length;
                return r.a.createElement(s.c, {
                    breadcrumbs: [{
                        label: e("gnb.audit")
                    }]
                }, r.a.createElement(s.b, {
                    className: "audit fix_layout",
                    title: e("audit.log.contact.contHeader.title"),
                    guide: "/adm-adct-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    task: r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            l()
                        },
                        disabled: j || S
                    }, e("audit.btn.downloadLogs"))
                }, a && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "tb_wrap"
                }, r.a.createElement(d.b, {
                    initialValues: f,
                    validate: w,
                    onError: N,
                    onSubmit: _
                }, r.a.createElement(b.g, {
                    detailOpened: p,
                    onChangeDetailOpened: y
                }, r.a.createElement(b.g.DetailItem, {
                    label: e("audit.listHeader.result")
                }, r.a.createElement(d.a, {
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
                    label: e("audit.log.filter.action")
                }, r.a.createElement(d.a, {
                    type: b.h,
                    name: "action",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "view",
                        label: e("audit.log.contact.action.view")
                    }, {
                        value: "modify",
                        label: e("audit.log.contact.action.modify")
                    }, {
                        value: "shared_contact_view",
                        label: e("audit.log.contact.action.shared_contact_view")
                    }, {
                        value: "shared_contact_add",
                        label: e("audit.log.contact.action.shared_contact_add")
                    }, {
                        value: "shared_contact_modify",
                        label: e("audit.log.contact.action.shared_contact_edit")
                    }, {
                        value: "shared_contact_delete",
                        label: e("audit.log.contact.action.shared_contact_delete")
                    }, {
                        value: "shared_contact_tag_add",
                        label: e("audit.log.contact.action.shared_contact_tag_add")
                    }, {
                        value: "shared_contact_tag_modify",
                        label: e("audit.log.contact.action.shared_contact_tag_edit")
                    }, {
                        value: "shared_contact_tag_delete",
                        label: e("audit.log.contact.action.shared_contact_tag_delete")
                    }, {
                        value: "shared_contact_trash_delete",
                        label: e("audit.log.contact.action.shared_contact_trash_delete")
                    }, {
                        value: "shared_contact_trash_restore",
                        label: e("audit.log.contact.action.shared_contact_trash_restore")
                    }, {
                        value: "shared_contact_export",
                        label: e("audit.log.contact.action.export_contact")
                    }, {
                        value: "shared_contact_merge",
                        label: e("audit.log.contact.action.merge_contact")
                    }, {
                        value: "shared_contact_update_master",
                        label: e("audit.log.contact.action.change_master")
                    }, {
                        value: "orgunit_modify",
                        label: e("audit.log.contact.action.modify_org")
                    }, {
                        value: "group_view",
                        label: e("audit.log.contact.action.group_view")
                    }, {
                        value: "group_add",
                        label: e("audit.log.contact.action.group_add")
                    }, {
                        value: "group_modify",
                        label: e("audit.log.contact.action.group_edit")
                    }, {
                        value: "group_delete",
                        label: e("audit.log.contact.action.group_delete")
                    }].concat(E(u.g ? [{
                        value: "group_restore",
                        label: e("audit.log.contact.action.group_restore")
                    }] : [])),
                    initialValue: ""
                })), r.a.createElement(b.g.DetailItem, {
                    label: e("audit.listHeader.user")
                }, r.a.createElement(d.a, {
                    type: b.j,
                    name: "email",
                    initialValue: ""
                })), r.a.createElement(b.g.DetailItem, {
                    label: e("audit.listHeader.target")
                }, r.a.createElement(d.a, {
                    type: b.j,
                    name: "targetEmail",
                    initialValue: ""
                })), r.a.createElement(b.g.DetailItem, {
                    label: e("audit.listHeader.svctype")
                }, r.a.createElement(d.a, {
                    type: b.h,
                    name: "service",
                    options: [{
                        value: "",
                        label: e("audit.label.all")
                    }, {
                        value: "pc",
                        label: e("audit.log.form.service.pc")
                    }, {
                        value: "mobile",
                        label: e("audit.log.form.service.mobile")
                    }, {
                        value: "org_chart",
                        label: e("audit.log.contact.service.org_chart")
                    }, {
                        value: "api_call",
                        label: e("audit.log.admin.serviceType.api")
                    }, {
                        value: "SCIM",
                        label: e("audit.log.admin.serviceType.scim")
                    }],
                    initialValue: ""
                })))), r.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_contact"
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
                }, e("audit.listHeader.svctype")))), o && r.a.createElement(v.d, null), j && r.a.createElement(v.c, null), n && n.logItems.length > 0 && r.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: O
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols tb_contact"
                }, n.logItems.map((function(t) {
                    return r.a.createElement("div", {
                        className: "lw_tr",
                        key: t.id
                    }, r.a.createElement("div", {
                        className: "lw_td cont"
                    }, r.a.createElement("div", {
                        className: "box"
                    }, t.detail ? r.a.createElement("a", {
                        href: "#",
                        className: "name",
                        title: t.targetName,
                        onClick: Object(m.a)((function() {
                            h(t.id)
                        }))
                    }, r.a.createElement("span", null, t.targetName)) : r.a.createElement("span", {
                        className: "name",
                        title: t.targetName
                    }, t.targetName), r.a.createElement("p", {
                        className: "email"
                    }, t.targetEmail))), r.a.createElement("div", {
                        className: "lw_td status"
                    }, r.a.createElement("strong", {
                        className: c()({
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
                    }, r.a.createElement(v.e, {
                        name: t.name,
                        email: t.email
                    }))), r.a.createElement("div", {
                        className: "lw_td date",
                        title: e("audit.listHeader.date")
                    }, r.a.createElement(v.a, {
                        date: t.date
                    })), r.a.createElement("div", {
                        className: "lw_td svctype"
                    }, t.service))
                }))))), r.a.createElement(g.a, null))))
            }

            function A() {
                return r.a.createElement(o.b, null, r.a.createElement(g.b, {
                    logToItem: j,
                    serviceCode: "contact",
                    DetailLayer: function(e) {
                        return r.a.createElement(y, e)
                    }
                }, r.a.createElement(I, null)))
            }
        }
    }
]);
//# sourceMappingURL=1329.85a103e66bfcfe0df0b2.js.map