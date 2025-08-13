(window.webpackJsonp = window.webpackJsonp || []).push([
    [1267], {
        2148: function(e, t, r) {
            "use strict";
            var n = r(0),
                a = r.n(n),
                o = r(10),
                u = r(12),
                c = r.n(u),
                i = r(139),
                s = r(1712),
                l = r(1696),
                f = r(1703),
                b = r(175),
                p = r(1697),
                m = r(47),
                d = r(1698),
                y = r(1722),
                h = r(2058),
                v = r(2095),
                g = r(2087);

            function w(e) {
                return (w = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function O(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function j(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? O(Object(r), !0).forEach((function(t) {
                        S(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : O(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function S(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != w(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != w(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == w(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function k(e, t, r, n, a, o, u) {
                try {
                    var c = e[o](u),
                        i = c.value
                } catch (e) {
                    return void r(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(n, a)
            }

            function x(e) {
                return function() {
                    var t = this,
                        r = arguments;
                    return new Promise((function(n, a) {
                        var o = e.apply(t, r);

                        function u(e) {
                            k(o, n, a, u, c, "next", e)
                        }

                        function c(e) {
                            k(o, n, a, u, c, "throw", e)
                        }
                        u(void 0)
                    }))
                }
            }

            function E(e, t) {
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
            var R = "/contact/adminapi/v1/worksats/LINE/users",
                I = {
                    url: R,
                    params: m.a
                };

            function C(e) {
                var t = e.onUpdateTask,
                    r = e.onSelection,
                    u = e.useAuthority,
                    c = Object(i.a)().t,
                    m = Object(s.a)(I, (function(e) {
                        return e.data
                    })),
                    w = E(Object(n.useState)(null), 2),
                    O = w[0],
                    S = w[1],
                    k = Object(l.c)(),
                    A = m.data,
                    C = Object(f.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: x(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(d.a)();
                                        case 3:
                                            C.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, c("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: x(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Object(h.c)();
                                        case 2:
                                            return t.prev = 2, b.a.show(), t.next = 6, k.post(R, e.selectedItems.map((function(e) {
                                                return e.id
                                            })));
                                        case 6:
                                            S(Date.now()), t.next = 12;
                                            break;
                                        case 9:
                                            t.prev = 9, t.t0 = t.catch(2), m.reloadData();
                                        case 12:
                                            return t.prev = 12, C.close(), t.finish(12);
                                        case 15:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [2, 9, 12, 15]
                                ])
                            })))
                        }, c("common.confirm")))
                    }));
                return Object(n.useEffect)((function() {
                    return function() {
                        b.a && b.a.hide()
                    }
                }), []), Object(n.useEffect)((function() {
                    A ? b.a.hide() : b.a.show()
                }), [A]), Object(n.useEffect)((function() {
                    t(a.a.createElement(g.a, {
                        failCount: A && A.failCount ? A.failCount : 0,
                        isAllMembers: "ALL_MEMBERS" === u,
                        getRetryableCount: function() {
                            return k.get("".concat(R, "/retry/count"))
                        },
                        onAdd: function() {
                            C.open()
                        },
                        onRetry: x(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, b.a.show(), e.next = 4, k.put("".concat(R, "/retry"));
                                    case 4:
                                        S(Date.now()), e.next = 10;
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
                }), [A, u]), a.a.createElement(y.c, {
                    list: A && A.results || [],
                    idName: "userId",
                    labelName: "name",
                    onChange: r,
                    onLimit: h.b
                }, a.a.createElement(v.a, {
                    worksAtType: "LINE",
                    data: A,
                    updateTime: O,
                    useAuthority: u,
                    onChange: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        b.a.show(), m.reloadData(j(j({}, I), {}, {
                            params: e
                        }))
                    },
                    onChangeItem: function() {
                        b.a.show(), m.reloadData()
                    },
                    onDelete: function() {
                        var e = x(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(h.g)(t.length);
                                    case 2:
                                        return b.a.show(), e.next = 5, k.delete(R, {
                                            data: t.map((function(e) {
                                                return e.userId
                                            }))
                                        });
                                    case 5:
                                        m.reloadData(), Object(p.a)(o.a.t("security.extmsg.toast.linedeletecomplete"));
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
                        var e = x(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, b.a.show(), e.next = 4, k.put("".concat(R, "/").concat(t.userId, "/retry"));
                                    case 4:
                                        return m.reloadData(), e.abrupt("return", !0);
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
                        return m.reloadData()
                    }
                }))
            }
            C.propTypes = {
                onUpdateTask: c.a.func,
                onSelection: c.a.func,
                useAuthority: c.a.oneOf("ALL_MEMBERS", "EACH_MEMBER")
            }, C.defaultProps = {
                onSelection: function() {}
            }, t.a = C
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
        2493: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, "default", (function() {
                return b
            }));
            var n = r(0),
                a = r.n(n),
                o = r(141),
                u = r(216),
                c = r(2148),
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
                                        return t = e.sent, r = t.lineUseAuthority, e.abrupt("return", r);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }));
                return a.a.createElement(i.a, {
                    tab: i.b,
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
//# sourceMappingURL=1267.650539f95ec6fc6a5cd2.js.map