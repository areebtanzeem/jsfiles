(window.webpackJsonp = window.webpackJsonp || []).push([
    [1341], {
        2654: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return B
            }));
            var n = a(0),
                l = a.n(n),
                c = a(21),
                r = a.n(c),
                i = a(7),
                s = a.n(i),
                o = a(139),
                m = a(1699),
                u = a(1712),
                d = a(1696),
                b = a(44),
                f = a(1693),
                y = a(1727),
                E = a(1706),
                v = a(2012),
                p = a(2154),
                h = a(214),
                _ = a(12),
                N = a.n(_),
                g = a(1692),
                j = a(1703);

            function w(e) {
                var t, a = e.data,
                    n = e.handleDeleteByInfos,
                    c = e.handleModifyByInfos,
                    i = e.userSelection,
                    m = Object(o.a)().t;
                return l.a.createElement(E.a.Provider, {
                    value: i
                }, l.a.createElement("div", {
                    className: "security_view"
                }, l.a.createElement("div", {
                    className: r()("tb_wrap", {
                        edit_mode: !s.a.isEmpty(i.selectedItems)
                    })
                }, l.a.createElement("div", {
                    className: "tb_edit_area"
                }, l.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return c(i.selectedItems)
                    }
                }, m("common.modify")), l.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        return n(i.selectedItems, i.unselectAll)
                    }
                }, m("common.delete"))), l.a.createElement("div", {
                    className: "tb_info_area"
                }, l.a.createElement("span", {
                    className: "chk"
                }, l.a.createElement(E.c, {
                    className: "lw_checkbox",
                    id: "chk_all"
                }), l.a.createElement("label", {
                    htmlFor: "chk_all"
                }, l.a.createElement("i", {
                    className: "blind"
                }, m("form.template.blind.selectall")))), l.a.createElement("span", {
                    className: "text"
                }, m("chartvisibility.mmbrlist.lbl"), l.a.createElement("em", {
                    className: "count"
                }, a.totalCount || 0))), l.a.createElement("div", {
                    className: "lw_table tb_security_cols_head tb_limit_member"
                }, l.a.createElement("div", {
                    className: "lw_tr thead"
                }, l.a.createElement("div", {
                    className: "lw_th chk"
                }, l.a.createElement(E.c, null)), l.a.createElement("div", {
                    className: "lw_th profile"
                }, l.a.createElement("i", {
                    className: "blind"
                }, m("common.profile"))), l.a.createElement("div", {
                    className: "lw_th user"
                }, m("chartvisibility.name.lbl")), l.a.createElement("div", {
                    className: "lw_th team_limit"
                }, m("chartvisibility.visibility.lbl")), l.a.createElement("div", {
                    className: "lw_th manage"
                }, m("common.lbl.manage")))), l.a.createElement("div", {
                    className: "lw_table_scroll"
                }, s.a.isEmpty(a) || 0 === (null === (t = a.results) || void 0 === t ? void 0 : t.length) ? l.a.createElement(h.h, {
                    icon: "data",
                    title: m("chartvisibility.emptytxt.tit", {
                        memberEntity: m("serviceauth.mmbr.tabtit")
                    }),
                    desc: m("chartvisibility.emptytxt.desc.mmbr")
                }) : l.a.createElement("div", {
                    className: "lw_table tb_security_cols tb_limit_member"
                }, a.results.map((function(e) {
                    return l.a.createElement(O, {
                        key: "security_org_member_".concat(e.id),
                        isSelected: !!i.selectedIds.find((function(t) {
                            return t === e.id
                        })),
                        info: e,
                        handleDeleteByInfos: n,
                        handleModifyByInfos: c,
                        unselect: i.unselect
                    })
                })))), l.a.createElement("div", {
                    className: "selected_list_box"
                }, l.a.createElement("div", {
                    className: "count"
                }, l.a.createElement("span", null, m("common.selected.count", {
                    N: i.selectedIds.length
                })), l.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: function() {
                        return i.unselectAll()
                    }
                }, l.a.createElement("i", {
                    className: "blind"
                }, m("org.blind.cancelallselect.btn")))), l.a.createElement("ul", {
                    className: "selected_list"
                }, i.selectedItems.map((function(e) {
                    return l.a.createElement(k, {
                        key: "member_select_box_".concat(e.id),
                        memeberName: e.name,
                        id: e.id,
                        handleUnSelect: function(e) {
                            return i.unselect(e)
                        }
                    })
                })))))))
            }

            function O(e) {
                var t = e.info,
                    a = e.isSelected,
                    n = e.handleDeleteByInfos,
                    c = e.handleModifyByInfos,
                    i = e.unselect,
                    s = Object(o.a)().t,
                    m = Object(j.e)((function() {
                        return l.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return u()
                            }
                        }, s("common.close"))
                    })),
                    u = function() {
                        m.close()
                    },
                    d = 500 === t.userStatus;
                return l.a.createElement("div", {
                    className: r()("lw_tr", {
                        selected: a,
                        removed: d
                    })
                }, l.a.createElement("div", {
                    className: "lw_td chk"
                }, l.a.createElement(E.b, {
                    id: t.id,
                    item: t
                })), l.a.createElement("div", {
                    className: "lw_td profile"
                }, l.a.createElement("span", {
                    className: "thumb_cover"
                }, l.a.createElement("img", {
                    src: t.photoUrl,
                    alt: s("common.profile")
                }))), l.a.createElement("div", {
                    className: "lw_td user"
                }, l.a.createElement("strong", {
                    className: "name",
                    onClick: function() {
                        return m.open({
                            id: t.id
                        })
                    }
                }, t.name, d && l.a.createElement("span", {
                    className: "label_remove"
                }, "(", l.a.createElement(g.a, {
                    i18nKey: "common.mmbr.remove"
                }), ")")), l.a.createElement("span", {
                    className: "team_name"
                }, t.orgUnitName || "")), l.a.createElement("div", {
                    className: "lw_td team_limit"
                }, l.a.createElement("strong", {
                    className: "title"
                }, s("chartvisibility.visibility.lbl")), l.a.createElement("span", {
                    className: "status"
                }, Object(v.i)(t.accessLimitType))), l.a.createElement("div", {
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
                            return i(t.id)
                        }))
                    }
                }, s("common.delete")))))
            }
            w.propTypes = {
                data: N.a.object.isRequired,
                handleDeleteByInfos: N.a.func.isRequired,
                handleModifyByInfos: N.a.func.isRequired,
                userSelection: N.a.object.isRequired
            }, O.propTypes = {
                info: N.a.object.isRequired,
                isSelected: N.a.bool.isRequired,
                handleDeleteByInfos: N.a.func.isRequired,
                handleModifyByInfos: N.a.func.isRequired,
                unselect: N.a.func.isRequired
            };
            var S = function(e) {
                return e.preventDefault()
            };

            function k(e) {
                var t = e.memeberName,
                    a = e.id,
                    n = e.handleUnSelect,
                    c = e.className,
                    i = void 0 === c ? "" : c,
                    s = Object(o.a)().t;
                return l.a.createElement("li", null, l.a.createElement("a", {
                    href: "#",
                    className: r()("item", i),
                    onClick: S
                }, t), l.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        return n(a)
                    }
                }, s("common.delete")))
            }

            function C(e) {
                return function(e) {
                    if (Array.isArray(e)) return q(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || R(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, l, c, r, i = [],
                            s = !0,
                            o = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = c.call(a)).done) && (i.push(n.value), i.length !== t); s = !0);
                        } catch (e) {
                            o = !0, l = e
                        } finally {
                            try {
                                if (!s && null != a.return && (r = a.return(), Object(r) !== r)) return
                            } finally {
                                if (o) throw l
                            }
                        }
                        return i
                    }
                }(e, t) || R(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function R(e, t) {
                if (e) {
                    if ("string" == typeof e) return q(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? q(e, t) : void 0
                }
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            k.propTypes = {
                memeberName: N.a.string.isRequired,
                id: N.a.number.isRequired,
                handleUnSelect: N.a.func.isRequired,
                className: N.a.string
            };
            var A = v.e.USER;

            function B() {
                var e, t = Object(o.a)().t,
                    a = I(Object(n.useState)(1), 2),
                    c = a[0],
                    i = a[1],
                    h = Object(d.c)(),
                    _ = Object(u.a)(Object(v.g)(A, c), v.j),
                    N = _.data,
                    g = _.reloadData,
                    j = Object(E.d)({
                        multiple: !0
                    }),
                    O = Object(v.k)().isFreePlan,
                    S = I(Object(n.useState)(!1), 2),
                    k = S[0],
                    R = S[1],
                    q = I(Object(n.useState)([]), 2),
                    B = q[0],
                    T = q[1];
                Object(n.useEffect)((function() {
                    s.a.isEmpty(N) || g(Object(v.g)(A, c), v.j)
                }), [c]);
                return l.a.createElement(f.c, {
                    breadcrumbs: [{
                        label: t("gnb.security")
                    }],
                    banners: C(O("organization") ? [m.b.BLOCK_FREE_PLAN] : [])
                }, l.a.createElement(f.b, {
                    className: "security fix_layout",
                    tabClassName: r()({
                        ui_freeplus: O("organization")
                    }),
                    bodyClassName: r()({
                        ui_freeplus: O("organization")
                    }),
                    title: t("chartvisibility.pgtit"),
                    guide: "/adm-secorgchart-qm",
                    tabs: p.a,
                    tab: "".concat(v.f, "/member"),
                    titleTask: Object(v.a)({
                        reloadData: g
                    })
                }, l.a.createElement(w, {
                    data: N || {},
                    handleDeleteByInfos: function(e, a) {
                        Object(b.c)({
                            title: t("chartvisibility.alert.confirmdelete.tit"),
                            description: t("chartvisibility.alert.confirmdelete.desc", {
                                N: Object(v.h)(A)
                            }),
                            onCancel: b.c.close,
                            onConfirm: function() {
                                h.delete(Object(v.g)(A), {
                                    data: e.map((function(e) {
                                        return e.id
                                    }))
                                }).then((function() {
                                    return g()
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
                        e.length > 1 && (1 === a.size && a.keys().next().value === v.d.SELECTED || a.size > 1) ? Object(b.c)({
                            title: t("chartvisibility.alert.different.tit"),
                            description: t("chartvisibility.alert.different.desc", {
                                memberEntity: Object(v.h)(A)
                            }),
                            onCancel: b.c.close,
                            onConfirm: function() {
                                R(!0), b.c.close()
                            }
                        }) : R(!0)
                    },
                    userSelection: j
                }), (null == N || null === (e = N.results) || void 0 === e ? void 0 : e.length) > 0 ? l.a.createElement(y.c, {
                    itemTotal: (null == N ? void 0 : N.totalCount) || 0,
                    itemMaxCountPerPage: v.c,
                    page: c,
                    onChangePage: i
                }) : null, k ? l.a.createElement(v.b, {
                    onCancel: function() {
                        return R(!1)
                    },
                    onSave: function() {
                        j.unselectAll(), g()
                    },
                    infos: B,
                    targetType: A,
                    isModify: !0
                }) : null))
            }
        }
    }
]);
//# sourceMappingURL=1341.412acfd0720a40ea37c2.js.map