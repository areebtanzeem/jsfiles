(window.webpackJsonp = window.webpackJsonp || []).push([
    [1236], {
        1700: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            })), n.d(t, "c", (function() {
                return h
            })), n.d(t, "e", (function() {
                return j
            })), n.d(t, "d", (function() {
                return N.a
            })), n.d(t, "b", (function() {
                return S.a
            }));
            var r = n(0),
                a = n.n(r),
                o = n(214),
                c = n(21),
                l = n.n(c),
                i = n(45),
                s = n(139),
                u = n(1692),
                m = n(1699),
                f = n(142);

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var p = function(e) {
                    var t = e.type,
                        n = e.isHoverEnabled,
                        c = e.direction,
                        b = e.message,
                        p = e.children,
                        v = Object(s.a)().t,
                        y = Object(m.c)(),
                        h = d(Object(r.useState)(!1), 2),
                        g = h[0],
                        E = h[1],
                        O = Object(r.useRef)(null),
                        _ = Object(r.useRef)(!1),
                        w = function() {
                            _.current = !1, setTimeout((function() {
                                _.current || E(!1)
                            }), 100)
                        },
                        j = i.isMobile ? {
                            onClick: function() {
                                E((function(e) {
                                    return !e
                                }))
                            }
                        } : {
                            onMouseEnter: function() {
                                _.current = !0, E(!0)
                            },
                            onMouseLeave: w
                        };
                    return Object(f.e)(O, w), n ? a.a.createElement("div", Object.assign({
                        ref: O,
                        className: l()({
                            lwds_bubbletip: "basic" === t,
                            lwds_bubbletip_freeplan: "freeplan" === t
                        })
                    }, j), p, g && a.a.createElement("div", {
                        className: "lwds_bubbletip_layer direction_".concat(c)
                    }, "freeplan" === t ? a.a.createElement(a.a.Fragment, null, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(u.a, {
                        i18nKey: "tooltip.fr01",
                        components: [a.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), a.a.createElement(o.b, {
                        onClick: y
                    }, v("tooltip.fr02"))) : b && a.a.createElement("p", {
                        className: "msg"
                    }, b))) : a.a.createElement(a.a.Fragment, null, p)
                },
                v = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                y = function(e) {
                    var t = e.children,
                        n = e.className;
                    return a.a.createElement("div", {
                        className: n
                    }, t)
                },
                h = function(e) {
                    var t = e.children,
                        n = e.open,
                        o = e.desc,
                        c = e.close,
                        l = e.Tag,
                        i = void 0 === l ? y : l,
                        u = e.className,
                        m = void 0 === u ? "help_box" : u,
                        f = e.shouldShow,
                        d = void 0 !== f && f,
                        b = e.iconClassName,
                        p = void 0 === b ? "ico_help" : b,
                        h = e.iconDesc,
                        g = void 0 === h ? "help" : h,
                        E = e.style,
                        O = void 0 === E ? {} : E,
                        _ = v(e, ["children", "open", "desc", "close", "Tag", "className", "shouldShow", "iconClassName", "iconDesc", "style"]),
                        w = Object(s.a)().t,
                        j = r.Fragment === i ? {} : {
                            className: m
                        },
                        N = Object(r.useRef)(null),
                        S = Object(r.useRef)(null),
                        x = Object(r.useCallback)((function(e) {
                            N.current && N.current.contains(e.target) || S.current && S.current.contains(e.target) || c()
                        }), []);
                    return Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", x),
                            function() {
                                document.body.removeEventListener("click", x)
                            }
                    }), []), a.a.createElement(i, Object.assign({}, j), a.a.createElement("a", Object.assign({
                        href: "#",
                        className: p
                    }, _, {
                        ref: N
                    }), g), t, d && a.a.createElement("div", {
                        className: "ly_tooltip",
                        style: O,
                        ref: S
                    }, a.a.createElement("div", {
                        className: "msg",
                        onClick: n
                    }, o), a.a.createElement("button", {
                        type: "button",
                        className: "btn_tooltip_close",
                        onClick: _.onClose
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, w("common.closetooltip.label.btn")))))
                };

            function g(e) {
                return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function E(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != g(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != g(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function j() {
                var e = _(Object(r.useState)(!1), 2),
                    t = e[0],
                    n = e[1];
                return function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? E(Object(n), !0).forEach((function(t) {
                            O(e, t, n[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : E(Object(n)).forEach((function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                        }))
                    }
                    return e
                }({
                    shouldShow: t
                }, {
                    onClose: function(e) {
                        e.preventDefault(), n(!1)
                    },
                    open: function() {
                        n(!0)
                    },
                    close: function() {
                        n(!1)
                    },
                    onClick: function(e) {
                        e.preventDefault(), n((function(e) {
                            return !e
                        }))
                    }
                })
            }
            var N = n(1701),
                S = n(1705)
        },
        1701: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                c = n.n(o),
                l = n(12),
                i = n.n(l),
                s = n(139),
                u = n(142),
                m = n(37);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function b(e) {
                var t = e.children,
                    n = e.direction,
                    o = e.useCloseButton,
                    l = void 0 !== o && o,
                    i = e.className,
                    d = void 0 === i ? "" : i,
                    b = e.isDisabled,
                    p = void 0 !== b && b,
                    v = e.initialOpened,
                    y = void 0 !== v && v,
                    h = e.onToggle,
                    g = void 0 === h ? function() {} : h,
                    E = Object(s.a)().t,
                    O = f(Object(r.useState)(y), 2),
                    _ = O[0],
                    w = O[1],
                    j = Object(r.useRef)(),
                    N = Object(u.d)((function(e) {
                        var t = e.target;
                        j.current.contains(t) || w(!1)
                    }));
                return Object(r.useEffect)((function() {
                    g(_)
                }), [_]), a.a.createElement("div", {
                    className: "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: c()("ico_help", {
                        on: _
                    }, d),
                    onClick: Object(m.a)((function(e) {
                        e.stopPropagation(), !p && w((function(e) {
                            return !e
                        }))
                    })),
                    style: p ? {
                        cursor: "default"
                    } : null,
                    ref: j
                }, a.a.createElement("i", {
                    className: "blind"
                }, E("common.help"))), _ && a.a.createElement("div", {
                    className: c()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "bottom" === n
                    }),
                    ref: N,
                    onClick: function(e) {
                        return e.stopPropagation()
                    }
                }, t, l && a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return w(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, E("common.closetooltip.label.btn")))))
            }
            b.propTypes = {
                children: i.a.node.isRequired,
                direction: i.a.oneOf(["top", "bottom", "right_bottom", "right_top"]),
                useCloseButton: i.a.bool,
                className: i.a.any,
                isDisabled: i.a.bool,
                initialOpened: i.a.bool,
                onToggle: i.a.func
            }
        },
        1709: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            })), n.d(t, "g", (function() {
                return o
            })), n.d(t, "c", (function() {
                return c
            })), n.d(t, "b", (function() {
                return i
            })), n.d(t, "d", (function() {
                return s
            })), n.d(t, "f", (function() {
                return u
            })), n.d(t, "e", (function() {
                return m
            }));
            var r = n(140),
                a = ["byte", "KB", "MB", "GB", "TB"];

            function o(e, t) {
                var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var o = a.findIndex((function(e) {
                        return e === n
                    })),
                    c = a.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, c - o)).toFixed(r)
            }

            function c(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : i(l(t, e), n)
            }

            function l(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(n)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(n)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(n)).concat(t, "MB") : "".concat((e / 1024).toFixed(n)).concat(t, "KB")
            }

            function s(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    n = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var a = Object.assign({}, n ? {
                    zone: n
                } : {});
                return r.DateTime.fromMillis(e, a).toFormat(t)
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? r.DateTime.fromISO(e).toFormat(t) : ""
            }

            function m(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        2052: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return l
            })), n.d(t, "b", (function() {
                return i
            }));
            var r = n(1737),
                a = n(145),
                o = n(216),
                c = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, l)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                l = [{
                    label: Object(a.b)("stat.drive.updownload.tabtitle"),
                    link: "/statistics/drive/updownload"
                }, {
                    label: Object(a.b)("stat.sharedstorage.usage.header"),
                    link: "/statistics/drive/usage"
                }, {
                    label: Object(a.b)("stat.drive.personalstat.lbl"),
                    link: "/statistics/drive/personal-folder-status"
                }];

            function i() {
                var e = this;
                return Object(o.c)((function() {
                    return c(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, n;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0, e.next = 3, r.a.getPersonalFolderConfig();
                                case 3:
                                    return t = e.sent, n = t.data, e.abrupt("return", n.usePersonalFolder);
                                case 8:
                                    return e.prev = 8, e.t0 = e.catch(0), console.log(e.t0), e.abrupt("return", !1);
                                case 12:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [0, 8]
                        ])
                    })))
                })) ? l : l.slice(0, 2)
            }
        },
        2644: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                o = n(139),
                c = n(1692),
                l = n(1737),
                i = n(44),
                s = n(175),
                u = n(1711),
                m = n(1693),
                f = n(1700),
                d = n(108),
                b = n(1709),
                p = n(2052),
                v = function(e) {
                    var t = e.title,
                        n = e.desc,
                        r = e.children;
                    return a.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, a.a.createElement("div", {
                        className: "lw_tr empty"
                    }, a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("p", {
                        className: "msg"
                    }, t && a.a.createElement("strong", {
                        className: "title no_request"
                    }, t), n && a.a.createElement("p", {
                        className: "desc"
                    }, n)), r)))
                },
                y = n(28),
                h = n(1703),
                g = n(15),
                E = n(25),
                O = n(84),
                _ = function(e) {
                    var t = e.item,
                        n = e.idx,
                        r = Object(o.a)().t,
                        l = Object(h.e)((function() {
                            return a.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return l.close()
                                }
                            }, r("common.close"))
                        })),
                        i = Object(g.e)().ui.view;
                    return a.a.createElement("div", {
                        className: "lw_tr"
                    }, i !== g.d.SMALL && a.a.createElement("div", {
                        className: "lw_td idx"
                    }, n), a.a.createElement("div", {
                        className: "lw_td profile"
                    }, a.a.createElement("span", {
                        className: "thumb_cover"
                    }, a.a.createElement("img", {
                        src: t.photoUrl || y.d,
                        alt: "profile img"
                    }))), a.a.createElement("div", {
                        className: "lw_td user_name",
                        onClick: function() {
                            l.open({
                                id: t.userId
                            })
                        }
                    }, a.a.createElement("span", {
                        className: "name_cover"
                    }, a.a.createElement("span", {
                        className: "name",
                        title: t.name
                    }, t.name), a.a.createElement("span", {
                        className: "name_en"
                    }, t.i18nName)), a.a.createElement("span", {
                        className: "email"
                    }, t.email)), a.a.createElement("div", {
                        className: "lw_td org",
                        title: r("common.org")
                    }, t.orgUnitName), a.a.createElement("div", {
                        className: "lw_td capacity",
                        title: r("archive.down.fileSize")
                    }, Object(b.b)(t.usedQuota, "", 1), t.exceptionalUser && a.a.createElement(f.d, {
                        className: "ico_help fail on",
                        direction: "right_top"
                    }, "ja_JP" !== E.a && a.a.createElement("strong", {
                        className: "warn_tit"
                    }, a.a.createElement(c.a, {
                        i18nKey: "stat.drive.personalstat.excep.tooltip1"
                    })), a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(c.a, {
                        i18nKey: "stat.drive.personalstat.excep.tooltip2"
                    })), a.a.createElement(O.a, {
                        href: "/service/drive/personal#exceptional-user"
                    }, a.a.createElement(c.a, {
                        i18nKey: "stat.drive.personalstat.excep.tooltiplink"
                    })))))
                };

            function w(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return j(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? j(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.default = function() {
                var e = Object(o.a)().t,
                    t = Object(u.f)(),
                    n = w(Object(r.useState)(), 2),
                    y = n[0],
                    h = n[1],
                    g = w(Object(r.useState)(), 2),
                    E = g[0],
                    O = g[1],
                    j = w(Object(r.useState)(!1), 2),
                    N = j[0],
                    S = j[1],
                    x = w(Object(r.useState)(), 2),
                    k = x[0],
                    A = x[1],
                    C = Object(r.useRef)([]),
                    P = t.some((function(e) {
                        return e.id === u.a.MEMBER_USERS
                    }));
                Object(r.useEffect)((function() {
                    s.a.show(), l.a.getPersonalFolderConfig().then((function(e) {
                        var t = e.data;
                        A(t.usePersonalFolder)
                    })).catch((function(e) {
                        console.log(e), A(!1)
                    })).then((function() {
                        return l.a.getPersonalFolderStatus()
                    })).then((function(e) {
                        var t = e.data;
                        h(t.totalQuota), O(t.memberQuotaInfos), C.current = t._links.map((function(e) {
                            return e.href
                        }))
                    })).catch((function(e) {
                        console.log(e), S(!0)
                    })).finally((function() {
                        s.a.hide()
                    }))
                }), []);
                return void 0 === k ? null : k ? a.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: e("gnb.stat")
                    }]
                }, a.a.createElement(m.b, {
                    tabs: p.a,
                    className: "statistics fix_layout",
                    title: e("lnb.stat.drive"),
                    guide: "/adm-sttsdr-qm",
                    task: a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            P ? C.current.forEach((function(e) {
                                window.location.href = "".concat(e, "?serviceCd=DRIVE_PERSONAL_FOLDER_USAGE#w_download")
                            })) : Object(i.a)({
                                title: e("stat.alert.download.noauth.header"),
                                description: e("stat.alert.download.noauth.desc")
                            })
                        }
                    }, e("stat.drive.personalstat.download.btn"))
                }, a.a.createElement("div", {
                    className: "statistics_cover usage_rank"
                }, a.a.createElement("div", {
                    className: "member_view"
                }, a.a.createElement("section", {
                    className: "fix_contents"
                }, a.a.createElement("div", {
                    className: "fix_head memlist_head"
                }, a.a.createElement("div", {
                    className: "list_head"
                }, "number" == typeof y && a.a.createElement("h1", null, a.a.createElement("span", {
                    className: "group_name"
                }, a.a.createElement(c.a, {
                    i18nKey: "stat.drive.personalstat.total",
                    components: [a.a.createElement("em", {
                        className: "cnt"
                    })],
                    values: {
                        N: Object(b.b)(y)
                    }
                })), a.a.createElement(f.b, null, a.a.createElement(c.a, {
                    i18nKey: "stat.drive.personalstat.desc"
                }))))), a.a.createElement("div", {
                    className: "fix_body"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_head"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th idx"
                }), a.a.createElement("div", {
                    className: "lw_th profile"
                }, a.a.createElement("i", {
                    className: "blind"
                }, a.a.createElement(c.a, {
                    i18nKey: "profile.picture"
                }))), a.a.createElement("div", {
                    className: "lw_th user_name"
                }, a.a.createElement(c.a, {
                    i18nKey: "common.name"
                })), a.a.createElement("div", {
                    className: "lw_th org"
                }, a.a.createElement(c.a, {
                    i18nKey: "common.org"
                })), a.a.createElement("div", {
                    className: "lw_th capacity"
                }, a.a.createElement(c.a, {
                    i18nKey: "archive.down.fileSize"
                })))), a.a.createElement("div", {
                    className: "lw_table_scoll"
                }, N && a.a.createElement(v, {
                    title: a.a.createElement(c.a, {
                        i18nKey: "common.error.500.temp-error"
                    }),
                    desc: a.a.createElement(c.a, {
                        i18nKey: "common.error.500.temp-error_desc"
                    })
                }), E && (E.length ? a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_drop"
                }, E.map((function(e, t) {
                    return a.a.createElement(_, {
                        key: e.userId,
                        item: e,
                        idx: t + 1
                    })
                }))) : a.a.createElement(v, {
                    title: a.a.createElement(c.a, {
                        i18nKey: "audit.list.no_data"
                    })
                }))))))))) : a.a.createElement(d.b, null)
            }
        }
    }
]);
//# sourceMappingURL=1236.0a150c7115082fa932fd.js.map