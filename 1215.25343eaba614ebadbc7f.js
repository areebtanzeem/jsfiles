(window.webpackJsonp = window.webpackJsonp || []).push([
    [1215], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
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
                    var o = i(a, 2),
                        l = o[0],
                        s = o[1];
                    n(e[l], s) || (r = null != r ? r : {}, "object" === c(e[l]) && "object" === c(s) ? r[l] = u(e[l], t[l], n) : r[l] = s)
                })), r
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function d(e, t) {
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
            var m = {
                added: null,
                removed: null
            };
            var b = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = d(n, 2),
                    i = a[0],
                    l = a[1],
                    c = Object(r.useState)(m),
                    f = d(c, 2),
                    b = f[0],
                    p = f[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != i) return "object" !== s(e) || "object" !== s(i) ? e === i ? void p(m) : void p({
                            added: e,
                            removed: i
                        }) : void p({
                            added: u(i, e, t),
                            removed: u(e, i, t)
                        });
                        l(e)
                    }
                }), [e]);
                var y = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    l(t), p(m)
                };
                return [b, y, i]
            }
        },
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
        1784: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return y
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

            function d(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = m(e);
                    if (t) {
                        var a = m(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return f(this, n)
                }
            }

            function f(e, t) {
                if (t && ("object" == i(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function m(e) {
                return (m = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var b = function(e, t, n, r) {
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
                    var t, n, r, a = d(o);

                    function o() {
                        return l(this, o), a.apply(this, arguments)
                    }
                    return t = o, (n = [{
                        key: "searchMembers",
                        value: function(e) {
                            return b(this, void 0, void 0, regeneratorRuntime.mark((function t() {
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
                            return b(this, void 0, void 0, regeneratorRuntime.mark((function e() {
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
                            return b(this, void 0, void 0, regeneratorRuntime.mark((function e() {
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
                            return b(this, void 0, void 0, regeneratorRuntime.mark((function t() {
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
                            return b(this, void 0, void 0, regeneratorRuntime.mark((function t() {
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
                            return b(this, void 0, void 0, regeneratorRuntime.mark((function e() {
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
            var y, v, h = p;

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }! function(e) {
                e.ALL = "ALL", e.CUSTOM = "CUSTOM", e.ADMIN_ONLY = "ADMIN_WRITE_ONLY"
            }(y || (y = {})),
            function(e) {
                e.ALL = "ALL", e.CUSTOM = "CUSTOM"
            }(v || (v = {}));
            var E, O = new h({
                defaultConfigs: {
                    transformResponse: [a.c].concat((E = r.a.defaults.transformResponse, function(e) {
                        if (Array.isArray(e)) return g(e)
                    }(E) || function(e) {
                        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                    }(E) || function(e, t) {
                        if (e) {
                            if ("string" == typeof e) return g(e, t);
                            var n = {}.toString.call(e).slice(8, -1);
                            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
                        }
                    }(E) || function() {
                        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()))
                }
            });
            t.c = O
        },
        1940: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return s
            })), n.d(t, "a", (function() {
                return d
            })), n.d(t, "c", (function() {
                return f
            })), n.d(t, "d", (function() {
                return m
            }));
            var r = n(0),
                a = n.n(r),
                o = n(10),
                i = n(1692),
                l = n(1691),
                c = n(44),
                u = n(145),
                s = function(e) {
                    var t, n, r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {};
                    Object(c.c)({
                        type: "alert",
                        title: b[null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code] || o.a.t("default.error.msg"),
                        onConfirm: function() {
                            r(), c.c.close()
                        }
                    })
                },
                d = function(e) {
                    var t, n, r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {},
                        o = (null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.data) || {},
                        l = o.countLimit,
                        s = o.currentBoardCount,
                        d = o.currentCategoryCount;
                    Object(c.c)({
                        title: Object(u.b)("home.addboard.alert.max"),
                        description: a.a.createElement(a.a.Fragment, null, a.a.createElement(i.a, {
                            i18nKey: "home.addboard.alert.maxdesc",
                            values: {
                                N: l,
                                board: s,
                                category: d
                            }
                        }), a.a.createElement("br", null), a.a.createElement("br", null), a.a.createElement(i.a, {
                            i18nKey: "home.addboard.alert.maxdesc1"
                        })),
                        onConfirm: function() {
                            r(), c.c.close()
                        }
                    })
                },
                f = function(e) {
                    var t, n;
                    return "BOARD_TOTAL_COUNT_OVER" === (null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code)
                },
                m = function(e) {
                    var t, n, r, a;
                    return "NOT_EXIST_BOARD" === (null == e || null === (t = e.response) || void 0 === t || null === (n = t.data) || void 0 === n ? void 0 : n.code) || "NOT_EXIST_GROUP_TITLE" === (null == e || null === (r = e.response) || void 0 === r || null === (a = r.data) || void 0 === a ? void 0 : a.code)
                },
                b = {
                    BOARD_TOTAL_COUNT_OVER: a.a.createElement(l.a, null, (function(e) {
                        return e("home.alert.countover.desc")
                    })),
                    UNAUTHORIZED: a.a.createElement(l.a, null, (function(e) {
                        return e("home.alert.error.unauthorized.tit")
                    })),
                    FORBIDDEN: a.a.createElement(l.a, null, (function(e) {
                        return e("home.alert.error.unauthorized.tit")
                    })),
                    INTERNAL_SERVER_ERROR: a.a.createElement(l.a, null, (function(e) {
                        return e("default.error.msg")
                    })),
                    NOT_EXIST_BOARD: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.alert.alreadydeleteboard")
                    })),
                    NOT_EXIST_GROUP_TITLE: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.alert.alreadydeletecatagory")
                    })),
                    ZIP_FILE_LIMIT: a.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.alert.zipblocked")
                    })),
                    OLD_FILE_EXIST: a.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.alert.exist")
                    })),
                    FILE_IS_BEING_CREATED: a.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.alert.overlap")
                    })),
                    REQUESTS_EXCEEDED: a.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.alert.limit")
                    })),
                    BOARD_ADMIN_COUNT_OVER: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.manager.alert2")
                    })),
                    BOARD_EXCEPTION_COUNT_OVER: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.auth.public.alert3")
                    })),
                    BOARD_USER_COUNT_OVER: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.alert.authmax")
                    })),
                    HAS_GARBAGE_CATEGORY: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.addedheading.deletedlabelealert.title")
                    })),
                    INVALID_BOARD_CATEGORY_NAME: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    })),
                    DUPLICATE_BOARD_CATEGORY_NAME: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    })),
                    BOARD_CATEGORY_COUNT_OVER: a.a.createElement(l.a, null, (function(e) {
                        return e("home.addboard.addedheading.recheckalert.title")
                    }))
                }
        },
        1956: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(45),
                i = n(1691),
                l = n(15),
                c = n(145),
                u = n(1711);

            function s(e) {
                return function(e) {
                    if (Array.isArray(e)) return d(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function(e) {
                return [{
                    label: a.a.createElement(i.a, null, (function(e) {
                        return e("home.general.tabtit")
                    })),
                    link: "/service/board/general"
                }, {
                    label: a.a.createElement(i.a, null, (function(e) {
                        return e("home.main.tabtit")
                    })),
                    link: "/service/board/main"
                }, {
                    label: a.a.createElement(i.a, null, (function(t) {
                        return e == l.d.SMALL ? t("home.board.mtabtit") : t("home.board.tabtit")
                    })),
                    link: "/service/board/boards"
                }].concat(s(Object(u.d)("/service/board/clear")({
                    isMobile: o.isMobile
                }) ? [{
                    label: Object(c.b)("board.cleanup.selmethod.btn.cleanup"),
                    link: "/service/board/clear"
                }] : []), [{
                    label: a.a.createElement(i.a, null, (function(e) {
                        return e("home.boardbackup.tabtit")
                    })),
                    link: "/service/board/post-backups"
                }])
            }
        },
        2617: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                o = n(10),
                i = n(139),
                l = n(1784),
                c = n(44),
                u = n(1702),
                s = n(15),
                d = n(1693),
                f = n(216),
                m = n(1697),
                b = n(108),
                p = n(1698),
                y = n(1716),
                v = n(1940),
                h = n(1956),
                g = n(21),
                E = n.n(g),
                O = n(1705);

            function _(e, t) {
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
                        if ("string" == typeof e) return A(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? A(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var S = {
                    ALL: o.a.t("home.opt.authLevel3"),
                    ONLY_MANAGER: o.a.t("home.opt.authLevel4")
                },
                w = function(e) {
                    var t = e.data,
                        n = e.isEditing,
                        r = e.onChangeData,
                        o = e.onChangeEditing,
                        l = Object(i.a)().t;
                    return a.a.createElement("div", {
                        className: E()("option", {
                            being_setup: n
                        }),
                        onClick: o
                    }, a.a.createElement("div", {
                        className: "hd"
                    }, a.a.createElement("em", null, l("home.general.boardCreation.lbl")), a.a.createElement(O.a, {
                        coverClassName: "help_box"
                    }, l("home.general.boardCreation.tooltip"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_setup"
                    }, l("drive.general.versionhistory.btn.set")), a.a.createElement("div", {
                        className: "set"
                    }, S[t]), a.a.createElement("div", {
                        className: "setting"
                    }, Object.entries(S).map((function(e, n) {
                        var o = _(e, 2),
                            i = o[0],
                            l = o[1];
                        return a.a.createElement("p", {
                            key: i,
                            className: "fm_chk"
                        }, a.a.createElement("input", {
                            type: "radio",
                            className: "lw_radio",
                            id: "board_auth_".concat(n),
                            name: "board_auth_".concat(n),
                            value: i,
                            checked: t === i,
                            onChange: function() {
                                return r(i)
                            }
                        }), a.a.createElement("label", {
                            htmlFor: "board_auth_".concat(n)
                        }, l))
                    }))))
                },
                C = n(1708);

            function j(e, t) {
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
                        if ("string" == typeof e) return N(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? N(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var R = {
                    ONLY_MANAGER: o.a.t("home.opt.authLevel1"),
                    ALL: o.a.t("home.opt.authLevel2")
                },
                T = function(e) {
                    var t = e.data,
                        n = e.isEditing,
                        r = e.onChangeData,
                        o = e.onChangeEditing,
                        l = e.disabled,
                        c = Object(i.a)().t;
                    return a.a.createElement("div", {
                        className: E()("option", {
                            being_setup: n,
                            ui_freeplus: l
                        }),
                        onClick: function() {
                            l || o()
                        }
                    }, a.a.createElement("div", {
                        className: "hd"
                    }, a.a.createElement("em", null, c("home.general.mustRead.lbl")), l ? a.a.createElement(a.a.Fragment, null, " ", a.a.createElement(C.b, null)) : a.a.createElement(O.a, {
                        coverClassName: "help_box"
                    }, c("home.general.mustRead.tooltip"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_setup"
                    }, c("drive.general.versionhistory.btn.set")), a.a.createElement("div", {
                        className: "set"
                    }, R[t]), a.a.createElement("div", {
                        className: "setting"
                    }, Object.entries(R).map((function(e, n) {
                        var o = j(e, 2),
                            i = o[0],
                            l = o[1];
                        return a.a.createElement("p", {
                            key: i,
                            className: "fm_chk"
                        }, a.a.createElement("input", {
                            type: "radio",
                            className: "lw_radio",
                            id: "home_".concat(n),
                            name: "home_".concat(n),
                            value: i,
                            checked: t === i,
                            onChange: function() {
                                return r(i)
                            }
                        }), a.a.createElement("label", {
                            htmlFor: "home_".concat(n)
                        }, l))
                    }))))
                };

            function I(e, t) {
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
                        if ("string" == typeof e) return k(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = {
                    ALL: o.a.t("home.opt.authLevel3"),
                    WRITER_OR_MASTER: o.a.t("home.opt.authLevel2")
                },
                x = function(e) {
                    var t = e.data,
                        n = e.isEditing,
                        r = e.onChangeData,
                        o = e.onChangeEditing,
                        l = e.disabled,
                        c = void 0 !== l && l,
                        u = Object(i.a)().t;
                    return a.a.createElement("div", {
                        className: E()("option", {
                            being_setup: n,
                            ui_freeplus: c
                        }),
                        onClick: function() {
                            c || o()
                        }
                    }, a.a.createElement("div", {
                        className: "hd"
                    }, a.a.createElement("em", null, u("home.general.readPost.lbl")), c ? a.a.createElement(a.a.Fragment, null, " ", a.a.createElement(C.b, null)) : a.a.createElement(O.a, {
                        coverClassName: "help_box"
                    }, u("home.general.readPost.tooltip"))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_setup"
                    }, u("drive.general.versionhistory.btn.set")), a.a.createElement("div", {
                        className: "set"
                    }, L[t]), a.a.createElement("div", {
                        className: "setting"
                    }, Object.entries(L).map((function(e, n) {
                        var o = I(e, 2),
                            i = o[0],
                            l = o[1];
                        return a.a.createElement("p", {
                            key: i,
                            className: "fm_chk"
                        }, a.a.createElement("input", {
                            type: "radio",
                            className: "lw_radio",
                            id: "home_read_".concat(n),
                            name: "home_read_".concat(n),
                            value: i,
                            checked: t === i,
                            onChange: function() {
                                return r(i)
                            }
                        }), a.a.createElement("label", {
                            htmlFor: "home_read_".concat(n)
                        }, l))
                    }))))
                };

            function D(e, t) {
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
                        if ("string" == typeof e) return M(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? M(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function M(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var P = {
                LIST: o.a.t("home.general.newpostViewtype.onlyBoardType"),
                LIST_FEED: o.a.t("home.general.newpostViewtype.BoardTpyeFeedType")
            };

            function U(e) {
                var t = e.data,
                    n = e.disabled,
                    r = e.isEditing,
                    o = e.onChangeData,
                    l = e.onChangeEditing,
                    c = Object(i.a)().t;
                return a.a.createElement("div", {
                    className: E()("option", {
                        being_setup: r,
                        ui_freeplus: n
                    }),
                    onClick: function() {
                        n || l()
                    }
                }, a.a.createElement("div", {
                    className: "hd"
                }, a.a.createElement("em", null, c("home.general.newpostViewtype.lbl")), n ? a.a.createElement(a.a.Fragment, null, " ", a.a.createElement(C.b, null)) : a.a.createElement(O.a, {
                    coverClassName: "help_box"
                }, c("home.general.newpostViewtype.tooltip"))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_setup"
                }, c("drive.general.versionhistory.btn.set")), a.a.createElement("div", {
                    className: "set"
                }, P[t]), a.a.createElement("div", {
                    className: "setting"
                }, Object.entries(P).map((function(e, n) {
                    var r = D(e, 2),
                        i = r[0],
                        l = r[1];
                    return a.a.createElement("p", {
                        key: i,
                        className: "fm_chk"
                    }, a.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "home_recent_article_view_".concat(n),
                        name: "home_recent_article_view_".concat(n),
                        value: i,
                        checked: t === i,
                        onChange: function() {
                            return o(i)
                        }
                    }), a.a.createElement("label", {
                        htmlFor: "home_recent_article_view_".concat(n)
                    }, l))
                }))))
            }
            var F = n(144),
                B = n(37);

            function V(e, t) {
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
                        if ("string" == typeof e) return z(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? z(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var G = function(e) {
                var t = e.data,
                    n = e.isEditing,
                    o = e.guideText,
                    l = e.title,
                    c = e.options,
                    u = e.onChangeEditing,
                    s = e.onSelectItem,
                    d = e.disabled,
                    f = void 0 !== d && d,
                    m = Object(i.a)().t,
                    b = Object(F.b)(),
                    p = V(Object(r.useState)(), 2),
                    y = p[0],
                    v = p[1];
                Object(r.useEffect)((function() {
                    var e, n, r = null === (e = c.find((function(e) {
                        return e.value === t
                    }))) || void 0 === e ? void 0 : e.label;
                    v(r || (null === (n = c.find((function(e) {
                        return e.default
                    }))) || void 0 === n ? void 0 : n.label))
                }), [t]);
                return a.a.createElement("div", {
                    className: E()("option", {
                        being_setup: n,
                        ui_freeplus: f
                    }),
                    onClick: function() {
                        f || u()
                    }
                }, a.a.createElement("div", {
                    className: "hd"
                }, a.a.createElement("em", null, l), f && a.a.createElement(a.a.Fragment, null, " ", a.a.createElement(C.b, null))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_setup"
                }, m("drive.general.versionhistory.btn.set")), a.a.createElement("div", {
                    className: "set"
                }, y), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id01",
                    className: "lw_selectbox_label"
                }, y), a.a.createElement("select", {
                    id: "selectbox_id_".concat(b),
                    className: "lw_selectbox_source",
                    value: t,
                    onChange: function(e) {
                        s(parseInt(e.target.value, 10))
                    },
                    onClick: Object(B.b)()
                }, c.map((function(e) {
                    return a.a.createElement("option", {
                        key: e.value,
                        value: e.value,
                        defaultChecked: e.default
                    }, e.label)
                })))), a.a.createElement("p", {
                    className: "lw_note"
                }, o)))
            };

            function X(e) {
                return (X = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Y(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != X(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != X(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == X(t) ? t : t + ""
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
                        if ("string" == typeof e) return K(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? K(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var H = function(e, t, n, r) {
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
                q = {
                    title: o.a.t("home.general.filelimit.lbl"),
                    options: [{
                        value: 10485760,
                        label: o.a.t("home.opt.attach.size10mb")
                    }, {
                        value: 20971520,
                        label: o.a.t("home.opt.attach.size20mb")
                    }, {
                        value: 52428800,
                        label: o.a.t("home.opt.attach.size50mb")
                    }, {
                        value: 104857600,
                        label: o.a.t("home.opt.attach.size100mb")
                    }, {
                        value: 524288e3,
                        label: o.a.t("home.opt.attach.size500mb"),
                        default: !0
                    }, {
                        value: 1073741824,
                        label: o.a.t("home.opt.attach.size1gb")
                    }, {
                        value: 2147483648,
                        label: o.a.t("home.opt.attach.size2gb")
                    }],
                    guideText: o.a.t("home.general.filelimit.desc")
                },
                J = {
                    title: o.a.t("home.general.trashkeep.lbl"),
                    options: [{
                        value: -1,
                        label: o.a.t("home.opt.autodelete.notuse")
                    }, {
                        value: 30,
                        label: o.a.t("home.opt.autodelete.day30"),
                        default: !0
                    }, {
                        value: 60,
                        label: o.a.t("home.opt.autodelete.day60")
                    }, {
                        value: 90,
                        label: o.a.t("home.opt.autodelete.day90")
                    }],
                    guideText: o.a.t("home.general.trashkeep.desc")
                };
            t.default = function() {
                var e = Object(i.a)().t,
                    t = Object(s.e)(),
                    n = t.data.services,
                    o = t.ui.view,
                    g = Object(y.a)().isFreePlan,
                    E = $(Object(f.d)(null), 3),
                    O = E[0],
                    _ = E[1],
                    A = E[2],
                    S = $(Object(u.a)(O), 3),
                    C = S[0],
                    j = S[1],
                    N = S[2],
                    R = $(Object(r.useState)({}), 2),
                    I = R[0],
                    k = R[1],
                    L = n.has("home"),
                    D = Object(r.useMemo)((function() {
                        return !(!C.added && !C.removed)
                    }), [C]),
                    M = Object(r.useCallback)((function() {
                        return A(N)
                    }), [N]),
                    P = function() {
                        l.c.getGeneralConfig().then((function(e) {
                            A(e.data), j()
                        }))
                    },
                    F = function(e) {
                        return function(t) {
                            _(Y({}, e, t))
                        }
                    },
                    B = function(e) {
                        return function() {
                            k((function(t) {
                                return Object.assign(Object.assign({}, t), Y({}, e, !t[e]))
                            }))
                        }
                    };
                return Object(r.useEffect)((function() {
                    P()
                }), []), L ? a.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }]
                }, a.a.createElement(d.b, {
                    className: "service",
                    title: e("home.pgtit"),
                    guide: "/adm-svchm-qm1",
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            return H(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!D) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(p.a)();
                                        case 3:
                                            M(), k({});
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !D
                    }, e("common.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            C.added && Object(c.c)({
                                type: "alert",
                                title: e("common.alert.confirmsave.tit"),
                                description: e("common.alert.confirmsave.desc.five"),
                                onConfirm: function() {
                                    c.c.close(), l.c.setGeneralConfig(C.added).then((function() {
                                        P(), k({}), Object(m.a)(e("common.toast.saved"))
                                    })).catch(v.b)
                                },
                                onCancel: c.c.close
                            })
                        },
                        disabled: !D
                    }, e("common.save"))),
                    tabs: Object(h.a)(o),
                    sticky: !0,
                    onLeave: function(e) {
                        return H(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!D) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(p.a)();
                                    case 3:
                                        return t.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, O && a.a.createElement("div", {
                    className: "svc_option home"
                }, a.a.createElement(G, Object.assign({
                    data: O.attachMaxSize,
                    isEditing: !!I.attachMaxSize,
                    onSelectItem: F("attachMaxSize"),
                    onChangeEditing: B("attachMaxSize")
                }, q, {
                    disabled: g("board")
                })), a.a.createElement(G, Object.assign({
                    data: O.recycleKeepingPeriod,
                    isEditing: !!I.recycleKeepingPeriod,
                    onSelectItem: F("recycleKeepingPeriod"),
                    onChangeEditing: B("recycleKeepingPeriod")
                }, J, {
                    disabled: g("board")
                })), a.a.createElement(w, {
                    data: O.boardCreateAuthType || (g("board") ? "ALL" : "ONLY_MANAGER"),
                    isEditing: !!I.boardCreateAuthType,
                    onChangeData: F("boardCreateAuthType"),
                    onChangeEditing: B("boardCreateAuthType")
                }), a.a.createElement(x, {
                    data: O.articleReadMemberListAuthType,
                    isEditing: !!I.articleReadMemberListAuthType,
                    onChangeData: F("articleReadMemberListAuthType"),
                    onChangeEditing: B("articleReadMemberListAuthType"),
                    disabled: g("board")
                }), a.a.createElement(T, {
                    data: O.postAttentionAuthType,
                    isEditing: !!I.postAttentionAuthType,
                    onChangeData: F("postAttentionAuthType"),
                    onChangeEditing: B("postAttentionAuthType"),
                    disabled: g("board")
                }), a.a.createElement(U, {
                    data: O.domainDefaultRecentArticleViewConfig,
                    isEditing: !!I.domainDefaultRecentArticleViewConfig,
                    onChangeData: F("domainDefaultRecentArticleViewConfig"),
                    onChangeEditing: B("domainDefaultRecentArticleViewConfig"),
                    disabled: g("board")
                })))) : a.a.createElement(b.c, null)
            }
        }
    }
]);
//# sourceMappingURL=1215.25343eaba614ebadbc7f.js.map