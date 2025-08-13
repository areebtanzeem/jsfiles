(window.webpackJsonp = window.webpackJsonp || []).push([
    [34], {
        2273: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            })), n.d(t, "b", (function() {
                return i
            }));
            var r = n(32);

            function a(e, t) {
                return !e.isLite && (!!e.isPremium || t.has(r.a.MAIL_ARCHIVING))
            }

            function i(e, t) {
                return !(!e.isLite && !e.isPremium) || t.has(r.a.MESSAGE_ARCHIVING)
            }
        },
        2284: function(e, t, n) {
            "use strict";
            var r, a = n(0),
                i = n.n(a),
                c = n(139),
                o = n(1720),
                l = n(143),
                u = n(1694),
                s = n(44),
                m = n(15),
                d = n(1693),
                f = n(1697),
                v = n(1993),
                b = n(2053),
                p = n(1698),
                y = n(1691),
                h = n(1711);

            function g(e) {
                return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function E(e) {
                return function(e) {
                    if (Array.isArray(e)) return S(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return S(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function j(e, t, n) {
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
            var O = (j(r = {}, o.a.MESSAGE, {
                    label: i.a.createElement(y.a, null, (function(e) {
                        return e("archive.message")
                    })),
                    link: "/archive/policy/message"
                }), j(r, o.a.MAIL, {
                    label: i.a.createElement(y.a, null, (function(e) {
                        return e("archive.mail")
                    })),
                    link: "/archive/policy/mail"
                }), r),
                w = function(e, t) {
                    return [].concat(E(Object(h.d)("/archive/policy/message")({
                        product: e,
                        optionProducts: t
                    }) ? [O[o.a.MESSAGE]] : []), E(Object(h.d)("/archive/policy/mail")({
                        product: e,
                        optionProducts: t
                    }) ? [O[o.a.MAIL]] : []))
                },
                U = n(140),
                A = n(7),
                I = n.n(A),
                N = n(2083),
                k = n(220);

            function M(e) {
                return function(e) {
                    if (Array.isArray(e)) return P(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || T(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || T(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                if (e) {
                    if ("string" == typeof e) return P(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? P(e, t) : void 0
                }
            }

            function P(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = function(e, t, n, r) {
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
            var R = n(1966),
                x = n(1703),
                D = n(2021),
                C = function(e) {
                    var t = e.item,
                        n = e.showContactWindow,
                        r = e.onRemoveHandler,
                        o = Object(c.a)().t,
                        l = Object(x.e)((function() {
                            return i.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: l.close
                            }, o("common.close"))
                        })),
                        u = Object(a.useCallback)((function() {
                            n && "RESIGN_PERMANENT" !== t.status && l.open({
                                id: t.id
                            })
                        }), [n, t, l]);
                    return i.a.createElement(D.a, Object.assign({
                        onClick: u,
                        key: "".concat(t.id, "_").concat((new Date).getTime())
                    }, t, {
                        useRemove: !0,
                        onRemove: r
                    }))
                },
                F = n(1719),
                B = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                G = {
                    kinds: ["DOMAIN_USER"],
                    excludeAdditionalUser: !0,
                    searchOnlyDomain: !0,
                    excludeStatues: []
                },
                H = function(e) {
                    var t = e.params,
                        n = void 0 === t ? {} : t,
                        r = e.getValueFromItem,
                        a = void 0 === r ? function(e) {
                            return e.accountId
                        } : r,
                        c = e.getLabelFromItem,
                        o = void 0 === c ? function(e) {
                            return e.accountId
                        } : c,
                        l = e.name,
                        u = e.outerClassName,
                        s = e.value,
                        m = e.onMouseDownItemHandler,
                        d = e.removeLabelFlag,
                        f = B(e, ["params", "getValueFromItem", "getLabelFromItem", "name", "outerClassName", "value", "onMouseDownItemHandler", "removeLabelFlag"]);
                    return i.a.createElement("div", {
                        className: "".concat(u || "srch_member")
                    }, i.a.createElement("div", {
                        className: "task"
                    }, i.a.createElement(F.c, Object.assign({
                        params: Object.assign(Object.assign({}, G), n),
                        getValueFromItem: a,
                        getLabelFromItem: o,
                        name: l,
                        value: s,
                        renderItem: function(e, t) {
                            var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                            return i.a.createElement(D.a, Object.assign({}, e, {
                                key: "".concat(e.id, "_").concat(e.domainId),
                                onMouseDown: t,
                                name: e.name,
                                email: e.email,
                                nickName: e.nickName,
                                levelName: e.levelName,
                                orgUnitName: e.orgUnitName,
                                organizationName: e.organizationName
                            }, n))
                        }
                    }, f, {
                        removeLabelFlag: d,
                        onMouseDownItem: m
                    }))))
                };

            function V(e) {
                return (V = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return $(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function z(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != V(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != V(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == V(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var J = function(e) {
                var t = e.remainingTimeDesc,
                    n = e.policyData,
                    r = e.setPolicyData,
                    u = e.policyType,
                    m = e.userListData,
                    d = e.periodSelectDisabled,
                    f = e.memberInputDisabled,
                    v = e.maxKeepPeriod,
                    p = e.noteList,
                    y = Object(c.a)().t,
                    h = m.viewUserList,
                    g = m.deleteUserList,
                    E = m.addUserList,
                    S = m.scrollSearchPagination,
                    j = K(Object(a.useState)(""), 2),
                    O = j[0],
                    w = j[1],
                    U = K(Object(a.useState)(0), 2),
                    A = U[0],
                    N = U[1],
                    k = function(e) {
                        return function(t) {
                            return o.g.checkIsArchiveConfigPossible(u).then((function(n) {
                                n.data.isPossible ? e(t) : Object(s.c)({
                                    title: y("archive.msg03"),
                                    description: y("archive.msg03_1"),
                                    onConfirm: s.c.close
                                })
                            })).catch((function(e) {
                                Object(l.e)(e) || Object(b.a)()
                            }))
                        }
                    },
                    M = function(e) {
                        return k((function() {
                            r(Object.assign(Object.assign({}, n), {
                                archiveUseType: e
                            }))
                        }))
                    },
                    _ = k((function(e) {
                        r(Object.assign(Object.assign({}, n), {
                            keepingPeriod: Number(e)
                        }))
                    })),
                    T = k((function(e) {
                        if (N(A + 1), !I.a.isEmpty(e)) {
                            var t = "".concat(e.id);
                            if (h.map((function(e) {
                                    var t = e.id;
                                    return "".concat(t)
                                })).includes(t)) return Object(s.c)({
                                type: "alert",
                                title: y("archive.register.already_indcluded_member"),
                                onConfirm: s.c.close
                            });
                            o.g.checkIsArchiveUserAddable(u, t).then((function(t) {
                                if (!t.data) return Object(s.c)({
                                    type: "alert",
                                    title: y("archive.msg02"),
                                    description: y("archive.msg02_1"),
                                    onConfirm: s.c.close
                                });
                                E(e)
                            }))
                        }
                    })),
                    P = k((function(e) {
                        o.g.checkIsArchiveUserDeletable(u, String(e)).then((function(t) {
                            if (!t.data) return Object(s.c)({
                                type: "alert",
                                title: y("archive.msg03"),
                                description: y("archive.msg03_1"),
                                onConfirm: s.c.close
                            });
                            g(e)
                        }))
                    })),
                    L = f ? I.a.noop : P,
                    x = Array.from(Array(v), (function(e, t) {
                        return {
                            value: "".concat(t + 1),
                            label: "".concat(y("archive.policy.years", {
                                n: t + 1
                            }))
                        }
                    }));
                return i.a.createElement("div", {
                    className: "contents_body"
                }, i.a.createElement("div", {
                    className: "sub_header"
                }, i.a.createElement("h4", {
                    className: "sub_title"
                }, y("archive.policy.policy")), i.a.createElement("div", {
                    className: "task"
                }, i.a.createElement("em", null, t))), i.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, i.a.createElement("div", {
                    className: "lw_tr"
                }, i.a.createElement("div", {
                    className: "lw_th"
                }, y("archive.policy.scope")), i.a.createElement("div", {
                    className: "lw_td"
                }, Object.values(o.c).map((function(e) {
                    return i.a.createElement("span", {
                        key: e,
                        className: "input_radio"
                    }, i.a.createElement("input", {
                        type: "radio",
                        id: "radio_".concat(e),
                        className: "lw_radio",
                        name: "archiveRange",
                        checked: (null == n ? void 0 : n.archiveUseType) === e,
                        onChange: M(e)
                    }), i.a.createElement("label", {
                        htmlFor: "radio_".concat(e)
                    }, y(function(e) {
                        var t;
                        return (z(t = {}, o.c.DOMAIN, "archive.policy.entire_domain"), z(t, o.c.MEMBER, "archive.policy.spec_mmbr"), z(t, o.c.DISUSE, "archive.policy.disuse"), t)[e]
                    }(e))))
                })))), (null == n ? void 0 : n.archiveUseType) !== o.c.DISUSE && i.a.createElement(i.a.Fragment, null, i.a.createElement("div", {
                    className: "lw_tr has_input"
                }, i.a.createElement("div", {
                    className: "lw_th"
                }, y("archive.policy.period")), i.a.createElement("div", {
                    className: "lw_td"
                }, i.a.createElement(R.a, {
                    name: "archiveType",
                    value: String(I.a.inRange(null == n ? void 0 : n.keepingPeriod, 1, v + 1) ? null == n ? void 0 : n.keepingPeriod : 1),
                    disabled: d,
                    options: x,
                    onChange: function(e) {
                        return _(e.target.value)
                    },
                    outerClassName: d ? "disabled" : ""
                }))), (null == n ? void 0 : n.archiveUseType) === o.c.MEMBER && i.a.createElement("div", {
                    className: "lw_tr has_input"
                }, i.a.createElement("div", {
                    className: "lw_th"
                }, y("archive.policy.spec_mmbr")), i.a.createElement("div", {
                    className: "lw_td"
                }, i.a.createElement(H, {
                    value: O,
                    onChange: function(e) {
                        (null == e ? void 0 : e.value) && w(e.value)
                    },
                    name: "memberSearch",
                    onMouseDownItemHandler: T,
                    placeholder: y("archive.policy.search_mmbr"),
                    disabled: f,
                    removeLabelFlag: A
                }), i.a.createElement("div", {
                    className: "srch_member ".concat(f ? "disabled" : ""),
                    onScroll: S
                }, i.a.createElement("ul", {
                    className: "member_list results"
                }, !I.a.isEmpty(h) && h.map((function(e) {
                    return i.a.createElement(C, {
                        key: e.id,
                        item: e,
                        showContactWindow: !f,
                        onRemoveHandler: L
                    })
                })))))))), i.a.createElement("ul", {
                    className: "lw_note_list"
                }, (null == n ? void 0 : n.archiveUseType) !== o.c.DISUSE && p.map((function(e, t) {
                    return i.a.createElement("li", {
                        key: t
                    }, e)
                }))))
            };

            function W(e) {
                return function(e) {
                    if (Array.isArray(e)) return Q(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Y(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            l = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || Y(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                if (e) {
                    if ("string" == typeof e) return Q(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Q(e, t) : void 0
                }
            }

            function Q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var X = function(e, t, n, r) {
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
                Z = {
                    archiveUseType: o.c.DISUSE,
                    keepingPeriod: 0,
                    remainingTime: null
                },
                ee = function(e) {
                    return {
                        archiveUseType: e.archiveUseType,
                        keepingPeriod: e.keepingPeriod,
                        remainingTime: e.remainingTime
                    }
                };
            t.a = function(e) {
                var t = e.policyType,
                    n = e.memberNoteList,
                    r = void 0 === n ? [] : n,
                    y = e.maxKeepPeriod,
                    h = e.defaultNoteList,
                    g = Object(c.a)().t,
                    E = Object(m.e)().data,
                    S = E.product,
                    j = E.optionProducts,
                    O = function(e) {
                        var t = this,
                            n = Object(c.a)().t,
                            r = _(Object(a.useState)([]), 2),
                            i = r[0],
                            l = r[1],
                            u = _(Object(a.useState)([]), 2),
                            s = u[0],
                            m = u[1],
                            d = _(Object(a.useState)([]), 2),
                            f = d[0],
                            v = d[1],
                            b = _(Object(a.useState)([]), 2),
                            p = b[0],
                            y = b[1],
                            h = _(Object(a.useState)(!1), 2),
                            g = h[0],
                            E = h[1],
                            S = function(e) {
                                return i.includes("".concat(e))
                            },
                            j = Object(a.useMemo)((function() {
                                return s.length === i.length && s.map((function(e) {
                                    return e.id
                                })).every(S)
                            }), [s, i]),
                            O = function(r) {
                                var a = r ? 1 : i.length + 1;
                                o.g.getArchiveUsers(e, a, !1).then((function(e) {
                                    (null == e ? void 0 : e.length) < 99 && E(!0);
                                    var a = e.map((function(e) {
                                        var t = e.userIdNo;
                                        return String(t)
                                    }));
                                    l([].concat(M(r ? [] : i), M(a))), I.a.isEmpty(e) || Promise.all(Object(k.a)(a, 100).map((function(e) {
                                        return L(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                            var r, a;
                                            return regeneratorRuntime.wrap((function(t) {
                                                for (;;) switch (t.prev = t.next) {
                                                    case 0:
                                                        return r = e.map((function(e) {
                                                            return {
                                                                id: e,
                                                                type: "USER"
                                                            }
                                                        })), t.next = 3, Object(N.a)({
                                                            members: r,
                                                            excludeAwaitingUser: !1
                                                        });
                                                    case 3:
                                                        return a = t.sent, t.abrupt("return", a.members.map((function(e) {
                                                            return "RESIGN" !== e.status || e.name ? e : Object.assign(Object.assign({}, e), {
                                                                status: "RESIGN_PERMANENT",
                                                                name: n("form.formlist.lbl.deletemember")
                                                            })
                                                        })));
                                                    case 5:
                                                    case "end":
                                                        return t.stop()
                                                }
                                            }), t)
                                        })))
                                    }))).then((function(e) {
                                        return e.reduce((function(e, t) {
                                            return e.concat(t)
                                        }), [])
                                    })).then((function(e) {
                                        m([].concat(M(r ? [] : s), M(e)))
                                    }))
                                }))
                            };
                        return {
                            viewUserList: s,
                            getUserList: O,
                            deleteUserList: function(e) {
                                var t = "".concat(e);
                                m(s.filter((function(e) {
                                    var n = e.id;
                                    return "".concat(n) !== t
                                }))), S(e) ? y([].concat(M(p), [t])) : v(f.filter((function(e) {
                                    return e !== t
                                })))
                            },
                            addUserList: function(e) {
                                var t = "".concat(e.id);
                                m([].concat(M(s), [e])), S(e.id) ? y(p.filter((function(e) {
                                    return e !== t
                                }))) : v([].concat(M(f), [t]))
                            },
                            scrollSearchPagination: function(e) {
                                var t = e.target;
                                if (!g) {
                                    var n = t.scrollTop;
                                    t.scrollHeight - n <= t.clientHeight && O()
                                }
                            },
                            deletedUserList: p,
                            addedUserList: f,
                            isSameViewAndApiUserList: j,
                            clearUserList: function() {
                                l([]), y([]), v([]), m([])
                            }
                        }
                    }(t),
                    A = O.viewUserList,
                    T = O.getUserList,
                    P = O.deletedUserList,
                    R = O.addedUserList,
                    x = O.isSameViewAndApiUserList,
                    D = O.clearUserList,
                    C = q(Object(a.useState)(Z), 2),
                    F = C[0],
                    B = C[1],
                    G = q(Object(a.useState)(!1), 2),
                    H = G[0],
                    V = G[1],
                    K = q(Object(a.useState)(h), 2),
                    $ = K[0],
                    z = K[1],
                    Y = q(Object(a.useState)(""), 2),
                    Q = Y[0],
                    te = Y[1],
                    ne = Object(a.useRef)(),
                    re = Object(a.useMemo)((function() {
                        var e;
                        return t === o.a.MAIL && (null == F ? void 0 : F.archiveUseType) === o.c.MEMBER && (null === (e = ne.current) || void 0 === e ? void 0 : e.archiveUseType) === o.c.MEMBER && !x
                    }), [A]),
                    ae = Object(a.useMemo)((function() {
                        var e, n;
                        return t === o.a.MAIL && (null == F ? void 0 : F.archiveUseType) === o.c.MEMBER && (null == ne ? void 0 : ne.current) && (null === (e = ne.current) || void 0 === e ? void 0 : e.archiveUseType) === o.c.MEMBER && (null === (n = ne.current) || void 0 === n ? void 0 : n.keepingPeriod) !== (null == F ? void 0 : F.keepingPeriod)
                    }), [F]),
                    ie = Object(a.useMemo)((function() {
                        var e, t;
                        return (null == ne ? void 0 : ne.current) && !((null === (e = null == ne ? void 0 : ne.current) || void 0 === e ? void 0 : e.archiveUseType) === (null == F ? void 0 : F.archiveUseType) && (null === (t = null == ne ? void 0 : ne.current) || void 0 === t ? void 0 : t.keepingPeriod) === (null == F ? void 0 : F.keepingPeriod) && x)
                    }), [F, A]),
                    ce = function() {
                        return X(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n, r, a, i;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, o.g.getArchiveConfig(t);
                                    case 3:
                                        n = e.sent, r = n.data, ne.current = ee(r), B(ee(r)), r.canChangeDomainState ? te("") : r.remainingTime > 0 ? (a = r.remainingTime < 60 ? "1".concat(g(v.d.MIN.labelKey)) : (c = r.remainingTime, l = void 0, l = U.Duration.fromObject({
                                            seconds: c
                                        }).toFormat("d,h,m").split(","), [{
                                            timeUnit: v.d.DAY,
                                            value: l[0]
                                        }, {
                                            timeUnit: v.d.HOUR,
                                            value: l[1]
                                        }, {
                                            timeUnit: v.d.MIN,
                                            value: l[2]
                                        }].filter((function(e) {
                                            return "0" !== e.value
                                        }))).map((function(e) {
                                            var t = e.timeUnit,
                                                n = e.value;
                                            return "".concat(n).concat(g(t.labelKey))
                                        })).join(" "), i = r.archiveUseType === o.c.DISUSE ? g("archive.msg12_1", {
                                            n: a
                                        }) : g("archive.msg12", {
                                            n: a
                                        }), te(i)) : te(g("archive.msg12_2")), r.archiveUseType === o.c.MEMBER ? T(!0) : D(), e.next = 14;
                                        break;
                                    case 11:
                                        e.prev = 11, e.t0 = e.catch(0), Object(b.a)();
                                    case 14:
                                    case "end":
                                        return e.stop()
                                }
                                var c, l
                            }), e, null, [
                                [0, 11]
                            ])
                        })))
                    };
                return Object(a.useEffect)((function() {
                    ce()
                }), []), Object(a.useEffect)((function() {
                    t === o.a.MESSAGE && (null == F ? void 0 : F.archiveUseType) === o.c.MEMBER && 0 === (null == A ? void 0 : A.length) && B(Object.assign(Object.assign({}, F), {
                        archiveUseType: o.c.DISUSE
                    }))
                }), [A]), Object(a.useEffect)((function() {
                    var e;
                    (null === (e = null == ne ? void 0 : ne.current) || void 0 === e ? void 0 : e.archiveUseType) === o.c.MEMBER && (null == F ? void 0 : F.archiveUseType) === o.c.MEMBER ? z([].concat(W(h), W(r))) : z(h), (null == F ? void 0 : F.archiveUseType) !== o.c.DISUSE && 0 === (null == F ? void 0 : F.keepingPeriod) && B(Object.assign(Object.assign({}, F), {
                        keepingPeriod: 1
                    }))
                }), [F]), i.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: g("gnb.archive")
                    }]
                }, i.a.createElement(d.b, {
                    className: "archive",
                    bodyClassName: "ly_support",
                    guide: "/adm-acvpolicy-qm",
                    title: g("lnb.archive.storagepolicy"),
                    tabs: w(S, j),
                    warnningRibbon: g("audit.policy.guidemessage"),
                    onLeave: function(e) {
                        return X(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!ie) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(p.a)();
                                    case 3:
                                        e();
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    task: i.a.createElement(i.a.Fragment, null, i.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            return X(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!ie) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(p.a)();
                                        case 3:
                                            ce();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !ie
                    }, g("common.cancel")), i.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            return X(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, e.next = 3, l.b.checkSessionId();
                                        case 3:
                                            if (F.archiveUseType !== o.c.MEMBER || 0 !== A.length || t !== o.a.MESSAGE && 0 !== P.length) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 6, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: g("archive.register.invalid_memberList_desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 6:
                                            if (!(F.archiveUseType === o.c.MEMBER && P.length > 0)) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.next = 9, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: g("archive.msg05"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 9:
                                            if (F.archiveUseType !== o.c.DISUSE) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 12, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: g("archive.msg09"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 12:
                                            return V(!0), n = Object.assign({
                                                archiveUseType: F.archiveUseType
                                            }, F.archiveUseType !== o.c.DISUSE ? {
                                                addUserList: R.map((function(e) {
                                                    return "".concat(e)
                                                })),
                                                delUserList: P.map((function(e) {
                                                    return "".concat(e)
                                                })),
                                                keepingPeriod: F.keepingPeriod
                                            } : {}), e.next = 16, o.g.saveArchiveConfig(t, n);
                                        case 16:
                                            return Object(f.a)(g("common.toast.saved")), e.next = 19, ce();
                                        case 19:
                                            e.next = 26;
                                            break;
                                        case 21:
                                            if (e.prev = 21, e.t0 = e.catch(0), !Object(s.d)(e.t0)) {
                                                e.next = 25;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 25:
                                            Object(b.a)();
                                        case 26:
                                            return e.prev = 26, V(!1), e.finish(26);
                                        case 29:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 21, 26, 29]
                                ])
                            })))
                        },
                        disabled: !ie
                    }, g("common.save")))
                }, i.a.createElement(J, {
                    remainingTimeDesc: Q,
                    policyData: F,
                    setPolicyData: B,
                    policyType: t,
                    userListData: O,
                    periodSelectDisabled: re,
                    memberInputDisabled: ae,
                    maxKeepPeriod: y,
                    noteList: $
                }), H && i.a.createElement(u.a, null, i.a.createElement("div", {
                    className: "ly_loading"
                }, i.a.createElement("img", {
                    src: "https://static.worksmobile.net/static/wm/admin/ico_loading_light.gif",
                    width: "32",
                    height: "8",
                    alt: ""
                }), i.a.createElement("p", null, g("common.please.wait"))))))
            }
        }
    }
]);
//# sourceMappingURL=34.f257319a3d27af83f13c.js.map