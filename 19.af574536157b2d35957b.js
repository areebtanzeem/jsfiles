(window.webpackJsonp = window.webpackJsonp || []).push([
    [19], {
        1709: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            })), n.d(t, "g", (function() {
                return c
            })), n.d(t, "c", (function() {
                return l
            })), n.d(t, "b", (function() {
                return i
            })), n.d(t, "d", (function() {
                return u
            })), n.d(t, "f", (function() {
                return s
            })), n.d(t, "e", (function() {
                return m
            }));
            var r = n(140),
                a = ["byte", "KB", "MB", "GB", "TB"];

            function c(e, t) {
                var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var c = a.findIndex((function(e) {
                        return e === n
                    })),
                    l = a.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, l - c)).toFixed(r)
            }

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : i(o(t, e), n)
            }

            function o(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(n)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(n)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(n)).concat(t, "MB") : "".concat((e / 1024).toFixed(n)).concat(t, "KB")
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    n = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var a = Object.assign({}, n ? {
                    zone: n
                } : {});
                return r.DateTime.fromMillis(e, a).toFormat(t)
            }

            function s(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? r.DateTime.fromISO(e).toFormat(t) : ""
            }

            function m(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        1926: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return P
            })), n.d(t, "c", (function() {
                return w
            })), n.d(t, "b", (function() {
                return O
            }));
            var r = n(0),
                a = n.n(r),
                c = n(1692),
                l = function(e) {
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
                o = n(139),
                i = n(1706),
                u = function(e) {
                    var t = e.name,
                        n = e.count,
                        r = e.showCount,
                        c = e.onClickTask,
                        l = e.onClickPrevious,
                        i = Object(o.a)().t;
                    return a.a.createElement("div", {
                        className: "search_result_head"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: l
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, i("mmbr.search.plhd"))), a.a.createElement("span", {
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
                    }, i("mmbr.search.plhd"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_search_reset",
                        onClick: l
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, i("form.formlist.lbl.previous")))))
                },
                s = function(e) {
                    var t = e.name,
                        n = e.children,
                        r = e.count,
                        c = e.showCount,
                        l = e.onClickTask,
                        u = e.renderTasks,
                        s = void 0 === u ? function() {} : u,
                        m = Object(o.a)().t;
                    return a.a.createElement("div", {
                        className: "list_head"
                    }, a.a.createElement("h1", null, a.a.createElement("span", {
                        className: "chk"
                    }, a.a.createElement(i.c, {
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
                        onClick: l
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, m("mmbr.search.plhd"))), s()))
                },
                m = function(e) {
                    var t = e.isSearched,
                        n = e.name,
                        r = e.count,
                        c = e.children,
                        l = e.onClickSearch,
                        o = e.onClickRemoveSearch,
                        i = e.renderTasks,
                        m = void 0 === i ? function() {
                            return null
                        } : i,
                        d = e.showCount;
                    return a.a.createElement("div", {
                        className: "fix_head memlist_head"
                    }, t ? a.a.createElement(u, {
                        name: n,
                        count: r,
                        onClickTask: l,
                        showCount: d,
                        onClickPrevious: o
                    }) : a.a.createElement(s, {
                        name: n,
                        count: r,
                        showCount: d,
                        onClickTask: l,
                        renderTasks: m
                    }, c))
                },
                d = n(21),
                f = n.n(d),
                b = n(1719),
                v = n(142),
                p = n(15);

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var y = function(e) {
                    var t = e.onSubmit,
                        n = e.onCancel,
                        c = e.usePhoto,
                        l = void 0 === c || c,
                        i = Object(o.a)().t,
                        u = Object(p.e)().ui.view,
                        s = h(Object(r.useState)(!0), 2),
                        m = s[0],
                        d = s[1],
                        E = Object(v.d)((function() {
                            n()
                        }), []),
                        y = Object(r.useRef)();
                    return a.a.createElement("div", {
                        className: "search_cover"
                    }, a.a.createElement("span", {
                        className: f()("lw_search", {
                            focus: m
                        }),
                        ref: E
                    }, a.a.createElement("label", {
                        htmlFor: "search_input",
                        className: "blind"
                    }, i("mmbr.search.plhd")), a.a.createElement(b.f, {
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
                    })), a.a.createElement("button", {
                        type: "button",
                        className: f()("btn_back", {
                            blind: u !== p.d.SMALL
                        }),
                        onClick: n
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, i("org.blind.goback.btn"))))
                },
                g = n(28),
                k = n(1703),
                w = function(e) {
                    var t = e.usePhoto,
                        n = void 0 === t || t,
                        r = e.item,
                        l = e.children,
                        u = Object(o.a)().t,
                        s = Object(k.e)((function() {
                            return a.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return s.close()
                                }
                            }, u("common.close"))
                        }));
                    return a.a.createElement("div", {
                        className: f()("lw_tr", {
                            removed: r.remove
                        })
                    }, a.a.createElement("div", {
                        className: "lw_td check"
                    }, a.a.createElement(i.b, {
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
                        alt: u("profile.picture")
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
                    }, r.email)), l)
                },
                O = function(e) {
                    var t = e.children,
                        n = e.usePhoto,
                        r = void 0 === n || n;
                    return a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist_head"
                    }, a.a.createElement("div", {
                        className: "lw_tr thead"
                    }, a.a.createElement("div", {
                        className: "lw_th check"
                    }, a.a.createElement(i.c, {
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
                _ = function(e) {
                    var t = e.children;
                    return a.a.createElement("div", {
                        className: "lw_tr empty"
                    }, a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("p", {
                        className: "msg"
                    }, t)))
                },
                j = function() {
                    return a.a.createElement(O, null, a.a.createElement("div", {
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
                        l = e.usePhoto;
                    return a.a.createElement("div", {
                        className: "fix_body"
                    }, a.a.createElement(j, null), a.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, t.map((function(e) {
                        return a.a.createElement(w, {
                            key: e.id,
                            item: e,
                            usePhoto: l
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
                N = n(44),
                x = n(175),
                S = n(1938),
                I = function(e) {
                    var t = e.children;
                    return a.a.createElement("div", {
                        className: "fix_body"
                    }, a.a.createElement(j, null), a.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, a.a.createElement(_, null, t))))
                };

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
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
            var T = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, c) {
                    function l(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function o(e) {
                        try {
                            i(r.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, o)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };
            var P = function(e) {
                var t = e.max,
                    n = e.headerName,
                    c = e.headerChildren,
                    u = e.headerTotalCount,
                    s = e.showTotalCount,
                    d = void 0 === s || s,
                    f = e.namespace,
                    b = e.requestMembersFlag,
                    v = void 0 === b ? 0 : b,
                    p = e.unselectAllOnRequest,
                    h = void 0 !== p && p,
                    E = e.usePhoto,
                    g = void 0 === E || E,
                    k = e.requestSearch,
                    w = e.requestMembers,
                    O = e.onClickTask,
                    _ = e.afterOnClickTask,
                    j = void 0 === _ ? function() {} : _,
                    M = e.onSearched,
                    P = void 0 === M ? function() {} : M,
                    L = e.onSelectItems,
                    R = void 0 === L ? function() {} : L,
                    F = e.renderHeaderTasks,
                    D = e.renderMemberList,
                    q = void 0 === D ? function(e) {
                        var t = e.members,
                            n = e.onClickTask,
                            r = e.usePhoto;
                        return a.a.createElement(C, {
                            members: t,
                            onClickTask: n,
                            usePhoto: r
                        })
                    } : D,
                    B = e.renderEmptyList,
                    U = void 0 === B ? function() {
                        return a.a.createElement(I, null)
                    } : B,
                    K = Object(o.a)().t,
                    G = A(Object(r.useState)(), 2),
                    H = G[0],
                    V = G[1],
                    $ = Object(i.d)({
                        multiple: !0,
                        namespace: f
                    });
                Object(r.useEffect)((function() {
                    if (R($.selectedItems), void 0 !== t) {
                        var e = $.selectedIds.length;
                        0 === e || e <= t || (Object(N.c)({
                            type: "alert",
                            title: K("userselection.alert.max.nonepeople", {
                                max: t
                            }),
                            description: K("userselection.alert.max.nonepeople_desc", {
                                max: t
                            }),
                            onConfirm: N.c.close
                        }), $.selectedIds.slice(t).forEach($.unselect))
                    }
                }), [$.selectedIds]);
                var Q = $.hasSelected,
                    J = $.selectedItems,
                    z = function() {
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
                    X = z.isSearchMode,
                    W = z.searchItem,
                    Y = z.setSearchItem,
                    Z = z.setIsSearchMode,
                    ee = A(Object(r.useState)(), 2),
                    te = ee[0],
                    ne = ee[1],
                    re = Object(r.useRef)({
                        memberListLength: 0,
                        totalCount: void 0,
                        isFull: !0
                    }),
                    ae = function(e) {
                        if (Array.isArray(e)) V(e), ne(void 0), re.current = {
                            memberListLength: e.length,
                            totalCount: void 0,
                            isFull: !0
                        };
                        else {
                            var t = e;
                            V(t.memberList), ne(t.totalCount), re.current = {
                                memberListLength: t.memberList.length,
                                totalCount: t.totalCount,
                                isFull: "boolean" == typeof t.isFull ? t.isFull : t.totalCount >= t.memberList.length || !0
                            }
                        }
                    },
                    ce = A(Object(r.useState)(!0), 2),
                    le = ce[0],
                    oe = ce[1],
                    ie = A(Object(r.useState)(), 2),
                    ue = ie[0],
                    se = ie[1],
                    me = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : W;
                        return h && $.unselectAll(), x.a.show(), oe(!0), k(e).then((function(e) {
                            ae(e)
                        })).catch((function(e) {
                            console.log(e), se(e)
                        })).finally((function() {
                            P(!0), oe(!1), x.a.hide()
                        }))
                    },
                    de = function() {
                        return h && $.unselectAll(), x.a.show(), oe(!0), w().then(ae).catch((function(e) {
                            console.log(e), se(e)
                        })).finally((function() {
                            P(!1), oe(!1), x.a.hide()
                        }))
                    };
                Object(r.useEffect)((function() {
                    Y(void 0), de()
                }), [v]);
                var fe = function(e) {
                        return T(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n, r, a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return n = !!W, r = e ? [e] : J, a = !0, t.prev = 3, t.next = 6, O(r).then((function(e) {
                                            return T(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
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
                                            a && ($.unselectAll(), j())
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
                    be = !!W;
                return Object(r.useEffect)((function() {
                    ne(u)
                }), [u]), a.a.createElement(i.a.Provider, {
                    value: $
                }, !Q && X && a.a.createElement(y, {
                    onSubmit: function(e) {
                        Y(e), me(e).finally((function() {
                            Z(!1)
                        }))
                    },
                    onCancel: function() {
                        Z(!1)
                    },
                    usePhoto: g
                }), Q && a.a.createElement(l, {
                    onClickTask: fe
                }), a.a.createElement(m, {
                    isSearched: !!W,
                    name: (null == W ? void 0 : W.name) || n,
                    count: "number" == typeof te ? te : (null == H ? void 0 : H.length) || 0,
                    showCount: !!d && !le,
                    onClickSearch: function() {
                        $.unselectAll(), Z(!0)
                    },
                    onClickRemoveSearch: function() {
                        Y(void 0), de()
                    },
                    renderTasks: F
                }, c), !le && (H && H.length ? q({
                    onClickTask: fe,
                    members: H,
                    usePhoto: g,
                    error: ue,
                    isSearched: be
                }) : U({
                    isSearched: be,
                    error: ue
                })), Q && a.a.createElement(S.a, {
                    selection: $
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
        1952: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return s
            }));
            var r = n(0),
                a = n.n(r),
                c = n(7),
                l = n.n(c),
                o = n(12),
                i = n.n(o),
                u = n(139);

            function s(e) {
                var t = e.onCancel,
                    n = e.onSave,
                    r = e.cancelDisabled,
                    c = e.saveDisabled,
                    l = e.atBottom,
                    o = Object(u.a)().t,
                    i = function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_cancel",
                            onClick: t,
                            disabled: r
                        }, o("common.cancel"))
                    },
                    s = function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_save",
                            onClick: n,
                            disabled: c
                        }, o("common.save"))
                    };
                return l ? a.a.createElement("div", {
                    className: "task_area_ft"
                }, a.a.createElement(s, null), a.a.createElement(i, null)) : a.a.createElement(a.a.Fragment, null, a.a.createElement(i, null), a.a.createElement(s, null))
            }
            s.propTypes = {
                onCancel: i.a.func,
                onSave: i.a.func,
                cancelDisabled: i.a.bool,
                saveDisabled: i.a.bool,
                atBottom: i.a.bool
            }, s.defaultProps = {
                onCancel: l.a.noop,
                onSave: l.a.noop,
                cancelDisabled: !1,
                saveDisabled: !1,
                atBottom: !1
            }
        },
        2179: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "tabs", (function() {
                return Z
            })), n.d(t, "getDataConfig", (function() {
                return ee
            }));
            var r = n(0),
                a = n.n(r),
                c = n(7),
                l = n.n(c),
                o = n(139),
                i = n(2013),
                u = n(1712),
                s = n(1696),
                m = n(44),
                d = n(145),
                f = n(1693),
                b = n(1698),
                v = a.a.createContext({
                    reload: 0
                }),
                p = v;
            var h = n(1952);

            function E(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var g = n(1737),
                k = n(1703),
                w = n(214),
                O = n(1926),
                _ = n(47),
                j = n(21),
                C = n.n(j),
                N = n(1709),
                x = function(e) {
                    var t = e.members,
                        n = Object(o.a)().t;
                    return a.a.createElement("div", {
                        className: "fix_body"
                    }, a.a.createElement(O.b, null, a.a.createElement("div", {
                        className: "lw_th org"
                    }, n("common.org")), a.a.createElement("div", {
                        className: "lw_th capacity"
                    }, n("audit.listHeader.capacity"))), a.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, a.a.createElement("div", {
                        className: C()("lw_table tb_cols_memberlist", {
                            select_mode: !1
                        })
                    }, t.map((function(e) {
                        return a.a.createElement(O.c, {
                            key: e.userId,
                            item: e
                        }, a.a.createElement("div", {
                            className: "lw_td org"
                        }, a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.orgUnitName)), a.a.createElement("div", {
                            className: "lw_td capacity"
                        }, a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, Object(N.b)(e.usedQuota, "", 1))))
                    })))))
                },
                S = {
                    serviceCd: "DRIVE_EXCEPTIONAL_USER"
                },
                I = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function l(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                A = "/drive/r/v1/config/personal-folder/exceptional-users",
                M = function(e) {
                    var t = e.setTotalCount,
                        n = e.requestMembersFlag,
                        r = Object(s.c)(),
                        c = Object(o.a)().t;
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "member_view"
                    }, a.a.createElement("section", {
                        className: "fix_contents"
                    }, a.a.createElement(O.a, {
                        max: 100,
                        namespace: "storage-limit",
                        headerName: c("common.exception.lbl"),
                        requestMembersFlag: n,
                        renderMemberList: function(e) {
                            var t = e.members;
                            return a.a.createElement(x, {
                                members: t
                            })
                        },
                        renderEmptyList: function() {
                            return a.a.createElement(w.h, {
                                icon: "data",
                                desc: c("drive.privatefolder.storagelimit.empty.title")
                            })
                        },
                        requestSearch: function(e) {
                            return r({
                                url: "".concat(A, "/").concat(e.id),
                                method: "get",
                                params: _.a
                            }).then((function(e) {
                                var t = e.data;
                                return [Object.assign(Object.assign({}, t), {
                                    id: t.userId,
                                    img: t.photoUrl
                                })]
                            })).catch((function() {
                                return []
                            }))
                        },
                        requestMembers: function() {
                            return g.a.getExceptionalUsers().then((function(e) {
                                var n = function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        totalCount: e.total,
                                        memberList: e.items.map((function(e) {
                                            return Object.assign(Object.assign({}, e), {
                                                id: e.userId,
                                                img: e.photoUrl
                                            })
                                        }))
                                    })
                                }(e);
                                return t(n.totalCount), n
                            })).catch((function() {
                                return []
                            }))
                        },
                        onClickTask: function(e) {
                            return I(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Object(m.c)((function(e) {
                                                return {
                                                    type: "alert",
                                                    title: c("drive.privatefolder.storagelimit.excepdeletealert.tit"),
                                                    description: c("drive.privatefolder.storagelimit.excepdeletealert.desc"),
                                                    confirmLabel: c("common.confirm"),
                                                    onConfirm: e,
                                                    onCancel: m.c.close
                                                }
                                            }));
                                        case 2:
                                            return t.next = 4, r({
                                                url: "".concat(A, "/remove"),
                                                method: "post",
                                                data: {
                                                    userIds: e.map((function(e) {
                                                        return "".concat(e.id)
                                                    }))
                                                },
                                                params: S
                                            });
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }))))
                };

            function T(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return P(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? P(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function P(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function l(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                R = function(e) {
                    return Object(m.c)((function(t) {
                        return {
                            type: "alert",
                            title: e("drive.privatefolder.storagelimit.excepmax"),
                            onConfirm: t
                        }
                    }))
                },
                F = function() {
                    var e = Object(s.c)(),
                        t = Object(o.a)().t,
                        n = T(Object(r.useState)(0), 2),
                        c = n[0],
                        l = n[1],
                        i = T(Object(r.useState)(0), 2),
                        u = i[0],
                        m = i[1],
                        d = Object(r.useCallback)((function() {
                            u >= 200 ? R(t) : b.open()
                        }), [u]),
                        b = Object(k.g)((function(n) {
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: b.close
                            }, t("common.cancel")), a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !n.hasSelected,
                                onClick: function() {
                                    return L(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                                        return regeneratorRuntime.wrap((function(r) {
                                            for (;;) switch (r.prev = r.next) {
                                                case 0:
                                                    return u + n.selectedIds.length > 200 && (R(t), b.close()), r.prev = 1, r.next = 4, e({
                                                        url: "".concat(A, "/add"),
                                                        method: "post",
                                                        data: {
                                                            userIds: n.selectedItems.map((function(e) {
                                                                return "".concat(e.id)
                                                            }))
                                                        },
                                                        params: S
                                                    });
                                                case 4:
                                                    return r.prev = 4, l((function(e) {
                                                        return e + 1
                                                    })), b.close(), r.finish(4);
                                                case 8:
                                                case "end":
                                                    return r.stop()
                                            }
                                        }), r, null, [
                                            [1, , 4, 8]
                                        ])
                                    })))
                                }
                            }, t("common.confirm")))
                        }), {
                            max: 100
                        });
                    return Object(r.useEffect)((function() {
                        L(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, g.a.getExceptionalUsers(S);
                                    case 2:
                                        t = e.sent, m(t.total);
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), []), a.a.createElement(f.d, {
                        className: "service fix_layout",
                        title: t("drive.privatefolder.storagelimit.excep.btn"),
                        task: a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: d
                        }, t("drive.privatefolder.storagelimit.excepadd.btn"))
                    }, a.a.createElement(M, {
                        setTotalCount: m,
                        requestMembersFlag: c
                    }))
                },
                D = n(10),
                q = n(1692),
                B = n(31),
                U = n(15),
                K = n(84),
                G = function(e) {
                    var t = e.exceptionalUserCount,
                        n = e.onClickSubPage,
                        r = Object(o.a)().t;
                    return a.a.createElement("button", {
                        type: "button",
                        className: "lwds_button",
                        onClick: n
                    }, "".concat(r("mobilesecurity.lwmdm.btn.exception"), " "), a.a.createElement("span", {
                        className: "positive"
                    }, t > 999 ? "999+" : t))
                };

            function H(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return V(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? V(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function V(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var $ = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function l(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                Q = [{
                    id: -1,
                    label: D.a.t("drive.companyfolder.linklife.opn.nolimit")
                }, {
                    id: 10,
                    label: "10GB"
                }, {
                    id: 30,
                    label: "30GB"
                }, {
                    id: 50,
                    label: "50GB"
                }, {
                    id: 100,
                    label: "100GB"
                }, {
                    id: 500,
                    label: "500GB"
                }, {
                    id: 1e3,
                    label: "1TB"
                }],
                J = function(e) {
                    var t = e.data,
                        n = e.mergeData,
                        c = e.reset,
                        l = e.onClickSubPage,
                        u = Object(o.a)().t,
                        s = Object(U.e)().data,
                        d = s.isGsaas,
                        f = s.product,
                        b = Object(r.useRef)(c),
                        v = Object(B.h)(),
                        p = H(Object(r.useState)(!1), 2),
                        h = p[0],
                        E = p[1],
                        y = H(Object(r.useState)(!1), 2),
                        g = y[0],
                        k = y[1],
                        O = H(Object(r.useState)(t.userQuota), 2),
                        _ = O[0],
                        j = O[1],
                        C = Object(r.useMemo)((function() {
                            return t.usePersonalFolder
                        }), [t]),
                        N = Object(r.useMemo)((function() {
                            var e = t.exceptionalUserCount;
                            return e > 999 ? "999+" : e
                        }), [t]),
                        x = Object(r.useCallback)((function() {
                            return $(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return t = [u("drive.alert.confirmprivatefolderoff1")], e.next = 3, i.a.getMailSecurityOptions();
                                        case 3:
                                            r = e.sent, r.data.usesDriveLink && t.push(a.a.createElement(q.a, {
                                                i18nKey: "teamgroup.folder.linkshare.desc6",
                                                components: [a.a.createElement(K.a, {
                                                    className: "link",
                                                    onClick: function() {
                                                        v.push("/mail/security/general")
                                                    }
                                                })]
                                            })), C ? Object(m.c)({
                                                type: "alert",
                                                title: u("drive.alert.confirmprivatefolderoff2"),
                                                description: u("assistant.offalert.guide"),
                                                checks: t,
                                                onConfirm: function() {
                                                    m.c.close(), n({
                                                        usePersonalFolder: !1
                                                    })
                                                },
                                                onCancel: m.c.close
                                            }) : n({
                                                usePersonalFolder: !0
                                            });
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), [C]);
                    return Object(r.useEffect)((function() {
                        var e = t.userQuota;
                        e !== _ && j(e)
                    }), [t]), Object(r.useEffect)((function() {
                        b.current < c && (b.current = c, setTimeout((function() {
                            E(!1), k(!1)
                        }), 500))
                    }), [c]), a.a.createElement("div", null, a.a.createElement(w.q, null, a.a.createElement(w.q.Items, null, a.a.createElement(w.q.Item, {
                        title: u("drive.folder.lbl"),
                        header: a.a.createElement(w.c, null, a.a.createElement(w.c.Message, null, u("drive.privatefolder.tooltip"))),
                        editMode: h,
                        onClickItem: function(e) {
                            return E(e)
                        },
                        renderView: function() {
                            return a.a.createElement(w.q.ItemView, null, a.a.createElement(w.q.Paragraph, null, u(C ? "drive.companyfolder.opn.use" : "drive.companyfolder.opn.notuse")))
                        },
                        renderEdit: function() {
                            return a.a.createElement(w.q.ItemEdit, null, a.a.createElement(w.r, {
                                label: "switch",
                                checked: C,
                                onChange: x
                            }), a.a.createElement(w.q.ParagraphLists, null, a.a.createElement("li", null, u("drive.privatefolder.desc1")), a.a.createElement("li", {
                                dangerouslySetInnerHTML: {
                                    __html: u("drive.privatefolder.desc")
                                }
                            }), a.a.createElement("li", null, u("drive.privatefolder.desc2"))))
                        }
                    }), (d || !f.isOld) && t.usePersonalFolder && a.a.createElement(w.q.Item, {
                        title: u("drive.privatefolder.storagelimit.lbl"),
                        editMode: g,
                        onClickItem: function(e) {
                            return k(e)
                        },
                        renderView: function() {
                            var e;
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement(w.q.ItemView, null, a.a.createElement(w.q.Paragraph, null, null === (e = Q.find((function(e) {
                                return _ === e.id
                            }))) || void 0 === e ? void 0 : e.label), a.a.createElement(w.q.Paragraph, null, a.a.createElement(G, {
                                exceptionalUserCount: N,
                                onClickSubPage: l
                            }))))
                        },
                        renderEdit: function() {
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement(w.q.ItemEdit, null, a.a.createElement(w.p, {
                                style: {
                                    width: "323px"
                                },
                                options: Q,
                                selectedId: _,
                                onSelect: function(e) {
                                    n({
                                        userQuota: e.id
                                    }), j(e.id)
                                }
                            }), a.a.createElement(w.q.ParagraphLists, null, a.a.createElement("li", null, u("drive.privatefolder.storagelimit.desc1")), a.a.createElement("li", null, u("drive.privatefolder.storagelimit.desc2"))), a.a.createElement(w.q.Paragraph, null, a.a.createElement(G, {
                                exceptionalUserCount: N,
                                onClickSubPage: l
                            })), a.a.createElement(w.q.ParagraphLists, null, a.a.createElement("li", null, u("drive.privatefolder.storagelimit.excepdesc")))))
                        }
                    }))))
                },
                z = {
                    params: {
                        serviceCd: "DRIVE_PERSONAL_FOLDER"
                    }
                };

            function X(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return W(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? W(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function W(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Y = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function l(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                Z = [{
                    label: Object(d.b)("drive.general.tabtit"),
                    link: "/service/drive/general"
                }, {
                    label: Object(d.b)("drive.privatefolder.header"),
                    link: "/service/drive/personal"
                }, {
                    label: Object(d.b)("drive.filetransfer.pgtit"),
                    link: "/service/drive/file-transfer"
                }];

            function ee() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return Object.assign({
                    url: "/drive/r/v1/config/personal-folder",
                    method: "get"
                }, e)
            }
            t.default = function() {
                var e = Object(s.c)(),
                    t = Object(o.a)().t,
                    n = Object(u.a)(ee(z), (function(e) {
                        return e.data
                    })),
                    c = n.data,
                    d = n.mergeData,
                    v = n.reloadData,
                    y = n.dataChanged,
                    g = function(e) {
                        var t = E(Object(r.useState)(e), 2),
                            n = t[0],
                            a = t[1],
                            c = Object(r.useRef)(e);
                        return Object(r.useEffect)((function() {
                            c.current < e && (a(e), c.current = e)
                        }), [e]), {
                            reset: n,
                            setReset: a,
                            resetRef: c
                        }
                    }(0),
                    k = g.reset,
                    w = g.setReset,
                    O = X(Object(r.useState)(0), 2),
                    _ = O[0],
                    j = O[1],
                    C = X(Object(r.useState)(y), 2),
                    N = C[0],
                    x = C[1],
                    S = Object(r.useCallback)((function() {
                        return Y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(b.a)();
                                    case 2:
                                        v(ee()), w((new Date).getTime());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), []),
                    I = Object(r.useCallback)((function() {
                        return Y(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var r, l, o, u, s, d, f;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return n.next = 2, Object(m.c)((function(e, n) {
                                            return {
                                                title: t("common.alert.confirmsave.tit"),
                                                description: t("common.alert.confirmsave.desc.later"),
                                                onConfirm: e,
                                                onCancel: n
                                            }
                                        }));
                                    case 2:
                                        return r = function(e) {
                                            return {
                                                title: a.a.createElement("p", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: t("mmbr.dash.device.error")
                                                    }
                                                }),
                                                onConfirm: e
                                            }
                                        }, n.prev = 3, n.next = 6, e(Object.assign(Object.assign({
                                            url: "/drive/r/v1/config/personal-folder",
                                            method: "patch"
                                        }, z), {
                                            data: c
                                        }));
                                    case 6:
                                        return l = n.sent, n.next = 9, i.a.getDriveSecurityLinkSetting();
                                    case 9:
                                        if (o = n.sent, u = o.data, s = u.useDriveLink, d = u.driveLinkCount, f = u.requiredDriveLink, !s || c.usePersonalFolder) {
                                            n.next = 17;
                                            break
                                        }
                                        return n.next = 17, i.a.updateDriveSecurityLinkSetting({
                                            useDriveLink: !1,
                                            driveLinkCount: d,
                                            requiredDriveLink: f
                                        });
                                    case 17:
                                        200 !== parseInt(null == l ? void 0 : l.status, 10) ? Object(m.c)(r) : (v(ee()), Object(m.c)((function(e) {
                                            return {
                                                title: t("common.alert.saveDone"),
                                                description: t("common.alert.confirmsave.desc.later"),
                                                onConfirm: e
                                            }
                                        })).then((function() {
                                            return j((new Date).getTime())
                                        }))), n.next = 23;
                                        break;
                                    case 20:
                                        n.prev = 20, n.t0 = n.catch(3), Object(m.c)(r);
                                    case 23:
                                    case "end":
                                        return n.stop()
                                }
                            }), n, null, [
                                [3, 20]
                            ])
                        })))
                    }), [c]);
                Object(r.useEffect)((function() {
                    x(y)
                }), [y]);
                var A = Object(f.f)(),
                    M = Object(r.useCallback)((function() {
                        return A.push("#exceptional-user")
                    }), []);
                return a.a.createElement(f.c, {
                    breadcrumbs: [{
                        label: t("gnb.service")
                    }]
                }, a.a.createElement(f.b, {
                    className: "sticky_box with_tab service",
                    title: t("drive.pgtit"),
                    guide: "/adm-svcdr-personal-qm",
                    sticky: !0,
                    tabs: Z,
                    onLeave: function(e) {
                        return Y(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (n = function() {
                                                v(ee()), w((new Date).getTime()), e()
                                            }, !y) {
                                            t.next = 4;
                                            break
                                        }
                                        return t.next = 4, Object(b.a)();
                                    case 4:
                                        return t.abrupt("return", n());
                                    case 5:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    task: a.a.createElement(h.a, {
                        onCancel: S,
                        onSave: I,
                        cancelDisabled: !N,
                        saveDisabled: !N
                    })
                }, a.a.createElement(p.Provider, {
                    value: {
                        reload: _
                    }
                }, !l.a.isEmpty(c) && a.a.createElement(J, {
                    data: c,
                    mergeData: d,
                    reset: k,
                    onClickSubPage: M
                }))), a.a.createElement(f.e, {
                    hash: "#exceptional-user"
                }, a.a.createElement(F, null)))
            }
        }
    }
]);
//# sourceMappingURL=19.af574536157b2d35957b.js.map