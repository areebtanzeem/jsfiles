(window.webpackJsonp = window.webpackJsonp || []).push([
    [1270], {
        1937: function(e, t, r) {
            "use strict";
            var n = r(15),
                a = r(4),
                o = r(218),
                l = {
                    "message-folder": {
                        visibleProducts: [a.e.CORE, a.e.WORKS]
                    }
                },
                i = {
                    "file-request": {
                        productIds: [a.f.COR_STD, a.f.COR_STD_P, a.f.COR_T, a.f.DRV_STD, a.f.DRV_STD_P, a.f.DRV_T, a.f.WORKS_ADVANCED, a.f.WORKS_ADVANCED_TRIAL],
                        optionProductIds: [a.d.DRIVE]
                    }
                };
            t.a = function() {
                var e = Object(n.e)().data,
                    t = e.gsaasProducts,
                    r = e.optionProducts,
                    a = Object(o.c)({
                        visibleInfo: l
                    }).isVisible;
                return {
                    isVisible: function(e) {
                        if ("file-request" === e) {
                            var n = i[e],
                                o = n.productIds,
                                l = n.optionProductIds;
                            return t.has(o) || r.some((function(e) {
                                var t = e.optionProductId;
                                return l.includes(t)
                            }))
                        }
                        return a(e)
                    }
                }
            }
        },
        1983: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return v
            })), r.d(t, "b", (function() {
                return O
            }));
            var n = r(0),
                a = r.n(n),
                o = r(10),
                l = r(12),
                i = r.n(l),
                c = r(37);

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var s = ["Tag", "className", "desc", "shouldShow", "iconClassName", "iconDesc", "children", "style"];

            function f(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function m(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != u(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != u(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == u(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function p() {
                return (p = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r)({}).hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function y(e) {
                var t = e.children,
                    r = e.className;
                return a.a.createElement("div", {
                    className: r
                }, t)
            }

            function v(e) {
                var t = e.Tag,
                    r = e.className,
                    l = e.desc,
                    i = e.shouldShow,
                    u = e.iconClassName,
                    f = e.iconDesc,
                    m = e.children,
                    d = e.style,
                    b = function(e, t) {
                        if (null == e) return {};
                        var r, n, a = function(e, t) {
                            if (null == e) return {};
                            var r = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== t.indexOf(n)) continue;
                                    r[n] = e[n]
                                } return r
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < o.length; n++) r = o[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r])
                        }
                        return a
                    }(e, s),
                    y = Object(n.useRef)(null),
                    v = a.a.Fragment === t ? {} : {
                        className: r
                    };
                return Object(n.useEffect)((function() {
                    if (i) {
                        var e = function(e) {
                            y.current && y.current.contains(e.target) || b.onClose()
                        };
                        return document.body.addEventListener("click", e), document.addEventListener("touchstart", e),
                            function() {
                                document.body.removeEventListener("click", e), document.removeEventListener("touchstart", e)
                            }
                    }
                }), [i]), a.a.createElement(t, v, a.a.createElement("a", p({
                    href: "#",
                    className: u
                }, b), f), m, i && a.a.createElement("div", {
                    ref: y,
                    className: "ly_tooltip",
                    style: d,
                    onClick: Object(c.b)()
                }, a.a.createElement("div", {
                    className: "msg"
                }, l), a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: b.onClose
                }, a.a.createElement("i", {
                    className: "blind"
                }, o.a.t("common.tooltip.close")))))
            }

            function O() {
                var e = d(Object(n.useState)(!1), 2),
                    t = e[0],
                    r = e[1],
                    a = Object(n.useRef)(!1),
                    o = function() {
                        a.current = !0, r(!0)
                    },
                    l = function() {
                        a.current = !1, window.setTimeout((function() {
                            a.current || r(!1)
                        }), 100)
                    };
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? f(Object(r), !0).forEach((function(t) {
                            m(e, t, r[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : f(Object(r)).forEach((function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                        }))
                    }
                    return e
                }({
                    shouldShow: t
                }, {
                    onClose: function(e) {
                        e && (e.preventDefault(), e.stopPropagation()), l()
                    },
                    onClick: function(e) {
                        e.preventDefault(), e.stopPropagation(), o(), t ? l() : o()
                    }
                })
            }
            y.propTypes = {
                children: i.a.node.isRequired,
                className: i.a.string
            }, v.propTypes = {
                Tag: i.a.oneOfType([i.a.symbol, i.a.elementType]),
                desc: i.a.node.isRequired,
                onClose: i.a.func.isRequired,
                onMouseEnter: i.a.func,
                onMouseLeave: i.a.func,
                onClick: i.a.func,
                shouldShow: i.a.bool,
                className: i.a.string,
                iconClassName: i.a.string,
                iconDesc: i.a.node,
                children: i.a.node,
                style: i.a.object
            }, v.defaultProps = {
                Tag: y,
                shouldShow: !1,
                className: "help_box",
                iconClassName: "ico_help",
                iconDesc: o.a.t("common.help"),
                style: {}
            }
        },
        2595: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, "default", (function() {
                return qe
            }));
            var n = r(0),
                a = r.n(n),
                o = r(139),
                l = r(1693),
                i = r(2179),
                c = r(12),
                u = r.n(c),
                s = r(215),
                f = r(1694),
                m = r(1712),
                d = r(1727),
                b = r(10),
                p = r(1709);

            function y(e) {
                var t = e.no,
                    r = e.name,
                    n = e.team,
                    l = e.date,
                    i = e.status,
                    c = e.quota,
                    u = e.from,
                    s = Object(o.a)().t;
                return a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_td no"
                }, t), a.a.createElement("div", {
                    className: "lw_td name"
                }, a.a.createElement("p", {
                    className: "name_box"
                }, a.a.createElement("strong", null, r)), a.a.createElement("p", {
                    className: "team"
                }, n)), a.a.createElement("div", {
                    className: "lw_td target",
                    title: s("drive.filetransfer.transferhistory.lbl.source")
                }, a.a.createElement("p", {
                    title: u
                }, u)), a.a.createElement("div", {
                    className: "lw_td date",
                    title: s("drive.filetransfer.transferhistory.lbl.date")
                }, Object(p.d)(l, "yyyy.MM.dd")), a.a.createElement("div", {
                    className: "lw_td status"
                }, function(e) {
                    switch (e) {
                        case "PENDING":
                            return b.a.t("drive.filetransfer.transferhistory.status.pending");
                        case "QUEUED":
                            return b.a.t("drive.filetransfer.transferhistory.status.ongoing");
                        case "COMPLETED":
                            return a.a.createElement("span", {
                                className: "point"
                            }, b.a.t("drive.filetransfer.transferhistory.status.complete"));
                        case "FAILED":
                            return b.a.t("drive.filetransfer.transferhistory.status.fail");
                        default:
                            return ""
                    }
                }(i)), a.a.createElement("div", {
                    className: "lw_td volume",
                    title: s("drive.filetransfer.transferhistory.lbl.size")
                }, Object(p.c)(c)))
            }
            y.propTypes = {
                no: u.a.number,
                name: u.a.string,
                team: u.a.string,
                date: u.a.number,
                status: u.a.oneOf(["QUEUED", "COMPLETED", "FAILED"]),
                quota: u.a.number,
                from: u.a.string
            }, y.defaultProps = {
                team: ""
            };
            var v = {
                    serviceCd: "FILE_MOVE"
                },
                O = {
                    ALL_MEMBER: "ALL_MEMBER",
                    MEMBER: "MEMBER",
                    GROUP: "GROUP",
                    PUBLIC_GROUP: "PUBLIC_GROUP"
                };

            function g() {
                return (g = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r)({}).hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return E(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? E(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var j = function(e) {
                    return {
                        url: "/drive/r/v1/folder-migrations",
                        method: "get",
                        params: {
                            order: "DESC",
                            limit: 10,
                            offset: 10 * (e.page - 1),
                            serviceCd: e.serviceCd
                        }
                    }
                },
                S = function(e) {
                    var t = e.data;
                    return {
                        items: t.items.map((function(e) {
                            var t = h(e.toOwnerName.split(" / "), 2);
                            return {
                                name: t[0],
                                team: t[1],
                                date: e.createDate,
                                status: e.status,
                                quota: e.quota,
                                from: e.fromOwnerName
                            }
                        })),
                        totalCount: t.total
                    }
                };

            function w(e) {
                var t = e.onClose,
                    r = Object(o.a)().t,
                    l = h(Object(n.useState)(1), 2),
                    i = l[0],
                    c = l[1],
                    u = 10 * (i - 1),
                    b = Object(n.useCallback)((function(e) {
                        c(e)
                    }), []),
                    p = Object(m.a)(j({
                        page: i,
                        serviceCd: "FILE_MOVE"
                    }), S),
                    v = p.data,
                    O = p.reloadData;
                return Object(n.useEffect)((function() {
                    O(j({
                        page: i
                    }))
                }), [i]), a.a.createElement(f.a, null, a.a.createElement(s.a, {
                    className: "ly_common ly_page ly_fadein ly_filehistory"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, r("drive.filetransfer.transferhistory.lyrtit")), v && a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th no"
                }, r("drive.filetransfer.transferhistory.lbl.no")), a.a.createElement("div", {
                    className: "lw_th name"
                }, r("drive.filetransfer.transferhistory.lbl.destination")), a.a.createElement("div", {
                    className: "lw_th target"
                }, r("drive.filetransfer.transferhistory.lbl.source")), a.a.createElement("div", {
                    className: "lw_th date"
                }, r("drive.filetransfer.transferhistory.lbl.date")), a.a.createElement("div", {
                    className: "lw_th status"
                }, r("drive.filetransfer.transferhistory.lbl.status")), a.a.createElement("div", {
                    className: "lw_th volume"
                }, r("drive.filetransfer.transferhistory.lbl.size")))), a.a.createElement("div", {
                    className: "lw_table_scroll"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist"
                }, v.items.map((function(e, t) {
                    return a.a.createElement(y, g({}, e, {
                        no: u + t + 1,
                        key: "".concat(t).concat(e.createDate)
                    }))
                })))), !(null != v && v.totalCount) && a.a.createElement("div", {
                    className: "empty_list"
                }, a.a.createElement("p", {
                    className: "msg"
                }, r("drive.filetransfer.transferhistory.status.none"))), a.a.createElement(d.c, {
                    itemTotal: null == v ? void 0 : v.totalCount,
                    itemMaxCountPerPage: 10,
                    page: i,
                    onChangePage: b
                })), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: t
                }, r("common.close"))))
            }
            w.propTypes = {
                onClose: u.a.func
            };
            var P = r(1696),
                N = r(44),
                _ = r(21),
                I = r.n(_),
                C = r(7),
                D = r.n(C),
                A = r(1983),
                M = r(1737),
                R = r(1719),
                T = r(1937),
                k = r(45);

            function U(e) {
                return (U = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function x(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function L(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? x(Object(r), !0).forEach((function(t) {
                        F(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : x(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function F(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != U(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != U(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == U(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return G(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? G(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function G(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var B = {
                name: "",
                id: ""
            };

            function V(e) {
                var t = e.name,
                    r = e.value,
                    o = e.params,
                    l = e.findDatas,
                    i = e.onBlur,
                    c = e.onChange,
                    u = e.placeholder,
                    s = e.getValueFromItem,
                    f = e.renderItem,
                    m = e.forceUpdateFlag,
                    d = q(Object(n.useState)(!1), 2),
                    b = d[0],
                    p = d[1],
                    y = q(Object(n.useState)(""), 2),
                    v = y[0],
                    O = y[1],
                    g = Object(R.j)(l, o),
                    h = g.searchedDatas,
                    E = g.searchDatas,
                    j = g.setSearchedDatas,
                    S = Object(R.i)(h),
                    w = S.scrollRef,
                    P = S.focusedItem,
                    N = S.focusedItemIndex,
                    _ = S.resetFocusItem,
                    C = S.focusNextItem,
                    A = S.focusPrevItem,
                    M = function() {
                        j([]), _()
                    },
                    T = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : B;
                        return function() {
                            c(e), O(e.name), p(!1), M()
                        }
                    };
                return Object(n.useEffect)((function() {
                    O("")
                }), [m]), a.a.createElement("div", {
                    className: "srch_member"
                }, a.a.createElement("div", {
                    className: I()("task", {
                        is_typing: b
                    })
                }, a.a.createElement("input", {
                    type: "text",
                    name: t,
                    placeholder: u,
                    value: v,
                    onChange: function(e) {
                        r && c(B), p(!0);
                        var t = e.target.value || "";
                        t.trim() ? E(t.trim()) : j([]), _(), O(t)
                    },
                    onKeyDown: function(e) {
                        if (h.length) switch (e.keyCode) {
                            case R.d.UP:
                                A();
                                break;
                            case R.d.DOWN:
                                C();
                                break;
                            case R.d.ENTER:
                                e.preventDefault(), P && (T(s(P))(), M())
                        }
                    },
                    onBlur: function(e) {
                        i(e), k.isMobile && P && T(s(P))(), M()
                    },
                    autoComplete: "off"
                }), r && a.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        c(null), O(""), p(!1)
                    }
                }, "제거"), !D.a.isEmpty(h) && a.a.createElement("ul", {
                    className: "member_list",
                    ref: w
                }, h.map((function(e, t) {
                    return f(L(L({}, e), {}, {
                        focus: N === t
                    }), T(s(e)))
                })))))
            }
            V.propTypes = {
                name: u.a.string.isRequired,
                params: u.a.object,
                value: u.a.oneOfType([u.a.string, u.a.number]),
                findDatas: u.a.func,
                onChange: u.a.func.isRequired,
                onBlur: u.a.func,
                getValueFromItem: u.a.func.isRequired,
                placeholder: u.a.string,
                forceUpdateFlag: u.a.any,
                renderItem: u.a.func
            }, V.defaultProps = {
                placeholder: "",
                findDatas: R.g,
                onBlur: function() {},
                renderItems: function() {
                    return ""
                }
            };
            var Q = ["name", "id"];

            function $(e) {
                return ($ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function W(e) {
                return function(e) {
                    if (Array.isArray(e)) return H(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || z(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || z(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function z(e, t) {
                if (e) {
                    if ("string" == typeof e) return H(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? H(e, t) : void 0
                }
            }

            function H(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function Y() {
                return (Y = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r)({}).hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function J(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function X(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? J(Object(r), !0).forEach((function(t) {
                        Z(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : J(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function Z(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != $(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != $(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == $(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var ee = {
                excludeAdditionalUser: !0,
                keywordTargets: ["NAME", "EMAIL"],
                searchOnlyDomain: !0,
                ignoreAccessLimit: !0,
                includeNoDisplay: !0,
                excludeStatues: ["STANDBY", "AWAITING"],
                contactStatuses: ["100", "300", "400", "500", "600"],
                kinds: ["DOMAIN_USER"]
            };

            function te(e) {
                return {
                    name: e.name,
                    id: e.id
                }
            }

            function re(e, t) {
                var r = e.name,
                    n = e.id,
                    o = function(e, t) {
                        if (null == e) return {};
                        var r, n, a = function(e, t) {
                            if (null == e) return {};
                            var r = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== t.indexOf(n)) continue;
                                    r[n] = e[n]
                                } return r
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < o.length; n++) r = o[n], -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (a[r] = e[r])
                        }
                        return a
                    }(e, Q);
                return a.a.createElement(R.b, Y({
                    key: "".concat(n, "_").concat(o.domainId),
                    onMouseDown: t,
                    name: r
                }, o))
            }

            function ne(e) {
                return {
                    name: e.name,
                    id: e.groupId,
                    quota: e.usedQuota - e.recycleQuota - (e.versionQuota || 0)
                }
            }

            function ae(e, t) {
                var r = e.name,
                    n = e.groupId,
                    o = e.focus,
                    l = e.type;
                return a.a.createElement("li", {
                    key: n,
                    className: I()("has_txt", {
                        focus: o
                    }),
                    onMouseDown: t
                }, a.a.createElement("div", {
                    className: "infor"
                }, a.a.createElement("div", {
                    className: "name_box"
                }, "EXTERNAL_GROUP" === l && a.a.createElement("i", {
                    className: "ico_works"
                }, "LINE WORKS"), a.a.createElement("span", {
                    className: "name"
                }, r))))
            }

            function oe(e) {
                var t = e.value,
                    r = e.title,
                    l = e.desc,
                    i = e.radioProps,
                    c = e.AutoCompletionProps,
                    u = e.onChange,
                    s = e.reset,
                    f = e.useMemberFolder,
                    m = e.isMemberAll,
                    d = e.initialTarget,
                    b = void 0 === d ? f ? m ? O.ALL_MEMBER : O.MEMBER : O.GROUP : d,
                    p = Object(o.a)().t,
                    y = Object(T.a)().isVisible,
                    v = K(Object(n.useState)(b), 2),
                    g = v[0],
                    h = v[1],
                    E = Object(n.useCallback)((function() {
                        var e = m ? O.ALL_MEMBER : O.MEMBER;
                        h(e), u({
                            target: e
                        })
                    }), [u]),
                    j = Object(n.useCallback)((function() {
                        h(O.GROUP), u({
                            target: O.GROUP
                        })
                    }), [u]),
                    S = Object(n.useCallback)((function() {
                        h(O.PUBLIC_GROUP), u({
                            target: O.PUBLIC_GROUP
                        })
                    }), [u]),
                    w = Object(n.useCallback)((function(e) {
                        u(X({
                            target: g
                        }, e))
                    }), [g, u]),
                    P = Object(R.h)(),
                    N = Object(n.useMemo)((function() {
                        var e = {
                            value: t.id,
                            onChange: w
                        };
                        if ([O.MEMBER, O.ALL_MEMBER].includes(g)) {
                            var r = ee.excludeStatues;
                            Object.assign(e, {
                                forceUpdateFlag: "".concat(s, "_member"),
                                placeholder: p("drive.filetransfer.source.search.plhd"),
                                params: X(X(X({}, P), ee), g === O.ALL_MEMBER ? {
                                    excludeStatues: r
                                } : {
                                    excludeStatues: [].concat(W(r), ["RESIGN"])
                                }),
                                getValueFromItem: te,
                                renderItem: re
                            })
                        } else g === O.GROUP ? Object.assign(e, {
                            forceUpdateFlag: "".concat(s, "_group"),
                            placeholder: p("drive.filetransfer.source.search.plhd2"),
                            findDatas: function(e, t) {
                                return function(e) {
                                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                    return M.a.getTeamGroups(X(X({}, t), {}, {
                                        name: e
                                    })).then((function(e) {
                                        return e.data.items
                                    }))
                                }(e, t)
                            },
                            getValueFromItem: ne,
                            renderItem: ae
                        }) : g === O.PUBLIC_GROUP && Object.assign(e, {
                            forceUpdateFlag: "".concat(s, "_public_group"),
                            placeholder: p("drive.filetransfer.source.search.plhd3"),
                            findDatas: function(e, t) {
                                return function(e) {
                                    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                    return M.a.getShareDrives(X(X({}, t), {}, {
                                        name: e
                                    })).then((function(e) {
                                        return e.data.items.map((function(e) {
                                            return X(X({}, e), {}, {
                                                groupId: e.shareDriveId,
                                                deleteReservedYmdt: e.deletionTime,
                                                updateYmdt: e.updatedTime,
                                                createYmdt: e.createdTime,
                                                usedQuota: e.quota.used,
                                                recycleQuota: e.quota.trash
                                            })
                                        }))
                                    }))
                                }(e, t)
                            },
                            getValueFromItem: ne,
                            renderItem: ae
                        });
                        return e
                    }), [g, s, w, t.id]);
                return Object(n.useEffect)((function() {
                    !f && [O.MEMBER, O.ALL_MEMBER].includes(g) && h(O.GROUP)
                }), [f, g]), a.a.createElement("div", {
                    className: "file_relocation"
                }, a.a.createElement("p", {
                    className: "heading_txt"
                }, r), a.a.createElement("p", null, l), a.a.createElement("div", {
                    className: "fm"
                }, a.a.createElement("span", null, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: i.memberId,
                    name: i.name,
                    checked: m ? g === O.ALL_MEMBER : g === O.MEMBER,
                    disabled: !f,
                    onChange: E
                }), a.a.createElement("label", {
                    htmlFor: i.memberId
                }, p("drive.filetransfer.opn.mmbr"))), y("message-folder") && a.a.createElement("span", null, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: i.groupId,
                    name: i.name,
                    checked: g === O.GROUP,
                    onChange: j
                }), a.a.createElement("label", {
                    htmlFor: i.groupId
                }, p("stat.drive.usage.share.teamgroup.lbl"))), i.publicGroupId && a.a.createElement("span", null, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: i.publicGroupId,
                    name: i.name,
                    checked: g === O.PUBLIC_GROUP,
                    onChange: S
                }), a.a.createElement("label", {
                    htmlFor: i.publicGroupId
                }, p("audit.log.admin.detail.drive_group_folder.useOfficeFolder")))), a.a.createElement(V, Y({}, N, c)))
            }
            oe.propTypes = {
                title: u.a.string,
                desc: u.a.string,
                value: u.a.shape({
                    name: u.a.string,
                    id: u.a.oneOfType([u.a.string, u.a.number]),
                    quota: u.a.number
                }),
                onChange: u.a.func.isRequired,
                radioProps: u.a.shape({
                    memberId: u.a.string,
                    groupId: u.a.string,
                    publicGroupId: u.a.string,
                    name: u.a.string
                }),
                AutoCompletionProps: u.a.shape({
                    name: u.a.string
                }),
                reset: u.a.number,
                useMemberFolder: u.a.bool,
                isMemberAll: u.a.bool,
                initialTarget: u.a.oneOf(Object.values(O))
            }, oe.defaultProps = {
                title: "",
                desc: "",
                value: {}
            };
            var le = function(e) {
                    return "/drive/r/v1/members/".concat(e, "/quota")
                },
                ie = function(e) {
                    var t = e.response;
                    return (void 0 === t ? {} : t).data
                };

            function ce(e, t, r) {
                var a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ie,
                    o = Object(m.a)((function() {
                        return Promise.resolve({
                            data: null
                        })
                    }), r, a),
                    l = o.data,
                    i = o.errorData,
                    c = o.reloadData;
                return Object(n.useEffect)((function() {
                    e.id ? c(t(e), r, a) : c((function() {
                        return Promise.resolve({
                            data: null
                        })
                    }))
                }), [e.id]), {
                    data: l,
                    errorData: i
                }
            }

            function ue(e, t) {
                var r = Object(n.useRef)(e);
                Object(n.useEffect)((function() {
                    r.current < e && t(), r.current = e
                }), [e, t])
            }

            function se(e) {
                return (se = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function fe() {
                return (fe = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r)({}).hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function me(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function de(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? me(Object(r), !0).forEach((function(t) {
                        be(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : me(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function be(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != se(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != se(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == se(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function pe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ye(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ye(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ye(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function ve(e) {
                var t = e.data;
                return {
                    quota: "number" == typeof t.usedQuota ? t.usedQuota - t.recycleQuota - (t.versionQuota || 0) : "number" == typeof t.totalUsedQuota ? t.totalUsedQuota : t.quota || 0
                }
            }

            function Oe(e) {
                var t = e.id,
                    r = e.target,
                    n = e.quota;
                return t ? r === O.ALL_MEMBER ? le(t) : function() {
                    return Promise.resolve({
                        data: {
                            quota: n
                        }
                    })
                } : null
            }

            function ge(e) {
                var t = e.useMemberFolder,
                    r = e.onClickNextStep,
                    l = e.fetchData,
                    i = e.reset,
                    c = Object(o.a)().t,
                    u = pe(Object(n.useState)({}), 2),
                    s = u[0],
                    f = u[1],
                    m = pe(Object(n.useState)(!1), 2),
                    d = m[0],
                    b = m[1];
                ue(i, Object(n.useCallback)((function() {
                    b(!1), f({})
                }), []));
                var y = Object(A.b)(),
                    v = Object(n.useCallback)((function() {
                        b((function(e) {
                            return !e
                        }))
                    }), []),
                    O = ce(s, Oe, ve),
                    g = O.data,
                    h = O.errorData;
                Object(n.useEffect)((function() {
                    l(de(de(de({}, g), s), {}, {
                        errorData: h
                    }))
                }), [s, g, h]);
                var E = s.id && g && "number" == typeof g.quota,
                    j = h && h.code;
                return a.a.createElement("li", {
                    className: I()("item", {
                        fold: d
                    })
                }, a.a.createElement("div", {
                    className: "tit"
                }, a.a.createElement("h4", {
                    className: ""
                }, c("drive.filetransfer.source.header")), " ", a.a.createElement(A.a, fe({
                    className: I()("has_tooltip", {
                        show: y.shouldShow
                    }),
                    desc: a.a.createElement(a.a.Fragment, null, a.a.createElement("p", null, c("drive.filetransfer.source.tooltip1")), a.a.createElement("p", null, c("drive.filetransfer.source.tooltip2")))
                }, y))), s.id && g && a.a.createElement("span", {
                    className: "selected_option"
                }, a.a.createElement("span", {
                    className: "user"
                }, s.name), a.a.createElement("span", {
                    className: "txt"
                }, ", ".concat(Object(p.c)(g.quota)))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    onClick: v
                }, a.a.createElement("i", null, c("common.opn.open"))), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement(oe, {
                    useMemberFolder: t,
                    reset: i,
                    value: s,
                    title: c("drive.filetransfer.desc1"),
                    desc: c("drive.filetransfer.desc2"),
                    radioProps: {
                        memberId: "from_file_member",
                        groupId: "from_file_group",
                        name: "from_type"
                    },
                    AutoCompletionProps: {
                        name: "tarnsfer_from"
                    },
                    isMemberAll: !0,
                    onChange: f
                }), E && a.a.createElement("p", {
                    className: "result",
                    dangerouslySetInnerHTML: {
                        __html: c("drive.filetransfer.source.size", {
                            N: '<strong class="point">'.concat(Object(p.c)(g.quota), "</strong>")
                        })
                    }
                }), j && a.a.createElement("p", {
                    className: "result"
                }, c("drive.filetransfer.auth.ertxt")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !E,
                    onClick: function() {
                        b(!0), r(de(de({}, g), s))
                    }
                }, c("common.next")))))
            }

            function he(e) {
                return (he = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ee() {
                return (Ee = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r)({}).hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function je(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function Se(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? je(Object(r), !0).forEach((function(t) {
                        we(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : je(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function we(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != he(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != he(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == he(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Pe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ne(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Ne(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ne(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function _e(e) {
                var t = e.data;
                return t ? {
                    quota: t.totalUnusedQuota || t.unusedQuota || 0
                } : null
            }

            function Ie(e) {
                var t = e.id,
                    r = e.target;
                return t ? r === O.MEMBER ? le(t) : "/storage/s/v1/shared-storage/quota" : null
            }

            function Ce(e) {
                var t = e.useMemberFolder,
                    r = e.onClickNextStep,
                    l = e.forceOpen,
                    i = e.fetchData,
                    c = e.reset,
                    u = e.doValidate,
                    s = Object(o.a)().t,
                    f = Pe(Object(n.useState)({}), 2),
                    m = f[0],
                    d = f[1],
                    b = Pe(Object(n.useState)(!0), 2),
                    y = b[0],
                    v = b[1],
                    O = Object(n.useRef)(l);
                Object(n.useEffect)((function() {
                    O.current < l && v(!1)
                }), [l]), ue(c, Object(n.useCallback)((function() {
                    v(!0), d({})
                }), []));
                var g = Object(A.b)(),
                    h = Object(n.useCallback)((function() {
                        v((function(e) {
                            return !e
                        }))
                    }), []),
                    E = ce(m, Ie, _e),
                    j = E.data,
                    S = E.errorData;
                Object(n.useEffect)((function() {
                    i(Se(Se(Se({}, j), m), {}, {
                        errorData: S
                    }))
                }), [m, j, S]);
                var w = m.id && j && "number" == typeof j.quota,
                    P = S && S.code,
                    N = w && u();
                return a.a.createElement("li", {
                    className: I()("item", {
                        fold: y
                    })
                }, a.a.createElement("div", {
                    className: "tit"
                }, a.a.createElement("h4", {
                    className: ""
                }, s("drive.filetransfer.destination.header")), " ", a.a.createElement(A.a, Ee({
                    className: I()("has_tooltip", {
                        show: g.shouldShow
                    }),
                    desc: a.a.createElement(a.a.Fragment, null, a.a.createElement("p", null, s("drive.filetransfer.destination.tooltip1")), a.a.createElement("p", null, s("drive.filetransfer.destination.tooltip2")))
                }, g))), m.id && j && a.a.createElement("span", {
                    className: "selected_option"
                }, a.a.createElement("span", {
                    className: "user"
                }, m.name), a.a.createElement("span", {
                    className: "txt"
                }, ", ".concat(Object(p.c)(j.quota)))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    onClick: h
                }, a.a.createElement("i", null, s("common.opn.open"))), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement(oe, {
                    useMemberFolder: t,
                    reset: c,
                    value: m,
                    title: s("drive.filetransfer.destination.desc1"),
                    desc: "",
                    radioProps: {
                        memberId: "to_file_member",
                        groupId: "to_file_group",
                        publicGroupId: "to_file_public_group",
                        name: "to_type"
                    },
                    AutoCompletionProps: {
                        name: "tarnsfer_to"
                    },
                    onChange: d
                }), w && a.a.createElement("p", {
                    className: "result",
                    dangerouslySetInnerHTML: {
                        __html: s("drive.filetransfer.target.size", {
                            N: '<strong class="point">'.concat(Object(p.c)(j.quota), "</strong>")
                        })
                    }
                }), P && a.a.createElement("p", {
                    className: "result"
                }, s("drive.filetransfer.auth.ertxt")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !N,
                    onClick: function() {
                        var e = Se(Se({}, m), j);
                        r(e)
                    }
                }, s("drive.filetransfer.pgtit")))))
            }

            function De(e) {
                return (De = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ae(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function Me(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ae(Object(r), !0).forEach((function(t) {
                        Re(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ae(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function Re(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != De(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != De(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == De(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function Te(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ke(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? ke(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ke(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            ge.propTypes = {
                useMemberFolder: u.a.bool,
                onClickNextStep: u.a.func,
                fetchData: u.a.func,
                reset: u.a.number
            }, ge.defaultProps = {
                onClickNextStep: D.a.noop,
                fetchData: D.a.noop,
                reset: 0
            }, Ce.propTypes = {
                useMemberFolder: u.a.bool,
                onClickNextStep: u.a.func,
                fetchData: u.a.func,
                forceOpen: u.a.number,
                reset: u.a.number,
                doValidate: u.a.func
            }, Ce.defaultProps = {
                onClickNextStep: D.a.noop,
                fetchData: D.a.noop,
                forceOpen: 0,
                reset: 0,
                doValidate: D.a.noop
            };

            function Ue(e) {
                switch (e) {
                    case "NOT_REGISTER_USER":
                        return {
                            title: b.a.t("drive.filetransfer.error.unregistered.user")
                        };
                    case "NOT_REGISTER_GROUP":
                        return {
                            title: b.a.t("drive.filetransfer.error.unregistered.group")
                        };
                    case "NOT_ENOUGH_QUOTA":
                        return {
                            title: b.a.t("drive.filetransfer.error.enoughQuota.title"), description: b.a.t("drive.filetransfer.error.enoughQuota.desc")
                        };
                    default:
                        return {
                            title: b.a.t("drive.filetransfer.error.fail"), description: "[code: ".concat(e, "]")
                        }
                }
            }

            function xe() {
                var e = Object(o.a)().t,
                    t = Te(Object(n.useState)(0), 2),
                    r = t[0],
                    l = t[1],
                    i = Object(n.useRef)(null),
                    c = Object(n.useRef)(null),
                    u = Object(n.useMemo)((function() {
                        return {
                            onCancel: N.c.close,
                            onConfirm: N.c.close
                        }
                    }), []),
                    s = Te(Object(n.useState)(0), 2),
                    f = s[0],
                    m = s[1],
                    d = Object(P.c)(),
                    b = Object(n.useCallback)((function() {
                        var e, t;
                        N.c.close(), d((e = i.current.id, t = c.current.id, {
                            url: "/drive/r/v1/folder-migrations",
                            method: "post",
                            params: v,
                            data: {
                                fromOwnerId: e,
                                toOwnerId: t
                            }
                        })).then((function() {
                            i.current = null, c.current = null, m((function(e) {
                                return e + 1
                            }))
                        })).catch((function(e) {
                            Object(N.c)(Object.assign(Ue(e.response.data.code), u, {
                                type: "alert"
                            }))
                        }))
                    }), []),
                    p = Object(P.c)(),
                    y = Te(Object(n.useState)(!0), 2),
                    O = y[0],
                    g = y[1];
                return Object(n.useEffect)((function() {
                    p({
                        url: "/drive/r/v1/config/personal-folder",
                        method: "get"
                    }).then((function(e) {
                        var t = e.data;
                        g(t.usePersonalFolder)
                    }))
                }), []), a.a.createElement("ol", {
                    className: "lw_step_box drive"
                }, a.a.createElement(ge, {
                    useMemberFolder: O,
                    reset: f,
                    onClickNextStep: function(e) {
                        i.current = e, l((new Date).getTime())
                    },
                    fetchData: function(e) {
                        return i.current = e
                    }
                }), a.a.createElement(Ce, {
                    useMemberFolder: O,
                    reset: f,
                    forceOpen: r,
                    fetchData: function(e) {
                        return c.current = e
                    },
                    onClickNextStep: function(t) {
                        c.current = t, t.id === i.current.id ? Object(N.c)(Me({
                            type: "alert",
                            title: e("drive.filetransfer.alert.confirmtransfer.desc4")
                        }, u)) : t.quota < i.current.quota ? Object(N.c)(Me(Me({
                            type: "alert"
                        }, Ue("NOT_ENOUGH_QUOTA")), u)) : Object(N.c)({
                            type: "confirm",
                            title: e("drive.filetransfer.alert.confirmtransfer.title"),
                            description: a.a.createElement(a.a.Fragment, null, e("drive.filetransfer.alert.confirmtransfer.desc1"), a.a.createElement("br", null), e("drive.filetransfer.alert.confirmtransfer.desc2"), a.a.createElement("br", null), e("drive.filetransfer.alert.confirmtransfer.desc3")),
                            onCancel: N.c.close,
                            onConfirm: b
                        })
                    },
                    doValidate: function() {
                        var e, t;
                        return !(null !== (e = i.current) && void 0 !== e && null !== (t = e.errorData) && void 0 !== t && t.code)
                    }
                }))
            }

            function Le(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(r)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Fe(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Fe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Fe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function qe() {
                var e = Object(o.a)().t,
                    t = Le(Object(n.useState)(!1), 2),
                    r = t[0],
                    c = t[1],
                    u = Object(n.useCallback)((function(e) {
                        e.preventDefault(), c(!0)
                    }), []),
                    s = Object(n.useCallback)((function() {
                        c(!1)
                    }), []);
                return a.a.createElement(l.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }]
                }, a.a.createElement(l.b, {
                    className: "sticky_box with_tab service",
                    title: e("drive.pgtit"),
                    guide: "/adm-svcdr-filetf-qm",
                    tabs: i.tabs,
                    sticky: !0
                }, a.a.createElement("div", {
                    className: "cont"
                }, a.a.createElement(xe, null), a.a.createElement("p", {
                    className: "lw_note"
                }, e("drive.filetransfer.desc3"), a.a.createElement("a", {
                    href: "#",
                    className: "link_line",
                    onClick: u
                }, e("drive.filetransfer.desc5"))))), r && a.a.createElement(w, {
                    onClose: s
                }))
            }
        }
    }
]);
//# sourceMappingURL=1270.43725a22e26f0f476de3.js.map