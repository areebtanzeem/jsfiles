(window.webpackJsonp = window.webpackJsonp || []).push([
    [1228], {
        1712: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return g
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a),
                i = n(1696),
                l = n(175);

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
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
                        f(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function f(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != c(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != c(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == c(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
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

            function g(e) {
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
                    c = Object(i.c)(a),
                    u = Object(r.useState)(null),
                    f = m(u, 2),
                    d = f[0],
                    g = f[1],
                    p = Object(r.useState)(null),
                    b = m(p, 2),
                    v = b[0],
                    y = b[1],
                    h = Object(r.useRef)(d),
                    E = Object(r.useRef)(d),
                    O = Object(r.useRef)(e),
                    k = Object(r.useRef)(n),
                    S = Object(r.useRef)(t);
                Object(r.useLayoutEffect)((function() {
                    a.disableInitialLoad || w()
                }), []), Object(r.useEffect)((function() {
                    E.current = d
                }), [d]);
                var j = function(e) {
                        if (o.a.isString(e)) return c.get(e);
                        if (o.a.isPlainObject(e)) return c(e);
                        if (o.a.isFunction(e)) return Promise.resolve(e());
                        if (Array.isArray(e)) {
                            var t = e.map((function(e) {
                                if (o.a.isString(e)) return c.get(e);
                                if (o.a.isPlainObject(e)) return c(e);
                                if (o.a.isFunction(e)) return Promise.resolve(e());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(t)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    w = function(e, t, n) {
                        return e && (O.current = e), t && (S.current = t), n && (k.current = n), a.useLoading && l.a.show(), j(O.current).then((function(e) {
                            var t = S.current(e);
                            return h.current = t, E.current = t, g(t), y(null), t
                        })).catch((function(e) {
                            var t = k.current(e);
                            y(t)
                        })).finally((function() {
                            a.useLoading && l.a.hide()
                        }))
                    },
                    C = function(e, t) {
                        g((function(n) {
                            var r = function e(t, n) {
                                if (!o.a.isPlainObject(t) || !o.a.isPlainObject(n)) return t;
                                var r = s({}, t);
                                for (var a in n) r[a] = Object.prototype.hasOwnProperty.call(t, a) ? e(t[a], n[a]) : n[a];
                                return r
                            }(o.a.isFunction(e) ? e(n) : e, n);
                            return E.current = r, t && M(), r
                        }))
                    },
                    P = function() {
                        g(h.current)
                    },
                    M = function() {
                        h.current = E.current
                    },
                    A = !o.a.isEqual(h.current, E.current),
                    N = function() {
                        return !o.a.isEqual(h.current, E.current)
                    },
                    R = function() {
                        return h.current
                    };
                return {
                    data: d,
                    errorData: v,
                    setData: function(e, t) {
                        var n;
                        return g((function(r) {
                            return n = o.a.isFunction(e) ? e(r) : e, E.current = n, t && M(), n
                        })), n
                    },
                    mergeData: C,
                    reloadData: w,
                    resetData: P,
                    commitData: M,
                    dataChanged: A,
                    isDataChanged: N,
                    getOriginalData: R
                }
            }
        },
        1784: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return b
            })), n.d(t, "a", (function() {
                return v
            }));
            var r = n(98),
                a = n(221),
                o = n(42);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function c(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, u(r.key), r)
                }
            }

            function u(e) {
                var t = function(e, t) {
                    if ("object" != i(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != i(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == i(t) ? t : t + ""
            }

            function s(e, t) {
                return (s = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function f(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = d(e);
                    if (t) {
                        var a = d(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return m(this, n)
                }
            }

            function m(e, t) {
                if (t && ("object" == i(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function d(e) {
                return (d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var g = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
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
                            }))).then(i, l)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                p = function(e) {
                    ! function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(e, "prototype", {
                            writable: !1
                        }), t && s(e, t)
                    }(o, e);
                    var t, n, r, a = f(o);

                    function o() {
                        return l(this, o), a.apply(this, arguments)
                    }
                    return t = o, (n = [{
                        key: "searchMembers",
                        value: function(e) {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, this.post("/bot-api/admin2/v2/search/members", e);
                                        case 2:
                                            return n = t.sent, t.abrupt("return", n.data);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, this)
                            })))
                        }
                    }, {
                        key: "getBoardClearanceInfo",
                        value: function() {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, this.get("/bot-api/admin2/v2/organize/articles");
                                        case 2:
                                            return t = e.sent, e.abrupt("return", t.data);
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, this)
                            })))
                        }
                    }, {
                        key: "getClearanceTargetsInfo",
                        value: function(e) {
                            var t = e.bbsNo,
                                n = e.startDate,
                                r = e.endDate,
                                a = e.writerName,
                                o = e.writerId,
                                i = e.filesCount,
                                l = e.commentsCount;
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var c;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, this.get("/bot-api/admin2/v2/organize/articles/search", {
                                                params: {
                                                    boardNo: null != t ? t : 0,
                                                    startDate: null == n ? void 0 : n.replace(/\./g, "-"),
                                                    endDate: null == r ? void 0 : r.replace(/\./g, "-"),
                                                    writerName: (null == a ? void 0 : a.length) ? a : void 0,
                                                    writerId: o,
                                                    fileCount: i,
                                                    commentCount: l
                                                }
                                            });
                                        case 2:
                                            return c = e.sent, e.abrupt("return", c.data);
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, this)
                            })))
                        }
                    }, {
                        key: "clearBoardArticles",
                        value: function(e) {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.abrupt("return", this.post("/bot-api/admin2/v2/organize/articles", e));
                                        case 1:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, this)
                            })))
                        }
                    }, {
                        key: "getClearanceHistory",
                        value: function() {
                            return this.get("/bot-api/admin2/v2/organize/articles/history/progress").then((function(e) {
                                return e.data
                            })).catch((function(e) {
                                if ("NOT_FOUND_PROGRESS_HISTORY" === e.response.data.code) return null;
                                throw e
                            }))
                        }
                    }, {
                        key: "getBoardArticlesCount",
                        value: function(e) {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, this.get("/bot-api/admin2/v2/boards/count", {
                                                params: {
                                                    boardNos: e.filter(Boolean).join(",")
                                                }
                                            });
                                        case 2:
                                            return n = t.sent, t.abrupt("return", n.data.boards.reduce((function(e, t) {
                                                return Object.assign(Object.assign({}, e), (n = {}, r = t.boardNo, a = t.articleCount, (r = u(r)) in n ? Object.defineProperty(n, r, {
                                                    value: a,
                                                    enumerable: !0,
                                                    configurable: !0,
                                                    writable: !0
                                                }) : n[r] = a, n));
                                                var n, r, a
                                            }), {}));
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, this)
                            })))
                        }
                    }, {
                        key: "getEmploymentTypes",
                        value: function() {
                            return this.get("/bot-api/admin2/v2/search/employments")
                        }
                    }, {
                        key: "getNoteConfig",
                        value: function() {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.abrupt("return", this.get("/bot-api/admin2/v2/domain/config/note").then((function(e) {
                                                return e.data
                                            })));
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, this)
                            })))
                        }
                    }, {
                        key: "setNoteConfig",
                        value: function(e) {
                            return this.put("/bot-api/admin2/v2/domain/config/note", e)
                        }
                    }, {
                        key: "getGeneralConfig",
                        value: function() {
                            return this.get("/bot-api/admin2/v2/domain/config")
                        }
                    }, {
                        key: "setGeneralConfig",
                        value: function(e) {
                            return this.patch("/bot-api/admin2/v2/domain/config", e)
                        }
                    }]) && c(t.prototype, n), r && c(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), o
                }(o.a);
            p.servicePath = "/home";
            var b, v, y = p;

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }! function(e) {
                e.ALL = "ALL", e.CUSTOM = "CUSTOM", e.ADMIN_ONLY = "ADMIN_WRITE_ONLY"
            }(b || (b = {})),
            function(e) {
                e.ALL = "ALL", e.CUSTOM = "CUSTOM"
            }(v || (v = {}));
            var E, O = new y({
                defaultConfigs: {
                    transformResponse: [a.c].concat((E = r.a.defaults.transformResponse, function(e) {
                        if (Array.isArray(e)) return h(e)
                    }(E) || function(e) {
                        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                    }(E) || function(e, t) {
                        if (e) {
                            if ("string" == typeof e) return h(e, t);
                            var n = {}.toString.call(e).slice(8, -1);
                            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
                        }
                    }(E) || function() {
                        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()))
                }
            });
            t.c = O
        },
        2060: function(e, t, n) {
            "use strict";

            function r(e) {
                return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function a(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function o(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, i(r.key), r)
                }
            }

            function i(e) {
                var t = function(e, t) {
                    if ("object" != r(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var a = n.call(e, t || "default");
                        if ("object" != r(a)) return a;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == r(t) ? t : t + ""
            }

            function l(e, t) {
                return (l = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function c(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = s(e);
                    if (t) {
                        var a = s(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return u(this, n)
                }
            }

            function u(e, t) {
                if (t && ("object" == r(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function s(e) {
                return (s = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var f = function(e) {
                ! function(e, t) {
                    if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                    e.prototype = Object.create(t && t.prototype, {
                        constructor: {
                            value: e,
                            writable: !0,
                            configurable: !0
                        }
                    }), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), t && l(e, t)
                }(u, e);
                var t, n, r, i = c(u);

                function u() {
                    return a(this, u), i.apply(this, arguments)
                }
                return t = u, (n = [{
                    key: "getHistoryMode",
                    value: function(e) {
                        return this.get("/admingw/v1/team/".concat(e, "/historymode"))
                    }
                }, {
                    key: "getGroupMessageInfo",
                    value: function(e) {
                        return this.get("/admingw/v1/group/".concat(e, "/historymode")).then((function(e) {
                            var t = e.data;
                            return {
                                useMessageHistory: !!(null == t ? void 0 : t.historyMode)
                            }
                        })).catch((function(e) {
                            return console.log(e), {
                                useMessageHistory: !1
                            }
                        }))
                    }
                }, {
                    key: "getMessageConfig",
                    value: function(e) {
                        return this.get("/admingw/v1/domain/".concat(e, "/policy"))
                    }
                }, {
                    key: "setMessageConfig",
                    value: function(e, t) {
                        return this.post("/admingw/v1/domain/".concat(e, "/policy"), t)
                    }
                }]) && o(t.prototype, n), r && o(t, r), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), u
            }(n(42).a);
            f.servicePath = "/message";
            var m = new f;
            t.a = m
        },
        2147: function(e, t, n) {
            "use strict";
            var r, a = n(0),
                o = n.n(a),
                i = n(1691),
                l = n(6);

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
            }(r = l.e ? [] : [{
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
        2609: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                o = n(7),
                i = n(1691),
                l = n(139),
                c = n(46),
                u = n(1784),
                s = n(141),
                f = n(1737),
                m = n(2060),
                d = n(1699),
                g = n(44),
                p = n(6),
                b = n(15),
                v = n(1711),
                y = n(1693),
                h = n(216),
                E = n(1697),
                O = n(2181),
                k = n(1698),
                S = n(1716),
                j = n(1783),
                w = n(2147),
                C = n(214),
                P = n(21),
                M = n.n(P),
                A = n(140),
                N = n(1692),
                R = n(31),
                x = n(107),
                _ = n(12),
                L = n.n(_);

            function T(e) {
                var t = e.useReadMember,
                    n = e.onChangeMy,
                    r = e.onChangeOther,
                    o = Object(l.a)().t,
                    i = t.value,
                    c = "Y" === i.unreadYn,
                    u = "ALL" === i.unreadValue;
                return t.editing ? a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "fm_label"
                }, a.a.createElement("p", null, o("message.general.showread.opn.my")), a.a.createElement(j.b, {
                    id: "msg_read_my",
                    className: "",
                    subClassName: "",
                    checked: c,
                    editing: t.editing,
                    onChange: n
                })), c && a.a.createElement("div", {
                    className: "fm_label"
                }, a.a.createElement("p", null, o("message.general.showread.opn.all")), a.a.createElement(j.b, {
                    id: "msg_read_other",
                    className: "",
                    subClassName: "",
                    checked: u,
                    editing: t.editing,
                    onChange: r
                }))) : a.a.createElement("div", {
                    className: "set"
                }, c && a.a.createElement("p", null, o("message.general.showread.opn.my")), c && u && a.a.createElement("p", null, o("message.general.showread.opn.all")), !c && a.a.createElement("p", null, o("common.opn.notallow")))
            }
            T.propTypes = {
                useReadMember: L.a.any.isRequired,
                onChangeMy: L.a.func,
                onChangeOther: L.a.func
            };
            var D = T;

            function F(e) {
                var t = e.t;
                return [{
                    value: "1",
                    label: t("message.general.msgfile.searchperiod.opn.mo1")
                }, {
                    value: "3",
                    label: t("message.general.msgfile.searchperiod.opn.3mo")
                }, {
                    value: "6",
                    label: t("message.general.msgfile.searchperiod.opn.6mo")
                }, {
                    value: "12",
                    label: t("message.general.msgfile.searchperiod.opn1yr")
                }, {
                    value: "24",
                    label: t("message.general.msgfile.searchperiod.opn.2yr")
                }, {
                    value: "36",
                    label: t("message.general.msgfile.searchperiod.opn.3yr")
                }]
            }

            function I(e) {
                var t = e.t;
                return [{
                    value: "7",
                    label: t("message.general.msgfile.downloadperiod.opn.7d")
                }, {
                    value: "15",
                    label: t("message.general.msgfile.downloadperiod.opn.d15")
                }, {
                    value: "30",
                    label: t("message.general.msgfile.downloadperiod.opn.30d")
                }, {
                    value: "90",
                    label: t("message.general.msgfile.searchperiod.opn.3mo")
                }, {
                    value: "180",
                    label: t("message.general.msgfile.searchperiod.opn.6mo")
                }, {
                    value: "365",
                    label: t("message.general.msgfile.searchperiod.opn1yr")
                }, {
                    value: "730",
                    label: t("message.general.msgfile.searchperiod.opn.2yr")
                }, {
                    value: "1095",
                    label: t("message.general.msgfile.searchperiod.opn.3yr")
                }]
            }
            var V, K = n(215),
                G = n(1694);

            function B(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }! function(e) {
                e[e.Message = 0] = "Message", e[e.File = 1] = "File"
            }(V || (V = {}));
            var z = function(e) {
                    var t = e.keepTime,
                        n = e.onConfirm,
                        o = Object(l.a)().t,
                        i = B(Object(r.useState)(!1), 2),
                        c = i[0],
                        u = i[1],
                        s = Object(r.useCallback)((function(e) {
                            u(e.target.checked)
                        }), []),
                        f = Object(r.useCallback)((function() {
                            n(!0, t)
                        }), [t, n]),
                        m = Object(r.useCallback)((function() {
                            n(!1, t)
                        }), [t, n]);
                    return a.a.createElement(G.a, null, a.a.createElement(K.a, {
                        className: "ly_common"
                    }, a.a.createElement("i", {
                        className: "ico_alert"
                    }, o("main.sharedstorage.status.warning")), a.a.createElement("h3", {
                        className: "tit"
                    }, o("message.general.retentionperiod.alert")), a.a.createElement("p", {
                        className: "desc",
                        dangerouslySetInnerHTML: {
                            __html: o("common.retentionperiod.deletealert.desc1", {
                                N: '<strong class="point">'.concat(t.label, "</strong>")
                            })
                        }
                    }), a.a.createElement("p", {
                        className: "alert_text"
                    }, o("common.retentionperiod.deletealert.desc2")), a.a.createElement("p", {
                        className: "desc"
                    }, o("common.retentionperiod.deletealert.desc3")), a.a.createElement("div", {
                        className: "check_contents"
                    }, V.Message === t.type && a.a.createElement("span", {
                        className: "check_cover"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "changeMsgChecked",
                        onChange: s
                    }), a.a.createElement("label", {
                        htmlFor: "changeMsgChecked"
                    }, o("message.general.retentionperiod.deletemsgtext"))), V.File === t.type && a.a.createElement("span", {
                        className: "check_cover"
                    }, a.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "changeFileChecked",
                        onChange: s
                    }), a.a.createElement("label", {
                        htmlFor: "changeFileChecked"
                    }, o("message.general.retentionperiod.deletemsgfile")))), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: m
                    }, o("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: !c,
                        onClick: f
                    }, o("common.confirm"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: m
                    }, o("common.close"))))
                },
                U = n(2146);

            function q(e) {
                return (q = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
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

            function W(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? H(Object(n), !0).forEach((function(t) {
                        $(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : H(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function $(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != q(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != q(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == q(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var J = W(W({}, n(2145).a), {}, {
                ChangeReadMine: "ChangeReadMine",
                ChangeReadAll: "ChangeReadAll"
            });

            function Q(e) {
                return (Q = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function X(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function Z(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Q(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Q(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Q(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var ee = function(e, t) {
                var n = t.payload;
                switch (t.type) {
                    case J.ChangeReadMine:
                    case J.ChangeReadAll:
                        var r = function(e) {
                                for (var t = 1; t < arguments.length; t++) {
                                    var n = null != arguments[t] ? arguments[t] : {};
                                    t % 2 ? X(Object(n), !0).forEach((function(t) {
                                        Z(e, t, n[t])
                                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : X(Object(n)).forEach((function(t) {
                                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                                    }))
                                }
                                return e
                            }({}, e.useReadMember),
                            a = r.value;
                        return J.ChangeReadAll === t.type ? a.unreadValue = n ? "ALL" : "MINE" : (a.unreadYn = n ? "Y" : "N", a.unreadValue = n ? a.unreadValue : "MINE"), Object(U.b)(e, "useReadMember", r);
                    default:
                        return Object(U.a)(e, t)
                }
            };

            function te(e) {
                return (te = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ne(e) {
                return function(e) {
                    if (Array.isArray(e)) return ie(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || oe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function re(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != te(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != te(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == te(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ae(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || oe(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function oe(e, t) {
                if (e) {
                    if ("string" == typeof e) return ie(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ie(e, t) : void 0
                }
            }

            function ie(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var le = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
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
                            }))).then(i, l)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                ce = {
                    MESSAGE: !1,
                    TASK: !1,
                    CALENDAR: !1,
                    FOLDER: !1,
                    NOTE: !1
                },
                ue = {
                    MESSAGE: !0,
                    TASK: !0,
                    CALENDAR: !0,
                    FOLDER: !!p.c,
                    NOTE: !0
                },
                se = A.DateTime.fromSQL("2024-11-22 00:00:00", {
                    zone: "Asia/Seoul"
                }).toMillis(),
                fe = function(e) {
                    var t = e.data,
                        n = e.fileVersion,
                        o = e.onUpdate,
                        i = Object(l.a)().t,
                        c = Object(b.e)().data,
                        u = c.services,
                        s = c.registerYmdt,
                        f = Object(S.a)().isFreePlan,
                        m = Object(j.l)(t, ee),
                        d = m.state,
                        v = m.dispatch,
                        y = m.bindToggle,
                        h = Object(R.h)(),
                        E = ae(Object(r.useState)(), 2),
                        k = E[0],
                        w = E[1],
                        P = ae(Object(r.useState)(!1), 2),
                        _ = P[0],
                        L = P[1],
                        T = f("message") ? function() {
                            return !1
                        } : y,
                        K = d.useReadMember,
                        G = d.useRecall,
                        B = d.useVoip,
                        Y = d.useWebTalkSimpleMode,
                        U = d.msgKeepTime,
                        q = d.fileKeepTime,
                        H = d.fileMaxSize,
                        W = d.msgServices,
                        $ = d.noteFileMaxSize,
                        Q = d.noteRecycleBinPeriod,
                        X = d.folderUseLink,
                        Z = d.folderLinkPermission,
                        te = d.folderLinkMaxDuration,
                        oe = d.folderEmptyCycle,
                        ie = u.has("drive"),
                        fe = Object(r.useCallback)((function(e) {
                            var t;
                            parseInt(U.defaultValue, 10) > parseInt(e, 10) ? w({
                                type: V.Message,
                                label: (null === (t = F({
                                    t: i
                                }).find((function(t) {
                                    return t.value === e
                                }))) || void 0 === t ? void 0 : t.label) || "",
                                value: e
                            }) : v({
                                type: J.Change,
                                payload: {
                                    field: "msgKeepTime",
                                    value: e
                                }
                            })
                        }), [U.defaultValue, v, i]),
                        me = Object(r.useCallback)((function(e) {
                            var t;
                            parseInt(q.defaultValue, 10) > parseInt(e, 10) ? w({
                                type: V.File,
                                label: (null === (t = I({
                                    t: i
                                }).find((function(t) {
                                    return t.value === e
                                }))) || void 0 === t ? void 0 : t.label) || "",
                                value: e
                            }) : v({
                                type: J.Change,
                                payload: {
                                    field: "fileKeepTime",
                                    value: e
                                }
                            })
                        }), [v, q.defaultValue, i]),
                        de = Object(r.useCallback)((function(e, t) {
                            w(void 0), e && v({
                                type: J.Change,
                                payload: {
                                    field: V.File === t.type ? "fileKeepTime" : "msgKeepTime",
                                    value: t.value
                                }
                            })
                        }), [v]),
                        ge = function(e) {
                            return function(t) {
                                var n = t.currentTarget.checked;
                                if (Object.entries(Z.value).map((function(t) {
                                        var r = ae(t, 2),
                                            a = r[0],
                                            o = r[1];
                                        return a === e ? n : o
                                    })).every((function(e) {
                                        return !1 === e
                                    }))) return Object(g.c)({
                                    title: i("teamgroup.alert.folder.linkauth.desc"),
                                    onConfirm: g.c.close
                                });
                                v({
                                    type: J.Change,
                                    payload: {
                                        field: "folderLinkPermission",
                                        value: Object.assign(Object.assign({}, Z.value), re({}, e, n))
                                    }
                                })
                            }
                        };
                    Object(r.useEffect)((function() {
                        o(d)
                    }), [d]);
                    var pe = A.DateTime.fromSQL(s, {
                        zone: "Asia/Seoul"
                    }).toMillis() < se;
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement(j.d, {
                        title: i("message.general.function.header")
                    }, a.a.createElement(j.c, {
                        label: i("message.general.showread.lbl"),
                        editing: K.editing,
                        isFreePlan: f("message"),
                        onToggle: T("useReadMember")
                    }, a.a.createElement(D, {
                        useReadMember: K,
                        onChangeMy: function(e) {
                            return v({
                                type: J.ChangeReadMine,
                                payload: e
                            })
                        },
                        onChangeOther: function(e) {
                            return v({
                                type: J.ChangeReadAll,
                                payload: e
                            })
                        }
                    })), a.a.createElement(j.c, {
                        label: i("message.general.recall.lbl"),
                        tooltip: !p.e && i("message.general.recall.desc"),
                        editing: G.editing,
                        isFreePlan: f("message"),
                        onToggle: T("useRecall")
                    }, a.a.createElement(j.f, {
                        id: "msg_recall",
                        editing: G.editing,
                        selectOptions: [{
                            value: "900",
                            label: i("message.general.recall.opn.n_minutes", {
                                n: 15
                            }),
                            disabled: !0
                        }, {
                            value: "1800",
                            label: i("message.general.recall.opn.n_minutes", {
                                n: 30
                            }),
                            disabled: !0
                        }, {
                            value: "43200",
                            label: i("message.general.recall.opn.n_hours", {
                                n: 12
                            }),
                            disabled: !0
                        }, {
                            value: "3600",
                            label: i("message.general.recall.opn.1hr")
                        }, {
                            value: "86400",
                            label: i("message.general.recall.opn.n_hours", {
                                n: 24
                            })
                        }],
                        selectedValue: G.value,
                        onChange: function(e) {
                            return v({
                                type: J.Change,
                                payload: {
                                    field: "useRecall",
                                    value: e
                                }
                            })
                        }
                    })), !p.e && a.a.createElement(j.c, {
                        label: i("message.general.voicevideocall"),
                        editing: B.editing,
                        isFreePlan: f("message"),
                        onToggle: T("useVoip")
                    }, a.a.createElement(j.h, {
                        id: "msg_voip",
                        used: "Y" === B.value,
                        editing: B.editing,
                        onChange: function(e) {
                            return le(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if ((e ? "Y" : "N") === B.defaultValue) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 4, Object(g.c)((function(t) {
                                                return {
                                                    type: "alert",
                                                    title: i(e ? "message.general.voicevideocallalert.title2" : "message.general.voicevideocallalert.title1"),
                                                    description: i("message.general.voicevideocallalert.desc"),
                                                    onConfirm: function() {
                                                        t(void 0)
                                                    },
                                                    onCancel: function() {
                                                        e = !e, t(null)
                                                    }
                                                }
                                            }));
                                        case 4:
                                            v({
                                                type: J.Change,
                                                payload: {
                                                    field: "useVoip",
                                                    value: e ? "Y" : "N"
                                                }
                                            });
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    })), a.a.createElement(j.c, {
                        label: i("message.general.msgfunction.lbl"),
                        tooltip: i("message.general.msgfunction.tooltip"),
                        editing: W.editing,
                        isFreePlan: f("message"),
                        onToggle: T("msgServices")
                    }, a.a.createElement(j.h, {
                        id: "msg_services",
                        used: W.value.MESSAGE,
                        onLabel: W.value.MESSAGE ? a.a.createElement(a.a.Fragment, null, [].concat(ne(W.value.NOTE ? [i("common.msgnote.lbl")] : []), ne(W.value.CALENDAR ? [i("common.msgcal.lbl")] : []), ne(W.value.FOLDER ? [i("common.msgfolder.lbl")] : []), ne(W.value.TASK ? [i("common.msgtask.lbl")] : [])).join(", "), " ", i("common.use")) : i("common.notuse"),
                        editing: W.editing,
                        onChange: function(e) {
                            return le(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (t.prev = 0, !e) {
                                                t.next = 6;
                                                break
                                            }
                                            return t.next = 4, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgfunction.use.alert.title"
                                                    }),
                                                    checks: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgfunction.use.alert.desc"
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            t.next = 8;
                                            break;
                                        case 6:
                                            return t.next = 8, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgfunction.notuse.alert.title"
                                                    }),
                                                    checks: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgfunction.notuse.alert.desc"
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 8:
                                            v({
                                                type: J.Change,
                                                payload: {
                                                    field: "msgServices",
                                                    value: Object.assign({}, e ? ue : ce)
                                                }
                                            }), t.next = 14;
                                            break;
                                        case 11:
                                            t.prev = 11, t.t0 = t.catch(0), console.log(t.t0);
                                        case 14:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, 11]
                                ])
                            })))
                        }
                    }, W.editing && W.value.MESSAGE && a.a.createElement("div", {
                        className: "func_list"
                    }, a.a.createElement(C.e, {
                        rootElementType: "span",
                        label: i("common.msgnote.lbl"),
                        checked: W.value.NOTE,
                        disabled: !W.value.MESSAGE,
                        onChange: function() {
                            return le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (t = !W.value.NOTE) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 4, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgnote.notuse.alert.title"
                                                    }),
                                                    checks: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgnote.notuse.alert.desc"
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            v({
                                                type: J.Change,
                                                payload: {
                                                    field: "msgServices",
                                                    value: Object.assign(Object.assign({}, W.value), {
                                                        NOTE: t
                                                    })
                                                }
                                            });
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }), a.a.createElement(C.e, {
                        rootElementType: "span",
                        label: i("common.msgcal.lbl"),
                        checked: W.value.CALENDAR,
                        disabled: !W.value.MESSAGE,
                        onChange: function() {
                            return le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (t = !W.value.CALENDAR) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 4, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgcal.notuse.alert.title"
                                                    }),
                                                    checks: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgcal.notuse.alert.desc"
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            v({
                                                type: J.Change,
                                                payload: {
                                                    field: "msgServices",
                                                    value: Object.assign(Object.assign({}, W.value), {
                                                        CALENDAR: t
                                                    })
                                                }
                                            });
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }), p.c && a.a.createElement(C.e, {
                        rootElementType: "span",
                        label: i("common.msgfolder.lbl"),
                        checked: W.value.FOLDER,
                        disabled: !W.value.MESSAGE,
                        onChange: function() {
                            return le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (t = !W.value.FOLDER) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 4, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgfolder.notuse.alert.title"
                                                    }),
                                                    checks: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgfolder.notuse.alert.desc"
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            v({
                                                type: J.Change,
                                                payload: {
                                                    field: "msgServices",
                                                    value: Object.assign(Object.assign({}, W.value), {
                                                        FOLDER: t
                                                    })
                                                }
                                            });
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }), a.a.createElement(C.e, {
                        rootElementType: "span",
                        label: i("common.msgtask.lbl"),
                        checked: W.value.TASK,
                        disabled: !W.value.MESSAGE,
                        onChange: function() {
                            return le(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (t = !W.value.TASK) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 4, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgtask.notuse.alert.title"
                                                    }),
                                                    checks: a.a.createElement(N.a, {
                                                        i18nKey: "message.general.msgtask.notuse.alert.desc"
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            v({
                                                type: J.Change,
                                                payload: {
                                                    field: "msgServices",
                                                    value: Object.assign(Object.assign({}, W.value), {
                                                        TASK: t
                                                    })
                                                }
                                            });
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    })), a.a.createElement("p", {
                        className: "lw_note"
                    }, a.a.createElement(N.a, {
                        i18nKey: "message.general.msgfunction.desc"
                    }))))), a.a.createElement(j.d, {
                        title: i("message.general.msgfile.header")
                    }, a.a.createElement(j.c, {
                        label: i("message.general.msgfile.searchperiod.lbl"),
                        editing: U.editing,
                        isFreePlan: f("message"),
                        onToggle: T("msgKeepTime")
                    }, a.a.createElement(j.f, {
                        id: "msg_keep_time",
                        editing: U.editing,
                        selectOptions: F({
                            t: i
                        }),
                        selectedValue: U.value,
                        onChange: fe
                    })), a.a.createElement(j.c, {
                        label: i("message.general.msgfile.downloadperiod.lbl"),
                        tooltip: i("message.general.msgfile.downloadperiod.desc").split("/n").map((function(e, t) {
                            return a.a.createElement(a.a.Fragment, {
                                key: t
                            }, !!t && a.a.createElement("br", null), e)
                        })),
                        editing: q.editing,
                        isFreePlan: f("message"),
                        onToggle: T("fileKeepTime")
                    }, a.a.createElement(j.f, {
                        id: "file_keep_time",
                        editing: q.editing,
                        selectOptions: I({
                            t: i
                        }),
                        selectedValue: q.value,
                        onChange: me
                    })), a.a.createElement(j.c, {
                        label: i("message.general.msgfile.maxsize.lbl"),
                        editing: H.editing,
                        isFreePlan: f("message"),
                        onToggle: T("fileMaxSize")
                    }, a.a.createElement(j.f, {
                        id: "file_max_size",
                        editing: H.editing,
                        selectOptions: [{
                            value: "1",
                            label: "1MB"
                        }, {
                            value: "5",
                            label: "5MB"
                        }, {
                            value: "10",
                            label: "10MB"
                        }, {
                            value: "20",
                            label: "20MB"
                        }, {
                            value: "50",
                            label: "50MB"
                        }, {
                            value: "100",
                            label: "100MB"
                        }, {
                            value: "500",
                            label: "500MB"
                        }, {
                            value: "1024",
                            label: "1GB"
                        }, {
                            value: "2048",
                            label: "2GB"
                        }],
                        selectedValue: H.value,
                        onChange: function(e) {
                            return v({
                                type: J.Change,
                                payload: {
                                    field: "fileMaxSize",
                                    value: e
                                }
                            })
                        }
                    }))), a.a.createElement(j.d, {
                        title: i("common.msgnote.lbl")
                    }, a.a.createElement(j.c, {
                        label: i("teamgroup.note.maxsize.lbl"),
                        editing: $.editing,
                        isFreePlan: f("message"),
                        onToggle: T("noteFileMaxSize")
                    }, a.a.createElement(j.f, {
                        id: "note_file_max_size",
                        editing: $.editing,
                        selectOptions: [{
                            value: 10,
                            label: "10MB"
                        }, {
                            value: 20,
                            label: "20MB"
                        }, {
                            value: 50,
                            label: "50MB"
                        }, {
                            value: 100,
                            label: "100MB"
                        }, {
                            value: 500,
                            label: "500MB"
                        }, {
                            value: 1024,
                            label: "1GB"
                        }, {
                            value: 2048,
                            label: "2GB"
                        }],
                        selectedValue: $.value,
                        onChange: function(e) {
                            return v({
                                type: J.Change,
                                payload: {
                                    field: "noteFileMaxSize",
                                    value: Number(e)
                                }
                            })
                        }
                    })), a.a.createElement(j.c, {
                        label: i("teamgroup.note.trashkeep.lbl"),
                        editing: Q.editing,
                        isFreePlan: f("message"),
                        onToggle: T("noteRecycleBinPeriod")
                    }, a.a.createElement(j.f, {
                        id: "note_recycle_bin_period",
                        editing: Q.editing,
                        selectOptions: [{
                            value: -1,
                            label: i("teamgroup.note.trashkeep.opn.infinite")
                        }, {
                            value: 30,
                            label: i("teamgroup.note.trashkeep.opn.nthday", {
                                N: "30"
                            })
                        }, {
                            value: 60,
                            label: i("teamgroup.note.trashkeep.opn.nthday", {
                                N: "60"
                            })
                        }, {
                            value: 90,
                            label: i("teamgroup.note.trashkeep.opn.nthday", {
                                N: "90"
                            })
                        }],
                        selectedValue: Q.value,
                        onChange: function(e) {
                            return v({
                                type: J.Change,
                                payload: {
                                    field: "noteRecycleBinPeriod",
                                    value: Number(e)
                                }
                            })
                        }
                    }))), a.a.createElement(j.d, {
                        title: i("common.msgcal.lbl")
                    }, a.a.createElement("div", {
                        className: M()("option", {
                            ui_freeplus: f("message")
                        })
                    }, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(N.a, {
                        i18nKey: "message.general.msgcal.desc",
                        components: [a.a.createElement(x.b, {
                            to: "/service/calendar/general",
                            className: "link",
                            target: "_blank"
                        })]
                    })))), p.c && a.a.createElement(j.d, {
                        title: i("common.msgfolder.lbl")
                    }, ie ? a.a.createElement("div", {
                        className: "option"
                    }, a.a.createElement("p", {
                        className: "msg"
                    }, a.a.createElement(N.a, {
                        i18nKey: "message.general.msgfolder.desc",
                        components: [a.a.createElement(x.b, {
                            to: "/service/drive/general",
                            className: "link",
                            target: "_blank"
                        })]
                    }))) : a.a.createElement(a.a.Fragment, null, a.a.createElement(j.c, {
                        label: i("teamgroup.folder.linkshare.lbl"),
                        tooltip: i("teamgroup.folder.linkshare.tooltip"),
                        editing: X.editing,
                        isFreePlan: f("message-folder"),
                        onToggle: T("folderUseLink")
                    }, a.a.createElement(j.h, {
                        id: "folder_use_link",
                        used: X.value,
                        editing: X.editing,
                        onChange: function(e) {
                            return le(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (e) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(g.c)((function(t) {
                                                return {
                                                    type: "alert",
                                                    title: i("teamgroup.folder.linkshare.desc2"),
                                                    onCancel: function() {
                                                        e = !e, t(void 0)
                                                    },
                                                    onConfirm: t
                                                }
                                            }));
                                        case 3:
                                            v({
                                                type: J.Change,
                                                payload: {
                                                    field: "folderUseLink",
                                                    value: e
                                                }
                                            });
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }), a.a.createElement("div", {
                        className: "setting"
                    }, a.a.createElement("p", {
                        className: "lw_note"
                    }, a.a.createElement(N.a, {
                        i18nKey: "teamgroup.folder.linkshare.desc3",
                        components: [a.a.createElement("span", {
                            key: "0",
                            className: "negative"
                        })]
                    })))), a.a.createElement(j.c, {
                        label: i("teamgroup.folder.linkauth.lbl"),
                        editing: Z.editing,
                        isFreePlan: f("message-folder"),
                        onToggle: T("folderLinkPermission")
                    }, a.a.createElement("div", {
                        className: "set"
                    }, a.a.createElement("p", null, Z.value.useOfficeLink && i("teamgroup.folder.linkauth.opn.employee")), a.a.createElement("p", null, Z.value.useGeneralLink && i("drive.companyfolder.linkauth.opn.haslink")), a.a.createElement("p", null, Z.value.useSecurityLink && i("teamgroup.folder.linkauth.opn.otp"))), a.a.createElement("div", {
                        className: "setting"
                    }, a.a.createElement("p", {
                        className: "fm_chk"
                    }, a.a.createElement(C.e, {
                        label: i("teamgroup.folder.linkauth.opn.employee"),
                        checked: Z.value.useOfficeLink,
                        onChange: ge("useOfficeLink")
                    })), a.a.createElement("p", {
                        className: "fm_chk"
                    }, a.a.createElement(C.e, {
                        label: i("drive.companyfolder.linkauth.opn.haslink"),
                        checked: Z.value.useGeneralLink,
                        onChange: ge("useGeneralLink")
                    })), a.a.createElement("p", {
                        className: "fm_chk"
                    }, a.a.createElement(C.e, {
                        label: i("teamgroup.folder.linkauth.opn.otp"),
                        checked: Z.value.useSecurityLink,
                        onChange: ge("useSecurityLink")
                    })))), a.a.createElement(j.c, {
                        label: i("teamgorup.folder.linklife.lbl"),
                        editing: te.editing,
                        isFreePlan: f("message-folder"),
                        onToggle: T("folderLinkMaxDuration")
                    }, a.a.createElement(j.f, {
                        id: "folder_link_max_duration",
                        editing: te.editing,
                        selectOptions: [{
                            value: -1,
                            label: i("teamgroup.folder.linklife.opn.nolimit")
                        }, {
                            value: 7,
                            label: i("teamgroup.folder.linklife.opn.7d")
                        }, {
                            value: 30,
                            label: i("teamgroup.folder.linklife.opn.30d")
                        }, {
                            value: 90,
                            label: i("teamgroup.folder.linklife.opn.90d")
                        }, {
                            value: 180,
                            label: i("teamgroup.folder.linklife.opn.180d")
                        }],
                        selectedValue: te.value,
                        onChange: function(e) {
                            return v({
                                type: J.Change,
                                payload: {
                                    field: "folderLinkMaxDuration",
                                    value: Number(e)
                                }
                            })
                        }
                    })), a.a.createElement(j.c, {
                        label: i("teamgroup.note.trashkeep.lbl"),
                        tooltip: i("teamgroup.folder.trashkeep.tooltip"),
                        editing: oe.editing,
                        isFreePlan: f("message-folder"),
                        onToggle: T("folderEmptyCycle")
                    }, a.a.createElement(j.f, {
                        id: "folder_empty_cycle",
                        editing: oe.editing,
                        selectOptions: [{
                            value: 0,
                            label: i("teamgroup.note.trashkeep.opn.infinite")
                        }, {
                            value: 5,
                            label: i("teamgroup.note.trashkeep.opn.nthday", {
                                N: "5"
                            })
                        }, {
                            value: 15,
                            label: i("teamgroup.note.trashkeep.opn.nthday", {
                                N: "15"
                            })
                        }, {
                            value: 30,
                            label: i("teamgroup.note.trashkeep.opn.nthday", {
                                N: "30"
                            })
                        }, {
                            value: 50,
                            label: i("teamgroup.note.trashkeep.opn.nthday", {
                                N: "50"
                            })
                        }],
                        selectedValue: oe.value,
                        onChange: function(e) {
                            return v({
                                type: J.Change,
                                payload: {
                                    field: "folderEmptyCycle",
                                    value: Number(e)
                                }
                            })
                        }
                    })), a.a.createElement("button", {
                        type: "button",
                        className: M()("opt_toggle", {
                            fold: !_
                        }),
                        disabled: f("message-folder"),
                        onClick: function() {
                            return L((function(e) {
                                return !e
                            }))
                        }
                    }, i("drive.general.advanced")), _ && a.a.createElement(O.a, {
                        onClickSubPage: function() {
                            return h.push("#file-version")
                        },
                        data: n.data
                    }))), pe && a.a.createElement(j.d, {
                        title: i("message.general.msgfile.webmode.header")
                    }, a.a.createElement(j.c, {
                        label: i("message.general.msgfile.webmode.lbl"),
                        tooltip: i("message.general.msgfile.webmode.desc"),
                        editing: Y.editing,
                        isFreePlan: f("message"),
                        onToggle: T("useWebTalkSimpleMode")
                    }, a.a.createElement(j.e, {
                        id: "msg_webtalk_mode",
                        editing: Y.editing,
                        selectOptions: [{
                            value: "N",
                            label: i("message.general.msgfile.webmode.opn.one.individual")
                        }, {
                            value: "Y",
                            label: i("message.general.msgfile.webmode.opn.two.enforce")
                        }],
                        selectedValue: Y.value,
                        onChange: function(e) {
                            return v({
                                type: J.Change,
                                payload: {
                                    field: "useWebTalkSimpleMode",
                                    value: e
                                }
                            })
                        }
                    }))), k && a.a.createElement(z, {
                        keepTime: k,
                        onConfirm: de
                    }))
                };

            function me(e) {
                return function(e) {
                    if (Array.isArray(e)) return pe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ge(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function de(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || ge(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ge(e, t) {
                if (e) {
                    if ("string" == typeof e) return pe(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? pe(e, t) : void 0
                }
            }

            function pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var be = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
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
                            }))).then(i, l)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                ve = a.a.createElement(i.a, null, (function(e) {
                    return e("common.alert.confirmexit")
                }));

            function ye(e) {
                var t = de(e, 5),
                    n = t[0].data,
                    r = t[1].data,
                    a = t[2],
                    o = t[3],
                    i = t[4],
                    l = (r.messagePolicyList || []).reduce((function(e, t) {
                        return e[t.policyName] = t.policyValue, e
                    }), {}),
                    c = {
                        MESSAGE: !1,
                        TASK: !1,
                        CALENDAR: !1,
                        FOLDER: !1,
                        NOTE: !1
                    },
                    u = a.displayServices.filter((function(e) {
                        return "MESSAGE" !== e
                    }));
                return u.forEach((function(e) {
                    c[e] = !0
                })), c.MESSAGE = u.length > 0, {
                    useReadMember: Object(j.i)(n, ["unreadYn", "unreadValue"]),
                    useRecallYn: Object(j.i)(n, "recallYn"),
                    useRecall: Object(j.i)(n, "recallValue"),
                    useVoip: Object(j.i)(n, "voipYn"),
                    useWebTalkSimpleMode: Object(j.i)(n, "webTalkSimpleModeYn"),
                    msgKeepTime: Object(j.i)(l, "MSG_KEEP_TIME"),
                    fileKeepTime: Object(j.i)(l, "FILE_KEEP_TIME"),
                    fileMaxSize: Object(j.i)(l, "FILE_MAX_SIZE"),
                    msgServices: Object(j.i)(c, ["MESSAGE", "TASK", "CALENDAR", "FOLDER", "NOTE"]),
                    noteFileMaxSize: Object(j.i)(o, "fileMaxSize"),
                    noteRecycleBinPeriod: Object(j.i)(o, "recycleBinPeriod"),
                    folderUseLink: Object(j.i)(i, "useLink"),
                    folderLinkPermission: Object(j.i)(i, ["useOfficeLink", "useGeneralLink", "useSecurityLink"]),
                    folderLinkMaxDuration: Object(j.i)(i, "linkMaxDuration"),
                    folderEmptyCycle: Object(j.i)(i, "emptyCycle")
                }
            }

            function he() {
                for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return t.some((function(e) {
                    return !Object(o.isEqual)(e.defaultValue, e.value)
                }))
            }

            function Ee(e) {
                var t = e.useRecall,
                    n = e.useRecallYn,
                    r = e.useReadMember,
                    a = e.useVoip,
                    o = e.useWebTalkSimpleMode,
                    i = r.value,
                    l = r.defaultValue;
                return he(t, n, a, o) || l.unreadValue !== i.unreadValue || l.unreadYn !== i.unreadYn ? c.h.setMessageConfig({
                    recallValue: t.value,
                    recallYn: n.value,
                    unreadValue: r.value.unreadValue,
                    unreadYn: r.value.unreadYn,
                    voipYn: a.value,
                    webTalkSimpleModeYn: o.value
                }) : Promise.resolve()
            }

            function Oe(e, t) {
                var n = t.msgKeepTime,
                    r = t.fileKeepTime,
                    a = t.fileMaxSize;
                return he(n, r, a) ? m.a.setMessageConfig(e, {
                    policyNameValueList: [{
                        policyName: "MSG_KEEP_TIME",
                        policyValue: n.value
                    }, {
                        policyName: "FILE_KEEP_TIME",
                        policyValue: r.value
                    }, {
                        policyName: "FILE_MAX_SIZE",
                        policyValue: a.value
                    }]
                }) : Promise.resolve()
            }

            function ke(e) {
                var t = e.msgServices;
                return Object.keys(t.value).reduce((function(e, n) {
                    return t.value[n] && e.push(n), e
                }), [])
            }

            function Se(e) {
                return be(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                    var n;
                    return regeneratorRuntime.wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                            case 0:
                                if (he(e.msgServices)) {
                                    t.next = 3;
                                    break
                                }
                                return t.abrupt("return", Promise.resolve());
                            case 3:
                                return n = ke(e), t.abrupt("return", s.f.setCollaboSapcesConfig({
                                    displayServices: n
                                }));
                            case 5:
                            case "end":
                                return t.stop()
                        }
                    }), t)
                })))
            }

            function je(e) {
                var t = e.noteFileMaxSize,
                    n = e.noteRecycleBinPeriod;
                return he(t, n) ? u.c.setNoteConfig({
                    fileMaxSize: t.value,
                    recycleBinPeriod: n.value
                }) : Promise.resolve()
            }

            function we(e) {
                var t = e.folderUseLink,
                    n = e.folderLinkPermission,
                    r = e.folderLinkMaxDuration,
                    a = e.folderEmptyCycle,
                    o = t.value,
                    i = n.value,
                    l = n.defaultValue;
                return he(t, r, a) || l.useGeneralLink !== i.useGeneralLink || l.useOfficeLink !== i.useOfficeLink || l.useSecurityLink !== i.useSecurityLink ? f.a.setFolderConfig({
                    emptyCycle: a.value,
                    linkMaxDuration: r.value,
                    useOfficeLink: o && i.useOfficeLink,
                    usePasswordLink: o && i.useGeneralLink,
                    usePublicLink: o && i.useGeneralLink,
                    useSecurityLink: o && i.useSecurityLink
                }) : Promise.resolve()
            }

            function Ce(e) {
                return (e = e || window.event) && (e.returnValue = ve), ve
            }
            t.default = function() {
                var e, t, n = this,
                    o = Object(l.a)().t,
                    i = Object(S.a)().isFreePlan,
                    C = Object(b.e)().data,
                    P = C.domainId,
                    M = C.services,
                    A = Object(v.f)(),
                    N = Object(O.c)({
                        serviceCd: "MESSAGE_CONFIG"
                    }),
                    R = de(Object(r.useState)(!0), 2),
                    x = R[0],
                    _ = R[1],
                    L = de(Object(r.useState)(0), 2),
                    T = L[0],
                    D = L[1],
                    F = Object(r.useRef)({}),
                    I = Object(h.c)((function() {
                        return be(n, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.abrupt("return", Promise.all([c.h.getMessageConfig(), m.a.getMessageConfig(P), s.f.getCollaboSpacesConfig(), u.c.getNoteConfig(), f.a.getFolderConfig()]).then(ye));
                                    case 1:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [P, T]),
                    V = M.has("drive"),
                    K = null !== (t = null === (e = A.find((function(e) {
                        return e.id === v.a.SERVICE_MESSAGE
                    }))) || void 0 === e ? void 0 : e.name) && void 0 !== t ? t : "",
                    G = function() {
                        return be(n, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (x) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(k.a)();
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    };
                return Object(r.useEffect)((function() {
                    if (!x) return window.addEventListener("beforeunload", Ce),
                        function() {
                            window.removeEventListener("beforeunload", Ce)
                        }
                }), [x]), a.a.createElement(y.c, {
                    breadcrumbs: [{
                        label: o("gnb.service")
                    }],
                    banners: me(i("message") ? [d.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(y.b, {
                    className: "service",
                    title: K,
                    guide: "/adm-svcms-qm",
                    tabs: p.e ? void 0 : w.a,
                    task: !i("message") && a.a.createElement(j.g, {
                        cancelDisabled: x,
                        saveDisabled: x,
                        onCancel: function() {
                            return be(n, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, G();
                                        case 2:
                                            D((function(e) {
                                                return e + 1
                                            }));
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        onSave: function() {
                            return be(n, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, r, a, i;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (1 !== (r = ke(F.current)).length || !r.includes("MESSAGE")) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 4, Object(g.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: o("message.general.msgfunction.min.alert"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 4:
                                            e.next = 7;
                                            break;
                                        case 6:
                                            r.length || r.push("MESSAGE");
                                        case 7:
                                            return e.next = 9, Object(g.c)((function(e, t) {
                                                return {
                                                    title: o("common.alert.confirmsave.tit"),
                                                    description: o("common.alert.confirmsave.desc.ten"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 9:
                                            return a = F.current, e.prev = 10, _(!0), e.next = 14, Promise.all([Ee(a), Oe(P, a), Se(a), je(a), M.has("drive") ? Promise.resolve() : we(a)]);
                                        case 14:
                                            Object(E.a)(o("common.toast.saved")), e.next = 29;
                                            break;
                                        case 17:
                                            if (e.prev = 17, e.t0 = e.catch(10), i = null === (t = null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.response) || void 0 === t ? void 0 : t.data.code, 409 !== (null === (n = null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.response) || void 0 === n ? void 0 : n.status)) {
                                                e.next = 29;
                                                break
                                            }
                                            e.t1 = i, e.next = "ALREADY_RUNNING" === e.t1 ? 25 : 28;
                                            break;
                                        case 25:
                                            return e.next = 27, Object(g.c)({
                                                title: o("common.alert.repeatedrequest"),
                                                description: o("common.exception.desc"),
                                                onConfirm: g.c.close
                                            });
                                        case 27:
                                        case 28:
                                            return e.abrupt("break", 29);
                                        case 29:
                                            return e.prev = 29, D((function(e) {
                                                return e + 1
                                            })), e.finish(29);
                                        case 32:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [10, 17, 29, 32]
                                ])
                            })))
                        }
                    }),
                    onLeave: function(e) {
                        return be(n, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, G();
                                    case 2:
                                        e();
                                    case 3:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, !!I && a.a.createElement(fe, {
                    data: I,
                    fileVersion: N,
                    onUpdate: function(e) {
                        F.current = e, _ && _(!Object(j.j)(e))
                    }
                })), p.c && !V && !i("message") && a.a.createElement(y.e, {
                    hash: "#file-version"
                }, a.a.createElement(O.b, {
                    fileVersion: N,
                    page: "message"
                })))
            }
        }
    }
]);
//# sourceMappingURL=1228.669d6ca1ea120203fef0.js.map