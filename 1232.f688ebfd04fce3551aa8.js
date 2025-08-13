(window.webpackJsonp = window.webpackJsonp || []).push([
    [1232], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var r = null;
                return "object" !== l(t) || null === t || Object.entries(t).forEach((function(a) {
                    var o = i(a, 2),
                        c = o[0],
                        s = o[1];
                    n(e[c], s) || (r = null != r ? r : {}, "object" === l(e[c]) && "object" === l(s) ? r[c] = u(e[c], t[c], n) : r[c] = s)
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
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = {
                added: null,
                removed: null
            };
            var d = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    i = a[0],
                    c = a[1],
                    l = Object(r.useState)(f),
                    p = m(l, 2),
                    d = p[0],
                    b = p[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != i) return "object" !== s(e) || "object" !== s(i) ? e === i ? void b(f) : void b({
                            added: e,
                            removed: i
                        }) : void b({
                            added: u(i, e, t),
                            removed: u(e, i, t)
                        });
                        c(e)
                    }
                }), [e]);
                var h = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), b(f)
                };
                return [d, h, i]
            }
        },
        1712: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a),
                i = n(1696),
                c = n(175);

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function s(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? u(Object(n), !0).forEach((function(t) {
                        m(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function m(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != l(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != l(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == l(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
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

            function d(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(e) {
                        return e
                    },
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(e) {
                        return e
                    },
                    a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    l = Object(i.c)(a),
                    u = Object(r.useState)(null),
                    m = p(u, 2),
                    f = m[0],
                    d = m[1],
                    b = Object(r.useState)(null),
                    h = p(b, 2),
                    y = h[0],
                    v = h[1],
                    g = Object(r.useRef)(f),
                    E = Object(r.useRef)(f),
                    N = Object(r.useRef)(e),
                    w = Object(r.useRef)(n),
                    O = Object(r.useRef)(t);
                Object(r.useLayoutEffect)((function() {
                    a.disableInitialLoad || _()
                }), []), Object(r.useEffect)((function() {
                    E.current = f
                }), [f]);
                var j = function(e) {
                        if (o.a.isString(e)) return l.get(e);
                        if (o.a.isPlainObject(e)) return l(e);
                        if (o.a.isFunction(e)) return Promise.resolve(e());
                        if (Array.isArray(e)) {
                            var t = e.map((function(e) {
                                if (o.a.isString(e)) return l.get(e);
                                if (o.a.isPlainObject(e)) return l(e);
                                if (o.a.isFunction(e)) return Promise.resolve(e());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(t)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    _ = function(e, t, n) {
                        return e && (N.current = e), t && (O.current = t), n && (w.current = n), a.useLoading && c.a.show(), j(N.current).then((function(e) {
                            var t = O.current(e);
                            return g.current = t, E.current = t, d(t), v(null), t
                        })).catch((function(e) {
                            var t = w.current(e);
                            v(t)
                        })).finally((function() {
                            a.useLoading && c.a.hide()
                        }))
                    },
                    S = function(e, t) {
                        d((function(n) {
                            var r = function e(t, n) {
                                if (!o.a.isPlainObject(t) || !o.a.isPlainObject(n)) return t;
                                var r = s({}, t);
                                for (var a in n) r[a] = Object.prototype.hasOwnProperty.call(t, a) ? e(t[a], n[a]) : n[a];
                                return r
                            }(o.a.isFunction(e) ? e(n) : e, n);
                            return E.current = r, t && C(), r
                        }))
                    },
                    I = function() {
                        d(g.current)
                    },
                    C = function() {
                        g.current = E.current
                    },
                    D = !o.a.isEqual(g.current, E.current),
                    T = function() {
                        return !o.a.isEqual(g.current, E.current)
                    },
                    k = function() {
                        return g.current
                    };
                return {
                    data: f,
                    errorData: y,
                    setData: function(e, t) {
                        var n;
                        return d((function(r) {
                            return n = o.a.isFunction(e) ? e(r) : e, E.current = n, t && C(), n
                        })), n
                    },
                    mergeData: S,
                    reloadData: _,
                    resetData: I,
                    commitData: C,
                    dataChanged: D,
                    isDataChanged: T,
                    getOriginalData: k
                }
            }
        },
        1975: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return o
            })), n.d(t, "d", (function() {
                return i
            })), n.d(t, "a", (function() {
                return c
            })), n.d(t, "b", (function() {
                return l
            }));
            var r = n(28),
                a = n(6);

            function o(e, t) {
                var n = [];
                switch (e) {
                    case "kr":
                        n = ["ko_KR", "en_US", "ja_JP", "zh_CN", "zh_TW"];
                        break;
                    default:
                        n = ["ja_JP", "en_US", "ko_KR", "zh_CN", "zh_TW"]
                }
                return t.isEdu && (n = n.concat("mn_MN")), n
            }

            function i(e) {
                if (a.g) return !1;
                var t = e.replace(/\s/g, "").toLowerCase();
                return r.b.includes(t)
            }

            function c(e) {
                var t = e.basicInfoDTO,
                    n = e.languageTimeZoneDTO,
                    r = e.notificationDTO,
                    a = e.multiLanguageDTO,
                    o = {};
                return t.i18nCompanyNames.forEach((function(e) {
                    var t = e.language,
                        n = e.name;
                    o[t] = n
                })), {
                    isDomainChangable: t.enableDomainChange,
                    isDomainUsed: t.domain,
                    domainName: t.domainName,
                    companyName: t.companyName,
                    companyNamesI18n: o,
                    phoneNumber: t.phoneNumber,
                    primaryLanguage: n.language,
                    primaryTimezone: n.timeZone,
                    notificationIsAllowed: r.enabledToNotify,
                    notificationRange: r.availableOnlyManager ? "ADMIN" : "ALL",
                    multiLanguageLanguages: a.languages,
                    useI18nLanguages: a.useI18nLanguages
                }
            }

            function l(e) {
                var t = Object.keys(e.companyNamesI18n).map((function(t) {
                    return {
                        language: t,
                        name: e.companyNamesI18n[t]
                    }
                }));
                return {
                    basicInfoDTO: {
                        companyName: e.companyName,
                        domain: e.isDomainUsed,
                        domainName: e.domainName,
                        enableDomainChange: e.isDomainChangable,
                        i18nCompanyNames: t,
                        phoneNumber: e.phoneNumber
                    },
                    languageTimeZoneDTO: {
                        language: e.primaryLanguage,
                        timeZone: e.primaryTimezone
                    },
                    multiLanguageDTO: {
                        useI18nLanguages: e.useI18nLanguages,
                        languages: e.multiLanguageLanguages
                    },
                    notificationDTO: {
                        availableOnlyManager: "ADMIN" === e.notificationRange,
                        enabledToNotify: e.notificationIsAllowed
                    }
                }
            }
        },
        2138: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(1691);
            t.a = [{
                label: a.a.createElement(o.a, null, (function(e) {
                    return e("groupcompany.tabtit.diagram")
                })),
                link: "/general/tenant/groups"
            }, {
                label: a.a.createElement(o.a, null, (function(e) {
                    return e("groupcompany.tabtit.share")
                })),
                link: "/general/tenant/sharing-settings"
            }]
        },
        2586: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return Zt
            }));
            var r = n(0),
                a = n.n(r),
                o = n(214),
                i = n(21),
                c = n.n(i),
                l = n(7),
                u = n.n(l),
                s = n(139),
                m = n(1692),
                p = n(31),
                f = n(2669),
                d = n(46),
                b = n(2041),
                h = n(1696),
                y = n(1703),
                v = n(44),
                g = n(1702),
                E = n(1714),
                N = n(15),
                w = n(175),
                O = n(1693),
                j = n(223),
                _ = n(216),
                S = n(1697),
                I = n(1698),
                C = n(37),
                D = n(2138),
                T = n(12),
                k = n.n(T),
                x = n(215);

            function A(e) {
                var t = e.name,
                    n = e.count,
                    r = Object(s.a)().t;
                return a.a.createElement(x.a, {
                    className: "ly_drag_move",
                    style: {
                        display: "none"
                    }
                }, a.a.createElement("span", {
                    className: "drag_item"
                }, t), n > 1 && " ".concat(r("groupcompany.move.lbl.total", {
                    n: n - 1
                })))
            }
            A.propTypes = {
                name: k.a.string,
                count: k.a.number
            };
            var P = function() {
                    var e = Object(s.a)().t,
                        t = Object(p.h)();
                    return a.a.createElement(o.i, {
                        title: e("groupcompany.emptytxt.tit"),
                        desc: e("groupcompany.emptytxt.desc"),
                        linkLabel: e("groupcompany.emptytxt.link"),
                        onClickLink: function() {
                            return t.push("/general/tenant/groups#new")
                        }
                    })
                },
                R = n(45),
                M = n(142),
                L = n(1746);

            function B(e, t) {
                var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!n) {
                    if (Array.isArray(e) || (n = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return U(e, t);
                                var n = {}.toString.call(e).slice(8, -1);
                                return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? U(e, t) : void 0
                            }
                        }(e)) || t && e && "number" == typeof e.length) {
                        n && (e = n);
                        var r = 0,
                            a = function() {};
                        return {
                            s: a,
                            n: function() {
                                return r >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[r++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: a
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var o, i = !0,
                    c = !1;
                return {
                    s: function() {
                        n = n.call(e)
                    },
                    n: function() {
                        var e = n.next();
                        return i = e.done, e
                    },
                    e: function(e) {
                        c = !0, o = e
                    },
                    f: function() {
                        try {
                            i || null == n.return || n.return()
                        } finally {
                            if (c) throw o
                        }
                    }
                }
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function q(e) {
                var t = e.domainId,
                    n = e.companyName,
                    o = e.managerCount,
                    i = e.userCount,
                    l = e.selected,
                    u = e.represent,
                    m = e.onSelect,
                    p = e.onClick,
                    f = e.onDragStart,
                    d = e.onDragDropUpperbar,
                    b = e.onDragDropUnderbar,
                    h = e.onDragDropHighlight,
                    y = e.closed,
                    v = void 0 !== y && y,
                    g = e.isCorporation,
                    E = void 0 === g || g,
                    w = e.hasSubGroups,
                    O = e.folded,
                    j = e.onClickFold,
                    _ = e.style,
                    S = e.className,
                    I = e.keyword,
                    D = Object(s.a)().t,
                    T = Object(N.e)().data.verticalCode,
                    k = Object(r.useRef)();
                Object(r.useEffect)((function() {
                    var e = k.current,
                        t = function() {
                            return d()
                        },
                        n = function() {
                            return b(!0)
                        },
                        r = function() {
                            return h()
                        },
                        a = function() {
                            return b()
                        };
                    return e.addEventListener("drop-before", t), e.addEventListener("drop-into-first", n), e.addEventListener("drop-into-last", r), e.addEventListener("drop-after", a),
                        function() {
                            e.removeEventListener("drop-before", t), e.removeEventListener("drop-into-first", n), e.removeEventListener("drop-into-last", r), e.removeEventListener("drop-after", a)
                        }
                }), [h, b, d]);
                var x = function(e) {
                    ! function(e) {
                        V = !0, Z = document.getElementsByClassName("ly_drag_move")[0], document.body.classList.add("unselectable"), e.target.classList.add("dragging");
                        var t = X(e),
                            n = t.x,
                            r = t.y;
                        K(n, r, !0), R.isMobile ? (e.target.addEventListener("touchmove", $, {
                            passive: !1
                        }), e.target.addEventListener("touchend", H)) : (document.body.addEventListener("mousemove", $, {
                            passive: !1
                        }), document.body.addEventListener("mouseup", H))
                    }(e), f()
                };
                return a.a.createElement("li", {
                    className: c()(S, {
                        fold: O
                    }),
                    style: _
                }, a.a.createElement("span", {
                    ref: k,
                    className: c()("tree_item", {
                        corp: E,
                        selected: l,
                        closed: v
                    })
                }, a.a.createElement("span", {
                    className: "drag_handle",
                    onMouseDown: x,
                    onTouchStart: x
                }, !R.isMobile && a.a.createElement("span", {
                    className: "cst_tooltip"
                }, D("common.grabber.tooltip"))), !T.isEdu && a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: t,
                    checked: l,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        m(t.checked)
                    }
                }), a.a.createElement("label", {
                    htmlFor: t
                }, a.a.createElement("i", {
                    className: "blind"
                }, D("common.select")))), w && a.a.createElement("button", {
                    type: "button",
                    className: "btn_toggle_tree",
                    onClick: j
                }, a.a.createElement("i", {
                    className: "blind"
                }, D("groupcompany.blind.openclose.btn"))), a.a.createElement("a", {
                    href: "#",
                    className: "group_name",
                    onClick: Object(C.a)(p)
                }, a.a.createElement("span", {
                    className: "txt"
                }, a.a.createElement(L.a, {
                    keyword: I
                }, n)), u && a.a.createElement("em", {
                    className: "color_point"
                }, "(", D("groupcompany.represent.lbl"), ")")), a.a.createElement("span", {
                    className: "admin_count"
                }, o), a.a.createElement("span", {
                    className: "member_count"
                }, i)))
            }
            q.propTypes = {
                domainId: k.a.string.isRequired,
                companyName: k.a.string.isRequired,
                managerCount: k.a.number.isRequired,
                userCount: k.a.number.isRequired,
                represent: k.a.bool,
                selected: k.a.bool.isRequired,
                onSelect: k.a.func.isRequired,
                onClick: k.a.func.isRequired,
                onDragStart: k.a.func.isRequired,
                onDragDropUpperbar: k.a.func.isRequired,
                onDragDropUnderbar: k.a.func.isRequired,
                onDragDropHighlight: k.a.func.isRequired,
                closed: k.a.bool,
                isCorporation: k.a.bool,
                hasSubGroups: k.a.bool,
                folded: k.a.bool,
                onClickFold: k.a.func,
                style: k.a.object,
                className: k.a.string,
                keyword: k.a.string
            };
            var F = !1,
                V = !1,
                Z = null,
                G = null,
                z = null,
                W = [];

            function $(e) {
                var t, n;
                e.preventDefault();
                var r = X(e),
                    a = r.x,
                    o = r.y;
                if (K(a, o), J(), V && !F) {
                    var i = document.elementFromPoint(a, o).closest(".tree_item");
                    i && function(e, t) {
                        var n = e.getBoundingClientRect(),
                            r = n.top,
                            a = n.height;
                        t < r + a / 3 ? e.classList.add("drop_top") : t < r + 2 * a / 3 ? e.classList.add("drop_into") : e.classList.add("drop");
                        W.push(e)
                    }(i, o)
                }
                null === (t = (n = window).touchmoveCallback) || void 0 === t || t.call(n, e)
            }

            function H(e) {
                if (F = !0, setTimeout((function() {
                        var e;
                        Y(), J(), null === (e = document.getElementsByClassName("dragging")[0]) || void 0 === e || e.classList.remove("dragging"), document.body.classList.remove("unselectable"), V = !1, F = !1, G = null, z = null
                    }), 0), R.isMobile ? (e.target.removeEventListener("touchmove", $, {
                        passive: !1
                    }), e.target.removeEventListener("touchend", H)) : (document.body.removeEventListener("mousemove", $), document.body.removeEventListener("mouseup", H)), V) {
                    var t = X(e),
                        n = function(e, t) {
                            return document.elementFromPoint(e, t).closest(".tree_item")
                        }(t.x, t.y);
                    n && function(e) {
                        Y(), e.classList.contains("drop_top") ? e.dispatchEvent(Object(M.a)("drop-before")) : e.classList.contains("drop_into") ? e.dispatchEvent(Object(M.a)("drop-into-last")) : e.classList.contains("drop") && (e.parentElement.children.length > 1 ? e.dispatchEvent(Object(M.a)("drop-into-first")) : e.dispatchEvent(Object(M.a)("drop-after")))
                    }(n)
                }
            }
            var K = u.a.throttle((function(e, t, n) {
                G || (G = e), z || (z = t), n && (Z.style.display = "block", Z.style.position = "fixed", Z.style.pointerEvents = "none", Z.style.willChange = "transform", Z.style.top = "".concat(z, "px"), Z.style.left = "".concat(G, "px"));
                var r = e - G,
                    a = t - z;
                Z.style.transform = "translate(".concat(r, "px, ").concat(a, "px)")
            }), 10);

            function Y() {
                Z.style.cssText = "display:none"
            }

            function J() {
                var e, t = B(W);
                try {
                    for (t.s(); !(e = t.n()).done;) {
                        var n = e.value;
                        n.classList.remove("drop"), n.classList.remove("drop_top"), n.classList.remove("drop_into")
                    }
                } catch (e) {
                    t.e(e)
                } finally {
                    t.f()
                }
                W = []
            }

            function X(e) {
                var t, n, r, a = (null !== (t = null === (n = e.changedTouches) || void 0 === n ? void 0 : n[0]) && void 0 !== t ? t : null === (r = e.touches) || void 0 === r ? void 0 : r[0]) || e;
                return {
                    x: a.clientX,
                    y: a.clientY
                }
            }
            var Q = n(141),
                ee = n(1694),
                te = n(146),
                ne = n(1704),
                re = n(28);

            function ae(e) {
                var t = e.userIdNo,
                    n = e.name,
                    r = e.email,
                    o = void 0 === r ? "" : r,
                    i = e.photoUrl,
                    c = e.domainId,
                    l = e.userDomainId,
                    u = e.manageable,
                    m = void 0 !== u && u,
                    f = e.authSequence,
                    b = Object(s.a)().t,
                    h = Object(p.h)(),
                    v = Object(N.e)().data.domainId,
                    g = Object(y.e)((function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return g.close()
                            }
                        }, b("common.close"))
                    }));
                return a.a.createElement("li", null, a.a.createElement("span", {
                    className: "thumb_cover"
                }, a.a.createElement("img", {
                    src: i || re.d,
                    alt: ""
                })), a.a.createElement("a", {
                    href: "#",
                    className: "user_name",
                    onClick: Object(C.a)((function() {
                        g.open({
                            id: t,
                            userDomainId: l
                        })
                    }))
                }, a.a.createElement("span", {
                    className: "name_cover"
                }, a.a.createElement("span", {
                    className: "name"
                }, n), " "), a.a.createElement("span", {
                    className: "email"
                }, o)), m && a.a.createElement("button", {
                    type: "button",
                    className: "btn_manage",
                    onClick: function() {
                        c !== v ? d.h.switchDomain(c).then((function() {
                            window.location.href = "/security/admin/".concat(f)
                        })) : h.push("/security/admin/".concat(f))
                    }
                }, b("groupcompany.managerinfo.btn.manageauth")))
            }
            ae.propTypes = {
                userIdNo: k.a.string.isRequired,
                name: k.a.string.isRequired,
                email: k.a.string,
                photoUrl: k.a.string,
                domainId: k.a.string,
                userDomainId: k.a.string,
                manageable: k.a.bool,
                authSequence: k.a.number
            };
            var oe = n(85),
                ie = n.n(oe),
                ce = n(140),
                le = n(1757),
                ue = n(47);

            function se(e) {
                return (se = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function me() {
                return (me = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function pe(e, t, n, r, a, o, i) {
                try {
                    var c = e[o](i),
                        l = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(l) : Promise.resolve(l).then(r, a)
            }

            function fe(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            pe(o, r, a, i, c, "next", e)
                        }

                        function c(e) {
                            pe(o, r, a, i, c, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function de(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function be(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? de(Object(n), !0).forEach((function(t) {
                        he(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : de(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function he(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != se(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != se(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == se(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ye(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ve(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ve(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ve(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function ge(e) {
                var t = e.tenantTopManagerUserIdNo,
                    n = e.onClose,
                    o = Object(s.a)().t,
                    i = Object(h.c)(),
                    l = ye(Object(r.useState)(!1), 2),
                    u = l[0],
                    m = l[1],
                    p = Object(le.a)(""),
                    f = Object(M.d)((function() {
                        return m(!1)
                    })),
                    d = ye(Object(r.useState)(null), 2),
                    b = d[0],
                    y = d[1],
                    g = ye(Object(h.d)([p.value], {
                        method: "get",
                        url: "/contact/adminapi/v1/masters",
                        params: be({
                            keyword: p.value
                        }, ue.a),
                        paramsSerializer: function(e) {
                            return ie.a.stringify(e)
                        }
                    }), 1),
                    E = ye(g[0], 1)[0],
                    N = Object(r.useMemo)((function() {
                        return (null == E ? void 0 : E.results.filter((function(e) {
                            var n = e.id;
                            return "".concat(n) !== t
                        }))) || []
                    }), [E]),
                    w = ye(Object(r.useState)({}), 2),
                    O = w[0],
                    j = w[1];
                Object(r.useLayoutEffect)((function() {
                    i.get("/admin/delegate/tenants/info").then((function(e) {
                        var t = e.data;
                        j(t)
                    }))
                }), []);
                var _ = Object(r.useMemo)((function() {
                        return O ? ce.DateTime.fromISO(O.delegateExpirationDate) : {}
                    }), [O]),
                    I = function() {
                        var e = fe(regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(v.c)((function(e, t) {
                                            return {
                                                title: o("groupcompany.alert.checkdelegate.tit"),
                                                onCancel: t,
                                                onConfirm: e
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, i({
                                            method: "post",
                                            url: "/admin/delegate/tenants/mail",
                                            data: {
                                                domainId: b.domainId,
                                                userIdNo: "".concat(b.id)
                                            }
                                        });
                                    case 4:
                                        t = e.sent, n = t.data, Object(S.a)(o("groupcompany.toast.delegatemail.tit")), j(n);
                                    case 8:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    C = function() {
                        var e = fe(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(v.c)((function(e, t) {
                                            return {
                                                title: o("groupcompany.alert.canceldelegate.tit"),
                                                onCancel: t,
                                                onConfirm: e
                                            }
                                        }));
                                    case 2:
                                        return e.next = 4, i({
                                            method: "post",
                                            url: "/admin/delegate/tenants/cancel"
                                        });
                                    case 4:
                                        Object(S.a)(o("groupcompany.toast.canceldelegate.tit")), n();
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    D = function(e) {
                        return function() {
                            y(e), m(!1), p.update(e.name)
                        }
                    };
                return O && a.a.createElement(ee.a, null, a.a.createElement(x.a, {
                    className: "ly_common ly_delegate"
                }, O.delegatingYn ? a.a.createElement(a.a.Fragment, null, a.a.createElement("h3", {
                    className: "tit"
                }, o("groupcompany.ondelegate.lyrtit")), a.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: o("groupcompany.delegatecondition.lbl", {
                            year: '<span class="point">' + _.year + "</span>",
                            month: '<span class="point">' + _.month + "</span>",
                            day: '<span class="point">' + _.day + "</span>",
                            interpolation: {
                                escapeValue: !1
                            }
                        })
                    }
                }), a.a.createElement("div", {
                    className: "delegator"
                }, a.a.createElement("strong", {
                    className: "name"
                }, O.toBeTopManagerName), " ", a.a.createElement("span", {
                    className: "email"
                }, O.toBeTopManagerEmail)), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: C
                }, o("groupcompany.delegate.btn.canceldelegate")))) : a.a.createElement(a.a.Fragment, null, a.a.createElement("h3", {
                    className: "tit"
                }, o("groupcompany.delegate.lyrtit")), a.a.createElement("p", {
                    className: "desc"
                }, o("groupcompany.delegate.layer.desc1")), a.a.createElement("p", {
                    className: "desc alert"
                }, o("groupcompany.delegate.layer.desc2")), a.a.createElement("div", {
                    className: "srch_member space"
                }, a.a.createElement("div", {
                    className: c()("task", {
                        is_typing: u
                    }),
                    ref: f
                }, a.a.createElement("input", {
                    type: "text",
                    placeholder: o("groupcompany.inputmmbr.plhd"),
                    value: p.value,
                    onChange: p.handleChange,
                    onFocus: function() {
                        return m(!0)
                    }
                }), a.a.createElement("ul", {
                    className: "member_list"
                }, N.map((function(e) {
                    return a.a.createElement(Ee, me({
                        key: e.id,
                        onClick: D(e)
                    }, e))
                }))))), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: n
                }, o("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !b,
                    onClick: I
                }, o("groupcompany.delegate.btn.delegate")))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: n
                }, o("common.close"))))
            }

            function Ee(e) {
                var t = e.accountId,
                    n = e.i18nName,
                    r = e.levelName,
                    o = e.name,
                    i = e.orgUnitName,
                    c = e.organizationName,
                    l = e.onClick;
                return a.a.createElement("li", {
                    className: "has_txt",
                    onMouseDown: l
                }, a.a.createElement("div", {
                    className: "infor"
                }, a.a.createElement("div", {
                    className: "name_box"
                }, a.a.createElement("strong", {
                    className: "name"
                }, o), n && a.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, n)), a.a.createElement("div", {
                    className: "txt"
                }, " ", r && a.a.createElement("span", {
                    className: "position"
                }, r), i && a.a.createElement("span", {
                    className: "team"
                }, i), c && a.a.createElement("span", {
                    className: "corp"
                }, c), t && a.a.createElement("span", {
                    className: "email"
                }, t))))
            }

            function Ne(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return we(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? we(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function we(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function Oe(e) {
                var t = e.userIdNo,
                    n = e.userDomainId,
                    o = e.name,
                    i = e.email,
                    c = void 0 === i ? "" : i,
                    l = e.photoUrl,
                    u = void 0 === l ? "" : l,
                    m = Object(s.a)().t,
                    p = Object(y.e)((function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return p.close()
                            }
                        }, m("common.close"))
                    })),
                    f = Object(N.e)().data.isTenantTopManager,
                    d = Ne(Object(r.useState)(!1), 2),
                    b = d[0],
                    h = d[1];
                return a.a.createElement("li", null, b && a.a.createElement(ge, {
                    tenantTopManagerUserIdNo: t,
                    onClose: function() {
                        return h(!1)
                    }
                }), a.a.createElement("span", {
                    className: "thumb_cover"
                }, a.a.createElement("img", {
                    src: u || re.d,
                    alt: ""
                })), a.a.createElement("a", {
                    href: "#",
                    className: "user_name",
                    onClick: Object(C.a)((function() {
                        p.open({
                            id: t,
                            userDomainId: n
                        })
                    }))
                }, a.a.createElement("span", {
                    className: "name_cover"
                }, a.a.createElement("span", {
                    className: "name"
                }, o), " "), a.a.createElement("span", {
                    className: "email"
                }, c)), f && a.a.createElement("button", {
                    type: "button",
                    className: "btn_manage",
                    onClick: function() {
                        return h(!0)
                    }
                }, m("groupcompany.managerinfo.btn.delegate")))
            }

            function je(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _e(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _e(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            ge.propTypes = {
                tenantTopManagerUserIdNo: k.a.string.isRequired,
                onClose: k.a.func.isRequired
            }, Ee.propTypes = {
                accountId: k.a.string,
                i18nName: k.a.string,
                levelName: k.a.string,
                name: k.a.string,
                orgUnitName: k.a.string,
                organizationName: k.a.string,
                onClick: k.a.func
            }, Oe.propTypes = {
                userIdNo: k.a.string.isRequired,
                userDomainId: k.a.string,
                name: k.a.string.isRequired,
                email: k.a.string,
                photoUrl: k.a.string
            };
            var Se = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ie = function(e) {
                    var t = e.domainId,
                        n = e.companyName,
                        o = e.represent,
                        i = e.instance,
                        c = e.level,
                        l = e.userCount,
                        u = e.tenantTopManager,
                        m = e.onClose,
                        p = e.onClickChangeRepresent,
                        f = Object(s.a)().t,
                        b = Object(N.e)().data,
                        h = b.instance,
                        y = b.verticalCode,
                        v = je(Object(r.useState)(), 2),
                        g = v[0],
                        E = v[1],
                        w = Object(te.e)((function(e) {
                            return d.h.getDomainManagers(t, e).then((function(e) {
                                var t = e.data;
                                return {
                                    values: t.domainManagers,
                                    nextCursor: t.responseMetaData.nextCursor
                                }
                            }))
                        }), null),
                        O = w.values,
                        j = w.handleScroll,
                        _ = Object(r.useMemo)((function() {
                            return O.filter((function(e) {
                                return e.userIdNo !== u.userIdNo
                            }))
                        }), [O, u.userIdNo]);
                    return Object(r.useEffect)((function() {
                        Se(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n, r, a, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Promise.all([d.h.getDomainManageable(t), Q.f.getUsers({
                                            domainId: t,
                                            authority: "ADMIN"
                                        }).then((function(e) {
                                            return e.data.results
                                        }))]);
                                    case 2:
                                        n = e.sent, r = je(n, 2), a = r[0], o = r[1], E({
                                            manageable: a,
                                            domainTopManagers: o
                                        });
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), []), 0 === O.length ? null : g ? a.a.createElement(ee.a, null, a.a.createElement(x.a, {
                        className: "ly_common ly_group_info ly_page",
                        onBlur: m,
                        onScroll: j
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, f(o ? "groupcompany.represent.lyrtit" : "groupcompany.subsidiary.lyrtit")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "group_summary"
                    }, a.a.createElement("h4", {
                        className: "group_name"
                    }, n), a.a.createElement("span", {
                        className: "member",
                        dangerouslySetInnerHTML: {
                            __html: f("groupcompany.managerinfo.lbl.total", {
                                n: '<span class="cnt">'.concat(Object(ne.a)(l), "</span>"),
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), !y.isEdu && !o && 1 === c && (!i || i === h) && a.a.createElement("button", {
                        type: "button",
                        className: "btn_set_represent",
                        onClick: p
                    }, f("groupcompany.managerinfo.btn.changetotenant"))), a.a.createElement("div", {
                        className: "group_admin_list"
                    }, o && a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", {
                        className: "permission"
                    }, f("groupcompany.managerinfo.header.tenantsupremeadmin")), a.a.createElement("ul", {
                        className: "user_list"
                    }, a.a.createElement(Oe, {
                        userIdNo: u.userIdNo,
                        userDomainId: u.domainId,
                        photoUrl: u.photoUrl,
                        name: u.name,
                        email: u.email
                    }))), a.a.createElement("h4", {
                        className: "permission"
                    }, f("groupcompany.managerinfo.header.domainsuperadmin")), a.a.createElement("ul", {
                        className: "user_list"
                    }, g.domainTopManagers.map((function(e) {
                        return a.a.createElement(ae, {
                            key: e.id,
                            userIdNo: "".concat(e.id),
                            name: e.name,
                            email: e.accountId,
                            photoUrl: e.photoUrl,
                            userDomainId: t
                        })
                    }))), _.length > 0 && a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", {
                        className: "permission"
                    }, f("groupcompany.managerinfo.header.groupcompanymanagers")), a.a.createElement("ul", {
                        className: "user_list"
                    }, _.map((function(e) {
                        return a.a.createElement(ae, Object.assign({
                            key: e.userIdNo,
                            manageable: g.manageable,
                            userDomainId: e.domainId
                        }, e))
                    })))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: m
                    }, f("common.close")))) : null
                };

            function Ce(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return De(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? De(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function De(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Te = function(e) {
                    var t = e.onChangeKeyword,
                        n = e.onBack,
                        o = Object(s.a)().t,
                        i = Ce(Object(r.useState)(""), 2),
                        l = i[0],
                        u = i[1],
                        m = Ce(Object(r.useState)(!1), 2),
                        p = m[0],
                        f = m[1],
                        d = Object(r.useRef)(null),
                        b = Object(r.useRef)(!1),
                        h = Object(r.useRef)(null),
                        y = Object(r.useCallback)((function(e) {
                            var t;
                            (null === (t = h.current) || void 0 === t ? void 0 : t.contains(e.target)) || n()
                        }), []),
                        g = Object(r.useCallback)((function(e) {
                            b.current || u(e.target.value)
                        }), []);
                    return Object(r.useEffect)((function() {
                        var e;
                        null === (e = d.current) || void 0 === e || e.focus()
                    }), []), Object(r.useEffect)((function() {
                        return document.body.addEventListener("click", y),
                            function() {
                                document.body.removeEventListener("click", y)
                            }
                    }), []), a.a.createElement("div", {
                        className: "search_cover"
                    }, a.a.createElement("span", {
                        className: c()("lw_search", {
                            focus: p
                        }),
                        ref: h
                    }, a.a.createElement("label", {
                        htmlFor: "group_search_input",
                        className: "blind"
                    }, o("groupcompany.plhd.search")), a.a.createElement("input", {
                        ref: d,
                        id: "group_search_input",
                        type: "text",
                        className: "lw_input",
                        placeholder: o("groupcompany.plhd.search"),
                        value: l,
                        onChange: g,
                        onKeyDown: function(e) {
                            "Enter" === e.key && (l.trim() ? (n(), t(l.trim())) : (document.body.removeEventListener("click", y), b.current = !0, Object(v.c)((function(e) {
                                return {
                                    title: o("common.alert.nosearchword"),
                                    onConfirm: e
                                }
                            })).finally((function() {
                                var e;
                                b.current = !1, v.c.close(), u(""), null === (e = d.current) || void 0 === e || e.focus(), document.body.addEventListener("click", y)
                            }))))
                        },
                        onBlur: function() {
                            f(!1)
                        },
                        onFocus: function() {
                            f(!0)
                        }
                    }), a.a.createElement("button", {
                        onClick: function() {
                            n(), t("")
                        },
                        type: "button",
                        className: "btn_back"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, o("service.extmsg.back.btn")))))
                },
                ke = function(e) {
                    var t = e.keyword,
                        n = e.totalCount,
                        o = void 0 === n ? 0 : n,
                        i = e.onClose,
                        c = Object(s.a)().t,
                        l = Object(r.useCallback)((function() {
                            i()
                        }), []);
                    return a.a.createElement("div", {
                        className: "search_result_head"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: l
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, c("audit.lbl.pageBack"))), t && a.a.createElement("span", {
                        className: "keyword_cover"
                    }, " ", a.a.createElement("span", {
                        className: "keyword"
                    }, t)), a.a.createElement("em", {
                        className: "cnt"
                    }, o), a.a.createElement("div", {
                        className: "task_area"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_search_reset",
                        onClick: l
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, c("org.blind.cancelsearch.btn")))))
                },
                xe = n(10),
                Ae = n(1712),
                Pe = n(144),
                Re = n(1975);

            function Me(e) {
                return (Me = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Le(e, t, n, r, a, o, i) {
                try {
                    var c = e[o](i),
                        l = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(l) : Promise.resolve(l).then(r, a)
            }

            function Be(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function Ue(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Be(Object(n), !0).forEach((function(t) {
                        qe(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Be(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function qe(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Me(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Me(r)) return r;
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

            function Fe(e) {
                var t, n = e.tenantName,
                    r = e.tenantNamesI18n,
                    o = e.onChange,
                    i = e.onClose,
                    l = Object(s.a)().t,
                    u = Object(h.c)(),
                    m = Object(Ae.a)((function() {
                        return {
                            tenantName: n,
                            tenantNamesI18n: r
                        }
                    })),
                    p = m.data,
                    f = m.mergeData,
                    d = !(null == p || !p.tenantNameErrorMessage) || (null == p || null === (t = p.tenantNamesI18n.find((function(e) {
                        return !!e.errorMessage
                    }))) || void 0 === t ? void 0 : t.errorMessage),
                    b = function(e) {
                        return function(t) {
                            var n = t.currentTarget,
                                r = p.tenantNamesI18n.map((function(t) {
                                    if (t.language !== e) return t;
                                    var r = n.value,
                                        a = Ze(r);
                                    return Ue(Ue({}, t), {}, {
                                        name: r,
                                        errorMessage: a
                                    })
                                }));
                            f({
                                tenantNamesI18n: r
                            })
                        }
                    },
                    y = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return t = function() {
                                            return u.patch("/admin/tenant/info/names", {
                                                i18nNames: p.tenantNamesI18n.map((function(e) {
                                                    return {
                                                        language: e.language,
                                                        name: e.name.trim()
                                                    }
                                                })),
                                                tenantName: p.tenantName.trim()
                                            })
                                        }, e.prev = 1, e.next = 4, t();
                                    case 4:
                                        Object(v.c)({
                                            title: l("common.toast.saved"),
                                            onConfirm: function() {
                                                v.c.close(), o(p, !0), i()
                                            }
                                        }), e.next = 10;
                                        break;
                                    case 7:
                                        e.prev = 7, e.t0 = e.catch(1), Object(v.c)({
                                            title: l("default.error.msg2"),
                                            onConfirm: v.c.close
                                        });
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [1, 7]
                            ])
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var o = e.apply(t, n);

                                function i(e) {
                                    Le(o, r, a, i, c, "next", e)
                                }

                                function c(e) {
                                    Le(o, r, a, i, c, "throw", e)
                                }
                                i(void 0)
                            }))
                        });
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }();
                return p && a.a.createElement(ee.a, null, a.a.createElement(x.a, {
                    className: "ly_common ly_tenant_name ly_page"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, l("groupcompany.repname.lyrtit")), a.a.createElement("div", {
                    className: "btn_box full"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: i
                }, l("common.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: c()("lw_btn_point", {
                        disable: d
                    }),
                    disabled: d,
                    onClick: y
                }, l("common.save"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "field represent"
                }, a.a.createElement("label", {
                    className: "blind",
                    htmlFor: "tenant_name"
                }, l("groupcompany.repname.name")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("input", {
                    type: "text",
                    id: "tenant_name",
                    className: c()("lw_input", {
                        invalid: p.tenantNameErrorMessage
                    }),
                    value: p.tenantName,
                    onChange: function(e) {
                        var t = e.currentTarget.value,
                            n = Ze(t, !0);
                        f({
                            tenantName: t,
                            tenantNameErrorMessage: n
                        })
                    }
                }), a.a.createElement("span", {
                    className: "msg"
                }, p.tenantNameErrorMessage))), p.tenantNamesI18n.map((function(e) {
                    var t = e.language,
                        n = e.name,
                        r = e.errorMessage;
                    return a.a.createElement(Ve, {
                        key: t,
                        label: re.g.fromLocale(t),
                        value: n,
                        errorMessage: r,
                        onChange: b(t)
                    })
                }))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: i
                }, l("common.close"))))
            }

            function Ve(e) {
                var t = e.value,
                    n = e.label,
                    r = e.errorMessage,
                    o = e.onChange,
                    i = Object(Pe.b)();
                return a.a.createElement("div", {
                    className: "field"
                }, a.a.createElement("label", {
                    htmlFor: i
                }, n), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("input", {
                    type: "text",
                    id: i,
                    className: c()("lw_input", {
                        invalid: r
                    }),
                    value: t,
                    onChange: o
                }), a.a.createElement("span", {
                    className: "msg"
                }, r)))
            }

            function Ze(e, t) {
                return t && !e.trim() ? xe.a.t("groupcompany.repname.name.ertxt.none") : Object(Re.d)(e) ? xe.a.t("groupcompany.repname.name.ertxt.rule", {
                    inputname: e
                }) : e.length > 40 ? xe.a.t("groupcompany.repname.name.ertxt.limit") : null
            }
            Fe.propTypes = {
                tenantName: k.a.string.isRequired,
                tenantNamesI18n: k.a.arrayOf(k.a.shape({
                    language: k.a.oneOf(Object.values(re.h)).isRequired,
                    name: k.a.string.isRequired
                })).isRequired,
                onChange: k.a.func.isRequired,
                onClose: k.a.func.isRequired
            }, Ve.propTypes = {
                label: k.a.string.isRequired,
                value: k.a.string.isRequired,
                errorMessage: k.a.string,
                onChange: k.a.func.isRequired
            };
            var Ge, ze = n(69),
                We = n(2109),
                $e = n(4),
                He = function(e) {
                    var t, n = e.defaultLabel,
                        r = e.options,
                        o = e.selectedValue,
                        i = e.onSelect,
                        c = "lwds_selectbox_".concat(Object(Pe.b)()),
                        l = r.find((function(e) {
                            return e.value === o
                        }));
                    return a.a.createElement("div", {
                        "data-lwds-atom": !0,
                        className: "lwds_select_cover"
                    }, a.a.createElement("select", {
                        id: c,
                        className: "lwds_select_source",
                        onChange: function(e) {
                            var t = r.find((function(t) {
                                return t.value === e.target.value
                            }));
                            i(t.value)
                        }
                    }, r.map((function(e) {
                        return a.a.createElement("option", {
                            key: "id_".concat(e.value),
                            value: e.value,
                            selected: e.value === o
                        }, e.label)
                    }))), a.a.createElement("label", {
                        htmlFor: c,
                        className: "lwds_select_label"
                    }, null !== (t = null == l ? void 0 : l.label) && void 0 !== t ? t : n))
                },
                Ke = n(1731);

            function Ye(e) {
                return e += "", String.fromCharCode(e.length)
            }

            function Je(e, t, n) {
                null != e && ("number" == typeof e ? this.fromNumber(e, t, n) : null == t && "string" != typeof e ? this.fromString(e, 256) : this.fromString(e, t))
            }

            function Xe() {
                return new Je(null)
            }
            "Microsoft Internet Explorer" == navigator.appName ? (Je.prototype.am = function(e, t, n, r, a, o) {
                for (var i = 32767 & t, c = t >> 15; --o >= 0;) {
                    var l = 32767 & this[e],
                        u = this[e++] >> 15,
                        s = c * l + u * i;
                    a = ((l = i * l + ((32767 & s) << 15) + n[r] + (1073741823 & a)) >>> 30) + (s >>> 15) + c * u + (a >>> 30), n[r++] = 1073741823 & l
                }
                return a
            }, Ge = 30) : "Netscape" != navigator.appName ? (Je.prototype.am = function(e, t, n, r, a, o) {
                for (; --o >= 0;) {
                    var i = t * this[e++] + n[r] + a;
                    a = Math.floor(i / 67108864), n[r++] = 67108863 & i
                }
                return a
            }, Ge = 26) : (Je.prototype.am = function(e, t, n, r, a, o) {
                for (var i = 16383 & t, c = t >> 14; --o >= 0;) {
                    var l = 16383 & this[e],
                        u = this[e++] >> 14,
                        s = c * l + u * i;
                    a = ((l = i * l + ((16383 & s) << 14) + n[r] + a) >> 28) + (s >> 14) + c * u, n[r++] = 268435455 & l
                }
                return a
            }, Ge = 28), Je.prototype.DB = Ge, Je.prototype.DM = (1 << Ge) - 1, Je.prototype.DV = 1 << Ge;
            Je.prototype.FV = Math.pow(2, 52), Je.prototype.F1 = 52 - Ge, Je.prototype.F2 = 2 * Ge - 52;
            var Qe, et, tt = new Array;
            for (Qe = "0".charCodeAt(0), et = 0; et <= 9; ++et) tt[Qe++] = et;
            for (Qe = "a".charCodeAt(0), et = 10; et < 36; ++et) tt[Qe++] = et;
            for (Qe = "A".charCodeAt(0), et = 10; et < 36; ++et) tt[Qe++] = et;

            function nt(e) {
                return "0123456789abcdefghijklmnopqrstuvwxyz".charAt(e)
            }

            function rt(e, t) {
                var n = tt[e.charCodeAt(t)];
                return null == n ? -1 : n
            }

            function at(e) {
                var t = Xe();
                return t.fromInt(e), t
            }

            function ot(e) {
                var t, n = 1;
                return 0 != (t = e >>> 16) && (e = t, n += 16), 0 != (t = e >> 8) && (e = t, n += 8), 0 != (t = e >> 4) && (e = t, n += 4), 0 != (t = e >> 2) && (e = t, n += 2), 0 != (t = e >> 1) && (e = t, n += 1), n
            }

            function it(e) {
                this.m = e
            }

            function ct(e) {
                this.m = e, this.mp = e.invDigit(), this.mpl = 32767 & this.mp, this.mph = this.mp >> 15, this.um = (1 << e.DB - 15) - 1, this.mt2 = 2 * e.t
            }

            function lt() {
                this.i = 0, this.j = 0, this.S = new Array
            }
            it.prototype.convert = function(e) {
                return e.s < 0 || e.compareTo(this.m) >= 0 ? e.mod(this.m) : e
            }, it.prototype.revert = function(e) {
                return e
            }, it.prototype.reduce = function(e) {
                e.divRemTo(this.m, null, e)
            }, it.prototype.mulTo = function(e, t, n) {
                e.multiplyTo(t, n), this.reduce(n)
            }, it.prototype.sqrTo = function(e, t) {
                e.squareTo(t), this.reduce(t)
            }, ct.prototype.convert = function(e) {
                var t = Xe();
                return e.abs().dlShiftTo(this.m.t, t), t.divRemTo(this.m, null, t), e.s < 0 && t.compareTo(Je.ZERO) > 0 && this.m.subTo(t, t), t
            }, ct.prototype.revert = function(e) {
                var t = Xe();
                return e.copyTo(t), this.reduce(t), t
            }, ct.prototype.reduce = function(e) {
                for (; e.t <= this.mt2;) e[e.t++] = 0;
                for (var t = 0; t < this.m.t; ++t) {
                    var n = 32767 & e[t],
                        r = n * this.mpl + ((n * this.mph + (e[t] >> 15) * this.mpl & this.um) << 15) & e.DM;
                    for (e[n = t + this.m.t] += this.m.am(0, r, e, t, 0, this.m.t); e[n] >= e.DV;) e[n] -= e.DV, e[++n]++
                }
                e.clamp(), e.drShiftTo(this.m.t, e), e.compareTo(this.m) >= 0 && e.subTo(this.m, e)
            }, ct.prototype.mulTo = function(e, t, n) {
                e.multiplyTo(t, n), this.reduce(n)
            }, ct.prototype.sqrTo = function(e, t) {
                e.squareTo(t), this.reduce(t)
            }, Je.prototype.copyTo = function(e) {
                for (var t = this.t - 1; t >= 0; --t) e[t] = this[t];
                e.t = this.t, e.s = this.s
            }, Je.prototype.fromInt = function(e) {
                this.t = 1, this.s = e < 0 ? -1 : 0, e > 0 ? this[0] = e : e < -1 ? this[0] = e + DV : this.t = 0
            }, Je.prototype.fromString = function(e, t) {
                var n;
                if (16 == t) n = 4;
                else if (8 == t) n = 3;
                else if (256 == t) n = 8;
                else if (2 == t) n = 1;
                else if (32 == t) n = 5;
                else {
                    if (4 != t) return void this.fromRadix(e, t);
                    n = 2
                }
                this.t = 0, this.s = 0;
                for (var r = e.length, a = !1, o = 0; --r >= 0;) {
                    var i = 8 == n ? 255 & e[r] : rt(e, r);
                    i < 0 ? "-" == e.charAt(r) && (a = !0) : (a = !1, 0 == o ? this[this.t++] = i : o + n > this.DB ? (this[this.t - 1] |= (i & (1 << this.DB - o) - 1) << o, this[this.t++] = i >> this.DB - o) : this[this.t - 1] |= i << o, (o += n) >= this.DB && (o -= this.DB))
                }
                8 == n && 0 != (128 & e[0]) && (this.s = -1, o > 0 && (this[this.t - 1] |= (1 << this.DB - o) - 1 << o)), this.clamp(), a && Je.ZERO.subTo(this, this)
            }, Je.prototype.clamp = function() {
                for (var e = this.s & this.DM; this.t > 0 && this[this.t - 1] == e;) --this.t
            }, Je.prototype.dlShiftTo = function(e, t) {
                var n;
                for (n = this.t - 1; n >= 0; --n) t[n + e] = this[n];
                for (n = e - 1; n >= 0; --n) t[n] = 0;
                t.t = this.t + e, t.s = this.s
            }, Je.prototype.drShiftTo = function(e, t) {
                for (var n = e; n < this.t; ++n) t[n - e] = this[n];
                t.t = Math.max(this.t - e, 0), t.s = this.s
            }, Je.prototype.lShiftTo = function(e, t) {
                var n, r = e % this.DB,
                    a = this.DB - r,
                    o = (1 << a) - 1,
                    i = Math.floor(e / this.DB),
                    c = this.s << r & this.DM;
                for (n = this.t - 1; n >= 0; --n) t[n + i + 1] = this[n] >> a | c, c = (this[n] & o) << r;
                for (n = i - 1; n >= 0; --n) t[n] = 0;
                t[i] = c, t.t = this.t + i + 1, t.s = this.s, t.clamp()
            }, Je.prototype.rShiftTo = function(e, t) {
                t.s = this.s;
                var n = Math.floor(e / this.DB);
                if (n >= this.t) t.t = 0;
                else {
                    var r = e % this.DB,
                        a = this.DB - r,
                        o = (1 << r) - 1;
                    t[0] = this[n] >> r;
                    for (var i = n + 1; i < this.t; ++i) t[i - n - 1] |= (this[i] & o) << a, t[i - n] = this[i] >> r;
                    r > 0 && (t[this.t - n - 1] |= (this.s & o) << a), t.t = this.t - n, t.clamp()
                }
            }, Je.prototype.subTo = function(e, t) {
                for (var n = 0, r = 0, a = Math.min(e.t, this.t); n < a;) r += this[n] - e[n], t[n++] = r & this.DM, r >>= this.DB;
                if (e.t < this.t) {
                    for (r -= e.s; n < this.t;) r += this[n], t[n++] = r & this.DM, r >>= this.DB;
                    r += this.s
                } else {
                    for (r += this.s; n < e.t;) r -= e[n], t[n++] = r & this.DM, r >>= this.DB;
                    r -= e.s
                }
                t.s = r < 0 ? -1 : 0, r < -1 ? t[n++] = this.DV + r : r > 0 && (t[n++] = r), t.t = n, t.clamp()
            }, Je.prototype.multiplyTo = function(e, t) {
                var n = this.abs(),
                    r = e.abs(),
                    a = n.t;
                for (t.t = a + r.t; --a >= 0;) t[a] = 0;
                for (a = 0; a < r.t; ++a) t[a + n.t] = n.am(0, r[a], t, a, 0, n.t);
                t.s = 0, t.clamp(), this.s != e.s && Je.ZERO.subTo(t, t)
            }, Je.prototype.squareTo = function(e) {
                for (var t = this.abs(), n = e.t = 2 * t.t; --n >= 0;) e[n] = 0;
                for (n = 0; n < t.t - 1; ++n) {
                    var r = t.am(n, t[n], e, 2 * n, 0, 1);
                    (e[n + t.t] += t.am(n + 1, 2 * t[n], e, 2 * n + 1, r, t.t - n - 1)) >= t.DV && (e[n + t.t] -= t.DV, e[n + t.t + 1] = 1)
                }
                e.t > 0 && (e[e.t - 1] += t.am(n, t[n], e, 2 * n, 0, 1)), e.s = 0, e.clamp()
            }, Je.prototype.divRemTo = function(e, t, n) {
                var r = e.abs();
                if (!(r.t <= 0)) {
                    var a = this.abs();
                    if (a.t < r.t) return null != t && t.fromInt(0), void(null != n && this.copyTo(n));
                    null == n && (n = Xe());
                    var o = Xe(),
                        i = this.s,
                        c = e.s,
                        l = this.DB - ot(r[r.t - 1]);
                    l > 0 ? (r.lShiftTo(l, o), a.lShiftTo(l, n)) : (r.copyTo(o), a.copyTo(n));
                    var u = o.t,
                        s = o[u - 1];
                    if (0 != s) {
                        var m = s * (1 << this.F1) + (u > 1 ? o[u - 2] >> this.F2 : 0),
                            p = this.FV / m,
                            f = (1 << this.F1) / m,
                            d = 1 << this.F2,
                            b = n.t,
                            h = b - u,
                            y = null == t ? Xe() : t;
                        for (o.dlShiftTo(h, y), n.compareTo(y) >= 0 && (n[n.t++] = 1, n.subTo(y, n)), Je.ONE.dlShiftTo(u, y), y.subTo(o, o); o.t < u;) o[o.t++] = 0;
                        for (; --h >= 0;) {
                            var v = n[--b] == s ? this.DM : Math.floor(n[b] * p + (n[b - 1] + d) * f);
                            if ((n[b] += o.am(0, v, n, h, 0, u)) < v)
                                for (o.dlShiftTo(h, y), n.subTo(y, n); n[b] < --v;) n.subTo(y, n)
                        }
                        null != t && (n.drShiftTo(u, t), i != c && Je.ZERO.subTo(t, t)), n.t = u, n.clamp(), l > 0 && n.rShiftTo(l, n), i < 0 && Je.ZERO.subTo(n, n)
                    }
                }
            }, Je.prototype.invDigit = function() {
                if (this.t < 1) return 0;
                var e = this[0];
                if (0 == (1 & e)) return 0;
                var t = 3 & e;
                return (t = (t = (t = (t = t * (2 - (15 & e) * t) & 15) * (2 - (255 & e) * t) & 255) * (2 - ((65535 & e) * t & 65535)) & 65535) * (2 - e * t % this.DV) % this.DV) > 0 ? this.DV - t : -t
            }, Je.prototype.isEven = function() {
                return 0 == (this.t > 0 ? 1 & this[0] : this.s)
            }, Je.prototype.exp = function(e, t) {
                if (e > 4294967295 || e < 1) return Je.ONE;
                var n = Xe(),
                    r = Xe(),
                    a = t.convert(this),
                    o = ot(e) - 1;
                for (a.copyTo(n); --o >= 0;)
                    if (t.sqrTo(n, r), (e & 1 << o) > 0) t.mulTo(r, a, n);
                    else {
                        var i = n;
                        n = r, r = i
                    } return t.revert(n)
            }, Je.prototype.toString = function(e) {
                if (this.s < 0) return "-" + this.negate().toString(e);
                var t;
                if (16 == e) t = 4;
                else if (8 == e) t = 3;
                else if (2 == e) t = 1;
                else if (32 == e) t = 5;
                else {
                    if (4 != e) return this.toRadix(e);
                    t = 2
                }
                var n, r = (1 << t) - 1,
                    a = !1,
                    o = "",
                    i = this.t,
                    c = this.DB - i * this.DB % t;
                if (i-- > 0)
                    for (c < this.DB && (n = this[i] >> c) > 0 && (a = !0, o = nt(n)); i >= 0;) c < t ? (n = (this[i] & (1 << c) - 1) << t - c, n |= this[--i] >> (c += this.DB - t)) : (n = this[i] >> (c -= t) & r, c <= 0 && (c += this.DB, --i)), n > 0 && (a = !0), a && (o += nt(n));
                return a ? o : "0"
            }, Je.prototype.negate = function() {
                var e = Xe();
                return Je.ZERO.subTo(this, e), e
            }, Je.prototype.abs = function() {
                return this.s < 0 ? this.negate() : this
            }, Je.prototype.compareTo = function(e) {
                var t = this.s - e.s;
                if (0 != t) return t;
                var n = this.t;
                if (0 != (t = n - e.t)) return t;
                for (; --n >= 0;)
                    if (0 != (t = this[n] - e[n])) return t;
                return 0
            }, Je.prototype.bitLength = function() {
                return this.t <= 0 ? 0 : this.DB * (this.t - 1) + ot(this[this.t - 1] ^ this.s & this.DM)
            }, Je.prototype.mod = function(e) {
                var t = Xe();
                return this.abs().divRemTo(e, null, t), this.s < 0 && t.compareTo(Je.ZERO) > 0 && e.subTo(t, t), t
            }, Je.prototype.modPowInt = function(e, t) {
                var n;
                return n = e < 256 || t.isEven() ? new it(t) : new ct(t), this.exp(e, n)
            }, Je.ZERO = at(0), Je.ONE = at(1), lt.prototype.init = function(e) {
                var t, n, r;
                for (t = 0; t < 256; ++t) this.S[t] = t;
                for (n = 0, t = 0; t < 256; ++t) n = n + this.S[t] + e[t % e.length] & 255, r = this.S[t], this.S[t] = this.S[n], this.S[n] = r;
                this.i = 0, this.j = 0
            }, lt.prototype.next = function() {
                var e;
                return this.i = this.i + 1 & 255, this.j = this.j + this.S[this.i] & 255, e = this.S[this.i], this.S[this.i] = this.S[this.j], this.S[this.j] = e, this.S[e + this.S[this.i] & 255]
            };
            var ut, st, mt;

            function pt() {
                var e;
                e = (new Date).getTime(), st[mt++] ^= 255 & e, st[mt++] ^= e >> 8 & 255, st[mt++] ^= e >> 16 & 255, st[mt++] ^= e >> 24 & 255, mt >= 256 && (mt -= 256)
            }
            if (null == st) {
                var ft;
                if (st = new Array, mt = 0, "Netscape" == navigator.appName && navigator.appVersion < "5" && window.crypto) {
                    var dt = window.crypto.random(32);
                    for (ft = 0; ft < dt.length; ++ft) st[mt++] = 255 & dt.charCodeAt(ft)
                }
                for (; mt < 256;) ft = Math.floor(65536 * Math.random()), st[mt++] = ft >>> 8, st[mt++] = 255 & ft;
                mt = 0, pt()
            }

            function bt() {
                if (null == ut) {
                    for (pt(), (ut = new lt).init(st), mt = 0; mt < st.length; ++mt) st[mt] = 0;
                    mt = 0
                }
                return ut.next()
            }

            function ht() {}

            function yt() {
                this.n = null, this.e = 0, this.d = null, this.p = null, this.q = null, this.dmp1 = null, this.dmq1 = null, this.coeff = null
            }
            ht.prototype.nextBytes = function(e) {
                var t;
                for (t = 0; t < e.length; ++t) e[t] = bt()
            }, yt.prototype.doPublic = function(e) {
                return e.modPowInt(this.e, this.n)
            }, yt.prototype.setPublic = function(e, t) {
                null != e && null != t && e.length > 0 && t.length > 0 ? (this.n = new Je(e, 16), this.e = parseInt(t, 16)) : alert("잘못된 보안키입니다.")
            }, yt.prototype.encrypt = function(e) {
                var t = function(e, t) {
                    if (t < e.length + 11) return alert("암호화가 정상적으로 이루어지지 않았습니다."), null;
                    for (var n = new Array, r = e.length - 1; r >= 0 && t > 0;) n[--t] = e.charCodeAt(r--);
                    n[--t] = 0;
                    for (var a = new ht, o = new Array; t > 2;) {
                        for (o[0] = 0; 0 == o[0];) a.nextBytes(o);
                        n[--t] = o[0]
                    }
                    return n[--t] = 2, n[--t] = 0, new Je(n)
                }(e, this.n.bitLength() + 7 >> 3);
                if (null == t) return null;
                var n = this.doPublic(t);
                if (null == n) return null;
                for (var r = n.toString(16), a = (this.n.bitLength() + 7 >> 3 << 1) - r.length; a-- > 0;) r = "0" + r;
                return r
            };
            var vt = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                gt = {
                    INVALID_DOMAIN: xe.a.t("groupcompany.create.alert.invaliddomain"),
                    UNAVAILABLE_DOMAIN: xe.a.t("groupcompany.create.alert.domainunavailable"),
                    EXCEED_MAX_DOMAIN_ADDITIONAL_COUNT: xe.a.t("groupcompany.create.alert.limit"),
                    EXCEED_REGISTERED_DOMAIN_COUNT: xe.a.t("groupcompany.create.alert.subdomain")
                },
                Et = function(e) {
                    return /[\x22\x24\x25\x2A\x3A-\x3F\x5C\x7C\x80-\xFF]/.test(e)
                },
                Nt = function(e) {
                    return vt(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var n, r, a, o, i, c, l, u;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.prev = 0, t.next = 3, Ke.b.getPasswordEncryptionKey();
                                case 3:
                                    return n = t.sent, r = n.data, a = r.eValue, o = r.nValue, i = r.sessionKey, c = r.keyName, (l = new yt).setPublic(a, o), u = l.encrypt(Ye(i) + i + Ye(e.id) + e.id + Ye(e.password) + e.password), t.next = 14, Ke.b.validatePassword({
                                        encpw: u,
                                        keyName: c
                                    });
                                case 14:
                                    t.next = 19;
                                    break;
                                case 16:
                                    throw t.prev = 16, t.t0 = t.catch(0), new Error(xe.a.t("groupcompany.create.alert.pwrule"));
                                case 19:
                                case "end":
                                    return t.stop()
                            }
                        }), t, null, [
                            [0, 16]
                        ])
                    })))
                },
                wt = function(e) {
                    var t = e.adminInfo,
                        n = e.companyInfo;
                    return vt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (n.companyName.trim().length) {
                                        e.next = 2;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.nocompanyname"));
                                case 2:
                                    if (n.domain.trim().length) {
                                        e.next = 4;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.nodomain"));
                                case 4:
                                    if (n.telephone.trim().length) {
                                        e.next = 6;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.nophone"));
                                case 6:
                                    if (t.lastName.trim().length && t.firstName.trim().length) {
                                        e.next = 8;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.nousername"));
                                case 8:
                                    if (t.privateEmail.trim().length) {
                                        e.next = 10;
                                        break
                                    }
                                    throw new Error(xe.a.t("home.alert.backup.email.tit"));
                                case 10:
                                    if (t.id.trim().length) {
                                        e.next = 12;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.noid"));
                                case 12:
                                    if (t.password.trim().length) {
                                        e.next = 14;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.nopw"));
                                case 14:
                                    if (!Object(Re.d)(n.companyName)) {
                                        e.next = 16;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.companyname"));
                                case 16:
                                    if (!Et(t.firstName) && !Et(t.lastName)) {
                                        e.next = 18;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.invalidusername"));
                                case 18:
                                    return e.next = 20, Q.f.validatePrivateEmail({
                                        value: t.privateEmail
                                    }).catch((function(e) {
                                        if ("BLANK" === e.response.data.code) throw new Error(xe.a.t("home.alert.backup.email.tit"));
                                        throw new Error(xe.a.t("groupcompany.create.alert.invalidemail"))
                                    }));
                                case 20:
                                    if (r = t.id, /^[a-z0-9-_.]{2,40}$/.test(r)) {
                                        e.next = 22;
                                        break
                                    }
                                    throw new Error(xe.a.t("groupcompany.create.alert.idrule"));
                                case 22:
                                    return e.next = 24, Q.f.validateAccountId({
                                        value: t.id
                                    }).catch((function(e) {
                                        if ("BLANK" === e.response.data.code) throw new Error(xe.a.t("groupcompany.create.alert.noid"));
                                        throw new Error(xe.a.t("groupcompany.create.alert.idunavailable"))
                                    }));
                                case 24:
                                    return e.next = 26, Nt(t);
                                case 26:
                                    return e.next = 28, d.h.validateNewDomainInTenant(n).catch((function(e) {
                                        var t = e.response.data.code;
                                        if (t in gt) throw new Error(gt[t]);
                                        throw new Error(xe.a.t("default.error.msg2"))
                                    }));
                                case 28:
                                case "end":
                                    return e.stop()
                            }
                            var r
                        }), e)
                    })))
                };

            function Ot(e) {
                return (Ot = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function jt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ot(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Ot(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ot(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function _t(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return St(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? St(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function St(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var It = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ct = [{
                    value: 1,
                    label: "1"
                }, {
                    value: 2,
                    label: "2~9"
                }, {
                    value: 10,
                    label: "10~19"
                }, {
                    value: 20,
                    label: "20~49"
                }, {
                    value: 50,
                    label: "50~99"
                }, {
                    value: 100,
                    label: "100~299"
                }, {
                    value: 300,
                    label: xe.a.t("groupcompany.create.opn.size.exceed")
                }],
                Dt = [{
                    value: "BIZ_TP01",
                    label: xe.a.t("groupcompany.create.opn.sector.build")
                }, {
                    value: "BIZ_TP02",
                    label: xe.a.t("groupcompany.create.opn.sector.public")
                }, {
                    value: "BIZ_TP03",
                    label: xe.a.t("groupcompany.create.opn.sector.finance")
                }, {
                    value: "BIZ_TP04",
                    label: xe.a.t("groupcompany.create.opn.sector.media")
                }, {
                    value: "BIZ_TP05",
                    label: xe.a.t("groupcompany.create.opn.sector.travel")
                }, {
                    value: "BIZ_TP06",
                    label: xe.a.t("groupcompany.create.opn.sector.consult")
                }, {
                    value: "BIZ_TP07",
                    label: xe.a.t("groupcompany.create.opn.sector.law")
                }, {
                    value: "BIZ_TP08",
                    label: xe.a.t("groupcompany.create.opn.sector.health")
                }, {
                    value: "BIZ_TP09",
                    label: xe.a.t("groupcompany.create.opn.sector.realestate")
                }, {
                    value: "BIZ_TP10",
                    label: xe.a.t("groupcompany.create.opn.sector.nonprofit")
                }, {
                    value: "BIZ_TP11",
                    label: xe.a.t("groupcompany.create.opn.sector.transport")
                }, {
                    value: "BIZ_TP12",
                    label: xe.a.t("groupcompany.create.opn.sector.logistics")
                }, {
                    value: "BIZ_TP13",
                    label: xe.a.t("groupcompany.create.opn.sector.fnb")
                }, {
                    value: "BIZ_TP14",
                    label: xe.a.t("groupcompany.create.opn.sector.medicine")
                }, {
                    value: "BIZ_TP15",
                    label: xe.a.t("groupcompany.create.opn.sector.it")
                }, {
                    value: "BIZ_TP16",
                    label: xe.a.t("groupcompany.create.opn.sector.manufacture")
                }, {
                    value: "BIZ_TP17",
                    label: xe.a.t("groupcompany.create.opn.sector.beauty")
                }, {
                    value: "BIZ_TP18",
                    label: xe.a.t("groupcompany.create.opn.sector.education")
                }, {
                    value: "BIZ_TP19",
                    label: xe.a.t("groupcompany.create.opn.sector.other")
                }],
                Tt = function(e) {
                    var t = e.onConfirm,
                        n = Object(s.a)().t,
                        i = Object(N.e)().data,
                        c = i.domain,
                        l = i.gsaasProducts,
                        u = i.verticalCode,
                        m = i.verticalServiceCode,
                        p = _t(Object(r.useState)({
                            companyName: "",
                            ncpMemberNo: "",
                            domain: u.isEdu ? c : "",
                            telephone: "",
                            verticalServiceCode: m
                        }), 2),
                        f = p[0],
                        b = p[1],
                        h = _t(Object(r.useState)("OWNED"), 2),
                        y = h[0],
                        g = h[1],
                        E = _t(Object(r.useState)({
                            lastName: "",
                            firstName: "",
                            id: "",
                            privateEmail: "",
                            password: ""
                        }), 2),
                        j = E[0],
                        _ = E[1],
                        S = function(e, t) {
                            return function(n) {
                                var r = n.currentTarget.value;
                                (e in f ? b : _)((function(n) {
                                    return Object.assign(Object.assign({}, n), jt({}, e, t ? r.slice(0, t) : r))
                                }))
                            }
                        },
                        I = function(e) {
                            return function(t) {
                                b((function(n) {
                                    return Object.assign(Object.assign({}, n), jt({}, e, t))
                                }))
                            }
                        };
                    return a.a.createElement(O.d, {
                        title: n("groupcompany.create.pgtit"),
                        className: "general",
                        supportsSmallView: !1
                    }, a.a.createElement("h4", {
                        className: "sub_title"
                    }, n("groupcompany.create.header.companyinfo")), a.a.createElement("div", {
                        className: "lw_table info_basic tb_subsidiary"
                    }, a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.companyname")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(o.j, {
                        value: f.companyName,
                        onChange: S("companyName", 40)
                    }, a.a.createElement("span", {
                        className: "count"
                    }, a.a.createElement("em", null, f.companyName.length), "/", 40)))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.domain")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(o.m, {
                        rootElementType: "span",
                        label: n("groupcompany.create.opn.domain.owned"),
                        checked: "OWNED" === y,
                        onChange: function() {
                            return g("OWNED")
                        },
                        disabled: u.isEdu
                    }), a.a.createElement(o.m, {
                        rootElementType: "span",
                        label: n("groupcompany.create.opn.domain.provide"),
                        checked: "PROVIDED" === y,
                        onChange: function() {
                            return g("PROVIDED")
                        },
                        disabled: u.isEdu
                    }), a.a.createElement("div", {
                        className: "domain_input_cover"
                    }, a.a.createElement("span", {
                        className: "example_id"
                    }, "ID@"), a.a.createElement(o.j, {
                        value: f.domain,
                        onChange: S("domain"),
                        disabled: u.isEdu
                    })))), !u.isEdu && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.companysize")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(He, {
                        defaultLabel: n("groupcompany.create.opn.default"),
                        options: Ct,
                        selectedValue: f.expectedUserCount,
                        onSelect: I("expectedUserCount")
                    }))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.sector")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(He, {
                        defaultLabel: n("groupcompany.create.opn.default"),
                        options: Dt,
                        selectedValue: f.businessTypeCode,
                        onSelect: I("businessTypeCode")
                    })))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.phone")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(o.j, {
                        value: f.telephone,
                        onChange: function(e) {
                            var t = e.currentTarget.value;
                            b((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    telephone: t.replace(/[^0-9 \- * # + P T]/g, "").slice(0, 30)
                                })
                            }))
                        }
                    })))), a.a.createElement("h4", {
                        className: "sub_title"
                    }, n("groupcompany.create.header.admininfo")), a.a.createElement("div", {
                        className: "lw_table info_basic tb_subsidiary"
                    }, a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.adminname")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "lwds_tf_cover"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: "lwds_input",
                        value: j.lastName,
                        onChange: S("lastName", 20)
                    }), a.a.createElement("input", {
                        type: "text",
                        className: "lwds_input",
                        value: j.firstName,
                        onChange: S("firstName", 20)
                    }), a.a.createElement("span", {
                        className: "count"
                    }, a.a.createElement("em", null, j.lastName.length + j.firstName.length), "/", 40)), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, n("groupcompany.create.info.namerule"))))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.privateemail")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(o.j, {
                        value: j.privateEmail,
                        onChange: S("privateEmail", 90)
                    }))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.id")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(o.j, {
                        value: j.id,
                        onChange: S("id", 40)
                    }, a.a.createElement("span", {
                        className: "count"
                    }, a.a.createElement("em", null, j.id.length), "/", 40)))), a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n("groupcompany.create.lbl.pw")), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(o.j, {
                        type: "password",
                        value: j.password,
                        onChange: S("password", 20)
                    }, a.a.createElement("span", {
                        className: "count"
                    }, a.a.createElement("em", null, j.password.length), "/", 20)), a.a.createElement("ul", {
                        className: "lw_note_list"
                    }, a.a.createElement("li", null, n("groupcompany.create.info.pwrule1")), a.a.createElement("li", null, n("groupcompany.create.info.pwrule2")))))), a.a.createElement("div", {
                        className: "task_area_ft"
                    }, a.a.createElement(o.d, {
                        label: n("groupcompany.create.btn.finish"),
                        type: "contained",
                        onClick: function() {
                            return It(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r, a, o, i, s;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, w.a.show(), e.next = 4, wt({
                                                adminInfo: j,
                                                companyInfo: f
                                            });
                                        case 4:
                                            return e.next = 6, d.h.createDomainInTenant(f);
                                        case 6:
                                            return i = e.sent, s = i.data.domainId, e.next = 10, Q.f.createDomainTopManager({
                                                domainId: parseInt(s, 10),
                                                userName: {
                                                    lastName: j.lastName,
                                                    firstName: j.firstName
                                                },
                                                email: "".concat(j.id, "@").concat(c),
                                                privateEmail: j.privateEmail,
                                                password: Object(We.a)(j.password)
                                            });
                                        case 10:
                                            return e.next = 12, ze.g.applyProductsOfCompanyInTenant(s, {
                                                productIds: l.hasCore ? [$e.f.COR_STD, $e.f.WLS_STD] : [$e.f.WLS_STD],
                                                plan: ze.e.ANNUAL,
                                                rollbackDomain: u.isEdu
                                            });
                                        case 12:
                                            Object(v.c)({
                                                type: "confirm",
                                                title: n("groupcompany.create.alert.success"),
                                                onConfirm: function() {
                                                    v.c.close(), t()
                                                }
                                            }), e.next = 21;
                                            break;
                                        case 15:
                                            if (e.prev = 15, e.t0 = e.catch(0), void 0 !== (null === (a = null === (r = e.t0.response) || void 0 === r ? void 0 : r.data) || void 0 === a ? void 0 : a.code) || !e.t0.message) {
                                                e.next = 20;
                                                break
                                            }
                                            return Object(v.a)(null !== (o = e.t0.message) && void 0 !== o ? o : n("default.error.msg2")), e.abrupt("return");
                                        case 20:
                                            Object(v.a)(n("default.error.msg2"));
                                        case 21:
                                            return e.prev = 21, w.a.hide(), e.finish(21);
                                        case 24:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 15, 21, 24]
                                ])
                            })))
                        }
                    })))
                };

            function kt(e) {
                return (kt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function xt() {
                return (xt = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function At(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ft(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || qt(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function Rt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Pt(Object(n), !0).forEach((function(t) {
                        Mt(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Pt(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Mt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != kt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != kt(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == kt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Lt(e, t, n, r, a, o, i) {
                try {
                    var c = e[o](i),
                        l = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(l) : Promise.resolve(l).then(r, a)
            }

            function Bt(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            Lt(o, r, a, i, c, "next", e)
                        }

                        function c(e) {
                            Lt(o, r, a, i, c, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function Ut(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || qt(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function qt(e, t) {
                if (e) {
                    if ("string" == typeof e) return Ft(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ft(e, t) : void 0
                }
            }

            function Ft(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Vt = function(e) {
                return "/admin/tenant/domains/".concat(e, "/represent")
            };

            function Zt() {
                var e = Object(s.a)().t,
                    t = Object(h.c)(),
                    n = Object(p.h)(),
                    i = Object(N.e)(),
                    l = i.data,
                    T = l.isMultiDomain,
                    k = l.verticalCode,
                    x = i.reloadGlobalData,
                    R = Object(N.e)().ui.view,
                    M = Ut(Object(r.useState)(null), 2),
                    L = M[0],
                    B = M[1],
                    U = Ut(Object(r.useState)(null), 2),
                    Z = U[0],
                    G = U[1],
                    z = Ut(Object(_.d)(null), 3),
                    W = z[0],
                    $ = z[1],
                    H = z[2],
                    K = Ut(Object(g.a)(W), 3),
                    Y = K[0],
                    J = K[1],
                    X = K[2],
                    Q = Object(r.useMemo)((function() {
                        return !(!Y.added && !Y.removed)
                    }), [Y]),
                    ee = Object(r.useCallback)((function() {
                        return H(X)
                    }), [X]),
                    te = Object(r.useRef)(null),
                    ne = Ut(Object(r.useState)(0), 2),
                    re = ne[0],
                    ae = ne[1],
                    oe = k.isEdu && R !== N.d.SMALL,
                    ie = function() {
                        var e = Bt(regeneratorRuntime.mark((function e() {
                            var t, n, r, a, o, i, c, l, u, s;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (T) {
                                            e.next = 3;
                                            break
                                        }
                                        return H({}), e.abrupt("return");
                                    case 3:
                                        return e.prev = 3, w.a.show(), e.next = 7, Promise.all([d.h.getTenantAndTopManagerInfo(), d.h.getTenantTree()]);
                                    case 7:
                                        t = e.sent, n = Ut(t, 2), r = n[0], a = n[1], o = r.data.tenantTopManager, i = r.data.tenantNames, c = i.i18nNames, l = i.tenantName, u = i.useI18nName, s = Rt({
                                            tenantName: l,
                                            tenantNamesI18n: u ? c : [],
                                            tenantTopManager: o
                                        }, Gt(a.data.domainTreeElements)), H(s), J(s);
                                    case 15:
                                        return e.prev = 15, w.a.hide(), e.finish(15);
                                    case 18:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [3, , 15, 18]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                Object(r.useEffect)((function() {
                    ie()
                }), [T]);
                var ce = Object(b.b)({
                        items: null == W ? void 0 : W.groups,
                        setItems: function(e) {
                            return $({
                                groups: e
                            })
                        },
                        isEqualItem: function(e, t) {
                            return e.domainId === t.domainId
                        },
                        getSubItems: function(e) {
                            return e.subGroups
                        },
                        setSubItems: function(e, t) {
                            e.subGroups = t
                        },
                        shouldChangeItemsOnDrop: function(t) {
                            return function e(t) {
                                var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                                return t && 0 !== t.length ? Math.max.apply(Math, At(t.map((function(t) {
                                    return e(t.subGroups, n + 1)
                                })))) : n
                            }(t) > 4 ? (Object(v.c)({
                                title: e("groupcompany.alert.subcompany.tit"),
                                description: e("groupcompany.alert.subcompany.desc"),
                                onConfirm: v.c.close
                            }), !1) : !t.every((function(e) {
                                return !e.represent
                            })) || (Object(v.c)({
                                title: e("groupcompany.alert.alwaysontop.tit"),
                                onConfirm: v.c.close
                            }), !1)
                        },
                        onDragStart: function(t) {
                            var n, r = t.draggingItems,
                                a = document.getElementsByClassName("ly_drag_move")[0];
                            if (a) {
                                var o = null === (n = r[0]) || void 0 === n ? void 0 : n.companyName,
                                    i = r.length;
                                a.innerHTML = '<span class="drag_item">'.concat(o, "</span>").concat(i > 1 ? e("groupcompany.move.lbl.total", {
                                    n: i - 1
                                }) : "")
                            }
                        }
                    }),
                    le = ce.mode,
                    ue = ce.setMode,
                    se = ce.selectedItems,
                    me = ce.isSelectedItem,
                    pe = ce.deselectAllItems,
                    fe = ce.handleSelectItem,
                    de = ce.handleDragStartItem,
                    be = ce.handleDragDropItemUpperbar,
                    he = ce.handleDragDropItemUnderbar,
                    ye = ce.handleDragDropItemHighlight,
                    ve = Ut(Object(r.useState)(!1), 2),
                    ge = ve[0],
                    Ee = ve[1],
                    Ne = Ut(Object(r.useState)(""), 2),
                    we = Ne[0],
                    Oe = Ne[1],
                    je = function(r) {
                        return function() {
                            function a() {
                                return o.apply(this, arguments)
                            }

                            function o() {
                                return (o = Bt(regeneratorRuntime.mark((function a() {
                                    return regeneratorRuntime.wrap((function(a) {
                                        for (;;) switch (a.prev = a.next) {
                                            case 0:
                                                return a.next = 2, t.patch(Vt(r.domainId));
                                            case 2:
                                                Object(v.c)({
                                                    title: e("groupcompany.alert.changed.tit"),
                                                    onConfirm: function() {
                                                        n.push("/"), v.c.close()
                                                    }
                                                });
                                            case 3:
                                            case "end":
                                                return a.stop()
                                        }
                                    }), a)
                                })))).apply(this, arguments)
                            }
                            B(Rt(Rt({}, r), {}, {
                                tenantTopManager: W.tenantTopManager,
                                onClose: function() {
                                    return B(null)
                                },
                                onClickChangeRepresent: function() {
                                    Object(v.c)({
                                        title: e("groupcompany.alert.confirmtenantchange.tit"),
                                        description: e("groupcompany.alert.confirmtenantchange.desc"),
                                        onCancel: v.c.close,
                                        onConfirm: a
                                    })
                                }
                            }))
                        }
                    },
                    _e = function() {
                        var e = Bt(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (Q) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", ue(b.a.VIEW));
                                    case 2:
                                        return e.next = 4, Object(I.a)();
                                    case 4:
                                        ue(b.a.VIEW), ee(), Ae({});
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Se = function() {
                        var t = Bt(regeneratorRuntime.mark((function t() {
                            var n;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return w.a.show(), t.next = 3, d.h.setDomainHierarchy({
                                            domainLevels: zt(W.groups)
                                        }).finally(w.a.hide);
                                    case 3:
                                        n = t.sent, Object(S.a)(e("groupcompany.toast.movecompleted.tit")), ue(b.a.VIEW), $(Gt(n.data.domainTreeElements), !0), J();
                                    case 8:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })));
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }(),
                    Ce = Object(y.c)((function(t) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: Bt(regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!t.hasSelected) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(I.a)();
                                        case 3:
                                            Ce.close();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }, e("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !t.hasSelected,
                            onClick: (n = t.selectedIds[0], Bt(regeneratorRuntime.mark((function t() {
                                var r, a, o, i, c, l, u;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return r = zt(W.groups), a = r.filter((function(e) {
                                                return se.every((function(t) {
                                                    return e.domainId !== t.domainId
                                                }))
                                            })), o = "ROOT" === n ? a.length : a.findIndex((function(e) {
                                                return e.domainId === n
                                            })), i = "ROOT" === n ? 1 : a[o].level + 1, c = se, we && (c = Pe.filter((function(e) {
                                                var t = e.domainId;
                                                return se.find((function(e) {
                                                    return e.domainId === t
                                                }))
                                            }))), l = Wt(c, i), a.splice.apply(a, [o + 1, 0].concat(At(l))), Ce.close(), w.a.show(), t.next = 12, d.h.setDomainHierarchy({
                                                domainLevels: a
                                            }).finally(w.a.hide);
                                        case 12:
                                            u = t.sent, Object(S.a)(e("groupcompany.toast.movecompleted.tit")), ue(b.a.VIEW), $(Gt(u.data.domainTreeElements), !0), J(), pe();
                                        case 18:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            }))))
                        }, e("common.confirm")));
                        var n
                    }), {
                        multiple: !1,
                        rootSelectable: !0,
                        disabledIds: se.map((function(e) {
                            return e.domainId
                        }))
                    }),
                    De = Ut(Object(r.useState)({}), 2),
                    xe = De[0],
                    Ae = De[1],
                    Pe = Object(r.useMemo)((function() {
                        if (null == W || !W.groups) return [];
                        return function e(t) {
                            var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
                            return t.reduce((function(t, r) {
                                var a = t.concat(Rt(Rt({}, r), {}, {
                                    depth: n
                                }));
                                if (xe[r.domainId]) {
                                    var o = e(r.subGroups, n + 1);
                                    return a.concat(o)
                                }
                                return a
                            }), [])
                        }(null == W ? void 0 : W.groups)
                    }), [null == W ? void 0 : W.groups, xe]),
                    Re = Object(r.useMemo)((function() {
                        if (null == W || !W.originalOrgs || !we) return [];
                        var e = we.toLowerCase();
                        return W.originalOrgs.filter((function(t) {
                            return t.companyName.toLowerCase().includes(e)
                        }))
                    }), [null == W ? void 0 : W.originalOrgs, we]),
                    Me = Object(r.useMemo)((function() {
                        return we ? Re : Pe
                    }), [Re, we, Pe]);
                return Object(j.a)({
                    scrollContainer: document.getElementsByClassName("sub_group")[0],
                    disabled: function() {
                        return !(!F && V)
                    }
                }), Object(r.useEffect)((function() {
                    if (te.current) {
                        var e = new ResizeObserver((function(e) {
                            var t = e[0].target;
                            ae(t.clientHeight - 41)
                        }));
                        return e.observe(te.current),
                            function() {
                                return e.disconnect()
                            }
                    }
                }), [te.current]), a.a.createElement(O.c, {
                    breadcrumbs: [{
                        label: e("gnb.settings")
                    }]
                }, a.a.createElement(E.b, null, L && a.a.createElement(Ie, L), Z && a.a.createElement(Fe, Z), a.a.createElement(A, null), a.a.createElement(O.b, {
                    className: "general fix_layout",
                    title: e("groupcompany.pgtit"),
                    tabs: R !== N.d.SMALL && T ? D.a : [],
                    headless: le !== b.a.VIEW,
                    supportsSmallView: !1,
                    task: oe && T ? a.a.createElement(o.d, {
                        label: e("groupcompany.btn.addcompany"),
                        type: "contained",
                        onClick: function() {
                            return n.push("#new")
                        }
                    }) : void 0,
                    onLeave: function() {
                        var e = Bt(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!Q) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(I.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }()
                }, !T && W && a.a.createElement(P, null), T && !u.a.isEmpty(W) && a.a.createElement("section", {
                    className: "fix_contents"
                }, ge && a.a.createElement(Te, {
                    onBack: function() {
                        return Ee(!1)
                    },
                    onChangeKeyword: function(e) {
                        Oe(e)
                    }
                }), le !== b.a.VIEW && a.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, le === b.a.EDIT_BY_SELECT && a.a.createElement("button", {
                    type: "button",
                    onClick: Ce.open
                }, e("common.move")), le === b.a.EDIT_BY_DRAG && a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                    type: "button",
                    onClick: Se
                }, e("common.save")), a.a.createElement("button", {
                    type: "button",
                    onClick: _e
                }, e("common.cancel")))), a.a.createElement("div", {
                    className: "fix_head"
                }, !we && a.a.createElement("div", {
                    className: "list_head"
                }, a.a.createElement("h1", null, a.a.createElement("span", {
                    className: "group_name"
                }, a.a.createElement(m.a, {
                    i18nKey: "common.receiverList.totalCount",
                    values: {
                        N: W.groupsTotalCount
                    },
                    components: [a.a.createElement("em", {
                        key: "cnt",
                        className: "cnt"
                    })]
                }))), a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: function() {
                        return Ee(!0)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("common.search"))), !k.isEdu && a.a.createElement("button", {
                    type: "button",
                    className: "btn_move",
                    onClick: function() {
                        return ue(b.a.EDIT_BY_DRAG)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("common.move"))))), we && a.a.createElement(ke, {
                    keyword: we,
                    totalCount: Me.length,
                    onClose: function() {
                        return Oe("")
                    }
                })), a.a.createElement("div", {
                    className: "fix_body"
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_head"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th check"
                }), a.a.createElement("div", {
                    className: "lw_th"
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(C.a)()
                }, e("groupcompany.lbl.companyname"))), a.a.createElement("div", {
                    className: "lw_th admin_count"
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(C.a)()
                }, e("groupcompany.lbl.managercount"))), a.a.createElement("div", {
                    className: "lw_th member_count"
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(C.a)()
                }, e("groupcompany.mmbrcnt.lbl"))))), a.a.createElement("div", {
                    className: "lw_table_scoll",
                    style: {
                        overflow: "hidden"
                    }
                }, a.a.createElement("ul", {
                    className: c()("org_tree", {
                        drag_move: le === b.a.EDIT_BY_DRAG
                    }),
                    style: le === b.a.EDIT_BY_DRAG ? {
                        userSelect: "none"
                    } : {},
                    ref: te
                }, a.a.createElement("li", null, !we && a.a.createElement("span", {
                    className: "tree_item tenant"
                }, !k.isEdu && a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "org_tree01"
                }), a.a.createElement("label", {
                    htmlFor: "org_tree01"
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("common.select")))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_toggle_tree"
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("groupcompany.blind.openclose.btn"))), a.a.createElement("a", {
                    href: "#",
                    className: "group_name",
                    onClick: Object(C.a)((function() {
                        G({
                            tenantName: W.tenantName,
                            tenantNamesI18n: W.tenantNamesI18n,
                            onChange: function(e) {
                                var t = Rt(Rt({}, W), e);
                                $(t), J(t)
                            },
                            onClose: function() {
                                return G(null)
                            }
                        })
                    }))
                }, a.a.createElement("span", {
                    className: "txt"
                }, W.tenantName))), we && 0 === Me.length ? a.a.createElement(o.h, {
                    icon: "search",
                    desc: e("groupcompany.search.emptytxt")
                }) : a.a.createElement(f.a, {
                    outerElementType: "ul",
                    className: "sub_group",
                    itemCount: Me.length,
                    height: re,
                    itemSize: 41,
                    overscanCount: 10
                }, (function(e) {
                    var t, n = e.style,
                        r = e.index,
                        o = Me[r];
                    return a.a.createElement(q, xt({
                        key: o.domainId,
                        className: "depth_".concat(o.depth),
                        selected: me(o),
                        onSelect: function(e) {
                            e && Ae(Rt(Rt({}, xe), Object.fromEntries(function e(t) {
                                var n;
                                return (null !== (n = t.subGroups) && void 0 !== n ? n : []).reduce((function(t, n) {
                                    return t.concat(e(n))
                                }), [t.id])
                            }(o).map((function(e) {
                                return [e, !0]
                            }))))), fe(o)(e)
                        },
                        onClick: je(o),
                        onDragStart: de(o),
                        onDragDropUpperbar: be(o),
                        onDragDropUnderbar: he(o),
                        onDragDropHighlight: ye(o),
                        style: n,
                        hasSubGroups: o.subGroups && o.subGroups.length > 0,
                        folded: !xe[o.domainId],
                        onClickFold: (null === (t = o.subGroups) || void 0 === t ? void 0 : t.length) > 0 ? function() {
                            return Ae(Rt(Rt({}, xe), {}, Mt({}, o.domainId, !xe[o.domainId])))
                        } : void 0,
                        keyword: we
                    }, o))
                }))))), 0 !== se.length && a.a.createElement("div", {
                    className: "selected_list_box",
                    style: {
                        display: "block"
                    }
                }, a.a.createElement("div", {
                    className: "count"
                }, a.a.createElement("span", null, e("common.select"), " ", se.length), a.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: function() {
                        return ue(b.a.VIEW)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("groupcompany.blind.cancelselectall.btn")))), a.a.createElement("ul", {
                    className: "selected_list"
                }, se.map((function(t) {
                    return a.a.createElement("li", {
                        key: t.domainId
                    }, a.a.createElement("a", {
                        href: "#",
                        className: "item groups",
                        onClick: Object(C.a)()
                    }, t.companyName), a.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: fe(t)
                    }, e("common.delete")))
                }))))))), oe && a.a.createElement(O.e, {
                    hash: "#new"
                }, a.a.createElement(Tt, {
                    onConfirm: function() {
                        w.a.show(), H(null), T ? ie() : x(), n.push("/general/tenant/groups")
                    }
                }))))
            }

            function Gt(e) {
                var t = [],
                    n = {
                        0: {
                            subGroups: t
                        }
                    },
                    r = e.length;
                return e.forEach((function(e) {
                    var t = function(e) {
                        return {
                            domainId: e.domainId,
                            companyName: e.companyName,
                            managerCount: e.managerCount,
                            userCount: e.userCount,
                            represent: e.representDomainYn,
                            instance: e.instance,
                            level: e.domainLevel,
                            subGroups: []
                        }
                    }(e);
                    n[e.domainLevel - 1].subGroups.push(t), n[e.domainLevel] = t
                })), {
                    groups: t,
                    groupsTotalCount: r,
                    originalOrgs: e
                }
            }

            function zt(e) {
                var t = [];
                return null == e || e.forEach((function(e) {
                    t.push.apply(t, At(function e(t, n) {
                        var r, a = [{
                            level: n,
                            domainId: t.domainId
                        }];
                        return null === (r = t.subGroups) || void 0 === r || r.forEach((function(t) {
                            a.push.apply(a, At(e(t, n + 1)))
                        })), a
                    }(e, 1)))
                })), t
            }

            function Wt(e, t) {
                var n = {};
                return e.map((function(e) {
                    return n[e.domainId] ? n[e.domainId] : function e(t, r) {
                        var a = Rt(Rt({}, t), {}, {
                            level: r,
                            subGroups: t.subGroups.map((function(t) {
                                return e(t, r + 1)
                            }))
                        });
                        return n[t.domainId] = a, a
                    }(e, t)
                }))
            }
        }
    }
]);
//# sourceMappingURL=1232.f688ebfd04fce3551aa8.js.map