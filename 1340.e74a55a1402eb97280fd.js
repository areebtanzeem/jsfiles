(window.webpackJsonp = window.webpackJsonp || []).push([
    [1340], {
        2656: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return A
            }));
            var n = a(0),
                l = a.n(n),
                c = a(21),
                i = a.n(c),
                r = a(7),
                s = a.n(r),
                o = a(139),
                m = a(1699),
                u = a(1712),
                d = a(1696),
                b = a(44),
                f = a(1693),
                y = a(1727),
                p = a(1706),
                E = a(2012),
                h = a(2154),
                v = a(214),
                _ = a(12),
                N = a.n(_);

            function g(e) {
                var t, a = e.data,
                    n = e.handleDeleteByInfos,
                    c = e.handleModifyByInfos,
                    r = e.userSelection,
                    m = Object(o.a)().t;
                return l.a.createElement(p.a.Provider, {
                    value: r
                }, l.a.createElement("div", {
                    className: "security_view"
                }, l.a.createElement("div", {
                    className: i()("tb_wrap", {
                        edit_mode: !s.a.isEmpty(r.selectedItems)
                    })
                }, l.a.createElement("div", {
                    className: "tb_edit_area"
                }, l.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return c(r.selectedItems)
                    }
                }, m("common.modify")), l.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        return n(r.selectedItems, r.unselectAll)
                    }
                }, m("common.delete"))), l.a.createElement("div", {
                    className: "tb_info_area"
                }, l.a.createElement("span", {
                    className: "chk"
                }, l.a.createElement(p.c, {
                    className: "lw_checkbox",
                    id: "chk_all"
                }), l.a.createElement("label", {
                    htmlFor: "chk_all"
                }, l.a.createElement("i", {
                    className: "blind"
                }, m("mmbr.mmbrinfodownload.selectall.lbl")))), l.a.createElement("span", {
                    className: "text"
                }, m("chartvisibility.emptplist.lbl"), l.a.createElement("em", {
                    className: "count"
                }, a.totalCount || 0))), l.a.createElement("div", {
                    className: "lw_table tb_security_cols_head tb_limit_employment"
                }, l.a.createElement("div", {
                    className: "lw_tr thead"
                }, l.a.createElement("div", {
                    className: "lw_th chk"
                }, l.a.createElement(p.c, null)), l.a.createElement("div", {
                    className: "lw_th employment_type"
                }, m("serviceauth.emptp.tabtit")), l.a.createElement("div", {
                    className: "lw_th team_limit"
                }, m("chartvisibility.visibility.lbl")), l.a.createElement("div", {
                    className: "lw_th manage"
                }, m("common.lbl.manage")))), l.a.createElement("div", {
                    className: "lw_table_scroll"
                }, s.a.isEmpty(a) || 0 === (null === (t = a.results) || void 0 === t ? void 0 : t.length) ? l.a.createElement(v.h, {
                    icon: "data",
                    title: m("chartvisibility.emptytxt.tit", {
                        memberEntity: m("serviceauth.emptp.tabtit")
                    }),
                    desc: m("chartvisibility.emptytxt.desc.emptp")
                }) : l.a.createElement("div", {
                    className: "lw_table tb_security_cols tb_limit_employment"
                }, a.results.map((function(e) {
                    return l.a.createElement(j, {
                        key: "security_org_employment_type_".concat(e.id),
                        isSelected: !!r.selectedIds.find((function(t) {
                            return t === e.id
                        })),
                        info: e,
                        handleDeleteByInfos: n,
                        handleModifyByInfos: c,
                        unselect: r.unselect
                    })
                })))), l.a.createElement("div", {
                    className: "selected_list_box"
                }, l.a.createElement("div", {
                    className: "count"
                }, l.a.createElement("span", null, m("common.selected.count", {
                    N: r.selectedIds.length
                })), l.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: function() {
                        return r.unselectAll()
                    }
                }, l.a.createElement("i", {
                    className: "blind"
                }, m("home.blind.cancel.selectall.btn")))), l.a.createElement("ul", {
                    className: "selected_list"
                }, r.selectedItems.map((function(e) {
                    return l.a.createElement(O, {
                        key: "employment_select_box_".concat(e.id),
                        name: e.name,
                        id: e.id,
                        handleUnSelect: function(e) {
                            return r.unselect(e)
                        }
                    })
                })))))))
            }

            function j(e) {
                var t = e.info,
                    a = e.isSelected,
                    n = e.handleDeleteByInfos,
                    c = e.handleModifyByInfos,
                    r = e.unselect,
                    s = Object(o.a)().t;
                return l.a.createElement("div", {
                    className: i()("lw_tr", {
                        selected: a
                    })
                }, l.a.createElement("div", {
                    className: "lw_td chk"
                }, l.a.createElement(p.b, {
                    id: t.id,
                    item: t
                })), l.a.createElement("div", {
                    className: "lw_td employment_type"
                }, l.a.createElement("strong", {
                    className: "name"
                }, t.name)), l.a.createElement("div", {
                    className: "lw_td team_limit"
                }, l.a.createElement("strong", {
                    className: "title"
                }, s("chartvisibility.visibility.lbl")), l.a.createElement("span", {
                    className: "status"
                }, Object(E.i)(t.accessLimitType))), l.a.createElement("div", {
                    className: "lw_td manage"
                }, l.a.createElement("div", {
                    className: "task"
                }, l.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        return c([t])
                    }
                }, s("common.modify")), l.a.createElement("span", {
                    className: "bar"
                }), l.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        return n([t], (function() {
                            return r(t.id)
                        }))
                    }
                }, s("common.delete")))))
            }
            g.propTypes = {
                data: N.a.object.isRequired,
                handleDeleteByInfos: N.a.func.isRequired,
                handleModifyByInfos: N.a.func.isRequired,
                userSelection: N.a.object.isRequired
            }, j.propTypes = {
                info: N.a.object.isRequired,
                isSelected: N.a.bool.isRequired,
                handleDeleteByInfos: N.a.func.isRequired,
                handleModifyByInfos: N.a.func.isRequired,
                unselect: N.a.func.isRequired
            };
            var w = function(e) {
                return e.preventDefault()
            };

            function O(e) {
                var t = e.name,
                    a = e.id,
                    n = e.handleUnSelect,
                    c = e.className,
                    r = void 0 === c ? "" : c,
                    s = Object(o.a)().t;
                return l.a.createElement("li", null, l.a.createElement("a", {
                    href: "#",
                    className: i()("item", r),
                    onClick: w
                }, t), l.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        return n(a)
                    }
                }, s("common.delete")))
            }

            function I(e) {
                return function(e) {
                    if (Array.isArray(e)) return C(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || k(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, l, c, i, r = [],
                            s = !0,
                            o = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = c.call(a)).done) && (r.push(n.value), r.length !== t); s = !0);
                        } catch (e) {
                            o = !0, l = e
                        } finally {
                            try {
                                if (!s && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (o) throw l
                            }
                        }
                        return r
                    }
                }(e, t) || k(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                if (e) {
                    if ("string" == typeof e) return C(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? C(e, t) : void 0
                }
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            O.propTypes = {
                name: N.a.string.isRequired,
                id: N.a.number.isRequired,
                handleUnSelect: N.a.func.isRequired,
                className: N.a.string
            };
            var q = E.e.EMPLOYMENT_TYPE;

            function A() {
                var e, t = Object(o.a)().t,
                    a = S(Object(n.useState)(1), 2),
                    c = a[0],
                    r = a[1],
                    v = Object(d.c)(),
                    _ = Object(u.a)(Object(E.g)(q, c), E.j),
                    N = _.data,
                    j = _.reloadData,
                    w = Object(p.d)({
                        multiple: !0
                    }),
                    O = Object(E.k)().isFreePlan,
                    k = S(Object(n.useState)(!1), 2),
                    C = k[0],
                    A = k[1],
                    B = S(Object(n.useState)([]), 2),
                    R = B[0],
                    T = B[1];
                Object(n.useEffect)((function() {
                    s.a.isEmpty(N) || j(Object(E.g)(q, c), E.j)
                }), [c]);
                return l.a.createElement(f.c, {
                    breadcrumbs: [{
                        label: t("gnb.security")
                    }],
                    banners: I(O("organization") ? [m.b.BLOCK_FREE_PLAN] : [])
                }, l.a.createElement(f.b, {
                    className: "security fix_layout",
                    tabClassName: i()({
                        ui_freeplus: O("organization")
                    }),
                    bodyClassName: i()({
                        ui_freeplus: O("organization")
                    }),
                    title: t("chartvisibility.pgtit"),
                    guide: "/adm-secorgchart-qm",
                    tabs: h.a,
                    tab: "".concat(E.f, "/user-type"),
                    titleTask: Object(E.a)({
                        reloadData: j
                    })
                }, l.a.createElement(g, {
                    data: N || {},
                    handleDeleteByInfos: function(e, a) {
                        Object(b.c)({
                            title: t("chartvisibility.alert.confirmdelete.tit"),
                            description: t("chartvisibility.alert.confirmdelete.desc", {
                                N: Object(E.h)(q)
                            }),
                            onCancel: b.c.close,
                            onConfirm: function() {
                                v.delete(Object(E.g)(q), {
                                    data: e.map((function(e) {
                                        return e.id
                                    }))
                                }).then((function() {
                                    return j()
                                })), b.c.close(), a && a()
                            }
                        })
                    },
                    handleModifyByInfos: function(e) {
                        T(e);
                        var a = e.map((function(e) {
                            return e.accessLimitType
                        })).reduce((function(e, t) {
                            return e.add(t)
                        }), new Set);
                        e.length > 1 && (1 === a.size && a.keys().next().value === E.d.SELECTED || a.size > 1) ? Object(b.c)({
                            title: t("chartvisibility.alert.different.tit"),
                            description: t("chartvisibility.alert.different.desc", {
                                memberEntity: Object(E.h)(q)
                            }),
                            onCancel: b.c.close,
                            onConfirm: function() {
                                A(!0), b.c.close()
                            }
                        }) : A(!0)
                    },
                    userSelection: w
                }), (null == N || null === (e = N.results) || void 0 === e ? void 0 : e.length) > 0 ? l.a.createElement(y.c, {
                    itemTotal: (null == N ? void 0 : N.totalCount) || 0,
                    itemMaxCountPerPage: E.c,
                    page: c,
                    onChangePage: r
                }) : null, C ? l.a.createElement(E.b, {
                    onCancel: function() {
                        return A(!1)
                    },
                    onSave: function() {
                        w.unselectAll(), j()
                    },
                    infos: R,
                    targetType: q,
                    isModify: !0
                }) : null))
            }
        }
    }
]);
//# sourceMappingURL=1340.e74a55a1402eb97280fd.js.map