(window.webpackJsonp = window.webpackJsonp || []).push([
    [1241], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n(7),
                c = n.n(a);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var r = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(a) {
                    var c = o(a, 2),
                        l = c[0],
                        s = c[1];
                    n(e[l], s) || (r = null != r ? r : {}, "object" === i(e[l]) && "object" === i(s) ? r[l] = u(e[l], t[l], n) : r[l] = s)
                })), r
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var d = {
                added: null,
                removed: null
            };
            var b = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    o = a[0],
                    l = a[1],
                    i = Object(r.useState)(d),
                    f = m(i, 2),
                    b = f[0],
                    v = f[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != o) return "object" !== s(e) || "object" !== s(o) ? e === o ? void v(d) : void v({
                            added: e,
                            removed: o
                        }) : void v({
                            added: u(o, e, t),
                            removed: u(e, o, t)
                        });
                        l(e)
                    }
                }), [e]);
                var p = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    l(t), v(d)
                };
                return [b, p, o]
            }
        },
        1926: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return R
            })), n.d(t, "c", (function() {
                return w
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
                i = n(1706),
                u = function(e) {
                    var t = e.name,
                        n = e.count,
                        r = e.showCount,
                        c = e.onClickTask,
                        o = e.onClickPrevious,
                        i = Object(l.a)().t;
                    return a.a.createElement("div", {
                        className: "search_result_head"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: o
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
                        onClick: o
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, i("form.formlist.lbl.previous")))))
                },
                s = function(e) {
                    var t = e.name,
                        n = e.children,
                        r = e.count,
                        c = e.showCount,
                        o = e.onClickTask,
                        u = e.renderTasks,
                        s = void 0 === u ? function() {} : u,
                        m = Object(l.a)().t;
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
                        i = e.renderTasks,
                        m = void 0 === i ? function() {
                            return null
                        } : i,
                        f = e.showCount;
                    return a.a.createElement("div", {
                        className: "fix_head memlist_head"
                    }, t ? a.a.createElement(u, {
                        name: n,
                        count: r,
                        onClickTask: o,
                        showCount: f,
                        onClickPrevious: l
                    }) : a.a.createElement(s, {
                        name: n,
                        count: r,
                        showCount: f,
                        onClickTask: o,
                        renderTasks: m
                    }, c))
                },
                f = n(21),
                d = n.n(f),
                b = n(1719),
                v = n(142),
                p = n(15);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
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
                        i = Object(l.a)().t,
                        u = Object(p.e)().ui.view,
                        s = y(Object(r.useState)(!0), 2),
                        m = s[0],
                        f = s[1],
                        h = Object(v.d)((function() {
                            n()
                        }), []),
                        E = Object(r.useRef)();
                    return a.a.createElement("div", {
                        className: "search_cover"
                    }, a.a.createElement("span", {
                        className: d()("lw_search", {
                            focus: m
                        }),
                        ref: h
                    }, a.a.createElement("label", {
                        htmlFor: "search_input",
                        className: "blind"
                    }, i("mmbr.search.plhd")), a.a.createElement(b.f, {
                        id: "search_security_group_member",
                        name: "keyword",
                        inputRef: function(e) {
                            e && !E.current && (e.focus(), E.current = !0)
                        },
                        onChange: function() {},
                        onFocus: function() {
                            f(!0)
                        },
                        onBlur: function() {
                            f(!1)
                        },
                        onMouseDownItem: function(e) {
                            t(e)
                        },
                        getValueFromItem: function(e) {
                            return e
                        },
                        placeholder: i("mmbr.search.plhd"),
                        usePhoto: o
                    })), a.a.createElement("button", {
                        type: "button",
                        className: d()("btn_back", {
                            blind: u !== p.d.SMALL
                        }),
                        onClick: n
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, i("org.blind.goback.btn"))))
                },
                g = n(28),
                _ = n(1703),
                w = function(e) {
                    var t = e.usePhoto,
                        n = void 0 === t || t,
                        r = e.item,
                        o = e.children,
                        u = Object(l.a)().t,
                        s = Object(_.e)((function() {
                            return a.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return s.close()
                                }
                            }, u("common.close"))
                        }));
                    return a.a.createElement("div", {
                        className: d()("lw_tr", {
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
                j = function(e) {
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
                        return a.a.createElement(w, {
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
                O = n(44),
                x = n(175),
                C = n(1938),
                I = function(e) {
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
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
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
            var M = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, c) {
                    function o(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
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
                        }))).then(o, l)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };
            var R = function(e) {
                var t = e.max,
                    n = e.headerName,
                    c = e.headerChildren,
                    u = e.headerTotalCount,
                    s = e.showTotalCount,
                    f = void 0 === s || s,
                    d = e.namespace,
                    b = e.requestMembersFlag,
                    v = void 0 === b ? 0 : b,
                    p = e.unselectAllOnRequest,
                    y = void 0 !== p && p,
                    h = e.usePhoto,
                    g = void 0 === h || h,
                    _ = e.requestSearch,
                    w = e.requestMembers,
                    k = e.onClickTask,
                    N = e.afterOnClickTask,
                    S = void 0 === N ? function() {} : N,
                    P = e.onSearched,
                    R = void 0 === P ? function() {} : P,
                    T = e.onSelectItems,
                    K = void 0 === T ? function() {} : T,
                    L = e.renderHeaderTasks,
                    B = e.renderMemberList,
                    q = void 0 === B ? function(e) {
                        var t = e.members,
                            n = e.onClickTask,
                            r = e.usePhoto;
                        return a.a.createElement(j, {
                            members: t,
                            onClickTask: n,
                            usePhoto: r
                        })
                    } : B,
                    F = e.renderEmptyList,
                    U = void 0 === F ? function() {
                        return a.a.createElement(I, null)
                    } : F,
                    $ = Object(l.a)().t,
                    D = A(Object(r.useState)(), 2),
                    V = D[0],
                    J = D[1],
                    H = Object(i.d)({
                        multiple: !0,
                        namespace: d
                    });
                Object(r.useEffect)((function() {
                    if (K(H.selectedItems), void 0 !== t) {
                        var e = H.selectedIds.length;
                        0 === e || e <= t || (Object(O.c)({
                            type: "alert",
                            title: $("userselection.alert.max.nonepeople", {
                                max: t
                            }),
                            description: $("userselection.alert.max.nonepeople_desc", {
                                max: t
                            }),
                            onConfirm: O.c.close
                        }), H.selectedIds.slice(t).forEach(H.unselect))
                    }
                }), [H.selectedIds]);
                var z = H.hasSelected,
                    G = H.selectedItems,
                    Q = function() {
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
                    W = Q.isSearchMode,
                    X = Q.searchItem,
                    Y = Q.setSearchItem,
                    Z = Q.setIsSearchMode,
                    ee = A(Object(r.useState)(), 2),
                    te = ee[0],
                    ne = ee[1],
                    re = Object(r.useRef)({
                        memberListLength: 0,
                        totalCount: void 0,
                        isFull: !0
                    }),
                    ae = function(e) {
                        if (Array.isArray(e)) J(e), ne(void 0), re.current = {
                            memberListLength: e.length,
                            totalCount: void 0,
                            isFull: !0
                        };
                        else {
                            var t = e;
                            J(t.memberList), ne(t.totalCount), re.current = {
                                memberListLength: t.memberList.length,
                                totalCount: t.totalCount,
                                isFull: "boolean" == typeof t.isFull ? t.isFull : t.totalCount >= t.memberList.length || !0
                            }
                        }
                    },
                    ce = A(Object(r.useState)(!0), 2),
                    oe = ce[0],
                    le = ce[1],
                    ie = A(Object(r.useState)(), 2),
                    ue = ie[0],
                    se = ie[1],
                    me = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : X;
                        return y && H.unselectAll(), x.a.show(), le(!0), _(e).then((function(e) {
                            ae(e)
                        })).catch((function(e) {
                            console.log(e), se(e)
                        })).finally((function() {
                            R(!0), le(!1), x.a.hide()
                        }))
                    },
                    fe = function() {
                        return y && H.unselectAll(), x.a.show(), le(!0), w().then(ae).catch((function(e) {
                            console.log(e), se(e)
                        })).finally((function() {
                            R(!1), le(!1), x.a.hide()
                        }))
                    };
                Object(r.useEffect)((function() {
                    Y(void 0), fe()
                }), [v]);
                var de = function(e) {
                        return M(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n, r, a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return n = !!X, r = e ? [e] : G, a = !0, t.prev = 3, t.next = 6, k(r).then((function(e) {
                                            return M(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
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
                                                            return t.abrupt("return", fe());
                                                        case 5:
                                                        case "end":
                                                            return t.stop()
                                                    }
                                                }), t)
                                            })))
                                        })).then((function() {
                                            a && (H.unselectAll(), S())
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
                return Object(r.useEffect)((function() {
                    ne(u)
                }), [u]), a.a.createElement(i.a.Provider, {
                    value: H
                }, !z && W && a.a.createElement(E, {
                    onSubmit: function(e) {
                        Y(e), me(e).finally((function() {
                            Z(!1)
                        }))
                    },
                    onCancel: function() {
                        Z(!1)
                    },
                    usePhoto: g
                }), z && a.a.createElement(o, {
                    onClickTask: de
                }), a.a.createElement(m, {
                    isSearched: !!X,
                    name: (null == X ? void 0 : X.name) || n,
                    count: "number" == typeof te ? te : (null == V ? void 0 : V.length) || 0,
                    showCount: !!f && !oe,
                    onClickSearch: function() {
                        H.unselectAll(), Z(!0)
                    },
                    onClickRemoveSearch: function() {
                        Y(void 0), fe()
                    },
                    renderTasks: L
                }, c), !oe && (V && V.length ? q({
                    onClickTask: de,
                    members: V,
                    usePhoto: g,
                    error: ue,
                    isSearched: be
                }) : U({
                    isSearched: be,
                    error: ue
                })), z && a.a.createElement(C.a, {
                    selection: H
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
        2620: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                c = n(214),
                o = n(139),
                l = n(1692),
                i = n(141),
                u = n(30),
                s = n(42);

            function m(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function f(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, d(r.key), r)
                }
            }

            function d(e) {
                var t = function(e, t) {
                    if ("object" != h(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != h(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == h(t) ? t : t + ""
            }

            function b(e, t) {
                return (b = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function v(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = y(e);
                    if (t) {
                        var a = y(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return p(this, n)
                }
            }

            function p(e, t) {
                if (t && ("object" == h(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function y(e) {
                return (y = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var E = function(e, t, n, r) {
                    var a, c = arguments.length,
                        o = c < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : h(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, n, r);
                    else
                        for (var l = e.length - 1; l >= 0; l--)(a = e[l]) && (o = (c < 3 ? a(o) : c > 3 ? a(t, n, o) : a(t, n)) || o);
                    return c > 3 && o && Object.defineProperty(t, n, o), o
                },
                g = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function o(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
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
                            }))).then(o, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                _ = function(e) {
                    ! function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(e, "prototype", {
                            writable: !1
                        }), t && b(e, t)
                    }(c, e);
                    var t, n, r, a = v(c);

                    function c() {
                        return m(this, c), a.apply(this, arguments)
                    }
                    return t = c, (n = [{
                        key: "getSecretaryBot",
                        value: function() {
                            return this.get("/internal/assistant/supports")
                        }
                    }, {
                        key: "setSecretaryBot",
                        value: function(e) {
                            return this.post("/internal/assistant/supports", {
                                enable: e
                            })
                        }
                    }, {
                        key: "getSecretaryExceptionMembers",
                        value: function(e, t) {
                            var n, r = this;
                            return this.get("/internal/assistant/domains/".concat(e, "/excluded-members"), {
                                params: t ? Object.assign(Object.assign({
                                    count: null !== (n = t.count) && void 0 !== n ? n : 20
                                }, t.userId ? {
                                    userId: "".concat(t.userId)
                                } : {}), t.cursor ? {
                                    cursor: t.cursor
                                } : {}) : {}
                            }).then((function(e) {
                                var t = e.data;
                                return g(r, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var n, r, a;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (n = t.excludedMembers || [], r = n.map((function(e) {
                                                        return e.userNo
                                                    })) || [], !n.length) {
                                                    e.next = 7;
                                                    break
                                                }
                                                return e.next = 5, i.f.getUsersInfo({
                                                    userIds: r
                                                }).then((function(e) {
                                                    var t = new Map;
                                                    return e.map((function(e) {
                                                        return t.set(e.id, e)
                                                    })), t
                                                }));
                                            case 5:
                                                a = e.sent, n.forEach((function(e) {
                                                    e.photoUrl = a.get(e.userNo).photoUrl
                                                }));
                                            case 7:
                                                return e.abrupt("return", {
                                                    members: t.excludedMembers || [],
                                                    cursor: t.responseMetaData.nextCursor || void 0,
                                                    totalCount: t.responseMetaData.totalCount
                                                });
                                            case 8:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }))
                        }
                    }, {
                        key: "setSecretaryExceptionMembers",
                        value: function(e, t) {
                            return this.post("/internal/assistant/domains/".concat(e, "/excluded-members"), {
                                excludedMembers: t.map((function(e) {
                                    return "".concat(e)
                                }))
                            })
                        }
                    }, {
                        key: "deleteSecretaryExceptionMembers",
                        value: function(e, t) {
                            return this.delete("/internal/assistant/domains/".concat(e, "/excluded-members"), {
                                params: {
                                    userId: t.join(",")
                                }
                            })
                        }
                    }]) && f(t.prototype, n), r && f(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), c
                }(s.a);
            _.servicePath = "/botapi", E([Object(u.c)()], _.prototype, "getSecretaryBot", null), E([Object(u.c)()], _.prototype, "setSecretaryBot", null), E([Object(u.c)()], _.prototype, "getSecretaryExceptionMembers", null);
            var w = new _,
                k = n(44),
                N = n(1702),
                S = n(1693),
                j = n(1697),
                O = n(1698),
                x = n(1703),
                C = n(15),
                I = n(1926),
                A = function(e) {
                    var t = e.members,
                        n = e.usePhoto;
                    return a.a.createElement("div", {
                        className: "fix_body"
                    }, a.a.createElement(I.b, null, a.a.createElement("div", {
                        className: "lw_th title"
                    }, a.a.createElement(l.a, {
                        i18nKey: "common.org"
                    }))), a.a.createElement("div", {
                        className: "lw_table_scoll"
                    }, a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, t.map((function(e) {
                        return a.a.createElement(I.c, {
                            key: e.id,
                            item: e,
                            usePhoto: n
                        }, a.a.createElement("div", {
                            className: "lw_td title"
                        }, a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.orgUnitName), a.a.createElement("span", {
                            className: "ellipsis_element"
                        }, e.level)))
                    })))))
                };

            function P(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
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
            var R = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function o(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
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
                            }))).then(o, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                T = function(e) {
                    return {
                        id: "".concat(e.domainId, "_").concat(e.userNo),
                        img: e.photoUrl,
                        name: e.name,
                        userId: e.userNo,
                        i18nName: e.i18nName,
                        email: e.email,
                        orgUnitName: e.groupName,
                        level: e.position
                    }
                },
                K = function() {
                    var e = P(Object(r.useState)(0), 2),
                        t = e[0],
                        n = e[1],
                        o = Object(r.useRef)(new Map),
                        i = P(Object(r.useState)(""), 2),
                        u = i[0],
                        s = i[1],
                        m = P(Object(r.useState)(), 2),
                        f = m[0],
                        d = m[1],
                        b = function(e, t) {
                            o.current.set(e, t), d(e)
                        },
                        v = Object(C.e)().data.domainId,
                        p = Object(x.g)((function(e) {
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    p.close()
                                }
                            }, a.a.createElement(l.a, {
                                i18nKey: "common.cancel"
                            })), a.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    return R(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        var r;
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    return r = e.selectedItems.map((function(e) {
                                                        return e.id
                                                    })), t.next = 3, w.setSecretaryExceptionMembers(v, r);
                                                case 3:
                                                    n((function(e) {
                                                        return e + 1
                                                    })), p.close();
                                                case 5:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }
                            }, a.a.createElement(l.a, {
                                i18nKey: "common.confirm"
                            })))
                        }), {
                            max: 100
                        });
                    return a.a.createElement(S.d, {
                        title: a.a.createElement(l.a, {
                            i18nKey: "assistant.exception.title"
                        }),
                        className: "fix_layout service",
                        task: a.a.createElement(c.d, {
                            label: a.a.createElement(l.a, {
                                i18nKey: "assistant.exception.add"
                            }),
                            onClick: function() {
                                p.open()
                            }
                        })
                    }, a.a.createElement("section", {
                        className: "fix_contents member_list"
                    }, a.a.createElement(I.a, {
                        namespace: "secretary-exception-users",
                        headerName: a.a.createElement(a.a.Fragment, null, a.a.createElement(l.a, {
                            i18nKey: "assistant.exception.list"
                        }), " "),
                        headerChildren: a.a.createElement(c.c, null, a.a.createElement(c.c.Message, null, a.a.createElement(l.a, {
                            i18nKey: "assistant.exception.tooltip"
                        }))),
                        requestSearch: function(e) {
                            return w.getSecretaryExceptionMembers(v, {
                                userId: e.id
                            }).then((function(e) {
                                var t = e.members;
                                return s(void 0), b("", void 0), {
                                    memberList: t.map(T),
                                    totalCount: t.length
                                }
                            }))
                        },
                        requestMembers: function() {
                            return w.getSecretaryExceptionMembers(v, {
                                cursor: u
                            }).then((function(e) {
                                var t = e.members;
                                return void 0 !== e.cursor ? b(e.cursor, u) : d(e.cursor), {
                                    memberList: t.map(T),
                                    totalCount: e.totalCount
                                }
                            }))
                        },
                        max: 20,
                        renderEmptyList: function(e) {
                            return e.isSearched ? a.a.createElement(c.h, {
                                icon: "search",
                                desc: a.a.createElement(l.a, {
                                    i18nKey: "assistant_admin_search_noresult"
                                })
                            }) : a.a.createElement(c.h, {
                                icon: "data",
                                desc: a.a.createElement(l.a, {
                                    i18nKey: "audit.list.no_data"
                                })
                            })
                        },
                        requestMembersFlag: t,
                        onClickTask: function(e) {
                            return R(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Object(k.c)((function(e) {
                                                return {
                                                    title: a.a.createElement(l.a, {
                                                        i18nKey: "assistant.exception.deletealert.title"
                                                    }),
                                                    description: a.a.createElement(l.a, {
                                                        i18nKey: "assistant.exception.deletealert.desc1"
                                                    }),
                                                    onConfirm: function() {
                                                        return R(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                            return regeneratorRuntime.wrap((function(t) {
                                                                for (;;) switch (t.prev = t.next) {
                                                                    case 0:
                                                                        e(!0);
                                                                    case 1:
                                                                    case "end":
                                                                        return t.stop()
                                                                }
                                                            }), t)
                                                        })))
                                                    },
                                                    onCancel: function() {
                                                        e(!1)
                                                    }
                                                }
                                            }));
                                        case 2:
                                            if (!t.sent) {
                                                t.next = 7;
                                                break
                                            }
                                            return t.next = 6, w.deleteSecretaryExceptionMembers(v, e.map((function(e) {
                                                return e.userId
                                            })));
                                        case 6:
                                            return t.abrupt("return", !0);
                                        case 7:
                                            return t.abrupt("return", !1);
                                        case 8:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        renderMemberList: function(e) {
                            var t = e.members;
                            return a.a.createElement(A, {
                                members: t,
                                usePhoto: !0
                            })
                        }
                    })), a.a.createElement(c.l, {
                        showPrevButton: void 0 !== o.current.get(u),
                        showNextButton: !!f,
                        onClickPrevButton: function() {
                            s(o.current.get(u)), n((function(e) {
                                return e + 1
                            }))
                        },
                        onClickNextButton: function() {
                            s(f), n((function(e) {
                                return e + 1
                            }))
                        },
                        prevButtonLabel: a.a.createElement(l.a, {
                            i18nKey: "archive.room.room_more_prev"
                        }),
                        nextButtonLabel: a.a.createElement(l.a, {
                            i18nKey: "archive.room.room_more_next"
                        })
                    }))
                };

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, o, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return B(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? B(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var q = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, c) {
                    function o(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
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
                        }))).then(o, l)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e = Object(o.a)().t,
                    t = L(Object(r.useState)(), 2),
                    n = t[0],
                    i = t[1],
                    u = L(Object(N.a)(n), 3),
                    s = u[0],
                    m = u[1],
                    f = u[2],
                    d = Object(r.useMemo)((function() {
                        return !(!s.added && !s.removed)
                    }), [s]);
                Object(r.useEffect)((function() {
                    w.getSecretaryBot().then((function(e) {
                        var t = e.data;
                        i(t)
                    }))
                }), []);
                var b = Object(S.f)(),
                    v = L(Object(r.useState)(!1), 2),
                    p = v[0],
                    y = v[1];
                return n ? a.a.createElement(S.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }]
                }, a.a.createElement(S.b, {
                    className: "sticky_box with_tab service",
                    title: e("assistant_service_name"),
                    onLeave: function(e) {
                        return q(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!d) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(O.a)();
                                    case 3:
                                        return t.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            return q(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Object(O.a)();
                                        case 2:
                                            i(f);
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !d
                    }, e("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            return q(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (void 0 !== n) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 2:
                                            return t.next = 4, w.setSecretaryBot(n.enable);
                                        case 4:
                                            m(), Object(j.a)(e("common.toast.saved"));
                                        case 6:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        disabled: !d
                    }, e("common.save")))
                }, a.a.createElement(c.q, null, a.a.createElement(c.q.Items, null, a.a.createElement(c.q.Item, {
                    title: e("assistant_admin_usage"),
                    onClickItem: function() {
                        y((function(e) {
                            return !e
                        }))
                    },
                    editMode: p,
                    renderEdit: function() {
                        return a.a.createElement(c.q.ItemEdit, null, a.a.createElement(c.r, {
                            label: "works secretary",
                            onChange: function() {
                                var t = n.enable;
                                t ? Object(k.c)({
                                    type: "alert",
                                    title: e("assistant_admin_inactive_alert"),
                                    checks: [e("assistant_admin_inactive_desc1"), e("assistant_admin_inactive_desc2")],
                                    children: a.a.createElement("p", {
                                        className: "desc"
                                    }, a.a.createElement("br", null), a.a.createElement("span", {
                                        className: "point"
                                    }, a.a.createElement(l.a, {
                                        i18nKey: "assistant_admin_inactive_desc0"
                                    }))),
                                    onConfirm: function() {
                                        k.c.close(), i({
                                            enable: !t
                                        })
                                    },
                                    onCancel: k.c.close
                                }) : i({
                                    enable: !t
                                })
                            },
                            checked: n.enable
                        }), a.a.createElement("br", null), a.a.createElement(c.q.Paragraph, null, a.a.createElement(c.d, {
                            disabled: !((null == f ? void 0 : f.enable) && n.enable),
                            label: a.a.createElement(l.a, {
                                i18nKey: "assistant.exception.manage"
                            }),
                            onClick: function() {
                                b.push("#exception-user")
                            }
                        })))
                    },
                    renderView: function() {
                        return a.a.createElement(c.q.ItemView, null, n.enable ? e("common.use") : e("common.notuse"))
                    }
                })))), a.a.createElement(S.e, {
                    hash: "#exception-user"
                }, a.a.createElement(K, null))) : null
            }
        }
    }
]);
//# sourceMappingURL=1241.015d94873ef3ac0a1e09.js.map