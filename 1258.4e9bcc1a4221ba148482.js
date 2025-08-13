(window.webpackJsonp = window.webpackJsonp || []).push([
    [1258], {
        1926: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return K
            })), n.d(t, "c", (function() {
                return _
            })), n.d(t, "b", (function() {
                return k
            }));
            var r = n(0),
                a = n.n(r),
                c = n(1692),
                o = function(e) {
                    var t = e.onClickTask,
                        n = e.taskLabel;
                    return a.a.createElement("div", {
                        className: "editing_bar",
                        style: {
                            display: "block"
                        }
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return t()
                        }
                    }, n || a.a.createElement(c.a, {
                        i18nKey: "common.delete"
                    })))
                },
                l = n(139),
                u = n(1706),
                i = function(e) {
                    var t = e.name,
                        n = e.count,
                        r = e.showCount,
                        c = e.onClickTask,
                        o = e.onClickPrevious,
                        u = Object(l.a)().t;
                    return a.a.createElement("div", {
                        className: "search_result_head"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: o
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, u("mmbr.search.plhd"))), a.a.createElement("span", {
                        className: "keyword_cover"
                    }, a.a.createElement("span", {
                        className: "keyword"
                    }, t)), a.a.createElement("em", {
                        className: "cnt"
                    }, r && n), a.a.createElement("div", {
                        className: "task_area"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_search",
                        onClick: c
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, u("mmbr.search.plhd"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_search_reset",
                        onClick: o
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, u("form.formlist.lbl.previous")))))
                },
                s = function(e) {
                    var t = e.name,
                        n = e.children,
                        r = e.count,
                        c = e.showCount,
                        o = e.onClickTask,
                        i = e.renderTasks,
                        s = void 0 === i ? function() {} : i,
                        m = Object(l.a)().t;
                    return a.a.createElement("div", {
                        className: "list_head"
                    }, a.a.createElement("h1", null, a.a.createElement("span", {
                        className: "chk"
                    }, a.a.createElement(u.c, {
                        className: "lw_checkbox",
                        labelStyle: {
                            verticalAlign: "middle"
                        }
                    })), a.a.createElement("span", {
                        className: "group_name"
                    }, t), a.a.createElement("em", {
                        className: "cnt"
                    }, c && r), n), a.a.createElement("div", {
                        className: "task_area"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_search",
                        onClick: o
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, m("mmbr.search.plhd"))), s()))
                },
                m = function(e) {
                    var t = e.isSearched,
                        n = e.name,
                        r = e.count,
                        c = e.children,
                        o = e.onClickSearch,
                        l = e.onClickRemoveSearch,
                        u = e.renderTasks,
                        m = void 0 === u ? function() {
                            return null
                        } : u,
                        d = e.showCount;
                    return a.a.createElement("div", {
                        className: "fix_head memlist_head"
                    }, t ? a.a.createElement(i, {
                        name: n,
                        count: r,
                        onClickTask: o,
                        showCount: d,
                        onClickPrevious: l
                    }) : a.a.createElement(s, {
                        name: n,
                        count: r,
                        showCount: d,
                        onClickTask: o,
                        renderTasks: m
                    }, c))
                },
                d = n(21),
                f = n.n(d),
                p = n(1719),
                b = n(142),
                v = n(15);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            u = !0,
                            i = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            i = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (i) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return h(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var E = function(e) {
                    var t = e.onSubmit,
                        n = e.onCancel,
                        c = e.usePhoto,
                        o = void 0 === c || c,
                        u = Object(l.a)().t,
                        i = Object(v.e)().ui.view,
                        s = y(Object(r.useState)(!0), 2),
                        m = s[0],
                        d = s[1],
                        h = Object(b.d)((function() {
                            n()
                        }), []),
                        E = Object(r.useRef)();
                    return a.a.createElement("div", {
                        className: "search_cover"
                    }, a.a.createElement("span", {
                        className: f()("lw_search", {
                            focus: m
                        }),
                        ref: h
                    }, a.a.createElement("label", {
                        htmlFor: "search_input",
                        className: "blind"
                    }, u("mmbr.search.plhd")), a.a.createElement(p.f, {
                        id: "search_security_group_member",
                        name: "keyword",
                        inputRef: function(e) {
                            e && !E.current && (e.focus(), E.current = !0)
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
                        placeholder: u("mmbr.search.plhd"),
                        usePhoto: o
                    })), a.a.createElement("button", {
                        type: "button",
                        className: f()("btn_back", {
                            blind: i !== v.d.SMALL
                        }),
                        onClick: n
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, u("org.blind.goback.btn"))))
                },
                g = n(28),
                w = n(1703),
                _ = function(e) {
                    var t = e.usePhoto,
                        n = void 0 === t || t,
                        r = e.item,
                        o = e.children,
                        i = Object(l.a)().t,
                        s = Object(w.e)((function() {
                            return a.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return s.close()
                                }
                            }, i("common.close"))
                        }));
                    return a.a.createElement("div", {
                        className: f()("lw_tr", {
                            removed: r.remove
                        })
                    }, a.a.createElement("div", {
                        className: "lw_td check"
                    }, a.a.createElement(u.b, {
                        className: "lw_checkbox",
                        id: "".concat(r.id),
                        item: r,
                        disabled: r.disabled
                    })), n && a.a.createElement("div", {
                        className: "lw_td profile"
                    }, a.a.createElement("span", {
                        className: "thumb_cover"
                    }, a.a.createElement("img", {
                        src: r.img || g.d,
                        alt: i("profile.picture")
                    }))), a.a.createElement("div", {
                        className: "lw_td user_name",
                        onClick: function() {
                            s.open({
                                id: r.userId || r.id
                            })
                        }
                    }, a.a.createElement("span", {
                        className: "name_cover"
                    }, a.a.createElement("span", {
                        className: "name"
                    }, r.name), a.a.createElement("span", {
                        className: "name_en"
                    }, r.i18nName), r.remove && a.a.createElement("span", {
                        className: "label_remove"
                    }, "(", a.a.createElement(c.a, {
                        i18nKey: "common.mmbr.remove"
                    }), ")")), a.a.createElement("span", {
                        className: "email"
                    }, r.email)), o)
                },
                k = function(e) {
                    var t = e.children,
                        n = e.usePhoto,
                        r = void 0 === n || n;
                    return a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist_head"
                    }, a.a.createElement("div", {
                        className: "lw_tr thead"
                    }, a.a.createElement("div", {
                        className: "lw_th check"
                    }, a.a.createElement(u.c, {
                        className: "lw_checkbox"
                    })), r && a.a.createElement("div", {
                        className: "lw_th profile"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, a.a.createElement(c.a, {
                        i18nKey: "profile.picture"
                    }))), a.a.createElement("div", {
                        className: "lw_th user_name"
                    }, a.a.createElement(c.a, {
                        i18nKey: "common.name"
                    })), t))
                },
                N = function(e) {
                    var t = e.children;
                    return a.a.createElement("div", {
                        className: "lw_tr empty"
                    }, a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("p", {
                        className: "msg"
                    }, t)))
                },
                S = function() {
                    return a.a.createElement(k, null, a.a.createElement("div", {
                        className: "lw_th title"
                    }, a.a.createElement(c.a, {
                        i18nKey: "audit.mon.exc.mmbr.orgposition.lbl"
                    })), a.a.createElement("div", {
                        className: "lw_th manage"
                    }, a.a.createElement(c.a, {
                        i18nKey: "common.lbl.manage"
                    })))
                },
                C = function(e) {
                    var t = e.members,
                        n = e.onClickTask,
                        r = void 0 === n ? function() {} : n,
                        o = e.usePhoto;
                    return a.a.createElement("div", {
                        className: "fix_body"
                    }, a.a.createElement(S, null), a.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, t.map((function(e) {
                        return a.a.createElement(_, {
                            key: e.id,
                            item: e,
                            usePhoto: o
                        }, a.a.createElement("div", {
                            className: "lw_td title"
                        }, a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.orgUnitName), a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.level)), a.a.createElement("div", {
                            className: "lw_td manage"
                        }, a.a.createElement("button", {
                            type: "button",
                            className: "btn_remove",
                            onClick: function() {
                                return r(e)
                            }
                        }, a.a.createElement(c.a, {
                            i18nKey: "common.delete"
                        }))))
                    })))))
                },
                j = n(44),
                I = n(175),
                O = n(1938),
                x = function(e) {
                    var t = e.children;
                    return a.a.createElement("div", {
                        className: "fix_body"
                    }, a.a.createElement(S, null), a.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, a.a.createElement(N, null, t))))
                };

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            u = !0,
                            i = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            i = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (i) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return M(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? M(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var G = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, c) {
                    function o(e) {
                        try {
                            u(r.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
                        try {
                            u(r.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function u(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(o, l)
                    }
                    u((r = r.apply(e, t || [])).next())
                }))
            };
            var K = function(e) {
                var t = e.max,
                    n = e.headerName,
                    c = e.headerChildren,
                    i = e.headerTotalCount,
                    s = e.showTotalCount,
                    d = void 0 === s || s,
                    f = e.namespace,
                    p = e.requestMembersFlag,
                    b = void 0 === p ? 0 : p,
                    v = e.unselectAllOnRequest,
                    y = void 0 !== v && v,
                    h = e.usePhoto,
                    g = void 0 === h || h,
                    w = e.requestSearch,
                    _ = e.requestMembers,
                    k = e.onClickTask,
                    N = e.afterOnClickTask,
                    S = void 0 === N ? function() {} : N,
                    M = e.onSearched,
                    K = void 0 === M ? function() {} : M,
                    T = e.onSelectItems,
                    R = void 0 === T ? function() {} : T,
                    P = e.renderHeaderTasks,
                    L = e.renderMemberList,
                    q = void 0 === L ? function(e) {
                        var t = e.members,
                            n = e.onClickTask,
                            r = e.usePhoto;
                        return a.a.createElement(C, {
                            members: t,
                            onClickTask: n,
                            usePhoto: r
                        })
                    } : L,
                    F = e.renderEmptyList,
                    U = void 0 === F ? function() {
                        return a.a.createElement(x, null)
                    } : F,
                    D = Object(l.a)().t,
                    $ = A(Object(r.useState)(), 2),
                    z = $[0],
                    H = $[1],
                    J = Object(u.d)({
                        multiple: !0,
                        namespace: f
                    });
                Object(r.useEffect)((function() {
                    if (R(J.selectedItems), void 0 !== t) {
                        var e = J.selectedIds.length;
                        0 === e || e <= t || (Object(j.c)({
                            type: "alert",
                            title: D("userselection.alert.max.nonepeople", {
                                max: t
                            }),
                            description: D("userselection.alert.max.nonepeople_desc", {
                                max: t
                            }),
                            onConfirm: j.c.close
                        }), J.selectedIds.slice(t).forEach(J.unselect))
                    }
                }), [J.selectedIds]);
                var B = J.hasSelected,
                    V = J.selectedItems,
                    X = function() {
                        var e = A(Object(r.useState)(!1), 2),
                            t = e[0],
                            n = e[1],
                            a = A(Object(r.useState)(), 2);
                        return {
                            isSearchMode: t,
                            setIsSearchMode: n,
                            searchItem: a[0],
                            setSearchItem: a[1]
                        }
                    }(),
                    Q = X.isSearchMode,
                    W = X.searchItem,
                    Y = X.setSearchItem,
                    Z = X.setIsSearchMode,
                    ee = A(Object(r.useState)(), 2),
                    te = ee[0],
                    ne = ee[1],
                    re = Object(r.useRef)({
                        memberListLength: 0,
                        totalCount: void 0,
                        isFull: !0
                    }),
                    ae = function(e) {
                        if (Array.isArray(e)) H(e), ne(void 0), re.current = {
                            memberListLength: e.length,
                            totalCount: void 0,
                            isFull: !0
                        };
                        else {
                            var t = e;
                            H(t.memberList), ne(t.totalCount), re.current = {
                                memberListLength: t.memberList.length,
                                totalCount: t.totalCount,
                                isFull: "boolean" == typeof t.isFull ? t.isFull : t.totalCount >= t.memberList.length || !0
                            }
                        }
                    },
                    ce = A(Object(r.useState)(!0), 2),
                    oe = ce[0],
                    le = ce[1],
                    ue = A(Object(r.useState)(), 2),
                    ie = ue[0],
                    se = ue[1],
                    me = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : W;
                        return y && J.unselectAll(), I.a.show(), le(!0), w(e).then((function(e) {
                            ae(e)
                        })).catch((function(e) {
                            console.log(e), se(e)
                        })).finally((function() {
                            K(!0), le(!1), I.a.hide()
                        }))
                    },
                    de = function() {
                        return y && J.unselectAll(), I.a.show(), le(!0), _().then(ae).catch((function(e) {
                            console.log(e), se(e)
                        })).finally((function() {
                            K(!1), le(!1), I.a.hide()
                        }))
                    };
                Object(r.useEffect)((function() {
                    Y(void 0), de()
                }), [b]);
                var fe = function(e) {
                        return G(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n, r, a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return n = !!W, r = e ? [e] : V, a = !0, t.prev = 3, t.next = 6, k(r).then((function(e) {
                                            return G(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                return regeneratorRuntime.wrap((function(t) {
                                                    for (;;) switch (t.prev = t.next) {
                                                        case 0:
                                                            if (!(a = !(!e && void 0 !== e))) {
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
                                            a && (J.unselectAll(), S())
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
                    pe = !!W;
                return Object(r.useEffect)((function() {
                    ne(i)
                }), [i]), a.a.createElement(u.a.Provider, {
                    value: J
                }, !B && Q && a.a.createElement(E, {
                    onSubmit: function(e) {
                        Y(e), me(e).finally((function() {
                            Z(!1)
                        }))
                    },
                    onCancel: function() {
                        Z(!1)
                    },
                    usePhoto: g
                }), B && a.a.createElement(o, {
                    onClickTask: fe
                }), a.a.createElement(m, {
                    isSearched: !!W,
                    name: (null == W ? void 0 : W.name) || n,
                    count: "number" == typeof te ? te : (null == z ? void 0 : z.length) || 0,
                    showCount: !!d && !oe,
                    onClickSearch: function() {
                        J.unselectAll(), Z(!0)
                    },
                    onClickRemoveSearch: function() {
                        Y(void 0), de()
                    },
                    renderTasks: P
                }, c), !oe && (z && z.length ? q({
                    onClickTask: fe,
                    members: z,
                    usePhoto: g,
                    error: ie,
                    isSearched: pe
                }) : U({
                    isSearched: pe,
                    error: ie
                })), B && a.a.createElement(O.a, {
                    selection: J
                }))
            }
        },
        1938: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                c = n(139);
            t.a = function(e) {
                var t = e.selection,
                    n = Object(c.a)().t;
                return a.a.createElement("div", {
                    className: "selected_list_box",
                    style: {
                        display: "block"
                    }
                }, a.a.createElement("div", {
                    className: "count"
                }, a.a.createElement("span", null, n("bot.common.set.btn"), " ", t.selectedIds.length), a.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: function() {
                        t.unselectAll()
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, n("common.cancelselectall")))), a.a.createElement("ul", {
                    className: "selected_list"
                }, t.selectedItems.map((function(e) {
                    var r = "".concat(e.id);
                    return a.a.createElement("li", {
                        key: r
                    }, a.a.createElement("a", {
                        className: "item"
                    }, e.name), a.a.createElement("button", {
                        className: "btn_delete",
                        type: "button",
                        onClick: function() {
                            t.unselect(r)
                        }
                    }, n("common.delete")))
                }))))
            }
        },
        2587: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                c = n(1692),
                o = n(1693),
                l = n(143),
                u = n(15);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            u = !0,
                            i = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            i = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (i) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return s(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var m = Object(r.createContext)({});

            function d() {
                return Object(r.useContext)(m)
            }
            var f = function(e) {
                    var t = e.children,
                        n = Object(u.e)().data.domainId,
                        c = i(Object(r.useState)(), 2),
                        o = c[0],
                        s = c[1],
                        d = Object(r.useRef)(),
                        f = i(Object(r.useState)(), 2),
                        p = f[0],
                        b = f[1],
                        v = Object(r.useRef)(new Map),
                        y = i(Object(r.useState)(0), 2),
                        h = y[0],
                        E = y[1];
                    return a.a.createElement(m.Provider, {
                        value: {
                            selectedGroup: o,
                            setSelectedGroup: function(e) {
                                s(null != e ? e : void 0), d.current = e
                            },
                            selectedGroupRef: d,
                            securityGroups: p,
                            requestSecurityGroups: function() {
                                return l.d.getSecurityGroups({
                                    domainId: n
                                }).then((function(e) {
                                    var t = e.data;
                                    return b(t), t
                                }))
                            },
                            selectedMembersMap: v.current,
                            setSelectedMembers: function(e) {
                                v.current.clear(), e.map((function(e) {
                                    return v.current.set(e.id, e)
                                }))
                            },
                            requestMembersFlag: h,
                            updateRequestMemberFlag: function() {
                                E((function(e) {
                                    return e + 1
                                }))
                            }
                        }
                    }, t)
                },
                p = n(21),
                b = n.n(p),
                v = n(175),
                y = n(6),
                h = n(84),
                E = n(1703),
                g = n(44),
                w = n(1697),
                _ = n(1698),
                k = n(139),
                N = n(109);

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            u = !0,
                            i = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            i = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (i) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return C(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? C(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var j = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function o(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                I = function(e) {
                    return /[₩`~$%^*'"|\\=<>]/.test(e)
                },
                O = Object(N.b)((function(e) {
                    var t = e.securityGroup,
                        n = e.onConfirm,
                        c = e.onClose,
                        o = Object(k.a)().t,
                        l = S(Object(r.useState)((null == t ? void 0 : t.groupName) || ""), 2),
                        u = l[0],
                        i = l[1],
                        s = Object(r.useRef)(u),
                        m = S(Object(r.useState)(!1), 2),
                        d = m[0],
                        f = m[1],
                        p = S(Object(r.useState)(null), 2),
                        b = p[0],
                        v = p[1],
                        y = function() {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (s.current === u) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(_.a)();
                                        case 3:
                                            c();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return a.a.createElement(N.a, null, a.a.createElement("div", {
                        className: "ly_common"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, o(t ? "securitygroup.editgroup.btn" : "securitygroup.addgroup.btn")), a.a.createElement("div", {
                        className: "ly_security_authorization"
                    }, a.a.createElement("div", {
                        className: "input_wrap"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        placeholder: o("securitygroup.addgroup.plhd"),
                        value: u,
                        onChange: function(e) {
                            var t = (e.target.value || "").slice(0, 30);
                            i(t)
                        }
                    }), a.a.createElement("label", {
                        className: "blind"
                    }, o(t ? "securitygroup.editgroup.btn" : "securitygroup.addgroup.btn"))), b && a.a.createElement("p", {
                        className: "alert"
                    }, b), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: y
                    }, o("common.close"))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: y
                    }, o("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, t = u.trim(), f(!0), r = null, t ? I(t) && (r = o("securitygroup.addgroup.helpertxt.character")) : r = o("securitygroup.addgroup.helpertxt.noname"), r) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.next = 8, n(t);
                                        case 8:
                                            r = e.sent;
                                        case 9:
                                            v(r), e.next = 15;
                                            break;
                                        case 12:
                                            e.prev = 12, e.t0 = e.catch(0), console.warn(e.t0);
                                        case 15:
                                            return e.prev = 15, f(!1), e.finish(15);
                                        case 18:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 12, 15, 18]
                                ])
                            })))
                        },
                        disabled: d
                    }, o("common.confirm")))))
                })),
                x = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function o(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                A = function(e) {
                    var t, n;
                    switch (null === (n = null === (t = null == e ? void 0 : e.response) || void 0 === t ? void 0 : t.data) || void 0 === n ? void 0 : n.code) {
                        case "LIMIT_EXCEEDED":
                            return "";
                        case "DUPLICATED":
                            return a.a.createElement(c.a, {
                                i18nKey: "securitygroup.addgroup.helpertxt.overlap"
                            });
                        default:
                            return a.a.createElement(c.a, {
                                i18nKey: "common.error.500.temp-error"
                            })
                    }
                },
                M = function(e, t) {
                    O.open({
                        onClose: O.close,
                        onConfirm: function(n) {
                            return x(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return v.a.show(), r.prev = 1, r.next = 4, l.d.setSecurityGroup({
                                                domainId: e,
                                                name: n
                                            });
                                        case 4:
                                            if (Object(w.a)(a.a.createElement(c.a, {
                                                    i18nKey: "securitygroup.addgroup.toast"
                                                })), !t) {
                                                r.next = 8;
                                                break
                                            }
                                            return r.next = 8, t();
                                        case 8:
                                            O.close(), r.next = 14;
                                            break;
                                        case 11:
                                            return r.prev = 11, r.t0 = r.catch(1), r.abrupt("return", A(r.t0));
                                        case 14:
                                            return r.prev = 14, v.a.hide(), r.finish(14);
                                        case 17:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, null, [
                                    [1, 11, 14, 17]
                                ])
                            })))
                        }
                    })
                },
                G = function() {
                    var e = d(),
                        t = e.selectedGroup,
                        n = e.selectedMembersMap,
                        r = e.updateRequestMemberFlag,
                        o = Object(u.e)().data.domainId,
                        i = Object(E.g)((function(e) {
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    return x(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (!e.hasSelected) {
                                                        t.next = 3;
                                                        break
                                                    }
                                                    return t.next = 3, Object(_.a)();
                                                case 3:
                                                    i.close();
                                                case 4:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }
                            }, a.a.createElement(c.a, {
                                i18nKey: "common.cancel"
                            })), a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    return x(void 0, void 0, void 0, regeneratorRuntime.mark((function u() {
                                        var s;
                                        return regeneratorRuntime.wrap((function(u) {
                                            for (;;) switch (u.prev = u.next) {
                                                case 0:
                                                    return v.a.show(), s = e.selectedItems.filter((function(e) {
                                                        return !n.get(e.id)
                                                    })), u.prev = 2, u.next = 5, l.d.setSecurityGroupMember({
                                                        groupId: t.groupId,
                                                        members: s,
                                                        domainId: o
                                                    });
                                                case 5:
                                                    Object(w.a)(a.a.createElement(c.a, {
                                                        i18nKey: "securitygroup.addmmbr.toast"
                                                    })), i.close(), v.a.hide(), r();
                                                case 9:
                                                    return u.prev = 9, v.a.hide(), u.finish(9);
                                                case 12:
                                                case "end":
                                                    return u.stop()
                                            }
                                        }), u, null, [
                                            [2, , 9, 12]
                                        ])
                                    })))
                                }
                            }, a.a.createElement(c.a, {
                                i18nKey: "common.confirm"
                            })))
                        }), {
                            withOrgUnit: !1,
                            withGroup: !1,
                            max: 200
                        });
                    return {
                        open: function(e) {
                            n.size < 200 ? i.open(e) : Object(g.c)({
                                type: "alert",
                                title: a.a.createElement(c.a, {
                                    i18nKey: "securitygroup.addmmbr.alert"
                                }),
                                onConfirm: g.c.close
                            })
                        },
                        close: i.close
                    }
                },
                K = n(1708),
                T = {
                    group: {
                        type: K.d.ALL_FREE
                    }
                },
                R = function() {
                    return Object(K.e)({
                        freePlanInfo: T
                    })
                },
                P = y.a.GUIDE_DOCS_URL,
                L = function() {
                    var e = Object(u.e)().data.domainId,
                        t = d(),
                        n = t.requestSecurityGroups,
                        r = t.updateRequestMemberFlag,
                        o = t.setSelectedGroup,
                        l = R().isFreePlan,
                        i = function() {
                            return n().then((function(e) {
                                o(e[0]), r()
                            }))
                        };
                    return a.a.createElement("div", {
                        className: "empty_member"
                    }, a.a.createElement("strong", {
                        className: "title"
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.nogroup.title"
                    })), a.a.createElement("p", {
                        className: "desc"
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.nommbr.desc"
                    })), a.a.createElement("button", {
                        type: "button",
                        disabled: l("group"),
                        className: "lw_btn",
                        onClick: function() {
                            return M(e, i)
                        }
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.addgroup.btn"
                    })), a.a.createElement("p", null, a.a.createElement(h.a, {
                        href: "".concat(P, "/adm-secrlgrp-detail"),
                        className: "link_more"
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.nogroup.guide.btn"
                    }))))
                },
                q = function(e) {
                    var t = e.fold,
                        n = e.hide,
                        r = e.onClick;
                    return a.a.createElement("button", {
                        type: "button",
                        className: b()("btn_fold_side", {
                            hide: n
                        }),
                        onClick: r
                    }, a.a.createElement("i", {
                        className: "tooltip"
                    }, t ? a.a.createElement(c.a, {
                        i18nKey: "common.tooltip.show"
                    }) : a.a.createElement(c.a, {
                        i18nKey: "common.tooltip.hide"
                    })))
                },
                F = n(1733),
                U = n(1741),
                D = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function o(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                $ = function(e) {
                    var t = e.securityGroup,
                        n = e.afterTask,
                        r = void 0 === n ? function() {} : n,
                        o = Object(u.e)().data.domainId,
                        i = t.groupId;
                    return a.a.createElement(U.c, null, a.a.createElement("ul", null, a.a.createElement("li", null, a.a.createElement(F.a, {
                        onClick: function() {
                            return function(e) {
                                O.open({
                                    securityGroup: e,
                                    onClose: O.close,
                                    onConfirm: function(t) {
                                        return D(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                            return regeneratorRuntime.wrap((function(n) {
                                                for (;;) switch (n.prev = n.next) {
                                                    case 0:
                                                        return v.a.show(), n.prev = 1, n.next = 4, l.d.setSecurityGroupName({
                                                            groupId: e.groupId,
                                                            name: t,
                                                            domainId: o
                                                        });
                                                    case 4:
                                                        return O.close(), n.next = 7, r({
                                                            group: e,
                                                            action: "modify"
                                                        });
                                                    case 7:
                                                        Object(w.a)(a.a.createElement(c.a, {
                                                            i18nKey: "securitygroup.editgroup.toast"
                                                        })), n.next = 13;
                                                        break;
                                                    case 10:
                                                        return n.prev = 10, n.t0 = n.catch(1), n.abrupt("return", A(n.t0));
                                                    case 13:
                                                        return n.prev = 13, v.a.hide(), n.finish(13);
                                                    case 16:
                                                    case "end":
                                                        return n.stop()
                                                }
                                            }), n, null, [
                                                [1, 10, 13, 16]
                                            ])
                                        })))
                                    }
                                })
                            }(t)
                        }
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.editgroup.btn"
                    }))), a.a.createElement("li", null, a.a.createElement(F.a, {
                        onClick: function() {
                            return e = i, D(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.prev = 0, n.next = 3, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: a.a.createElement(c.a, {
                                                        i18nKey: "securitygroup.deletegroup.alert.label"
                                                    }),
                                                    description: a.a.createElement(c.a, {
                                                        i18nKey: "securitygroup.deletegroup.alert.desc"
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 3:
                                            return v.a.show(), n.next = 6, l.d.deleteSecurityGroup({
                                                groupId: e,
                                                domainId: o
                                            });
                                        case 6:
                                            return n.next = 8, r({
                                                group: t,
                                                action: "delete"
                                            });
                                        case 8:
                                            Object(w.a)(a.a.createElement(c.a, {
                                                i18nKey: "securitygroup.deletegroup.toast"
                                            })), n.next = 14;
                                            break;
                                        case 11:
                                            n.prev = 11, n.t0 = n.catch(0), console.warn(n.t0);
                                        case 14:
                                            return n.prev = 14, v.a.hide(), n.finish(14);
                                        case 17:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n, null, [
                                    [0, 11, 14, 17]
                                ])
                            })));
                            var e
                        }
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.deletegroup.btn"
                    }))), a.a.createElement("li", null, a.a.createElement(F.a, {
                        onClick: function() {
                            return e = i, void Object(g.c)({
                                title: a.a.createElement(c.a, {
                                    i18nKey: "securitygroup.groupID.alert"
                                }),
                                description: e,
                                onConfirm: g.c.close
                            });
                            var e
                        }
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.groupID.btn"
                    })))))
                },
                z = function(e) {
                    var t = e.securityGroup,
                        n = e.onSelectGroup,
                        r = void 0 === n ? function() {} : n,
                        c = e.afterTask,
                        o = void 0 === c ? function() {
                            return Promise.resolve()
                        } : c,
                        l = d(),
                        u = l.selectedGroup,
                        i = l.setSelectedGroup,
                        s = l.updateRequestMemberFlag,
                        m = null == u ? void 0 : u.groupId,
                        f = t.groupId;
                    return a.a.createElement("li", {
                        className: b()("item", {
                            selected: m === f
                        })
                    }, a.a.createElement(F.a, {
                        className: "authority_name",
                        onClick: function() {
                            i(t), r(t.groupId), s()
                        }
                    }, t.groupName), a.a.createElement($, {
                        afterTask: o,
                        securityGroup: t
                    }))
                },
                H = function(e) {
                    var t = e.onSelectGroup,
                        n = void 0 === t ? function() {} : t,
                        r = e.afterTask,
                        o = d().securityGroups,
                        l = Object(u.e)().data.domainId;
                    return a.a.createElement("div", {
                        className: "authority_cover"
                    }, a.a.createElement("div", {
                        className: "tooltip_cover btn_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn btn_add_authority",
                        onClick: function() {
                            o && o.length < 50 ? M(l, r) : Object(g.c)({
                                type: "alert",
                                title: a.a.createElement(c.a, {
                                    i18nKey: "securitygroup.addgroup.alert"
                                }),
                                onConfirm: g.c.close
                            })
                        }
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.addgroup.btn"
                    }))), a.a.createElement("ul", {
                        className: "authority_list"
                    }, null == o ? void 0 : o.map((function(e) {
                        return a.a.createElement(z, {
                            key: e.groupId,
                            securityGroup: e,
                            onSelectGroup: n,
                            afterTask: r
                        })
                    }))))
                },
                J = n(1926),
                B = n(214),
                V = function(e) {
                    var t = e.usePhoto;
                    return a.a.createElement(J.b, {
                        usePhoto: t
                    }, a.a.createElement("div", {
                        className: "lw_th title"
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.mmbr.orgposition.lbl"
                    })), a.a.createElement("div", {
                        className: "lw_th group"
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.search.mmber.group"
                    })), a.a.createElement("div", {
                        className: "lw_th manage"
                    }, a.a.createElement(c.a, {
                        i18nKey: "securitygroup.mmbr.mgmt.lbl"
                    })))
                },
                X = function(e) {
                    var t = e.usePhoto,
                        n = void 0 !== t && t,
                        r = e.showGroupName,
                        o = e.members,
                        l = e.onClickTask;
                    return a.a.createElement("div", {
                        className: "fix_body"
                    }, a.a.createElement(V, {
                        usePhoto: n
                    }), a.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, a.a.createElement("div", {
                        className: b()("lw_table tb_cols_memberlist", {
                            select_mode: r
                        })
                    }, o.map((function(e) {
                        return a.a.createElement(J.c, {
                            key: "".concat(e.id, "_").concat(e.groupId),
                            item: e,
                            usePhoto: n
                        }, a.a.createElement("div", {
                            className: "lw_td title"
                        }, a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.orgUnitName), a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.level)), a.a.createElement("div", {
                            className: "lw_td group"
                        }, a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.groupName || "")), a.a.createElement("div", {
                            className: "lw_td manage"
                        }, a.a.createElement("button", {
                            type: "button",
                            className: "btn_remove",
                            onClick: function() {
                                return l(e)
                            }
                        }, a.a.createElement(c.a, {
                            i18nKey: "common.delete"
                        }))))
                    })))))
                },
                Q = function(e) {
                    var t = e.isSearched,
                        n = e.errorMessage,
                        r = G();
                    return a.a.createElement("div", {
                        className: "fix_body"
                    }, a.a.createElement(V, null), a.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, a.a.createElement("div", {
                        className: "lw_tr empty"
                    }, a.a.createElement("div", {
                        className: "lw_td"
                    }, n ? a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(c.a, {
                        i18nKey: "common.error.500.temp-error"
                    }), a.a.createElement("br", null), n) : t ? a.a.createElement(B.h, {
                        icon: "search",
                        desc: a.a.createElement(c.a, {
                            i18nKey: "securitygroup.search.noresult"
                        })
                    }) : a.a.createElement(B.h, {
                        icon: "data",
                        title: a.a.createElement(c.a, {
                            i18nKey: "securitygroup.nommbr.title"
                        }),
                        desc: a.a.createElement(c.a, {
                            i18nKey: "securitygroup.nommbr.desc"
                        })
                    }, a.a.createElement(B.d, {
                        onClick: function() {
                            r.open()
                        },
                        label: a.a.createElement(c.a, {
                            i18nKey: "securitygroup.addmmbr.btn"
                        })
                    })))))))
                };

            function W(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            u = !0,
                            i = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            i = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (i) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || Z(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e) {
                return function(e) {
                    if (Array.isArray(e)) return ee(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Z(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Z(e, t) {
                if (e) {
                    if ("string" == typeof e) return ee(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ee(e, t) : void 0
                }
            }

            function ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var te = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function o(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                ne = function(e) {
                    var t = e.group,
                        n = e.onSearched,
                        o = void 0 === n ? function() {} : n,
                        i = e.onRequestMembers,
                        s = e.requestMembersFlag,
                        m = e.afterModifyGroupTask,
                        d = e.onSelected,
                        f = void 0 === d ? function() {} : d,
                        p = Object(u.e)().data.domainId,
                        b = W(Object(r.useState)(), 2),
                        y = b[0],
                        h = b[1],
                        E = W(Object(r.useState)(!1), 2),
                        _ = E[0],
                        k = E[1],
                        N = W(Object(r.useState)(!1), 2),
                        S = N[0],
                        C = N[1],
                        j = function() {
                            k(!1), h(void 0)
                        },
                        I = function(e) {
                            var t, n, r = null === (n = null === (t = null == e ? void 0 : e.response) || void 0 === t ? void 0 : t.data) || void 0 === n ? void 0 : n.code;
                            return h(r || " "), Promise.resolve([])
                        },
                        O = function() {
                            k(!0)
                        };
                    return a.a.createElement(J.a, {
                        namespace: "security-group",
                        unselectAllOnRequest: !0,
                        headerName: S || null == t ? void 0 : t.groupName,
                        onSelectItems: function(e) {
                            f(!!e.length)
                        },
                        renderHeaderTasks: function() {
                            return t && a.a.createElement("div", {
                                className: "btn_combo mobile_only"
                            }, a.a.createElement($, {
                                securityGroup: t,
                                afterTask: m
                            }))
                        },
                        renderMemberList: function(e) {
                            var t = e.members,
                                n = e.onClickTask,
                                r = e.usePhoto;
                            return a.a.createElement(X, {
                                usePhoto: r,
                                members: t,
                                onClickTask: n
                            })
                        },
                        renderEmptyList: function(e) {
                            return _ ? a.a.createElement(Q, {
                                isSearched: e.isSearched,
                                errorMessage: y
                            }) : null
                        },
                        requestMembers: function() {
                            return j(), (t ? l.d.getSecurityGroupMembers({
                                groupId: t.groupId,
                                domainId: p
                            }) : Promise.resolve({
                                data: {
                                    memberList: []
                                }
                            })).then((function(e) {
                                var t = e.data;
                                return i(t.memberList), t.memberList
                            })).catch(I).finally(O)
                        },
                        requestMembersFlag: s,
                        requestSearch: function(e) {
                            return j(), l.d.getMemberInfoAllSecurityGroups({
                                userId: e.id,
                                domainId: p
                            }).then((function(e) {
                                return e.data.memberList
                            })).catch(I).finally(O)
                        },
                        onSearched: function(e) {
                            o(e), C(e)
                        },
                        onClickTask: function(e) {
                            return te(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: a.a.createElement(c.a, {
                                                        i18nKey: "securitygroup.mmbr.remove.alert"
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 2:
                                            if (t.prev = 2, v.a.show(), !(e.reduce((function(e, t) {
                                                    return e.includes(t.userId) ? e : [].concat(Y(e), [t.userId])
                                                }), []).length > 1)) {
                                                t.next = 10;
                                                break
                                            }
                                            return t.next = 8, l.d.deleteSecurityGroupMembers({
                                                groupId: e[0].groupId,
                                                userIdList: e.map((function(e) {
                                                    return e.userId
                                                })),
                                                domainId: p
                                            });
                                        case 8:
                                            t.next = 12;
                                            break;
                                        case 10:
                                            return t.next = 12, l.d.deleteSecurityGroupsMember({
                                                groupIdList: e.map((function(e) {
                                                    return e.groupId
                                                })),
                                                userId: e[0].userId,
                                                domainId: p
                                            });
                                        case 12:
                                            Object(w.a)(a.a.createElement(c.a, {
                                                i18nKey: "securitygroup.mmbr.remove.toast"
                                            })), t.next = 18;
                                            break;
                                        case 15:
                                            t.prev = 15, t.t0 = t.catch(2), console.warn(t.t0);
                                        case 18:
                                            return t.prev = 18, v.a.hide(), t.finish(18);
                                        case 21:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [2, 15, 18, 21]
                                ])
                            })))
                        }
                    })
                },
                re = function(e) {
                    var t = e.onSearched,
                        n = e.afterModifyGroupTask,
                        r = e.onSelected,
                        c = d(),
                        o = c.selectedGroup,
                        l = c.setSelectedMembers,
                        u = c.requestMembersFlag;
                    return a.a.createElement("section", {
                        className: "fix_contents member_list"
                    }, a.a.createElement(ne, {
                        onSearched: t,
                        group: o,
                        onRequestMembers: l,
                        requestMembersFlag: u,
                        afterModifyGroupTask: n,
                        onSelected: r
                    }))
                };

            function ae(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            u = !0,
                            i = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            i = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (i) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ce(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ce(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ce(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var oe = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function o(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                le = function() {
                    var e = Object(u.e)().ui.view,
                        t = R().isFreePlan,
                        n = ae(Object(r.useState)(!1), 2),
                        l = n[0],
                        i = n[1],
                        s = ae(Object(r.useState)(!1), 2),
                        m = s[0],
                        f = s[1],
                        p = ae(Object(r.useState)(!1), 2),
                        y = p[0],
                        h = p[1],
                        E = d(),
                        g = E.securityGroups,
                        w = E.selectedGroupRef,
                        _ = E.selectedGroup,
                        k = E.setSelectedGroup,
                        N = E.updateRequestMemberFlag,
                        S = E.requestSecurityGroups,
                        C = G(),
                        j = function(e) {
                            k(e), N()
                        };
                    Object(r.useEffect)((function() {
                        v.a.show(), S().then((function(e) {
                            j(e[0])
                        })).finally((function() {
                            v.a.hide()
                        }))
                    }), []);
                    var I = function(e) {
                            return oe(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, a, c, o, l;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return r = (n = e || {}).group, a = n.action, t.prev = 1, t.next = 4, S();
                                        case 4:
                                            c = t.sent, t.t0 = a, t.next = "delete" === t.t0 ? 8 : "modify" === t.t0 ? 10 : 13;
                                            break;
                                        case 8:
                                            return j(c[0]), t.abrupt("break", 14);
                                        case 10:
                                            return o = null == r ? void 0 : r.groupId, (null == _ ? void 0 : _.groupId) === o && (l = c.find((function(e) {
                                                return e.groupId === o
                                            })), k(l)), t.abrupt("break", 14);
                                        case 13:
                                            j(c[c.length - 1]);
                                        case 14:
                                            t.next = 19;
                                            break;
                                        case 16:
                                            t.prev = 16, t.t1 = t.catch(1), console.log(t.t1);
                                        case 19:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [1, 16]
                                ])
                            })))
                        },
                        O = u.d.SMALL === e;
                    return a.a.createElement(o.b, {
                        className: b()("security", "fix_layout", {
                            ui_freeplus: t("group")
                        }),
                        taskClassName: b()({
                            ui_freeplus: t("group")
                        }),
                        title: a.a.createElement(c.a, {
                            i18nKey: "lnb.security.securitygroup"
                        }),
                        guide: "/adm-secrlgrp-qm",
                        task: a.a.createElement("button", {
                            className: "lw_btn",
                            type: "button",
                            disabled: !_ || y || t("group"),
                            onClick: function() {
                                C.open()
                            }
                        }, a.a.createElement(c.a, {
                            i18nKey: "securitygroup.addmmbr.btn"
                        }))
                    }, g && !g.length && a.a.createElement(L, null), g && !!g.length && a.a.createElement("div", {
                        className: b()("security_view", {
                            tree_hide: l,
                            tree_view: O && !l,
                            search_result: y
                        })
                    }, a.a.createElement(q, {
                        fold: l,
                        hide: m,
                        onClick: function() {
                            i((function(e) {
                                return !e
                            }))
                        }
                    }), a.a.createElement(H, {
                        onSelectGroup: function() {
                            O && i(!0)
                        },
                        afterTask: I
                    }), a.a.createElement(re, {
                        onSearched: function(e) {
                            e ? (y || k(), O || i(!0)) : (null == w ? void 0 : w.current) || (j(g[0]), O || i(!1)), h(e), f(e)
                        },
                        onSelected: function(e) {
                            O && f(!!y || e)
                        },
                        afterModifyGroupTask: I
                    })))
                };
            t.default = function() {
                return a.a.createElement(o.c, {
                    breadcrumbs: [{
                        label: a.a.createElement(c.a, {
                            i18nKey: "gnb.security"
                        })
                    }]
                }, a.a.createElement(f, null, a.a.createElement(le, null)))
            }
        }
    }
]);
//# sourceMappingURL=1258.4e9bcc1a4221ba148482.js.map