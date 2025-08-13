(window.webpackJsonp = window.webpackJsonp || []).push([
    [1234], {
        1717: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return l
            })), n.d(t, "a", (function() {
                return s
            }));
            var r = n(0),
                a = n(45),
                i = n(28),
                c = n(1723),
                o = n(1738);

            function l() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(r.useContext)(o.a),
                    n = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    c = u(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return s(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: i.a && a.isMobile,
                        url: c || "/api/".concat(n).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function s(e) {
                var t = e.url;
                e.isMobile && !t.includes("#w_download") && (t += "#w_download");
                var n = e.method || "get",
                    r = function(e) {
                        return "post" === e.method || "POST" === e.method
                    }(e) ? e.data : e.params,
                    a = document.getElementById("downloadModuleIframe"),
                    i = document.getElementById("downloadModuleForm");
                a || (a = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), i ? i.innerHTML = "" : (i = document.createElement("form")).setAttribute("id", "downloadModuleForm"), e.isMobile || (a.setAttribute("style", "display:none;"), a.setAttribute("name", "download_frame"), document.body.appendChild(a)), i.setAttribute("style", "display:none;"), e.isMobile || i.setAttribute("target", "download_frame"), i.setAttribute("action", t), i.setAttribute("method", n), e.contentType && i.setAttribute("enctype", e.contentType), i = Object(c.a)(i, r || {}), document.body.appendChild(i), i.submit()
            }

            function u(e) {
                return "string" == typeof e.href
            }
        },
        1718: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }));
            var r = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return ["http:", "https:"].includes(t.protocol)
                    } catch (e) {
                        return !1
                    }
                },
                a = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return Boolean(t)
                    } catch (e) {
                        return !1
                    }
                }
        },
        1723: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return a
            })), n.d(t, "a", (function() {
                return c
            }));
            var r = n(1718);

            function a(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = t.iframe,
                    a = t.form,
                    i = e.url,
                    o = e.method,
                    l = void 0 === o ? "get" : o,
                    s = e.target,
                    u = void 0 === s ? n : s,
                    m = e.contentType,
                    d = "GET" === l.toUpperCase() ? e.params : e.data;
                if (!Object(r.b)(i)) throw new Error("Invalid URL: ".concat(i));
                if (n) {
                    var f = document.getElementById(n);
                    f || ((f = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("name", "".concat(u))
                }
                var v = document.getElementById(a);
                v ? v.innerHTML = "" : ((v = document.createElement("form")).setAttribute("id", a), document.body.appendChild(v)), v.setAttribute("style", "display:none;"), v.setAttribute("action", i), v.setAttribute("method", l), v.setAttribute("target", null != u ? u : "_self"), m && v.setAttribute("enctype", m), (v = c(v, d || {})).submit()
            }

            function i(e, t) {
                var n = document.createElement("input");
                return n.setAttribute("name", e), n.setAttribute("value", t), n
            }

            function c(e, t) {
                return Object.keys(t).forEach((function(n) {
                    var r = t[n];
                    if (Array.isArray(r)) r.forEach((function(t) {
                        e.appendChild(i(n, t))
                    }));
                    else {
                        var a = i(n, r);
                        e.appendChild(a)
                    }
                })), e
            }
        },
        1750: function(e, t, n) {
            "use strict";
            n.d(t, "e", (function() {
                return _
            })), n.d(t, "d", (function() {
                return N
            })), n.d(t, "c", (function() {
                return S
            })), n.d(t, "b", (function() {
                return w
            })), n.d(t, "a", (function() {
                return I
            }));
            var r = n(0),
                a = n.n(r),
                i = n(21),
                c = n.n(i),
                o = n(7),
                l = n.n(o),
                s = n(12),
                u = n.n(s),
                m = n(144),
                d = ["name", "disabled"],
                f = ["label", "text", "partial"];

            function v(e, t) {
                if (null == e) return {};
                var n, r, a = function(e, t) {
                    if (null == e) return {};
                    var n = {};
                    for (var r in e)
                        if ({}.hasOwnProperty.call(e, r)) {
                            if (-1 !== t.indexOf(r)) continue;
                            n[r] = e[r]
                        } return n
                }(e, t);
                if (Object.getOwnPropertySymbols) {
                    var i = Object.getOwnPropertySymbols(e);
                    for (r = 0; r < i.length; r++) n = i[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                }
                return a
            }

            function b() {
                return (b = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function h(e) {
                return function(e) {
                    if (Array.isArray(e)) return g(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || p(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || p(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                if (e) {
                    if ("string" == typeof e) return g(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
                }
            }

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var E = Object(r.createContext)();

            function _() {
                var e = Object(r.useContext)(E);
                return {
                    names: e.names,
                    addName: e.addName,
                    removeName: e.removeName,
                    selection: e.selection,
                    onChangeSelection: e.onChangeSelection
                }
            }

            function N(e) {
                var t = e.selection,
                    n = e.onChangeSelection,
                    i = e.children,
                    c = y(Object(r.useState)([]), 2),
                    o = c[0],
                    l = c[1];
                return a.a.createElement(E.Provider, {
                    value: {
                        names: o,
                        addName: function(e) {
                            l((function(t) {
                                return t.includes(e) ? t : [].concat(h(t), [e])
                            }))
                        },
                        removeName: function(e) {
                            l((function(t) {
                                return t.filter((function(t) {
                                    return t !== e
                                }))
                            }))
                        },
                        selection: t,
                        onChangeSelection: n
                    }
                }, i)
            }

            function S(e) {
                var t = Object.assign({}, e),
                    n = function() {
                        var e = Object(r.useContext)(E),
                            t = e.names,
                            n = e.selection,
                            a = e.onChangeSelection,
                            i = !l.a.isEmpty(t) && t.length === n.length;
                        return {
                            names: t,
                            checked: i,
                            handleChange: function(e) {
                                var n = e.target.checked;
                                a(n ? h(t) : [])
                            }
                        }
                    }(),
                    i = n.checked,
                    c = n.handleChange;
                return a.a.createElement(I, b({
                    label: "전체 선택",
                    checked: i,
                    onChange: c
                }, t))
            }

            function w(e) {
                var t = e.name,
                    n = e.disabled,
                    i = void 0 !== n && n,
                    c = v(e, d),
                    o = Object(r.useContext)(E),
                    l = o.addName,
                    s = o.removeName,
                    u = o.selection,
                    m = o.onChangeSelection,
                    f = u.includes(t);
                return Object(r.useEffect)((function() {
                    i ? s(t) : l(t)
                }), [i]), Object(r.useEffect)((function() {
                    return function() {
                        s(t)
                    }
                }), []), a.a.createElement(I, b({
                    label: "선택",
                    name: t,
                    disabled: i,
                    checked: f,
                    onChange: function(e) {
                        var n = e.target.checked ? [].concat(h(u), [t]) : u.filter((function(e) {
                            return e !== t
                        }));
                        m(n)
                    }
                }, c))
            }

            function I(e) {
                var t = e.label,
                    n = e.text,
                    r = e.partial,
                    i = void 0 !== r && r,
                    o = v(e, f),
                    l = Object(m.b)();
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("input", b({
                    type: "checkbox",
                    className: c()("lw_checkbox", {
                        partial: i
                    }),
                    id: l
                }, o)), a.a.createElement("label", {
                    htmlFor: l
                }, n || a.a.createElement("span", {
                    className: "blind"
                }, t)))
            }
            N.propTypes = {
                selection: u.a.array.isRequired,
                onChangeSelection: u.a.func.isRequired,
                children: u.a.node.isRequired
            }, w.propTypes = {
                name: u.a.any.isRequired,
                disabled: u.a.bool
            }, I.propTypes = {
                label: u.a.string.isRequired,
                text: u.a.string,
                partial: u.a.bool
            }
        },
        2573: function(e, t, n) {
            "use strict";
            n.r(t);
            var r, a, i, c, o = n(0),
                l = n.n(o),
                s = n(214),
                u = n(21),
                m = n.n(u),
                d = n(7),
                f = n.n(d),
                v = n(139),
                b = n(1720),
                h = n(143),
                y = n(1715),
                p = n(1703),
                g = n(44),
                E = n(15),
                _ = n(1693),
                N = n(1727),
                S = n(1750),
                w = n(25);

            function I(e) {
                return (I = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != I(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != I(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == I(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }! function(e) {
                e.NORMAL = "NORMAL", e.IN_HOUSE = "IN_HOUSE", e.SECRET = "SECRET", e.PRIVATE = "PRIVATE"
            }(r || (r = {})),
            function(e) {
                e.FORBIDDEN_SETTING = "FORBIDDEN_SETTING"
            }(a || (a = {})),
            function(e) {
                e.EMPTY_VALUE = "EMPTY_VALUE", e.ALREADY_USED = "ALREADY_USED"
            }(i || (i = {}));
            var j, A = (O(c = {}, r.NORMAL, {
                ko_KR: "일반",
                ja_JP: "公開",
                en_US: "General",
                zh_CN: "一般",
                zh_TW: "一般"
            }), O(c, r.IN_HOUSE, {
                ko_KR: "대외비",
                ja_JP: "社外秘",
                en_US: "Restricted",
                zh_CN: "对外保密",
                zh_TW: "不可對外"
            }), O(c, r.SECRET, {
                ko_KR: "기밀",
                ja_JP: "機密",
                en_US: "Confidential",
                zh_CN: "机密",
                zh_TW: "機密"
            }), O(c, r.PRIVATE, {
                ko_KR: "업무 외",
                ja_JP: "業務外",
                en_US: "Non-business",
                zh_CN: "业务外",
                zh_TW: "業務外"
            }), c);

            function x(e) {
                return (x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || L(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e) {
                return function(e) {
                    if (Array.isArray(e)) return k(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || L(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                if (e) {
                    if ("string" == typeof e) return k(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
                }
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function M(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != x(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != x(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == x(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var R = (M(j = {}, r.NORMAL, "0"), M(j, r.IN_HOUSE, "1"), M(j, r.SECRET, "2"), M(j, r.PRIVATE, "3"), j),
                D = function(e, t) {
                    var n = !!e,
                        r = !!t;
                    return T(Object.keys(A).map((function(a) {
                        var i;
                        return {
                            key: a,
                            value: R[a],
                            label: n ? e[a].name : A[a][w.a],
                            logName: r ? null === (i = t[a]) || void 0 === i ? void 0 : i.default : ""
                        }
                    })))
                },
                P = {
                    securityQueryOptions: D(),
                    keepingPeriod: 1
                },
                U = Object(o.createContext)(null),
                Q = function(e) {
                    var t = e.children,
                        n = C(Object(o.useState)(P), 2),
                        a = n[0],
                        i = n[1],
                        c = Object(E.e)().data,
                        s = c.region,
                        u = c.onServiceCodes || [],
                        m = !!(null == u ? void 0 : u.find((function(e) {
                            return e.includes("mail")
                        })));
                    return Object(o.useEffect)((function() {
                        Promise.all([m ? b.g.getMailSecurityLevel() : Promise.resolve({
                            data: {}
                        }), b.g.getArchiveConfig(b.a.MESSAGE, !1)]).then((function(e) {
                            var t = C(e, 2),
                                n = t[0].data,
                                a = n.securityLevelInfo,
                                c = n.securityLevelNames,
                                o = t[1].data,
                                l = D(a, c);
                            i({
                                securityQueryOptions: l.filter((function(e) {
                                    return e.key !== r.PRIVATE || "jp" !== s
                                })),
                                keepingPeriod: o.keepingPeriod
                            })
                        })).catch((function() {
                            i(P)
                        }))
                    }), []), l.a.createElement(U.Provider, {
                        value: a
                    }, t)
                },
                F = function() {
                    return Object(o.useContext)(U) || P
                };

            function q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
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
            var G, z, H = function(e, t) {
                    var n = q(Object(o.useState)({}), 2),
                        r = n[0],
                        a = n[1],
                        i = Object(E.e)().data.timezone,
                        c = function(e) {
                            var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                                    sendAudit: !1
                                },
                                r = n.sendAudit,
                                c = {
                                    startOffset: t * (e - 1) + 1,
                                    countLimit: t,
                                    currentPage: e,
                                    sendAudit: r
                                };
                            return b.g.getIssueList(c, i).then((function(e) {
                                a(e)
                            }))
                        };
                    return Object(o.useEffect)((function() {
                        c(e, {
                            sendAudit: !0
                        })
                    }), []), {
                        data: r,
                        reloadData: function(e) {
                            c(e)
                        }
                    }
                },
                V = n(140),
                Y = n(141),
                $ = n(1713),
                K = n(2053),
                J = n(1726),
                W = n(1740),
                X = n(220),
                Z = n(1698),
                ee = n(1964),
                te = n(1993),
                ne = n(1719),
                re = function(e, t, n) {
                    var r, a = e.issueType === b.e.MESSAGE,
                        i = a ? null === (r = e.messageSender) || void 0 === r ? void 0 : r.id : e.mailSender,
                        c = !a && e.isIncludingCC ? e.mailReceivers : void 0,
                        o = function() {
                            var t;
                            if (a) return "";
                            var r = n.find((function(t) {
                                return t.value === e.securityLevelQuery
                            }));
                            return null !== (t = null == r ? void 0 : r.logName) && void 0 !== t ? t : ""
                        }(),
                        l = a ? te.c : Number(e.securityLevelQuery),
                        s = a ? e.messageReceivers : e.isIncludingCC ? void 0 : e.mailReceivers,
                        u = a ? s : e.useUserList ? e.userList.map((function(e) {
                            return e.id
                        })) : void 0;
                    return {
                        issueName: e.issueName.trim(),
                        fromDate: V.DateTime.fromFormat(e.fromDate, te.a).toFormat(te.b),
                        fromQuery: i,
                        toQuery: c,
                        onlyToQuery: s,
                        searchSm: e.searchSm,
                        simpleQuery: e.simpleQuery.trim ? e.simpleQuery.trim() : e.simpleQuery,
                        toDate: V.DateTime.fromFormat(e.toDate, te.a).toFormat(te.b),
                        userIdList: u,
                        issueType: e.issueType,
                        issueSn: Number.isNaN(Number(t)) ? void 0 : t,
                        securityLevelQuery: l,
                        securityLevelName: o
                    }
                },
                ae = n(10);
            ! function(e) {
                e.ALL = "0", e.TITLE_AND_BODY = "1", e.TITLE = "2", e.BODY = "3", e.ATTACHMENT = "4"
            }(G || (G = {})),
            function(e) {
                e.ALL = "0", e.MESSAGE = "1", e.ATTACHMENT = "2"
            }(z || (z = {}));
            var ie = function(e, t) {
                    if (t === b.e.MAIL) switch (e) {
                        case G.ALL:
                            return ae.a.t("archive.register.search_all");
                        case G.TITLE_AND_BODY:
                            return ae.a.t("archive.register.search_title_content");
                        case G.TITLE:
                            return ae.a.t("archive.register.search_title");
                        case G.BODY:
                            return ae.a.t("archive.register.search_content");
                        case G.ATTACHMENT:
                            return ae.a.t("archive.register.search_attach");
                        default:
                            return ""
                    } else switch (e) {
                        case z.ALL:
                            return ae.a.t("archive.register.search_all");
                        case z.MESSAGE:
                            return ae.a.t("archive.message");
                        case z.ATTACHMENT:
                            return ae.a.t("archive.register.search_attach");
                        default:
                            return ""
                    }
                },
                ce = String.fromCharCode(31),
                oe = function(e) {
                    return e ? e.split(ce) : []
                },
                le = function(e) {
                    return {
                        id: "".concat(e.id),
                        label: "".concat(e.name, " ").concat(e.accountId).trim()
                    }
                },
                se = function(e) {
                    return {
                        fromDate: V.DateTime.fromFormat(e.fromDate, te.b).toFormat(te.a),
                        issueName: e.issueName,
                        searchSm: "".concat(e.searchSm),
                        simpleQuery: e.simpleQuery,
                        toDate: V.DateTime.fromFormat(e.toDate, te.b).toFormat(te.a),
                        isIncludingCC: !!e.toQuery,
                        mailSender: e.fromQuery,
                        mailReceivers: oe(e.toQuery || e.onlyToQuery || ""),
                        messageSender: e.messageSender && le(e.messageSender),
                        messageReceivers: e.messageReceivers ? oe(e.messageReceivers) : [],
                        useUserList: e.userIdList.length ? "Y" : "N",
                        userList: e.userInfoList || [],
                        issueType: "".concat(e.issueType),
                        issueAuthor: e.issueAuthor,
                        securityLevelQuery: "".concat(e.securityLevelQuery)
                    }
                },
                ue = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                };

            function me() {
                var e = this,
                    t = Object(v.a)().t,
                    n = function(n) {
                        return function(r) {
                            return ue(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a, i;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (n !== b.e.MAIL) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 3, b.g.getMailArchiveUseInfo(r);
                                        case 3:
                                            e.t0 = e.sent, e.next = 9;
                                            break;
                                        case 6:
                                            return e.next = 8, b.g.getMessageArchiveUseInfo(r);
                                        case 8:
                                            e.t0 = e.sent;
                                        case 9:
                                            if (a = e.t0, i = a.data, !Object.values(i).some((function(e) {
                                                    return "N" === e.archiveYn
                                                }))) {
                                                e.next = 15;
                                                break
                                            }
                                            return e.next = 15, Object(g.c)((function(e, n) {
                                                return {
                                                    type: "alert",
                                                    title: t("archive.register.invalid_member"),
                                                    onConfirm: n
                                                }
                                            }));
                                        case 15:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    };
                return {
                    checkMailArchiveUserInfo: n(b.e.MAIL),
                    checkMessageArchiveUserInfo: n(b.e.MESSAGE)
                }
            }

            function de(e) {
                return function(e) {
                    if (Array.isArray(e)) return fe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return fe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fe(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function fe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ve = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, i) {
                    function c(e) {
                        try {
                            l(r.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function o(e) {
                        try {
                            l(r.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, o)
                    }
                    l((r = r.apply(e, t || [])).next())
                }))
            };
            var be = function(e) {
                return e === b.b.DOMAIN || e === b.b.MEMBER
            };

            function he(e) {
                return (he = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ye(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != he(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != he(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == he(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var pe = n(2083),
                ge = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ee = function(e, t) {
                    return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                        var r, a, i, c;
                        return regeneratorRuntime.wrap((function(n) {
                            for (;;) switch (n.prev = n.next) {
                                case 0:
                                    return r = e.map((function(e) {
                                        return {
                                            id: e,
                                            type: "USER"
                                        }
                                    })), n.next = 3, Object(pe.a)({
                                        members: r,
                                        inDomain: !1,
                                        excludeResignedUser: !1
                                    });
                                case 3:
                                    return a = n.sent, i = a.members.map((function(e) {
                                        return "RESIGN" !== e.status || e.name ? e : Object.assign(Object.assign({}, e), {
                                            status: "RESIGN_PERMANENT",
                                            name: t
                                        })
                                    })).map((function(e) {
                                        var t = e.name,
                                            n = e.id,
                                            r = e.accountId,
                                            a = e.status;
                                        return {
                                            name: t,
                                            id: "".concat(n),
                                            email: r || "",
                                            status: a
                                        }
                                    })), c = e.map((function(e) {
                                        return i.find((function(t) {
                                            var n = t.id;
                                            return "".concat(n) === e
                                        }))
                                    })), n.abrupt("return", c);
                                case 7:
                                case "end":
                                    return n.stop()
                            }
                        }), n)
                    })))
                },
                _e = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ne = {
                    excludeAdditionalUser: !0,
                    excludeStatues: []
                },
                Se = function(e) {
                    var t = e.disabled,
                        n = e.validate,
                        r = e.onChange,
                        a = Object(v.a)().t,
                        i = me().checkMailArchiveUserInfo;
                    return l.a.createElement(ne.f, {
                        name: "userList",
                        placeholder: a("archive.policy.search_mmbr"),
                        params: Ne,
                        value: "",
                        onChange: function(e) {
                            var t = e.target,
                                c = t.name,
                                o = t.value;
                            return _e(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!c) {
                                                e.next = 6;
                                                break
                                            }
                                            if (n(o)) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.abrupt("return", Object(g.c)({
                                                type: "alert",
                                                title: a("archive.register.already_indcluded_member"),
                                                onConfirm: g.c.close
                                            }));
                                        case 3:
                                            return e.next = 5, i(o.accountId);
                                        case 5:
                                            r(o);
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        getValueFromItem: function(e) {
                            return e
                        },
                        getLabelFromItem: function() {
                            return ""
                        },
                        disabled: t
                    })
                },
                we = n(144);

            function Ie(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ae(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || je(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || je(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function je(e, t) {
                if (e) {
                    if ("string" == typeof e) return Ae(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ae(e, t) : void 0
                }
            }

            function Ae(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var xe = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Ce = function(e) {
                    var t = e.mailReceivers,
                        n = e.isIncludingCC,
                        r = e.mergeData,
                        a = Object(we.b)(),
                        i = Object(v.a)().t,
                        c = Oe(Object(o.useState)(""), 2),
                        s = c[0],
                        u = c[1];
                    return l.a.createElement("div", {
                        className: "settings"
                    }, l.a.createElement("div", {
                        className: "task"
                    }, l.a.createElement("div", {
                        className: "srch_member"
                    }, l.a.createElement("div", {
                        className: "task"
                    }, l.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        value: s,
                        onChange: function(e) {
                            var t = e.target;
                            u(t.value)
                        },
                        placeholder: i("archive.issue.receiver.mailadress")
                    }), l.a.createElement("button", {
                        type: "button",
                        onClick: function() {
                            return xe(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!t.includes(s)) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: i("audit.lbl.duplicatedAddress", {
                                                        n: s
                                                    }),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 3:
                                            if (!(t.length >= 10)) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 6, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: i("archive.issue.under10"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 6:
                                            r({
                                                mailReceivers: [s].concat(Ie(t))
                                            }), u("");
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !s.length
                    }, i("audit.btn.add")), l.a.createElement("span", {
                        className: "input_check"
                    }, l.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: a,
                        checked: n,
                        onChange: function() {
                            r({
                                isIncludingCC: !n
                            })
                        },
                        disabled: !t.length
                    }), l.a.createElement("label", {
                        htmlFor: a
                    }, i("archive.register.include_cc")))), l.a.createElement("ul", {
                        className: "member_list results"
                    }, t.map((function(e) {
                        return l.a.createElement("li", {
                            key: e,
                            className: "has_txt"
                        }, l.a.createElement("div", {
                            className: "infor"
                        }, e), l.a.createElement("button", {
                            type: "button",
                            className: "remove",
                            onClick: function() {
                                return n = e, void r({
                                    mailReceivers: t.filter((function(e) {
                                        return e !== n
                                    }))
                                });
                                var n
                            }
                        }, l.a.createElement("i", null, i("audit.btn.delete"))))
                    }))), l.a.createElement("button", {
                        type: "button",
                        className: "btn_all_del",
                        onClick: function() {
                            r({
                                mailReceivers: []
                            })
                        }
                    }, i("audit.btn.deleteAll")))))
                };

            function Te(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Le(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Le(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Le(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ke = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Me = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                Re = {
                    kinds: ["DOMAIN_USER"],
                    searchInTenant: !0,
                    excludeStatues: []
                },
                De = function(e) {
                    var t = e.inactive,
                        n = e.name,
                        r = e.getValueFromItem,
                        a = void 0 === r ? function(e) {
                            return e
                        } : r,
                        i = e.getLabelFromItem,
                        c = void 0 === i ? function(e) {
                            return "".concat(e.name, " ").concat(e.accountId).trim()
                        } : i,
                        s = e.onChange,
                        u = Me(e, ["inactive", "name", "getValueFromItem", "getLabelFromItem", "onChange"]),
                        d = Object(v.a)().t,
                        f = Te(Object(o.useState)(!1), 2),
                        b = f[0],
                        h = f[1],
                        y = Te(Object(o.useState)(0), 2),
                        p = y[0],
                        g = y[1],
                        E = me().checkMessageArchiveUserInfo;
                    return l.a.createElement("div", {
                        className: "srch_member"
                    }, l.a.createElement("div", {
                        className: m()("task", {
                            inactive: t,
                            is_typing: b
                        })
                    }, l.a.createElement(ne.c, Object.assign({
                        params: Re,
                        name: n,
                        getValueFromItem: a,
                        getLabelFromItem: c,
                        onChange: function(e) {
                            var t = e.target,
                                n = t.name,
                                r = t.value;
                            return ke(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (n) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            return e.next = 4, E(r.accountId).then((function() {
                                                return s(r)
                                            })).catch((function() {
                                                s(), g(p + 1)
                                            }));
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        onFocus: function() {
                            return h(!0)
                        },
                        onBlur: function() {
                            return h(!1)
                        },
                        readOnly: t,
                        removeLabelFlag: p,
                        placeholder: d("archive.policy.search_mmbr")
                    }, u)), t && l.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        name: n,
                        onClick: function() {
                            g(p + 1), s()
                        }
                    }, l.a.createElement("i", {
                        className: "blind"
                    }, d("archive.cancel")))))
                };

            function Pe(e) {
                return function(e) {
                    if (Array.isArray(e)) return Fe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Qe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ue(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || Qe(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Qe(e, t) {
                if (e) {
                    if ("string" == typeof e) return Fe(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Fe(e, t) : void 0
                }
            }

            function Fe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var qe = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Be = function(e) {
                    var t = e.initialUserInfoList,
                        n = e.mergeData,
                        r = Object(v.a)().t,
                        a = Ue(Object(o.useState)([]), 2),
                        i = a[0],
                        c = a[1],
                        s = function(e) {
                            c(e), n({
                                messageReceivers: e.map((function(e) {
                                    return e.id
                                }))
                            })
                        };
                    return Object(o.useEffect)((function() {
                        c(t)
                    }), [t]), l.a.createElement("div", {
                        className: "settings"
                    }, l.a.createElement(De, {
                        name: "messageReceivers",
                        inactive: !1,
                        value: "",
                        onChange: function(e) {
                            return qe(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, a, c;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (e) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 2:
                                            if (!i.find((function(t) {
                                                    return t.id === e.id
                                                }))) {
                                                t.next = 6;
                                                break
                                            }
                                            return t.next = 6, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: r("archive.register.already_indcluded_mmbr"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 6:
                                            if (!(i.length >= 10)) {
                                                t.next = 9;
                                                break
                                            }
                                            return t.next = 9, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: r("archive.issue.under10"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 9:
                                            n = e.id, a = e.email, c = e.name, s([{
                                                name: c,
                                                id: n,
                                                email: a
                                            }].concat(Pe(i)));
                                        case 11:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        getLabelFromItem: function() {
                            return ""
                        },
                        getValueFromItem: function(e) {
                            return Object.assign(Object.assign({}, e), {
                                id: "".concat(e.id)
                            })
                        }
                    }), l.a.createElement("div", {
                        className: "srch_member"
                    }, l.a.createElement("ul", {
                        className: "member_list results"
                    }, i.map((function(e) {
                        return l.a.createElement("li", {
                            className: "has_txt",
                            key: e.id
                        }, l.a.createElement("div", {
                            className: "infor"
                        }, l.a.createElement("div", {
                            className: "txt"
                        }, l.a.createElement("span", {
                            className: "email"
                        }, "".concat(e.name, " ").concat(e.email)))), l.a.createElement("button", {
                            type: "button",
                            className: "remove",
                            onClick: function() {
                                return t = e.id, n = i.filter((function(e) {
                                    return e.id !== t
                                })), void s(n);
                                var t, n
                            }
                        }, l.a.createElement("i", null, r("audit.btn.delete"))))
                    }))), l.a.createElement("button", {
                        type: "button",
                        className: "btn_all_del",
                        onClick: function() {
                            return s([])
                        }
                    }, r("audit.btn.deleteAll"))))
                };

            function Ge(e) {
                return (Ge = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ze(e) {
                return function(e) {
                    if (Array.isArray(e)) return $e(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Ye(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function He(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ge(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Ge(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ge(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Ve(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || Ye(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ye(e, t) {
                if (e) {
                    if ("string" == typeof e) return $e(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $e(e, t) : void 0
                }
            }

            function $e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Ke = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Je = function(e) {
                    var t, n = e.onSave,
                        r = void 0 === n ? f.a.noop : n,
                        a = Object(v.a)().t,
                        i = Object(_.g)(),
                        c = i.params.newOrIssueSn,
                        s = i.goToBack,
                        u = H(1, 1).data,
                        m = u.mailArchiveScope,
                        d = u.messageArchiveScope,
                        y = Object(E.e)().data.userIdNo,
                        p = F().securityQueryOptions,
                        N = Ve(Object(o.useState)({}), 2),
                        S = N[0],
                        w = N[1],
                        I = Ve(Object(o.useState)(!1), 2),
                        O = I[0],
                        j = I[1],
                        A = Ve(Object(o.useState)([]), 2),
                        x = A[0],
                        C = A[1],
                        T = Object(o.useRef)(),
                        L = function() {
                            var e = this,
                                t = Object(v.a)().t,
                                n = me(),
                                r = n.checkMailArchiveUserInfo,
                                a = n.checkMessageArchiveUserInfo;
                            return function(n) {
                                return ve(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var i, c, o, l, s, u, m;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (n.issueName.trim()) {
                                                    e.next = 3;
                                                    break
                                                }
                                                return e.next = 3, Object(g.c)((function(e, n) {
                                                    return {
                                                        type: "alert",
                                                        title: t("archive.register.issuename_desc"),
                                                        onConfirm: n
                                                    }
                                                }));
                                            case 3:
                                                if (o = function(e) {
                                                        var t;
                                                        return !(null === (t = n.resignedUserIds) || void 0 === t ? void 0 : t.includes("".concat(e)))
                                                    }, n.issueType !== b.e.MAIL || "Y" !== n.useUserList) {
                                                    e.next = 11;
                                                    break
                                                }
                                                if (n.userList.length) {
                                                    e.next = 8;
                                                    break
                                                }
                                                return e.next = 8, Object(g.c)((function(e, n) {
                                                    return {
                                                        type: "alert",
                                                        title: t("archive.register.invalid_memberList_desc"),
                                                        onConfirm: n
                                                    }
                                                }));
                                            case 8:
                                                return l = n.userList.map((function(e) {
                                                    return e.id
                                                })).filter(o).join(","), e.next = 11, r(l);
                                            case 11:
                                                if (s = (null === (i = n.simpleQuery) || void 0 === i ? void 0 : i.trim) ? n.simpleQuery.trim() : n.simpleQuery, u = n.mailSender || n.mailReceivers.length || "100" !== n.securityLevelQuery, s || (n.issueType !== b.e.MAIL || u) && (n.issueType !== b.e.MESSAGE || n.messageSender || n.messageReceivers.length)) {
                                                    e.next = 16;
                                                    break
                                                }
                                                return e.next = 16, Object(g.c)((function(e, n) {
                                                    return {
                                                        type: "alert",
                                                        title: t("archive.register.search_condition_desc"),
                                                        onConfirm: n
                                                    }
                                                }));
                                            case 16:
                                                if (n.issueType !== b.e.MESSAGE) {
                                                    e.next = 20;
                                                    break
                                                }
                                                return m = [null === (c = n.messageSender) || void 0 === c ? void 0 : c.id].concat(de(n.messageReceivers)).filter(o).join(","), e.next = 20, a(m);
                                            case 20:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }(),
                        k = function(e, t) {
                            return function(n) {
                                return t(Object.assign(Object.assign({}, e), n))
                            }
                        }(S, w),
                        M = "new" === c ? "NEW" : "EDIT",
                        R = "EDIT" === M,
                        D = function() {
                            if (!T.current) return !1;
                            var e = function() {
                                    return R ? ["resignedUserIds"] : S.issueType === b.e.MESSAGE || "N" === S.useUserList ? ["issueType", "useUserList", "userList"] : ["issueType"]
                                },
                                t = f.a.omit(T.current, e()),
                                n = f.a.omit(S, e());
                            return !f.a.isEqual(t, n)
                        },
                        P = Object(o.useMemo)((function() {
                            return D()
                        }), [T, S]);
                    if (Object(o.useEffect)((function() {
                            var e;
                            if (void 0 !== d)
                                if ("EDIT" === M) e = c, Ke(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var n, r, i, c, o, l, s;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.prev = 0, t.next = 3, b.g.getIssue(e);
                                            case 3:
                                                if (r = t.sent, i = r.data, c = [], i.issueType !== parseInt(b.e.MAIL, 10) || !i.userIdList.length) {
                                                    t.next = 11;
                                                    break
                                                }
                                                return t.next = 9, Promise.all(Object(X.a)(i.userIdList, 100).map((function(e) {
                                                    return Y.f.getUsersInfo({
                                                        userIds: e,
                                                        excludeResignedUser: !1
                                                    })
                                                }))).then((function(e) {
                                                    return Ve(e, 1)[0].reduce((function(e, t) {
                                                        return e.concat(t)
                                                    }), [])
                                                }));
                                            case 9:
                                                o = t.sent, i.userInfoList = i.userIdList.map((function(e) {
                                                    var t = o.find((function(t) {
                                                        var n = t.id;
                                                        return "".concat(n) === e
                                                    }));
                                                    return t || (c.push(e), {
                                                        id: e,
                                                        name: a("form.formlist.lbl.deletemember"),
                                                        i18nName: "",
                                                        accountId: ""
                                                    })
                                                }));
                                            case 11:
                                                if (i.issueType !== parseInt(b.e.MESSAGE, 10)) {
                                                    t.next = 23;
                                                    break
                                                }
                                                if (l = i.toQuery || i.onlyToQuery, !i.fromQuery) {
                                                    t.next = 19;
                                                    break
                                                }
                                                return t.next = 16, Y.f.getUserProfileInfo(i.fromQuery).catch((function() {
                                                    return c.push(i.fromQuery), {
                                                        data: {
                                                            id: i.fromQuery,
                                                            name: a("form.formlist.lbl.deletemember"),
                                                            accountId: ""
                                                        }
                                                    }
                                                }));
                                            case 16:
                                                t.t0 = t.sent, t.next = 20;
                                                break;
                                            case 19:
                                                t.t0 = {};
                                            case 20:
                                                s = t.t0, i.messageSender = null == s ? void 0 : s.data, i.messageReceivers = l;
                                            case 23:
                                                i.issueAuthor = y, T.current = se(i), (null === (n = T.current.messageReceivers) || void 0 === n ? void 0 : n.length) && Ee(T.current.messageReceivers, a("form.formlist.lbl.deletemember")).then((function(e) {
                                                    C(e), e.filter((function(e) {
                                                        return "RESIGN_PERMANENT" === e.status
                                                    })).forEach((function(e) {
                                                        var t = e.id;
                                                        return c.push(t)
                                                    }))
                                                })).catch(K.a), w(Object.assign(Object.assign({}, T.current), {
                                                    resignedUserIds: c
                                                })), t.next = 33;
                                                break;
                                            case 29:
                                                t.prev = 29, t.t1 = t.catch(0), j(!0), Object(g.c)({
                                                    type: "alert",
                                                    title: a("archive.no_result"),
                                                    onConfirm: g.c.close
                                                });
                                            case 33:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t, null, [
                                        [0, 29]
                                    ])
                                })));
                                else {
                                    var t = Object.assign(Object.assign({}, function() {
                                        var e, t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : b.b.NONE,
                                            n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : b.b.NONE,
                                            r = (ye(e = {}, b.e.MAIL, t), ye(e, b.e.MESSAGE, n), e),
                                            a = be(n) ? b.e.MESSAGE : b.e.MAIL,
                                            i = a === b.e.MESSAGE ? z.ALL : G.ALL,
                                            c = r[a] === b.b.DOMAIN ? "N" : "Y";
                                        return {
                                            fromDate: V.DateTime.local().minus({
                                                years: 1
                                            }).toFormat(W.b),
                                            issueName: "",
                                            searchSm: i,
                                            simpleQuery: "",
                                            toDate: V.DateTime.local().toFormat(W.b),
                                            isIncludingCC: !1,
                                            useUserList: c,
                                            userList: [],
                                            issueType: a,
                                            mailSender: "",
                                            mailReceivers: [],
                                            messageSender: void 0,
                                            messageReceivers: [],
                                            securityLevelQuery: "".concat(te.c)
                                        }
                                    }(m, d)), {
                                        issueAuthor: y
                                    });
                                    w(t), T.current = t
                                }
                        }), [d]), f.a.isEmpty(S)) return null;
                    var U = function(e) {
                            var t = e.target,
                                n = t.type,
                                r = t.name,
                                a = t.value,
                                i = t.checked;
                            if (r)
                                if ("searchSm" !== r || S.issueType !== b.e.MESSAGE || a !== z.MESSAGE) {
                                    if (!("simpleQuery" === r && Object(ee.a)(a) > 255)) {
                                        var c = ["checkbox"].includes(n);
                                        w(Object.assign(Object.assign({}, S), He({}, r, c ? i : a)))
                                    }
                                } else w((function(e) {
                                    return Object.assign(Object.assign({}, e), He({
                                        simpleQuery: (e.simpleQuery || "").slice(0, Math.min(100, e.simpleQuery.length))
                                    }, r, a))
                                }))
                        },
                        Q = function(e) {
                            var t = e.target.value,
                                n = t === b.e.MAIL ? G.ALL : z.ALL,
                                r = (t === b.e.MAIL ? m : d) === b.b.MEMBER ? "Y" : "N";
                            w(Object.assign(Object.assign({}, S), {
                                issueType: t,
                                useUserList: r,
                                searchSm: n
                            }))
                        },
                        q = function() {
                            var e = V.DateTime.fromFormat(S.toDate, W.b).diff(V.DateTime.fromFormat(S.fromDate, W.b), "days").toObject().days;
                            e && e < 0 && w(Object.assign(Object.assign({}, S), {
                                fromDate: S.toDate
                            }))
                        },
                        B = function(e) {
                            return function() {
                                var t = e ? S.userList.filter((function(t) {
                                    return t.id !== e
                                })) : [];
                                w(Object.assign(Object.assign({}, S), {
                                    userList: t
                                }))
                            }
                        };
                    return l.a.createElement(_.d, {
                        className: "archive",
                        title: a(R ? "archive.issue.update" : "archive.issue.register"),
                        supportsSmallView: !1,
                        task: l.a.createElement(l.a.Fragment, null, l.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: s
                        }, a("archive.cancel")), l.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            onClick: function() {
                                return Ke(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, h.b.checkSessionId();
                                            case 2:
                                                return e.next = 4, L(S);
                                            case 4:
                                                if (t = re(S, c, p), !R) {
                                                    e.next = 10;
                                                    break
                                                }
                                                return e.next = 8, b.g.editIssue(t);
                                            case 8:
                                                e.next = 12;
                                                break;
                                            case 10:
                                                return e.next = 12, b.g.addIssue(t);
                                            case 12:
                                                T.current = S, s(), r(M);
                                            case 15:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            },
                            disabled: O || !P
                        }, a("archive.save"))),
                        onLeave: function(e) {
                            return Ke(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!D()) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(Z.a)();
                                        case 3:
                                            e();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }, l.a.createElement("h4", {
                        className: "sub_title"
                    }, a("archive.issue.info")), l.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, l.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, l.a.createElement("label", {
                        htmlFor: "issueName"
                    }, a("archive.register.issue_title"))), l.a.createElement("div", {
                        className: "lw_td"
                    }, l.a.createElement("span", {
                        className: "input_box"
                    }, l.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        id: "issueName",
                        name: "issueName",
                        maxLength: 80,
                        value: S.issueName,
                        onChange: U
                    })))), l.a.createElement("div", {
                        className: "lw_tr"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, a("archive.register.issue_type")), l.a.createElement("div", {
                        className: "lw_td"
                    }, l.a.createElement("span", {
                        className: "input_radio"
                    }, l.a.createElement("input", {
                        type: "radio",
                        id: "radio2",
                        className: "lw_radio",
                        name: "issueType",
                        checked: S.issueType === b.e.MESSAGE,
                        value: b.e.MESSAGE,
                        onChange: Q,
                        disabled: R || !be(d)
                    }), l.a.createElement("label", {
                        htmlFor: "radio2"
                    }, a("archive.message"))), l.a.createElement("span", {
                        className: "input_radio"
                    }, l.a.createElement("input", {
                        type: "radio",
                        id: "radio1",
                        className: "lw_radio",
                        name: "issueType",
                        checked: S.issueType === b.e.MAIL,
                        value: b.e.MAIL,
                        onChange: Q,
                        disabled: R || !be(m)
                    }), l.a.createElement("label", {
                        htmlFor: "radio1"
                    }, a("archive.mail"))))), S.issueType === b.e.MAIL && l.a.createElement("div", {
                        className: "lw_tr"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, a("archive.register.target")), l.a.createElement("div", {
                        className: "lw_td"
                    }, l.a.createElement("span", {
                        className: "input_radio"
                    }, l.a.createElement("input", {
                        type: "radio",
                        id: "radio3",
                        className: "lw_radio",
                        name: "useUserList",
                        checked: "N" === S.useUserList,
                        value: "N",
                        onChange: U,
                        disabled: m === b.b.MEMBER
                    }), l.a.createElement("label", {
                        htmlFor: "radio3"
                    }, a("archive.register.all"))), l.a.createElement("span", {
                        className: "input_radio"
                    }, l.a.createElement("input", {
                        type: "radio",
                        id: "radio4",
                        className: "lw_radio",
                        name: "useUserList",
                        checked: "Y" === S.useUserList,
                        value: "Y",
                        onChange: U
                    }), l.a.createElement("label", {
                        htmlFor: "radio4"
                    }, a("archive.register.mmbr"))), "Y" === S.useUserList && l.a.createElement("div", {
                        className: "srch_member"
                    }, l.a.createElement(Se, {
                        disabled: !1,
                        validate: function(e) {
                            return !S.userList.some((function(t) {
                                return t.id === e.id
                            }))
                        },
                        onChange: function(e) {
                            return w(Object.assign(Object.assign({}, S), {
                                userList: [].concat(ze(S.userList), [e])
                            }))
                        }
                    }), l.a.createElement("ul", {
                        className: "member_list results"
                    }, S.userList.map((function(e) {
                        return l.a.createElement("li", {
                            key: e.id,
                            className: "has_txt"
                        }, l.a.createElement("div", {
                            className: "infor"
                        }, l.a.createElement("div", {
                            className: "name_box"
                        }, l.a.createElement("strong", {
                            className: "name"
                        }, e.name), l.a.createElement("span", {
                            lang: "en",
                            className: "lang"
                        }, e.i18nName)), l.a.createElement("div", {
                            className: "txt"
                        }, l.a.createElement("span", {
                            className: "email"
                        }, e.accountId))), l.a.createElement("button", {
                            type: "button",
                            className: "remove",
                            onClick: B(e.id)
                        }, l.a.createElement("i", null, a("audit.mon.layer.form.accessibility.unselectMmbr"))))
                    }))), l.a.createElement("button", {
                        type: "button",
                        className: "btn_all_del",
                        onClick: B()
                    }, a("archive.policy.delete_all")))))), l.a.createElement("h4", {
                        className: "sub_title"
                    }, a("archive.issue.search_keyword")), l.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, l.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, l.a.createElement("label", {
                        htmlFor: "sender"
                    }, a("archive.register.from"))), l.a.createElement("div", {
                        className: "lw_td"
                    }, S.issueType === b.e.MAIL ? l.a.createElement("span", {
                        className: "input_box"
                    }, l.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        name: "mailSender",
                        placeholder: a("archive.issue.receiver.mailadress"),
                        value: S.mailSender,
                        onChange: U
                    })) : l.a.createElement(De, {
                        inactive: !!S.messageSender,
                        name: "messageSender",
                        value: (null === (t = S.messageSender) || void 0 === t ? void 0 : t.label) || "",
                        onChange: function(e) {
                            w(Object.assign(Object.assign({}, S), {
                                messageSender: e && le(e)
                            }))
                        }
                    }))), l.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, l.a.createElement("label", {
                        htmlFor: "receiver"
                    }, a("archive.register.to"))), l.a.createElement("div", {
                        className: "lw_td"
                    }, S.issueType === b.e.MAIL ? l.a.createElement(Ce, {
                        mailReceivers: S.mailReceivers,
                        isIncludingCC: S.isIncludingCC,
                        mergeData: k
                    }) : l.a.createElement(Be, {
                        initialUserInfoList: x,
                        mergeData: k
                    }))), l.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, a("archive.register.content")), l.a.createElement("div", {
                        className: "lw_td"
                    }, S.issueType === b.e.MAIL && l.a.createElement($.c, {
                        name: "searchSm",
                        value: S.searchSm,
                        onChange: U,
                        options: Object.values(G).map((function(e) {
                            return {
                                label: ie(e, S.issueType),
                                value: e
                            }
                        }))
                    }), S.issueType === b.e.MESSAGE && l.a.createElement($.c, {
                        name: "searchSm",
                        value: S.searchSm,
                        onChange: U,
                        options: Object.values(z).map((function(e) {
                            return {
                                label: ie(e, S.issueType),
                                value: e
                            }
                        }))
                    }), l.a.createElement("span", {
                        className: "input_box"
                    }, l.a.createElement("label", {
                        htmlFor: "searchCont",
                        className: "blind"
                    }, a("archive.register.content")), l.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        id: "searchCont",
                        name: "simpleQuery",
                        maxLength: S.issueType === b.e.MESSAGE && S.searchSm === z.MESSAGE ? 100 : void 0,
                        value: S.simpleQuery,
                        onChange: U
                    })))), S.issueType === b.e.MAIL && l.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, a("archive.register.securityLevel.lbl")), l.a.createElement("div", {
                        className: "lw_td"
                    }, l.a.createElement($.c, {
                        name: "securityLevelQuery",
                        value: S.securityLevelQuery,
                        onChange: U,
                        options: [{
                            label: a("archive.register.securityLevel.notuse"),
                            value: "".concat(te.c)
                        }].concat(ze(p))
                    }))), l.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, l.a.createElement("label", {
                        htmlFor: "startDate"
                    }, a("archive.register.period"))), l.a.createElement("div", {
                        className: "lw_td"
                    }, l.a.createElement("span", {
                        className: "input_box cal"
                    }, l.a.createElement(J.b, {
                        name: "fromDate",
                        value: S.fromDate,
                        onChange: U,
                        onBlur: q,
                        containerClosestSelector: ".container",
                        readOnly: !0,
                        upward: !0
                    })), l.a.createElement("span", {
                        className: "hyphen"
                    }, " - "), l.a.createElement("span", {
                        className: "input_box cal"
                    }, l.a.createElement("label", {
                        htmlFor: "endDate",
                        className: "blind"
                    }, a("security.drivelinks.lbl.enddate")), l.a.createElement(J.b, {
                        name: "toDate",
                        value: S.toDate,
                        onChange: U,
                        onBlur: q,
                        containerClosestSelector: ".container",
                        readOnly: !0,
                        upward: !0
                    }))))), l.a.createElement("ul", {
                        className: "lw_note_list"
                    }, (null == S ? void 0 : S.issueType) === b.e.MAIL && l.a.createElement("li", null, l.a.createElement("em", null, a("archive.register.search_index_period"))), l.a.createElement("li", null, a("archive.register.desc2")), l.a.createElement("li", null, a("archive.register.desc3"))))
                },
                We = n(138),
                Xe = n.n(We),
                Ze = function(e, t, n) {
                    var r;
                    return Object.assign({
                        issueName: null == e ? void 0 : e.issueName,
                        fromDate: null == e ? void 0 : e.fromDate,
                        toDate: null == e ? void 0 : e.toDate,
                        simpleQuery: null == e ? void 0 : e.simpleQuery,
                        searchSm: null == e ? void 0 : e.searchSm,
                        fromQuery: null == e ? void 0 : e.fromQuery,
                        onlyToQuery: oe(null == e ? void 0 : e.onlyToQuery),
                        toQuery: oe(null == e ? void 0 : e.toQuery),
                        userIdList: null == e ? void 0 : e.userIdList,
                        securityLevelQuery: null !== (r = null == e ? void 0 : e.securityLevelQuery) && void 0 !== r ? r : te.c
                    }, n && {
                        startOffset: (n - 1) * t + 1
                    })
                },
                et = function(e, t) {
                    return e.userIdInfoMap[t.userId] ? e.userIdInfoMap[t.userId].name : ""
                },
                tt = function(e) {
                    return Object.assign(Object.assign({}, e), {
                        searchedMailList: e.searchedMailList.map((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                userName: et(e, t)
                            })
                        }))
                    })
                };

            function nt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return rt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? rt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function rt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function at(e) {
                return Object(d.unescape)(e.replace(/<.*>*<\/.*>/gm, ""))
            }

            function it(e) {
                return Object(d.unescape)(e.replace(/<[^>]*>?/gm, ""))
            }
            var ct = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                ot = function(e) {
                    var t = e.titleInputRef,
                        n = e.issueName,
                        r = Object(v.a)().t,
                        a = n ? "".concat(n, "_").concat(V.DateTime.local().toFormat("yyyyMMdd.HHmm")) : "",
                        i = !1;
                    return function(e, n) {
                        Object(g.c)({
                            title: r("archive.down.download_delete_desc"),
                            description: r("archive.down.download_delete_desc2"),
                            onCancel: g.c.close,
                            onConfirm: function() {
                                return ct(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                    var c;
                                    return regeneratorRuntime.wrap((function(a) {
                                        for (;;) switch (a.prev = a.next) {
                                            case 0:
                                                if (a.prev = 0, null === (c = null == t ? void 0 : t.current) || void 0 === c ? void 0 : c.value.trim()) {
                                                    a.next = 3;
                                                    break
                                                }
                                                return a.abrupt("return", Object(g.c)({
                                                    title: r("archive.down.insert_title"),
                                                    onConfirm: e
                                                }));
                                            case 3:
                                                if (!i) {
                                                    a.next = 5;
                                                    break
                                                }
                                                return a.abrupt("return");
                                            case 5:
                                                return i = !0, a.next = 8, n();
                                            case 8:
                                                return a.prev = 8, i = !1, a.finish(8);
                                            case 11:
                                            case "end":
                                                return a.stop()
                                        }
                                    }), a, null, [
                                        [0, , 8, 11]
                                    ])
                                })))
                            },
                            children: l.a.createElement("div", {
                                className: "download_filename"
                            }, l.a.createElement("label", {
                                htmlFor: "fileName"
                            }, r("archive.down.download_name")), l.a.createElement("input", {
                                ref: t,
                                type: "text",
                                id: "fileName",
                                className: "lw_input",
                                placeholder: r("archive.down.insert_title"),
                                defaultValue: a,
                                maxLength: 50
                            }))
                        })
                    }
                },
                lt = n(1694);

            function st(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ut(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ut(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ut(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var mt = function(e) {
                    var t = e.name,
                        n = e.email;
                    return "".concat(Object(d.unescape)(t), "<").concat(n, ">")
                },
                dt = function(e) {
                    var t, n = e.mailContentQuery,
                        r = e.setMailContentQuery,
                        a = Object(v.a)().t,
                        i = st(Object(o.useState)(), 2),
                        c = i[0],
                        u = i[1],
                        f = st(Object(o.useState)(!0), 2),
                        h = f[0],
                        y = f[1];
                    Object(o.useEffect)((function() {
                        b.g.readMail(n).then((function(e) {
                            var t = e.data;
                            u(Object.assign(Object.assign({}, t.mailInfo), {
                                attachList: t.attachList,
                                textBody: t.textBody
                            }))
                        })).catch((function() {
                            r(null), Object(g.c)({
                                title: a("org.alert.error.unknown.tit"),
                                onConfirm: g.c.close
                            })
                        }))
                    }), []);
                    var p, E, _, N, S = function() {
                        Object(g.c)({
                            title: a("archive.read.file_desc"),
                            onConfirm: g.c.close
                        })
                    };
                    return c ? l.a.createElement(lt.a, null, l.a.createElement("div", {
                        className: "ly_common ly_page ly_fadein ly_mail_read"
                    }, l.a.createElement("h3", {
                        className: "tit"
                    }), l.a.createElement("p", {
                        className: "desc"
                    }, "* ", a("archive.read.notice_desc")), l.a.createElement("div", {
                        className: "scroller"
                    }, l.a.createElement("div", {
                        className: "mail_header"
                    }, l.a.createElement("h4", {
                        className: "mail_name",
                        dangerouslySetInnerHTML: {
                            __html: c.subject ? c.subject : "(".concat(a("archive.no_title"), ")")
                        }
                    }), l.a.createElement("span", {
                        className: "date"
                    }, (E = (p = c).receivedTime, _ = p.sentTime, N = E || _, V.DateTime.fromMillis(1e3 * N).toFormat("yyyy-LL-dd (ccc) HH:mm", {
                        locale: w.a.split("_")[0]
                    }))), c.from && l.a.createElement("div", {
                        className: "address_box"
                    }, l.a.createElement("span", {
                        className: "address_title"
                    }, a("archive.read.from")), mt(c.from)), c.toList && l.a.createElement("div", {
                        className: "address_box"
                    }, l.a.createElement("span", {
                        className: "address_title"
                    }, a("archive.read.to")), l.a.createElement("div", {
                        className: "address"
                    }, c.toList.map((function(e, t) {
                        return l.a.createElement("span", {
                            className: "item",
                            key: t
                        }, mt(e))
                    })))), c.ccList && l.a.createElement("div", {
                        className: "address_box"
                    }, l.a.createElement("span", {
                        className: "address_title"
                    }, a("archive.read.cc")), l.a.createElement("div", {
                        className: "address"
                    }, c.ccList.map((function(e, t) {
                        return l.a.createElement("span", {
                            className: "item",
                            key: t
                        }, mt(e))
                    })))), c.bccList && l.a.createElement("div", {
                        className: "address_box"
                    }, l.a.createElement("span", {
                        className: "address_title"
                    }, a("archive.read.bcc")), l.a.createElement("div", {
                        className: "address"
                    }, c.bccList.map((function(e, t) {
                        return l.a.createElement("span", {
                            className: "item",
                            key: t
                        }, mt(e))
                    }))))), l.a.createElement("div", {
                        className: "mail_contents_cover"
                    }, c.attachList.attachCount > 0 && l.a.createElement("div", {
                        className: "lw_file_attach_view"
                    }, l.a.createElement("div", {
                        className: "file_infor"
                    }, l.a.createElement("div", {
                        className: "file_tit"
                    }, l.a.createElement("button", {
                        type: "button",
                        className: m()("btn_fold_attach", {
                            close: !h
                        }),
                        onClick: function() {
                            return y(!h)
                        }
                    }), a("archive.read.general_attach"), "  ", l.a.createElement("em", null, c.attachList.attachCount), a("archive.read.num"), l.a.createElement("span", {
                        className: "file_size"
                    }, c.attachList.attachsizeAll))), h && l.a.createElement("div", {
                        className: "file_wrap"
                    }, l.a.createElement("ul", {
                        className: "file_list"
                    }, null === (t = c.attachList.attachInfo) || void 0 === t ? void 0 : t.map((function(e, t) {
                        return l.a.createElement("li", {
                            key: t
                        }, l.a.createElement("span", {
                            className: "file_name"
                        }, l.a.createElement("i", {
                            className: "lw_file lw_file_".concat((n = e.filename, n.substring(n.lastIndexOf(".") + 1)))
                        }), l.a.createElement(s.b, {
                            className: "file_name_txt",
                            onClick: S
                        }, function(e) {
                            return Object(d.unescape)(e).replace(/&#61;/g, "=")
                        }(e.filename))), l.a.createElement("span", {
                            className: "file_size"
                        }, e.humanReadSize));
                        var n
                    }))))), l.a.createElement("div", {
                        className: "mail_contents",
                        dangerouslySetInnerHTML: {
                            __html: c.textBody
                        }
                    }))), l.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return r(null)
                        }
                    }, a("common.close")))) : null
                };

            function ft(e) {
                return function(e) {
                    if (Array.isArray(e)) return vt(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return vt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? vt(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function vt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var bt = function() {
                var e = Object(S.e)(),
                    t = e.names,
                    n = e.selection,
                    r = e.onChangeSelection,
                    a = !f.a.isEmpty(t) && 0 === f.a.difference(t, n).length;
                return l.a.createElement(S.a, {
                    label: "checkboxAll",
                    checked: a,
                    onChange: function() {
                        r(a ? f.a.difference(n, t) : [].concat(ft(n), ft(f.a.difference(t, n))))
                    }
                })
            };

            function ht(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return yt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? yt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function yt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var pt = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                gt = function() {
                    var e, t = Object(v.a)().t,
                        n = Object(_.g)(),
                        r = n.state,
                        a = n.params,
                        i = n.goToBack,
                        c = Object(E.e)(),
                        u = c.data.domainId,
                        m = c.ui.view === E.d.SMALL,
                        d = Object(o.useRef)(null),
                        f = ht(Object(o.useState)({}), 2),
                        y = f[0],
                        p = f[1],
                        w = ht(Object(o.useState)(null), 2),
                        I = w[0],
                        O = w[1],
                        j = ht(Object(o.useState)(0), 2),
                        A = j[0],
                        x = j[1],
                        C = ht(Object(o.useState)([]), 2),
                        T = C[0],
                        L = C[1],
                        k = function() {
                            var e = nt(Object(o.useState)(), 2),
                                t = e[0],
                                n = e[1];
                            return {
                                data: t,
                                reloadData: function(e, t, r) {
                                    b.g.searchMail(Ze(e, t, r)).then((function(e) {
                                        var t = e.data;
                                        n(tt(t))
                                    }))
                                }
                            }
                        }(),
                        M = k.data,
                        R = k.reloadData,
                        D = M && M.totalCount > 0,
                        P = function(e) {
                            return pt(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var r, a, c, o, l;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            if (a = function() {
                                                    p(e), x(1)
                                                }, c = function() {
                                                    return Object(g.c)({
                                                        title: t("archive.register.invalid_mmbr_mail"),
                                                        onConfirm: function() {
                                                            i(), g.c.close()
                                                        }
                                                    })
                                                }, null === (r = null == e ? void 0 : e.userIdList) || void 0 === r ? void 0 : r.length) {
                                                n.next = 4;
                                                break
                                            }
                                            return n.abrupt("return", a());
                                        case 4:
                                            return n.next = 6, b.g.getArchiveUsers(b.a.MAIL);
                                        case 6:
                                            if ((o = n.sent).length) {
                                                n.next = 9;
                                                break
                                            }
                                            return n.abrupt("return", a());
                                        case 9:
                                            l = o.map((function(e) {
                                                return e.userIdNo
                                            })), e.userIdList.find((function(e) {
                                                return !l.includes(e)
                                            })) ? c() : a();
                                        case 12:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        },
                        U = function(e) {
                            return Object(g.c)({
                                title: e,
                                onConfirm: g.c.close
                            })
                        },
                        Q = ot({
                            titleInputRef: d,
                            issueName: (null == y ? void 0 : y.issueName) || ""
                        }),
                        F = function() {
                            var e, n, a = null !== (n = null === (e = d.current) || void 0 === e ? void 0 : e.value) && void 0 !== n ? n : "",
                                i = T;
                            return b.g.requestMailDownload({
                                title: a,
                                userIdMailSnList: i,
                                issueName: null == r ? void 0 : r.issueName
                            }).then((function() {
                                U(t("audit.layer.downloadRequested"))
                            })).catch(K.a)
                        },
                        q = function() {
                            var e, n, a = Object.assign(Object.assign({}, Ze(r, 10)), {
                                domainId: u,
                                title: null !== (n = null === (e = d.current) || void 0 === e ? void 0 : e.value) && void 0 !== n ? n : ""
                            });
                            return b.g.requestMailDownloadAll(a).then((function() {
                                return U(t("audit.layer.downloadRequested"))
                            })).catch(K.a)
                        };
                    return Object(o.useEffect)((function() {
                        ! function() {
                            if (r) P(r);
                            else {
                                var e = a.issueSn;
                                b.g.getIssue(e).then((function(e) {
                                    var t = e.data;
                                    P(t)
                                }))
                            }
                        }()
                    }), []), Object(o.useEffect)((function() {
                        A > 0 && R(y, 10, A);
                        var e = document.querySelectorAll(m ? ".contents" : ".container");
                        e.length && Array.from(e).forEach((function(e) {
                            e.scrollTop = 0
                        }))
                    }), [A]), l.a.createElement(_.d, {
                        className: "archive",
                        title: t("archive.mail_search_result"),
                        titleTask: l.a.createElement(l.a.Fragment, null, l.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function e() {
                                return pt(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                    return regeneratorRuntime.wrap((function(n) {
                                        for (;;) switch (n.prev = n.next) {
                                            case 0:
                                                return n.next = 2, h.b.checkSessionId();
                                            case 2:
                                                if (0 !== T.length) {
                                                    n.next = 4;
                                                    break
                                                }
                                                return n.abrupt("return", U(t("archive.issue.check_desc")));
                                            case 4:
                                                Q(e, F);
                                            case 5:
                                            case "end":
                                                return n.stop()
                                        }
                                    }), n)
                                })))
                            },
                            disabled: !D
                        }, t("archive.search.down_request")), l.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function e() {
                                return pt(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var n;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, h.b.checkSessionId();
                                            case 2:
                                                if (0 !== (null === (n = null == M ? void 0 : M.searchedMailList) || void 0 === n ? void 0 : n.length)) {
                                                    t.next = 4;
                                                    break
                                                }
                                                return t.abrupt("return");
                                            case 4:
                                                Q(e, q);
                                            case 5:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            },
                            disabled: !D
                        }, t("archive.search.down_request_all")))
                    }, l.a.createElement("div", {
                        className: "tb_wrap"
                    }, l.a.createElement("div", {
                        className: "tb_info_area"
                    }, l.a.createElement("p", {
                        className: "txt"
                    }, t("archive.down.result_desc", {
                        n: ""
                    }), " ", l.a.createElement("em", null, null == M ? void 0 : M.totalCount))), l.a.createElement(S.d, {
                        selection: T,
                        onChangeSelection: L
                    }, l.a.createElement("div", {
                        className: "lw_table tb_cols_multihead_head"
                    }, l.a.createElement("div", {
                        className: "lw_tr thead"
                    }, l.a.createElement("div", {
                        className: "lw_th chk"
                    }, l.a.createElement(bt, null)), l.a.createElement("div", {
                        className: "lw_th"
                    }, t("archive.search.mail_title_content")), l.a.createElement("div", {
                        className: "lw_th owner"
                    }, t("archive.search.owner")), l.a.createElement("div", {
                        className: "lw_th time"
                    }, t("archive.search.receive_send_time")), l.a.createElement("div", {
                        className: "lw_th attach"
                    }, t("archive.search.attach")))), D && l.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, l.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, null === (e = null == M ? void 0 : M.searchedMailList) || void 0 === e ? void 0 : e.map((function(e) {
                        var n = e.body,
                            a = e.subject,
                            i = e.hasAttach,
                            c = e.receivedAt,
                            o = e.mailSn,
                            u = e.userId,
                            d = e.userName;
                        return l.a.createElement("div", {
                            className: "lw_tr",
                            key: "".concat(o, "_").concat(u)
                        }, l.a.createElement("div", {
                            className: "lw_td chk"
                        }, l.a.createElement(S.b, {
                            name: "".concat(u, ",").concat(o)
                        })), l.a.createElement("div", {
                            className: "lw_td"
                        }, l.a.createElement(s.b, {
                            className: "tit",
                            onClick: function() {
                                return pt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, h.b.checkSessionId();
                                            case 2:
                                                m || O({
                                                    userId: u,
                                                    mailSn: o,
                                                    issueName: null == r ? void 0 : r.issueName,
                                                    owner: d,
                                                    subject: at(it(a)),
                                                    receivedAt: c
                                                });
                                            case 3:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, l.a.createElement("strong", {
                            dangerouslySetInnerHTML: {
                                __html: Xe.a.sanitize(a) || "(".concat(t("archive.no_title"), ")")
                            }
                        })), l.a.createElement("p", {
                            className: "cont",
                            dangerouslySetInnerHTML: {
                                __html: Xe.a.sanitize(n)
                            }
                        })), l.a.createElement("div", {
                            className: "lw_td owner",
                            title: t("archive.search.owner")
                        }, l.a.createElement("span", {
                            className: "name"
                        }, d || t("form.formlist.lbl.deletemember"))), l.a.createElement("div", {
                            className: "lw_td time",
                            title: t("archive.search.receive_send_time")
                        }, V.DateTime.fromSeconds(c).toFormat(W.a)), l.a.createElement("div", {
                            className: "lw_td attach"
                        }, i > 0 && l.a.createElement("i", {
                            className: "ico_attach"
                        }, t("archive.search.attach_file"))))
                    })))))), !D && l.a.createElement(s.h, {
                        icon: "search",
                        desc: t("audit.list.no_search_result")
                    }), M && M.totalCount > 0 && l.a.createElement(N.c, {
                        itemTotal: null == M ? void 0 : M.totalCount,
                        itemMaxCountPerPage: 10,
                        page: A,
                        onChangePage: x
                    }), I && l.a.createElement(dt, {
                        mailContentQuery: I,
                        setMailContentQuery: O
                    }))
                },
                Et = n(31),
                _t = function(e, t) {
                    var n, r, a = e.messageId,
                        i = void 0 === a ? "" : a,
                        c = null === (n = null == t ? void 0 : t.result) || void 0 === n ? void 0 : n.map((function(e) {
                            return e.messageId
                        })),
                        o = c.indexOf(i),
                        l = c[o + 20] || null,
                        s = null === (r = null == t ? void 0 : t.result) || void 0 === r ? void 0 : r.slice(o, o + 20),
                        u = 0 === o ? "" : c[0],
                        m = c.slice(-1).pop();
                    return l = (null == e ? void 0 : e.nextMessageId) || l, u = e.prevMessageId || u, l || (l = c[c.length - 1]), o === c.length - 1 && (l = ""), (null == e ? void 0 : e.nextMessageId) && (null == e ? void 0 : e.prevLastMessageId) !== (null == e ? void 0 : e.nextMessageId) && (s = s.filter((function(t) {
                        var n = t.messageId;
                        return Number(n) < Number(e.nextMessageId)
                    }))), 1 === s.length && e.prevLastMessageId === e.messageId && (s = []), {
                        issueName: (null == e ? void 0 : e.issueName) || "",
                        result: s,
                        prevMessageId: u,
                        nextMessageId: l,
                        totalCount: null == t ? void 0 : t.totalCount,
                        prevLastMessageId: m,
                        prevPageSize: o < 20 ? o : "",
                        nextSize: 21,
                        prevTargetSize: e.nextSize,
                        prevSize: 20,
                        isNoirPaging: !1
                    }
                },
                Nt = function(e) {
                    var t = e.setIssueQuery,
                        n = e.params,
                        r = e.defaultChatRoomParams,
                        a = n.queryId;
                    if (a.includes("R")) t({
                        onlyToQuery: a.replace("R", "")
                    });
                    else if (a.includes("S")) t({
                        fromQuery: a.replace("S", "")
                    });
                    else if (a.includes(":")) {
                        var i = a.split(":"),
                            c = Object.assign(Object.assign({}, r), {
                                roomId: i[0],
                                messageId: n.page
                            });
                        t(c)
                    } else b.g.getIssue(a).then((function(e) {
                        var n = e.data;
                        return t(n)
                    }))
                },
                St = function(e) {
                    return e === b.f.LINE
                },
                wt = function(e) {
                    return e === b.f.EXTERNAL
                },
                It = [b.f.LINE, b.f.BOT, b.f.EXTERNAL],
                Ot = function(e) {
                    return !It.includes(e)
                },
                jt = [b.f.LINE, b.f.EXTERNAL],
                At = function(e) {
                    return jt.includes(e)
                };

            function xt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || Tt(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ct(e) {
                return function(e) {
                    if (Array.isArray(e)) return Lt(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Tt(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Tt(e, t) {
                if (e) {
                    if ("string" == typeof e) return Lt(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Lt(e, t) : void 0
                }
            }

            function Lt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var kt = function(e) {
                    return "string" == typeof e ? e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;") : ""
                },
                Mt = function(e) {
                    return new RegExp(e.replace(/[[\]\\?*()+.$^|%@]/gi, (function(e) {
                        return "\\".concat(e)
                    })), "gi")
                },
                Rt = function(e, t) {
                    var n = kt(t);
                    if (e) {
                        var r = Mt(e),
                            a = n.match(r);
                        a && a.reduce((function(e, t) {
                            return e.includes(t) ? e : [].concat(Ct(e), [t])
                        }), []).forEach((function(e) {
                            var t = Mt(e);
                            n = n.replace(t, "<strong>".concat(kt(e), "</strong>"))
                        }))
                    }
                    return n
                },
                Dt = function(e) {
                    return St(e) ? '<i class="ico_line">LINE</i>' : wt(e) ? '<i class="ico_works">LINE WORKS</i>' : function(e) {
                        return [b.f.INTERNAL_LINE_OA, b.f.EXTERNAL_LINE_OA, b.f.INTERNAL_MAIL, b.f.EXTERNAL_MAIL].includes(e)
                    }(e) ? '<i class="ico_mail_cxtalk">CXTALK</i>' : function(e) {
                        return e === b.f.GUEST
                    }(e) ? "[GUEST]" : ""
                },
                Pt = function(e) {
                    var t = e.receiverType,
                        n = e.senderType,
                        r = e.senderName,
                        a = e.receiverName,
                        i = r || a || "";
                    return "".concat(Dt(t || n || "")).concat(kt(i))
                },
                Ut = function(e) {
                    var t = xt(e, 1)[0],
                        n = e.find((function(e) {
                            var t = e.receiverType;
                            return St(t)
                        })),
                        r = e.find((function(e) {
                            var t = e.receiverType;
                            return wt(t)
                        }));
                    return n || r || t
                },
                Qt = function(e) {
                    var t = e.receiverCount,
                        n = e.roomName,
                        r = e.receiverInfoList,
                        a = e.hashKey,
                        i = e.sender,
                        c = Ut(r),
                        o = c.receiverName,
                        l = c.receiverType,
                        s = Dt(l) || Dt(i.senderType);
                    if (n) return "".concat(s).concat(kt(n));
                    if (t > 1) {
                        var u = a && t <= 500 ? r.length : t;
                        return s + ae.a.t("archive.search.message_receivername", {
                            n1: o,
                            n2: u - 1
                        })
                    }
                    return Ft({
                        sender: i,
                        receiverInfoList: r
                    }) ? "-" : Pt(c)
                },
                Ft = function(e) {
                    var t = e.sender,
                        n = e.receiverInfoList;
                    return 1 === (null == n ? void 0 : n.length) && t.senderId === n[0].receiverId
                },
                qt = function(e, t) {
                    var n;
                    return {
                        result: null === (n = e.data) || void 0 === n ? void 0 : n.map((function(e) {
                            return Object.assign(Object.assign({}, e), {
                                sender: Object.assign(Object.assign({}, e.sender), {
                                    senderName: "".concat(Pt(e.sender))
                                }),
                                message: Rt(t, e.message),
                                receiverTitle: Qt(e),
                                chatroomTitle: (n = e, r = n.sender, a = n.receiverInfoList, i = n.receiverCount, c = n.hashKey, o = Ut(a), l = c && i <= 500 ? a.length : i, i > 1 ? Dt(null == o ? void 0 : o.receiverType) + ae.a.t("archive.search.message_receivername", {
                                    n1: null == o ? void 0 : o.receiverName,
                                    n2: l - 1
                                }) : Ft({
                                    sender: r,
                                    receiverInfoList: a
                                }) ? "-" : Pt(o)),
                                isSelf: Ft(e)
                            });
                            var n, r, a, i, c, o, l
                        })),
                        totalCount: e.total,
                        nextOffset: e.nextOffset,
                        isSearchOver: e.isSearchOver,
                        isNoirPaging: "string" == typeof e.nextOffset
                    }
                },
                Bt = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Gt = function(e) {
                    var t = e.setIsInit,
                        n = e.dialog,
                        r = e.issueQuery,
                        a = e.goToBack;
                    return Bt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var i, c, o, l;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, b.g.getArchiveUsers(b.a.MESSAGE);
                                case 2:
                                    if (null == (i = e.sent) ? void 0 : i.length) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.abrupt("return", t(!1));
                                case 5:
                                    if (c = null == r ? void 0 : r.fromQuery, o = oe((null == r ? void 0 : r.onlyToQuery) || ""), l = null == i ? void 0 : i.map((function(e) {
                                            return e.userIdNo
                                        })), !(c && !l.includes(c) || o.length && Object(d.difference)(o, l).length)) {
                                        e.next = 10;
                                        break
                                    }
                                    return e.abrupt("return", n({
                                        title: ae.a.t("archive.register.invalid_mmbr_message"),
                                        onConfirm: function() {
                                            a(), n.close()
                                        }
                                    }));
                                case 10:
                                    return e.abrupt("return", t(!1));
                                case 11:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                },
                zt = n(85),
                Ht = n.n(zt),
                Vt = n(1717),
                Yt = n(6),
                $t = function(e, t) {
                    return t.map((function(t) {
                        var n = e.find((function(e) {
                            return e.accountId === t.receiverEmail
                        }));
                        return Object.assign(Object.assign({}, t), {
                            receiverName: (null == n ? void 0 : n.name) || t.receiverName,
                            orgUnitName: null == n ? void 0 : n.orgUnitName,
                            positionName: null == n ? void 0 : n.positionName
                        })
                    }))
                },
                Kt = function(e) {
                    var t = e.hashKey,
                        n = e.receiverCount,
                        r = e.receiverInfoList;
                    return t && !n ? ae.a.t("audit.lbl.countBig", {
                        n: r.length
                    }) : n || (null == r ? void 0 : r.length)
                };

            function Jt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Wt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Wt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Wt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Xt = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                Zt = Yt.a.AUDIT_URL,
                en = "".concat(Zt, "/audit/watch/monitoring/api/message/receiverInfoList"),
                tn = function(e) {
                    var t, n = e.chatRoomInfo,
                        r = e.setChatRoomInfo,
                        a = e.isSmallView,
                        i = Object(v.a)().t,
                        c = Jt(Object(o.useState)(null), 2),
                        u = c[0],
                        m = c[1],
                        d = (null === (t = null == n ? void 0 : n.receiverInfoList) || void 0 === t ? void 0 : t.map((function(e) {
                            return e.receiverId
                        }))) || [],
                        f = Object(Vt.b)({
                            href: "".concat(en).concat(a ? "#w_download" : "")
                        });
                    Object(o.useEffect)((function() {
                        if (null == n ? void 0 : n.receiverInfoList) return (null == n ? void 0 : n.isExternal) ? m(n.receiverInfoList) : void Promise.all(Object(X.a)(d, 100).map((function(e) {
                            return Y.f.getUsersInfo({
                                userIds: e,
                                excludeResignedUser: !1,
                                searchOnlyDomain: !1
                            })
                        }))).then((function(e) {
                            return Jt(e, 1)[0].reduce((function(e, t) {
                                return e.concat(t)
                            }), [])
                        })).then((function(e) {
                            m($t(e, n.receiverInfoList))
                        }))
                    }), [null == n ? void 0 : n.receiverInfoList]);
                    var y = Object(p.e)((function() {
                        return l.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return y.close()
                            }
                        }, i("common.close"))
                    }));
                    return u && l.a.createElement(lt.a, null, l.a.createElement("div", {
                        className: "ly_common ly_receiver_list ly_page"
                    }, l.a.createElement("h3", {
                        className: "tit"
                    }, i("archive.receivers.header")), "" !== (null == n ? void 0 : n.hashKey) && l.a.createElement("div", {
                        className: "btn_box"
                    }, l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return Xt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, h.b.checkSessionId();
                                        case 2:
                                            f({
                                                method: "get",
                                                headers: {
                                                    accept: "application/vnd.ms-excel,text/csv;"
                                                },
                                                responseType: "blob",
                                                params: {
                                                    hashKey: null == n ? void 0 : n.hashKey,
                                                    senderId: null == n ? void 0 : n.senderId
                                                },
                                                paramsSerializer: function(e) {
                                                    return Ht.a.stringify(e)
                                                }
                                            });
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, i("common.receiverList.downloadAll"))), l.a.createElement("div", {
                        className: "scroller"
                    }, l.a.createElement("div", {
                        className: "cont"
                    }, l.a.createElement("div", {
                        className: "tb_info"
                    }, l.a.createElement("span", {
                        className: "txt",
                        dangerouslySetInnerHTML: {
                            __html: i("archive.receivers.result_desc", {
                                n: "<em>".concat((null == n ? void 0 : n.hashKey) ? Kt(n) : u.length, "</em>")
                            })
                        }
                    })), l.a.createElement("div", {
                        className: "lw_table tb_cols_line"
                    }, l.a.createElement("div", {
                        className: "lw_tr thead"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, i("archive.receivers.to")), l.a.createElement("div", {
                        className: "lw_th team"
                    }, i("archive.receivers.title"))), l.a.createElement("div", {
                        className: "tbody"
                    }, u.map((function(e, t) {
                        return l.a.createElement("div", {
                            className: "lw_tr",
                            key: t
                        }, (null == n ? void 0 : n.isExternal) || e.receiverType === b.f.BOT ? l.a.createElement("div", {
                            className: "lw_td",
                            dangerouslySetInnerHTML: {
                                __html: Pt(e)
                            }
                        }) : l.a.createElement("div", {
                            className: "lw_td"
                        }, l.a.createElement(s.b, {
                            className: "name",
                            onClick: function() {
                                return !a && (t = e.receiverId, y.open({
                                    id: t
                                }));
                                var t
                            }
                        }, e.receiverName)), l.a.createElement("div", {
                            className: "lw_td team"
                        }, (i = (r = e).orgUnitName, c = r.positionName, i && c ? "".concat(i, " / ").concat(c) : i || c)));
                        var r, i, c
                    })))))), l.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            r(null), m(null)
                        }
                    }, i("archive.close"))))
                };

            function nn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return rn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? rn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function rn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var an = function(e) {
                    var t = e.data,
                        n = e.roomId,
                        r = e.handleSearchChatRoomContent,
                        a = Object(v.a)().t,
                        i = t.prevMessageId,
                        c = t.nextMessageId,
                        u = nn(Object(o.useState)(!0), 2),
                        d = u[0],
                        f = u[1];
                    Object(o.useEffect)((function() {
                        f(!0)
                    }), [i, c]);
                    var b = function(e) {
                        d && (f(!1), r(n, e ? i : c, e))
                    };
                    return l.a.createElement("div", {
                        className: "text_pagination"
                    }, (null == t ? void 0 : t.prevMessageId) && l.a.createElement(s.b, {
                        className: m()("page_prev ico_prev", {
                            disabled: !d
                        }),
                        onClick: function() {
                            return b(!0)
                        }
                    }, a("archive.room.room_more_prev")), (null == t ? void 0 : t.nextMessageId) && l.a.createElement(s.b, {
                        className: m()("page_next ico_next", {
                            disabled: !d
                        }),
                        onClick: function() {
                            return b(!1)
                        }
                    }, a("archive.room.room_more_next")))
                },
                cn = n(215);

            function on(e) {
                return (on = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ln(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != on(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != on(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == on(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var sn, un = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, i) {
                    function c(e) {
                        try {
                            l(r.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function o(e) {
                        try {
                            l(r.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function l(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, o)
                    }
                    l((r = r.apply(e, t || [])).next())
                }))
            };
            ! function(e) {
                e.SENDER = "fromQuery", e.RECEIVER = "onlyToQuery"
            }(sn || (sn = {}));
            var mn = function(e) {
                var t = e.userId,
                    n = e.userType,
                    r = e.setContextTargetId,
                    a = e.isSmallView,
                    i = Object(Et.h)(),
                    c = Object(v.a)().t,
                    o = Object(p.e)((function() {
                        return l.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return o.close()
                            }
                        }, c("common.close"))
                    })),
                    u = function(e, t) {
                        return un(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var a;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return n.next = 2, h.b.checkSessionId();
                                    case 2:
                                        r(""), a = t === sn.SENDER ? "S" : "R", i.push("#search/message/".concat(a).concat(e, "/1"), ln({}, t, e));
                                    case 5:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    };
                return l.a.createElement(cn.a, {
                    className: "ly_context",
                    blurMouseEventType: "click",
                    onBlur: function() {
                        return r("")
                    }
                }, l.a.createElement("ul", null, Ot(n) && !a && l.a.createElement("li", null, l.a.createElement(s.b, {
                    onClick: function() {
                        return e = t, o.open({
                            id: e
                        }), void r("");
                        var e
                    }
                }, c("archive.search.view_mini_profile"))), l.a.createElement("li", null, l.a.createElement(s.b, {
                    onClick: function() {
                        return u(t, sn.RECEIVER)
                    }
                }, c("archive.search.search_received_message"))), l.a.createElement("li", null, l.a.createElement(s.b, {
                    onClick: function() {
                        return u(t, sn.SENDER)
                    }
                }, c("archive.search.search_send_message")))))
            };

            function dn(e) {
                return function(e) {
                    if (Array.isArray(e)) return bn(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || vn(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function fn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || vn(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function vn(e, t) {
                if (e) {
                    if ("string" == typeof e) return bn(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? bn(e, t) : void 0
                }
            }

            function bn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var hn = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                yn = {
                    nextSize: 21,
                    prevSize: 20,
                    display: 20,
                    convert: "Y",
                    sort: "asc"
                },
                pn = ["all", "msg", "filenamecontent"],
                gn = function(e) {
                    return {
                        issueName: (null == e ? void 0 : e.issueName) ? e.issueName : "",
                        startDate: (null == e ? void 0 : e.fromDate) ? null == e ? void 0 : e.fromDate : "",
                        endDate: (null == e ? void 0 : e.toDate) ? null == e ? void 0 : e.toDate : "",
                        query: (null == e ? void 0 : e.simpleQuery) ? null == e ? void 0 : e.simpleQuery : "",
                        type: (null == e ? void 0 : e.searchSm) ? pn[e.searchSm] : "all",
                        senderId: (null == e ? void 0 : e.fromQuery) ? e.fromQuery : "",
                        receiverId: (null == e ? void 0 : e.onlyToQuery) ? e.onlyToQuery.split(ce).join(":") : "",
                        display: 20,
                        convert: "Y"
                    }
                },
                En = function(e, t) {
                    return Object.assign(Object.assign({}, t), {
                        senderName: e ? at(e.senderName) : "",
                        receiveTime: e ? e.receiveTime : "",
                        message: e ? it(e.message) : ""
                    })
                },
                _n = function() {
                    var e, t, n = Object(Et.h)(),
                        r = Object(v.a)().t,
                        a = Object(E.e)(),
                        i = a.data.user,
                        c = a.ui.view === E.d.SMALL,
                        u = Object(_.g)(),
                        d = u.state,
                        y = u.params,
                        S = u.goToBack,
                        w = F().keepingPeriod,
                        I = null == d ? void 0 : d.simpleQuery,
                        O = Object(o.useRef)(null),
                        j = fn(Object(o.useState)(null), 2),
                        A = j[0],
                        x = j[1],
                        C = fn(Object(o.useState)(null), 2),
                        T = C[0],
                        L = C[1],
                        k = fn(Object(o.useState)(null), 2),
                        M = k[0],
                        R = k[1],
                        D = fn(Object(o.useState)([]), 2),
                        P = D[0],
                        U = D[1],
                        Q = fn(Object(o.useState)(null), 2),
                        q = Q[0],
                        B = Q[1],
                        G = fn(Object(o.useState)(""), 2),
                        z = G[0],
                        H = G[1],
                        Y = fn(Object(o.useState)(null), 2),
                        $ = Y[0],
                        J = Y[1],
                        W = fn(Object(o.useState)((null == y ? void 0 : y.queryId) || ""), 2),
                        X = W[0],
                        Z = W[1],
                        ee = fn(Object(o.useState)(!0), 2),
                        te = ee[0],
                        ne = ee[1],
                        re = !!(null == $ ? void 0 : $.roomId),
                        ae = Object(o.useRef)(null),
                        ie = (null == A ? void 0 : A.isNoirPaging) ? !!A.nextOffset : !!(null == A ? void 0 : A.totalCount),
                        ce = function(e) {
                            return hn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, a, i, o;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, t.next = 3,
                                                function() {
                                                    if (re) {
                                                        var t = En(q, $);
                                                        return b.g.getSearchedChatRoom(t)
                                                    }
                                                    var n, r = "string" == typeof e,
                                                        a = Object.assign(Object.assign({}, gn($)), r ? {
                                                            offset: e
                                                        } : 1 === (n = Number(y.page)) ? {} : {
                                                            key: 20 * (n - 1) + 1
                                                        });
                                                    return b.g.getSearchedMessage(a)
                                                }();
                                        case 3:
                                            a = t.sent, i = qt(a, I), re ? (o = i.isNoirPaging ? i : _t($, i), !M && (null === (n = null == o ? void 0 : o.result) || void 0 === n ? void 0 : n.length) > 0 && R(o.result[0]), x(o)) : x(i), (null == ae ? void 0 : ae.current) && (ae.current.scrollTop = 0), c && Array.from(document.getElementsByClassName("contents")).forEach((function(e) {
                                                return e.scrollTo(0, 0)
                                            })), t.next = 15;
                                            break;
                                        case 10:
                                            if (t.prev = 10, t.t0 = t.catch(0), !Object(h.e)(t.t0)) {
                                                t.next = 14;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 14:
                                            Object(g.c)({
                                                type: "alert",
                                                title: r("default.error.msg"),
                                                onConfirm: g.c.close
                                            });
                                        case 15:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, 10]
                                ])
                            })))
                        };
                    Object(o.useEffect)((function() {
                        d ? J(d) : Nt({
                            setIssueQuery: J,
                            params: y,
                            defaultChatRoomParams: yn
                        })
                    }), []), Object(o.useEffect)((function() {
                        $ && (te ? Gt({
                            setIsInit: ne,
                            dialog: g.c,
                            issueQuery: $,
                            goToBack: S
                        }) : (re && !P.length && U([$]), ce()))
                    }), [te, $]), Object(o.useEffect)((function() {
                        d ? J(Object.assign({}, d)) : te || Nt({
                            setIssueQuery: J,
                            params: y,
                            defaultChatRoomParams: yn
                        })
                    }), [y.queryId]), Object(o.useEffect)((function() {
                        f.a.isEqual(d, $) ? ce() : d && (null == d ? void 0 : d.roomId) === (null == $ ? void 0 : $.roomId) && J(d)
                    }), [y.page]);
                    var oe = ot({
                            titleInputRef: O,
                            issueName: (null == $ ? void 0 : $.issueName) || ""
                        }),
                        le = function(e) {
                            var t = e.roomName,
                                n = e.receiverInfoList,
                                r = e.uniqueId,
                                a = e.receiverCount,
                                i = e.hashKey,
                                c = e.sender,
                                o = !!(null == n ? void 0 : n.find((function(e) {
                                    var t = e.receiverType;
                                    return At(t)
                                })));
                            re || t || n.length > 1 ? L({
                                receiverInfoList: n,
                                receiverCount: a,
                                hashKey: i,
                                senderId: c.senderId,
                                isExternal: o || At(c.senderType)
                            }) : H("".concat(r, "_receiver"))
                        },
                        se = Object(p.e)((function() {
                            return l.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return se.close()
                                }
                            }, r("common.close"))
                        })),
                        ue = function(e) {
                            var t = e.roomId,
                                r = e.messageId,
                                a = e.uniqueId;
                            B(e), Z(a), R(null), U([]), x(null), n.push("#search/message/".concat(a, "/").concat(r), Object.assign(Object.assign({
                                roomId: t,
                                messageId: r
                            }, yn), {
                                issueName: null == $ ? void 0 : $.issueName
                            }))
                        },
                        me = function() {
                            var e, t = V.DateTime.local().minus({
                                    days: 365 * (w || 1)
                                }).toFormat("yyyyMMdd"),
                                n = V.DateTime.local().toFormat("yyyyMMdd"),
                                a = gn($),
                                c = re ? {
                                    roomId: $.roomId,
                                    startDate: t,
                                    endDate: n
                                } : {
                                    receiverId: a.receiverId,
                                    senderId: a.senderId,
                                    startDate: a.startDate || t,
                                    endDate: a.endDate || n,
                                    query: a.query,
                                    type: a.type
                                };
                            if (!(re || c.receiverId || c.senderId || c.query || c.startDate || c.endDate)) return Object(K.a)();
                            var o = Object.assign(Object.assign({}, c), {
                                requestor: i.name,
                                title: null === (e = null == O ? void 0 : O.current) || void 0 === e ? void 0 : e.value,
                                issueName: null == d ? void 0 : d.issueName
                            });
                            return b.g.downloadBundleMessage(o).then((function() {
                                Object(g.c)({
                                    title: r("audit.layer.downloadRequested"),
                                    onConfirm: g.c.close
                                })
                            })).catch(K.a)
                        };
                    return l.a.createElement(_.d, {
                        className: "archive fix_layout",
                        title: r(re ? "archive.room.room_result" : "archive.message_search_result"),
                        goToBack: function() {
                            x(null), n.goBack()
                        },
                        titleTask: l.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function e() {
                                return hn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, h.b.checkSessionId();
                                            case 2:
                                                oe(e, me);
                                            case 3:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            },
                            disabled: !ie
                        }, r("archive.search.down_request"))
                    }, l.a.createElement("div", {
                        className: "tb_wrap"
                    }, l.a.createElement("div", {
                        className: "tb_info_area"
                    }, l.a.createElement("p", {
                        className: "txt"
                    }, re && M && l.a.createElement(l.a.Fragment, null, r("archive.room.mmbr"), l.a.createElement(s.b, {
                        onClick: function() {
                            return hn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, h.b.checkSessionId();
                                        case 2:
                                            M.isSelf || le(Object.assign(Object.assign({}, M), {
                                                uniqueId: ""
                                            }));
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, l.a.createElement("em", {
                        dangerouslySetInnerHTML: {
                            __html: M.chatroomTitle
                        }
                    }))), A && !re && !A.isNoirPaging && l.a.createElement(l.a.Fragment, null, r("archive.down.result_desc", {
                        n: ""
                    }), " ", l.a.createElement("em", null, A.totalCount)))), l.a.createElement("div", {
                        className: "lw_table tb_cols_multihead_head"
                    }, l.a.createElement("div", {
                        className: "lw_tr thead"
                    }, l.a.createElement("div", {
                        className: "lw_th"
                    }, r("archive.search.message_content_file")), l.a.createElement("div", {
                        className: "lw_th sender"
                    }, r("archive.search.from")), l.a.createElement("div", {
                        className: "lw_th time"
                    }, r("archive.search.receive_time")), !re && l.a.createElement("div", {
                        className: "lw_th member"
                    }, r("archive.search.message_roomname_memeber")))), A && A.result.length > 0 && l.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: ae
                    }, l.a.createElement("div", {
                        className: m()("lw_table tb_cols_multihead", {
                            tb_chatroom: re
                        })
                    }, null === (e = null == A ? void 0 : A.result) || void 0 === e ? void 0 : e.map((function(e) {
                        var t = e.uniqueId,
                            n = e.date,
                            a = e.message,
                            i = e.receiverInfoList,
                            o = e.sender,
                            u = e.roomId,
                            d = e.receiverTitle,
                            f = e.roomName,
                            v = e.messageId,
                            b = e.receiverCount,
                            y = e.hashKey,
                            p = e.isSelf;
                        return l.a.createElement("div", {
                            key: t,
                            className: m()("lw_tr", {
                                search_result: t === X && re
                            })
                        }, l.a.createElement("div", {
                            className: "lw_td"
                        }, re ? l.a.createElement("strong", {
                            className: "tit",
                            dangerouslySetInnerHTML: {
                                __html: a
                            }
                        }) : l.a.createElement(s.b, {
                            className: "tit",
                            onClick: function() {
                                return hn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, h.b.checkSessionId();
                                            case 2:
                                                ue({
                                                    roomId: u,
                                                    messageId: v,
                                                    uniqueId: t,
                                                    message: a,
                                                    senderName: null == o ? void 0 : o.senderName,
                                                    receiveTime: n
                                                });
                                            case 3:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, l.a.createElement("strong", {
                            dangerouslySetInnerHTML: {
                                __html: a
                            }
                        }))), re && !Ot(null == o ? void 0 : o.senderType) ? l.a.createElement("div", {
                            className: "lw_td sender",
                            title: r("archive.search.from"),
                            dangerouslySetInnerHTML: {
                                __html: null == o ? void 0 : o.senderName
                            }
                        }) : l.a.createElement("div", {
                            className: "lw_td sender",
                            title: r("archive.search.from")
                        }, l.a.createElement(s.b, {
                            className: "name",
                            onClick: function() {
                                var e, n, r;
                                re ? (n = (e = o).senderId, r = e.senderType, Ot(r) && !c && se.open({
                                    id: n
                                })) : H(t)
                            },
                            dangerouslySetInnerHTML: {
                                __html: null == o ? void 0 : o.senderName
                            }
                        }), z === t && l.a.createElement(mn, {
                            userType: null == o ? void 0 : o.senderType,
                            userId: null == o ? void 0 : o.senderId,
                            isSmallView: c,
                            setContextTargetId: H
                        })), l.a.createElement("div", {
                            className: "lw_td time",
                            title: r("archive.search.receive_time")
                        }, n), !re && l.a.createElement("div", {
                            className: "lw_td member",
                            title: r("archive.search.message_roomname_memeber")
                        }, l.a.createElement(s.b, {
                            className: "name",
                            onClick: function() {
                                p || le({
                                    uniqueId: t,
                                    roomName: f,
                                    receiverInfoList: i,
                                    receiverCount: b,
                                    hashKey: y,
                                    sender: o
                                })
                            },
                            dangerouslySetInnerHTML: {
                                __html: d
                            }
                        }), z === "".concat(t, "_receiver") && l.a.createElement(mn, {
                            userType: i[0].receiverType,
                            userId: i[0].receiverId,
                            isSmallView: c,
                            setContextTargetId: H
                        })))
                    })))), 0 === (null === (t = null == A ? void 0 : A.result) || void 0 === t ? void 0 : t.length) && l.a.createElement(s.h, {
                        icon: "search",
                        desc: r("audit.list.no_search_result")
                    })), A && !re && (A.isNoirPaging ? l.a.createElement(N.a, {
                        nextCursor: A.nextOffset,
                        onClickPrev: function(e) {
                            ce(e)
                        },
                        onClickNext: function(e) {
                            ce(e)
                        }
                    }) : A.totalCount && A.totalCount > 0 && l.a.createElement(N.c, {
                        itemTotal: A.totalCount,
                        itemMaxCountPerPage: 20,
                        page: Number(y.page),
                        onChangePage: function(e) {
                            n.replace("#search/message/".concat(y.queryId, "/").concat(e), $)
                        }
                    })), A && re && !A.isNoirPaging && l.a.createElement(an, {
                        roomId: null == $ ? void 0 : $.roomId,
                        data: A,
                        handleSearchChatRoomContent: function(e, t, r) {
                            var a = Object.assign(Object.assign({}, yn), {
                                    roomId: e,
                                    messageId: t,
                                    nextSize: null == A ? void 0 : A.nextSize,
                                    prevSize: null == A ? void 0 : A.prevSize,
                                    prevLastMessageId: null == A ? void 0 : A.prevLastMessageId,
                                    issueName: (null == A ? void 0 : A.issueName) || ""
                                }),
                                i = null == $ ? void 0 : $.messageId,
                                c = P.map((function(e) {
                                    return e.messageId
                                })).indexOf(i);
                            if (r) {
                                if (P[0].messageId !== i) return void n.replace("#search/message/".concat(y.queryId, "/").concat(t), Object.assign({}, P[c - 1]));
                                U([Object.assign(Object.assign({}, a), {
                                    nextMessageId: i
                                })].concat(dn(P)))
                            } else {
                                if (P[P.length - 1].messageId !== i) return void n.replace("#search/message/".concat(y.queryId, "/").concat(t), Object.assign({}, P[c + 1]));
                                U([].concat(dn(P), [Object.assign(Object.assign({}, a), {
                                    prevMessageId: i
                                })]))
                            }
                            n.replace("#search/message/".concat(y.queryId, "/").concat(t), Object.assign(Object.assign({}, a), {
                                nextMessageId: r ? i : a.nextMessageId,
                                prevMessageId: r ? a.prevMessageId : i
                            }))
                        }
                    }), l.a.createElement(tn, {
                        isSmallView: c,
                        chatRoomInfo: T,
                        setChatRoomInfo: L
                    }))
                };

            function Nn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Sn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Sn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Sn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var wn = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                In = function() {
                    var e, t, n = Object(v.a)().t,
                        r = Object(E.e)().ui.view,
                        a = Nn(Object(o.useState)(1), 2),
                        i = a[0],
                        c = a[1],
                        u = H(i, 20),
                        d = u.data,
                        y = u.reloadData,
                        w = Nn(Object(o.useState)([]), 2),
                        I = w[0],
                        O = w[1],
                        j = Object(_.f)(),
                        A = Object(o.useRef)(null),
                        x = r === E.d.SMALL,
                        C = function(e) {
                            return function() {
                                return wn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, h.b.checkSessionId();
                                            case 2:
                                                O([]), e.issueType === b.e.MAIL ? j.push("#search/mail/".concat(e.issueSn), e) : j.push("#search/message/".concat(e.issueSn, "/1"), e);
                                            case 4:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        },
                        T = function(e) {
                            return function() {
                                x || (O([]), j.push("#".concat(e || "new")))
                            }
                        },
                        L = Object(p.e)((function() {
                            return l.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return L.close()
                                }
                            }, n("common.close"))
                        }));
                    return Object(o.useEffect)((function() {
                        f.a.isEmpty(d) || (O([]), y(i), x ? window.scrollTo(0, 0) : A.current && (A.current.scrollTop = 0))
                    }), [i]), Object(o.useEffect)((function() {
                        if (!f.a.isEmpty(d)) {
                            var e = Math.ceil(d.totalCount / 20) || 1;
                            i > e && c(e)
                        }
                    }), [d]), l.a.createElement(_.c, {
                        breadcrumbs: [{
                            label: n("gnb.archive")
                        }]
                    }, l.a.createElement(_.b, {
                        className: "archive fix_layout",
                        title: n("lnb.archive.manageissues"),
                        warnningRibbon: n("audit.policy.guidemessage"),
                        guide: "/adm-acvissue-qm",
                        task: !x && (be(null == d ? void 0 : d.mailArchiveScope) || be(null == d ? void 0 : d.messageArchiveScope)) && l.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: T()
                        }, n("archive.issue.register"))
                    }, l.a.createElement("div", {
                        className: "tb_wrap"
                    }, l.a.createElement("div", {
                        className: m()("tb_info_area", {
                            selected: !f.a.isEmpty(I)
                        })
                    }, (null == d ? void 0 : d.totalCount) > 0 && l.a.createElement("p", {
                        className: "txt",
                        dangerouslySetInnerHTML: {
                            __html: n("archive.down.result_desc", {
                                n: '<em class="cnt">'.concat(d.totalCount, "</em>"),
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), l.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_alert",
                        onClick: function() {
                            return wn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, h.b.checkSessionId();
                                        case 2:
                                            return e.next = 4, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: n("archive.issue.confirm_delete_issue"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            return t = I.map((function(e) {
                                                var t = null == d ? void 0 : d.issueList.find((function(t) {
                                                    return t.issueSn === e
                                                }));
                                                return {
                                                    issueSn: e,
                                                    issueName: null == t ? void 0 : t.issueName
                                                }
                                            })), e.next = 7, b.g.deleteIssue(t);
                                        case 7:
                                            O([]), y(i);
                                        case 9:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, n("archive.issue.delete"))), l.a.createElement(S.d, {
                        selection: I,
                        onChangeSelection: O
                    }, l.a.createElement("div", {
                        className: "lw_table tb_cols_multihead_head tb_manage"
                    }, l.a.createElement("div", {
                        className: "lw_tr thead"
                    }, l.a.createElement("div", {
                        className: "lw_th chk"
                    }, l.a.createElement(S.c, null)), l.a.createElement("div", {
                        className: "lw_th type"
                    }, n("archive.issue.issue_type")), l.a.createElement("div", {
                        className: "lw_th"
                    }, n("archive.issue.issue_title")), l.a.createElement("div", {
                        className: "lw_th writer"
                    }, n("archive.issue.registrant")), l.a.createElement("div", {
                        className: "lw_th date"
                    }, n("archive.issue.last_modify_date")), l.a.createElement("div", {
                        className: "lw_th search"
                    }, n("archive.issue.search")))), (null == d ? void 0 : d.issueList) && !(null === (e = null == d ? void 0 : d.issueList) || void 0 === e ? void 0 : e.length) ? l.a.createElement(s.h, {
                        icon: "data",
                        title: n("archive.no_result"),
                        desc: n("archive.no_result_desc")
                    }) : l.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: A
                    }, l.a.createElement("div", {
                        className: "lw_table tb_cols_multihead tb_manage"
                    }, null === (t = null == d ? void 0 : d.issueList) || void 0 === t ? void 0 : t.map((function(e) {
                        return l.a.createElement("div", {
                            className: "lw_tr",
                            key: e.issueSn
                        }, l.a.createElement("div", {
                            className: "lw_td chk"
                        }, l.a.createElement(S.b, {
                            name: e.issueSn
                        })), l.a.createElement("div", {
                            className: "lw_td type"
                        }, e.issueType === b.e.MAIL ? n("archive.mail") : n("archive.message")), l.a.createElement("div", {
                            className: "lw_td"
                        }, l.a.createElement(s.b, {
                            className: "tit",
                            onClick: T(e.issueSn)
                        }, l.a.createElement("strong", null, e.issueName))), l.a.createElement("div", {
                            className: "lw_td writer"
                        }, l.a.createElement(s.b, {
                            className: "name",
                            onClick: (t = e.issueAuthor, function() {
                                return L.open({
                                    id: t
                                })
                            })
                        }, e.name), l.a.createElement("p", {
                            className: "email"
                        }, e.email)), l.a.createElement("div", {
                            className: "lw_td date"
                        }, e.modifiedDate), l.a.createElement("div", {
                            className: "lw_td search"
                        }, l.a.createElement(s.b, {
                            className: "btn_search",
                            onClick: C(e)
                        }, n("archive.issue.search"))));
                        var t
                    })))))), (null == d ? void 0 : d.totalCount) > 0 && l.a.createElement(N.c, {
                        itemTotal: d.totalCount,
                        itemMaxCountPerPage: 20,
                        page: i,
                        onChangePage: c
                    })), l.a.createElement(Q, null, l.a.createElement(_.e, {
                        hash: "#:newOrIssueSn"
                    }, l.a.createElement(Je, {
                        onSave: function(e) {
                            return wn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return c(n = "EDIT" === e ? i : 1), t.next = 4, y(n);
                                        case 4:
                                            x ? window.scrollTo(0, 0) : A.current && (A.current.scrollTop = 0);
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    })), l.a.createElement(_.e, {
                        hash: "#search/mail/:issueSn"
                    }, l.a.createElement(gt, null)), l.a.createElement(_.e, {
                        hash: "#search/message/:queryId/:page"
                    }, l.a.createElement(_n, null))))
                };
            t.default = function() {
                return l.a.createElement(y.a, null, l.a.createElement(In, null))
            }
        }
    }
]);
//# sourceMappingURL=1234.6df44e746ddda71c8cc6.js.map