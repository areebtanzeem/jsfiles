(window.webpackJsonp = window.webpackJsonp || []).push([
    [1253], {
        1716: function(e, t, n) {
            "use strict";
            var a = n(1708),
                r = n(4),
                o = {
                    board: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    message: {
                        type: a.d.SOME_FREE
                    },
                    "message-folder": {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.DRIVE]
                    },
                    calendar: {
                        type: a.d.SOME_FREE
                    },
                    contact: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: a.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: a.d.ALL_FREE
                    },
                    drive: {
                        type: a.d.ALL_FREE
                    },
                    form: {
                        type: a.d.SOME_FREE
                    },
                    bot: {
                        type: a.d.SOME_FREE
                    },
                    template: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    "video-conference": {
                        type: a.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(a.e)({
                    freePlanInfo: o
                })
            }
        },
        1940: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return s
            })), n.d(t, "a", (function() {
                return d
            })), n.d(t, "c", (function() {
                return m
            })), n.d(t, "d", (function() {
                return b
            }));
            var a = n(0),
                r = n.n(a),
                o = n(10),
                c = n(1692),
                l = n(1691),
                i = n(44),
                u = n(145),
                s = function(e) {
                    var t, n, a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {};
                    Object(i.c)({
                        type: "alert",
                        title: f[null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code] || o.a.t("default.error.msg"),
                        onConfirm: function() {
                            a(), i.c.close()
                        }
                    })
                },
                d = function(e) {
                    var t, n, a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {},
                        o = (null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.data) || {},
                        l = o.countLimit,
                        s = o.currentBoardCount,
                        d = o.currentCategoryCount;
                    Object(i.c)({
                        title: Object(u.b)("home.addboard.alert.max"),
                        description: r.a.createElement(r.a.Fragment, null, r.a.createElement(c.a, {
                            i18nKey: "home.addboard.alert.maxdesc",
                            values: {
                                N: l,
                                board: s,
                                category: d
                            }
                        }), r.a.createElement("br", null), r.a.createElement("br", null), r.a.createElement(c.a, {
                            i18nKey: "home.addboard.alert.maxdesc1"
                        })),
                        onConfirm: function() {
                            a(), i.c.close()
                        }
                    })
                },
                m = function(e) {
                    var t, n;
                    return "BOARD_TOTAL_COUNT_OVER" === (null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code)
                },
                b = function(e) {
                    var t, n, a, r;
                    return "NOT_EXIST_BOARD" === (null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code) || "NOT_EXIST_GROUP_TITLE" === (null == e || null === (a = e.response) || void 0 === a || null === (r = a.data) || void 0 === r ? void 0 : r.code)
                },
                f = {
                    BOARD_TOTAL_COUNT_OVER: r.a.createElement(l.a, null, (function(e) {
                        return e("home.alert.countover.desc")
                    })),
                    UNAUTHORIZED: r.a.createElement(l.a, null, (function(e) {
                        return e("home.alert.error.unauthorized.tit")
                    })),
                    FORBIDDEN: r.a.createElement(l.a, null, (function(e) {
                        return e("home.alert.error.unauthorized.tit")
                    })),
                    INTERNAL_SERVER_ERROR: r.a.createElement(l.a, null, (function(e) {
                        return e("default.error.msg")
                    })),
                    NOT_EXIST_BOARD: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.alert.alreadydeleteboard")
                    })),
                    NOT_EXIST_GROUP_TITLE: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.alert.alreadydeletecatagory")
                    })),
                    ZIP_FILE_LIMIT: r.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.alert.zipblocked")
                    })),
                    OLD_FILE_EXIST: r.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.alert.exist")
                    })),
                    FILE_IS_BEING_CREATED: r.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.alert.overlap")
                    })),
                    REQUESTS_EXCEEDED: r.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.alert.limit")
                    })),
                    BOARD_ADMIN_COUNT_OVER: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.manager.alert2")
                    })),
                    BOARD_EXCEPTION_COUNT_OVER: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.auth.public.alert3")
                    })),
                    BOARD_USER_COUNT_OVER: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.alert.authmax")
                    })),
                    HAS_GARBAGE_CATEGORY: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.addedheading.deletedlabelealert.title")
                    })),
                    INVALID_BOARD_CATEGORY_NAME: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    })),
                    DUPLICATE_BOARD_CATEGORY_NAME: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    })),
                    BOARD_CATEGORY_COUNT_OVER: r.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    }))
                }
        },
        2006: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return c
            }));
            var a = n(1735);

            function r(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function c(e) {
                var t = e.hash,
                    n = e.preserve,
                    o = void 0 === n ? [] : n,
                    c = e.delimeter,
                    l = void 0 === c ? "_" : c,
                    i = r(Object(a.a)(), 2),
                    u = i[0],
                    s = i[1],
                    d = o.join(l),
                    m = u.value.split(l).includes(t),
                    b = function() {
                        return s("".concat(d).concat(d ? l : "").concat(t))
                    },
                    f = function() {
                        return s(d)
                    };
                return [m, {
                    activate: b,
                    deactivate: f,
                    toggle: function() {
                        return m ? f() : b()
                    }
                }]
            }
        },
        2572: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return Ra
            }));
            var a = n(0),
                r = n.n(a),
                o = n(21),
                c = n.n(o),
                l = n(7),
                i = n.n(l),
                u = n(139),
                s = n(31),
                d = n(2041),
                m = n(1741),
                b = n(44),
                f = n(1714),
                p = n(15),
                y = n(175),
                v = n(1693),
                h = n(1697),
                E = n(108),
                g = n(1698),
                O = n(1716),
                N = n(1768),
                _ = n(2144);

            function j() {
                var e = Object(p.e)().data,
                    t = e.tenantId,
                    n = e.domainId,
                    a = e.companyName,
                    r = e.tenantDomainList;
                return {
                    domains: i.a.isEmpty(r) ? [{
                        tenantId: parseInt(t),
                        domainId: parseInt(n),
                        companyName: a
                    }] : r.map((function(e) {
                        return {
                            tenantId: parseInt(e.tenantId),
                            domainId: parseInt(e.domainId),
                            companyName: e.companyName
                        }
                    })),
                    tenantId: parseInt(t),
                    domainId: parseInt(n),
                    companyName: a
                }
            }
            var w = n(1940),
                S = n(1734),
                A = n(2006),
                I = n(1956),
                T = n(214),
                C = n(12),
                L = n.n(C),
                D = n(1692),
                k = n(142),
                B = n(146),
                x = n(223),
                R = n(37),
                P = n(1941),
                M = n(1699);

            function U(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return F(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? F(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function G(e) {
                var t = e.disabled,
                    n = e.onClick,
                    o = Object(u.a)().t,
                    l = Object(M.c)(),
                    i = Object(O.a)().isFreePlan,
                    s = Object(a.useRef)(null),
                    d = U(Object(a.useState)(!1), 2),
                    m = d[0],
                    b = d[1];
                return Object(k.e)([s], (function() {
                    return b(!1)
                })), r.a.createElement("div", {
                    className: "lwds_bubbletip_freeplan"
                }, r.a.createElement("button", {
                    type: "button",
                    className: c()("btn_save", {
                        disabled: t || i("board")
                    }),
                    onClick: function() {
                        i("board") ? b(!0) : n()
                    }
                }, o("home.board.btn.archive")), m && i("board") && r.a.createElement("div", {
                    ref: s,
                    className: "lwds_bubbletip_layer"
                }, r.a.createElement("p", {
                    className: "msg"
                }, o("tooltip.fr01")), r.a.createElement(T.b, {
                    onClick: l
                }, o("tooltip.fr02"))))
            }

            function V(e) {
                var t = e.selectedBoards,
                    n = e.onDeselectBoard,
                    a = e.onDeselectAll,
                    o = Object(u.a)().t;
                return r.a.createElement("div", {
                    className: "selected_list_box"
                }, r.a.createElement("div", {
                    className: "count"
                }, r.a.createElement("span", null, o("home.board.select.select"), " ", t.length), r.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: a
                }, r.a.createElement("i", {
                    className: "blind"
                }, o("home.blind.cancel.selectall.btn")))), r.a.createElement("ul", {
                    className: "selected_list"
                }, t.map((function(e) {
                    return r.a.createElement("li", {
                        key: e.boardNo
                    }, r.a.createElement("a", {
                        href: "#",
                        className: c()("item", {
                            groups: e.bbsType === S.f.GROUP_TITLE
                        }),
                        onClick: Object(R.a)()
                    }, e.title), r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: n(e)
                    }, o("common.delete")))
                }))))
            }
            V.propTypes = {
                selectedBoards: L.a.arrayOf(L.a.shape({
                    title: L.a.string.isRequired,
                    boardNo: L.a.oneOfType([L.a.string, L.a.number]).isRequired,
                    bbsType: L.a.oneOf(Object.values(S.f))
                })),
                onDeselectBoard: L.a.func.isRequired,
                onDeselectAll: L.a.func.isRequired
            };
            var W = n(45),
                q = n(1746),
                z = n(1691);

            function Y(e) {
                return K[e]
            }
            var K = {
                LIST: r.a.createElement(z.a, null, (function(e) {
                    return e("home.board.tableaction.boardtype")
                })),
                ALBUM: r.a.createElement(z.a, null, (function(e) {
                    return e("home.board.tableaction.albumtype")
                })),
                PREVIEW: r.a.createElement(z.a, null, (function(e) {
                    return e("home.board.tableaction.previewtype")
                }))
            };

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return X(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? X(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function H(e) {
                var t = e.board,
                    n = e.onAddBoard,
                    o = e.onAddCategory,
                    l = e.layerDirectionToTop,
                    i = Object(a.useRef)(null),
                    s = $(Object(a.useState)(!1), 2),
                    d = s[0],
                    m = s[1],
                    b = Object(u.a)().t;
                return Object(k.e)(i, (function() {
                    d && m(!1)
                })), r.a.createElement("div", {
                    ref: i,
                    className: "manage"
                }, r.a.createElement("button", {
                    type: "button",
                    className: c()("btn_board_add", {
                        on: d
                    }),
                    onClick: function() {
                        m(!d)
                    }
                }, r.a.createElement("span", {
                    className: "blind"
                }, b("home.board.btn.add"))), d && r.a.createElement("div", {
                    className: c()("ly_context", {
                        direction_top: l
                    })
                }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("a", {
                    href: "#",
                    onClick: Object(R.a)((function() {
                        n({
                            appendTargetBoard: t
                        }), m(!1)
                    }))
                }, b("home.board.btn.addboard"))), r.a.createElement("li", null, r.a.createElement("a", {
                    href: "#",
                    onClick: Object(R.a)((function() {
                        o({
                            appendTargetBoard: t
                        }), m(!1)
                    }))
                }, b("home.board.btn.addcategory"))))))
            }

            function Z(e) {
                return (Z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function J(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return Q(e, t);
                                var n = {}.toString.call(e).slice(8, -1);
                                return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Q(e, t) : void 0
                            }
                        }(e)) || t && e && "number" == typeof e.length) {
                        n && (e = n);
                        var a = 0,
                            r = function() {};
                        return {
                            s: r,
                            n: function() {
                                return a >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[a++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: r
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var o, c = !0,
                    l = !1;
                return {
                    s: function() {
                        n = n.call(e)
                    },
                    n: function() {
                        var e = n.next();
                        return c = e.done, e
                    },
                    e: function(e) {
                        l = !0, o = e
                    },
                    f: function() {
                        try {
                            c || null == n.return || n.return()
                        } finally {
                            if (l) throw o
                        }
                    }
                }
            }

            function Q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function ee(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function te(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ee(Object(n), !0).forEach((function(t) {
                        ne(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ee(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function ne(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Z(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != Z(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Z(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ae(e) {
                var t = e.board,
                    n = e.keyword,
                    o = e.domainName,
                    l = e.selected,
                    s = e.onSelect,
                    d = e.onDragStart,
                    m = e.onDragDropUpperbar,
                    b = e.onDragDropUnderbar,
                    f = e.onDragDropHighlight,
                    p = e.onClick,
                    y = e.closed,
                    v = void 0 !== y && y,
                    h = e.setBoardDisplayDepth,
                    E = e.empty,
                    g = void 0 !== E && E,
                    O = e.style,
                    N = e.folded,
                    _ = e.isDivider,
                    j = e.onClickFold,
                    w = e.onAddBoard,
                    A = e.onAddCategory,
                    I = e.layerDirectionToTop,
                    T = void 0 !== I && I,
                    C = Object(a.useRef)(),
                    L = Object(a.useRef)(!1);
                Object(a.useEffect)((function() {
                    null != t && t.isNew && (L.current || setTimeout((function() {
                        L.current = !0
                    })))
                }), [t]);
                var D = Object(u.a)().t;
                Object(a.useEffect)((function() {
                    var e = C.current,
                        t = function() {
                            return m()
                        },
                        n = function() {
                            return b(!0)
                        },
                        a = function() {
                            return f()
                        },
                        r = function() {
                            return b()
                        };
                    return g ? e.addEventListener("drop", t) : (e.addEventListener("drop-before", t), e.addEventListener("drop-into-first", n), e.addEventListener("drop-into-last", a), e.addEventListener("drop-after", r)),
                        function() {
                            e.removeEventListener("drop", t), e.removeEventListener("drop-before", t), e.removeEventListener("drop-into-first", n), e.removeEventListener("drop-into-last", a), e.removeEventListener("drop-after", r)
                        }
                }), [f, b, m]);
                var k = function(e) {
                    ! function(e) {
                        oe = !0, le = document.getElementsByClassName("ly_drag_move")[0], ce = e.target, document.body.classList.add("unselectable"), e.target.parentElement.classList.add("dragging");
                        var t = ye(e),
                            n = t.x,
                            a = t.y;
                        be(n, a, !0), W.isMobile ? (e.target.addEventListener("touchmove", de, {
                            passive: !1
                        }), e.target.addEventListener("touchend", me)) : document.body.addEventListener("mousemove", de, {
                            passive: !1
                        });
                        document.body.addEventListener("mouseup", me)
                    }(e), d()
                };
                if (g) return r.a.createElement("li", {
                    className: c()("space", {
                        divider: _
                    }),
                    style: te(te({}, O), _ ? {} : {
                        borderTop: "none"
                    })
                }, r.a.createElement("div", {
                    className: "item",
                    ref: C
                }));
                var B = n ? r.a.createElement(q.a, {
                    keyword: n,
                    ignoreBlank: !0,
                    supportPartial: !1
                }, t.title) : t.title;
                return r.a.createElement("li", {
                    style: O,
                    className: c()({
                        indent: t.displayDepth > 1,
                        divider: _,
                        fold: N,
                        highlight: (null == t ? void 0 : t.isNew) && !L.current,
                        selected: l,
                        group_title: t.bbsType === S.f.GROUP_TITLE
                    }),
                    "data-created": t.isNew
                }, r.a.createElement("div", {
                    ref: C,
                    className: c()("item", {
                        selected: l,
                        closed: v
                    })
                }, r.a.createElement("div", {
                    className: "check"
                }, r.a.createElement("span", {
                    className: "btn_drag",
                    onMouseDown: k,
                    onTouchStart: k
                }, !W.isMobile && r.a.createElement("span", {
                    className: "cst_tooltip"
                }, D("common.grabber.tooltip"))), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_".concat(t.boardNo),
                    checked: l,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        s(t.checked)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "check_".concat(t.boardNo)
                }, r.a.createElement("i", {
                    className: "blind"
                }, D("home.board.select.select")))), t.bbsType === S.f.GROUP_TITLE && r.a.createElement("div", {
                    className: "category",
                    title: B
                }, r.a.createElement("strong", {
                    onClick: function() {
                        return p(t)
                    },
                    style: {
                        zIndex: 10
                    }
                }, B), !i.a.isEmpty(t.subBoardList) && r.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    onClick: j,
                    style: {
                        zIndex: 10
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, D("home.blind.foldmenu.btn")))), t.bbsType !== S.f.GROUP_TITLE && r.a.createElement("div", {
                    className: "name",
                    onClick: function() {
                        return p(t)
                    },
                    title: B
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_indent",
                    onClick: function() {
                        h(t, t.displayDepth > 1 ? 1 : 2)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, D("home.label.indentboard.blind"))), t.displayDepth <= 1 && r.a.createElement("em", {
                    className: t.tenantBoard ? "ico_tenant" : "ico_board"
                }, t.tenantBoard ? D("home.board.blindbtn.groupcompany") : D("home.board.blindbtn.normal")), t.displayDepth > 1 && t.tenantBoard && r.a.createElement("em", {
                    className: "ico_tenant"
                }, D("home.board.blindbtn.groupcompany")), r.a.createElement("span", {
                    className: "name_text"
                }, B), "CUSTOM" === t.readAuthType && r.a.createElement("span", {
                    className: "ico_auth"
                }, r.a.createElement("span", {
                    className: "blind"
                }, "member auth"))), o && r.a.createElement("div", {
                    className: "domain",
                    title: o
                }, o), t.bbsType === S.f.BOARD && r.a.createElement("div", {
                    className: "count"
                }, t.count), t.bbsType !== S.f.GROUP_TITLE && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "type"
                }, t.bbsType === S.f.GROUP_TITLE ? "" : Y(t.listType))), r.a.createElement(H, {
                    board: t,
                    onAddBoard: w,
                    onAddCategory: A,
                    layerDirectionToTop: T
                })))
            }
            ae.propTypes = {
                board: P.a,
                keyword: L.a.string,
                domainName: L.a.string,
                selected: L.a.bool,
                onSelect: L.a.func,
                onDragStart: L.a.func,
                onDragDropUpperbar: L.a.func,
                onDragDropUnderbar: L.a.func,
                onDragDropHighlight: L.a.func,
                onClick: L.a.func,
                closed: L.a.bool,
                setBoardDisplayDepth: L.a.func,
                empty: L.a.bool,
                style: L.a.object,
                folded: L.a.bool,
                isDivider: L.a.bool,
                onClickFold: L.a.func,
                onAddBoard: L.a.func,
                onAddCategory: L.a.func,
                layerDirectionToTop: L.a.bool
            };
            var re = !1,
                oe = !1,
                ce = null,
                le = null,
                ie = null,
                ue = null,
                se = [];

            function de(e) {
                var t, n;
                e.preventDefault();
                var a = ye(e),
                    r = a.x,
                    o = a.y;
                if (be(r, o), pe(), oe && !re) {
                    var c = document.elementFromPoint(r, o).closest(".item");
                    c && function(e, t) {
                        var n = e.getBoundingClientRect(),
                            a = n.top,
                            r = n.height;
                        if (!ce) return;
                        ce.classList.contains("group_title") ? e.parentElement.classList.contains("space") ? he(e, "attach") : (o = e).parentElement.classList.contains("group_title") || o.parentElement.parentElement.parentElement.classList.contains("group_title") || ve(e) ? t > a + r / 2 && e.parentElement.parentElement.lastElementChild === e.parentElement ? he(e, "attach") : ve(e) && (function(e) {
                            return e.parentElement.lastElementChild !== e
                        }(e) || t < a + r / 2 ? he(e, "attach_top") : he(e, "attach")) : (e.parentElement.parentElement.classList.contains("home_board_list") || e.parentElement.parentElement.lastElementChild === e.parentElement) && he(e, t < a + r / 2 ? "attach_top" : "attach") : ve(e) ? he(e, t < a + r / 3 ? "attach_top" : t < a + 2 * r / 3 ? "into-last" : "attach") : e.parentElement.classList.contains("space") ? he(e, "attach") : he(e, t < a + r / 2 ? "attach_top" : "attach");
                        var o;
                        se.push(e)
                    }(c, o)
                }
                null === (t = (n = window).touchmoveCallback) || void 0 === t || t.call(n, e)
            }

            function me(e) {
                if (re = !0, setTimeout((function() {
                        var e;
                        fe(), pe(), null === (e = document.getElementsByClassName("dragging")[0]) || void 0 === e || e.classList.remove("dragging"), document.body.classList.remove("unselectable"), oe = !1, re = !1, ie = null, ue = null
                    }), 0), W.isMobile ? (e.target.removeEventListener("touchmove", de, {
                        passive: !1
                    }), e.target.removeEventListener("touchend", me)) : document.body.removeEventListener("mousemove", de), document.body.removeEventListener("mouseup", me), oe) {
                    var t = ye(e),
                        n = function(e, t) {
                            return document.elementFromPoint(e, t).closest(".item")
                        }(t.x, t.y);
                    n && function(e) {
                        if (fe(), e.parentElement.classList.contains("space")) e.dispatchEvent(Object(k.a)("drop"));
                        else if (e.parentElement.classList.contains("attach_top")) e.dispatchEvent(Object(k.a)("drop-before"));
                        else if (e.parentElement.classList.contains("into-last")) e.dispatchEvent(Object(k.a)("drop-into-last"));
                        else if (ve(e) && !Ee(e)) e.dispatchEvent(Object(k.a)("drop-into-first"));
                        else {
                            var t = function(e) {
                                var t, n = e.parentElement;
                                for (; n && !n.classList.contains("divider");) n = n.previousElementSibling;
                                return null !== (t = n) && void 0 !== t && t.classList.contains("group_title") ? n : null
                            }(e);
                            (ve(ce.closest(".item")) && !!t && Ee(e) ? t.firstElementChild : e).dispatchEvent(Object(k.a)("drop-after"))
                        }
                    }(n)
                }
            }
            var be = i.a.throttle((function(e, t, n) {
                ie || (ie = e), ue || (ue = t), n && (le.style.display = "block", le.style.position = "fixed", le.style.pointerEvents = "none", le.style.willChange = "transform", le.style.top = "".concat(ue, "px"), le.style.left = "".concat(ie, "px"));
                var a = e - ie,
                    r = t - ue;
                le.style.transform = "translate(".concat(a, "px, ").concat(r, "px)")
            }), 10);

            function fe() {
                le.style.cssText = "display:none"
            }

            function pe() {
                var e, t = J(se);
                try {
                    for (t.s(); !(e = t.n()).done;) {
                        var n = e.value,
                            a = n.parentElement.classList;
                        n.parentElement.style.zIndex = "unset", a.remove("attach"), a.remove("attach_top"), a.remove("into-last"), n.classList.remove("attach")
                    }
                } catch (e) {
                    t.e(e)
                } finally {
                    t.f()
                }
                se = []
            }

            function ye(e) {
                var t, n, a, r = (null !== (t = null === (n = e.changedTouches) || void 0 === n ? void 0 : n[0]) && void 0 !== t ? t : null === (a = e.touches) || void 0 === a ? void 0 : a[0]) || e;
                return {
                    x: r.clientX,
                    y: r.clientY
                }
            }

            function ve(e) {
                return e.parentElement.classList.contains("group_title")
            }

            function he(e, t) {
                return e.parentElement.style.zIndex = 10, e.parentElement.classList.add(t)
            }

            function Ee(e) {
                return e.parentElement.nextElementSibling.classList.contains("divider")
            }
            var ge, Oe, Ne, _e = n(1784);

            function je(e) {
                return function(e) {
                    if (Array.isArray(e)) return we(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return we(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? we(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function we(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }! function(e) {
                e.ADD = "ADD", e.MODIFY = "MODIFY"
            }(ge || (ge = {})),
            function(e) {
                e.BOARD_ADMIN = "BOARD_ADMIN", e.READ = "READ", e.WRITE = "WRITE", e.EXCEPTION = "EXCEPTION"
            }(Oe || (Oe = {})),
            function(e) {
                e.MEMBER = "C", e.EMPLOYMENT = "EMPLOYMENT_TYPE", e.ORGUNIT = "G", e.GROUP = "D", e.DOMAIN = "DOMAIN"
            }(Ne || (Ne = {}));
            var Se = function(e, t) {
                    var n = new Set(e.map((function(e) {
                        return e.contactNo
                    })));
                    return t.filter((function(e) {
                        var t = e.contactNo;
                        return !n.has(t)
                    }))
                },
                Ae = function(e) {
                    return i.a.isEmpty(e.authDetailSet)
                },
                Ie = function(e) {
                    return !i.a.isEmpty(e.authDetailSet)
                },
                Te = function(e) {
                    return (null == e ? void 0 : e.writeAuthType) === _e.b.CUSTOM
                },
                Ce = function(e) {
                    return (e.authDetailSet || []).filter((function(e) {
                        return !!e.authType
                    })).map((function(e) {
                        return e.authType
                    }))
                },
                Le = function(e) {
                    return e.contactType === Ne.MEMBER
                },
                De = function(e) {
                    return e.contactType === Ne.GROUP
                },
                ke = function(e, t) {
                    var n = new Map(t.map((function(e) {
                        return e.subBoardList ? [e].concat(je(e.subBoardList)) : e
                    })).flat().map((function(e, t) {
                        return [e.boardNo, t]
                    })));
                    return e.sort((function(e, t) {
                        return n.get(e.boardNo) - n.get(t.boardNo)
                    }))
                },
                Be = n(215);

            function xe(e) {
                var t = e.name,
                    n = e.count,
                    a = Object(u.a)().t;
                return r.a.createElement(Be.a, {
                    className: "ly_drag_move",
                    style: {
                        display: "none"
                    }
                }, r.a.createElement("span", {
                    className: "drag_item"
                }, t), n > 1 && " ".concat(a("home.board.tooltip.multidragdrop", {
                    n: n - 1
                })))
            }
            xe.propTypes = {
                name: L.a.string,
                count: L.a.number
            };
            var Re = "/home/bot-api/admin2/v2/boards";

            function Pe() {
                var e = Object(N.b)(),
                    t = Object(u.a)().t;
                return {
                    sortBoards: function(n) {
                        var a = n.boards;
                        return e.put("".concat(Re, "/sort"), {
                            boards: a
                        }).then((function() {
                            return Object(h.a)(t("home.changesaved.toast")), !0
                        })).catch((function(e) {
                            var n, a;
                            return "INVALID_BOARD_LIST" === (null === (n = e.response) || void 0 === n || null === (a = n.data) || void 0 === a ? void 0 : a.code) ? Object(b.c)({
                                type: "alert",
                                title: t("home.addboard.alert.sametime1"),
                                description: t("home.addboard.alert.sametime2"),
                                onConfirm: function() {
                                    b.c.close()
                                }
                            }) : Object(w.b)(e), !1
                        }))
                    },
                    removeBoards: function(n) {
                        var a = n.boards,
                            r = n.onDelete,
                            o = a.map((function(e) {
                                return {
                                    boardNo: e.boardNo,
                                    bbsType: e.bbsType,
                                    title: e.title
                                }
                            }));
                        return e.post("".concat(Re, "/delete"), {
                            removeBoards: o
                        }).then((function(e) {
                            var n = e.data,
                                a = n.reduce((function(e, t) {
                                    return "FAIL" === t.result ? e + 1 : e
                                }), 0);
                            if (a > 0) {
                                Object(b.c)({
                                    type: "alert",
                                    title: a === o.length ? t("home.board.alert.failAll") : t("home.board.alert.failSome", {
                                        0: o.length,
                                        1: a
                                    }),
                                    onConfirm: b.c.close
                                });
                                var c = new Set(n.filter((function(e) {
                                        return "FAIL" === e.result
                                    })).map((function(e) {
                                        return e.boardNo
                                    }))),
                                    l = o.filter((function(e) {
                                        return !c.has(e.boardNo)
                                    }));
                                return r(l), !1
                            }
                            return r(o), Object(h.a)(t("home.board.toast.delete")), !0
                        })).catch((function(e) {
                            return Object(w.b)(e), !1
                        }))
                    }
                }
            }

            function Me(e) {
                return (Me = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ue(e) {
                return function(e) {
                    if (Array.isArray(e)) return qe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || We(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Fe(e, t, n, a, r, o, c) {
                try {
                    var l = e[o](c),
                        i = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function Ge(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var o = e.apply(t, n);

                        function c(e) {
                            Fe(o, a, r, c, l, "next", e)
                        }

                        function l(e) {
                            Fe(o, a, r, c, l, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function Ve(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || We(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function We(e, t) {
                if (e) {
                    if ("string" == typeof e) return qe(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qe(e, t) : void 0
                }
            }

            function qe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function ze(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function Ye(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ze(Object(n), !0).forEach((function(t) {
                        Ke(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ze(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Ke(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Me(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != Me(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Me(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            Xe.propTypes = {
                boards: L.a.arrayOf(P.a),
                setBoards: L.a.func.isRequired,
                removeBoard: L.a.func.isRequired,
                replaceBoard: L.a.func.isRequired,
                onClickBoard: L.a.func.isRequired,
                boardCount: L.a.number.isRequired,
                boardCategoryCount: L.a.number.isRequired,
                reloadBoards: L.a.func.isRequired,
                commitData: L.a.func.isRequired,
                treeMode: L.a.oneOf(Object.values(d.a)).isRequired,
                setTreeMode: L.a.func.isRequired,
                isDataChanged: L.a.func.isRequired,
                boardChanged: L.a.bool.isRequired,
                onAddBoard: L.a.func.isRequired,
                onAddCategory: L.a.func.isRequired
            };
            var $e = r.a.forwardRef(Xe);

            function Xe(e, t) {
                var n = e.boards,
                    o = e.setBoards,
                    l = e.replaceBoard,
                    s = e.removeBoard,
                    m = e.boardCount,
                    f = e.boardCategoryCount,
                    E = e.onClickBoard,
                    _ = e.reloadBoards,
                    j = e.commitData,
                    A = e.treeMode,
                    I = e.setTreeMode,
                    C = e.isDataChanged,
                    L = e.boardChanged,
                    P = e.onAddBoard,
                    M = e.onAddCategory;
                Object(a.useImperativeHandle)(t, (function() {
                    return {
                        cancelSearch: $e,
                        saveChanges: Ee,
                        cancelChanges: ge,
                        deselectAllItems: fe,
                        unfold: function(e) {
                            Ae[e] && Ie(Ye(Ye({}, Ae), {}, Ke({}, e, !1)))
                        }
                    }
                })), Object(B.c)((function() {
                    return We
                }));
                var U = Ve(Object(a.useState)(!1), 2),
                    F = U[0],
                    W = U[1],
                    q = Object(u.a)().t,
                    z = Object(v.f)(),
                    Y = Object(a.useRef)(),
                    K = Object(N.b)(),
                    $ = Object(p.e)().data,
                    X = $.tenantDomainList,
                    H = $.domainId,
                    Z = Object(p.e)().ui.view,
                    J = Object(O.a)().isFreePlan,
                    Q = Object(d.b)({
                        items: n,
                        getModeWhenSelected: function() {
                            return ze ? d.a.EDIT_BY_SELECT : d.a.EDIT_BY_SELECT_AND_DRAG
                        },
                        setItems: function(e) {
                            return o(e)
                        },
                        isEqualItem: function(e, t) {
                            return e.boardNo + "" == t.boardNo + ""
                        },
                        getSubItems: function(e) {
                            return e.subBoardList
                        },
                        setSubItems: function(e, t) {
                            return e.subBoardList = t
                        },
                        shouldChangeItemsOnDrop: function(e) {
                            return e.every((function(e) {
                                var t;
                                return "GROUP_TITLE" !== e.bbsType || null === (t = e.subBoardList) || void 0 === t || !t.length || e.subBoardList.every((function(e) {
                                    return "GROUP_TITLE" !== e.bbsType
                                }))
                            }))
                        },
                        autoSwitchToViewWhenEmptySelectedItems: !1,
                        autoDeselectAllSuperItems: !1,
                        onDragStart: function(e) {
                            var t, n = e.draggingItems,
                                a = document.getElementsByClassName("ly_drag_move")[0];
                            if (a) {
                                var r = null === (t = n[0]) || void 0 === t ? void 0 : t.title,
                                    o = n.length;
                                a.innerHTML = '<span class="drag_item">'.concat(r, "</span> ").concat(o > 1 ? q("home.board.tooltip.multidragdrop", {
                                    n: o - 1
                                }) : "")
                            }
                        }
                    }),
                    ee = Q.mode,
                    te = Q.setMode,
                    ne = Q.selectItem,
                    ce = Q.selectedItems,
                    le = Q.isSelectedItem,
                    ie = Q.handleSelectItem,
                    ue = Q.handleDragStartItem,
                    se = Q.handleDragDropItemUpperbar,
                    de = Q.handleDragDropItemUnderbar,
                    me = Q.handleDragDropItemHighlight,
                    be = Q.selectAllItems,
                    fe = Q.deselectAllItems,
                    pe = Pe(),
                    ye = pe.sortBoards,
                    ve = pe.removeBoards,
                    he = Object(a.useMemo)((function() {
                        function e(e) {
                            return e.bbsType === S.f.BOARD && "".concat(e.ownerDomainId) === "".concat(H)
                        }
                        return n.reduce((function(t, n) {
                            return e(n) ? t + 1 : n.subBoardList ? t + n.subBoardList.reduce((function(t, n) {
                                return e(n) ? t + 1 : t
                            }), 0) : t
                        }), 0)
                    }), [n, H]);
                Object(a.useEffect)((function() {
                    te(A)
                }), [A]), Object(a.useEffect)((function() {
                    I(ee)
                }), [ee]);
                var Ee = function() {
                        var e = Ge(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        Object(b.c)({
                                            type: "alert",
                                            title: q("common.alert.confirmsave.tit"),
                                            description: q("common.alert.confirmsave.desc.five"),
                                            onConfirm: function() {
                                                b.c.close(), y.a.show(), ye({
                                                    boards: n
                                                }).then((function(e) {
                                                    e && (j(), I(d.a.VIEW))
                                                })).finally((function() {
                                                    y.a.hide()
                                                }))
                                            },
                                            onCancel: b.c.close
                                        });
                                    case 1:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    ge = function() {
                        ee !== d.a.EDIT_BY_SELECT ? C() ? Object(b.c)({
                            type: "alert",
                            title: q("home.board.confirmcancel.tit"),
                            description: q("home.board.confirmcancel.desc"),
                            cancelLabel: q("common.cancel"),
                            confirmLabel: q("common.confirm"),
                            onConfirm: function() {
                                Oe(), b.c.close()
                            },
                            onCancel: b.c.close
                        }) : Oe() : I(d.a.VIEW)
                    },
                    Oe = function() {
                        C() && _(), I(d.a.VIEW)
                    },
                    Ne = function(e) {
                        ee == d.a.VIEW && E(e)
                    },
                    _e = function(e, t) {
                        l(Ye(Ye({}, e), {}, {
                            displayDepth: t
                        }))
                    },
                    je = Object(a.useRef)(),
                    we = function(e) {
                        return function() {
                            var t = new Set(ce.map((function(e) {
                                    return e.boardNo
                                }))),
                                a = new Set(ce.filter((function(e) {
                                    return "GROUP_TITLE" === e.bbsType
                                })).map((function(e) {
                                    var t;
                                    return null === (t = e.subBoardList) || void 0 === t ? void 0 : t.map((function(e) {
                                        return e.boardNo
                                    }))
                                })).flat()),
                                r = new Map(n.map((function(e) {
                                    return e.subBoardList ? [e].concat(Ue(e.subBoardList)) : e
                                })).flat().map((function(e, t) {
                                    return [e.boardNo, t]
                                }))),
                                c = function e(n) {
                                    return n.filter((function(e) {
                                        return !t.has(e.boardNo)
                                    })).map((function(t) {
                                        return null != t && t.subBoardList ? Ye(Ye({}, t), {}, {
                                            subBoardList: e(t.subBoardList)
                                        }) : t
                                    }))
                                }(n),
                                l = ce.filter((function(e) {
                                    return !a.has(e.boardNo)
                                })).sort((function(e, t) {
                                    return r.get(e.boardNo) - r.get(t.boardNo)
                                })),
                                i = "top" === e ? l.concat(c) : c.concat(l);
                            o(i), je.current = e
                        }
                    };
                Object(a.useEffect)((function() {
                    var e, t, n;
                    je.current && ("top" === je.current ? null === (n = et()) || void 0 === n || n.scrollTo(0, 0) : null === (e = et()) || void 0 === e || e.scrollTo(0, null === (t = et()) || void 0 === t ? void 0 : t.scrollHeight), je.current = void 0)
                }), [n]);
                var Se = Ve(Object(a.useState)({}), 2),
                    Ae = Se[0],
                    Ie = Se[1],
                    Te = Ve(Object(a.useState)(!1), 2),
                    Ce = Te[0],
                    Le = Te[1],
                    De = Object(a.useRef)(),
                    Be = Ve(Object(a.useState)(""), 2),
                    Re = Be[0],
                    Me = Be[1],
                    Fe = Ve(Object(a.useState)(!1), 2),
                    We = Fe[0],
                    qe = Fe[1],
                    ze = !!Re,
                    $e = function() {
                        var e;
                        qe(!1), Me(""), null === (e = De.current) || void 0 === e || e.blur()
                    },
                    Xe = Ve(Object(a.useMemo)((function() {
                        if (!Re) return [];
                        var e = Re.replace(/\s/g, "").toLowerCase(),
                            t = function(t) {
                                return t.title.replace(/\s/g, "").toLowerCase().includes(e)
                            },
                            a = n.filter((function(e) {
                                var n;
                                return !!t(e) || !(null === (n = e.subBoardList) || void 0 === n || !n.some(t))
                            })),
                            r = a.reduce((function(e, n) {
                                var a, r;
                                return e + (t(n) ? 1 : 0) + (null !== (a = null === (r = n.subBoardList) || void 0 === r ? void 0 : r.filter(t).length) && void 0 !== a ? a : 0)
                            }), 0);
                        return [a, r]
                    }), [n, Re]), 2),
                    He = Xe[0],
                    Ze = Xe[1];
                Object(a.useEffect)((function() {
                    var e;
                    We && (null === (e = De.current) || void 0 === e || e.focus())
                }), [We, De]);
                var Je = Object(a.useRef)();
                Object(k.e)(Je, (function() {
                    We && $e()
                }));
                var Qe = Object(a.useMemo)((function() {
                        return function e(t) {
                            return t.reduce((function(n, a, r) {
                                var o, c;
                                if (a.empty) return n.concat({
                                    empty: !0,
                                    isDivider: (null === (c = t[t.length - 2]) || void 0 === c ? void 0 : c.bbsType) === S.f.GROUP_TITLE
                                });
                                var l = a.bbsType === S.f.GROUP_TITLE || (null === (o = t[r - 1]) || void 0 === o ? void 0 : o.bbsType) === S.f.GROUP_TITLE,
                                    i = n.concat(Ye(Ye({}, a), {}, {
                                        isDivider: l
                                    }));
                                if (!Ae[a.boardNo] && a.subBoardList) {
                                    var u = e(a.subBoardList);
                                    return i.concat(u)
                                }
                                return i
                            }), [])
                        }([].concat(Ue(We ? n : null != He ? He : n), Ue(ee !== d.a.EDIT_BY_SELECT_AND_DRAG ? [] : [{
                            empty: !0
                        }])))
                    }), [Ae, n, We, He, ee]),
                    et = function() {
                        return Z === p.d.SMALL ? document.documentElement : document.getElementsByClassName("lw_table_scoll")[0]
                    },
                    tt = Object(a.useRef)();
                Object(a.useEffect)((function() {
                    var e = i.a.sum(n.map((function(e) {
                        return 1 + (e.subBoardList || []).length
                    })));
                    if (tt.current) {
                        if (e > tt.current) {
                            var t = et().querySelectorAll("[data-created]");
                            if (0 === t.length) return;
                            var a = Array.from(t).reduce((function(e, t) {
                                return parseInt(e.dataset.created) <= parseInt(t.dataset.created) ? t : e
                            }), t[0]);
                            null == a || a.scrollIntoView({
                                block: "nearest"
                            })
                        }
                        tt.current = e
                    } else tt.current = e
                }), [tt.current, n]), Object(a.useEffect)((function() {
                    if (He && !We) {
                        var e = et();
                        e && (e.scrollTop = 0), te(d.a.VIEW), Ie((function(e) {
                            return Ye(Ye({}, e), He.reduce((function(e, t) {
                                return Ye(Ye({}, e), {}, Ke({}, t.boardNo, !1))
                            }), {}))
                        }))
                    }
                }), [He, We]), Object(x.a)({
                    scrollContainer: et(),
                    disabled: function() {
                        return !(!re && oe)
                    }
                }), Object(a.useEffect)((function() {
                    if (ze)
                        if (0 === Ze) W(!1);
                        else {
                            var e = He.reduce((function(e, t) {
                                var n, a;
                                return e + 1 + (null !== (n = null === (a = t.subBoardList) || void 0 === a ? void 0 : a.length) && void 0 !== n ? n : 0)
                            }), 0);
                            W((null == ce ? void 0 : ce.length) === e)
                        }
                    else if (0 !== f)
                        if ((null == ce ? void 0 : ce.length) === f) {
                            if (0 === n.length) return void W(!1);
                            W(!0)
                        } else W(!1)
                }), [ce, ze, He, Ze]);
                var nt = Object(a.useMemo)((function() {
                    if (X.length <= 0) return !1;
                    var e = function(e) {
                        return e.bbsType === S.f.BOARD && "".concat(e.ownerDomainId) !== H
                    };
                    return n.some((function(t) {
                        return !!e(t) || !!t.subBoardList && t.subBoardList.some(e)
                    }))
                }), [X, n]);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(xe, null), r.a.createElement("section", {
                    className: c()("fix_contents", "home_board", {
                        edit_mode: ee === d.a.EDIT_BY_SELECT_AND_DRAG
                    }),
                    style: {
                        WebkitUserSelect: "none",
                        WebkitTouchCallout: "none",
                        msUserSelect: "none",
                        MozUserSelect: "none"
                    }
                }, ee !== d.a.VIEW && r.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement(G, {
                    disabled: !(null != ce && ce.length),
                    onClick: function() {
                        (null == ce ? void 0 : ce.length) < 1 || (ce.some((function(e) {
                            return "GROUP_TITLE" === e.bbsType
                        })) ? Object(b.c)({
                            type: "alert",
                            title: q("home.archivedboard.alert.catagory1"),
                            description: q("home.archivedboard.alert.catagory2"),
                            onConfirm: b.c.close
                        }) : Object(b.c)({
                            type: "alert",
                            title: q("home.archivedboard.alert.desc1"),
                            description: q("home.archivedboard.alert.desc2"),
                            onConfirm: function() {
                                b.c.close(), y.a.show(), K.post("/home/bot-api/admin2/v2/boards/archive", {
                                    archiveBoards: ke(ce, n).map((function(e) {
                                        return {
                                            bbsNo: e.boardNo,
                                            title: e.title
                                        }
                                    }))
                                }).then((function() {
                                    var e = C();
                                    s(ce), e || (j(), I(d.a.VIEW), z.push(S.c)), fe(), Object(h.a)(q("home.archivedboard.toast1"))
                                })).catch((function(e) {
                                    var t, n, a, r, o, c;
                                    "INVALID_PARAMETER" !== (null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code) ? Object(w.b)(e): Object(b.c)({
                                        type: "alert",
                                        title: q("home.archivedboard.alert.max1"),
                                        description: q("home.archivedboard.alert.max2", {
                                            n: null !== (a = null === (r = e.response) || void 0 === r || null === (o = r.data) || void 0 === o || null === (c = o.data) || void 0 === c ? void 0 : c.archivedBoardSize) && void 0 !== a ? a : "?"
                                        }),
                                        onConfirm: b.c.close
                                    })
                                })).finally((function() {
                                    y.a.hide()
                                }))
                            },
                            onCancel: b.c.close
                        }))
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    disabled: !(null != ce && ce.length),
                    onClick: function() {
                        (null == ce ? void 0 : ce.length) < 1 || Object(b.c)({
                            type: "alert",
                            title: q("home.board.confirmdelete.tit"),
                            description: q("home.board.confirmdelete.desc"),
                            onConfirm: function() {
                                ve({
                                    boards: ce,
                                    onDelete: function(e) {
                                        var t = C();
                                        if (s(e), !t && e.length === ce.length) return j(), void I(d.a.VIEW);
                                        e.forEach((function(e) {
                                            return ie(e)(!1)
                                        }))
                                    }
                                }), b.c.close()
                            },
                            onCancel: b.c.close
                        })
                    }
                }, q("common.delete")), !ze && r.a.createElement("div", {
                    className: "btn_move_cover"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn btn_move_up",
                    onClick: we("top"),
                    disabled: !(null != ce && ce.length)
                }, r.a.createElement("span", {
                    className: "text"
                }, q("home.board.btn.top"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn btn_move_down",
                    onClick: we("bottom"),
                    disabled: !(null != ce && ce.length)
                }, r.a.createElement("span", {
                    className: "text"
                }, q("home.board.btn.bottom"))))), r.a.createElement("div", {
                    className: "search_cover",
                    ref: Je,
                    style: {
                        display: We ? "block" : "none"
                    }
                }, r.a.createElement("span", {
                    className: c()("lw_search", {
                        focus: Ce
                    })
                }, r.a.createElement("label", {
                    htmlFor: "search_input",
                    className: "blind"
                }, q("board.board.plhd.searchboard")), r.a.createElement("input", {
                    id: "search_input",
                    type: "text",
                    className: "lw_input",
                    ref: De,
                    placeholder: q("board.board.plhd.searchboard"),
                    onKeyDown: function(e) {
                        var t, n = e.key;
                        return "Escape" === n ? (qe(!1), void $e()) : "Enter" === n ? Re.trim() ? (qe(!1), void(null === (t = De.current) || void 0 === t || t.blur())) : void Object(b.c)({
                            type: "alert",
                            title: q("common.alert.nosearchword"),
                            onConfirm: function() {
                                var e;
                                qe(!0), null === (e = De.current) || void 0 === e || e.focus(), b.c.close()
                            }
                        }) : void 0
                    },
                    onFocus: function() {
                        return Le(!0)
                    },
                    onBlur: function() {
                        return Le(!1)
                    },
                    value: Re,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        Me(t.value)
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        qe(!1), $e()
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                })))), r.a.createElement("div", {
                    className: "fix_head"
                }, ze ? r.a.createElement("div", {
                    className: "search_result_head"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        return qe(!0)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                })), r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, Re)), r.a.createElement("em", {
                    className: "cnt"
                }, Ze), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_search_reset",
                    onClick: $e
                }, r.a.createElement("i", {
                    className: "blind"
                })))) : r.a.createElement("div", {
                    className: "list_head"
                }, r.a.createElement("h1", null, r.a.createElement("span", {
                    className: "group_name"
                }, q("home.board.lbl.total"), r.a.createElement("em", {
                    className: "cnt"
                }, m)), nt && r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                    className: "group_name"
                }, q("board.board.lbl.mydomain"), r.a.createElement("em", {
                    className: "cnt"
                }, he)), r.a.createElement(T.c, null, r.a.createElement(T.c.Message, null, r.a.createElement(D.a, {
                    i18nKey: "board.board.tooltip.mydomain"
                })))), !J("board") && r.a.createElement("a", {
                    href: "#",
                    className: "list_head_link",
                    onClick: Object(R.a)(Ge(regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (!C()) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.next = 3, Object(g.a)();
                                case 3:
                                    Oe();
                                case 4:
                                    z.push(S.c);
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    }))))
                }, q("home.archivedboard.entry"))), r.a.createElement("div", {
                    className: "task_area"
                }, (Z !== p.d.SMALL || ee === d.a.VIEW) && r.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: function() {
                        return qe(!0)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }))))), r.a.createElement("div", {
                    className: "fix_body"
                }, r.a.createElement("div", {
                    className: "home_board_list_head",
                    ref: Y
                }, r.a.createElement("div", {
                    className: "item"
                }, r.a.createElement("div", {
                    className: "check"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all",
                    onChange: function(e) {
                        e.target.checked ? ze ? Qe.forEach((function(e) {
                            ne(e)
                        })) : be() : fe()
                    },
                    checked: F,
                    disabled: 0 === f
                }), r.a.createElement("label", {
                    htmlFor: "check_all"
                }, r.a.createElement("i", {
                    className: "blind"
                }, q("home.board.lbl.total")))), r.a.createElement("div", {
                    className: "name"
                }, q("home.addboard.lbl.name")), nt && r.a.createElement("div", {
                    className: "domain"
                }, q("board.board.lbl.owneddomain")), r.a.createElement("div", {
                    className: "count"
                }, q("board.board.lbl.postcnt")), r.a.createElement("div", {
                    className: "type"
                }, q("home.board.lbl.boardtype")), r.a.createElement("div", {
                    className: "manage"
                }))), r.a.createElement("div", {
                    className: "lw_table_scoll"
                }, Qe.length > 0 ? r.a.createElement("ul", {
                    className: c()("home_board_list", {
                        owned_domain: nt
                    })
                }, Qe.map((function(e, t) {
                    return function(e) {
                        var t, a = e.style,
                            o = e.index,
                            c = Qe[o];
                        if (c.empty) return r.a.createElement(ae, {
                            empty: !0,
                            style: a,
                            isDivider: c.isDivider,
                            onDragDropUpperbar: de(n[n.length - 1])
                        });
                        var l = function() {
                            if (!nt) return null;
                            if (c.bbsType !== S.f.BOARD) return null;
                            var e = X.find((function(e) {
                                return e.domainId === "".concat(c.ownerDomainId)
                            }));
                            return null == e ? void 0 : e.companyName
                        }();
                        return r.a.createElement(ae, {
                            key: c.boardNo,
                            board: c,
                            domainName: l,
                            keyword: ze && !We ? Re : null,
                            selected: le(c),
                            onSelect: function(e) {
                                e && Ie(Ye(Ye({}, Ae), {}, Ke({}, c.boardNo, !1))), ie(c)(e)
                            },
                            onClick: Ne,
                            onDragStart: ue(c),
                            onDragDropUpperbar: se(c),
                            onDragDropUnderbar: de(c),
                            onDragDropHighlight: me(c),
                            setBoardDisplayDepth: _e,
                            style: a,
                            folded: Ae[c.boardNo],
                            onClickFold: (null === (t = c.subBoardList) || void 0 === t ? void 0 : t.length) > 0 ? function() {
                                return Ie(Ye(Ye({}, Ae), {}, Ke({}, c.boardNo, !Ae[c.boardNo])))
                            } : void 0,
                            isDivider: c.isDivider && 0 !== o,
                            onAddBoard: P,
                            onAddCategory: M,
                            layerDirectionToTop: 2 < o && o >= Qe.length - 3
                        })
                    }({
                        index: t
                    })
                }))) : ze ? r.a.createElement(T.h, {
                    icon: "search",
                    desc: q("home.addboard.search.no_result")
                }) : r.a.createElement(T.h, {
                    icon: "data",
                    desc: q("home.manageboard.empty")
                })), (null == ce ? void 0 : ce.length) > 0 && ee !== d.a.VIEW && r.a.createElement(V, {
                    selectedBoards: ce,
                    onDeselectBoard: ie,
                    onDeselectAll: function() {
                        fe()
                    }
                }))), r.a.createElement("div", {
                    className: "page_btn_area pc_only"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !L,
                    onClick: Ee
                }, q("common.save")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: ge,
                    disabled: ee === d.a.VIEW
                }, q("common.cancel"))))
            }
            var He = n(1694),
                Ze = n(1949),
                Je = n(6);

            function Qe(e, t, n, a, r, o, c) {
                try {
                    var l = e[o](c),
                        i = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function et() {
                var e = Object(N.b)();
                return {
                    getAdmins: function() {
                        var t, n = (t = regeneratorRuntime.mark((function t(n, a) {
                            var r;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (n && !i.a.isEmpty(a)) {
                                            t.next = 2;
                                            break
                                        }
                                        return t.abrupt("return", []);
                                    case 2:
                                        return t.next = 4, e.post("/home/bot-api/admin2/v2/search/admins", {
                                            bbsNo: n,
                                            domainIdList: a
                                        });
                                    case 4:
                                        return r = t.sent, t.abrupt("return", r.data.admins || []);
                                    case 6:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })), function() {
                            var e = this,
                                n = arguments;
                            return new Promise((function(a, r) {
                                var o = t.apply(e, n);

                                function c(e) {
                                    Qe(o, a, r, c, l, "next", e)
                                }

                                function l(e) {
                                    Qe(o, a, r, c, l, "throw", e)
                                }
                                c(void 0)
                            }))
                        });
                        return function(e, t) {
                            return n.apply(this, arguments)
                        }
                    }()
                }
            }
            var tt = n(1712);

            function nt(e) {
                return (nt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function at(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function rt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? at(Object(n), !0).forEach((function(t) {
                        ot(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : at(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function ot(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != nt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != nt(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == nt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ct(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return lt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function lt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var it = function(e) {
                return "/home/bot-api/admin2/v2/boards/".concat(e)
            };

            function ut(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return st(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? st(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function st(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function dt(e) {
                var t = e.category,
                    n = e.maxCategoryNameLength,
                    o = e.onConfirm,
                    c = e.onClose,
                    i = Object(u.a)().t,
                    s = Object(a.useRef)(null),
                    d = ut(Object(a.useState)((function() {
                        return t.categoryName
                    })), 2),
                    m = d[0],
                    b = d[1];
                Object(a.useEffect)((function() {
                    var e;
                    null === (e = s.current) || void 0 === e || e.focus()
                }), []);
                var f = m.trim(),
                    p = Object(a.useMemo)((function() {
                        return Object(l.debounce)((function(e) {
                            var t = e.editedCategory;
                            (0, e.updateCategory)(t)
                        }))
                    }), []);

                function y() {
                    0 !== m.length && (f !== t.categoryName ? p({
                        editedCategory: Object.assign(Object.assign({}, t), {
                            categoryName: f
                        }),
                        updateCategory: o
                    }) : c())
                }
                return r.a.createElement(He.a, null, r.a.createElement(Be.a, {
                    className: "ly_common ly_edit_heading"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, i("home.addboard.addedheading.editalert.title")), r.a.createElement("div", {
                    className: "cont"
                }, r.a.createElement("div", {
                    className: "lwds_tf_cover"
                }, r.a.createElement("input", {
                    ref: s,
                    type: "text",
                    className: "lwds_input",
                    placeholder: i("home.addboard.addedheading.ph"),
                    value: m,
                    onChange: function(e) {
                        var t = e.target.value;
                        t.length > n || b(t)
                    },
                    maxLength: n,
                    onKeyDown: function(e) {
                        "Enter" === e.key && y()
                    }
                }), r.a.createElement("span", {
                    className: "chk_byte"
                }, 0 === m.length ? 0 : r.a.createElement("em", null, m.length), "/".concat(n)))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: c
                }, i("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: y,
                    disabled: 0 === m.length
                }, i("common.confirm"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: c
                }, i("common.close"))))
            }

            function mt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return bt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? bt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function bt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function ft(e) {
                var t = e.categoryNo,
                    n = e.categoryName;
                return "".concat(t, "-").concat(n)
            }

            function pt(e) {
                var t = e.categories,
                    n = e.maxCategoryNameLength,
                    o = e.maxCategoryCount,
                    c = e.disabled,
                    i = e.onChange,
                    s = Object(u.a)().t,
                    d = mt(Object(a.useState)(""), 2),
                    m = d[0],
                    f = d[1],
                    p = m.trim(),
                    y = mt(Object(a.useState)(), 2),
                    v = y[0],
                    h = y[1],
                    E = Object(a.useMemo)((function() {
                        return Object(l.debounce)((function(e) {
                            var t = e.oldCategories,
                                n = e.newCategoryName,
                                a = e.updateCategories;
                            0 !== n.length ? t.length >= o ? Object(b.c)({
                                type: "alert",
                                title: s("home.addboard.addedheading.maxalert.title"),
                                onConfirm: function() {
                                    b.c.close()
                                }
                            }) : t.find((function(e) {
                                return e.categoryName === n
                            })) ? Object(b.c)({
                                type: "alert",
                                title: s("home.addboard.addedheading.overlapalert.title"),
                                onConfirm: function() {
                                    b.c.close()
                                }
                            }) : (a([{
                                categoryNo: 0,
                                categoryName: n
                            }].concat(t)), f("")) : Object(b.c)({
                                type: "alert",
                                title: s("home.addboard.addedheading.blankalert.title"),
                                onConfirm: function() {
                                    b.c.close()
                                }
                            })
                        }))
                    }), [o, s]);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "lw_tr has_input has_line"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, s("home.addboard.heading.lbl")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("div", {
                    className: "lwds_tf_cover"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lwds_input",
                    placeholder: s("home.addboard.addedheading.ph"),
                    maxLength: n,
                    value: m,
                    onChange: function(e) {
                        var t = e.target.value;
                        t.length > n || f(t)
                    },
                    onKeyDown: function(e) {
                        "Enter" === e.key && 0 !== m.length && E({
                            newCategoryName: p,
                            oldCategories: t,
                            updateCategories: i
                        })
                    },
                    disabled: c
                }), r.a.createElement("span", {
                    className: "chk_byte"
                }, 0 === m.length ? 0 : r.a.createElement("em", null, m.length), "/", o), r.a.createElement("button", {
                    type: "button",
                    className: "lwds_button",
                    onClick: function() {
                        E({
                            newCategoryName: p,
                            oldCategories: t,
                            updateCategories: i
                        })
                    },
                    disabled: c || 0 === m.length
                }, s("common.add"))), t.length > 0 && r.a.createElement("strong", {
                    className: "sub_title"
                }, s("home.addboard.addedheading.lbl"), " ", r.a.createElement("em", {
                    className: "cnt"
                }, t.length)), r.a.createElement("ul", {
                    className: "heading_list"
                }, t.map((function(e) {
                    return r.a.createElement("li", {
                        key: ft(e)
                    }, r.a.createElement("span", {
                        className: "added_heading"
                    }, e.categoryName), r.a.createElement("button", {
                        type: "button",
                        className: "btn_edit",
                        onClick: function() {
                            return h(e)
                        },
                        disabled: c
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "edit")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: function() {
                            return n = ft(e), void Object(b.c)({
                                type: "alert",
                                title: s("home.addboard.addedheading.deletealert.title"),
                                description: s("home.addboard.addedheading.deletealert.desc"),
                                onCancel: function() {
                                    b.c.close()
                                },
                                onConfirm: function() {
                                    i(t.filter((function(e) {
                                        return ft(e) !== n
                                    }))), b.c.close()
                                }
                            });
                            var n
                        },
                        disabled: c
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "delete")))
                }))))), v && r.a.createElement(dt, {
                    category: v,
                    maxCategoryNameLength: n,
                    onClose: function() {
                        return h(void 0)
                    },
                    onConfirm: function(e) {
                        v && (0 !== e.categoryName.length ? t.find((function(t) {
                            return t.categoryName === e.categoryName
                        })) ? Object(b.c)({
                            type: "alert",
                            title: s("home.addboard.addedheading.overlapalert.title"),
                            onConfirm: function() {
                                b.c.close()
                            }
                        }) : (i(t.map((function(t) {
                            return ft(t) !== ft(v) ? t : e
                        }))), h(void 0)) : Object(b.c)({
                            type: "alert",
                            title: s("home.addboard.addedheading.blankalert.title"),
                            onConfirm: function() {
                                b.c.close()
                            }
                        }))
                    }
                }))
            }

            function yt(e) {
                var t = e.checked,
                    n = e.onChange,
                    a = e.disabled,
                    o = Object(u.a)().t;
                return r.a.createElement("div", {
                    className: "lw_tr has_line pinned"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, o("home.addboard.notiDefalut.lbl")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("span", {
                    className: "toggle_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: c()("lw_toggle", {
                        disabled: a
                    }),
                    id: "toggle_alarm",
                    disabled: a,
                    checked: t,
                    onChange: function(e) {
                        var t = e.target.checked;
                        return n(t)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "toggle_alarm"
                }, o("home.addboard.notiDefalut.lbl"))), r.a.createElement("p", {
                    className: "noti"
                }, o("home.addboard.notiDefalut.desc1")), r.a.createElement("p", {
                    className: "noti"
                }, o("home.addboard.notiDefalut.desc2"))))
            }

            function vt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ht(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ht(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ht(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Et = function(e) {
                    var t, n = e.description,
                        o = e.onChange,
                        l = e.disabled,
                        i = Object(u.a)().t,
                        s = vt(Object(a.useState)(!1), 2),
                        d = s[0],
                        m = s[1];
                    return r.a.createElement("div", {
                        className: "lw_tr has_input pinned"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("home.addboard.boarddesc.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: c()("textarea_wrap has_cnt", {
                            focus: d,
                            disabled: l
                        }),
                        onFocus: function() {
                            return m(!0)
                        },
                        onBlur: function() {
                            return m(!1)
                        }
                    }, r.a.createElement("label", {
                        htmlFor: "inp02",
                        className: "blind"
                    }, i("home.addboard.boarddesc.lbl")), r.a.createElement("textarea", {
                        cols: 30,
                        rows: 10,
                        placeholder: i("home.addboard.boarddesc.plhd"),
                        value: n || "",
                        onChange: function(e) {
                            var t = e.target;
                            o(t.value.length > 300 ? t.value.slice(0, 300) : t.value)
                        },
                        key: "description",
                        maxLength: 300,
                        disabled: l
                    }), r.a.createElement("span", {
                        className: "cnt"
                    }, 0 === (null !== (t = null == n ? void 0 : n.length) && void 0 !== t ? t : 0) ? 0 : r.a.createElement("em", null, n.length), "/", 300))))
                },
                gt = n(28),
                Ot = ["src", "fallbackSrc"];

            function Nt() {
                return (Nt = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function _t(e) {
                var t, n = e.src,
                    a = e.fallbackSrc,
                    o = function(e, t) {
                        if (null == e) return {};
                        var n, a, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== t.indexOf(a)) continue;
                                    n[a] = e[a]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < o.length; a++) n = o[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, Ot);
                return r.a.createElement("img", Nt({
                    src: n,
                    onError: function() {
                        return e = a, void(t.src = e);
                        var e
                    },
                    ref: function(e) {
                        return t = e
                    }
                }, o))
            }
            _t.propTypes = {
                src: L.a.string,
                fallbackSrc: L.a.string
            };
            var jt = function(e) {
                    var t = e.focus,
                        n = void 0 !== t && t,
                        a = e.member,
                        o = e.searchKeyword,
                        l = void 0 === o ? "" : o,
                        i = e.onRemoveMember,
                        s = e.onClickMember,
                        d = e.renderAuth,
                        m = e.disabled,
                        b = Object(u.a)().t,
                        f = a.companyName,
                        p = a.contactType,
                        y = a.department,
                        v = a.email,
                        h = a.executive,
                        E = a.i18nName,
                        g = a.name,
                        O = a.nickName,
                        N = a.photoUrl,
                        _ = a.title,
                        j = p === Ne.MEMBER ? gt.d : gt.c,
                        w = p === Ne.DOMAIN;
                    return r.a.createElement("li", {
                        className: c()("has_thmb", {
                            focus: n
                        }),
                        onClick: function() {
                            return null == s ? void 0 : s(a)
                        }
                    }, r.a.createElement("div", {
                        className: "thumb"
                    }, r.a.createElement("span", {
                        className: "thumb_area"
                    }, r.a.createElement(_t, {
                        src: N || j,
                        fallbackSrc: j
                    }))), w && r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("strong", {
                        className: "name"
                    }, r.a.createElement(q.a, {
                        keyword: l
                    }, g)))), !w && r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("strong", {
                        className: "name"
                    }, r.a.createElement(q.a, {
                        keyword: l
                    }, g)), r.a.createElement("span", {
                        lang: "en",
                        className: "lang"
                    }, r.a.createElement(q.a, {
                        keyword: l
                    }, E)), r.a.createElement("span", {
                        className: "nick"
                    }, r.a.createElement(q.a, {
                        keyword: l
                    }, O))), r.a.createElement("div", {
                        className: "txt"
                    }, _ && r.a.createElement("strong", {
                        className: "position"
                    }, h ? r.a.createElement("em", null, _) : r.a.createElement(r.a.Fragment, null, _)), y && r.a.createElement("span", {
                        className: "team"
                    }, r.a.createElement(q.a, {
                        keyword: l
                    }, y)), r.a.createElement("span", {
                        className: "corp"
                    }, r.a.createElement(q.a, {
                        keyword: l
                    }, f)), r.a.createElement("span", {
                        className: "email"
                    }, r.a.createElement(q.a, {
                        keyword: l
                    }, v)))), null == d ? void 0 : d(a), i && r.a.createElement("button", {
                        type: "button",
                        className: "remove",
                        onClick: function() {
                            return i(a)
                        },
                        disabled: m
                    }, r.a.createElement("i", null, b("home.label.mmbr.notchecked.btn"))))
                },
                wt = function(e, t) {
                    var n = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var r = 0;
                        for (a = Object.getOwnPropertySymbols(e); r < a.length; r++) t.indexOf(a[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[r]) && (n[a[r]] = e[a[r]])
                    }
                    return n
                },
                St = function(e) {
                    var t = e.emptyLabel,
                        n = e.members,
                        a = e.disabled,
                        o = wt(e, ["emptyLabel", "members", "disabled"]);
                    return r.a.createElement("ul", {
                        className: "member_list results"
                    }, 0 === n.length ? r.a.createElement("li", {
                        className: "empty"
                    }, r.a.createElement("p", null, t || "")) : n.map((function(e) {
                        return r.a.createElement(jt, Object.assign({
                            key: e.contactNo,
                            member: e,
                            disabled: a
                        }, o))
                    })))
                },
                At = n(10),
                It = n(1719);

            function Tt(e) {
                return (Tt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ct(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function Lt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ct(Object(n), !0).forEach((function(t) {
                        Dt(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ct(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Dt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Tt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != Tt(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Tt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function kt(e, t, n, a, r, o, c) {
                try {
                    var l = e[o](c),
                        i = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function Bt(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var o = e.apply(t, n);

                        function c(e) {
                            kt(o, a, r, c, l, "next", e)
                        }

                        function l(e) {
                            kt(o, a, r, c, l, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function xt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Rt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Rt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Rt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function Pt(e) {
                var t = e.onAddMember,
                    n = e.children,
                    o = e.includeCustomGroup,
                    l = void 0 !== o && o,
                    u = e.includeGroup,
                    s = void 0 !== u && u,
                    d = e.domainIdList,
                    m = e.placeholder,
                    b = void 0 === m ? "" : m,
                    f = e.button,
                    p = e.disabled,
                    y = void 0 !== p && p,
                    v = xt(Object(a.useState)(), 2),
                    h = v[0],
                    E = v[1],
                    g = xt(Object(a.useState)({}), 2),
                    O = g[0],
                    _ = g[1],
                    w = xt(Object(a.useState)(!1), 2),
                    A = w[0],
                    I = w[1],
                    T = Object(a.useRef)(),
                    C = Object(N.b)(),
                    L = j(),
                    D = L.domains,
                    B = L.domainId;
                i.a.isEmpty(d) && (d = [B]);
                var x = Object(It.i)(O.contactMemberList),
                    R = x.scrollRef,
                    P = x.focusedItem,
                    M = x.focusedItemIndex,
                    U = x.resetFocusItem,
                    F = x.focusNextItem,
                    G = x.focusPrevItem,
                    V = Object(a.useRef)();
                Object(a.useEffect)((function() {
                    z()
                }), [h]);
                var q = i.a.debounce(function() {
                        var e = Bt(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        V.current = void 0, _({}), E(t);
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(), 500),
                    z = function() {
                        var e = Bt(regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (h) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (!1 !== O.hasMore) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 4:
                                        if (h === T.current.value) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 6:
                                        return e.next = 8, C.post("/home/bot-api/admin2/v2/search/members", {
                                            searchText: h,
                                            domainIdList: d,
                                            includeCustomGroup: l,
                                            includeGroup: s,
                                            pageIndex: 1,
                                            cursor: V.current
                                        });
                                    case 8:
                                        t = e.sent, _(Lt(Lt({}, t.data), {}, {
                                            contactMemberList: Y().concat(O.contactMemberList || [], t.data.contactMemberList)
                                        })), V.current = t.data.cursor, I(!1);
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Y = function() {
                        return V.current || !s ? [] : D.filter((function(e) {
                            return e.companyName.toLowerCase().includes(h.toLowerCase()) && d.includes(parseInt(e.domainId))
                        })).map((function(e) {
                            return {
                                tenantId: parseInt(e.tenantId),
                                domainId: parseInt(e.domainId),
                                contactNo: parseInt(e.domainId),
                                name: e.companyName,
                                contactType: S.g.DOMAIN
                            }
                        }))
                    },
                    K = Object(a.useCallback)((function() {
                        T.current.value = "", E(""), _({})
                    }), []),
                    $ = function(e) {
                        t(e), K()
                    };
                return Object(k.e)([T, R], K), r.a.createElement("div", {
                    className: "srch_member"
                }, r.a.createElement("div", {
                    className: c()("task", {
                        is_typing: !i.a.isEmpty(O)
                    })
                }, r.a.createElement("input", {
                    type: "text",
                    placeholder: b,
                    name: "searchMember",
                    onChange: function(e) {
                        q(e.target.value)
                    },
                    ref: T,
                    onKeyDown: function(e) {
                        if (!i.a.isEmpty(O.contactMemberList) && !W.isMobile) switch (e.keyCode) {
                            case It.d.UP:
                                e.preventDefault(), G();
                                break;
                            case It.d.DOWN:
                                e.preventDefault(), F();
                                break;
                            case It.d.ENTER:
                                e.preventDefault(), P && ($(P), U())
                        }
                    },
                    disabled: y
                }), !i.a.isEmpty(O) && r.a.createElement("ul", {
                    className: "member_list",
                    onScroll: function(e) {
                        var t = e.currentTarget;
                        if (!1 !== O.hasMore) {
                            var n = t.scrollTop,
                                a = t.scrollHeight;
                            if (n + t.clientHeight > .8 * a) {
                                if (A) return;
                                I(!0), z()
                            }
                        }
                    },
                    ref: R
                }, i.a.isEmpty(O.contactMemberList) && r.a.createElement("li", {
                    className: "empty"
                }, r.a.createElement("p", null, At.a.t("home.addboard.search.no_result"))), O.contactMemberList.map((function(e, t) {
                    return r.a.createElement(jt, {
                        key: t,
                        searchKeyword: h,
                        member: e,
                        onClickMember: $,
                        focus: t === M
                    })
                }))), f), n)
            }
            Pt.propTypes = {
                onAddMember: L.a.func.isRequired,
                children: L.a.node,
                includeCustomGroup: L.a.bool,
                includeGroup: L.a.bool,
                domainIdList: L.a.arrayOf(L.a.number),
                placeholder: L.a.string,
                button: L.a.element,
                disabled: L.a.bool
            };
            var Mt = n(1703),
                Ut = function(e, t) {
                    var n = Object(u.a)().t,
                        a = Object(Mt.g)((function(e) {
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    a.close()
                                }
                            }, n("common.cancel")), r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    t(e.selectedItems.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            contactNo: e.id,
                                            contactType: "DOMAIN_USER" === e.kind ? Ne.MEMBER : "DOMAIN_ORGUNIT" === e.kind ? Ne.ORGUNIT : Ne.GROUP,
                                            companyName: e.organizationName,
                                            department: e.orgUnitName,
                                            title: (t = e, n = t.levelName, [t.positionName, n].filter((function(e) {
                                                return !!e
                                            })).join("/"))
                                        });
                                        var t, n
                                    }))), a.close()
                                }
                            }, n("common.confirm")))
                        }), e);
                    return a
                },
                Ft = function(e) {
                    var t = e.members,
                        n = e.onClose,
                        a = Object(u.a)().t;
                    return r.a.createElement(He.a, null, r.a.createElement(Be.a, {
                        className: "ly_common ly_board_admin_list"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, a("home.addboard.manager.admin.header")), r.a.createElement("p", {
                        className: "desc"
                    }, a("home.addboard.manager.admin.desc")), r.a.createElement("div", {
                        className: "cont"
                    }, r.a.createElement("div", {
                        className: "srch_member"
                    }, r.a.createElement(St, {
                        members: t
                    }))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: n
                    }, a("common.confirm"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: n
                    }, a("common.close"))))
                };

            function Gt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Vt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Vt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Vt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Wt = function(e) {
                var t = e.adminAuthList,
                    n = e.useDomainList,
                    o = e.addBoardMasters,
                    c = e.removeBoardMaster,
                    l = e.disabled,
                    i = Object(u.a)().t,
                    s = Gt(Object(a.useState)(!1), 2),
                    d = s[0],
                    m = s[1],
                    b = Object(a.useMemo)((function() {
                        var e = [],
                            n = [];
                        return t.forEach((function(t) {
                            Ae(t) ? n.push(t) : e.push(t)
                        })), {
                            boardMasterList: e,
                            domainAdminList: n
                        }
                    }), [t]),
                    f = b.boardMasterList,
                    p = b.domainAdminList,
                    y = Ut({
                        title: i("home.selectmaster.lyrtit"),
                        inTenantRange: !0,
                        domains: n,
                        excludeAdditionalUser: !0
                    }, (function(e) {
                        return o(e)
                    }));
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "lw_tr has_input has_line"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("home.addboard.manager.lbl")), r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement(Pt, {
                    onAddMember: function(e) {
                        return o([e])
                    },
                    domainIdList: n,
                    placeholder: i("org.advanced.mailinglist.designate.search.plhd"),
                    button: r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return y.open()
                        },
                        disabled: l
                    }, i("home.addboard.exception.contact.btn.add")),
                    disabled: l
                }, r.a.createElement(St, {
                    emptyLabel: i("home.addboard.manager.empty"),
                    members: f,
                    onRemoveMember: c,
                    disabled: l
                })), r.a.createElement("p", {
                    className: "noti"
                }, i("home.addboard.manager.desc1")), r.a.createElement("p", {
                    className: "noti"
                }, r.a.createElement(D.a, {
                    i18nKey: "home.addboard.manager.desc2",
                    components: [r.a.createElement("button", {
                        type: "button",
                        className: "btn_master_list",
                        onClick: function() {
                            return m(!0)
                        }
                    })]
                })))), d && r.a.createElement(Ft, {
                    members: p,
                    onClose: function() {
                        return m(!1)
                    }
                }))
            };

            function qt(e) {
                var t = e.data,
                    n = e.value,
                    a = e.onChange,
                    o = e.disabled,
                    c = function(e) {
                        return "".concat(t.name, "_").concat(e)
                    },
                    l = function(e) {
                        return function() {
                            o || a(e)
                        }
                    };
                return t.items.map((function(e, a) {
                    return r.a.createElement("span", {
                        key: a,
                        className: e.clazz
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: c(e.value),
                        name: t.name,
                        value: e.value,
                        checked: e.value === n,
                        onChange: l(e.value),
                        disabled: o
                    }), r.a.createElement("label", {
                        htmlFor: c(e.value),
                        onClick: l(e.value)
                    }, e.text, e.desc && r.a.createElement("span", null, e.desc)))
                }))
            }
            var zt = "ALL",
                Yt = "MASTER",
                Kt = {
                    name: "notice_option",
                    items: [{
                        text: At.a.t("home.addboard.notice.all.opn"),
                        value: zt,
                        clazz: "radio_cover"
                    }, {
                        text: At.a.t("home.addboard.notice.only.opn"),
                        value: Yt,
                        clazz: "radio_cover"
                    }]
                },
                $t = function(e) {
                    var t = e.authType,
                        n = e.onChange,
                        a = e.disabled,
                        o = Object(u.a)().t;
                    return r.a.createElement("div", {
                        className: "lw_tr has_line"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, o("home.addboard.notice.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("ul", {
                        className: "radio_option_box"
                    }, r.a.createElement(qt, {
                        data: Kt,
                        value: t,
                        onChange: n,
                        disabled: a
                    }))))
                },
                Xt = n(84);

            function Ht(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Zt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Zt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Jt = Je.a.GUIDE_DOCS_URL,
                Qt = function(e) {
                    var t = e.employments,
                        n = e.initEmploymentNos,
                        o = e.useDomainList,
                        c = e.onClose,
                        l = e.onSave,
                        i = Object(u.a)().t,
                        s = Ht(Object(a.useState)(n), 2),
                        d = s[0],
                        m = s[1],
                        b = t.filter((function(e) {
                            var t = e.domainId;
                            return o.includes(t)
                        }));
                    return r.a.createElement(He.a, null, r.a.createElement(Be.a, {
                        className: "ly_common ly_add_employment_type"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, i("home.addboard.exception.emptp.header")), r.a.createElement("div", {
                        className: "cont"
                    }, r.a.createElement("ul", {
                        className: "type_list"
                    }, 0 === b.length ? r.a.createElement("li", {
                        className: "empty"
                    }, r.a.createElement("p", null, r.a.createElement(D.a, {
                        i18nKey: "home.addboard.exception.emptp.none2",
                        components: [r.a.createElement(Xt.a, {
                            key: "0",
                            className: "link",
                            href: "".concat(Jt, "/adm-svcboard-etype")
                        })]
                    }))) : b.map((function(e, t) {
                        return r.a.createElement("li", {
                            key: e.employmentTypeNo
                        }, r.a.createElement("input", {
                            type: "checkbox",
                            className: "lw_checkbox",
                            id: "type".concat(t),
                            checked: d.includes(e.employmentTypeNo),
                            onChange: (n = e.employmentTypeNo, function() {
                                d.includes(n) ? m(d.filter((function(e) {
                                    return e !== n
                                }))) : m(d.concat(n))
                            })
                        }), r.a.createElement("label", {
                            htmlFor: "type".concat(t)
                        }, r.a.createElement("span", null, e.name), r.a.createElement("span", {
                            className: "corp"
                        }, e.domainName)));
                        var n
                    })))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: c
                    }, i("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            var e = t.filter((function(e) {
                                    var t = e.employmentTypeNo;
                                    return d.includes(t) && !n.includes(t)
                                })).map((function(e) {
                                    return {
                                        domainId: e.domainId,
                                        contactNo: e.employmentTypeNo,
                                        contactType: Ne.EMPLOYMENT,
                                        name: e.name,
                                        companyName: e.domainName
                                    }
                                })),
                                a = n.filter((function(e) {
                                    return !d.includes(e)
                                }));
                            l(e, a)
                        }
                    }, i("common.add"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: c
                    }, i("common.close"))))
                };

            function en(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return tn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? tn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function tn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var nn = function(e) {
                var t = e.employments,
                    n = e.initEmploymentNos,
                    o = e.useDomainList,
                    c = e.addMembers,
                    l = e.updateEmployments,
                    i = e.disabled,
                    s = Object(u.a)().t,
                    d = en(Object(a.useState)(!1), 2),
                    b = d[0],
                    f = d[1],
                    p = Ut({
                        inTenantRange: !0,
                        domains: o,
                        withOrgUnit: !0,
                        withGroup: !0,
                        excludeAdditionalUser: !0
                    }, c);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(m.a, {
                    label: s("home.addboard.exception.mmbr.btn.add"),
                    className: "lw_btn_drop btn_more",
                    disabled: i
                }, r.a.createElement(m.a.Item, {
                    onClick: function() {
                        return p.open()
                    }
                }, s("home.addboard.exception.contact.btn.add")), r.a.createElement(m.a.Item, {
                    onClick: function() {
                        return f(!0)
                    }
                }, s("home.addboard.exception.emptp.btn.add"))), b && r.a.createElement(Qt, {
                    onSave: function(e, t) {
                        l(e, t), f(!1)
                    },
                    onClose: function() {
                        return f(!1)
                    },
                    initEmploymentNos: n,
                    employments: t,
                    useDomainList: o
                }))
            };

            function an(e) {
                return function(e) {
                    if (Array.isArray(e)) return cn(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || on(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function rn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || on(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function on(e, t) {
                if (e) {
                    if ("string" == typeof e) return cn(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? cn(e, t) : void 0
                }
            }

            function cn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var ln = function(e) {
                var t = e.adminAuthList,
                    n = e.authExceptionList,
                    o = e.employments,
                    c = e.useDomainList,
                    l = e.onAdd,
                    i = e.onClose,
                    s = Object(u.a)().t,
                    d = rn(Object(a.useState)(n.filter((function(e) {
                        return e.contactType !== Ne.DOMAIN
                    }))), 2),
                    m = d[0],
                    f = d[1],
                    p = m.filter((function(e) {
                        return e.contactType === Ne.EMPLOYMENT
                    })).map((function(e) {
                        return e.contactNo
                    }));
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(He.a, null, r.a.createElement(Be.a, {
                    className: "ly_common ly_board_access"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, s("home.addboard.exception.header")), r.a.createElement("p", {
                    className: "desc"
                }, s("home.addboard.exception.desc")), r.a.createElement("div", {
                    className: "cont"
                }, r.a.createElement(nn, {
                    employments: o,
                    initEmploymentNos: p,
                    useDomainList: c,
                    addMembers: function(e) {
                        var n = Se(t, e);
                        if (0 === n.length) {
                            var a = e.some((function(e) {
                                    var n = t.find((function(t) {
                                        return t.contactNo === e.contactNo
                                    }));
                                    return Ae(n)
                                })),
                                r = s(a ? "home.addboard.auth.public.alert2" : "home.addboard.auth.public.alert");
                            return Object(b.c)({
                                type: "alert",
                                title: r,
                                onConfirm: b.c.close
                            })
                        }
                        var o = Se(m, n),
                            c = [].concat(an(m), an(o));
                        if (c.length > 300) return Object(b.c)({
                            type: "alert",
                            title: s("home.addboard.auth.public.alert3"),
                            onConfirm: b.c.close
                        });
                        f(c)
                    },
                    updateEmployments: function(e, t) {
                        var n = m.filter((function(e) {
                            var n = e.contactNo;
                            return !t.includes(n)
                        })).concat(e);
                        if (n.length > 300) return Object(b.c)({
                            type: "alert",
                            title: s("home.addboard.auth.public.alert3"),
                            onConfirm: b.c.close
                        });
                        f(n)
                    }
                }), r.a.createElement("div", {
                    className: "srch_member"
                }, r.a.createElement(St, {
                    emptyLabel: r.a.createElement(D.a, {
                        i18nKey: "home.empty.exception.mmbr.desc"
                    }),
                    members: m,
                    onRemoveMember: function(e) {
                        var t = e.contactNo;
                        f((function(e) {
                            return e.filter((function(e) {
                                return e.contactNo !== t
                            }))
                        }))
                    }
                }))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: i
                }, s("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        return l(m)
                    }
                }, s("common.add"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: i
                }, s("common.close")))))
            };

            function un(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return sn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? sn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function sn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var dn = {
                    name: "is_public_board",
                    items: [{
                        text: r.a.createElement(z.a, null, (function(e) {
                            return e("home.addboard.auth.public.opn")
                        })),
                        value: !0,
                        clazz: "radio_cover"
                    }, {
                        text: r.a.createElement(z.a, null, (function(e) {
                            return e("home.addboard.auth.private.opn")
                        })),
                        value: !1,
                        clazz: "radio_cover"
                    }]
                },
                mn = function(e) {
                    var t = e.adminAuthList,
                        n = e.authExceptionList,
                        o = e.board,
                        c = e.ownerDomainId,
                        l = e.useDomainList,
                        i = e.userAuthList,
                        s = e.mergeBoard,
                        d = e.addSharedMembers,
                        b = e.changeMemberAuth,
                        f = e.removeSharedMember,
                        p = e.setAuthExceptionList,
                        y = e.updateSharedEmployments,
                        v = e.disabled,
                        h = Object(u.a)().t,
                        E = un(Object(a.useState)([]), 2),
                        g = E[0],
                        O = E[1],
                        N = un(Object(a.useState)(!Te(o)), 2),
                        _ = N[0],
                        j = N[1],
                        w = un(Object(a.useState)(function(e) {
                            return (null == e ? void 0 : e.writeAuthType) === _e.b.ADMIN_ONLY
                        }(o)), 2),
                        S = w[0],
                        A = w[1],
                        I = un(Object(a.useState)(!1), 2),
                        T = I[0],
                        C = I[1],
                        L = i.filter((function(e) {
                            return e.contactType === Ne.EMPLOYMENT
                        })).map((function(e) {
                            return e.contactNo
                        }));
                    return Object(a.useEffect)((function() {
                        _ && S ? (s("isPublicBoard", !1), s("readAuthType", _e.a.ALL), s("writeAuthType", _e.b.ADMIN_ONLY)) : _ && !S ? (s("isPublicBoard", !0), s("readAuthType", _e.a.ALL), s("writeAuthType", _e.b.ALL)) : (s("isPublicBoard", !1), s("readAuthType", _e.a.CUSTOM), s("writeAuthType", _e.b.CUSTOM))
                    }), [_, S]), Object(a.useEffect)((function() {
                        _e.c.getEmploymentTypes().then((function(e) {
                            var t = e.data;
                            O(t.employments)
                        }))
                    }), []), r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "lw_tr has_line pinned"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, r.a.createElement("em", {
                        className: "ico_require"
                    }, r.a.createElement("span", {
                        className: "blind"
                    }, h("home.addboard.reauired.lbl"))), h("home.addboard.auth.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("ul", {
                        className: "radio_option_box"
                    }, r.a.createElement(qt, {
                        data: dn,
                        value: _,
                        onChange: function(e) {
                            j(e)
                        },
                        disabled: v
                    })), _ && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "shared_scope"
                    }, r.a.createElement("div", {
                        className: "shared_scope_box"
                    }, r.a.createElement("p", {
                        className: "shared_scope_desc"
                    }, W.isMobile ? r.a.createElement(D.a, {
                        i18nKey: "home.addboard_mobile.auth.public.desc"
                    }) : r.a.createElement(D.a, {
                        i18nKey: "home.addboard.auth.public.desc"
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_shared_scope",
                        onClick: function() {
                            return C(!0)
                        },
                        disabled: v
                    }, W.isMobile ? r.a.createElement(D.a, {
                        i18nKey: "home.addboard_mobile.auth.public.btn"
                    }) : h("home.addboard.auth.public.btn"))), r.a.createElement("span", {
                        className: "check_cover"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "shared_scope_3",
                        onClick: function(e) {
                            A(e.currentTarget.checked)
                        },
                        defaultChecked: S,
                        disabled: v
                    }), r.a.createElement("label", {
                        htmlFor: "shared_scope_3"
                    }, h("home.addboard.auth.public.btn2"))))), !_ && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "shared_scope"
                    }, r.a.createElement(Pt, {
                        onAddMember: function(e) {
                            return d([e])
                        },
                        domainIdList: l || [c],
                        includeCustomGroup: !0,
                        includeGroup: !0,
                        placeholder: W.isMobile ? h("home.addboard_mobile.auth.private.plhd") : h("home.addboard.auth.private.plhd"),
                        button: r.a.createElement(nn, {
                            employments: g,
                            initEmploymentNos: L,
                            useDomainList: l,
                            addMembers: d,
                            updateEmployments: y,
                            disabled: v
                        }),
                        disabled: v
                    }, r.a.createElement(St, {
                        emptyLabel: h("home.addboard.auth.private.none"),
                        members: i,
                        onRemoveMember: f,
                        disabled: v,
                        renderAuth: function(e) {
                            var n = Ce(e),
                                a = n.includes(Oe.WRITE),
                                o = n.includes(Oe.READ),
                                c = t.some((function(t) {
                                    return t.contactNo === e.contactNo
                                })),
                                l = function() {
                                    switch (!0) {
                                        case c:
                                        case a && o:
                                            return "".concat(h("home.board.write.opt"), "/").concat(h("home.board.read.opt"));
                                        case a:
                                            return h("home.board.write.opt");
                                        case o:
                                            return h("home.board.read.opt");
                                        default:
                                            return ""
                                    }
                                }();
                            return r.a.createElement("div", {
                                className: "btn_auth_cover"
                            }, r.a.createElement(m.a, {
                                rootClassName: "btn_cover",
                                className: "btn_auth",
                                label: l,
                                disabled: v
                            }, r.a.createElement(m.a.Item, {
                                onClick: function() {
                                    b(e, [Oe.WRITE, Oe.READ])
                                }
                            }, h("home.board.writeandread.opt")), !c && a && !o && r.a.createElement(m.a.Item, {
                                disabled: !0
                            }, h("home.board.write.opt")), r.a.createElement(m.a.Item, {
                                onClick: function() {
                                    b(e, [Oe.READ])
                                }
                            }, h("home.board.read.opt"))))
                        }
                    })), r.a.createElement("p", {
                        className: "noti"
                    }, h("home.addboard.auth.private.desc")))))), T && r.a.createElement(ln, {
                        employments: g,
                        adminAuthList: t,
                        authExceptionList: n,
                        useDomainList: l,
                        onAdd: function(e) {
                            p(e), C(!1)
                        },
                        onClose: function() {
                            return C(!1)
                        }
                    }))
                };

            function bn(e) {
                return (bn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function fn(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function pn(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var a = t[n];
                    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(e, yn(a.key), a)
                }
            }

            function yn(e) {
                var t = function(e, t) {
                    if ("object" != bn(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var a = n.call(e, t || "default");
                        if ("object" != bn(a)) return a;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == bn(t) ? t : t + ""
            }

            function vn(e, t) {
                return (vn = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function hn(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, a = gn(e);
                    if (t) {
                        var r = gn(this).constructor;
                        n = Reflect.construct(a, arguments, r)
                    } else n = a.apply(this, arguments);
                    return En(this, n)
                }
            }

            function En(e, t) {
                if (t && ("object" == bn(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function gn(e) {
                return (gn = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var On = function(e) {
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
                    }), t && vn(e, t)
                }(o, e);
                var t, n, a, r = hn(o);

                function o() {
                    return fn(this, o), r.apply(this, arguments)
                }
                return t = o, (n = [{
                    key: "getFrameTitle",
                    value: function(e) {
                        return this.get("/v2/api/manager/templates/frames/link/".concat(e)).then((function(e) {
                            return e.data.frameTitle
                        }))
                    }
                }]) && pn(t.prototype, n), a && pn(t, a), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), o
            }(n(42).a);
            On.servicePath = "/template";
            var Nn = new On;

            function _n(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return jn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? jn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function jn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var wn = Je.a.TEMPLATE_URL,
                Sn = function(e) {
                    var t = e.ownerDomainId,
                        n = e.ownerCorpName,
                        o = e.frameLinkId,
                        c = e.onChange,
                        l = e.disabled,
                        i = Object(u.a)().t,
                        d = Object(p.e)().data.domainId,
                        m = Object(p.e)().ui.view,
                        f = Object(s.h)(),
                        y = _n(Object(a.useState)(), 2),
                        v = y[0],
                        h = y[1],
                        E = _n(Object(a.useState)(), 2),
                        g = E[0],
                        O = E[1],
                        N = _n(Object(A.a)({
                            hash: "select-template",
                            preserve: ["add"]
                        }), 2),
                        _ = N[0],
                        j = N[1],
                        w = _n(Object(a.useState)(), 2),
                        S = w[0],
                        I = w[1],
                        T = Object(a.useRef)(null),
                        C = Object(a.useRef)(null);
                    return Object(a.useEffect)((function() {
                        o ? Nn.getFrameTitle(o).then((function(e) {
                            h(e), c({
                                frameLinkId: o,
                                frameTitle: e
                            })
                        })) : h(void 0)
                    }), [o]), Object(a.useEffect)((function() {
                        m !== p.d.SMALL ? I({
                            width: "540px",
                            height: "620px",
                            padding: "0"
                        }) : I(void 0)
                    }), [m]), Object(a.useEffect)((function() {
                        if (!gt.a)
                            if (g) {
                                var e = Object.entries({
                                    width: 744,
                                    height: 800,
                                    toolbar: "no",
                                    location: "no",
                                    status: "no",
                                    menubar: "no",
                                    scrollbars: "yes",
                                    resizable: "yes",
                                    top: (window.screen.availHeight - 800) / 2,
                                    left: (window.screen.availWidth - 744) / 2
                                }).map((function(e) {
                                    return e.join("=")
                                })).join(",");
                                T.current = window.open(g.url, "works-template-frames", e)
                            } else T.current && T.current.close()
                    }), [g]), Object(a.useEffect)((function() {
                        var e = function(e) {
                            var t, n;
                            if (e.origin === new URL(wn).origin) switch (null === (t = e.data) || void 0 === t ? void 0 : t.type) {
                                case "WORKS_TEMPLATE_FRAMEINFO":
                                    var a = e.data,
                                        r = a.frameLinkId,
                                        o = void 0 === r ? null : r,
                                        l = a.title,
                                        i = void 0 === l ? null : l;
                                    h(i), c({
                                        frameLinkId: o,
                                        frameTitle: i
                                    }), gt.a && _ ? f.goBack() : (null === (n = T.current) || void 0 === n || n.close(), j.deactivate());
                                    break;
                                case "TEMPLATE_ERROR_CLOSE":
                                    gt.a && _ ? f.goBack() : j.deactivate()
                            }
                        };
                        return window.addEventListener("message", e),
                            function() {
                                window.removeEventListener("message", e)
                            }
                    }), [c]), Object(a.useEffect)((function() {
                        if (window.oneapp && _) {
                            var e = function(e) {
                                var t;
                                C.current && (e.stopImmediatePropagation(), null === (t = C.current.contentWindow) || void 0 === t || t.postMessage({
                                    type: "TEMPLATE_ANDROID_BACK_KEY"
                                }, "*"))
                            };
                            return window.addEventListener("backKeyPressed", e, !0),
                                function() {
                                    window.removeEventListener("backKeyPressed", e)
                                }
                        }
                    }), [_]), r.a.createElement("div", {
                        className: "lw_tr has_line has_input"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, i("home.addboard.template")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "template_cover"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_template",
                        onClick: function() {
                            if (t !== d) return Object(b.c)({
                                type: "alert",
                                title: i("home.addboard.template_alert", {
                                    domainName: n
                                }),
                                onConfirm: b.c.close
                            });
                            O({
                                url: "".concat(wn, "/frames?service=home&defaultBoardFrame").concat(o ? "&frameLinkId=".concat(o) : "")
                            }), gt.a && j.activate()
                        },
                        disabled: l
                    }, i("home.addboard.template_btn")), r.a.createElement("span", {
                        className: "template_name"
                    }, o ? v : i("home.addboard.template_notuse"))), r.a.createElement("p", {
                        className: "noti"
                    }, i("home.addboard.template_desc"))), gt.a && g && _ && r.a.createElement(He.a, null, r.a.createElement(Be.a, {
                        className: "ly_common ly_fadein ly_page",
                        style: S
                    }, r.a.createElement("iframe", {
                        title: "template_iframe",
                        src: "".concat(g.url, "&mobile"),
                        style: {
                            width: "100%",
                            height: "100%",
                            border: 0
                        },
                        ref: C
                    }))))
                },
                An = function(e) {
                    var t, n = e.title,
                        a = e.onChange,
                        o = e.disabled,
                        c = Object(u.a)().t;
                    return r.a.createElement("div", {
                        className: "lw_tr has_input pinned"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, r.a.createElement("em", {
                        className: "ico_require"
                    }, r.a.createElement("span", {
                        className: "blind"
                    }, c("home.addboard.reauired.lbl"))), c("audit.log.admin.detail.home_exception.title")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "input_box has_cnt"
                    }, r.a.createElement("label", {
                        htmlFor: "input_title",
                        className: "blind"
                    }, c("audit.log.admin.detail.home_exception.title")), r.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        id: "input_title",
                        placeholder: c("home.addboard.alert.noname"),
                        value: n || "",
                        onChange: function(e) {
                            var t = e.target;
                            a(t.value)
                        },
                        maxLength: 60,
                        disabled: o
                    }), r.a.createElement("span", {
                        className: "cnt"
                    }, 0 === (null !== (t = null == n ? void 0 : n.length) && void 0 !== t ? t : 0) ? 0 : r.a.createElement("em", null, (null == n ? void 0 : n.length) || 0), "/", 60))))
                },
                In = {
                    name: "boardListType",
                    items: [{
                        text: r.a.createElement(z.a, null, (function(e) {
                            return e("home.board.tableaction.boardtype")
                        })),
                        clazz: "radio_cover type_list",
                        value: S.e.LIST
                    }, {
                        text: r.a.createElement(z.a, null, (function(e) {
                            return e("home.board.tableaction.previewtype")
                        })),
                        clazz: "radio_cover type_preview",
                        value: S.e.PREVIEW
                    }, {
                        text: r.a.createElement(z.a, null, (function(e) {
                            return e("home.board.tableaction.albumtype")
                        })),
                        clazz: "radio_cover type_album",
                        value: S.e.ALBUM
                    }]
                },
                Tn = function(e) {
                    var t = e.listType,
                        n = e.onChange,
                        a = e.disabled,
                        o = Object(u.a)().t;
                    return r.a.createElement("div", {
                        className: "lw_tr has_line"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, o("mmbr.mmbrinfo.sns.input.plhd")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "slt_group"
                    }, r.a.createElement(qt, {
                        data: In,
                        value: t,
                        onChange: function(e) {
                            n(e)
                        },
                        disabled: a
                    }))))
                },
                Cn = Je.a.GUIDE_DOCS_URL,
                Ln = function(e) {
                    var t = e.reactionUse,
                        n = e.onChange,
                        a = e.disabled,
                        o = Object(u.a)().t;
                    return r.a.createElement("div", {
                        className: "lw_tr has_line"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, o("home.addboard.reaction.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("span", {
                        className: "toggle_cover"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "board_reaction",
                        checked: t,
                        onChange: function(e) {
                            return n(e.target.checked)
                        },
                        disabled: a
                    }), r.a.createElement("label", {
                        htmlFor: "board_reaction"
                    }, o("home.addboard.reaction.lbl"))), r.a.createElement("p", {
                        className: "noti"
                    }, r.a.createElement(D.a, {
                        i18nKey: "home.noti.addboard.reaction",
                        components: [r.a.createElement(Xt.a, {
                            className: "link_reaction",
                            href: "".concat(Cn, "/adm-svcbd-react")
                        })]
                    }))))
                },
                Dn = n(46),
                kn = n(216);

            function Bn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return xn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Rn = {
                    transform: "translateZ(0)"
                },
                Pn = function(e) {
                    var t = e.initDomainIds,
                        n = e.onSave,
                        o = e.domains,
                        l = e.ownerDomainId,
                        s = e.disabled,
                        d = Object(u.a)().t,
                        m = Bn(Object(a.useState)(!1), 2),
                        b = m[0],
                        f = m[1],
                        p = Bn(Object(a.useState)([]), 2),
                        y = p[0],
                        v = p[1],
                        h = Bn(Object(a.useState)([]), 2),
                        E = h[0],
                        g = h[1],
                        O = Object(a.useCallback)((function() {
                            g(i.a.cloneDeep(y)), f(!1)
                        }), [y]),
                        N = Object(k.d)(O, [O]);
                    return Object(a.useEffect)((function() {
                        var e = o.filter((function(e) {
                            return null == t ? void 0 : t.includes(e.domainId)
                        }));
                        v(e), g(e)
                    }), [t, o]), r.a.createElement("div", {
                        className: "corp_list_area"
                    }, r.a.createElement("div", {
                        className: c()("lw_selectbox", {
                            on: b,
                            disabled: s
                        }),
                        ref: N
                    }, r.a.createElement("div", {
                        className: "lw_selectbox_label",
                        onClick: function() {
                            s || f(!b)
                        }
                    }, At.a.t("home.addboard.groupcompany.btn.select")), r.a.createElement("div", {
                        className: "selectbox_layer",
                        style: {
                            zIndex: 100
                        }
                    }, r.a.createElement("div", {
                        className: "scrl"
                    }, r.a.createElement("ul", {
                        className: "corp_list"
                    }, r.a.createElement("li", null, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check01",
                        name: "corp",
                        onChange: function(e) {
                            e.currentTarget.checked ? g(o) : g(o.filter((function(e) {
                                return e.domainId === l
                            })))
                        },
                        checked: E.length === o.length
                    }), r.a.createElement("label", {
                        htmlFor: "check01"
                    }, d("mmbr.mmbrinfodownload.selectall.lbl"))), !i.a.isEmpty(o) && o.map((function(e) {
                        return r.a.createElement("li", {
                            key: e.domainId
                        }, r.a.createElement("input", {
                            type: "checkbox",
                            className: "lw_checkbox",
                            id: "id_".concat(e.domainId),
                            name: "corp",
                            checked: E.some((function(t) {
                                return t.domainId === e.domainId
                            })),
                            disabled: e.domainId === l,
                            onChange: (t = e, function() {
                                E.some((function(e) {
                                    return e.domainId === t.domainId
                                })) ? g(E.filter((function(e) {
                                    return e.domainId !== t.domainId
                                }))) : g([t].concat(E))
                            })
                        }), r.a.createElement("label", {
                            htmlFor: "id_".concat(e.domainId)
                        }, e.companyName));
                        var t
                    })))), r.a.createElement("div", {
                        className: "btn_group"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: O
                    }, d("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            n(E), f(!1)
                        }
                    }, d("common.save"))))), r.a.createElement("div", {
                        className: "selected_list_box"
                    }, r.a.createElement("ul", {
                        className: "selected_list",
                        style: Rn
                    }, !i.a.isEmpty(y) && y.map((function(e) {
                        return r.a.createElement("li", {
                            key: e.domainId,
                            style: Rn
                        }, r.a.createElement("span", {
                            className: "item",
                            style: Rn
                        }, e.companyName))
                    })))))
                };

            function Mn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Un(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Un(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Un(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Fn = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Gn = function(e) {
                    var t = e.useTenantBoard,
                        n = e.ownerDomainId,
                        o = e.domains,
                        c = e.useDomainList,
                        l = e.onChange,
                        i = e.onSaveTenantBoard,
                        s = e.disabled,
                        d = Object(u.a)().t,
                        m = Mn(Object(a.useState)(t), 2),
                        f = m[0],
                        p = m[1],
                        y = Object(kn.c)((function() {
                            return Fn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.abrupt("return", Dn.h.filterDomainsByServiceAuth(o, "home"));
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), o);
                    return Object(a.useEffect)((function() {
                        l(f)
                    }), [f]), r.a.createElement("div", {
                        className: "lw_tr has_line pinned"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, d("home.addboard.groupcompany.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("span", {
                        className: "toggle_cover"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "board_toggle_2",
                        checked: f,
                        onChange: function() {
                            f ? Object(b.c)({
                                type: "alert",
                                title: d("home.addboard.groupcompany.confirmchange1"),
                                description: d("home.addboard.groupcompany.confirmchange2"),
                                confirmLabel: d("home.addboard.groupcompany.opn.notusealert"),
                                onConfirm: function() {
                                    p(!1), b.c.close()
                                },
                                onCancel: b.c.close
                            }) : p(!0)
                        },
                        disabled: s
                    }), r.a.createElement("label", {
                        htmlFor: "board_toggle_2"
                    }, d("home.addboard.groupcompany.lbl"))), r.a.createElement("p", {
                        className: "noti"
                    }, d("home.noti.addboard.group")), r.a.createElement("p", {
                        className: "noti"
                    }, d("home.noti.addboard.group2")), f && r.a.createElement(Pn, {
                        initDomainIds: c,
                        ownerDomainId: n,
                        domains: null != y ? y : [],
                        onSave: i,
                        disabled: s
                    })))
                };

            function Vn(e) {
                return (Vn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Wn(e) {
                return function(e) {
                    if (Array.isArray(e)) return Kn(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Yn(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function qn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Vn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != Vn(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Vn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function zn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || Yn(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Yn(e, t) {
                if (e) {
                    if ("string" == typeof e) return Kn(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Kn(e, t) : void 0
                }
            }

            function Kn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var $n = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, o) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Xn = function(e) {
                    var t, n = e.boardNo,
                        o = e.previousBoard,
                        l = e.ownerDomainId,
                        s = e.onClose,
                        d = e.onSave,
                        m = e.disabled,
                        f = Object(u.a)().t,
                        y = Object(p.e)().data,
                        v = y.domainId,
                        h = y.tenantDomainList,
                        E = et().getAdmins,
                        O = function(e, t) {
                            var n = j().domains,
                                a = Object(N.b)(),
                                r = Object(tt.a)([function() {
                                    return null == t ? a.get(it(e)) : a.resourceDomain(t).get(it(e))
                                }, function() {
                                    return _e.c.getEmploymentTypes()
                                }], (function(e) {
                                    var t = ct(e, 2),
                                        n = t[0],
                                        a = t[1],
                                        r = function(e) {
                                            var t = a.data.employments;
                                            return (e || []).filter((function(e) {
                                                var n = e.contactType,
                                                    a = e.contactNo;
                                                return n !== S.g.EMPLOYMENT || t.some((function(e) {
                                                    return e.employmentTypeNo === a
                                                }))
                                            })).map((function(e) {
                                                if (e.contactType === S.g.EMPLOYMENT) {
                                                    var n = t.find((function(t) {
                                                        return t.employmentTypeNo === e.contactNo
                                                    }));
                                                    return rt(rt({}, e), {}, {
                                                        name: null == n ? void 0 : n.name,
                                                        companyName: null == n ? void 0 : n.domainName
                                                    })
                                                }
                                                return e
                                            }))
                                        },
                                        o = r(n.data.authExceptionList),
                                        c = r(d(n.data.userAuthList));
                                    return rt(rt({}, n.data), {}, {
                                        authExceptionList: o,
                                        userAuthList: c
                                    })
                                }), (function(e) {
                                    var t, n;
                                    return {
                                        code: null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code
                                    }
                                })),
                                o = r.data,
                                c = r.errorData,
                                l = r.reloadData,
                                u = r.mergeData,
                                s = r.getOriginalData,
                                d = function(e) {
                                    return e.map((function(e) {
                                        return e.contactType === S.g.DOMAIN ? rt(rt({}, e), {}, {
                                            name: (t = e.contactNo, null == n || null === (a = n.find((function(e) {
                                                return e.domainId === t
                                            }))) || void 0 === a ? void 0 : a.companyName)
                                        }) : e;
                                        var t, a
                                    }))
                                },
                                m = function(e) {
                                    l(it(e))
                                };
                            if (i.a.isEmpty(o)) return {
                                reloadBoard: m,
                                errorData: c
                            };
                            var b = o.board,
                                f = o.useDomainList,
                                p = o.adminAuthList,
                                y = o.userAuthList,
                                v = o.authExceptionList;
                            return {
                                board: b,
                                ownerDomainId: o.ownerDomainId,
                                ownerCorpName: o.ownerCorpName,
                                isOwnerTemplateUse: o.isOwnerTemplateUse,
                                useDomainList: f,
                                adminAuthList: p,
                                userAuthList: y,
                                authExceptionList: v,
                                preventUpdateTemplate: o.preventUpdateTemplate,
                                categories: o.categories,
                                mergeData: u,
                                reloadBoard: m,
                                isDataChanged: function(e) {
                                    var t = e.board,
                                        n = e.useDomainList,
                                        a = e.adminAuthList,
                                        r = e.userAuthList,
                                        o = e.authExceptionList,
                                        c = e.categories,
                                        l = s(),
                                        u = function(e, t) {
                                            return i.a.isEqual(null != e ? e : null, null != t ? t : null)
                                        };
                                    return !(u(i.a.omit(l.board, "frameTitle"), i.a.omit(t, "frameTitle")) && u(l.useDomainList, n) && u(l.adminAuthList, a) && u(l.userAuthList, r) && u(l.authExceptionList, o) && u(l.categories, c))
                                },
                                errorData: c
                            }
                        }(n, l),
                        _ = O.board,
                        A = O.useDomainList,
                        I = O.adminAuthList,
                        T = O.userAuthList,
                        C = O.authExceptionList,
                        L = O.mergeData,
                        D = O.isDataChanged,
                        k = O.errorData,
                        B = O.ownerDomainId,
                        x = O.ownerCorpName,
                        R = O.isOwnerTemplateUse,
                        P = O.categories,
                        M = Object(a.useMemo)((function() {
                            return h.map((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    domainId: parseInt(e.domainId, 10)
                                })
                            }))
                        }), []),
                        U = zn(Object(a.useState)(!1), 2),
                        F = U[0],
                        G = U[1],
                        V = n <= 0 || F ? ge.ADD : ge.MODIFY,
                        W = zn(Object(a.useState)(""), 2),
                        q = W[0],
                        z = W[1],
                        Y = zn(Object(a.useState)(""), 2),
                        K = Y[0],
                        $ = Y[1],
                        X = zn(Object(a.useState)(S.e.LIST), 2),
                        H = X[0],
                        Z = X[1],
                        J = zn(Object(a.useState)(), 2),
                        Q = J[0],
                        ee = J[1],
                        te = zn(Object(a.useState)(!0), 2),
                        ne = te[0],
                        ae = te[1],
                        re = zn(Object(a.useState)(Yt), 2),
                        oe = re[0],
                        ce = re[1],
                        le = zn(Object(a.useState)(null === (t = null == _ ? void 0 : _.useReaction) || void 0 === t || t), 2),
                        ie = le[0],
                        ue = le[1],
                        se = zn(Object(a.useState)(V === ge.ADD), 2),
                        de = se[0],
                        me = se[1],
                        be = Object(a.useRef)(),
                        fe = Object(a.useRef)(null),
                        pe = function() {
                            return null == T ? void 0 : T.filter((function(e) {
                                return e.contactType !== Ne.DOMAIN || A.includes(e.contactNo)
                            }))
                        },
                        ye = function(e, t) {
                            be.current && (be.current = Object.assign(Object.assign({}, be.current), qn({}, e, t)))
                        },
                        ve = function(e) {
                            var t = e ? e.slice(0, 60) : "";
                            z(t), ye("title", t)
                        },
                        he = function(e) {
                            $(e), ye("description", e)
                        },
                        Ee = function(e) {
                            Z(e), ye("listType", e)
                        },
                        je = function(e) {
                            ee(e), ye("frameLinkId", e)
                        },
                        we = function(e) {
                            ce(e), ye("noticeAuthType", e)
                        },
                        ke = function(e) {
                            ue(e), ye("useReaction", e)
                        },
                        xe = function(e) {
                            ae(e), ye("boardDefaultNotification", e)
                        },
                        Re = function(e) {
                            var t = T.filter((function(t) {
                                return t.contactNo === e.contactNo
                            }));
                            return !!t.length && 1 === Ce(t[0]).length
                        },
                        Pe = function() {
                            return $n(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!D({
                                                    board: be.current,
                                                    useDomainList: A,
                                                    adminAuthList: I,
                                                    userAuthList: T,
                                                    authExceptionList: C,
                                                    categories: P
                                                })) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(g.a)();
                                        case 3:
                                            s();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return Object(a.useEffect)((function() {
                        var e, t;
                        _ && (be.current = Object.assign({}, _), z(_.title), $(_.description), Z(_.listType), ee(_.frameLinkId), ce(_.noticeAuthType), ue(null === (e = null == _ ? void 0 : _.useReaction) || void 0 === e || e), ae(null === (t = null == _ ? void 0 : _.boardDefaultNotification) || void 0 === t || t))
                    }), [_]), Object(a.useEffect)((function() {
                        o && (ve("".concat(o.title, " (1)")), he(""), Ee(S.e.LIST), je(void 0), we(Yt), ke(!0), xe(!0))
                    }), [o]), Object(a.useEffect)((function() {
                        k && Object(w.b)({
                            response: {
                                data: k
                            }
                        }, (function() {
                            s(), b.c.close()
                        }))
                    }), [k]), Object(a.useEffect)((function() {
                        if (L) {
                            var e = pe();
                            i.a.isEqual(e, T) || L({
                                userAuthList: pe()
                            })
                        }
                    }), [A]), Object(Ze.a)({
                        excludeStatues: ["RESIGN", "AWAITING"]
                    }), i.a.isEmpty(_) ? null : r.a.createElement(He.a, null, r.a.createElement(Be.a, {
                        className: c()("ly_common ly_fadein ly_page ly_add_board", {
                            folded: de
                        })
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, V === ge.ADD ? f("home.addboard.tit") : f("audit.log.note.action.board_modify")), r.a.createElement("div", {
                        className: "btn_box"
                    }, V === ge.ADD && r.a.createElement("button", {
                        type: "button",
                        className: "btn_board_add",
                        onClick: function() {
                            d && (d({
                                board: Object.assign(Object.assign({}, be.current), F ? {
                                    bbsNo: -1,
                                    boardNo: -1
                                } : {}),
                                useDomainList: A,
                                adminAuthList: I.filter(Ie),
                                userAuthList: T,
                                authExceptionList: C,
                                categories: P,
                                preventUpdateTemplate: !1,
                                saveAndContinue: !0
                            }), fe.current && (fe.current.scrollTop = 0))
                        }
                    }, f("home.addboard.continue.btn")), V === ge.MODIFY && v === "".concat(B) && !m && r.a.createElement("button", {
                        type: "button",
                        className: "btn_board_add",
                        onClick: function() {
                            G(!0), ve("".concat(q, " ").concat(f("home.addboard.copy.title"))), fe.current && (fe.current.scrollTop = 0)
                        }
                    }, f("home.addboard.copy.btn")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: Pe,
                        disabled: m
                    }, f("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            null == d || d({
                                board: Object.assign(Object.assign({}, be.current), F ? {
                                    bbsNo: -1,
                                    boardNo: -1
                                } : {}),
                                useDomainList: A,
                                adminAuthList: I.filter(Ie),
                                userAuthList: T,
                                authExceptionList: C,
                                categories: P,
                                preventUpdateTemplate: !1
                            })
                        },
                        disabled: m
                    }, V === ge.ADD ? f("common.add") : f("common.save"))), r.a.createElement("div", {
                        className: "scroller",
                        ref: fe
                    }, r.a.createElement("em", {
                        className: "notice"
                    }, f("home.addboard.reauired.lbl")), r.a.createElement("div", {
                        className: "lw_table tb_board_info"
                    }, r.a.createElement(An, {
                        title: q,
                        onChange: ve,
                        disabled: m
                    }), r.a.createElement(Et, {
                        description: K,
                        onChange: he,
                        disabled: m
                    }), (null == M ? void 0 : M.length) > 1 && (Je.g || (null == M ? void 0 : M.length) < 100) && r.a.createElement(Gn, {
                        useTenantBoard: !!_.tenantBoard,
                        onChange: function(e) {
                            if (ye("tenantBoard", e), !e) {
                                var t = function(e) {
                                    return e.domainId === B
                                };
                                L({
                                    useDomainList: A.filter((function(e) {
                                        return e === B
                                    })),
                                    adminAuthList: I.filter(t),
                                    authExceptionList: null == C ? void 0 : C.filter(t),
                                    userAuthList: null == T ? void 0 : T.filter(t)
                                })
                            }
                        },
                        useDomainList: A,
                        ownerDomainId: B,
                        domains: M,
                        onSaveTenantBoard: function(e) {
                            return $n(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a, r, o, c, l, i;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return a = e.map((function(e) {
                                                return e.domainId
                                            })), r = function(e) {
                                                var t = e.domainId;
                                                return a.includes(t)
                                            }, t.next = 4, E(n, a);
                                        case 4:
                                            o = t.sent, c = o.filter(Ae), l = c.map((function(e) {
                                                return e.contactNo
                                            })), i = function(e) {
                                                var t = e.contactNo;
                                                return !l.includes(t)
                                            }, L({
                                                useDomainList: a,
                                                adminAuthList: c.concat(I.filter(Ie).filter(r).filter(i)),
                                                authExceptionList: null == C ? void 0 : C.filter(r),
                                                userAuthList: null == T ? void 0 : T.filter(r)
                                            });
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        disabled: m
                    }), r.a.createElement(mn, {
                        authExceptionList: C,
                        board: _,
                        useDomainList: A,
                        adminAuthList: I,
                        ownerDomainId: B,
                        userAuthList: T,
                        mergeBoard: ye,
                        setAuthExceptionList: function(e) {
                            L({
                                authExceptionList: e
                            })
                        },
                        addSharedMembers: function(e) {
                            var t = Se(T, e);
                            if (0 === t.length) {
                                var n = e.every(Le) ? f("home.addboard.alert.alreadyaddmember") : e.every(De) ? f("home.addboard.alert.alreadyaddgroup") : f("home.alert.group.already.tit");
                                return Object(b.c)({
                                    type: "alert",
                                    title: n,
                                    onConfirm: b.c.close
                                })
                            }
                            if (T.length + t.length > 1e3) return Object(b.c)({
                                type: "alert",
                                title: f("home.addboard.alert.authmax"),
                                onConfirm: b.c.close
                            });
                            L({
                                userAuthList: T.concat(t.map((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        authDetailSet: [{
                                            authType: Oe.WRITE
                                        }, {
                                            authType: Oe.READ
                                        }]
                                    })
                                })))
                            })
                        },
                        updateSharedEmployments: function(e, t) {
                            var n = T.filter((function(e) {
                                var n = e.contactNo;
                                return !t.includes(n)
                            })).concat(e.map((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    authDetailSet: [{
                                        authType: Oe.WRITE
                                    }, {
                                        authType: Oe.READ
                                    }]
                                })
                            })));
                            if (n.length > 1e3) return Object(b.c)({
                                type: "alert",
                                title: f("home.addboard.alert.authmax"),
                                onConfirm: b.c.close
                            });
                            L({
                                userAuthList: n
                            })
                        },
                        removeSharedMember: function(e) {
                            var t = e.contactNo;
                            L({
                                userAuthList: T.filter((function(e) {
                                    return e.contactNo !== t
                                }))
                            })
                        },
                        changeMemberAuth: function(e, t) {
                            var n = e.contactNo,
                                a = I.find((function(e) {
                                    return e.contactNo === n
                                }));
                            if (a && t[0] === Oe.READ) {
                                var r = Ae(a) ? f("home.addboard.auth.private.alert2") : f("home.addboard.auth.private.alert1");
                                return Object(b.c)({
                                    type: "alert",
                                    title: r,
                                    onConfirm: b.c.close
                                })
                            }
                            L({
                                userAuthList: T.map((function(e) {
                                    return e.contactNo === n ? Object.assign(Object.assign({}, e), {
                                        authDetailSet: t.map((function(e) {
                                            return {
                                                authType: e
                                            }
                                        }))
                                    }) : e
                                }))
                            })
                        },
                        disabled: m
                    }), r.a.createElement(yt, {
                        checked: ne,
                        onChange: xe,
                        disabled: m || V === ge.MODIFY
                    }), r.a.createElement(pt, {
                        categories: null != P ? P : [],
                        maxCategoryNameLength: 10,
                        maxCategoryCount: 10,
                        onChange: function(e) {
                            L({
                                categories: e
                            })
                        },
                        disabled: m
                    }), r.a.createElement(Wt, {
                        adminAuthList: I,
                        useDomainList: A,
                        addBoardMasters: function(e) {
                            var t = Te(be.current),
                                n = !t,
                                a = I.filter(Ae).map((function(e) {
                                    return e.contactNo
                                }));
                            if (e.every((function(e) {
                                    var t = e.contactNo;
                                    return a.includes(t)
                                }))) return Object(b.c)({
                                type: "alert",
                                title: f("home.addboard.alert.alreadyaddadmin"),
                                onConfirm: b.c.close
                            });
                            var r = C.map((function(e) {
                                return e.contactNo
                            }));
                            if (n && e.every((function(e) {
                                    var t = e.contactNo;
                                    return r.includes(t)
                                }))) return Object(b.c)({
                                type: "alert",
                                title: f("home.addboard.manager.alert"),
                                onConfirm: b.c.close
                            });
                            if (t && e.every(Re)) return Object(b.c)({
                                type: "alert",
                                title: f("home.addboard.manager.alert3"),
                                onConfirm: b.c.close
                            });
                            var o = Se(C, e),
                                c = Se(I, n ? o : e);
                            return 0 === c.length ? Object(b.c)({
                                type: "alert",
                                title: f("home.addboard.alert.alreadyaddmember"),
                                onConfirm: b.c.close
                            }) : I.filter(Ie).length + c.length > 250 ? Object(b.c)({
                                type: "alert",
                                title: f("home.addboard.manager.alert2"),
                                onConfirm: b.c.close
                            }) : void L({
                                adminAuthList: I.concat.apply(I, Wn(c.map((function(e) {
                                    return [Object.assign(Object.assign({}, e), {
                                        authDetailSet: [{
                                            authType: Oe.BOARD_ADMIN
                                        }]
                                    })]
                                }))))
                            })
                        },
                        removeBoardMaster: function(e) {
                            var t = e.contactNo;
                            Object(b.c)({
                                type: "alert",
                                title: f("home.addboard.manager.confirmdelete"),
                                description: f("home.addboard.manager.confirmdeletedesc"),
                                onConfirm: function() {
                                    L({
                                        adminAuthList: I.filter((function(e) {
                                            return e.contactNo !== t
                                        }))
                                    }), b.c.close()
                                },
                                onCancel: b.c.close
                            })
                        },
                        disabled: m
                    }), r.a.createElement($t, {
                        authType: oe,
                        onChange: we,
                        disabled: m
                    }), r.a.createElement(Tn, {
                        listType: H,
                        onChange: Ee,
                        disabled: m
                    }), R && r.a.createElement(Sn, {
                        ownerDomainId: String(_.ownerDomainId),
                        ownerCorpName: x,
                        frameLinkId: Q,
                        onChange: function(e) {
                            var t = e.frameLinkId,
                                n = e.frameTitle;
                            ye("frameTitle", n), Q !== t && (je(t), q || ve(n))
                        },
                        disabled: m
                    }), r.a.createElement(Ln, {
                        reactionUse: ie,
                        onChange: ke,
                        disabled: m
                    })), r.a.createElement("div", {
                        className: "board_settings_task"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_more_settings",
                        onClick: function() {
                            return me(!de)
                        }
                    }, f("home.addboard.advanced.btn")))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: Pe
                    }, f("common.close"))))
                };

            function Hn(e) {
                return (Hn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Zn(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function Jn(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Zn(Object(n), !0).forEach((function(t) {
                        Qn(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Zn(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Qn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Hn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != Hn(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Hn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ea(e) {
                var t = e.board,
                    n = e.keyword,
                    a = e.domainName,
                    o = e.selected,
                    l = e.onSelect,
                    s = e.onClick,
                    d = e.closed,
                    m = void 0 !== d && d,
                    b = e.empty,
                    f = void 0 !== b && b,
                    p = e.folded,
                    y = e.isDivider,
                    v = e.onClickFold,
                    h = Object(u.a)().t;
                if (f) return r.a.createElement("li", {
                    className: c()("space", {
                        divider: y
                    }),
                    style: Jn({}, y ? {} : {
                        borderTop: "none"
                    })
                }, r.a.createElement("div", {
                    className: "item"
                }));
                var E = n ? r.a.createElement(q.a, {
                    keyword: n,
                    ignoreBlank: !0,
                    supportPartial: !1
                }, t.title) : t.title;
                return r.a.createElement("li", {
                    className: c()({
                        indent: t.displayDepth > 1,
                        divider: y,
                        fold: p,
                        highlight: t.isNew,
                        selected: o,
                        group_title: t.bbsType === S.f.GROUP_TITLE
                    })
                }, r.a.createElement("div", {
                    className: c()("item", {
                        selected: o,
                        closed: m
                    })
                }, r.a.createElement("div", {
                    className: "check"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_".concat(t.boardNo),
                    checked: o,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        l(t.checked)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "check_".concat(t.boardNo)
                }, r.a.createElement("i", {
                    className: "blind"
                }, h("home.board.select.select")))), t.bbsType === S.f.GROUP_TITLE && r.a.createElement("div", {
                    className: "category",
                    title: E
                }, r.a.createElement("strong", {
                    onClick: function() {
                        return s(t)
                    },
                    style: {
                        zIndex: 10
                    }
                }, E), !i.a.isEmpty(t.subBoardList) && r.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    onClick: v,
                    style: {
                        zIndex: 10
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, h("home.blind.foldmenu.btn")))), t.bbsType !== S.f.GROUP_TITLE && r.a.createElement("div", {
                    className: "name",
                    onClick: function() {
                        return s(t)
                    },
                    title: E
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_indent"
                }, r.a.createElement("i", {
                    className: "blind"
                }, h("home.label.indentboard.blind"))), t.displayDepth <= 1 && r.a.createElement("em", {
                    className: t.tenantBoard ? "ico_tenant" : "ico_board"
                }, t.tenantBoard ? h("home.board.blindbtn.groupcompany") : h("home.board.blindbtn.normal")), t.displayDepth > 1 && t.tenantBoard && r.a.createElement("em", {
                    className: "ico_tenant"
                }, h("home.board.blindbtn.groupcompany")), r.a.createElement("span", {
                    className: "name_text"
                }, E), "CUSTOM" === t.readAuthType && r.a.createElement("span", {
                    className: "ico_auth"
                }, r.a.createElement("span", {
                    className: "blind"
                }, "member auth"))), a && r.a.createElement("div", {
                    className: "domain",
                    title: a
                }, a), t.bbsType === S.f.BOARD && r.a.createElement("div", {
                    className: "count"
                }, t.count), t.bbsType !== S.f.GROUP_TITLE && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "type"
                }, t.bbsType === S.f.GROUP_TITLE ? "" : Y(t.listType))), r.a.createElement("div", {
                    className: "manage"
                })))
            }

            function ta(e) {
                return (ta = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function na(e) {
                return function(e) {
                    if (Array.isArray(e)) return ia(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || la(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function aa(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function ra(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? aa(Object(n), !0).forEach((function(t) {
                        oa(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : aa(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function oa(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ta(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != ta(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ta(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ca(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || la(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function la(e, t) {
                if (e) {
                    if ("string" == typeof e) return ia(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ia(e, t) : void 0
                }
            }

            function ia(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function ua(e) {
                var t = e.boards,
                    n = e.boardCount,
                    o = e.setBoards,
                    l = e.boardCategoryCount,
                    i = e.onClickBoard,
                    s = e.removeBoard,
                    m = e.onUnarchive,
                    f = Object(u.a)().t,
                    v = Object(p.e)().ui.view,
                    E = Object(N.b)(),
                    g = Object(p.e)().data,
                    O = g.tenantDomainList,
                    _ = g.domainId,
                    j = ca(Object(a.useState)(!1), 2),
                    A = j[0],
                    I = j[1],
                    C = Object(d.b)({
                        items: t,
                        getModeWhenSelected: function() {
                            return d.a.EDIT_BY_SELECT
                        },
                        setItems: function(e) {
                            return o(e)
                        },
                        isEqualItem: function(e, t) {
                            return e.boardNo + "" == t.boardNo + ""
                        },
                        getSubItems: function(e) {
                            return e.subBoardList
                        },
                        setSubItems: function(e, t) {
                            return e.subBoardList = t
                        },
                        autoDeselectAllSuperItems: function() {
                            return L === d.a.EDIT_BY_SELECT
                        }
                    }),
                    L = C.mode,
                    B = C.setMode,
                    x = C.selectItem,
                    R = C.selectedItems,
                    P = C.isSelectedItem,
                    M = C.handleSelectItem,
                    U = C.selectAllItems,
                    F = C.deselectAllItems,
                    G = Pe().removeBoards,
                    W = Object(a.useRef)(null),
                    q = ca(Object(a.useState)({}), 2),
                    z = q[0],
                    Y = q[1],
                    K = Object(a.useRef)(),
                    $ = ca(Object(a.useState)(""), 2),
                    X = $[0],
                    H = $[1],
                    Z = ca(Object(a.useState)(!1), 2),
                    J = Z[0],
                    Q = Z[1],
                    ee = ca(Object(a.useState)(!1), 2),
                    te = ee[0],
                    ne = ee[1],
                    ae = !!X,
                    re = function() {
                        var e;
                        Q(!1), H(""), null === (e = K.current) || void 0 === e || e.blur()
                    },
                    oe = ca(Object(a.useMemo)((function() {
                        if (!X) return [];
                        var e = X.replace(/\s/g, "").toLowerCase(),
                            n = function(t) {
                                return t.title.replace(/\s/g, "").toLowerCase().includes(e)
                            },
                            a = t.filter((function(e) {
                                var t;
                                return !!n(e) || !(null === (t = e.subBoardList) || void 0 === t || !t.some(n))
                            })),
                            r = a.reduce((function(e, t) {
                                var a, r;
                                return e + (n(t) ? 1 : 0) + (null !== (a = null === (r = t.subBoardList) || void 0 === r ? void 0 : r.filter(n).length) && void 0 !== a ? a : 0)
                            }), 0);
                        return [a, r]
                    }), [t, X]), 2),
                    ce = oe[0],
                    le = oe[1];
                Object(a.useEffect)((function() {
                    var e;
                    J && (null === (e = K.current) || void 0 === e || e.focus())
                }), [J, K]), Object(a.useEffect)((function() {
                    v === p.d.SMALL && J ? (document.documentElement.scrollTo(0, 0), document.body.classList.add("noscroll")) : document.body.classList.remove("noscroll")
                }), [J, K, v]);
                var ie = Object(a.useRef)();
                Object(k.e)(ie, (function() {
                    J && re()
                }));
                Object(a.useEffect)((function() {
                    if (ce && !J) {
                        var e = v === p.d.SMALL ? document.documentElement : W.current;
                        e && (e.scrollTop = 0), B(d.a.VIEW), Y((function(e) {
                            return ra(ra({}, e), ce.reduce((function(e, t) {
                                return ra(ra({}, e), {}, oa({}, t.boardNo, !1))
                            }), {}))
                        }))
                    }
                }), [ce, J]), Object(a.useEffect)((function() {
                    if (ae)
                        if (0 === le) I(!1);
                        else {
                            var e = ce.reduce((function(e, t) {
                                var n, a;
                                return e + 1 + (null !== (n = null === (a = t.subBoardList) || void 0 === a ? void 0 : a.length) && void 0 !== n ? n : 0)
                            }), 0);
                            I((null == R ? void 0 : R.length) === e)
                        }
                    else if ((null == R ? void 0 : R.length) === l) {
                        if (0 === t.length) return void I(!1);
                        I(!0)
                    } else I(!1)
                }), [t, R, ae, ce, le, l]);
                var ue = Object(a.useMemo)((function() {
                        function e(e) {
                            return e.bbsType === S.f.BOARD && "".concat(e.ownerDomainId) === "".concat(_)
                        }
                        return t.reduce((function(t, n) {
                            return e(n) ? t + 1 : n.subBoardList ? t + n.subBoardList.reduce((function(t, n) {
                                return e(n) ? t + 1 : t
                            }), 0) : t
                        }), 0)
                    }), [t, _]),
                    se = Object(a.useMemo)((function() {
                        if (O.length <= 0) return !1;
                        var e = function(e) {
                            return e.bbsType === S.f.BOARD && "".concat(e.ownerDomainId) !== _
                        };
                        return t.some((function(t) {
                            return !!e(t) || !!t.subBoardList && t.subBoardList.some(e)
                        }))
                    }), [O, t]),
                    de = function(e) {
                        L == d.a.VIEW && i(e)
                    },
                    me = Object(a.useMemo)((function() {
                        return function e(t) {
                            return t.reduce((function(n, a, r) {
                                var o, c;
                                if (a.empty) return n.concat({
                                    empty: !0,
                                    isDivider: (null === (c = t[t.length - 2]) || void 0 === c ? void 0 : c.bbsType) === S.f.GROUP_TITLE
                                });
                                var l = a.bbsType === S.f.GROUP_TITLE || (null === (o = t[r - 1]) || void 0 === o ? void 0 : o.bbsType) === S.f.GROUP_TITLE,
                                    i = n.concat(ra(ra({}, a), {}, {
                                        isDivider: l
                                    }));
                                if (!z[a.boardNo] && a.subBoardList) {
                                    var u = e(a.subBoardList);
                                    return i.concat(u)
                                }
                                return i
                            }), [])
                        }([].concat(na(J ? t : null != ce ? ce : t), na(L !== d.a.EDIT_BY_SELECT_AND_DRAG ? [] : [{
                            empty: !0
                        }])))
                    }), [z, t, J, ce, L]);
                return r.a.createElement("section", {
                    className: "fix_contents home_board",
                    style: {
                        WebkitUserSelect: "none",
                        WebkitTouchCallout: "none",
                        msUserSelect: "none",
                        MozUserSelect: "none"
                    }
                }, L !== d.a.VIEW && r.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_save",
                    onClick: function() {
                        (null == R ? void 0 : R.length) < 1 || (1 === new Set(R.map((function(e) {
                            return e.ownerDomainId
                        }))).size ? Object(b.c)({
                            type: "alert",
                            title: f("home.archivedboard.alert.unarchive1"),
                            description: f("home.archivedboard.alert.unarchive2"),
                            onConfirm: function() {
                                y.a.show(), b.c.close(), E.post("/home/bot-api/admin2/v2/boards/active", {
                                    archiveBoards: ke(R, t).map((function(e) {
                                        return {
                                            bbsNo: e.boardNo,
                                            title: e.title
                                        }
                                    }))
                                }).then((function() {
                                    m(R.map((function(e) {
                                        return ra(ra({}, e), {}, {
                                            boardStatus: "ACTIVE"
                                        })
                                    }))), Object(h.a)(f("home.archivedboard.toast2"))
                                })).catch((function(e) {
                                    var t, n;
                                    if (Object(w.c)(e)) {
                                        var a, o, c = (null == e || null === (a = e.response) || void 0 === a || null === (o = a.data) || void 0 === o ? void 0 : o.data) || {},
                                            l = c.countLimit,
                                            i = c.currentBoardCount,
                                            u = c.currentCategoryCount;
                                        Object(b.c)({
                                            type: "alert",
                                            title: f("home.archivedboard.alert.unarchivefail1"),
                                            description: r.a.createElement(D.a, {
                                                i18nKey: "home.archivedboard.alert.unarchivefail2",
                                                values: {
                                                    1: l,
                                                    2: i,
                                                    3: u
                                                }
                                            }),
                                            onConfirm: function() {
                                                b.c.close()
                                            }
                                        })
                                    } else "INVALID_PARAMETER" === (null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code) ? Object(b.c)({
                                        type: "alert",
                                        title: f("home.archivedboard.alert.unarchivefail3"),
                                        description: f("home.archivedboard.alert.unarchivefail4"),
                                        onConfirm: function() {
                                            b.c.close()
                                        }
                                    }) : Object(w.b)(e)
                                })).finally((function() {
                                    y.a.hide()
                                }))
                            },
                            onCancel: b.c.close
                        }) : Object(b.c)({
                            type: "alert",
                            title: f("home.archivedboard.alert.unarchivefail3"),
                            description: f("home.archivedboard.alert.unarchivefail4"),
                            onConfirm: function() {
                                b.c.close()
                            }
                        }))
                    }
                }, f("home.board.btn.unarchive")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        (null == R ? void 0 : R.length) < 1 || Object(b.c)({
                            type: "alert",
                            title: f("home.board.confirmdelete.tit"),
                            description: f("home.board.confirmdelete.desc"),
                            onConfirm: function() {
                                y.a.show(), G({
                                    boards: R,
                                    onDelete: function(e) {
                                        s(e)
                                    }
                                }).finally((function() {
                                    return y.a.hide()
                                })), b.c.close(), F()
                            },
                            onCancel: b.c.close
                        })
                    }
                }, f("common.delete")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_cancel",
                    onClick: F
                }, f("common.cancel"))), r.a.createElement("div", {
                    className: "search_cover",
                    ref: ie,
                    style: {
                        display: J ? "block" : "none"
                    }
                }, r.a.createElement("span", {
                    className: c()("lw_search", {
                        focus: te
                    })
                }, r.a.createElement("label", {
                    htmlFor: "search_input",
                    className: "blind"
                }, f("board.archivedboard.plhd.boardsearch")), r.a.createElement("input", {
                    id: "search_input",
                    type: "text",
                    className: "lw_input",
                    ref: K,
                    placeholder: f("board.archivedboard.plhd.boardsearch"),
                    onKeyDown: function(e) {
                        var t = e.key;
                        if ("Escape" === t) return Q(!1), void re();
                        if ("Enter" === t) {
                            var n;
                            if (!X.trim()) return void Object(b.c)({
                                type: "alert",
                                title: f("common.alert.nosearchword"),
                                onConfirm: function() {
                                    var e;
                                    Q(!0), null === (e = K.current) || void 0 === e || e.focus(), b.c.close()
                                }
                            });
                            Q(!1), null === (n = K.current) || void 0 === n || n.blur()
                        }
                    },
                    onFocus: function() {
                        return ne(!0)
                    },
                    onBlur: function() {
                        return ne(!1)
                    },
                    value: X,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        H(t.value)
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        Q(!1), re()
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                })))), r.a.createElement("div", {
                    className: "fix_head"
                }, ae ? r.a.createElement("div", {
                    className: "search_result_head"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        return Q(!0)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                })), r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, X)), r.a.createElement("em", {
                    className: "cnt"
                }, le), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_search_reset",
                    onClick: re
                }, r.a.createElement("i", {
                    className: "blind"
                })))) : r.a.createElement("div", {
                    className: "list_head"
                }, r.a.createElement("h1", null, r.a.createElement("span", {
                    className: "group_name"
                }, f("board.archivedboard.lbl.postcnt"), r.a.createElement("em", {
                    className: "cnt"
                }, n)), r.a.createElement(T.c, null, r.a.createElement(T.c.Message, null, r.a.createElement(D.a, {
                    i18nKey: "board.archivedboard.postcount.desc"
                }))), se && r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                    className: "group_name"
                }, f("board.board.lbl.mydomain"), r.a.createElement("em", {
                    className: "cnt"
                }, ue)), r.a.createElement(T.c, null, r.a.createElement(T.c.Message, null, r.a.createElement(D.a, {
                    i18nKey: "board.board.tooltip.mydomain"
                }))))), r.a.createElement("div", {
                    className: "task_area"
                }, (v !== p.d.SMALL || L === d.a.VIEW) && r.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: function() {
                        return Q(!0)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }))))), r.a.createElement("div", {
                    className: "fix_body"
                }, r.a.createElement("div", {
                    className: "home_board_list_head"
                }, r.a.createElement("div", {
                    className: "item"
                }, r.a.createElement("div", {
                    className: "check"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all_archived",
                    onChange: function(e) {
                        e.target.checked ? ae ? me.forEach((function(e) {
                            x(e)
                        })) : U() : F()
                    },
                    checked: A,
                    disabled: 0 === l
                }), r.a.createElement("label", {
                    htmlFor: "check_all_archived"
                }, r.a.createElement("i", {
                    className: "blind"
                }, f("home.board.lbl.total")))), r.a.createElement("div", {
                    className: "name"
                }, f("home.addboard.lbl.name")), se && r.a.createElement("div", {
                    className: "domain"
                }, f("board.board.lbl.owneddomain")), r.a.createElement("div", {
                    className: "count"
                }, f("board.board.lbl.postcnt")), r.a.createElement("div", {
                    className: "type"
                }, f("home.board.lbl.boardtype")), r.a.createElement("div", {
                    className: "manage"
                }))), r.a.createElement("div", {
                    ref: W,
                    className: "lw_table_scoll"
                }, me.length > 0 ? r.a.createElement("ul", {
                    className: c()("home_board_list", {
                        owned_domain: se
                    })
                }, me.map((function(e, t) {
                    return function(e) {
                        var t, n = e.index,
                            a = me[n];
                        if (a.empty) return r.a.createElement(ea, {
                            empty: !0,
                            isDivider: a.isDivider
                        });
                        var o = function() {
                            if (!se) return null;
                            if (a.bbsType !== S.f.BOARD) return null;
                            var e = O.find((function(e) {
                                return e.domainId === "".concat(a.ownerDomainId)
                            }));
                            return null == e ? void 0 : e.companyName
                        }();
                        return r.a.createElement(ea, {
                            key: a.boardNo,
                            board: a,
                            domainName: o,
                            keyword: ae && !J ? X : null,
                            selected: P(a),
                            onSelect: function(e) {
                                e && Y(ra(ra({}, z), {}, oa({}, a.boardNo, !1))), M(a)(e)
                            },
                            onClick: de,
                            folded: z[a.boardNo],
                            onClickFold: (null === (t = a.subBoardList) || void 0 === t ? void 0 : t.length) > 0 ? function() {
                                return Y(ra(ra({}, z), {}, oa({}, a.boardNo, !z[a.boardNo])))
                            } : void 0,
                            isDivider: a.isDivider && 0 !== n
                        })
                    }({
                        index: t
                    })
                }))) : ae ? r.a.createElement(T.h, {
                    icon: "search",
                    desc: f("home.addboard.search.no_result")
                }) : r.a.createElement(T.h, {
                    icon: "data",
                    desc: f("home.archivedboard.empty")
                })), (null == R ? void 0 : R.length) > 0 && L !== d.a.VIEW && r.a.createElement(V, {
                    selectedBoards: R,
                    onDeselectBoard: M,
                    onDeselectAll: F
                })))
            }

            function sa(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return da(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? da(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function da(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            ea.propTypes = {
                board: P.a,
                keyword: L.a.string,
                domainName: L.a.string,
                selected: L.a.bool,
                onSelect: L.a.func,
                onClick: L.a.func,
                closed: L.a.bool,
                setBoardDisplayDepth: L.a.func,
                empty: L.a.bool,
                folded: L.a.bool,
                isDivider: L.a.bool,
                onClickFold: L.a.func
            }, ua.propTypes = {
                boards: L.a.arrayOf(P.a).isRequired,
                setBoards: L.a.func,
                boardCategoryCount: L.a.number.isRequired,
                boardCount: L.a.number.isRequired,
                onClickBoard: L.a.func.isRequired,
                removeBoard: L.a.func,
                onUnarchive: L.a.func
            };
            var ma = function(e) {
                return e.data.archivedBoards
            };

            function ba(e) {
                var t = e.onUnarchive,
                    n = Object(_.a)("/home/bot-api/admin2/v2/boards/archive", ma),
                    a = n.boards,
                    o = n.boardCount,
                    c = n.setBoards,
                    l = n.totalCount,
                    i = n.removeBoard;
                return r.a.createElement(r.a.Fragment, null, a && r.a.createElement(fa, {
                    boards: a,
                    setBoards: c,
                    boardCount: o,
                    totalCount: l,
                    removeBoard: i,
                    onUnarchive: t
                }))
            }

            function fa(e) {
                var t = e.boards,
                    n = e.setBoards,
                    o = e.boardCount,
                    c = e.totalCount,
                    l = e.removeBoard,
                    i = e.onUnarchive,
                    s = Object(u.a)().t,
                    d = sa(Object(a.useState)(), 2),
                    m = d[0],
                    b = d[1];
                return r.a.createElement(v.d, {
                    className: "service fix_layout",
                    title: s("board.archivedboard.title"),
                    banners: c >= 100 ? M.b.BOARD_ARCHIVE_LIMIT : void 0,
                    guide: "/adm-svcbd-archive-qm"
                }, m && r.a.createElement(Xn, {
                    boardNo: m.boardNo,
                    ownerDomainId: m.ownerDomainId,
                    onClose: function() {
                        return b(void 0)
                    },
                    disabled: !0
                }), r.a.createElement(ua, {
                    boards: t || [],
                    boardCount: o || 0,
                    setBoards: n,
                    boardCategoryCount: c || 0,
                    onClickBoard: function(e) {
                        var t = e.boardNo,
                            n = e.ownerDomainId;
                        b({
                            boardNo: t,
                            ownerDomainId: n
                        })
                    },
                    removeBoard: l,
                    onUnarchive: i
                }))
            }

            function pa(e) {
                return (pa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ya(e, t, n, a, r, o, c) {
                try {
                    var l = e[o](c),
                        i = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function va(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function ha(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? va(Object(n), !0).forEach((function(t) {
                        Ea(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : va(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Ea(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != pa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != pa(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == pa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ga(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Oa(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Oa(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oa(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            ba.propTypes = {
                onUnarchive: L.a.func.isRequired
            }, fa.propTypes = {
                boards: L.a.arrayOf(P.a),
                setBoards: L.a.func,
                totalCount: L.a.number,
                boardCount: L.a.number,
                removeBoard: L.a.func,
                onUnarchive: L.a.func
            };
            var Na = "ADD",
                _a = "MODIFY";
            ja.propTypes = {
                data: L.a.shape({
                    title: L.a.string,
                    boardNo: L.a.string
                }),
                onSave: L.a.func.isRequired,
                onClose: L.a.func.isRequired
            };

            function ja(e) {
                var t, n = e.data,
                    o = e.onSave,
                    c = e.onClose,
                    l = ga(Object(a.useState)(ha({}, n)), 2),
                    i = l[0],
                    s = l[1],
                    d = null != n && n.boardNo ? _a : Na,
                    m = Object(u.a)().t,
                    b = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (i.title === n.title) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.next = 4, Object(g.a)();
                                    case 4:
                                        c();
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(a, r) {
                                var o = e.apply(t, n);

                                function c(e) {
                                    ya(o, a, r, c, l, "next", e)
                                }

                                function l(e) {
                                    ya(o, a, r, c, l, "throw", e)
                                }
                                c(void 0)
                            }))
                        });
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }();
                return r.a.createElement(He.a, null, r.a.createElement(Be.a, {
                    className: "ly_common ly_add_category"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, m(d === Na ? "home.addcategory.tit" : "home.board.btn.settingboard")), r.a.createElement("div", {
                    className: "cont"
                }, r.a.createElement("div", {
                    className: "input_box"
                }, r.a.createElement("label", {
                    htmlFor: "inp01",
                    className: "blind"
                }, m("cal_admin_resource_category_name")), r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp01",
                    onChange: function(e) {
                        var t = e.target;
                        s(ha(ha({}, i), {}, {
                            title: t.value.length > 60 ? t.value.slice(0, 60) : t.value
                        }))
                    },
                    maxLength: 60,
                    value: i.title,
                    placeholder: m("home.addcategory.plhd.nameinput")
                }), r.a.createElement("span", {
                    className: "chk_byte"
                }, "(", r.a.createElement("em", null, (null === (t = i.title) || void 0 === t ? void 0 : t.length) || 0), "/", 60, ")")), r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, m("home.addcategory.desc1")), r.a.createElement("li", null, m("home.addcategory.desc2")))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: b
                }, m("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        o(i)
                    }
                }, m(d === Na ? "common.add" : "common.save"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: b
                }, m("common.close"))))
            }

            function wa(e) {
                var t = e.onClose,
                    n = Object(u.a)().t,
                    a = Object(M.c)();
                return r.a.createElement(He.a, null, r.a.createElement(Be.a, {
                    className: "ly_common freeplan_type",
                    onBlur: function() {
                        return t()
                    }
                }, r.a.createElement("i", {
                    className: "ico_freeplan"
                }, "Free Plan"), r.a.createElement("h3", {
                    className: "tit"
                }, n("home.guide.free.tit")), r.a.createElement("p", {
                    className: "desc"
                }, r.a.createElement("span", null, n("home.guide.free.desc"))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: a
                }, n("home.guide.free.check")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: t
                }, n("archive.close")))))
            }

            function Sa(e) {
                return (Sa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Aa(e, t, n, a, r, o, c) {
                try {
                    var l = e[o](c),
                        i = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function Ia(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ba(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ka(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ta(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function Ca(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ta(Object(n), !0).forEach((function(t) {
                        La(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ta(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function La(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Sa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != Sa(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Sa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Da(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || ka(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ka(e, t) {
                if (e) {
                    if ("string" == typeof e) return Ba(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ba(e, t) : void 0
                }
            }

            function Ba(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            wa.propTypes = {
                onClose: L.a.func.isRequired
            };
            var xa = function(e) {
                return e.data.boards
            };

            function Ra() {
                var e, t = Object(_.a)("/home/bot-api/admin2/v2/boards/manage", xa),
                    n = t.boards,
                    o = t.setBoards,
                    l = t.boardCount,
                    T = t.totalCount,
                    C = t.replaceBoard,
                    L = t.removeBoard,
                    D = t.reloadBoards,
                    k = t.commitData,
                    B = t.isDataChanged,
                    x = Object(s.h)(),
                    R = Object(u.a)().t,
                    P = Da(Object(a.useState)(), 2),
                    M = P[0],
                    U = P[1],
                    F = Da(Object(A.a)({
                        hash: "add"
                    }), 2),
                    G = F[0],
                    V = F[1],
                    W = Da(Object(A.a)({
                        hash: "add-category"
                    }), 2),
                    q = W[0],
                    z = W[1],
                    Y = Da(Object(a.useState)(), 2),
                    K = Y[0],
                    $ = Y[1],
                    X = Da(Object(a.useState)(d.a.VIEW), 2),
                    H = X[0],
                    Z = X[1],
                    J = Object(p.e)().data.services,
                    Q = Object(p.e)().ui.view,
                    ee = j().domainId,
                    te = Object(O.a)().isFreePlan,
                    ne = Object(N.b)(),
                    ae = J.has("home"),
                    re = function(e) {
                        var t, n = e.appendTargetBoard;
                        $({
                            title: "",
                            ownerDomainId: null,
                            appendTargetBoard: n
                        }), z.activate(), null === (t = fe.current) || void 0 === t || t.cancelSearch()
                    },
                    oe = function(e) {
                        var t, n = e.appendTargetBoard;
                        null === (t = fe.current) || void 0 === t || t.cancelSearch(), te("board") && l >= 10 ? U(!0) : ($({
                            boardNo: -1,
                            ownerDomainId: null,
                            appendTargetBoard: n
                        }), V.activate())
                    },
                    ce = function(e) {
                        e.boardNo ? ie(e) : le(e)
                    },
                    le = function(e) {
                        var t = B();
                        ne.post("".concat("/home/bot-api/admin2/v2/categories").concat(null != K && K.appendTargetBoard ? "?appendTargetBbsNo=".concat(K.appendTargetBoard.boardNo) : ""), {
                            title: e.title
                        }).then((function(t) {
                            var a = t.data;
                            null != K && K.appendTargetBoard ? o(function(e) {
                                var t = e.appendTargetBoard,
                                    n = e.category,
                                    a = e.boards,
                                    r = t.parentBbsNo || t.boardNo,
                                    o = a.findIndex((function(e) {
                                        return e.boardNo === r
                                    })) + 1;
                                return -1 !== o ? [].concat(je(a.slice(0, o)), [n], je(a.slice(o))) : a.concat([n])
                            }({
                                appendTargetBoard: K.appendTargetBoard,
                                boards: n,
                                category: {
                                    boardNo: a.boardNo,
                                    title: e.title,
                                    bbsType: S.f.GROUP_TITLE,
                                    isNew: (new Date).getTime()
                                }
                            })) : o(n.concat([{
                                boardNo: a.boardNo,
                                title: e.title,
                                bbsType: S.f.GROUP_TITLE,
                                isNew: (new Date).getTime()
                            }]))
                        })).then((function() {
                            be({
                                toastPopupText: R("home.addcatagory.alert.complete"),
                                commit: !t
                            })
                        })).catch((function(e) {
                            Object(w.c)(e) ? Object(w.a)(e) : Object(w.b)(e)
                        })).finally((function() {
                            return me()
                        }))
                    },
                    ie = function(e) {
                        ne.put("".concat("/home/bot-api/admin2/v2/categories", "/").concat(e.boardNo), {
                            title: e.title
                        }).then((function() {
                            C(e), be({
                                toastPopupText: R("home.changesaved.toast")
                            })
                        })).catch((function(e) {
                            Object(w.b)(e, Object(w.d)(e) ? function() {
                                return window.location.reload()
                            } : b.c.close)
                        })).finally((function() {
                            return me()
                        }))
                    },
                    ue = function(e) {
                        var t = e.board,
                            n = e.userAuthList;
                        return i.a.trim(t.title) ? !Te(t) || !i.a.isEmpty(n) || (Object(b.c)({
                            type: "alert",
                            title: R("home.addboard.auth.private.alert"),
                            onConfirm: b.c.close
                        }), !1) : (Object(b.c)({
                            title: R("home.addboard.alert.noname"),
                            type: "alert",
                            onConfirm: b.c.close
                        }), !1)
                    },
                    se = function(e, t, a, r, c, l, i, u) {
                        var s, d = B();
                        ne.post("".concat("/home/bot-api/admin2/v2/boards").concat(null != K && K.appendTargetBoard ? "?appendTargetBbsNo=".concat(K.appendTargetBoard.boardNo) : ""), {
                            board: e,
                            useDomainList: t,
                            adminAuthList: a,
                            userAuthList: r,
                            authExceptionList: c,
                            preventUpdateTemplate: l,
                            categories: null !== (s = null == u ? void 0 : u.map((function(e) {
                                return Ca(Ca({}, e), {}, {
                                    categoryNo: 0
                                })
                            }))) && void 0 !== s ? s : u,
                            preventUpdateCategory: !1
                        }).then((function(t) {
                            var a = t.data,
                                r = Ca(Ca({}, e), {}, {
                                    displayDepth: 1,
                                    boardNo: a.boardNo,
                                    parentBbsNo: function() {
                                        var e = K.appendTargetBoard;
                                        return e ? "GROUP_TITLE" === e.bbsType ? e.boardNo : e.parentBbsNo : 0
                                    }(),
                                    isNew: (new Date).getTime()
                                });
                            if (i && function(e) {
                                    var t = e.previousBoard,
                                        n = e.appendTargetBoard;
                                    $(Ca(Ca({}, K), {}, {
                                        appendTargetBoard: n,
                                        previousBoard: t
                                    }))
                                }({
                                    previousBoard: Ca({}, r),
                                    appendTargetBoard: Ca({}, r)
                                }), null != K && K.appendTargetBoard) {
                                var c, l = K.appendTargetBoard;
                                "GROUP_TITLE" === l.bbsType && (null === (c = fe.current) || void 0 === c || c.unfold(l.boardNo)), o(function(e) {
                                    var t = e.appendTargetBoard,
                                        n = e.board,
                                        a = e.boards;
                                    if (t.bbsType === S.f.GROUP_TITLE) {
                                        var r = a.findIndex((function(e) {
                                                return e.boardNo === t.boardNo
                                            })),
                                            o = a[r];
                                        return [].concat(je(a.slice(0, r)), [Object.assign(Object.assign({}, o), {
                                            subBoardList: o.subBoardList ? [].concat(je(o.subBoardList), [Object.assign(Object.assign({}, n), {
                                                parentBbsNo: t.boardNo
                                            })]) : [Object.assign(Object.assign({}, n), {
                                                parentBbsNo: t.boardNo
                                            })]
                                        })], je(a.slice(r + 1)))
                                    }
                                    if (t.parentBbsNo) {
                                        var c = a.findIndex((function(e) {
                                                return e.boardNo === t.parentBbsNo
                                            })),
                                            l = a[c],
                                            i = l.subBoardList.findIndex((function(e) {
                                                return e.boardNo === t.boardNo
                                            }));
                                        return [].concat(je(a.slice(0, c)), [Object.assign(Object.assign({}, l), {
                                            subBoardList: [].concat(je(l.subBoardList.slice(0, i + 1)), [Object.assign(Object.assign({}, n), {
                                                parentBbsNo: t.parentBbsNo
                                            })], je(l.subBoardList.slice(i + 1)))
                                        })], je(a.slice(c + 1)))
                                    }
                                    var u = a.findIndex((function(e) {
                                        return e.boardNo === t.boardNo
                                    }));
                                    return -1 !== u ? [].concat(je(a.slice(0, u + 1)), [n], je(a.slice(u + 1))) : a.concat([n])
                                }({
                                    appendTargetBoard: K.appendTargetBoard,
                                    boards: n,
                                    board: Ca({}, r)
                                }))
                            } else o(n.concat([Ca({}, r)]))
                        })).then((function() {
                            be({
                                toastPopupText: R("home.addboard.alert.complete"),
                                saveAndContinue: i,
                                commit: !d
                            })
                        })).catch((function(e) {
                            var t, n;
                            Object(w.c)(e) ? te("board") ? U(!0) : Object(w.a)(e) : "INVALID_BOARD_LIST" === (null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code) ? Object(b.c)({
                                type: "alert",
                                title: R("home.addboard.alert.sametime1"),
                                description: R("home.addboard.alert.sametime2"),
                                onConfirm: function() {
                                    b.c.close()
                                }
                            }) : Object(w.b)(e)
                        })).finally((function() {
                            return setTimeout(me, 1e3)
                        }))
                    },
                    de = function(e, t, n, a, r, o, c) {
                        ne.resourceDomain(e.ownerDomainId).put("".concat("/home/bot-api/admin2/v2/boards", "/").concat(e.boardNo), {
                            board: e,
                            useDomainList: t,
                            adminAuthList: n,
                            userAuthList: a,
                            authExceptionList: r,
                            preventUpdateTemplate: o,
                            categories: c,
                            preventUpdateCategory: !1
                        }).then((function() {
                            t.includes(ee) ? C(e) : L(e), be({
                                toastPopupText: R("home.changesaved.toast")
                            })
                        })).catch((function(e) {
                            return Object(w.b)(e, Object(w.d)(e) ? function() {
                                return window.location.reload()
                            } : b.c.close)
                        })).finally((function() {
                            return me()
                        }))
                    },
                    me = function() {
                        y.a.hide()
                    },
                    be = function(e) {
                        var t, n = e.toastPopupText,
                            a = e.saveAndContinue,
                            r = void 0 !== a && a,
                            o = e.commit;
                        (void 0 === o || o) && (k(), Z(d.a.VIEW)), !r && G && V.deactivate(), q && z.deactivate(), Object(h.a)(n), null === (t = fe.current) || void 0 === t || t.deselectAllItems()
                    },
                    fe = Object(a.useRef)(),
                    pe = H !== d.a.VIEW && B();
                return ae ? r.a.createElement(v.c, {
                    breadcrumbs: [{
                        label: R("gnb.service")
                    }]
                }, r.a.createElement(f.b, null, r.a.createElement(v.b, {
                    className: "service fix_layout",
                    title: R("home.pgtit"),
                    guide: "/adm-svchm-qm3",
                    tabs: Object(I.a)(Q),
                    task: n && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: c()("lw_btn", {
                            pc_only: H !== d.a.VIEW
                        }),
                        onClick: function() {
                            var e;
                            Z(d.a.EDIT_BY_SELECT_AND_DRAG), null === (e = fe.current) || void 0 === e || e.cancelSearch()
                        }
                    }, R("home.board.btn.edit")), r.a.createElement(m.a, {
                        className: c()("lw_btn_drop", {
                            pc_only: H !== d.a.VIEW
                        }),
                        label: R("home.board.btn.add")
                    }, r.a.createElement(m.a.Item, {
                        onClick: oe
                    }, R("home.board.btn.addboard")), r.a.createElement(m.a.Item, {
                        onClick: re
                    }, R("home.board.btn.addcategory"))), H !== d.a.VIEW && Q === p.d.SMALL && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            var e;
                            return null === (e = fe.current) || void 0 === e ? void 0 : e.cancelChanges()
                        }
                    }, R("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: !pe,
                        onClick: function() {
                            var e;
                            return null === (e = fe.current) || void 0 === e ? void 0 : e.saveChanges()
                        }
                    }, R("common.save")))),
                    sticky: !0,
                    onLeave: function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t, n) {
                            var a, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (r = n.pathname, !B() || H !== d.a.EDIT_BY_SELECT_AND_DRAG || "/service/board/boards" === r) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.next = 4, Object(g.a)();
                                    case 4:
                                        return null === (a = fe.current) || void 0 === a || a.cancelSearch(), e.abrupt("return", t());
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(a, r) {
                                var o = e.apply(t, n);

                                function c(e) {
                                    Aa(o, a, r, c, l, "next", e)
                                }

                                function l(e) {
                                    Aa(o, a, r, c, l, "throw", e)
                                }
                                c(void 0)
                            }))
                        });
                        return function(e, n) {
                            return t.apply(this, arguments)
                        }
                    }()
                }, q && K && r.a.createElement(ja, {
                    data: K,
                    onSave: function(e) {
                        i.a.trim(e.title) ? (y.a.show(), ce(e)) : Object(b.c)({
                            title: R("home.input.categoryname.plhd"),
                            type: "alert",
                            onConfirm: b.c.close
                        })
                    },
                    onClose: function() {
                        return z.deactivate()
                    }
                }), G && void 0 !== (null == K ? void 0 : K.boardNo) && r.a.createElement(Xn, {
                    boardNo: K.boardNo,
                    ownerDomainId: K.ownerDomainId,
                    previousBoard: null !== (e = K.previousBoard) && void 0 !== e ? e : null,
                    onSave: function(e) {
                        var t = e.board,
                            n = e.useDomainList,
                            a = e.adminAuthList,
                            r = e.userAuthList,
                            o = e.authExceptionList,
                            c = e.preventUpdateTemplate,
                            l = e.saveAndContinue,
                            i = void 0 !== l && l,
                            u = e.categories;
                        ue({
                            board: t,
                            userAuthList: r
                        }) && (y.a.show(), t.boardNo > 0 ? de(t, n, a, r, o, c, u) : se(t, n, a, r, o, c, i, u))
                    },
                    onClose: function() {
                        return V.deactivate()
                    }
                }), M && r.a.createElement(wa, {
                    onClose: function() {
                        return U(!1)
                    }
                }), n && r.a.createElement($e, {
                    ref: fe,
                    boards: n,
                    setBoards: o,
                    removeBoard: L,
                    replaceBoard: C,
                    onClickBoard: function(e) {
                        $(e), e.bbsType === S.f.GROUP_TITLE ? z.activate() : V.activate()
                    },
                    boardCount: l,
                    boardCategoryCount: T,
                    reloadBoards: D,
                    commitData: k,
                    treeMode: H,
                    setTreeMode: Z,
                    isDataChanged: B,
                    boardChanged: pe,
                    onAddBoard: oe,
                    onAddCategory: re
                }))), r.a.createElement(v.e, {
                    hash: S.c
                }, r.a.createElement(ba, {
                    onUnarchive: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                        o([].concat(Ia(n), Ia(e.map((function(e) {
                            return Ca(Ca({}, e), {}, {
                                isNew: (new Date).getTime()
                            })
                        }))))), k(), x.push()
                    }
                }))) : r.a.createElement(E.c, null)
            }
        }
    }
]);
//# sourceMappingURL=1253.f5d916381b5230092b4e.js.map