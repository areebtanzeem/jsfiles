(window.webpackJsonp = window.webpackJsonp || []).push([
    [1268], {
        2149: function(e, t, r) {
            "use strict";
            var n = r(0),
                a = r.n(n),
                o = r(12),
                u = r.n(o),
                c = r(139),
                i = r(1712),
                s = r(1696),
                l = r(1703),
                f = r(175),
                b = r(1697),
                p = r(47),
                m = r(1698),
                d = r(1722),
                y = r(2058),
                h = r(2095),
                v = r(2087);

            function g(e) {
                return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function w(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function O(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? w(Object(r), !0).forEach((function(t) {
                        j(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : w(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function j(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != g(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != g(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function S(e, t, r, n, a, o, u) {
                try {
                    var c = e[o](u),
                        i = c.value
                } catch (e) {
                    return void r(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(n, a)
            }

            function k(e) {
                return function() {
                    var t = this,
                        r = arguments;
                    return new Promise((function(n, a) {
                        var o = e.apply(t, r);

                        function u(e) {
                            S(o, n, a, u, c, "next", e)
                        }

                        function c(e) {
                            S(o, n, a, u, c, "throw", e)
                        }
                        u(void 0)
                    }))
                }
            }

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, u, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (u = r.return(), Object(u) !== u)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return A(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? A(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var E = "/contact/adminapi/v1/worksats/WORKSAT/users",
                R = {
                    url: E,
                    params: p.a
                };

            function I(e) {
                var t = e.onUpdateTask,
                    r = e.onSelection,
                    o = e.useAuthority,
                    u = Object(c.a)().t,
                    p = Object(i.a)(R, (function(e) {
                        return e.data
                    })),
                    g = x(Object(n.useState)(null), 2),
                    w = g[0],
                    j = g[1],
                    S = Object(s.c)(),
                    A = p.data,
                    I = Object(l.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: k(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(m.a)();
                                        case 3:
                                            I.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, u("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: k(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Object(y.d)();
                                        case 2:
                                            return t.prev = 2, f.a.show(), t.next = 6, S.post(E, e.selectedItems.map((function(e) {
                                                return e.id
                                            })));
                                        case 6:
                                            j(Date.now()), t.next = 12;
                                            break;
                                        case 9:
                                            t.prev = 9, t.t0 = t.catch(2), p.reloadData();
                                        case 12:
                                            return t.prev = 12, I.close(), t.finish(12);
                                        case 15:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [2, 9, 12, 15]
                                ])
                            })))
                        }, u("common.confirm")))
                    }));
                return Object(n.useEffect)((function() {
                    return function() {
                        f.a && f.a.hide()
                    }
                }), []), Object(n.useEffect)((function() {
                    A ? f.a.hide() : f.a.show()
                }), [A]), Object(n.useEffect)((function() {
                    t(a.a.createElement(v.a, {
                        failCount: A && A.failCount ? A.failCount : 0,
                        isAllMembers: "ALL_MEMBERS" === o,
                        getRetryableCount: function() {
                            return S.get("".concat(E, "/retry/count"))
                        },
                        onAdd: function() {
                            I.open()
                        },
                        onRetry: k(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, f.a.show(), e.next = 4, S.put("".concat(E, "/retry"));
                                    case 4:
                                        j(Date.now()), e.next = 10;
                                        break;
                                    case 7:
                                        e.prev = 7, e.t0 = e.catch(0), console.warn(e.t0);
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 7]
                            ])
                        })))
                    }))
                }), [A, o]), a.a.createElement(d.c, {
                    list: A && A.results || [],
                    idName: "userId",
                    labelName: "name",
                    onChange: r,
                    onLimit: y.b
                }, a.a.createElement(h.a, {
                    worksAtType: "WORKSAT",
                    data: p.data,
                    updateTime: w,
                    useAuthority: o,
                    onChange: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        f.a.show(), p.reloadData(O(O({}, R), {}, {
                            params: e
                        }))
                    },
                    onChangeItem: function() {
                        f.a.show(), p.reloadData()
                    },
                    onDelete: function() {
                        var e = k(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(y.h)(t.length);
                                    case 2:
                                        return f.a.show(), e.next = 5, S.delete(E, {
                                            data: t.map((function(e) {
                                                return e.userId
                                            }))
                                        });
                                    case 5:
                                        p.reloadData(), Object(b.a)(u("security.extmsg.toast.lwdeletecomplete"));
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    onRetry: function() {
                        var e = k(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, f.a.show(), e.next = 4, S.put("".concat(E, "/").concat(t.userId, "/retry"));
                                    case 4:
                                        return p.reloadData(), e.abrupt("return", !0);
                                    case 8:
                                        return e.prev = 8, e.t0 = e.catch(0), e.abrupt("return", !1);
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 8]
                            ])
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    onRefresh: function() {
                        return p.reloadData()
                    }
                }))
            }
            I.propTypes = {
                onUpdateTask: u.a.func,
                onSelection: u.a.func,
                useAuthority: u.a.oneOf("ALL_MEMBERS", "EACH_MEMBER")
            }, I.defaultProps = {
                onSelection: function() {}
            }, t.a = I
        },
        2155: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return y
            })), r.d(t, "c", (function() {
                return h
            })), r.d(t, "a", (function() {
                return v
            }));
            var n = r(0),
                a = r.n(n),
                o = r(214),
                u = r(10),
                c = r(12),
                i = r.n(c),
                s = r(139),
                l = r(31),
                f = r(1712),
                b = r(1949),
                p = r(1693);

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, u, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (u = r.return(), Object(u) !== u)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var y = "/security/external-messaging/line",
                h = "/security/external-messaging/works";

            function v(e) {
                var t = e.tab,
                    r = e.task,
                    c = e.headless,
                    i = e.children,
                    d = Object(s.a)().t,
                    v = Object(l.h)(),
                    g = Object(f.a)({
                        url: "/contact/adminapi/v1/worksats/configs",
                        params: {
                            sendAudit: !1
                        }
                    }, (function(e) {
                        var t = e.data;
                        return {
                            useLine: t.lineEnable,
                            useWorks: t.worksAtEnable
                        }
                    })),
                    w = m(Object(n.useState)([]), 2),
                    O = w[0],
                    j = w[1],
                    S = m(Object(n.useState)(!1), 2),
                    k = S[0],
                    x = S[1];
                return Object(b.a)({
                    excludeStatues: ["RESIGN", "AWAITING"]
                }), Object(n.useEffect)((function() {
                    var e = g.data;
                    if (e) {
                        var t = location.href;
                        if (t.includes(y) && !e.useLine) return void(e.useWorks ? v.replace(h) : x(!0));
                        if (t.includes(h) && !e.useWorks) return void x(!0);
                        var r = [];
                        e.useLine && r.push({
                            label: "LINE",
                            link: y
                        }), e.useWorks && r.push({
                            label: u.a.t("security.extmsg.lw.tabtit"),
                            link: h
                        }), j(r)
                    }
                    x(!1)
                }), [g.data, location.hash]), a.a.createElement(p.c, {
                    breadcrumbs: [{
                        label: u.a.t("gnb.security")
                    }]
                }, a.a.createElement(p.b, {
                    className: "service fix_layout",
                    title: u.a.t("security.extmsg.auth.pgtit"),
                    guide: "/adm-secmsext-qm",
                    tabs: O,
                    tab: t,
                    titleTask: !k && r,
                    headless: c
                }, k && a.a.createElement(o.i, {
                    title: d("security.extmsg.notuse.title"),
                    desc: d("security.extmsg.notuse.subtitle"),
                    linkLabel: d("security.extmsg.notuse.setting.link"),
                    onClickLink: function() {
                        return v.push("/service/message/external")
                    }
                }), !k && g.data && i))
            }
            v.propTypes = {
                tab: i.a.string.isRequired,
                task: i.a.node,
                headless: i.a.bool,
                children: i.a.node.isRequired
            }
        },
        2494: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, "default", (function() {
                return b
            }));
            var n = r(0),
                a = r.n(n),
                o = r(141),
                u = r(216),
                c = r(2149),
                i = r(2155);

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, u, c = [],
                            i = !0,
                            s = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (u = r.return(), Object(u) !== u)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? l(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var f = function(e, t, r, n) {
                return new(r || (r = Promise))((function(a, o) {
                    function u(e) {
                        try {
                            i(n.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        try {
                            i(n.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(u, c)
                    }
                    i((n = n.apply(e, t || [])).next())
                }))
            };

            function b() {
                var e = this,
                    t = s(Object(n.useState)(null), 2),
                    r = t[0],
                    l = t[1],
                    b = s(Object(n.useState)(!1), 2),
                    p = b[0],
                    m = b[1],
                    d = Object(u.b)((function() {
                        return f(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, o.f.getExternalMessageConfig();
                                    case 2:
                                        return t = e.sent, r = t.worksAtUseAuthority, e.abrupt("return", r);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }));
                return a.a.createElement(i.a, {
                    tab: i.c,
                    task: r,
                    headless: p
                }, a.a.createElement(c.a, {
                    onSelection: function(e) {
                        return m(!!e.length)
                    },
                    onUpdateTask: function(e) {
                        return l(e)
                    },
                    useAuthority: d
                }))
            }
        }
    }
]);
//# sourceMappingURL=1268.7225138b98db132b0e7b.js.map