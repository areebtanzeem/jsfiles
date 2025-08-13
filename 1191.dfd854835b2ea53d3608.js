(window.webpackJsonp = window.webpackJsonp || []).push([
    [1191], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return v
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var r = null;
                return "object" !== c(t) || null === t || Object.entries(t).forEach((function(a) {
                    var o = l(a, 2),
                        i = o[0],
                        s = o[1];
                    n(e[i], s) || (r = null != r ? r : {}, "object" === c(e[i]) && "object" === c(s) ? r[i] = u(e[i], t[i], n) : r[i] = s)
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
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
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
            var v = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    l = a[0],
                    i = a[1],
                    c = Object(r.useState)(d),
                    f = m(c, 2),
                    v = f[0],
                    y = f[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != l) return "object" !== s(e) || "object" !== s(l) ? e === l ? void y(d) : void y({
                            added: e,
                            removed: l
                        }) : void y({
                            added: u(l, e, t),
                            removed: u(e, l, t)
                        });
                        i(e)
                    }
                }), [e]);
                var p = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    i(t), y(d)
                };
                return [v, p, l]
            }
        },
        1779: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }));
            var r = {
                    ZONE_NAME: 100,
                    ZONE_DESC: 300,
                    AUTHORITY_NAME: 100,
                    AUTHORITY_DESC: 300,
                    POLICY_NAME: 100,
                    POLICY_DESC: 300,
                    POLICY_SELECT_LABEL: 15
                },
                a = {
                    ZONE: 50,
                    AUTHORITY: 50,
                    POLICY: 50,
                    POLICY_MEMBER: 100
                }
        },
        1924: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return l
            })), n.d(t, "d", (function() {
                return i
            })), n.d(t, "a", (function() {
                return c
            })), n.d(t, "b", (function() {
                return u
            })), n.d(t, "e", (function() {
                return s
            })), n.d(t, "f", (function() {
                return m
            })), n.d(t, "g", (function() {
                return f
            })), n.d(t, "i", (function() {
                return d
            })), n.d(t, "h", (function() {
                return v
            }));
            var r = n(10),
                a = n(44),
                o = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, i)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                l = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("networkzone.alert.error.addzone.max.tit"),
                        description: r.a.t("networkzone.alert.error.addzone.max.desc")
                    })
                },
                i = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("networkzone.alert.error.deletezone.inuse.tit"),
                        description: r.a.t("networkzone.alert.error.deletezone.inuse.desc")
                    })
                },
                c = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("acessauthority.alert.error.add.max.tit"),
                        description: r.a.t("acessauthority.alert.error.add.max.desc")
                    })
                },
                u = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("acessauthority.alert.error.delete.inuse.tit"),
                        description: r.a.t("acessauthority.alert.error.delete.inuse.desc")
                    })
                },
                s = function() {
                    return Object(a.a)({
                        type: "alert",
                        title: r.a.t("policy.alert.error.add.max.tit"),
                        description: r.a.t("policy.alert.error.add.max.desc")
                    })
                },
                m = function() {
                    Object(a.a)({
                        type: "alert",
                        title: r.a.t("mmbr.alert.maxselect.tit")
                    })
                },
                f = function() {
                    return y({
                        type: "alert",
                        title: r.a.t("policy.alert.edit.confirm.allmember.tit"),
                        description: r.a.t("policy.alert.edit.confirm.allmember.desc")
                    })
                },
                d = function() {
                    return y({
                        type: "alert",
                        title: r.a.t("policy.alert.edit.confirm.member.tit"),
                        description: r.a.t("policy.alert.edit.confirm.member.desc")
                    })
                },
                v = function() {
                    return y({
                        type: "alert",
                        title: r.a.t("policy.alert.deletemember.tit"),
                        description: r.a.t("policy.alert.deletemember.desc")
                    })
                };

            function y(e) {
                return o(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                    return regeneratorRuntime.wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                            case 0:
                                return t.prev = 0, t.next = 3, Object(a.c)((function(t, n) {
                                    return Object.assign({
                                        onConfirm: t,
                                        onCancel: n
                                    }, e)
                                }));
                            case 3:
                                return t.abrupt("return", !0);
                            case 6:
                                return t.prev = 6, t.t0 = t.catch(0), t.abrupt("return", !1);
                            case 9:
                            case "end":
                                return t.stop()
                        }
                    }), t, null, [
                        [0, 6]
                    ])
                })))
            }
        },
        1954: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                l = n(1706);
            t.a = function(e) {
                var t = e.id,
                    n = e.item,
                    i = Object(r.useContext)(l.a),
                    c = i.initialized,
                    u = i.selectedIds,
                    s = i.enable,
                    m = i.disable,
                    f = i.select,
                    d = i.unselect,
                    v = i.setItem,
                    y = u.includes(t);
                return Object(r.useEffect)((function() {
                    if (void 0 !== c) return s(t), v(t, n),
                        function() {
                            return m(t)
                        }
                }), [c]), a.a.createElement(o.s.CheckboxCell, {
                    checked: u.includes(t),
                    onChange: function() {
                        y ? d(t) : f(t)
                    }
                })
            }
        },
        1955: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                l = n(1706);
            t.a = function(e) {
                var t = e.type,
                    n = Object(r.useContext)(l.a),
                    i = n.isAllSelected,
                    c = n.selectEnabledAll,
                    u = n.unselectEnabledAll;
                return a.a.createElement(o.s.CheckboxCell, {
                    type: t,
                    checked: i,
                    onChange: function() {
                        i ? u() : c()
                    }
                })
            }
        },
        2050: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n(25);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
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
            var i = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function l(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        try {
                            c(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, i)
                    }
                    c((r = r.apply(e, t || [])).next())
                }))
            };
            t.a = function() {
                var e = o(Object(r.useState)([]), 2),
                    t = e[0],
                    l = e[1],
                    c = Object(r.useCallback)((function() {
                        return i(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r, o, l, i;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, n.e(1355).then(n.t.bind(null, 2277, 3));
                                    case 2:
                                        return t = e.sent, r = t.default, o = r.map((function(e) {
                                            return {
                                                label: e[0],
                                                isoCode: e[1],
                                                en_US: e[2],
                                                ko_KR: e[3],
                                                ja_JP: e[4],
                                                imgCode: e[7],
                                                imgSrc: "https://static.worksmobile.net/static/pwe/nworks/ico/ico_nation".concat(e[7], ".gif")
                                            }
                                        })), l = ["ko_KR", "ja_JP"].includes(a.a), i = o.map((function(e) {
                                            var t = "ko_KR" === a.a ? e.ko_KR : "ja_JP" === a.a ? e.ja_JP : e.en_US,
                                                n = t.toLowerCase();
                                            return l && (n += e.en_US.toLowerCase()), {
                                                name: t,
                                                key: "".concat(e.isoCode).concat(e.en_US),
                                                isoCode: e.isoCode,
                                                imgSrc: e.imgSrc,
                                                en_US: e.en_US,
                                                targetString: n
                                            }
                                        })), e.abrupt("return", i);
                                    case 8:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [a.a]);
                return Object(r.useEffect)((function() {
                    c().then((function(e) {
                        return l(e)
                    }))
                }), [c]), t
            }
        },
        2051: function(e, t, n) {
            "use strict";
            var r = n(10);
            t.a = [{
                label: r.a.t("accesspolicy.networkzone.tabtit"),
                link: "/security/conditional-access-policy/network-zone"
            }, {
                label: r.a.t("accesspolicy.serviceauth.tabtit"),
                link: "/security/conditional-access-policy/authority"
            }, {
                label: r.a.t("accesspolicy.policysetting.tabtit"),
                link: "/security/conditional-access-policy/policy"
            }]
        },
        2152: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                l = n.n(o),
                i = n(142),
                c = n(146),
                u = n(1746);
            t.a = function(e) {
                var t = e.countries,
                    n = e.selectedValue,
                    o = e.filterText,
                    s = e.onSelect,
                    m = e.cursor,
                    f = e.onChangeCursor,
                    d = e.onFocusItem,
                    v = e.onClickOutside,
                    y = e.style,
                    p = Object(i.d)((function(e) {
                        f(null), v(e)
                    })),
                    b = Object(r.useMemo)((function() {
                        if ("" === o) return t;
                        f(null);
                        var e = o.toLowerCase();
                        return t.filter((function(t) {
                            return t.targetString.includes(e)
                        }))
                    }), [t, o]);
                Object(r.useEffect)((function() {
                    null !== m && (m >= b.length ? f(0) : m < 0 ? f(b.length - 1) : (d(b[m]), Object(c.a)(p.current, m)))
                }), [m]);
                return 0 === b.length ? null : a.a.createElement("ul", {
                    className: "nation_list",
                    style: Object.assign({
                        display: "block"
                    }, null != y ? y : {}),
                    ref: p
                }, b.map((function(e, t) {
                    return a.a.createElement("li", {
                        key: e.key,
                        className: l()({
                            disabled: n.includes(e.isoCode),
                            focus: null !== m && t === m
                        }),
                        onClick: (r = e, function(e) {
                            e.stopPropagation(), s(r)
                        }),
                        onMouseOver: function() {
                            return f(t)
                        }
                    }, a.a.createElement("span", {
                        className: "nation"
                    }, a.a.createElement("img", {
                        src: e.imgSrc,
                        alt: e.name
                    }), a.a.createElement(u.a, {
                        keyword: null != o ? o : ""
                    }, e.name)));
                    var r
                })))
            }
        },
        2153: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return i
            }));
            var r, a = n(10),
                o = n(46),
                l = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, i)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                };
            ! function(e) {
                e.BLANK = "Enter the IP address or IP band", e.FORMAT = "Invalid IP format", e.PRIVATE_IP = "Enter the IP address or IP band that corresponds to the Global IP or NAT IP"
            }(r || (r = {}));
            var i = function(e, t) {
                return l(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                    var l, i, c, u, s;
                    return regeneratorRuntime.wrap((function(n) {
                        for (;;) switch (n.prev = n.next) {
                            case 0:
                                if (n.prev = 0, !t.includes(e)) {
                                    n.next = 3;
                                    break
                                }
                                return n.abrupt("return", {
                                    title: a.a.t("networksecurity.restrictip.input.ertxt.overlap")
                                });
                            case 3:
                                return n.next = 5, o.h.validateNetworkSecurityIp(e);
                            case 5:
                                return n.abrupt("return", void 0);
                            case 8:
                                if (n.prev = 8, n.t0 = n.catch(0), c = null !== (i = null === (l = n.t0.response) || void 0 === l ? void 0 : l.data) && void 0 !== i ? i : {}, u = c.code, s = c.message, "BAD_REQUEST" !== u) {
                                    n.next = 18;
                                    break
                                }
                                if (s !== r.BLANK) {
                                    n.next = 14;
                                    break
                                }
                                return n.abrupt("return", {
                                    title: a.a.t("networksecurity.restrictip.input.ertxt.none")
                                });
                            case 14:
                                if (s !== r.FORMAT) {
                                    n.next = 16;
                                    break
                                }
                                return n.abrupt("return", {
                                    title: a.a.t("networksecurity.restrictip.input.ertxt.incorrect")
                                });
                            case 16:
                                if (s !== r.PRIVATE_IP) {
                                    n.next = 18;
                                    break
                                }
                                return n.abrupt("return", {
                                    title: a.a.t("networksecurity.restrictip.input.ertxt.official")
                                });
                            case 18:
                                return n.abrupt("return", {
                                    title: a.a.t("default.error.msg"),
                                    description: "code: ".concat(u, ", message: ").concat(s)
                                });
                            case 19:
                            case "end":
                                return n.stop()
                        }
                    }), n, null, [
                        [0, 8]
                    ])
                })))
            }
        },
        2622: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return ae
            }));
            var r = n(0),
                a = n.n(r),
                o = n(214),
                l = n(7),
                i = n.n(l),
                c = n(139),
                u = n(1692),
                s = n(46),
                m = n(1733),
                f = n(44),
                d = n(15),
                v = n(1693),
                y = n(1706),
                p = n(1954),
                b = n(1955),
                h = n(1697),
                g = n(2050),
                E = n(1779),
                w = n(1924),
                O = n(2051),
                k = n(21),
                N = n.n(k),
                j = n(215),
                z = n(1694),
                C = n(1702),
                S = n(216),
                x = n(2152),
                _ = n(1698),
                A = n(10),
                I = function(e, t) {
                    var n = t.originalName,
                        r = t.registeredNames,
                        a = e.trim();
                    return 0 === a.length ? A.a.t("networkzone.layer.zone.name.helpertxt.noname") : r.includes(a) && a !== n ? A.a.t("networkzone.layer.zone.name.helpertxt.overlap") : void 0
                },
                T = function(e) {
                    if (0 === e.length) return A.a.t("networkzone.layer.zone.country.helpertxt.nocountry")
                },
                R = function(e) {
                    if (0 === e.length) return A.a.t("networkzone.layer.zone.ip.helpertxt.noip")
                },
                P = function(e, t) {
                    var n, r = t.originalData,
                        a = t.registeredNames;
                    if (e) {
                        var o = e.zoneName,
                            l = e.zoneType,
                            i = e.value,
                            c = null !== (n = null == r ? void 0 : r.zoneName) && void 0 !== n ? n : "",
                            u = {
                                zoneName: I(o, {
                                    originalName: c,
                                    registeredNames: a
                                }),
                                value: "COUNTRY" === l ? T(i) : R(i)
                            };
                        if (!Object.values(u).every((function(e) {
                                return void 0 === e
                            }))) return u
                    }
                };

            function U(e) {
                return function(e) {
                    if (Array.isArray(e)) return M(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return M(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? M(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                Z = Object(r.forwardRef)((function(e, t) {
                    var n = e.value,
                        l = e.onChange,
                        i = e.errorMessage,
                        u = L(e, ["value", "onChange", "errorMessage"]),
                        s = u.countries,
                        m = u.isCountryListOpened,
                        f = u.inputValue,
                        d = u.countryCursor,
                        v = u.focusedItem,
                        y = u.setIsCountryListOpened,
                        p = u.setInputValue,
                        b = u.setCountryCursor,
                        h = Object(c.a)().t,
                        g = Object(r.useMemo)((function() {
                            var e;
                            return null === (e = s.find((function(e) {
                                return e.name === f
                            }))) || void 0 === e ? void 0 : e.isoCode
                        }), [f]),
                        E = function(e) {
                            if (n.length >= 100) alert({
                                title: h("networksecurity.overseas.login.block.alert1")
                            });
                            else if ("" !== e && !n.includes(e)) {
                                var t = [e].concat(U(n));
                                l(t), y(!1), p(""), b(null)
                            }
                        },
                        w = function(e) {
                            return function() {
                                var t = n.filter((function(t) {
                                    return t !== e
                                }));
                                l(t)
                            }
                        };
                    return a.a.createElement("div", {
                        ref: t,
                        className: "item_value"
                    }, a.a.createElement(o.j, {
                        value: f,
                        placeholder: h("networksecurity.login.blocking.exempt.plhd"),
                        className: N()("lwds_input", {
                            invalid: !!i
                        }),
                        onKeyDown: function(e) {
                            var t, n;
                            if (m || y(!0), "ArrowDown" !== e.key)
                                if ("ArrowUp" !== e.key) "Enter" === e.key && (E(null != g ? g : ""), null !== d && p(null !== (n = null === (t = v.current) || void 0 === t ? void 0 : t.name) && void 0 !== n ? n : ""));
                                else {
                                    if (null === d) return;
                                    b(d - 1)
                                }
                            else b(null === d ? 0 : d + 1)
                        },
                        onChange: function(e) {
                            return p(e.target.value)
                        },
                        onFocus: function() {
                            return y(!0)
                        }
                    }, a.a.createElement(a.a.Fragment, null, a.a.createElement(o.d, {
                        label: h("common.add"),
                        disabled: !g,
                        onClick: function() {
                            g && E(g)
                        }
                    }), i && a.a.createElement("p", {
                        className: "msg"
                    }, i))), a.a.createElement("div", {
                        className: "entered_item"
                    }, n.map((function(e) {
                        var t = s.find((function(t) {
                            return t.isoCode === e
                        }));
                        if (t) {
                            var n = t.name,
                                r = t.imgSrc,
                                o = t.isoCode,
                                l = t.key;
                            return a.a.createElement("div", {
                                className: "zone_item nation",
                                key: l
                            }, a.a.createElement("img", {
                                src: r,
                                width: "105",
                                height: "105",
                                alt: n
                            }), a.a.createElement("span", {
                                className: "zone_text"
                            }, n), a.a.createElement("button", {
                                type: "button",
                                className: "btn_remove",
                                onClick: w(o)
                            }, a.a.createElement("i", {
                                className: "blind"
                            }, h("common.delete"))))
                        }
                    }))))
                })),
                q = n(2153);

            function K(e) {
                return function(e) {
                    if (Array.isArray(e)) return V(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || D(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || D(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function D(e, t) {
                if (e) {
                    if ("string" == typeof e) return V(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? V(e, t) : void 0
                }
            }

            function V(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var $ = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, i)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                B = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        o = e.errorMessage,
                        l = Object(c.a)().t,
                        i = Y(Object(r.useState)(""), 2),
                        u = i[0],
                        s = i[1];
                    return a.a.createElement("div", {
                        className: "item_value"
                    }, a.a.createElement("div", {
                        className: "lwds_tf_cover"
                    }, a.a.createElement("input", {
                        type: "text",
                        className: N()("lwds_input", {
                            invalid: !!o
                        }),
                        placeholder: l("networkzone.layer.zone.ip.placeholder"),
                        value: u,
                        onChange: function(e) {
                            var t = e.target;
                            return s(t.value)
                        }
                    }), a.a.createElement("button", {
                        type: "button",
                        className: "lwds_button",
                        disabled: !u.trim().length,
                        onClick: function() {
                            return $(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r, a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return r = u.trim(), e.next = 3, Object(q.a)(r, t);
                                        case 3:
                                            if (!(a = e.sent)) {
                                                e.next = 7;
                                                break
                                            }
                                            return Object(f.c)(Object.assign({
                                                type: "alert",
                                                onConfirm: f.c.close
                                            }, a)), e.abrupt("return");
                                        case 7:
                                            n([].concat(K(t), [r])), s("");
                                        case 9:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, l("networkzone.layer.ip.btn")), o && a.a.createElement("p", {
                        className: "msg"
                    }, o)), a.a.createElement("div", {
                        className: "entered_item"
                    }, null == t ? void 0 : t.map((function(e) {
                        return a.a.createElement("div", {
                            className: "zone_item",
                            key: e
                        }, a.a.createElement("span", {
                            className: "zone_text"
                        }, e), a.a.createElement("button", {
                            type: "button",
                            className: "btn_remove",
                            onClick: (r = e, function() {
                                var e = t.filter((function(e) {
                                    return e !== r
                                }));
                                n(e)
                            })
                        }, a.a.createElement("i", {
                            className: "blind"
                        }, "Remove")));
                        var r
                    }))))
                };

            function F(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return J(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? J(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var H = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function l(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, i)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                Q = {
                    value: "",
                    zoneName: "",
                    zoneDesc: "",
                    zoneSeq: 0,
                    zoneType: "COUNTRY"
                },
                W = function(e) {
                    var t, n, l = e.item,
                        i = e.registeredNames,
                        m = e.onClose,
                        f = !!l,
                        d = Object(c.a)().t,
                        v = F(Object(S.d)(null), 3),
                        y = v[0],
                        p = v[1],
                        b = v[2],
                        O = F(Object(C.a)(y), 1)[0],
                        k = Object(r.useMemo)((function() {
                            return !(!O.added && !O.removed)
                        }), [O]),
                        A = F(Object(S.d)(null), 3),
                        I = A[0],
                        T = A[1],
                        R = A[2],
                        U = Object(r.useRef)(null);
                    Object(r.useEffect)((function() {
                        b(null != l ? l : Q)
                    }), [l]);
                    var M = function() {
                            return H(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!k) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(_.a)();
                                        case 3:
                                            m();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        L = function(e) {
                            return function(t) {
                                t.target.checked && (p({
                                    zoneType: e,
                                    value: ""
                                }), T({
                                    zoneType: void 0,
                                    value: void 0
                                }))
                            }
                        },
                        q = Object(g.a)(),
                        K = F(Object(r.useState)(!1), 2),
                        Y = K[0],
                        D = K[1],
                        V = F(Object(r.useState)(""), 2),
                        $ = V[0],
                        J = V[1],
                        W = F(Object(r.useState)(null), 2),
                        G = W[0],
                        X = W[1],
                        ee = Object(r.useRef)(),
                        te = {
                            countries: q,
                            isCountryListOpened: Y,
                            inputValue: $,
                            countryCursor: G,
                            focusedItem: ee,
                            setIsCountryListOpened: D,
                            setInputValue: J,
                            setCountryCursor: X
                        };
                    return y ? a.a.createElement(z.a, null, a.a.createElement(j.a, {
                        className: "ly_common ly_page ly_setting_zone"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, d(f ? "networkzone.layer.editzone.tit" : "networkzone.layer.addzone.tit")), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(o.d, {
                        size: "large",
                        label: a.a.createElement(u.a, {
                            i18nKey: "common.cancel"
                        }),
                        onClick: M
                    }), a.a.createElement(o.d, {
                        size: "large",
                        type: "contained",
                        label: f ? a.a.createElement(u.a, {
                            i18nKey: "common.save"
                        }) : a.a.createElement(u.a, {
                            i18nKey: "common.add"
                        }),
                        onClick: function() {
                            return H(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (y) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            if (e.prev = 2, !(r = P(y, {
                                                    originalData: l,
                                                    registeredNames: i
                                                }))) {
                                                e.next = 7;
                                                break
                                            }
                                            return R(r), e.abrupt("return");
                                        case 7:
                                            if (!f) {
                                                e.next = 12;
                                                break
                                            }
                                            return e.next = 10, s.h.setNetworkZone(y.zoneSeq, y);
                                        case 10:
                                            e.next = 14;
                                            break;
                                        case 12:
                                            return e.next = 14, s.h.addNetworkZone(y);
                                        case 14:
                                            Object(h.a)(d("networkzone.layer.zone.toast.save")), m(y), e.next = 22;
                                            break;
                                        case 18:
                                            e.prev = 18, e.t0 = e.catch(2), "OVER_MAX_REQUEST_COUNT_NETWORK_ZONE" === (null !== (n = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data) && void 0 !== n ? n : {}).code && Object(w.c)();
                                        case 22:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [2, 18]
                                ])
                            })))
                        }
                    })), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "legend"
                    }, a.a.createElement("span", {
                        className: "required"
                    }, d("mmbr.mmbrinfo.required"))), a.a.createElement("div", {
                        className: "setting_zone_cover"
                    }, a.a.createElement("div", {
                        className: "option_item_cover"
                    }, a.a.createElement("div", {
                        className: "item_name required"
                    }, d("networkzone.layer.zone.name.lbl")), a.a.createElement("div", {
                        className: "item_value"
                    }, a.a.createElement("div", {
                        className: "tf_cover"
                    }, a.a.createElement("input", {
                        type: "text",
                        value: y.zoneName,
                        className: N()({
                            invalid: null == I ? void 0 : I.zoneName
                        }),
                        placeholder: d("networkzone.layer.zone.name.placeholder"),
                        onChange: function(e) {
                            var t = e.target.value;
                            p({
                                zoneName: t.slice(0, E.b.ZONE_NAME)
                            }), (null == I ? void 0 : I.zoneName) && T({
                                zoneName: void 0
                            })
                        }
                    }), a.a.createElement("span", {
                        className: "limit"
                    }, a.a.createElement("em", {
                        className: "cnt"
                    }, null !== (t = y.zoneName.length) && void 0 !== t ? t : 0), "/", E.b.ZONE_NAME)), (null == I ? void 0 : I.zoneName) && a.a.createElement("p", {
                        className: "msg"
                    }, I.zoneName))), a.a.createElement("div", {
                        className: "option_item_cover"
                    }, a.a.createElement("div", {
                        className: "item_name"
                    }, d("networkzone.layer.zone.desc.lbl")), a.a.createElement("div", {
                        className: "item_value"
                    }, a.a.createElement("div", {
                        className: "tf_cover"
                    }, a.a.createElement("textarea", {
                        value: y.zoneDesc,
                        onChange: function(e) {
                            var t = e.target.value;
                            p({
                                zoneDesc: t.slice(0, E.b.ZONE_DESC)
                            })
                        },
                        className: "",
                        placeholder: d("networkzone.layer.zone.desc.placeholder"),
                        cols: 60,
                        rows: 2
                    }), a.a.createElement("span", {
                        className: "limit"
                    }, a.a.createElement("em", {
                        className: "cnt"
                    }, null !== (n = y.zoneDesc.length) && void 0 !== n ? n : 0), "/", E.b.ZONE_DESC)))), a.a.createElement("div", {
                        className: "option_item_cover separate_above"
                    }, a.a.createElement("div", {
                        className: "item_name required"
                    }, d("networkzone.layer.zone.type.lbl")), a.a.createElement("div", {
                        className: "item_value"
                    }, a.a.createElement("div", {
                        className: "gray_box"
                    }, a.a.createElement(o.m, {
                        rootElementType: "span",
                        name: "networkZoneType",
                        checked: "COUNTRY" === y.zoneType,
                        label: d("networkzone.layer.zone.type.radiobtn.dynamic"),
                        onChange: L("COUNTRY")
                    }), a.a.createElement(o.m, {
                        rootElementType: "span",
                        name: "networkZoneType",
                        checked: "IP" === y.zoneType,
                        label: d("networkzone.layer.zone.type.radiobtn.ip"),
                        onChange: L("IP")
                    })))), "COUNTRY" === y.zoneType && a.a.createElement("div", {
                        className: "option_item_cover"
                    }, a.a.createElement("div", {
                        className: "item_name required"
                    }, d("networkzone.layer.zone.country.lbl")), a.a.createElement(Z, Object.assign({
                        ref: U,
                        value: y.value ? y.value.split(",") : [],
                        onChange: function(e) {
                            p({
                                value: e.join(",")
                            }), (null == I ? void 0 : I.value) && T({
                                value: void 0
                            })
                        },
                        errorMessage: null == I ? void 0 : I.value
                    }, te))), "IP" === y.zoneType && a.a.createElement("div", {
                        className: "option_item_cover"
                    }, a.a.createElement("div", {
                        className: "item_name required"
                    }, d("networkzone.layer.zone.ip.lbl")), a.a.createElement(B, {
                        value: y.value ? y.value.split(",") : [],
                        onChange: function(e) {
                            p({
                                value: e.join(",")
                            }), (null == I ? void 0 : I.value) && T({
                                value: void 0
                            })
                        },
                        errorMessage: null == I ? void 0 : I.value
                    })))), Y && U.current && a.a.createElement(x.a, {
                        countries: q,
                        selectedValue: y.value ? y.value.split(",") : [],
                        filterText: $,
                        onSelect: function(e) {
                            J(e.name), D(!1), X(null)
                        },
                        cursor: G,
                        onChangeCursor: function(e) {
                            return X(e)
                        },
                        onFocusItem: function(e) {
                            ee.current = e
                        },
                        onClickOutside: function(e) {
                            e.stopPropagation(), D(!1)
                        },
                        style: {
                            top: U.current.offsetTop + 38,
                            left: U.current.offsetLeft
                        }
                    }), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: M
                    }, a.a.createElement(u.a, {
                        i18nKey: "common.close"
                    })))) : null
                };

            function G(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ee = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function l(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        try {
                            c(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, i)
                    }
                    c((r = r.apply(e, t || [])).next())
                }))
            };

            function te(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ne(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ne(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ne(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var re = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function l(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        try {
                            c(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, i)
                    }
                    c((r = r.apply(e, t || [])).next())
                }))
            };

            function ae() {
                var e, t, n = this,
                    l = Object(c.a)().t,
                    k = Object(d.e)().ui.view,
                    N = Object(g.a)(),
                    j = Object(y.d)({
                        multiple: !0,
                        namespace: "namespace"
                    }),
                    z = j.hasSelected,
                    C = j.selectedIds,
                    S = j.unselectAll,
                    x = te(Object(r.useState)(), 2),
                    _ = x[0],
                    A = x[1],
                    I = te(Object(r.useState)(null), 2),
                    T = I[0],
                    R = I[1],
                    P = null !== (e = null == _ ? void 0 : _.totalItems) && void 0 !== e ? e : 0,
                    U = function() {
                        return ee(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, r, a, o, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Promise.all([s.h.getNetworkZones({
                                            sendAudit: !0
                                        }), s.h.getTotalNetworkZones(), s.h.getPolicies()]);
                                    case 2:
                                        return t = e.sent, n = G(t, 3), r = n[0], a = n[1], o = n[2], l = o.filter((function(e) {
                                            return null !== e.networkZoneSeq
                                        })).map((function(e) {
                                            return e.networkZoneSeq
                                        })), e.abrupt("return", {
                                            items: r.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    value: null === e.value ? "" : e.value
                                                })
                                            })),
                                            totalItems: a,
                                            seqListInUse: l
                                        });
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        }))).then((function(e) {
                            return A(e)
                        }))
                    };
                Object(r.useEffect)((function() {
                    U()
                }), []);
                var M = function(e) {
                    _ && (!!i.a.intersection(e, _.seqListInUse).length ? Object(w.d)() : Object(f.c)({
                        type: "alert",
                        title: l("networkzone.alert.deletezone.confirm.tit"),
                        description: l("networkzone.alert.deletezone.confirm.desc"),
                        onConfirm: function() {
                            return re(n, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, f.c.close(), t.next = 4, s.h.removeNetworkZones(e);
                                        case 4:
                                            Object(h.a)(l("networkzone.toast.deletezone")), S(), U(), t.next = 13;
                                            break;
                                        case 9:
                                            t.prev = 9, t.t0 = t.catch(0), a = null !== (r = null === (n = t.t0.response) || void 0 === n ? void 0 : n.data) && void 0 !== r ? r : {}, "USE_NETWORK_ZONE" === a.code && Object(w.d)();
                                        case 13:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, 9]
                                ])
                            })))
                        },
                        onCancel: f.c.close
                    }))
                };
                return a.a.createElement(v.c, {
                    breadcrumbs: [{
                        label: l("gnb.security")
                    }]
                }, a.a.createElement(v.b, Object.assign({
                    title: l("lnb.security.accesspolicy"),
                    className: "security fix_layout",
                    supportsSmallView: !1
                }, k === d.d.SMALL ? {} : {
                    tabs: O.a,
                    task: a.a.createElement(o.d, {
                        label: l("networkzone.add.btn"),
                        onClick: function() {
                            P >= E.a.ZONE ? Object(w.c)() : R({
                                item: void 0
                            })
                        },
                        type: "outlined"
                    })
                }), a.a.createElement("div", {
                    className: "security_view"
                }, a.a.createElement(y.a.Provider, {
                    value: j
                }, a.a.createElement(o.s, null, z && a.a.createElement(o.t, {
                    tasks: [{
                        label: a.a.createElement(u.a, {
                            i18nKey: "common.delete"
                        }),
                        color: "red",
                        onClick: function() {
                            M(C)
                        }
                    }]
                }), a.a.createElement(o.u, {
                    labels: [a.a.createElement(u.a, {
                        i18nKey: "networkzone.all",
                        components: [a.a.createElement("em", {
                            className: "point",
                            key: "0"
                        })],
                        values: {
                            n: P
                        }
                    })],
                    tasks: []
                }), a.a.createElement(o.s.Head, {
                    style: {
                        paddingRight: "2px"
                    }
                }, a.a.createElement(b.a, null), a.a.createElement(o.s.Cell, null, l("networkzone.table.column.name")), a.a.createElement(o.s.Cell, {
                    size: "xlarge"
                }, l("networkzone.table.column.type")), a.a.createElement(o.s.Cell, null, l("networkzone.table.column.detail")), a.a.createElement(o.s.Cell, {
                    size: "large"
                }, l("common.lbl.manage"))), (null == _ ? void 0 : _.items) && _.items.length > 0 && a.a.createElement(o.s.Body, null, _.items.map((function(e) {
                    var t = e.zoneSeq;
                    return a.a.createElement(o.s.Row, {
                        key: t,
                        checked: C.includes(t)
                    }, a.a.createElement(p.a, {
                        id: String(e.zoneSeq),
                        item: e
                    }), a.a.createElement(o.s.Cell, null, a.a.createElement("span", {
                        className: "ellipsis bold"
                    }, e.zoneName)), a.a.createElement(o.s.Cell, {
                        size: "xlarge",
                        cellTitle: l("networkzone.table.column.type")
                    }, "IP" === e.zoneType && l("networkzone.table.row.iptype.lbl"), "COUNTRY" === e.zoneType && l("networkzone.table.row.dynamictype.lbl")), a.a.createElement(o.s.Cell, {
                        cellTitle: l("networkzone.table.column.detail")
                    }, a.a.createElement("span", {
                        className: "ellipsis_line2"
                    }, "COUNTRY" === e.zoneType ? e.value.split(",").map((function(e) {
                        var t, n = N.find((function(t) {
                            return t.isoCode === e
                        }));
                        return null !== (t = null == n ? void 0 : n.name) && void 0 !== t ? t : ""
                    })).join(",") : e.value)), a.a.createElement(o.s.Cell, {
                        size: "large",
                        cellTitle: l("common.lbl.manage")
                    }, a.a.createElement("span", {
                        className: "links"
                    }, a.a.createElement(m.a, {
                        href: "#",
                        onClick: function() {
                            return function(e) {
                                R({
                                    item: null == _ ? void 0 : _.items.find((function(t) {
                                        return t.zoneSeq === e
                                    }))
                                })
                            }(t)
                        }
                    }, l("networkzone.table.row.edit.row.btn")), a.a.createElement(m.a, {
                        className: "color_red",
                        href: "#",
                        onClick: function() {
                            return M([t])
                        }
                    }, l("neworkzone.table.row.delete.btn")))))
                }))), (null == _ ? void 0 : _.items) && 0 === _.items.length && a.a.createElement(o.h, {
                    icon: "data",
                    title: l("networkzone.emptytxt.tit"),
                    desc: l("networkzone.emptytxt.desc")
                }))))), T && a.a.createElement(W, {
                    item: T.item,
                    registeredNames: (null !== (t = null == _ ? void 0 : _.items) && void 0 !== t ? t : []).map((function(e) {
                        return e.zoneName
                    })),
                    onClose: function(e) {
                        e && U(), R(null)
                    }
                }))
            }
        }
    }
]);
//# sourceMappingURL=1191.dfd854835b2ea53d3608.js.map