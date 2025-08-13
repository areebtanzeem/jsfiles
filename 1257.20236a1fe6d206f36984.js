(window.webpackJsonp = window.webpackJsonp || []).push([
    [1257], {
        1926: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return L
            })), n.d(t, "c", (function() {
                return w
            })), n.d(t, "b", (function() {
                return N
            }));
            var a = n(0),
                r = n.n(a),
                c = n(1692),
                l = function(e) {
                    var t = e.onClickTask,
                        n = e.taskLabel;
                    return r.a.createElement("div", {
                        className: "editing_bar",
                        style: {
                            display: "block"
                        }
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return t()
                        }
                    }, n || r.a.createElement(c.a, {
                        i18nKey: "common.delete"
                    })))
                },
                o = n(139),
                i = n(1706),
                s = function(e) {
                    var t = e.name,
                        n = e.count,
                        a = e.showCount,
                        c = e.onClickTask,
                        l = e.onClickPrevious,
                        i = Object(o.a)().t;
                    return r.a.createElement("div", {
                        className: "search_result_head"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: l
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, i("mmbr.search.plhd"))), r.a.createElement("span", {
                        className: "keyword_cover"
                    }, r.a.createElement("span", {
                        className: "keyword"
                    }, t)), r.a.createElement("em", {
                        className: "cnt"
                    }, a && n), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search",
                        onClick: c
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, i("mmbr.search.plhd"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_search_reset",
                        onClick: l
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, i("form.formlist.lbl.previous")))))
                },
                u = function(e) {
                    var t = e.name,
                        n = e.children,
                        a = e.count,
                        c = e.showCount,
                        l = e.onClickTask,
                        s = e.renderTasks,
                        u = void 0 === s ? function() {} : s,
                        m = Object(o.a)().t;
                    return r.a.createElement("div", {
                        className: "list_head"
                    }, r.a.createElement("h1", null, r.a.createElement("span", {
                        className: "chk"
                    }, r.a.createElement(i.c, {
                        className: "lw_checkbox",
                        labelStyle: {
                            verticalAlign: "middle"
                        }
                    })), r.a.createElement("span", {
                        className: "group_name"
                    }, t), r.a.createElement("em", {
                        className: "cnt"
                    }, c && a), n), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search",
                        onClick: l
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, m("mmbr.search.plhd"))), u()))
                },
                m = function(e) {
                    var t = e.isSearched,
                        n = e.name,
                        a = e.count,
                        c = e.children,
                        l = e.onClickSearch,
                        o = e.onClickRemoveSearch,
                        i = e.renderTasks,
                        m = void 0 === i ? function() {
                            return null
                        } : i,
                        d = e.showCount;
                    return r.a.createElement("div", {
                        className: "fix_head memlist_head"
                    }, t ? r.a.createElement(s, {
                        name: n,
                        count: a,
                        onClickTask: l,
                        showCount: d,
                        onClickPrevious: o
                    }) : r.a.createElement(u, {
                        name: n,
                        count: a,
                        showCount: d,
                        onClickTask: l,
                        renderTasks: m
                    }, c))
                },
                d = n(21),
                f = n.n(d),
                b = n(1719),
                v = n(142),
                h = n(15);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return E(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? E(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var y = function(e) {
                    var t = e.onSubmit,
                        n = e.onCancel,
                        c = e.usePhoto,
                        l = void 0 === c || c,
                        i = Object(o.a)().t,
                        s = Object(h.e)().ui.view,
                        u = p(Object(a.useState)(!0), 2),
                        m = u[0],
                        d = u[1],
                        E = Object(v.d)((function() {
                            n()
                        }), []),
                        y = Object(a.useRef)();
                    return r.a.createElement("div", {
                        className: "search_cover"
                    }, r.a.createElement("span", {
                        className: f()("lw_search", {
                            focus: m
                        }),
                        ref: E
                    }, r.a.createElement("label", {
                        htmlFor: "search_input",
                        className: "blind"
                    }, i("mmbr.search.plhd")), r.a.createElement(b.f, {
                        id: "search_security_group_member",
                        name: "keyword",
                        inputRef: function(e) {
                            e && !y.current && (e.focus(), y.current = !0)
                        },
                        onChange: function() {},
                        onFocus: function() {
                            d(!0)
                        },
                        onBlur: function() {
                            d(!1)
                        },
                        onMouseDownItem: function(e) {
                            t(e)
                        },
                        getValueFromItem: function(e) {
                            return e
                        },
                        placeholder: i("mmbr.search.plhd"),
                        usePhoto: l
                    })), r.a.createElement("button", {
                        type: "button",
                        className: f()("btn_back", {
                            blind: s !== h.d.SMALL
                        }),
                        onClick: n
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, i("org.blind.goback.btn"))))
                },
                k = n(28),
                _ = n(1703),
                w = function(e) {
                    var t = e.usePhoto,
                        n = void 0 === t || t,
                        a = e.item,
                        l = e.children,
                        s = Object(o.a)().t,
                        u = Object(_.e)((function() {
                            return r.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return u.close()
                                }
                            }, s("common.close"))
                        }));
                    return r.a.createElement("div", {
                        className: f()("lw_tr", {
                            removed: a.remove
                        })
                    }, r.a.createElement("div", {
                        className: "lw_td check"
                    }, r.a.createElement(i.b, {
                        className: "lw_checkbox",
                        id: "".concat(a.id),
                        item: a,
                        disabled: a.disabled
                    })), n && r.a.createElement("div", {
                        className: "lw_td profile"
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: a.img || k.d,
                        alt: s("profile.picture")
                    }))), r.a.createElement("div", {
                        className: "lw_td user_name",
                        onClick: function() {
                            u.open({
                                id: a.userId || a.id
                            })
                        }
                    }, r.a.createElement("span", {
                        className: "name_cover"
                    }, r.a.createElement("span", {
                        className: "name"
                    }, a.name), r.a.createElement("span", {
                        className: "name_en"
                    }, a.i18nName), a.remove && r.a.createElement("span", {
                        className: "label_remove"
                    }, "(", r.a.createElement(c.a, {
                        i18nKey: "common.mmbr.remove"
                    }), ")")), r.a.createElement("span", {
                        className: "email"
                    }, a.email)), l)
                },
                N = function(e) {
                    var t = e.children,
                        n = e.usePhoto,
                        a = void 0 === n || n;
                    return r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist_head"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th check"
                    }, r.a.createElement(i.c, {
                        className: "lw_checkbox"
                    })), a && r.a.createElement("div", {
                        className: "lw_th profile"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, r.a.createElement(c.a, {
                        i18nKey: "profile.picture"
                    }))), r.a.createElement("div", {
                        className: "lw_th user_name"
                    }, r.a.createElement(c.a, {
                        i18nKey: "common.name"
                    })), t))
                },
                g = function(e) {
                    var t = e.children;
                    return r.a.createElement("div", {
                        className: "lw_tr empty"
                    }, r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("p", {
                        className: "msg"
                    }, t)))
                },
                C = function() {
                    return r.a.createElement(N, null, r.a.createElement("div", {
                        className: "lw_th title"
                    }, r.a.createElement(c.a, {
                        i18nKey: "audit.mon.exc.mmbr.orgposition.lbl"
                    })), r.a.createElement("div", {
                        className: "lw_th manage"
                    }, r.a.createElement(c.a, {
                        i18nKey: "common.lbl.manage"
                    })))
                },
                x = function(e) {
                    var t = e.members,
                        n = e.onClickTask,
                        a = void 0 === n ? function() {} : n,
                        l = e.usePhoto;
                    return r.a.createElement("div", {
                        className: "fix_body"
                    }, r.a.createElement(C, null), r.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, t.map((function(e) {
                        return r.a.createElement(w, {
                            key: e.id,
                            item: e,
                            usePhoto: l
                        }, r.a.createElement("div", {
                            className: "lw_td title"
                        }, r.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.orgUnitName), r.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.level)), r.a.createElement("div", {
                            className: "lw_td manage"
                        }, r.a.createElement("button", {
                            type: "button",
                            className: "btn_remove",
                            onClick: function() {
                                return a(e)
                            }
                        }, r.a.createElement(c.a, {
                            i18nKey: "common.delete"
                        }))))
                    })))))
                },
                S = n(44),
                j = n(175),
                O = n(1938),
                A = function(e) {
                    var t = e.children;
                    return r.a.createElement("div", {
                        className: "fix_body"
                    }, r.a.createElement(C, null), r.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, r.a.createElement(g, null, t))))
                };

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return R(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function R(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var T = function(e, t, n, a) {
                return new(n || (n = Promise))((function(r, c) {
                    function l(e) {
                        try {
                            i(a.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function o(e) {
                        try {
                            i(a.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, o)
                    }
                    i((a = a.apply(e, t || [])).next())
                }))
            };
            var L = function(e) {
                var t = e.max,
                    n = e.headerName,
                    c = e.headerChildren,
                    s = e.headerTotalCount,
                    u = e.showTotalCount,
                    d = void 0 === u || u,
                    f = e.namespace,
                    b = e.requestMembersFlag,
                    v = void 0 === b ? 0 : b,
                    h = e.unselectAllOnRequest,
                    p = void 0 !== h && h,
                    E = e.usePhoto,
                    k = void 0 === E || E,
                    _ = e.requestSearch,
                    w = e.requestMembers,
                    N = e.onClickTask,
                    g = e.afterOnClickTask,
                    C = void 0 === g ? function() {} : g,
                    R = e.onSearched,
                    L = void 0 === R ? function() {} : R,
                    P = e.onSelectItems,
                    M = void 0 === P ? function() {} : P,
                    F = e.renderHeaderTasks,
                    K = e.renderMemberList,
                    q = void 0 === K ? function(e) {
                        var t = e.members,
                            n = e.onClickTask,
                            a = e.usePhoto;
                        return r.a.createElement(x, {
                            members: t,
                            onClickTask: n,
                            usePhoto: a
                        })
                    } : K,
                    U = e.renderEmptyList,
                    W = void 0 === U ? function() {
                        return r.a.createElement(A, null)
                    } : U,
                    D = Object(o.a)().t,
                    $ = I(Object(a.useState)(), 2),
                    B = $[0],
                    H = $[1],
                    J = Object(i.d)({
                        multiple: !0,
                        namespace: f
                    });
                Object(a.useEffect)((function() {
                    if (M(J.selectedItems), void 0 !== t) {
                        var e = J.selectedIds.length;
                        0 === e || e <= t || (Object(S.c)({
                            type: "alert",
                            title: D("userselection.alert.max.nonepeople", {
                                max: t
                            }),
                            description: D("userselection.alert.max.nonepeople_desc", {
                                max: t
                            }),
                            onConfirm: S.c.close
                        }), J.selectedIds.slice(t).forEach(J.unselect))
                    }
                }), [J.selectedIds]);
                var G = J.hasSelected,
                    V = J.selectedItems,
                    z = function() {
                        var e = I(Object(a.useState)(!1), 2),
                            t = e[0],
                            n = e[1],
                            r = I(Object(a.useState)(), 2);
                        return {
                            isSearchMode: t,
                            setIsSearchMode: n,
                            searchItem: r[0],
                            setSearchItem: r[1]
                        }
                    }(),
                    Q = z.isSearchMode,
                    X = z.searchItem,
                    Y = z.setSearchItem,
                    Z = z.setIsSearchMode,
                    ee = I(Object(a.useState)(), 2),
                    te = ee[0],
                    ne = ee[1],
                    ae = Object(a.useRef)({
                        memberListLength: 0,
                        totalCount: void 0,
                        isFull: !0
                    }),
                    re = function(e) {
                        if (Array.isArray(e)) H(e), ne(void 0), ae.current = {
                            memberListLength: e.length,
                            totalCount: void 0,
                            isFull: !0
                        };
                        else {
                            var t = e;
                            H(t.memberList), ne(t.totalCount), ae.current = {
                                memberListLength: t.memberList.length,
                                totalCount: t.totalCount,
                                isFull: "boolean" == typeof t.isFull ? t.isFull : t.totalCount >= t.memberList.length || !0
                            }
                        }
                    },
                    ce = I(Object(a.useState)(!0), 2),
                    le = ce[0],
                    oe = ce[1],
                    ie = I(Object(a.useState)(), 2),
                    se = ie[0],
                    ue = ie[1],
                    me = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : X;
                        return p && J.unselectAll(), j.a.show(), oe(!0), _(e).then((function(e) {
                            re(e)
                        })).catch((function(e) {
                            console.log(e), ue(e)
                        })).finally((function() {
                            L(!0), oe(!1), j.a.hide()
                        }))
                    },
                    de = function() {
                        return p && J.unselectAll(), j.a.show(), oe(!0), w().then(re).catch((function(e) {
                            console.log(e), ue(e)
                        })).finally((function() {
                            L(!1), oe(!1), j.a.hide()
                        }))
                    };
                Object(a.useEffect)((function() {
                    Y(void 0), de()
                }), [v]);
                var fe = function(e) {
                        return T(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n, a, r;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return n = !!X, a = e ? [e] : V, r = !0, t.prev = 3, t.next = 6, N(a).then((function(e) {
                                            return T(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                return regeneratorRuntime.wrap((function(t) {
                                                    for (;;) switch (t.prev = t.next) {
                                                        case 0:
                                                            if (!(r = !(!e && void 0 !== e))) {
                                                                t.next = 5;
                                                                break
                                                            }
                                                            if (!n) {
                                                                t.next = 4;
                                                                break
                                                            }
                                                            return t.abrupt("return", me());
                                                        case 4:
                                                            return t.abrupt("return", de());
                                                        case 5:
                                                        case "end":
                                                            return t.stop()
                                                    }
                                                }), t)
                                            })))
                                        })).then((function() {
                                            r && (J.unselectAll(), C())
                                        }));
                                    case 6:
                                        return t.abrupt("return", t.sent);
                                    case 9:
                                        t.prev = 9, t.t0 = t.catch(3), console.warn(t.t0);
                                    case 12:
                                    case "end":
                                        return t.stop()
                                }
                            }), t, null, [
                                [3, 9]
                            ])
                        })))
                    },
                    be = !!X;
                return Object(a.useEffect)((function() {
                    ne(s)
                }), [s]), r.a.createElement(i.a.Provider, {
                    value: J
                }, !G && Q && r.a.createElement(y, {
                    onSubmit: function(e) {
                        Y(e), me(e).finally((function() {
                            Z(!1)
                        }))
                    },
                    onCancel: function() {
                        Z(!1)
                    },
                    usePhoto: k
                }), G && r.a.createElement(l, {
                    onClickTask: fe
                }), r.a.createElement(m, {
                    isSearched: !!X,
                    name: (null == X ? void 0 : X.name) || n,
                    count: "number" == typeof te ? te : (null == B ? void 0 : B.length) || 0,
                    showCount: !!d && !le,
                    onClickSearch: function() {
                        J.unselectAll(), Z(!0)
                    },
                    onClickRemoveSearch: function() {
                        Y(void 0), de()
                    },
                    renderTasks: F
                }, c), !le && (B && B.length ? q({
                    onClickTask: fe,
                    members: B,
                    usePhoto: k,
                    error: se,
                    isSearched: be
                }) : W({
                    isSearched: be,
                    error: se
                })), G && r.a.createElement(O.a, {
                    selection: J
                }))
            }
        },
        1938: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(139);
            t.a = function(e) {
                var t = e.selection,
                    n = Object(c.a)().t;
                return r.a.createElement("div", {
                    className: "selected_list_box",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("div", {
                    className: "count"
                }, r.a.createElement("span", null, n("bot.common.set.btn"), " ", t.selectedIds.length), r.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: function() {
                        t.unselectAll()
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, n("common.cancelselectall")))), r.a.createElement("ul", {
                    className: "selected_list"
                }, t.selectedItems.map((function(e) {
                    var a = "".concat(e.id);
                    return r.a.createElement("li", {
                        key: a
                    }, r.a.createElement("a", {
                        className: "item"
                    }, e.name), r.a.createElement("button", {
                        className: "btn_delete",
                        type: "button",
                        onClick: function() {
                            t.unselect(a)
                        }
                    }, n("common.delete")))
                }))))
            }
        },
        2664: function(e, t, n) {
            "use strict";
            n.r(t);
            var a = n(0),
                r = n.n(a),
                c = n(10),
                l = n(139),
                o = n(143),
                i = n(1728),
                s = n(1715),
                u = n(1703),
                m = n(44),
                d = n(1926),
                f = n(1693),
                b = n(1697),
                v = n(1698),
                h = n(214),
                p = n(1692),
                E = n(6),
                y = n(84),
                k = function(e) {
                    var t = e.isSearch,
                        n = e.onClickAddUser;
                    return r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, r.a.createElement("div", {
                        className: "lw_tr empty"
                    }, r.a.createElement("div", {
                        className: "lw_td"
                    }, t ? r.a.createElement(h.h, {
                        icon: "search",
                        desc: r.a.createElement(p.a, {
                            i18nKey: "mmbr.list.emptytxt.search"
                        })
                    }) : r.a.createElement(h.h, {
                        icon: "data",
                        title: r.a.createElement(p.a, {
                            i18nKey: "audit.mon.exc.nommbr.title"
                        }),
                        desc: r.a.createElement(p.a, {
                            i18nKey: "audit.mon.exc.nommbr.desc2",
                            components: [r.a.createElement(y.a, {
                                key: "0",
                                href: "".concat(E.a.GUIDE_DOCS_URL, "/adm-mtrex-detail")
                            })]
                        })
                    }, r.a.createElement(h.d, {
                        onClick: n,
                        label: r.a.createElement(p.a, {
                            i18nKey: "audit.mon.exc.addmmbr.btn"
                        })
                    })))))
                };

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? w(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var N = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function l(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                g = function(e) {
                    return e.map((function(e) {
                        return Object.assign(Object.assign({}, e), {
                            name: e.retired ? "".concat(e.name, " (").concat(c.a.t("audit.mon.exc.mmbr.removed"), ")") : e.name
                        })
                    }))
                },
                C = function() {
                    var e = _(Object(a.useState)(0), 2),
                        t = e[0],
                        n = e[1],
                        c = _(Object(a.useState)(0), 2),
                        s = c[0],
                        h = c[1],
                        p = Object(l.a)().t,
                        E = Object(u.g)((function(e) {
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    return N(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (!e.hasSelected) {
                                                        t.next = 3;
                                                        break
                                                    }
                                                    return t.next = 3, Object(v.a)();
                                                case 3:
                                                    E.close();
                                                case 4:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }
                            }, p("common.cancel")), r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    return y(e.selectedItems)
                                }
                            }, p("common.confirm")))
                        }), {
                            max: 200
                        }),
                        y = function(e) {
                            return N(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, t.next = 3, i.i.postWhitelist(e);
                                        case 3:
                                            Object(b.a)(p("audit.mon.exc.addmmbr.toast")), E.close(), n((function(e) {
                                                return e + 1
                                            })), t.next = 11;
                                            break;
                                        case 8:
                                            t.prev = 8, t.t0 = t.catch(0), console.warn(t.t0);
                                        case 11:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, 8]
                                ])
                            })))
                        },
                        w = function() {
                            return N(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!(s >= 200)) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return", Object(m.a)(p("audit.mon.exc.addmmbr.alert")));
                                        case 2:
                                            E.open();
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return r.a.createElement(f.c, {
                        breadcrumbs: [{
                            label: p("audit.mon.lbl.monitoring")
                        }]
                    }, r.a.createElement(f.b, {
                        className: "monitoring fix_layout",
                        title: p("audit.mon.exc.contHeader.title"),
                        warnningRibbon: p("audit.policy.guidemessage"),
                        guide: "/adm-mtrex-qm",
                        task: r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            onClick: w
                        }, p("audit.mon.exc.addmmbr.btn"))
                    }, r.a.createElement("section", {
                        className: "fix_contents member_list"
                    }, r.a.createElement(d.a, {
                        headerName: p("audit.mon.exc.monExc.lbl"),
                        namespace: "monitoring_whitelist",
                        renderEmptyList: function(e) {
                            return r.a.createElement(k, {
                                isSearch: e.isSearched,
                                onClickAddUser: w
                            })
                        },
                        requestMembers: function() {
                            return N(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, i.i.getWhitelist();
                                        case 2:
                                            return t = e.sent, n = t.users, h(n.length), e.abrupt("return", g(n));
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        requestSearch: function(e) {
                            return N(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, i.i.getWhitelistById(e.id);
                                        case 2:
                                            return n = t.sent, a = n.users, t.abrupt("return", g(a));
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        onClickTask: function(e) {
                            return N(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, o.b.checkSessionId();
                                        case 2:
                                            return t.prev = 2, t.next = 5, Object(m.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: p("audit.mon.exc.mmbr.remove.alert.title"),
                                                    description: p("audit.mon.exc.mmbr.remove.alert.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 5:
                                            return t.next = 7, i.i.deleteWhitelist(e.map((function(e) {
                                                return e.id
                                            })));
                                        case 7:
                                            return Object(b.a)(p("audit.mon.exc.mmbr.remove.toast")), t.abrupt("return", !0);
                                        case 11:
                                            return t.prev = 11, t.t0 = t.catch(2), console.warn(t.t0), t.abrupt("return", !1);
                                        case 15:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [2, 11]
                                ])
                            })))
                        },
                        requestMembersFlag: t
                    }))))
                };
            t.default = function() {
                return r.a.createElement(s.c, null, r.a.createElement(C, null))
            }
        }
    }
]);
//# sourceMappingURL=1257.20236a1fe6d206f36984.js.map