(window.webpackJsonp = window.webpackJsonp || []).push([
    [10], {
        1714: function(t, r, n) {
            "use strict";
            n.d(r, "a", (function() {
                return b
            })), n.d(r, "c", (function() {
                return g
            })), n.d(r, "d", (function() {
                return S
            })), n.d(r, "b", (function() {
                return f
            })), n.d(r, "e", (function() {
                return l
            }));
            var e = n(0),
                o = n.n(e),
                u = n(7);

            function i(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var e, o, u, i, c = [],
                            a = !0,
                            f = !1;
                        try {
                            if (u = (n = n.call(t)).next, 0 === r) {
                                if (Object(n) !== n) return;
                                a = !1
                            } else
                                for (; !(a = (e = u.call(n)).done) && (c.push(e.value), c.length !== r); a = !0);
                        } catch (t) {
                            f = !0, o = t
                        } finally {
                            try {
                                if (!a && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (f) throw o
                            }
                        }
                        return c
                    }
                }(t, r) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return c(t, r);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(t, r) : void 0
                    }
                }(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var n = 0, e = Array(r); n < r; n++) e[n] = t[n];
                return e
            }
            var a = Object(e.createContext)([null, u.noop, !0, u.noop]),
                f = function(t) {
                    var r = t.renderer,
                        n = t.children,
                        u = i(Object(e.useState)(null), 2),
                        c = u[0],
                        f = u[1],
                        l = i(Object(e.useState)(!0), 2),
                        s = l[0],
                        d = l[1],
                        v = Object(e.useRef)(!1);
                    return Object(e.useEffect)((function() {
                        var t = function(t) {
                                v.current && t.cancelable && t.preventDefault()
                            },
                            r = document.body;
                        return r.addEventListener("touchmove", t, {
                                passive: !1
                            }),
                            function() {
                                r.removeEventListener("touchmove", t)
                            }
                    }), []), Object(e.useEffect)((function() {
                        v.current = !!c
                    }), [!!c]), Object(e.useEffect)((function() {
                        if (c) {
                            var t = function(t) {
                                    var r, n = (null === (r = t.touches) || void 0 === r ? void 0 : r[0]) || t,
                                        e = n.clientX,
                                        o = n.clientY;
                                    f((function(t) {
                                        return t ? Object.assign(Object.assign({}, t), {
                                            currX: e,
                                            currY: o
                                        }) : null
                                    }))
                                },
                                r = function() {
                                    setTimeout((function() {
                                        return f(null)
                                    }), 0)
                                },
                                n = document.body;
                            return n.classList.add("unselectable"), n.addEventListener("mousemove", t), n.addEventListener("touchmove", t), n.addEventListener("mouseup", r), n.addEventListener("touchend", r),
                                function() {
                                    n.classList.remove("unselectable"), n.removeEventListener("mousemove", t), n.removeEventListener("touchmove", t), n.removeEventListener("mouseup", r), n.removeEventListener("touchend", r)
                                }
                        }
                    }), [!!c]), o.a.createElement(a.Provider, {
                        value: [c, f, s, d]
                    }, r ? r(c) : n)
                };

            function l() {
                return Object(e.useContext)(a)
            }

            function s(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var e, o, u, i, c = [],
                            a = !0,
                            f = !1;
                        try {
                            if (u = (n = n.call(t)).next, 0 === r) {
                                if (Object(n) !== n) return;
                                a = !1
                            } else
                                for (; !(a = (e = u.call(n)).done) && (c.push(e.value), c.length !== r); a = !0);
                        } catch (t) {
                            f = !0, o = t
                        } finally {
                            try {
                                if (!a && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (f) throw o
                            }
                        }
                        return c
                    }
                }(t, r) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return d(t, r);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(t, r) : void 0
                    }
                }(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var n = 0, e = Array(r); n < r; n++) e[n] = t[n];
                return e
            }
            var v = function(t, r) {
                    var n = {};
                    for (var e in t) Object.prototype.hasOwnProperty.call(t, e) && r.indexOf(e) < 0 && (n[e] = t[e]);
                    if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (e = Object.getOwnPropertySymbols(t); o < e.length; o++) r.indexOf(e[o]) < 0 && Object.prototype.propertyIsEnumerable.call(t, e[o]) && (n[e[o]] = t[e[o]])
                    }
                    return n
                },
                b = function(t) {
                    var r = t.tag,
                        n = t.onDragStart,
                        u = t.onDragEnter,
                        i = t.onDragLeave,
                        c = t.onDragDrop,
                        a = t.id,
                        f = void 0 === a ? "" : a,
                        d = v(t, ["tag", "onDragStart", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        b = s(l(), 2),
                        y = b[0],
                        m = b[1],
                        p = function(t) {
                            var r;
                            null == n || n(t);
                            var e = (null === (r = t.touches) || void 0 === r ? void 0 : r[0]) || t,
                                o = e.clientX,
                                u = e.clientY;
                            m({
                                id: f,
                                initX: o,
                                initY: u,
                                currX: o,
                                currY: u
                            })
                        },
                        g = s(Object(e.useState)(!1), 2),
                        h = g[0],
                        O = g[1],
                        E = Object(e.useRef)(null);
                    return Object(e.useEffect)((function() {
                        if (E.current) {
                            if (!y) {
                                if (!h) return;
                                return O(!1), void(c && c())
                            }
                            if (y.id === f) {
                                var t = E.current.getBoundingClientRect(),
                                    r = t.top,
                                    n = t.left,
                                    e = t.height,
                                    o = t.width;
                                if (y.currX >= n && y.currX <= n + o && y.currY >= r && y.currY <= r + e) {
                                    if (h) return;
                                    return O(!0), void(u && u())
                                }
                                h && (O(!1), i && i())
                            }
                        }
                    }), [y, f]), o.a.createElement(r, Object.assign(Object.assign({}, d), {
                        onMouseDown: p,
                        onTouchStart: p,
                        draggable: !1,
                        ref: E
                    }))
                };

            function y(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var e, o, u, i, c = [],
                            a = !0,
                            f = !1;
                        try {
                            if (u = (n = n.call(t)).next, 0 === r) {
                                if (Object(n) !== n) return;
                                a = !1
                            } else
                                for (; !(a = (e = u.call(n)).done) && (c.push(e.value), c.length !== r); a = !0);
                        } catch (t) {
                            f = !0, o = t
                        } finally {
                            try {
                                if (!a && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (f) throw o
                            }
                        }
                        return c
                    }
                }(t, r) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return m(t, r);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(t, r) : void 0
                    }
                }(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var n = 0, e = Array(r); n < r; n++) e[n] = t[n];
                return e
            }
            var p = function(t, r) {
                    var n = {};
                    for (var e in t) Object.prototype.hasOwnProperty.call(t, e) && r.indexOf(e) < 0 && (n[e] = t[e]);
                    if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (e = Object.getOwnPropertySymbols(t); o < e.length; o++) r.indexOf(e[o]) < 0 && Object.prototype.propertyIsEnumerable.call(t, e[o]) && (n[e[o]] = t[e[o]])
                    }
                    return n
                },
                g = function(t) {
                    var r = t.tag,
                        n = t.id,
                        e = void 0 === n ? "" : n,
                        u = t.onDragStart,
                        i = p(t, ["tag", "id", "onDragStart"]),
                        c = y(l(), 2)[1],
                        a = function(t) {
                            var r;
                            null == u || u(t);
                            var n = (null === (r = t.touches) || void 0 === r ? void 0 : r[0]) || t,
                                o = n.clientX,
                                i = n.clientY;
                            c({
                                id: e,
                                initX: o,
                                initY: i,
                                currX: o,
                                currY: i
                            })
                        };
                    return o.a.createElement(r, Object.assign(Object.assign({}, i), {
                        onMouseDown: a,
                        onTouchStart: a,
                        draggable: !1
                    }))
                };

            function h(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var e, o, u, i, c = [],
                            a = !0,
                            f = !1;
                        try {
                            if (u = (n = n.call(t)).next, 0 === r) {
                                if (Object(n) !== n) return;
                                a = !1
                            } else
                                for (; !(a = (e = u.call(n)).done) && (c.push(e.value), c.length !== r); a = !0);
                        } catch (t) {
                            f = !0, o = t
                        } finally {
                            try {
                                if (!a && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (f) throw o
                            }
                        }
                        return c
                    }
                }(t, r) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return O(t, r);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? O(t, r) : void 0
                    }
                }(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var n = 0, e = Array(r); n < r; n++) e[n] = t[n];
                return e
            }
            var E = function(t, r) {
                    var n = {};
                    for (var e in t) Object.prototype.hasOwnProperty.call(t, e) && r.indexOf(e) < 0 && (n[e] = t[e]);
                    if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (e = Object.getOwnPropertySymbols(t); o < e.length; o++) r.indexOf(e[o]) < 0 && Object.prototype.propertyIsEnumerable.call(t, e[o]) && (n[e[o]] = t[e[o]])
                    }
                    return n
                },
                S = function(t) {
                    var r = t.tag,
                        n = t.onDragEnter,
                        u = t.onDragLeave,
                        i = t.onDragDrop,
                        c = t.id,
                        a = void 0 === c ? "" : c,
                        f = E(t, ["tag", "onDragEnter", "onDragLeave", "onDragDrop", "id"]),
                        s = h(l(), 4),
                        d = s[0],
                        v = s[3],
                        b = h(Object(e.useState)(!1), 2),
                        y = b[0],
                        m = b[1],
                        p = Object(e.useRef)(null);
                    return Object(e.useEffect)((function() {
                        if (p.current) {
                            if (!d) {
                                if (!y) return;
                                return m(!1), void(i && i())
                            }
                            var t = p.current.getBoundingClientRect(),
                                r = t.top,
                                e = t.left,
                                o = t.height,
                                c = t.width;
                            if (d.currX >= e && d.currX <= e + c && d.currY >= r && d.currY <= r + o) {
                                if (v(d.id === a), d.id !== a) return;
                                if (y) return;
                                return m(!0), void(n && n())
                            }
                            d.id === a && y && (m(!1), u && u())
                        }
                    }), [d, a]), o.a.createElement(r, Object.assign(Object.assign({}, f), {
                        ref: p
                    }))
                }
        },
        2041: function(t, r, n) {
            "use strict";
            n.d(r, "a", (function() {
                return y
            })), n.d(r, "b", (function() {
                return O
            }));
            var e = n(0),
                o = n(7),
                u = n.n(o);

            function i(t) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function c(t) {
                return function(t) {
                    if (Array.isArray(t)) return b(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || v(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function a(t, r) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var e = Object.getOwnPropertySymbols(t);
                    r && (e = e.filter((function(r) {
                        return Object.getOwnPropertyDescriptor(t, r).enumerable
                    }))), n.push.apply(n, e)
                }
                return n
            }

            function f(t) {
                for (var r = 1; r < arguments.length; r++) {
                    var n = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? a(Object(n), !0).forEach((function(r) {
                        l(t, r, n[r])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : a(Object(n)).forEach((function(r) {
                        Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r))
                    }))
                }
                return t
            }

            function l(t, r, n) {
                return (r = function(t) {
                    var r = function(t, r) {
                        if ("object" != i(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var e = n.call(t, r || "default");
                            if ("object" != i(e)) return e;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == i(r) ? r : r + ""
                }(r)) in t ? Object.defineProperty(t, r, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = n, t
            }

            function s(t, r) {
                var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                if (!n) {
                    if (Array.isArray(t) || (n = v(t)) || r && t && "number" == typeof t.length) {
                        n && (t = n);
                        var e = 0,
                            o = function() {};
                        return {
                            s: o,
                            n: function() {
                                return e >= t.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: t[e++]
                                }
                            },
                            e: function(t) {
                                throw t
                            },
                            f: o
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var u, i = !0,
                    c = !1;
                return {
                    s: function() {
                        n = n.call(t)
                    },
                    n: function() {
                        var t = n.next();
                        return i = t.done, t
                    },
                    e: function(t) {
                        c = !0, u = t
                    },
                    f: function() {
                        try {
                            i || null == n.return || n.return()
                        } finally {
                            if (c) throw u
                        }
                    }
                }
            }

            function d(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var e, o, u, i, c = [],
                            a = !0,
                            f = !1;
                        try {
                            if (u = (n = n.call(t)).next, 0 === r) {
                                if (Object(n) !== n) return;
                                a = !1
                            } else
                                for (; !(a = (e = u.call(n)).done) && (c.push(e.value), c.length !== r); a = !0);
                        } catch (t) {
                            f = !0, o = t
                        } finally {
                            try {
                                if (!a && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (f) throw o
                            }
                        }
                        return c
                    }
                }(t, r) || v(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(t, r) {
                if (t) {
                    if ("string" == typeof t) return b(t, r);
                    var n = {}.toString.call(t).slice(8, -1);
                    return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(t, r) : void 0
                }
            }

            function b(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var n = 0, e = Array(r); n < r; n++) e[n] = t[n];
                return e
            }
            var y = {
                    VIEW: "VIEW",
                    EDIT_BY_SELECT: "EDIT_BY_SELECT",
                    EDIT_BY_DRAG: "EDIT_BY_DRAG",
                    EDIT_BY_SELECT_AND_DRAG: "EDIT_BY_SELECT_AND_DRAG"
                },
                m = "UPPERBAR",
                p = "UNDERBAR",
                g = "UNDERBAR_FOLD",
                h = "HIGHLIGHT",
                O = function(t) {
                    var r = t.items,
                        n = t.setItems,
                        o = t.isEqualItem,
                        i = t.getSubItems,
                        a = t.setSubItems,
                        l = t.getModeWhenSelected,
                        v = t.autoSwitchToViewWhenEmptySelectedItems,
                        b = void 0 === v || v,
                        O = t.autoSelectAllSubItems,
                        E = void 0 === O || O,
                        S = t.autoDeselectAllSubItems,
                        j = void 0 === S || S,
                        I = t.autoDeselectAllSuperItems,
                        D = void 0 === I || I,
                        w = t.shouldChangeItemsOnDrop,
                        A = void 0 === w ? function() {
                            return !0
                        } : w,
                        T = t.onDragStart,
                        L = void 0 === T ? u.a.noop : T,
                        P = t.onDragEnd,
                        _ = void 0 === P ? u.a.noop : P,
                        Y = d(Object(e.useState)(y.VIEW), 2),
                        x = Y[0],
                        C = Y[1],
                        R = d(Object(e.useState)([]), 2),
                        B = R[0],
                        X = R[1],
                        U = Object(e.useRef)([]);
                    Object(e.useEffect)((function() {
                        x === y.VIEW && X([])
                    }), [x]), Object(e.useEffect)((function() {
                        x === y.VIEW && 0 !== B.length && C(l ? l() : y.EDIT_BY_SELECT), b && x === y.EDIT_BY_SELECT && 0 === B.length && C(y.VIEW)
                    }), [B]), Object(e.useEffect)((function() {
                        X(B.map((function(t) {
                            return W(r, t, !0)
                        })))
                    }), [r]);
                    var M = function t(r, n) {
                            var e = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            if (!r || 0 === r.length) return !1;
                            var u = !!r.find((function(t) {
                                return o(t, n)
                            }));
                            return !e || u ? u : r.some((function(r) {
                                return t(i(r), n, !0)
                            }))
                        },
                        W = function t(r, n) {
                            var e = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            if (!r || 0 === r.length) return null;
                            var u = r.find((function(t) {
                                return o(t, n)
                            }));
                            if (!e || u) return u;
                            var c, a = s(r);
                            try {
                                for (a.s(); !(c = a.n()).done;) {
                                    var f = c.value,
                                        l = t(i(f), n, !0);
                                    if (l) return l
                                }
                            } catch (t) {
                                a.e(t)
                            } finally {
                                a.f()
                            }
                            return null
                        },
                        V = function t(r) {
                            var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                e = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                            if (X((function(t) {
                                    return t.filter((function(t) {
                                        return !o(t, r)
                                    }))
                                })), j || (u.a.isFunction(D) ? D() : D)) {
                                var c = i(r);
                                j && n && c && c.forEach((function(r) {
                                    return t(r, !0)
                                })), (u.a.isFunction(D) ? D() : D) && e && B.some((function(n) {
                                    return !!M(i(n), r) && (t(n, !1, !0), !0)
                                }))
                            }
                        },
                        G = function t(r) {
                            var n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            if (X((function(t) {
                                    return t.filter((function(t) {
                                        return !o(t, r)
                                    })).concat(r)
                                })), E) {
                                var e = i(r);
                                n && e && e.forEach((function(r) {
                                    return t(r, !0)
                                }))
                            }
                        },
                        N = function(t, e, u) {
                            var l = function t(r, n) {
                                return r ? r.filter((function(t) {
                                    return !M(n, t)
                                })).map((function(r) {
                                    var e = i(r);
                                    if (!e || 0 === e.length) return r;
                                    var o = f({}, r);
                                    return a(o, t(e, n)), o
                                })) : null
                            }(r, u);
                            t === m ? function t(r, n, e) {
                                if (!r || 0 === r.length) return !1;
                                if (M(r, n)) {
                                    var u = r.findIndex((function(t) {
                                        return o(t, n)
                                    }));
                                    return c(e).reverse().forEach((function(t) {
                                        r.splice(u, 0, t)
                                    })), !0
                                }
                                return r.some((function(r) {
                                    return t(i(r), n, e)
                                }))
                            }(l, e, u) : t === p ? function t(r, n, e) {
                                if (!r || 0 === r.length) return !1;
                                if (M(r, n)) {
                                    var u = r.findIndex((function(t) {
                                        return o(t, n)
                                    })) + 1;
                                    return c(e).reverse().forEach((function(t) {
                                        r.splice(u, 0, t)
                                    })), !0
                                }
                                return r.some((function(r) {
                                    return t(i(r), n, e)
                                }))
                            }(l, e, u) : t === g ? function t(r, n, e) {
                                if (!r || 0 === r.length) return !1;
                                if (M(r, n)) {
                                    var u = r.findIndex((function(t) {
                                            return o(t, n)
                                        })),
                                        l = f({}, r[u]),
                                        s = i(l) || [];
                                    return a(l, [].concat(c(e), c(s))), r[u] = l, !0
                                }
                                return r.some((function(r) {
                                    return t(i(r), n, e)
                                }))
                            }(l, e, u) : t === h && function t(r, n, e) {
                                if (!r || 0 === r.length) return !1;
                                if (M(r, n)) {
                                    var u = r.findIndex((function(t) {
                                            return o(t, n)
                                        })),
                                        l = f({}, r[u]),
                                        s = i(l) || [];
                                    return a(l, [].concat(c(s), c(e))), r[u] = l, !0
                                }
                                return r.some((function(r) {
                                    return t(i(r), n, e)
                                }))
                            }(l, e, u), A(l) && (n(l), X((function(t) {
                                return t.map((function(t) {
                                    return W(l, t, !0) || t
                                }))
                            })))
                        };
                    return {
                        mode: x,
                        setMode: C,
                        selectedItems: B,
                        setSelectedItems: X,
                        selectItem: G,
                        selectAllItems: function() {
                            r.forEach((function(t) {
                                return G(t, !0)
                            }))
                        },
                        deselectItem: V,
                        deselectAllItems: function() {
                            X([])
                        },
                        isSelectedItem: function(t) {
                            return B.some((function(r) {
                                return o(r, t)
                            }))
                        },
                        handleSelectItem: function(t) {
                            return function() {
                                M(B, t) ? V(t, !0, !0) : G(t, !0)
                            }
                        },
                        handleDragStartItem: function(t) {
                            return function() {
                                M(B, t) ? (U.current = B.filter((function(t) {
                                    return !B.some((function(r) {
                                        return M(i(r), t)
                                    }))
                                })), L({
                                    draggingItems: B
                                })) : (U.current = [t], L({
                                    draggingItems: [t]
                                }))
                            }
                        },
                        handleDragDropItemUpperbar: function(t) {
                            return function() {
                                M(U.current, t, !0) || N(m, t, U.current), B.some((function(r) {
                                    return M(i(r), t)
                                })) && U.current.forEach((function(t) {
                                    return G(t, !0)
                                })), U.current = [], _()
                            }
                        },
                        handleDragDropItemUnderbar: function(t) {
                            return function(r) {
                                M(U.current, t, !0) || N(r ? g : p, t, U.current), (r && M(B, t) || !r && B.some((function(r) {
                                    return M(i(r), t)
                                }))) && U.current.forEach((function(t) {
                                    return G(t, !0)
                                })), U.current = [], _()
                            }
                        },
                        handleDragDropItemHighlight: function(t) {
                            return function() {
                                M(U.current, t, !0) || N(h, t, U.current), M(B, t) && U.current.forEach((function(t) {
                                    return G(t, !0)
                                })), U.current = [], _()
                            }
                        }
                    }
                }
        }
    }
]);
//# sourceMappingURL=10.11aee3295dd50eea1c04.js.map