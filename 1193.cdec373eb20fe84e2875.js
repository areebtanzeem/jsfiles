(window.webpackJsonp = window.webpackJsonp || []).push([
    [1193], {
        1702: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return f
            }));
            var n = r(0),
                a = r(7),
                o = r.n(a);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, r) {
                var n = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(a) {
                    var o = l(a, 2),
                        c = o[0],
                        s = o[1];
                    r(e[c], s) || (n = null != n ? n : {}, "object" === i(e[c]) && "object" === i(s) ? n[c] = u(e[c], t[c], r) : n[c] = s)
                })), n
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
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var b = {
                added: null,
                removed: null
            };
            var f = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    r = Object(n.useState)(e),
                    a = d(r, 2),
                    l = a[0],
                    c = a[1],
                    i = Object(n.useState)(b),
                    m = d(i, 2),
                    f = m[0],
                    p = m[1];
                Object(n.useEffect)((function() {
                    if (null != e) {
                        if (null != l) return "object" !== s(e) || "object" !== s(l) ? e === l ? void p(b) : void p({
                            added: e,
                            removed: l
                        }) : void p({
                            added: u(l, e, t),
                            removed: u(e, l, t)
                        });
                        c(e)
                    }
                }), [e]);
                var v = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), p(b)
                };
                return [f, v, l]
            }
        },
        1716: function(e, t, r) {
            "use strict";
            var n = r(1708),
                a = r(4),
                o = {
                    board: {
                        type: n.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    message: {
                        type: n.d.SOME_FREE
                    },
                    "message-folder": {
                        type: n.d.EXCLUDE_PAID,
                        products: [a.e.DRIVE]
                    },
                    calendar: {
                        type: n.d.SOME_FREE
                    },
                    contact: {
                        type: n.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: n.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: n.d.ALL_FREE
                    },
                    drive: {
                        type: n.d.ALL_FREE
                    },
                    form: {
                        type: n.d.SOME_FREE
                    },
                    bot: {
                        type: n.d.SOME_FREE
                    },
                    template: {
                        type: n.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "video-conference": {
                        type: n.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(n.e)({
                    freePlanInfo: o
                })
            }
        },
        1734: function(e, t, r) {
            "use strict";
            r.d(t, "e", (function() {
                return n
            })), r.d(t, "f", (function() {
                return a
            })), r.d(t, "d", (function() {
                return o
            })), r.d(t, "g", (function() {
                return l
            })), r.d(t, "a", (function() {
                return c
            })), r.d(t, "b", (function() {
                return i
            })), r.d(t, "c", (function() {
                return u
            }));
            var n = {
                    LIST: "LIST",
                    ALBUM: "ALBUM",
                    PREVIEW: "PREVIEW"
                },
                a = {
                    GROUP_TITLE: "GROUP_TITLE",
                    BOARD: "BOARD"
                },
                o = {
                    ALL: "ALL",
                    CUSTOM: "CUSTOM",
                    ADMIN_WRITE_ONLY: "ADMIN_WRITE_ONLY"
                },
                l = (a.GROUP_TITLE, {
                    MEMBER: "C",
                    EMPLOYMENT: "EMPLOYMENT_TYPE",
                    GROUP: "G",
                    DOMAIN: "DOMAIN"
                }),
                c = 0,
                i = -1,
                u = "#board-archive"
        },
        1784: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return v
            })), r.d(t, "a", (function() {
                return y
            }));
            var n = r(98),
                a = r(221),
                o = r(42);

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function c(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function i(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, u(n.key), n)
                }
            }

            function u(e) {
                var t = function(e, t) {
                    if ("object" != l(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != l(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == l(t) ? t : t + ""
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
                    var r, n = b(e);
                    if (t) {
                        var a = b(this).constructor;
                        r = Reflect.construct(n, arguments, a)
                    } else r = n.apply(this, arguments);
                    return m(this, r)
                }
            }

            function m(e, t) {
                if (t && ("object" == l(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function b(e) {
                return (b = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var f = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function l(e) {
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
                            }))).then(l, c)
                        }
                        i((n = n.apply(e, t || [])).next())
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
                    var t, r, n, a = d(o);

                    function o() {
                        return c(this, o), a.apply(this, arguments)
                    }
                    return t = o, (r = [{
                        key: "searchMembers",
                        value: function(e) {
                            return f(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, this.post("/bot-api/admin2/v2/search/members", e);
                                        case 2:
                                            return r = t.sent, t.abrupt("return", r.data);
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
                            return f(this, void 0, void 0, regeneratorRuntime.mark((function e() {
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
                                r = e.startDate,
                                n = e.endDate,
                                a = e.writerName,
                                o = e.writerId,
                                l = e.filesCount,
                                c = e.commentsCount;
                            return f(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var i;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, this.get("/bot-api/admin2/v2/organize/articles/search", {
                                                params: {
                                                    boardNo: null != t ? t : 0,
                                                    startDate: null == r ? void 0 : r.replace(/\./g, "-"),
                                                    endDate: null == n ? void 0 : n.replace(/\./g, "-"),
                                                    writerName: (null == a ? void 0 : a.length) ? a : void 0,
                                                    writerId: o,
                                                    fileCount: l,
                                                    commentCount: c
                                                }
                                            });
                                        case 2:
                                            return i = e.sent, e.abrupt("return", i.data);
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
                            return f(this, void 0, void 0, regeneratorRuntime.mark((function t() {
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
                            return f(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, this.get("/bot-api/admin2/v2/boards/count", {
                                                params: {
                                                    boardNos: e.filter(Boolean).join(",")
                                                }
                                            });
                                        case 2:
                                            return r = t.sent, t.abrupt("return", r.data.boards.reduce((function(e, t) {
                                                return Object.assign(Object.assign({}, e), (r = {}, n = t.boardNo, a = t.articleCount, (n = u(n)) in r ? Object.defineProperty(r, n, {
                                                    value: a,
                                                    enumerable: !0,
                                                    configurable: !0,
                                                    writable: !0
                                                }) : r[n] = a, r));
                                                var r, n, a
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
                            return f(this, void 0, void 0, regeneratorRuntime.mark((function e() {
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
                    }]) && i(t.prototype, r), n && i(t, n), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), o
                }(o.a);
            p.servicePath = "/home";
            var v, y, h = p;

            function E(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }! function(e) {
                e.ALL = "ALL", e.CUSTOM = "CUSTOM", e.ADMIN_ONLY = "ADMIN_WRITE_ONLY"
            }(v || (v = {})),
            function(e) {
                e.ALL = "ALL", e.CUSTOM = "CUSTOM"
            }(y || (y = {}));
            var g, O = new h({
                defaultConfigs: {
                    transformResponse: [a.c].concat((g = n.a.defaults.transformResponse, function(e) {
                        if (Array.isArray(e)) return E(e)
                    }(g) || function(e) {
                        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                    }(g) || function(e, t) {
                        if (e) {
                            if ("string" == typeof e) return E(e, t);
                            var r = {}.toString.call(e).slice(8, -1);
                            return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? E(e, t) : void 0
                        }
                    }(g) || function() {
                        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()))
                }
            });
            t.c = O
        },
        1956: function(e, t, r) {
            "use strict";
            var n = r(0),
                a = r.n(n),
                o = r(45),
                l = r(1691),
                c = r(15),
                i = r(145),
                u = r(1711);

            function s(e) {
                return function(e) {
                    if (Array.isArray(e)) return d(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? d(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            t.a = function(e) {
                return [{
                    label: a.a.createElement(l.a, null, (function(e) {
                        return e("home.general.tabtit")
                    })),
                    link: "/service/board/general"
                }, {
                    label: a.a.createElement(l.a, null, (function(e) {
                        return e("home.main.tabtit")
                    })),
                    link: "/service/board/main"
                }, {
                    label: a.a.createElement(l.a, null, (function(t) {
                        return e == c.d.SMALL ? t("home.board.mtabtit") : t("home.board.tabtit")
                    })),
                    link: "/service/board/boards"
                }].concat(s(Object(u.d)("/service/board/clear")({
                    isMobile: o.isMobile
                }) ? [{
                    label: Object(i.b)("board.cleanup.selmethod.btn.cleanup"),
                    link: "/service/board/clear"
                }] : []), [{
                    label: a.a.createElement(l.a, null, (function(e) {
                        return e("home.boardbackup.tabtit")
                    })),
                    link: "/service/board/post-backups"
                }])
            }
        },
        2006: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return l
            }));
            var n = r(1735);

            function a(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function l(e) {
                var t = e.hash,
                    r = e.preserve,
                    o = void 0 === r ? [] : r,
                    l = e.delimeter,
                    c = void 0 === l ? "_" : l,
                    i = a(Object(n.a)(), 2),
                    u = i[0],
                    s = i[1],
                    d = o.join(c),
                    m = u.value.split(c).includes(t),
                    b = function() {
                        return s("".concat(d).concat(d ? c : "").concat(t))
                    },
                    f = function() {
                        return s(d)
                    };
                return [m, {
                    activate: b,
                    deactivate: f,
                    toggle: function() {
                        return m ? f() : b()
                    }
                }]
            }
        },
        2048: function(e, t, r) {
            "use strict";

            function n(e, t, r) {
                if (e) return Object.prototype.hasOwnProperty.call(t, e) ? t[e] : r
            }
            r.d(t, "a", (function() {
                return n
            }))
        },
        2187: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return _
            }));
            var n = r(0),
                a = r.n(n),
                o = r(21),
                l = r.n(o),
                c = r(139),
                i = r(215),
                u = r(1694),
                s = r(44),
                d = r(142),
                m = r(37),
                b = r(1734),
                f = r(7),
                p = r.n(f);

            function v(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return y(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var h = Object(n.createContext)({
                onSelect: p.a.noop
            });
            var E = function e(t) {
                var r = t.bbsNo,
                    o = t.bbsType,
                    c = t.title,
                    i = t.displayDepth,
                    u = t.subBoardList,
                    s = v(Object(n.useState)(!0), 2),
                    d = s[0],
                    m = s[1],
                    f = Object(n.useContext)(h),
                    p = f.selectedNo,
                    y = f.onSelect,
                    E = "".concat(o).concat(r);
                return a.a.createElement("li", {
                    className: l()({
                        groups: "GROUP_TITLE" === o || r === b.a || r === b.b,
                        indent: i > 1,
                        fold: !d,
                        selected: p === r
                    }),
                    key: E
                }, a.a.createElement("div", {
                    className: "item"
                }, a.a.createElement("div", {
                    className: "check"
                }, "BOARD" === o && a.a.createElement(a.a.Fragment, null, a.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "".concat(E),
                    name: "boards",
                    checked: r === p,
                    onClick: function() {
                        return y(r)
                    }
                }), a.a.createElement("label", {
                    htmlFor: "".concat(E)
                }, a.a.createElement("i", {
                    className: "blind"
                })))), "GROUP_TITLE" === o && a.a.createElement("div", {
                    className: "category",
                    onClick: function() {
                        return m(!d)
                    }
                }, a.a.createElement("strong", null, c), u && a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold"
                }, a.a.createElement("i", {
                    className: "blind"
                }))), "BOARD" === o && a.a.createElement("div", {
                    className: "name",
                    onClick: function() {
                        return y(r)
                    }
                }, 1 === i && a.a.createElement("em", {
                    className: r === b.b ? "ico_stored" : "ico_board"
                }), c)), d && u && a.a.createElement("ul", null, u.map((function(t) {
                    return a.a.createElement(e, Object.assign({
                        key: t.bbsNo
                    }, t))
                }))))
            };

            function g(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return O(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? O(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var N = function(e) {
                    var t, r = e.boards,
                        o = e.archivedBoards,
                        f = void 0 === o ? [] : o,
                        p = e.onSelect,
                        v = e.selectedNo,
                        y = e.disabledNo,
                        O = e.onClose,
                        N = void 0 === O ? function() {} : O,
                        j = e.supportDefaultOption,
                        A = void 0 !== j && j,
                        w = Object(c.a)().t,
                        _ = Object(n.useRef)(null);
                    Object(d.e)(_, N);
                    var S = g(Object(n.useState)(v), 2),
                        C = S[0],
                        I = S[1],
                        T = g(Object(n.useState)(0 === r.length ? "archivedBoard" : "board"), 2),
                        R = T[0],
                        D = T[1],
                        M = function(e) {
                            return function() {
                                e !== R && D(e)
                            }
                        };
                    return a.a.createElement(u.a, null, a.a.createElement(i.a, {
                        className: "ly_common ly_fadein ly_page ly_move_board",
                        ref: _
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, w("board.cleanup.selcriteria.btn.selboard")), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: N
                    }, w("common.close")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: void 0 === C,
                        onClick: function() {
                            if (null == y ? void 0 : y.some((function(e) {
                                    return e === C
                                }))) return Object(s.a)(w("board.cleanup.selmethod.movetoboard.alert.sameboard"));
                            if (C === b.b) return p({
                                title: w("board.archivedboard.all"),
                                bbsNo: b.b
                            });
                            if (C === b.a) return p({
                                title: w("board.cleanup.selcriteria.selboard.all"),
                                bbsNo: b.a
                            });
                            var e = function(e) {
                                return "BOARD" === e.bbsType && e.bbsNo === C
                            };
                            null == r || r.forEach((function(t) {
                                var r;
                                if (e(t)) return p(t);
                                null === (r = t.subBoardList) || void 0 === r || r.forEach((function(t) {
                                    if (e(t)) return p(t)
                                }))
                            })), null == f || f.forEach((function(t) {
                                var r;
                                if (e(t)) return p(t);
                                null === (r = t.subBoardList) || void 0 === r || r.forEach((function(t) {
                                    if (e(t)) return p(t)
                                }))
                            }))
                        }
                    }, w("common.confirm"))), a.a.createElement("div", {
                        className: "scroller"
                    }, r.length > 0 && f.length > 0 && a.a.createElement("div", {
                        className: "tab_cover"
                    }, a.a.createElement("ul", {
                        className: "tab_list",
                        role: "tablist"
                    }, a.a.createElement("li", {
                        className: l()({
                            selected: "board" === R
                        })
                    }, a.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        className: l()("board_tab_item", {
                            selected: "board" === R
                        }),
                        onClick: Object(m.a)(M("board"))
                    }, w("common.service.board"))), a.a.createElement("li", {
                        className: l()({
                            selected: "archivedBoard" === R
                        })
                    }, a.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        className: l()("board_tab_item", {
                            selected: "archivedBoard" === R
                        }),
                        onClick: Object(m.a)(M("archivedBoard"))
                    }, w("board.archivedboard.name"))))), a.a.createElement("div", {
                        className: "cont"
                    }, a.a.createElement("div", {
                        className: "list_cover"
                    }, a.a.createElement("ul", {
                        className: "home_board_list"
                    }, a.a.createElement(h.Provider, {
                        value: {
                            selectedNo: C,
                            onSelect: I
                        }
                    }, A && ("board" === R ? a.a.createElement(E, {
                        key: "all",
                        bbsNo: b.a,
                        displayDepth: 1,
                        bbsType: "BOARD",
                        title: w("board.cleanup.selcriteria.selboard.all")
                    }) : a.a.createElement(E, {
                        key: "all-archived",
                        bbsNo: b.b,
                        displayDepth: 1,
                        bbsType: "BOARD",
                        title: w("board.archivedboard.all")
                    })), null === (t = "board" === R ? r : f) || void 0 === t ? void 0 : t.map((function(e) {
                        return a.a.createElement(E, Object.assign({}, e, {
                            key: e.bbsNo
                        }))
                    }))))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: N
                    }, w("common.close"))))
                },
                j = r(2006);

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? w(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function _() {
                var e = A(Object(j.a)({
                        hash: "select-board"
                    }), 2),
                    t = e[0],
                    r = e[1],
                    o = r.activate,
                    l = r.deactivate,
                    c = A(Object(n.useState)(null), 2),
                    i = c[0],
                    u = c[1];
                return {
                    element: t && i ? a.a.createElement(N, Object.assign({
                        onClose: l
                    }, i)) : null,
                    open: function(e) {
                        o(), u(e)
                    },
                    close: function() {
                        l()
                    }
                }
            }
        },
        2618: function(e, t, r) {
            "use strict";
            r.r(t);
            var n = r(0),
                a = r.n(n),
                o = r(214),
                l = r(21),
                c = r.n(l),
                i = r(140),
                u = r(139),
                s = r(1692),
                d = r(1784),
                m = r(34),
                b = r(1699),
                f = r(1758),
                p = r(44),
                v = r(1702),
                y = r(15),
                h = r(1693),
                E = r(84),
                g = r(147);

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return N(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? N(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var j = function(e, t, r, n) {
                return new(r || (r = Promise))((function(a, o) {
                    function l(e) {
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
                        }))).then(l, c)
                    }
                    i((n = n.apply(e, t || [])).next())
                }))
            };
            var A = r(216),
                w = r(1697),
                _ = r(108),
                S = r(1698),
                C = r(2048),
                I = r(1716),
                T = r(2187),
                R = r(1956),
                D = function(e) {
                    var t = e.title,
                        r = e.tooltip,
                        n = e.required,
                        l = e.children;
                    return a.a.createElement("div", {
                        className: "lw_tr has_input"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, n && a.a.createElement("span", {
                        className: "require"
                    }, a.a.createElement("i", {
                        className: "blind"
                    })), t, " ", r && a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, r))), a.a.createElement("div", {
                        className: "lw_td"
                    }, l))
                },
                M = r(7),
                L = r.n(M),
                k = r(1746);

            function x(e) {
                return function(e) {
                    if (Array.isArray(e)) return U(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || P(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || P(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function P(e, t) {
                if (e) {
                    if ("string" == typeof e) return U(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? U(e, t) : void 0
                }
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var V = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function l(e) {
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
                            }))).then(l, c)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                F = function(e) {
                    var t = e.searchText,
                        r = e.onSelect,
                        o = Object(y.e)().data.domainId,
                        l = B(Object(n.useState)([]), 2),
                        c = l[0],
                        i = l[1],
                        u = B(Object(n.useState)(L.a.noop), 2),
                        s = u[0],
                        m = u[1];
                    Object(n.useEffect)((function() {
                        t && (m(L.a.noop), function e(r) {
                            return V(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var a, l, c, u, s;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            if (t) {
                                                n.next = 2;
                                                break
                                            }
                                            return n.abrupt("return");
                                        case 2:
                                            return n.next = 4, d.c.searchMembers({
                                                searchText: t,
                                                domainIdList: [Number(o)],
                                                includeGroup: !1,
                                                pageIndex: 1,
                                                cursor: r
                                            });
                                        case 4:
                                            a = n.sent, l = a.contactMemberList, c = a.hasMore, u = a.cursor, i(r ? function(e) {
                                                return [].concat(x(e), x(l))
                                            } : l), c ? (s = !1, m((function() {
                                                return function() {
                                                    s || (s = !0, e(u))
                                                }
                                            }))) : m(L.a.noop);
                                        case 10:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        }())
                    }), [t]);
                    return t ? a.a.createElement("div", {
                        className: "ly_autocomplete"
                    }, a.a.createElement("ul", {
                        className: "member_list",
                        onScroll: function(e) {
                            var t = e.currentTarget,
                                r = t.clientHeight,
                                n = t.scrollHeight;
                            t.scrollTop > .8 * n - r && s()
                        }
                    }, c.map((function(e) {
                        return a.a.createElement("li", {
                            className: "has_txt",
                            key: e.contactNo,
                            onMouseDown: function() {
                                return r(e)
                            }
                        }, a.a.createElement("div", {
                            className: "infor"
                        }, a.a.createElement("div", {
                            className: "name_box"
                        }, a.a.createElement("strong", {
                            className: "name"
                        }, a.a.createElement(k.a, {
                            keyword: t
                        }, e.name)), e.i18nName && a.a.createElement("span", {
                            lang: "en",
                            className: "lang"
                        }, a.a.createElement(k.a, {
                            keyword: t
                        }, e.i18nName)), e.nickName && a.a.createElement("span", {
                            className: "nick"
                        }, "[", a.a.createElement(k.a, {
                            keyword: t
                        }, e.nickName), "]")), a.a.createElement("div", {
                            className: "txt"
                        }, e.executive && a.a.createElement("strong", {
                            className: "position"
                        }, "Leader"), e.department && a.a.createElement("span", {
                            className: "team"
                        }, e.department), e.companyName && a.a.createElement("span", {
                            className: "corp"
                        }, e.companyName), e.email && a.a.createElement("span", {
                            className: "email"
                        }, a.a.createElement(k.a, {
                            keyword: t
                        }, e.email)))))
                    })))) : null
                },
                G = r(37);

            function q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Y(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var H = Object(n.forwardRef)((function(e, t) {
                var r = e.title,
                    l = e.tooltip,
                    i = e.badge,
                    u = e.openedOnMount,
                    s = e.disabled,
                    d = e.onToggled,
                    m = e.children,
                    b = q(Object(n.useState)(!!u), 2),
                    f = b[0],
                    p = b[1],
                    v = function(e) {
                        null == d || d(e), p(e)
                    };
                return Object(n.useImperativeHandle)(t, (function() {
                    return {
                        open: function() {
                            return v(!0)
                        },
                        close: function() {
                            return v(!1)
                        }
                    }
                })), a.a.createElement("li", {
                    className: c()("item", {
                        fold: !f,
                        disabled: s
                    })
                }, a.a.createElement("h4", {
                    className: "tit",
                    onClick: s ? void 0 : function() {
                        return v(!f)
                    }
                }, r, " ", l && a.a.createElement(o.c, {
                    onClick: Object(G.b)()
                }, a.a.createElement(o.c.Message, null, l)), i && a.a.createElement("span", {
                    className: "selected_option"
                }, i), a.a.createElement("button", {
                    type: "button",
                    className: "btn_fold"
                })), a.a.createElement("div", {
                    className: "box"
                }, m))
            }));

            function $(e) {
                return function(e) {
                    if (Array.isArray(e)) return X(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || z(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, o, l, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = o.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || z(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function z(e, t) {
                if (e) {
                    if ("string" == typeof e) return X(e, t);
                    var r = {}.toString.call(e).slice(8, -1);
                    return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? X(e, t) : void 0
                }
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var W = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function l(e) {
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
                            }))).then(l, c)
                        }
                        i((n = n.apply(e, t || [])).next())
                    }))
                },
                J = function() {
                    return {
                        period: "PREV",
                        startDate: i.DateTime.local().minus({
                            month: 1
                        }).toFormat("yyyy.MM.dd"),
                        endDate: i.DateTime.local().toFormat("yyyy.MM.dd"),
                        endDateOnly: i.DateTime.local().toFormat("yyyy.MM.dd"),
                        writerName: "",
                        filesCount: "UNSELECTED",
                        commentsCount: "UNSELECTED"
                    }
                };
            t.default = function() {
                var e, t = Object(E.b)(),
                    r = Object(u.a)().t,
                    l = Object(y.e)().ui.view,
                    N = Object(y.e)().data,
                    M = N.domainId,
                    L = N.services,
                    k = N.user.accountId,
                    x = Object(I.a)().isFreePlan,
                    B = Object(y.e)().data["X-NHN-domain_cd"] !== M,
                    P = Object(T.a)(),
                    U = L.has("home"),
                    V = K(Object(n.useState)(), 2),
                    G = V[0],
                    q = V[1];
                Object(n.useEffect)((function() {
                    d.c.getBoardClearanceInfo().then((function(e) {
                        var t = e.boards.filter((function(e) {
                            return !("GROUP_TITLE" === e.bbsType && !e.subBoardList)
                        }));
                        q(Object.assign(Object.assign({}, e), {
                            boards: t
                        }))
                    }))
                }), []);
                var Y = function(e, t) {
                        var r = O(Object(n.useState)({
                                value: t.defaultValue,
                                loading: !0,
                                error: void 0
                            }), 2),
                            a = r[0],
                            o = r[1];

                        function l() {
                            var r;
                            return j(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var a;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.prev = 0, o((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    loading: !0
                                                })
                                            })), n.next = 4, e();
                                        case 4:
                                            if (a = n.sent, o((function(e) {
                                                    return Object.assign(Object.assign({}, e), {
                                                        value: a
                                                    })
                                                })), !t.until(a)) {
                                                n.next = 9;
                                                break
                                            }
                                            return o((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    loading: !1
                                                })
                                            })), n.abrupt("return");
                                        case 9:
                                            return n.next = 11, Object(g.a)(null !== (r = t.interval) && void 0 !== r ? r : 1e3);
                                        case 11:
                                            l(), n.next = 17;
                                            break;
                                        case 14:
                                            n.prev = 14, n.t0 = n.catch(0), o((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    loading: !1,
                                                    error: n.t0
                                                })
                                            }));
                                        case 17:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n, null, [
                                    [0, 14]
                                ])
                            })))
                        }
                        return Object(n.useEffect)((function() {
                            l()
                        }), []), Object.assign(Object.assign({}, a), {
                            run: l
                        })
                    }((function() {
                        return d.c.getClearanceHistory()
                    }), {
                        until: function(e) {
                            return null === e
                        }
                    }),
                    z = K(Object(A.d)(J), 3),
                    X = z[0],
                    ee = z[1],
                    te = z[2],
                    re = K(Object(v.a)(X), 1)[0],
                    ne = !!re.added || !!re.removed,
                    ae = K(Object(n.useState)(!1), 2),
                    oe = ae[0],
                    le = ae[1],
                    ce = K(Object(n.useState)(), 2),
                    ie = ce[0],
                    ue = ce[1],
                    se = Object(n.useRef)(),
                    de = [Object(n.useRef)(null), Object(n.useRef)(null)];
                Object(n.useEffect)((function() {
                    var e;
                    ue(void 0), null === (e = de[1].current) || void 0 === e || e.close()
                }), [X.srcBoard, X.period, X.startDate, X.endDate, X.writerName, X.writerId, X.filesCount, X.commentsCount]);
                var me = Object(n.useMemo)((function() {
                    return G ? G.boards.reduce((function(e, t) {
                        return "BOARD" === t.bbsType ? e + 1 : t.subBoardList ? e + t.subBoardList.length : e
                    }), 0) + G.archivedBoards.reduce((function(e, t) {
                        return "BOARD" === t.bbsType ? e + 1 : t.subBoardList ? e + t.subBoardList.length : e
                    }), 0) > 1 : 0
                }), [G]);
                return Object(n.useEffect)((function() {
                    var e, t;
                    Y.loading || x("board") || (se.current && (Object(w.a)(Object(C.a)(se.current, {
                        MOVE: r("board.cleanup.selmethod.movetoboard.toast"),
                        RECYCLE_BIN: r("board.cleanup.selmethod.movetotrash.toast"),
                        DELETE: r("board.cleanup.selmethod.delete.toast")
                    })), te(J), se.current = void 0), null === (e = de[0].current) || void 0 === e || e.open(), null === (t = de[1].current) || void 0 === t || t.close())
                }), [Y.loading]), U ? a.a.createElement(h.c, {
                    breadcrumbs: [{
                        label: r("gnb.service")
                    }],
                    banners: $(x("board") ? [b.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(h.b, {
                    className: "service",
                    title: r("home.pgtit"),
                    guide: "/adm-svchm-qm5",
                    sticky: !0,
                    tabs: Object(R.a)(l),
                    onLeave: function(e, t) {
                        return W(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                            return regeneratorRuntime.wrap((function(r) {
                                for (;;) switch (r.prev = r.next) {
                                    case 0:
                                        if (!ne || window.location.pathname === t.pathname) {
                                            r.next = 3;
                                            break
                                        }
                                        return r.next = 3, Object(S.a)();
                                    case 3:
                                        return r.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return r.stop()
                                }
                            }), r)
                        })))
                    }
                }, G && void 0 !== Y.value && a.a.createElement("div", {
                    className: "step_cover"
                }, a.a.createElement("ol", {
                    className: "lw_step_box home"
                }, a.a.createElement(H, {
                    title: r("board.cleanup.lbl.selcriteria"),
                    tooltip: r("board.cleanup.tooltip.selcriteria"),
                    badge: Y.value ? r("board.cleanup.selcriteria.post", {
                        n: Y.value.requestArticleCount
                    }) : ie && ie.totalCount ? r("board.cleanup.selcriteria.post", {
                        n: ie.totalCount
                    }) : void 0,
                    openedOnMount: !Y.value,
                    ref: de[0],
                    disabled: x("board")
                }, a.a.createElement("div", {
                    className: "cleanup_board"
                }, a.a.createElement("strong", {
                    className: "heading_txt"
                }, r("board.cleanup.selcriteria.desc1")), a.a.createElement("p", {
                    className: "desc"
                }, r("board.cleanup.selcriteria.desc2")), a.a.createElement("span", {
                    className: "legend"
                }, a.a.createElement("span", {
                    className: "require"
                }, r("org.noti.requireditem.lbl"))), a.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, a.a.createElement(D, {
                    title: r("common.unit.board"),
                    tooltip: r("board.cleanup.selcriteria.tooptip.selboard"),
                    required: !0
                }, a.a.createElement("div", {
                    className: "item_cover"
                }, a.a.createElement(o.d, {
                    label: r("board.cleanup.selcriteria.btn.selboard"),
                    onClick: function() {
                        var e, t, n;
                        if (!x("board")) return 0 === G.boards.length && 0 === G.archivedBoards.length ? Object(p.a)({
                            title: r("board.cleanup.selectboard.alert")
                        }) : void P.open({
                            boards: G.boards,
                            archivedBoards: G.archivedBoards,
                            disabledNo: (null === (e = X.distBoard) || void 0 === e ? void 0 : e.bbsNo) ? [null === (t = X.distBoard) || void 0 === t ? void 0 : t.bbsNo] : [],
                            selectedNo: null === (n = X.srcBoard) || void 0 === n ? void 0 : n.bbsNo,
                            onSelect: function(e) {
                                P.close(), ee({
                                    srcBoard: e
                                })
                            },
                            supportDefaultOption: !0
                        })
                    }
                }), X.srcBoard && a.a.createElement("span", {
                    className: "board_name"
                }, a.a.createElement("span", {
                    className: "quote"
                }, X.srcBoard.title)))), a.a.createElement(D, {
                    title: r("board.cleanup.selcriteria.lbl.period"),
                    required: !0
                }, a.a.createElement("div", {
                    className: "item_cover period"
                }, a.a.createElement(o.g, null, a.a.createElement(o.m, {
                    name: "RADIO_NAME_PERIOD",
                    checked: "PREV" === X.period,
                    onChange: function() {
                        return ee({
                            period: "PREV"
                        })
                    },
                    disabled: x("board")
                }), a.a.createElement(f.a, {
                    value: X.endDateOnly,
                    onChange: function(e) {
                        return ee({
                            endDateOnly: e
                        })
                    },
                    format: "yyyy.MM.dd",
                    supportDirectInput: !0,
                    disabled: x("board") || "PREV" !== X.period,
                    maxValue: i.DateTime.local().toFormat("yyyy.MM.dd")
                }), a.a.createElement("span", {
                    className: "text_cover"
                }, r("board.cleanup.selcriteria.lbl.prev")))), a.a.createElement("div", {
                    className: "item_cover period"
                }, a.a.createElement(o.g, null, a.a.createElement(o.m, {
                    name: "RADIO_NAME_PERIOD",
                    checked: "RANGE" === X.period,
                    onChange: function() {
                        return ee({
                            period: "RANGE"
                        })
                    },
                    disabled: x("board")
                }), a.a.createElement(f.a, {
                    value: X.startDate,
                    maxValue: X.endDate,
                    onChange: function(e) {
                        var t = i.DateTime.fromFormat(X.endDate, "yyyy.MM.dd");
                        if (i.DateTime.fromFormat(e, "yyyy.MM.dd") > t) return Object(p.a)(r("board.date.select.alert"));
                        ee({
                            startDate: e
                        })
                    },
                    format: "yyyy.MM.dd",
                    supportDirectInput: !0,
                    disabled: x("board") || "RANGE" !== X.period
                }), a.a.createElement(f.a, {
                    value: X.endDate,
                    minValue: X.startDate,
                    maxValue: i.DateTime.local().toFormat("yyyy.MM.dd"),
                    onChange: function(e) {
                        return ee({
                            endDate: e
                        })
                    },
                    format: "yyyy.MM.dd",
                    supportDirectInput: !0,
                    disabled: x("board") || "RANGE" !== X.period
                })))), a.a.createElement(D, {
                    title: r("board.cleanup.selcriteria.lbl.name")
                }, a.a.createElement("div", {
                    className: "item_cover"
                }, a.a.createElement(o.j, {
                    placeholder: r("common.name"),
                    value: X.writerName,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        ee({
                            writerName: t.value,
                            writerId: void 0
                        })
                    },
                    onFocus: function() {
                        return le(!0)
                    },
                    onBlur: function() {
                        return le(!1)
                    },
                    disabled: x("board")
                }), oe && a.a.createElement(F, {
                    searchText: X.writerName,
                    onSelect: function(e) {
                        ee({
                            writerId: e.contactNo,
                            writerName: e.name
                        })
                    }
                }))), a.a.createElement(D, {
                    title: r("board.cleanup.selcriteria.lbl.filecnt"),
                    tooltip: r("board.cleanup.selcriteria.tooltip.filecnt")
                }, a.a.createElement("div", {
                    className: "item_cover"
                }, a.a.createElement(o.p, {
                    style: {
                        width: "323px"
                    },
                    selectedId: X.filesCount,
                    onSelect: function(e) {
                        var t = e.id;
                        return ee({
                            filesCount: t
                        })
                    },
                    disabled: x("board"),
                    options: [{
                        id: "UNSELECTED",
                        label: r("service.message.label.notChecked")
                    }, {
                        id: "5",
                        label: r("common.option.cnt.more", {
                            n: 5
                        })
                    }, {
                        id: "10",
                        label: r("common.option.cnt.more", {
                            n: 10
                        })
                    }, {
                        id: "20",
                        label: r("common.option.cnt.more", {
                            n: 20
                        })
                    }, {
                        id: "50",
                        label: r("common.option.cnt.more", {
                            n: 50
                        })
                    }, {
                        id: "100",
                        label: r("common.option.cnt.more", {
                            n: 100
                        })
                    }, {
                        id: "500",
                        label: r("common.option.cnt.more", {
                            n: 500
                        })
                    }, {
                        id: "700",
                        label: r("common.option.cnt.more", {
                            n: 700
                        })
                    }]
                }))), a.a.createElement(D, {
                    title: r("board.cleanup.selcriteria.lbl.commentcnt"),
                    tooltip: r("board.cleanup.selcriteria.tooltip.commentcnt")
                }, a.a.createElement("div", {
                    className: "item_cover"
                }, a.a.createElement(o.p, {
                    style: {
                        width: "323px"
                    },
                    selectedId: X.commentsCount,
                    onSelect: function(e) {
                        var t = e.id;
                        return ee({
                            commentsCount: t
                        })
                    },
                    disabled: x("board"),
                    options: [{
                        id: "UNSELECTED",
                        label: r("service.message.label.notChecked")
                    }, {
                        id: "100",
                        label: r("common.option.cnt.more", {
                            n: 100
                        })
                    }, {
                        id: "500",
                        label: r("common.option.cnt.more", {
                            n: 500
                        })
                    }, {
                        id: "1000",
                        label: r("common.option.cnt.more", {
                            n: 1e3
                        })
                    }, {
                        id: "10000",
                        label: r("board.cleanup.selmethod.option.10thousand")
                    }, {
                        id: "20000",
                        label: r("board.cleanup.selmethod.option.20thousand")
                    }]
                }))))), a.a.createElement("div", {
                    className: "btn_box"
                }, ie && a.a.createElement("p", {
                    className: "result"
                }, a.a.createElement(s.a, {
                    i18nKey: "board.cleanup.selcriteria.total",
                    components: [a.a.createElement(Q, {
                        targetsInfo: ie,
                        isDomainSwitched: B
                    })]
                })), a.a.createElement(o.d, {
                    size: "medium",
                    label: r("board.cleanup.btn.viewpost"),
                    disabled: !X.srcBoard || x("board"),
                    onClick: function() {
                        return W(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, d.c.getClearanceTargetsInfo({
                                            bbsNo: null === (t = X.srcBoard) || void 0 === t ? void 0 : t.bbsNo,
                                            startDate: "RANGE" === X.period ? X.startDate : void 0,
                                            endDate: "RANGE" === X.period ? X.endDate : X.endDateOnly,
                                            writerName: X.writerName,
                                            writerId: X.writerId,
                                            filesCount: "UNSELECTED" !== X.filesCount ? X.filesCount : void 0,
                                            commentsCount: "UNSELECTED" !== X.commentsCount ? X.commentsCount : void 0
                                        });
                                    case 2:
                                        r = e.sent, ue(r);
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }), a.a.createElement(o.d, {
                    size: "medium",
                    label: r("common.next"),
                    type: "contained",
                    onClick: function() {
                        var e, t;
                        null === (e = de[0].current) || void 0 === e || e.close(), null === (t = de[1].current) || void 0 === t || t.open()
                    },
                    disabled: !ie || !ie.totalCount || x("board")
                }))), a.a.createElement(H, {
                    title: r("board.cleanup.lbl.selmethod"),
                    badge: Y.value ? Object(C.a)(Y.value.organizeType, {
                        MOVE: r("board.cleanup.selmethod.lbl.movetoother"),
                        RECYCLE_BIN: r("board.cleanup.selmethod.lbl.movetotrash"),
                        DELETE: r("board.cleanup.selmethod.lbl.delete")
                    }) : "RECYCLE_BIN" === X.method ? r("board.cleanup.selmethod.lbl.movetotrash") : "DELETE" === X.method ? r("board.cleanup.selmethod.lbl.delete") : X.distBoard ? a.a.createElement(s.a, {
                        i18nKey: "board.cleanup.selmethod.lbl.movetoboard",
                        components: [a.a.createElement("span", null), a.a.createElement((function() {
                            var e;
                            return a.a.createElement(s.a, {
                                i18nKey: "board.cleanup.selmethod.lbl.movetoboard_boardname",
                                components: [a.a.createElement("span", {
                                    className: "ellipsis"
                                })],
                                values: {
                                    boardName: null === (e = X.distBoard) || void 0 === e ? void 0 : e.title
                                }
                            })
                        }))]
                    }) : void 0,
                    onToggled: function(e) {
                        e && !X.method && ee({
                            method: me ? "MOVE" : "RECYCLE_BIN"
                        })
                    },
                    ref: de[1],
                    disabled: !Y.value && (!ie || !ie.totalCount) || x("board")
                }, a.a.createElement("div", {
                    className: "cleanup_board"
                }, a.a.createElement("strong", {
                    className: "heading_txt"
                }, r("board.cleanup.selmethod.desc")), a.a.createElement("p", {
                    className: "desc"
                }, a.a.createElement(s.a, {
                    i18nKey: "board.cleanup.selmethod.total",
                    components: [a.a.createElement("em", {
                        style: {
                            cursor: "pointer"
                        },
                        onClick: function() {
                            B || t.open(null == ie ? void 0 : ie.url)
                        }
                    })],
                    values: {
                        n: null == ie ? void 0 : ie.totalCount
                    }
                })), me && a.a.createElement("div", {
                    className: "item_cover"
                }, a.a.createElement(o.m, {
                    name: "RADIO_NAME_METHOD",
                    checked: "MOVE" === X.method,
                    onChange: function() {
                        return ee({
                            method: "MOVE"
                        })
                    }
                }), a.a.createElement(o.d, {
                    label: r("board.cleanup.selcriteria.btn.selboard"),
                    onClick: function() {
                        var e, t, r, n, a;
                        P.open({
                            boards: null !== (e = G.boards) && void 0 !== e ? e : [],
                            archivedBoards: null !== (t = G.archivedBoards) && void 0 !== t ? t : [],
                            disabledNo: (null === (r = X.srcBoard) || void 0 === r ? void 0 : r.bbsNo) ? [null === (n = X.srcBoard) || void 0 === n ? void 0 : n.bbsNo] : [],
                            selectedNo: null === (a = X.distBoard) || void 0 === a ? void 0 : a.bbsNo,
                            onSelect: function(e) {
                                P.close(), ee({
                                    distBoard: e,
                                    method: "MOVE"
                                })
                            }
                        })
                    }
                }), a.a.createElement(s.a, {
                    i18nKey: "board.cleanup.selmethod.lbl.movetoboard",
                    components: [a.a.createElement("div", {
                        className: "move_string",
                        style: {
                            cursor: "pointer"
                        },
                        onClick: function() {
                            return ee({
                                method: "MOVE"
                            })
                        }
                    }), a.a.createElement(Z, {
                        name: null === (e = X.distBoard) || void 0 === e ? void 0 : e.title,
                        onClick: function() {
                            return ee({
                                method: "MOVE"
                            })
                        }
                    })]
                }), a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, r("board.cleanup.selmethod.tooltip.movetoboard")))), a.a.createElement("div", {
                    className: "item_cover"
                }, a.a.createElement(o.m, {
                    name: "RADIO_NAME_METHOD",
                    label: r("board.cleanup.selmethod.lbl.movetotrash"),
                    checked: "RECYCLE_BIN" === X.method,
                    onChange: function() {
                        return ee({
                            distBoard: void 0,
                            method: "RECYCLE_BIN"
                        })
                    }
                }), a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, a.a.createElement(s.a, {
                    i18nKey: "board.cleanup.selmethod.tooltip.movetotrash"
                })))), a.a.createElement("div", {
                    className: "item_cover"
                }, a.a.createElement(o.m, {
                    name: "RADIO_NAME_METHOD",
                    label: r("board.cleanup.selmethod.lbl.delete"),
                    checked: "DELETE" === X.method,
                    onChange: function() {
                        return ee({
                            distBoard: void 0,
                            method: "DELETE"
                        })
                    }
                }), a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, a.a.createElement(s.a, {
                    i18nKey: "board.cleanup.selmethod.tooltip.delete"
                }))))), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lwds_button_contain",
                    disabled: "MOVE" === X.method && !X.distBoard,
                    onClick: function() {
                        return W(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (ie && X.method) {
                                            e.next = 2;
                                            break
                                        }
                                        throw Error("Unexpected Error occurs");
                                    case 2:
                                        if ("MOVE" !== X.method) {
                                            e.next = 7;
                                            break
                                        }
                                        if (X.distBoard) {
                                            e.next = 5;
                                            break
                                        }
                                        throw Error("Unexpected Error occurs");
                                    case 5:
                                        return e.next = 7, Object(p.b)({
                                            type: "alert",
                                            title: r("board.cleanup.selmethod.movetoboard.alert.confirm", {
                                                n: ie.totalCount,
                                                boardName: X.distBoard.title,
                                                interpolation: {
                                                    escapeValue: !0
                                                }
                                            })
                                        });
                                    case 7:
                                        if ("RECYCLE_BIN" !== X.method) {
                                            e.next = 10;
                                            break
                                        }
                                        return e.next = 10, Object(p.b)({
                                            type: "alert",
                                            title: r("board.cleanup.selmethod.movetotrash.alert.confirm1", {
                                                n: ie.totalCount
                                            }),
                                            description: r("board.cleanup.selmethod.movetotrash.alert.confirm2")
                                        });
                                    case 10:
                                        if ("DELETE" !== X.method) {
                                            e.next = 13;
                                            break
                                        }
                                        return e.next = 13, Object(p.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: r("board.cleanup.selmethod.delete.alert.confirm1", {
                                                    n: ie.totalCount
                                                }),
                                                description: r("board.cleanup.selmethod.delete.alert.confirm2"),
                                                checks: [r("board.cleanup.selmethod.delete.alert.confirm3")],
                                                onDelete: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 13:
                                        return e.next = 15, d.c.clearBoardArticles({
                                            organizeType: X.method,
                                            uuid: ie.uuid,
                                            moveTargetBoardNo: "MOVE" === X.method ? null === (t = X.distBoard) || void 0 === t ? void 0 : t.bbsNo : void 0
                                        }).catch((function(e) {
                                            var t, n = e.response.data.data;
                                            throw Object(m.b)({
                                                BAD_REQUEST: {
                                                    title: r("board.cleanup.selmethod.alert.noposts1"),
                                                    description: r("board.cleanup.selmethod.alert.noposts2")
                                                },
                                                NOT_EXISTS_BOARD: {
                                                    title: r("board.cleanup.selmethod.deleteboard.alert.confirm1"),
                                                    description: r("board.cleanup.selmethod.deleteboard.alert.confirm2")
                                                },
                                                ARTICLE_TOTAL_COUNT_OVER: {
                                                    title: r("board.cleanup.selmethod.movetoboard.alert.maxlimit1", {
                                                        boardName: null === (t = X.distBoard) || void 0 === t ? void 0 : t.title
                                                    }),
                                                    description: a.a.createElement(s.a, {
                                                        i18nKey: "board.cleanup.selmethod.movetoboard.alert.maxlimit2",
                                                        values: {
                                                            max: n.articleCountLimit,
                                                            current: n.currentArticleCount
                                                        }
                                                    })
                                                },
                                                DUPLICATE_ORGANIZE_REQUEST: {
                                                    description: r("common.alert.repeatedrequest")
                                                }
                                            })(e), e
                                        }));
                                    case 15:
                                        null === (n = de[0].current) || void 0 === n || n.close(), se.current = X.method, Y.run();
                                    case 18:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, r("board.cleanup.selmethod.btn.cleanup")))), Y.value && a.a.createElement("div", {
                    className: "ly_progress_cover"
                }, a.a.createElement("div", {
                    className: "ly_progress"
                }, a.a.createElement("p", {
                    className: "msg"
                }, Y.value.userAccount === k ? r("board.cleanp.onprogress.title") : Object(C.a)(Y.value.organizeType, {
                    MOVE: r("board.cleanup.onprogress.desc2"),
                    RECYCLE_BIN: r("board.cleanup.onprogress.desc3"),
                    DELETE: r("board.cleanup.onprogress.desc")
                })))))), a.a.createElement("p", {
                    className: c()("lw_note", {
                        ui_freeplus: x("board")
                    })
                }, r("board.cleanup.desc", {
                    n: "~"
                })), Y.value && a.a.createElement("p", {
                    className: "request_by"
                }, r("board.cleanp.requestedtime"), " :", " ", i.DateTime.fromMillis(Y.value.requestTime).toFormat("yyyy.LL.dd HH:mm"), " / ", r("board.cleanp.requestor"), " : ", Y.value.userName, " (", Y.value.userAccount, ")", " / ", Object(C.a)(Y.value.organizeType, {
                    MOVE: r("board.cleanup.num.movepost"),
                    RECYCLE_BIN: r("board.cleanup.num.trashpost"),
                    DELETE: r("board.cleanup.num.deletepost")
                }), " : ", r("board.cleanup.selcriteria.post2", {
                    n: Y.value.requestArticleCount
                })), P.element)) : a.a.createElement(_.c, null)
            };

            function Q(e) {
                var t = e.targetsInfo,
                    r = e.isDomainSwitched,
                    n = a.a.createElement(s.a, {
                        i18nKey: "board.cleanup.selcriteria.total_content",
                        values: {
                            n: null == t ? void 0 : t.totalCount
                        },
                        components: [a.a.createElement("strong", {
                            className: "point"
                        })]
                    });
                return (null == t ? void 0 : t.totalCount) && !r ? a.a.createElement(E.a, {
                    href: (null == t ? void 0 : t.totalCount) ? t.url : "#"
                }, n) : a.a.createElement("span", null, n)
            }

            function Z(e) {
                var t = e.name,
                    r = e.onClick;
                return a.a.createElement("div", {
                    className: "board_name_cover",
                    onClick: r
                }, a.a.createElement("span", {
                    className: "board_name"
                }, t ? a.a.createElement(s.a, {
                    i18nKey: "board.cleanup.selmethod.lbl.movetoboard_boardname",
                    components: [a.a.createElement("span", {
                        className: "quote"
                    })],
                    values: {
                        boardName: t
                    }
                }) : null))
            }
        }
    }
]);
//# sourceMappingURL=1193.cdec373eb20fe84e2875.js.map