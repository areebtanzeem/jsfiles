(window.webpackJsonp = window.webpackJsonp || []).push([
    [1226], {
        1716: function(e, t, n) {
            "use strict";
            var r = n(1708),
                a = n(4),
                o = {
                    board: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    message: {
                        type: r.d.SOME_FREE
                    },
                    "message-folder": {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.DRIVE]
                    },
                    calendar: {
                        type: r.d.SOME_FREE
                    },
                    contact: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: r.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: r.d.ALL_FREE
                    },
                    drive: {
                        type: r.d.ALL_FREE
                    },
                    form: {
                        type: r.d.SOME_FREE
                    },
                    bot: {
                        type: r.d.SOME_FREE
                    },
                    template: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "video-conference": {
                        type: r.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(r.e)({
                    freePlanInfo: o
                })
            }
        },
        2147: function(e, t, n) {
            "use strict";
            var r, a = n(0),
                o = n.n(a),
                i = n(1691),
                u = n(6);

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = [{
                label: o.a.createElement(i.a, null, (function(e) {
                    return e("message.general.tabtit")
                })),
                link: "/service/message/general"
            }].concat(function(e) {
                if (Array.isArray(e)) return c(e)
            }(r = u.e ? [] : [{
                label: o.a.createElement(i.a, null, (function(e) {
                    return e("message.extmsg.pgtit")
                })),
                link: "/service/message/external"
            }]) || function(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }(r) || function(e, t) {
                if (e) {
                    if ("string" == typeof e) return c(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
                }
            }(r) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }())
        },
        2148: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(10),
                i = n(12),
                u = n.n(i),
                c = n(139),
                l = n(1712),
                s = n(1696),
                m = n(1703),
                f = n(175),
                p = n(1697),
                d = n(47),
                b = n(1698),
                g = n(1722),
                v = n(2058),
                y = n(2095),
                h = n(2087);

            function E(e) {
                return (E = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function w(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function A(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? w(Object(n), !0).forEach((function(t) {
                        O(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : w(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != E(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != E(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == E(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function k(e, t, n, r, a, o, i) {
                try {
                    var u = e[o](i),
                        c = u.value
                } catch (e) {
                    return void n(e)
                }
                u.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function j(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            k(o, r, a, i, u, "next", e)
                        }

                        function u(e) {
                            k(o, r, a, i, u, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return S(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var C = "/contact/adminapi/v1/worksats/LINE/users",
                R = {
                    url: C,
                    params: d.a
                };

            function L(e) {
                var t = e.onUpdateTask,
                    n = e.onSelection,
                    i = e.useAuthority,
                    u = Object(c.a)().t,
                    d = Object(l.a)(R, (function(e) {
                        return e.data
                    })),
                    E = x(Object(r.useState)(null), 2),
                    w = E[0],
                    O = E[1],
                    k = Object(s.c)(),
                    S = d.data,
                    L = Object(m.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: j(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(b.a)();
                                        case 3:
                                            L.close();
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
                            onClick: j(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Object(v.c)();
                                        case 2:
                                            return t.prev = 2, f.a.show(), t.next = 6, k.post(C, e.selectedItems.map((function(e) {
                                                return e.id
                                            })));
                                        case 6:
                                            O(Date.now()), t.next = 12;
                                            break;
                                        case 9:
                                            t.prev = 9, t.t0 = t.catch(2), d.reloadData();
                                        case 12:
                                            return t.prev = 12, L.close(), t.finish(12);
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
                return Object(r.useEffect)((function() {
                    return function() {
                        f.a && f.a.hide()
                    }
                }), []), Object(r.useEffect)((function() {
                    S ? f.a.hide() : f.a.show()
                }), [S]), Object(r.useEffect)((function() {
                    t(a.a.createElement(h.a, {
                        failCount: S && S.failCount ? S.failCount : 0,
                        isAllMembers: "ALL_MEMBERS" === i,
                        getRetryableCount: function() {
                            return k.get("".concat(C, "/retry/count"))
                        },
                        onAdd: function() {
                            L.open()
                        },
                        onRetry: j(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, f.a.show(), e.next = 4, k.put("".concat(C, "/retry"));
                                    case 4:
                                        O(Date.now()), e.next = 10;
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
                }), [S, i]), a.a.createElement(g.c, {
                    list: S && S.results || [],
                    idName: "userId",
                    labelName: "name",
                    onChange: n,
                    onLimit: v.b
                }, a.a.createElement(y.a, {
                    worksAtType: "LINE",
                    data: S,
                    updateTime: w,
                    useAuthority: i,
                    onChange: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        f.a.show(), d.reloadData(A(A({}, R), {}, {
                            params: e
                        }))
                    },
                    onChangeItem: function() {
                        f.a.show(), d.reloadData()
                    },
                    onDelete: function() {
                        var e = j(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(v.g)(t.length);
                                    case 2:
                                        return f.a.show(), e.next = 5, k.delete(C, {
                                            data: t.map((function(e) {
                                                return e.userId
                                            }))
                                        });
                                    case 5:
                                        d.reloadData(), Object(p.a)(o.a.t("security.extmsg.toast.linedeletecomplete"));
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
                        var e = j(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, f.a.show(), e.next = 4, k.put("".concat(C, "/").concat(t.userId, "/retry"));
                                    case 4:
                                        return d.reloadData(), e.abrupt("return", !0);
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
                        return d.reloadData()
                    }
                }))
            }
            L.propTypes = {
                onUpdateTask: u.a.func,
                onSelection: u.a.func,
                useAuthority: u.a.oneOf("ALL_MEMBERS", "EACH_MEMBER")
            }, L.defaultProps = {
                onSelection: function() {}
            }, t.a = L
        },
        2149: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(12),
                i = n.n(o),
                u = n(139),
                c = n(1712),
                l = n(1696),
                s = n(1703),
                m = n(175),
                f = n(1697),
                p = n(47),
                d = n(1698),
                b = n(1722),
                g = n(2058),
                v = n(2095),
                y = n(2087);

            function h(e) {
                return (h = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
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

            function w(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? E(Object(n), !0).forEach((function(t) {
                        A(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : E(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function A(e, t, n) {
                return (t = function(e) {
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
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function O(e, t, n, r, a, o, i) {
                try {
                    var u = e[o](i),
                        c = u.value
                } catch (e) {
                    return void n(e)
                }
                u.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function k(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            O(o, r, a, i, u, "next", e)
                        }

                        function u(e) {
                            O(o, r, a, i, u, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return x(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? x(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var S = "/contact/adminapi/v1/worksats/WORKSAT/users",
                C = {
                    url: S,
                    params: p.a
                };

            function R(e) {
                var t = e.onUpdateTask,
                    n = e.onSelection,
                    o = e.useAuthority,
                    i = Object(u.a)().t,
                    p = Object(c.a)(C, (function(e) {
                        return e.data
                    })),
                    h = j(Object(r.useState)(null), 2),
                    E = h[0],
                    A = h[1],
                    O = Object(l.c)(),
                    x = p.data,
                    R = Object(s.g)((function(e) {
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
                                            return t.next = 3, Object(d.a)();
                                        case 3:
                                            R.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, i("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: k(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Object(g.d)();
                                        case 2:
                                            return t.prev = 2, m.a.show(), t.next = 6, O.post(S, e.selectedItems.map((function(e) {
                                                return e.id
                                            })));
                                        case 6:
                                            A(Date.now()), t.next = 12;
                                            break;
                                        case 9:
                                            t.prev = 9, t.t0 = t.catch(2), p.reloadData();
                                        case 12:
                                            return t.prev = 12, R.close(), t.finish(12);
                                        case 15:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [2, 9, 12, 15]
                                ])
                            })))
                        }, i("common.confirm")))
                    }));
                return Object(r.useEffect)((function() {
                    return function() {
                        m.a && m.a.hide()
                    }
                }), []), Object(r.useEffect)((function() {
                    x ? m.a.hide() : m.a.show()
                }), [x]), Object(r.useEffect)((function() {
                    t(a.a.createElement(y.a, {
                        failCount: x && x.failCount ? x.failCount : 0,
                        isAllMembers: "ALL_MEMBERS" === o,
                        getRetryableCount: function() {
                            return O.get("".concat(S, "/retry/count"))
                        },
                        onAdd: function() {
                            R.open()
                        },
                        onRetry: k(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, m.a.show(), e.next = 4, O.put("".concat(S, "/retry"));
                                    case 4:
                                        A(Date.now()), e.next = 10;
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
                }), [x, o]), a.a.createElement(b.c, {
                    list: x && x.results || [],
                    idName: "userId",
                    labelName: "name",
                    onChange: n,
                    onLimit: g.b
                }, a.a.createElement(v.a, {
                    worksAtType: "WORKSAT",
                    data: p.data,
                    updateTime: E,
                    useAuthority: o,
                    onChange: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        m.a.show(), p.reloadData(w(w({}, C), {}, {
                            params: e
                        }))
                    },
                    onChangeItem: function() {
                        m.a.show(), p.reloadData()
                    },
                    onDelete: function() {
                        var e = k(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, Object(g.h)(t.length);
                                    case 2:
                                        return m.a.show(), e.next = 5, O.delete(S, {
                                            data: t.map((function(e) {
                                                return e.userId
                                            }))
                                        });
                                    case 5:
                                        p.reloadData(), Object(f.a)(i("security.extmsg.toast.lwdeletecomplete"));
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
                                        return e.prev = 0, m.a.show(), e.next = 4, O.put("".concat(S, "/").concat(t.userId, "/retry"));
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
            R.propTypes = {
                onUpdateTask: i.a.func,
                onSelection: i.a.func,
                useAuthority: i.a.oneOf("ALL_MEMBERS", "EACH_MEMBER")
            }, R.defaultProps = {
                onSelection: function() {}
            }, t.a = R
        },
        2489: function(e, t, n) {
            "use strict";
            /*!
             * escape-html
             * Copyright(c) 2012-2013 TJ Holowaychuk
             * Copyright(c) 2015 Andreas Lubbe
             * Copyright(c) 2015 Tiancheng "Timothy" Gu
             * MIT Licensed
             */
            var r = /["'&<>]/;
            e.exports = function(e) {
                var t, n = "" + e,
                    a = r.exec(n);
                if (!a) return n;
                var o = "",
                    i = 0,
                    u = 0;
                for (i = a.index; i < n.length; i++) {
                    switch (n.charCodeAt(i)) {
                        case 34:
                            t = "&quot;";
                            break;
                        case 38:
                            t = "&amp;";
                            break;
                        case 39:
                            t = "&#39;";
                            break;
                        case 60:
                            t = "&lt;";
                            break;
                        case 62:
                            t = "&gt;";
                            break;
                        default:
                            continue
                    }
                    u !== i && (o += n.substring(u, i)), u = i + 1, o += t
                }
                return u !== i ? o + n.substring(u, i) : o
            }
        },
        2619: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                o = n(10),
                i = n(141),
                u = n(1949),
                c = n(44),
                l = n(1711),
                s = n(1693),
                m = n(1697),
                f = n(108),
                p = n(1698),
                d = n(1716),
                b = n(1783),
                g = n(2147),
                v = n(139),
                y = n(1692),
                h = n(15),
                E = n(25),
                w = n(214),
                A = function(e) {
                    var t, n, r, o = e.id,
                        i = e.editing,
                        u = e.count,
                        c = void 0 === u ? {
                            USE: 0,
                            FAIL: 0
                        } : u,
                        l = e.authority,
                        s = e.useAutoAssign,
                        m = e.onChangeAuthority,
                        f = e.onChangeUseAutoAssign,
                        p = e.onClickManage,
                        d = Object(v.a)().t;
                    return i ? a.a.createElement("div", {
                        className: "setting"
                    }, a.a.createElement(w.m, {
                        name: "".concat(o, "-ALL_MEMBERS"),
                        checked: "ALL_MEMBERS" === l,
                        onChange: function() {
                            return m("ALL_MEMBERS")
                        },
                        label: d("message.extmsg.permission.all")
                    }), a.a.createElement(w.m, {
                        name: "".concat(o, "-EACH_MEMBER"),
                        checked: "EACH_MEMBER" === l,
                        onChange: function() {
                            return m("EACH_MEMBER")
                        },
                        label: d("message.extmsg.permission.member")
                    }), "EACH_MEMBER" === l && a.a.createElement("div", {
                        className: "sub_option_box"
                    }, a.a.createElement("div", {
                        className: "sub_option_title"
                    }, d("message.extmsg.auto.lbl")), a.a.createElement(w.r, {
                        label: "toggle",
                        checked: s,
                        onChange: function(e) {
                            var t = e.target;
                            return f(t.checked)
                        }
                    }))) : a.a.createElement("div", {
                        className: "set"
                    }, "ALL_MEMBERS" === l && a.a.createElement("p", null, d("message.extmsg.permission.all"), " (", a.a.createElement(y.a, {
                        i18nKey: "message.extmsg.status.mmbrcount.n3",
                        values: {
                            N: null !== (t = c.FAIL) && void 0 !== t ? t : 0
                        },
                        components: [a.a.createElement("em", {
                            key: "0",
                            className: "alert"
                        })]
                    }), ")"), "EACH_MEMBER" === l && a.a.createElement(a.a.Fragment, null, a.a.createElement("p", null, d("message.extmsg.permission.member"), " (", a.a.createElement(y.a, {
                        i18nKey: "message.extmsg.status.mmbrcount.n2",
                        values: {
                            N: null !== (n = c.USE) && void 0 !== n ? n : 0,
                            M: null !== (r = c.FAIL) && void 0 !== r ? r : 0
                        },
                        components: [a.a.createElement("em", {
                            key: "0",
                            className: "point"
                        }), a.a.createElement("em", {
                            key: "1",
                            className: "alert"
                        })]
                    }), ")"), a.a.createElement("p", null, d("message.extmsg.auto.lbl"), " ", a.a.createElement("em", {
                        className: "point"
                    }, d(s ? "common.use" : "common.notuse")))), a.a.createElement("p", null), p ? a.a.createElement(w.d, {
                        label: d("message.extmsg.btn.usermanage"),
                        onClick: p,
                        size: "medium"
                    }) : a.a.createElement(w.c, {
                        active: !0,
                        direction: "right_bottom",
                        icon: a.a.createElement(w.d, {
                            label: d("message.extmsg.btn.usermanage"),
                            disabled: !0,
                            size: "medium"
                        })
                    }, a.a.createElement(w.c.Message, null, d("message.extmsg.btn.usermanage_tooltip"))))
                },
                O = n(2489),
                k = n.n(O),
                j = n(37),
                x = n(215),
                S = n(1694);

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return R(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function R(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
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
                            }))).then(i, u)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                M = function(e) {
                    var t = e.text,
                        n = e.onUpdate,
                        i = e.onClose,
                        u = C(Object(r.useState)(t.length), 2),
                        l = u[0],
                        s = u[1],
                        m = Object(r.useRef)(null);
                    return a.a.createElement(S.a, null, a.a.createElement(x.a, {
                        className: "ly_common ly_page ly_talk_msg"
                    }, a.a.createElement("div", {
                        className: "tit_box"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, o.a.t("message.extmsg.welcome.modify.title"))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: i
                    }, o.a.t("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return L(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (t = m.current) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 3:
                                            if ((r = t.value.trim()).length) {
                                                e.next = 9;
                                                break
                                            }
                                            return e.next = 7, Object(c.c)((function(e) {
                                                return {
                                                    type: "alert",
                                                    title: o.a.t("message.extmsg.welcome.modify.alert"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 7:
                                            return t.focus(), e.abrupt("return");
                                        case 9:
                                            n(r);
                                        case 10:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, o.a.t("common.save"))), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "msg_box"
                    }, a.a.createElement("div", {
                        className: "msg"
                    }, a.a.createElement("textarea", {
                        ref: m,
                        maxLength: 500,
                        placeholder: o.a.t("message.extmsg.welcome.modify.ph"),
                        defaultValue: t,
                        onChange: function(e) {
                            var t = e.target.value,
                                n = t.length;
                            if (500 < n) {
                                if (!m.current) return;
                                return m.current.value = t.substring(0, 500), void s(500)
                            }
                            s(n)
                        }
                    })), a.a.createElement("div", {
                        className: "chk_byte"
                    }, a.a.createElement("em", null, l), "/", 500))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: i
                    }, o.a.t("common.close"))))
                };

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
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
            var U = function(e) {
                    var t = e.text,
                        n = e.onChange,
                        i = _(Object(r.useState)(!1), 2),
                        u = i[0],
                        c = i[1];

                    function l() {
                        c(!1)
                    }
                    return a.a.createElement("div", {
                        className: "msg_box",
                        onClick: function(e) {
                            return u && e.stopPropagation()
                        }
                    }, a.a.createElement("div", {
                        className: "msg",
                        dangerouslySetInnerHTML: {
                            __html: k()(t).split("\n").join("<br>").replace(/(\s)/g, "&nbsp;")
                        }
                    }), a.a.createElement("button", {
                        type: "button",
                        onClick: Object(j.b)((function() {
                            c(!0)
                        }))
                    }, o.a.t("common.modify")), u && a.a.createElement(M, {
                        text: t,
                        onUpdate: function(e) {
                            return function(e) {
                                n(e), l()
                            }(e)
                        },
                        onClose: function() {
                            return l()
                        }
                    }))
                },
                F = n(2058),
                I = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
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
                            }))).then(i, u)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                D = function(e) {
                    var t = e.data,
                        n = e.onUpdate,
                        o = e.onSubPage,
                        i = Object(v.a)().t,
                        u = Object(h.e)().data.services,
                        c = Object(d.a)().isFreePlan,
                        l = Object(b.l)(t, b.k),
                        s = l.state,
                        m = l.dispatch,
                        f = l.bindToggle,
                        p = c("message") ? function() {
                            return !1
                        } : f,
                        g = s.useLine,
                        w = s.lineWelcome,
                        O = s.lineAutoAssign,
                        k = s.lineUseFile,
                        j = s.lineUseAuthority,
                        x = s.lineCount,
                        S = s.useWorks,
                        C = s.worksAutoAssign,
                        R = s.worksUseFile,
                        L = s.worksAtUseAuthority,
                        M = s.worksCount;
                    return Object(r.useEffect)((function() {
                        n(s)
                    }), [s]), a.a.createElement(a.a.Fragment, null, a.a.createElement(b.d, {
                        title: i("message.extmsg.line.header")
                    }, a.a.createElement(b.c, {
                        label: i("cm_exmsg_connect"),
                        tooltip: a.a.createElement("p", null, i("service.extmsg.line.tooltip1")),
                        editing: g.editing,
                        isFreePlan: c("message") || s.blocked,
                        onToggle: p("useLine")
                    }, a.a.createElement(b.h, {
                        id: "useLine",
                        used: g.value,
                        editing: g.editing,
                        onChange: function(e) {
                            return I(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!g.defaultValue || e) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(F.i)();
                                        case 3:
                                            if (g.defaultValue || !e) {
                                                t.next = 7;
                                                break
                                            }
                                            return t.next = 6, Object(F.j)();
                                        case 6:
                                            m({
                                                type: "Change",
                                                payload: {
                                                    field: "lineUseAuthority",
                                                    value: "ALL_MEMBERS"
                                                }
                                            });
                                        case 7:
                                            m({
                                                type: "Change",
                                                payload: {
                                                    field: "useLine",
                                                    value: e
                                                }
                                            });
                                        case 8:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        onLabel: i("common.opn.allow"),
                        offLabel: i("common.opn.notallow")
                    })), g.value && a.a.createElement(a.a.Fragment, null, a.a.createElement(b.c, {
                        label: i("message.extmsg.permission.lbl"),
                        tooltip: a.a.createElement("p", null, a.a.createElement(y.a, {
                            i18nKey: "message.extmsg.permission.tooltip"
                        })),
                        onToggle: f("lineUseAuthority"),
                        editing: j.editing
                    }, a.a.createElement(A, {
                        id: "lineUseAuthority",
                        editing: j.editing,
                        count: x,
                        authority: j.value,
                        useAutoAssign: O.value,
                        onChangeAuthority: function(e) {
                            return I(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (n = j.defaultValue, "ALL_MEMBERS" !== e || "ALL_MEMBERS" === n) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 4, Object(F.e)();
                                        case 4:
                                            if ("EACH_MEMBER" !== e || "EACH_MEMBER" === n) {
                                                t.next = 8;
                                                break
                                            }
                                            return t.next = 7, Object(F.f)();
                                        case 7:
                                            m({
                                                type: "Change",
                                                payload: {
                                                    field: "lineAutoAssign",
                                                    value: !1
                                                }
                                            });
                                        case 8:
                                            m({
                                                type: "Change",
                                                payload: {
                                                    field: "lineUseAuthority",
                                                    value: e
                                                }
                                            });
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        onChangeUseAutoAssign: function(e) {
                            m({
                                type: "Change",
                                payload: {
                                    field: "lineAutoAssign",
                                    value: e
                                }
                            })
                        },
                        onClickManage: g.defaultValue ? function() {
                            return o("line")
                        } : void 0
                    })), a.a.createElement(b.c, {
                        label: i("message.extmsg.attachFile.lbl"),
                        tooltip: a.a.createElement(a.a.Fragment, null, a.a.createElement("p", null, i("service.extmsg.line.attachFileLimit.tooltip1")), "ja_JP" !== E.a && a.a.createElement("p", null, i("service.extmsg.lineworks.attachFileLimit.tooltip2"))),
                        editing: k.editing,
                        isFreePlan: c("message"),
                        onToggle: p("lineUseFile")
                    }, a.a.createElement(b.h, {
                        id: "lineUseFile",
                        used: k.value,
                        editing: k.editing,
                        onLabel: i("common.opn.allow"),
                        offLabel: i("common.opn.notallow"),
                        onChange: function(e) {
                            m({
                                type: "Change",
                                payload: {
                                    field: "lineUseFile",
                                    value: e
                                }
                            })
                        }
                    })), a.a.createElement(b.c, {
                        label: i("message.extmsg.welcome.lbl"),
                        tooltip: i("service.extmsg.line.automessage.tooltip"),
                        editing: w.editing,
                        isFreePlan: c("message"),
                        onToggle: p("lineWelcome")
                    }, a.a.createElement(b.h, {
                        id: "lineWelcome",
                        used: w.value.lineWelcomeEnable,
                        editing: w.editing,
                        onChange: function(e) {
                            m({
                                type: "Change",
                                payload: {
                                    field: "lineWelcome",
                                    value: Object.assign(Object.assign({}, w.value), {
                                        lineWelcomeEnable: e
                                    })
                                }
                            })
                        }
                    }, w.value.lineWelcomeEnable && a.a.createElement(U, {
                        text: w.value.lineWelcomeMessage,
                        onChange: function(e) {
                            m({
                                type: "Change",
                                payload: {
                                    field: "lineWelcome",
                                    value: Object.assign(Object.assign({}, w.value), {
                                        lineWelcomeMessage: e
                                    })
                                }
                            })
                        }
                    }))))), a.a.createElement(b.d, {
                        title: i("message.extmsg.lw.header")
                    }, a.a.createElement(b.c, {
                        label: i("cm_exmsg_connect"),
                        tooltip: a.a.createElement("p", null, i("service.extmsg.lineworks.tooltip2")),
                        editing: S.editing,
                        isFreePlan: c("message") || s.blocked,
                        onToggle: p("useWorks")
                    }, a.a.createElement(b.h, {
                        id: "useWorks",
                        used: S.value,
                        editing: S.editing,
                        onLabel: i("common.opn.allow"),
                        offLabel: i("common.opn.notallow"),
                        onChange: function(e) {
                            return I(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!S.defaultValue || e) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(F.k)(u.has("roger"));
                                        case 3:
                                            if (S.defaultValue || !e) {
                                                t.next = 7;
                                                break
                                            }
                                            return t.next = 6, Object(F.l)();
                                        case 6:
                                            m({
                                                type: "Change",
                                                payload: {
                                                    field: "worksAtUseAuthority",
                                                    value: "ALL_MEMBERS"
                                                }
                                            });
                                        case 7:
                                            m({
                                                type: "Change",
                                                payload: {
                                                    field: "useWorks",
                                                    value: e
                                                }
                                            });
                                        case 8:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    })), S.value && a.a.createElement(a.a.Fragment, null, a.a.createElement(b.c, {
                        label: i("message.extmsg.permission.lbl"),
                        tooltip: a.a.createElement("p", null, a.a.createElement(y.a, {
                            i18nKey: "message.extmsg.permission.tooltip"
                        })),
                        onToggle: f("worksAtUseAuthority"),
                        editing: L.editing
                    }, a.a.createElement(A, {
                        id: "worksAtUseAuthority",
                        editing: L.editing,
                        count: M,
                        authority: L.value,
                        useAutoAssign: C.value,
                        onChangeAuthority: function(e) {
                            return I(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (n = L.defaultValue, "ALL_MEMBERS" !== e || "ALL_MEMBERS" === n) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 4, Object(F.e)();
                                        case 4:
                                            if ("EACH_MEMBER" !== e || "EACH_MEMBER" === n) {
                                                t.next = 8;
                                                break
                                            }
                                            return t.next = 7, Object(F.f)();
                                        case 7:
                                            m({
                                                type: "Change",
                                                payload: {
                                                    field: "worksAutoAssign",
                                                    value: !1
                                                }
                                            });
                                        case 8:
                                            m({
                                                type: "Change",
                                                payload: {
                                                    field: "worksAtUseAuthority",
                                                    value: e
                                                }
                                            });
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        onChangeUseAutoAssign: function(e) {
                            m({
                                type: "Change",
                                payload: {
                                    field: "worksAutoAssign",
                                    value: e
                                }
                            })
                        },
                        onClickManage: S.defaultValue ? function() {
                            return o("works")
                        } : void 0
                    })), a.a.createElement(b.c, {
                        label: i("message.extmsg.attachFile.lbl"),
                        tooltip: a.a.createElement(a.a.Fragment, null, u.has("roger") ? a.a.createElement("p", null, a.a.createElement(F.a, {
                            i18nKey: "service.chat.with.lw.user.file.attach.tooltip"
                        })) : a.a.createElement("p", null, i("service.extmsg.lineworks.attachFileLimit.tooltip1")), "ja_JP" !== E.a && a.a.createElement("p", null, i("service.extmsg.lineworks.attachFileLimit.tooltip2"))),
                        editing: R.editing,
                        isFreePlan: c("message"),
                        onToggle: p("worksUseFile")
                    }, a.a.createElement(b.h, {
                        id: "worksUseFile",
                        used: R.value,
                        editing: R.editing,
                        onLabel: i("common.opn.allow"),
                        offLabel: i("common.opn.notallow"),
                        onChange: function(e) {
                            m({
                                type: "Change",
                                payload: {
                                    field: "worksUseFile",
                                    value: e
                                }
                            })
                        }
                    })))))
                },
                T = n(12),
                W = n.n(T),
                N = n(2148),
                B = n(2149);

            function V(e) {
                return (V = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function H(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function K(e, t, n) {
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

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return q(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var J = "/service/message/external",
                X = "".concat(J, "#line-member"),
                G = "".concat(J, "#works-member");

            function z(e) {
                var t = e.tab,
                    n = e.task,
                    r = e.headless,
                    o = e.useLine,
                    i = e.useWorks,
                    u = e.children,
                    c = Object(v.a)().t,
                    l = Object(s.f)(),
                    m = [];
                return o && m.push({
                    label: "LINE",
                    link: X
                }), i && m.push({
                    label: c("security.extmsg.lw.tabtit"),
                    link: G
                }), a.a.createElement(s.d, {
                    className: "service fix_layout",
                    title: c("security.extmsg.pgtit"),
                    task: n,
                    headless: r,
                    tabs: m,
                    tab: t,
                    goToBack: function() {
                        l.push(J)
                    }
                }, u)
            }

            function Q(e) {
                var t = e.useLine,
                    n = e.useWorks,
                    o = e.useAuthority,
                    i = $(Object(r.useState)(null), 2),
                    u = i[0],
                    c = i[1],
                    l = $(Object(r.useState)(!1), 2),
                    s = l[0],
                    m = l[1];
                return a.a.createElement(z, {
                    tab: X,
                    task: u,
                    headless: s,
                    useLine: t,
                    useWorks: n
                }, a.a.createElement(N.a, {
                    onSelection: function(e) {
                        return m(!!e.length)
                    },
                    onUpdateTask: function(e) {
                        return c(e)
                    },
                    useAuthority: o
                }))
            }

            function Y(e) {
                var t = e.useLine,
                    n = e.useWorks,
                    o = e.useAuthority,
                    i = $(Object(r.useState)(null), 2),
                    u = i[0],
                    c = i[1],
                    l = $(Object(r.useState)(!1), 2),
                    s = l[0],
                    m = l[1];
                return a.a.createElement(z, {
                    tab: G,
                    task: u,
                    headless: s,
                    useLine: t,
                    useWorks: n
                }, a.a.createElement(B.a, {
                    onSelection: function(e) {
                        return m(!!e.length)
                    },
                    onUpdateTask: function(e) {
                        return c(e)
                    },
                    useAuthority: o
                }))
            }

            function Z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ee(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ee(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            z.propTypes = {
                tab: W.a.string.isRequired,
                task: W.a.node,
                headless: W.a.bool,
                useLine: W.a.bool,
                useWorks: W.a.bool,
                children: W.a.node.isRequired
            }, Q.propTypes = {
                useLine: W.a.bool,
                useWorks: W.a.bool,
                useAuthority: W.a.oneOf("ALL_MEMBERS", "EACH_MEMBER")
            }, Y.propTypes = function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? H(Object(n), !0).forEach((function(t) {
                        K(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : H(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }({}, Q.propTypes);
            var te = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function i(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function u(e) {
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
                        }))).then(i, u)
                    }
                    c((r = r.apply(e, t || [])).next())
                }))
            };

            function ne(e) {
                return {
                    blocked: e.blocked,
                    useLine: Object(b.i)(e, "lineEnable"),
                    lineCount: e.lineUserCount || {},
                    lineWelcome: Object(b.i)(e, ["lineWelcomeEnable", "lineWelcomeMessage"]),
                    lineAutoAssign: Object(b.i)(e, "lineAutoAssignEntitlement"),
                    lineUseFile: Object(b.i)(e, "lineTransferFile"),
                    lineUseAuthority: Object(b.i)(e, "lineUseAuthority"),
                    useWorks: Object(b.i)(e, "worksAtEnable"),
                    worksCount: e.worksAtUserCount || {},
                    worksAutoAssign: Object(b.i)(e, "worksAtAutoAssignEntitlement"),
                    worksUseFile: Object(b.i)(e, "worksAtTransferFile"),
                    worksAtUseAuthority: Object(b.i)(e, "worksAtUseAuthority")
                }
            }

            function re(e) {
                var t = e.useLine,
                    n = e.lineAutoAssign,
                    r = e.lineWelcome,
                    a = e.lineUseFile,
                    o = e.lineUseAuthority,
                    u = e.useWorks,
                    c = e.worksAutoAssign,
                    l = e.worksUseFile,
                    s = e.worksAtUseAuthority;
                return i.f.setExternalMessageConfig({
                    lineAutoAssignEntitlement: n.value,
                    lineEnable: t.value,
                    lineWelcomeEnable: r.value.lineWelcomeEnable,
                    lineWelcomeMessage: r.value.lineWelcomeMessage,
                    lineTransferFile: a.value,
                    lineUseAuthority: o.value,
                    worksAtAutoAssignEntitlement: c.value,
                    worksAtEnable: u.value,
                    worksAtTransferFile: l.value,
                    worksAtUseAuthority: s.value
                })
            }

            function ae(e) {
                e = e || window.event;
                var t = o.a.t("common.alert.confirmexit");
                return e && (e.returnValue = t), t
            }
            t.default = function() {
                var e, t, n = this,
                    v = Object(d.a)().isFreePlan,
                    y = Object(l.f)(),
                    h = Z(Object(r.useState)(), 2),
                    E = h[0],
                    w = h[1],
                    A = Z(Object(r.useState)(!0), 2),
                    O = A[0],
                    k = A[1],
                    j = Z(Object(r.useState)(!1), 2),
                    x = j[0],
                    S = j[1],
                    C = Object(r.useRef)(null),
                    R = Object(s.f)(),
                    L = Object(r.useRef)(!1),
                    M = Z(Object(r.useState)((function() {
                        return (null == E ? void 0 : E.useLine.value) && (null == E ? void 0 : E.useWorks.value)
                    })), 2),
                    _ = M[0],
                    P = M[1],
                    U = null !== (t = null === (e = y.find((function(e) {
                        return e.id === l.a.SERVICE_MESSAGE
                    }))) || void 0 === e ? void 0 : e.name) && void 0 !== t ? t : "",
                    F = function() {
                        return te(n, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, i.f.getExternalMessageConfig({
                                            sendAudit: !0
                                        });
                                    case 2:
                                        t = e.sent, w(ne(t)), L.current = !1;
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    };

                function I() {
                    return te(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, Object(c.c)((function(e, t) {
                                        return {
                                            title: o.a.t("common.alert.confirmsave.tit"),
                                            description: o.a.t("common.alert.confirmsave.desc.five"),
                                            onConfirm: e,
                                            onCancel: t
                                        }
                                    }));
                                case 2:
                                    if (t = C.current) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.abrupt("return");
                                case 5:
                                    return e.prev = 5, k(!0), e.next = 9, re(t);
                                case 9:
                                    Object(m.a)(o.a.t("common.toast.saved")), e.next = 15;
                                    break;
                                case 12:
                                    e.prev = 12, e.t0 = e.catch(5), console.warn(e.t0);
                                case 15:
                                    return e.prev = 15, F(), e.finish(15);
                                case 18:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [5, 12, 15, 18]
                        ])
                    })))
                }

                function T() {
                    return te(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (O) {
                                        e.next = 3;
                                        break
                                    }
                                    return e.next = 3, Object(p.a)();
                                case 3:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }
                return Object(u.a)({
                    excludeStatues: ["RESIGN", "AWAITING"]
                }), Object(r.useEffect)((function() {
                    if (!O) return window.addEventListener("beforeunload", ae),
                        function() {
                            window.removeEventListener("beforeunload", ae)
                        }
                }), [O]), Object(r.useEffect)((function() {
                    if (E) {
                        var e = R.location.hash;
                        if (e.startsWith("#line-member") && !E.useLine.value || e.startsWith("#works-member") && !E.useWorks.value) return void S(!0);
                        !e && L.current && F()
                    } else F();
                    S(!1)
                }), [E, R.location.hash]), x ? a.a.createElement(f.c, null) : a.a.createElement(s.c, {
                    breadcrumbs: [{
                        label: o.a.t("gnb.service")
                    }]
                }, a.a.createElement(s.b, {
                    className: "service",
                    title: U,
                    guide: "/adm-msext-qm",
                    tabs: g.a,
                    task: a.a.createElement(b.g, {
                        cancelDisabled: O,
                        saveDisabled: O,
                        onCancel: function() {
                            return te(n, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, T();
                                        case 2:
                                            F();
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        onSave: function() {
                            return I()
                        }
                    }),
                    sticky: !0,
                    onLeave: O ? void 0 : function(e) {
                        return te(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, T();
                                    case 2:
                                        F(), e();
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, !!E && a.a.createElement(D, {
                    data: E,
                    onUpdate: function(e) {
                        return function(e) {
                            C.current = e, P((null == e ? void 0 : e.useLine.value) && (null == e ? void 0 : e.useWorks.value)), k && k(!Object(b.j)(e))
                        }(e)
                    },
                    onSubPage: function(e) {
                        return function(e) {
                            R.push("#".concat(e, "-member")), L.current = !0
                        }(e)
                    }
                }), !v("message") && _ && a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement(b.g, {
                    cancelDisabled: O,
                    saveDisabled: O,
                    onCancel: function() {
                        return te(n, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, T();
                                    case 2:
                                        F();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    onSave: function() {
                        return I()
                    }
                }))), a.a.createElement(s.e, {
                    hash: "#line-member"
                }, a.a.createElement(Q, {
                    useLine: !!(null == E ? void 0 : E.useLine.value),
                    useWorks: !!(null == E ? void 0 : E.useWorks.value),
                    useAuthority: null == E ? void 0 : E.lineUseAuthority.value
                })), a.a.createElement(s.e, {
                    hash: "#works-member"
                }, a.a.createElement(Y, {
                    useLine: !!(null == E ? void 0 : E.useLine.value),
                    useWorks: !!(null == E ? void 0 : E.useWorks.value),
                    useAuthority: null == E ? void 0 : E.worksAtUseAuthority.value
                })))
            }
        }
    }
]);
//# sourceMappingURL=1226.080e396fa5a3dbad2bb2.js.map