(window.webpackJsonp = window.webpackJsonp || []).push([
    [28], {
        1712: function(t, r, e) {
            "use strict";
            e.d(r, "a", (function() {
                return p
            }));
            var n = e(0),
                o = e(7),
                a = e.n(o),
                i = e(1696),
                u = e(175);

            function c(t) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function s(t, r) {
                var e = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    r && (n = n.filter((function(r) {
                        return Object.getOwnPropertyDescriptor(t, r).enumerable
                    }))), e.push.apply(e, n)
                }
                return e
            }

            function f(t) {
                for (var r = 1; r < arguments.length; r++) {
                    var e = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? s(Object(e), !0).forEach((function(r) {
                        l(t, r, e[r])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : s(Object(e)).forEach((function(r) {
                        Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r))
                    }))
                }
                return t
            }

            function l(t, r, e) {
                return (r = function(t) {
                    var r = function(t, r) {
                        if ("object" != c(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var n = e.call(t, r || "default");
                            if ("object" != c(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == c(r) ? r : r + ""
                }(r)) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e, t
            }

            function b(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var n, o, a, i, u = [],
                            c = !0,
                            s = !1;
                        try {
                            if (a = (e = e.call(t)).next, 0 === r) {
                                if (Object(e) !== e) return;
                                c = !1
                            } else
                                for (; !(c = (n = a.call(e)).done) && (u.push(n.value), u.length !== r); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != e.return && (i = e.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return u
                    }
                }(t, r) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return d(t, r);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? d(t, r) : void 0
                    }
                }(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var e = 0, n = Array(r); e < r; e++) n[e] = t[e];
                return n
            }

            function p(t) {
                var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(t) {
                        return t
                    },
                    e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(t) {
                        return t
                    },
                    o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    c = Object(i.c)(o),
                    s = Object(n.useState)(null),
                    l = b(s, 2),
                    d = l[0],
                    p = l[1],
                    m = Object(n.useState)(null),
                    y = b(m, 2),
                    v = y[0],
                    h = y[1],
                    g = Object(n.useRef)(d),
                    O = Object(n.useRef)(d),
                    w = Object(n.useRef)(t),
                    j = Object(n.useRef)(e),
                    S = Object(n.useRef)(r);
                Object(n.useLayoutEffect)((function() {
                    o.disableInitialLoad || R()
                }), []), Object(n.useEffect)((function() {
                    O.current = d
                }), [d]);
                var A = function(t) {
                        if (a.a.isString(t)) return c.get(t);
                        if (a.a.isPlainObject(t)) return c(t);
                        if (a.a.isFunction(t)) return Promise.resolve(t());
                        if (Array.isArray(t)) {
                            var r = t.map((function(t) {
                                if (a.a.isString(t)) return c.get(t);
                                if (a.a.isPlainObject(t)) return c(t);
                                if (a.a.isFunction(t)) return Promise.resolve(t());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(r)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    R = function(t, r, e) {
                        return t && (w.current = t), r && (S.current = r), e && (j.current = e), o.useLoading && u.a.show(), A(w.current).then((function(t) {
                            var r = S.current(t);
                            return g.current = r, O.current = r, p(r), h(null), r
                        })).catch((function(t) {
                            var r = j.current(t);
                            h(r)
                        })).finally((function() {
                            o.useLoading && u.a.hide()
                        }))
                    },
                    P = function(t, r) {
                        p((function(e) {
                            var n = function t(r, e) {
                                if (!a.a.isPlainObject(r) || !a.a.isPlainObject(e)) return r;
                                var n = f({}, r);
                                for (var o in e) n[o] = Object.prototype.hasOwnProperty.call(r, o) ? t(r[o], e[o]) : e[o];
                                return n
                            }(a.a.isFunction(t) ? t(e) : t, e);
                            return O.current = n, r && L(), n
                        }))
                    },
                    E = function() {
                        p(g.current)
                    },
                    L = function() {
                        g.current = O.current
                    },
                    N = !a.a.isEqual(g.current, O.current),
                    T = function() {
                        return !a.a.isEqual(g.current, O.current)
                    },
                    I = function() {
                        return g.current
                    };
                return {
                    data: d,
                    errorData: v,
                    setData: function(t, r) {
                        var e;
                        return p((function(n) {
                            return e = a.a.isFunction(t) ? t(n) : t, O.current = e, r && L(), e
                        })), e
                    },
                    mergeData: P,
                    reloadData: R,
                    resetData: E,
                    commitData: L,
                    dataChanged: N,
                    isDataChanged: T,
                    getOriginalData: I
                }
            }
        },
        1734: function(t, r, e) {
            "use strict";
            e.d(r, "e", (function() {
                return n
            })), e.d(r, "f", (function() {
                return o
            })), e.d(r, "d", (function() {
                return a
            })), e.d(r, "g", (function() {
                return i
            })), e.d(r, "a", (function() {
                return u
            })), e.d(r, "b", (function() {
                return c
            })), e.d(r, "c", (function() {
                return s
            }));
            var n = {
                    LIST: "LIST",
                    ALBUM: "ALBUM",
                    PREVIEW: "PREVIEW"
                },
                o = {
                    GROUP_TITLE: "GROUP_TITLE",
                    BOARD: "BOARD"
                },
                a = {
                    ALL: "ALL",
                    CUSTOM: "CUSTOM",
                    ADMIN_WRITE_ONLY: "ADMIN_WRITE_ONLY"
                },
                i = (o.GROUP_TITLE, {
                    MEMBER: "C",
                    EMPLOYMENT: "EMPLOYMENT_TYPE",
                    GROUP: "G",
                    DOMAIN: "DOMAIN"
                }),
                u = 0,
                c = -1,
                s = "#board-archive"
        },
        1768: function(t, r, e) {
            "use strict";
            e.d(r, "a", (function() {
                return f
            })), e.d(r, "b", (function() {
                return l
            }));
            var n = e(98),
                o = e(7),
                a = e.n(o),
                i = e(1696),
                u = e(221);

            function c(t) {
                return function(t) {
                    if (Array.isArray(t)) return s(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return s(t, r);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? s(t, r) : void 0
                    }
                }(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var e = 0, n = Array(r); e < r; e++) n[e] = t[e];
                return n
            }
            var f = n.a.create({
                transformResponse: [u.c].concat(c(n.a.defaults.transformResponse)),
                transformRequest: [function(t) {
                    return a.a.isUndefined(t) ? {} : t
                }].concat(c(n.a.defaults.transformRequest))
            });

            function l() {
                return Object(i.c)({
                    axiosInstance: f
                })
            }
        },
        1784: function(t, r, e) {
            "use strict";
            e.d(r, "b", (function() {
                return y
            })), e.d(r, "a", (function() {
                return v
            }));
            var n = e(98),
                o = e(221),
                a = e(42);

            function i(t) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function u(t, r) {
                if (!(t instanceof r)) throw new TypeError("Cannot call a class as a function")
            }

            function c(t, r) {
                for (var e = 0; e < r.length; e++) {
                    var n = r[e];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, s(n.key), n)
                }
            }

            function s(t) {
                var r = function(t, r) {
                    if ("object" != i(t) || !t) return t;
                    var e = t[Symbol.toPrimitive];
                    if (void 0 !== e) {
                        var n = e.call(t, r || "default");
                        if ("object" != i(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === r ? String : Number)(t)
                }(t, "string");
                return "symbol" == i(r) ? r : r + ""
            }

            function f(t, r) {
                return (f = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, r) {
                    return t.__proto__ = r, t
                })(t, r)
            }

            function l(t) {
                var r = function() {
                    try {
                        var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (t) {}
                    return function() {
                        return !!t
                    }()
                }();
                return function() {
                    var e, n = d(t);
                    if (r) {
                        var o = d(this).constructor;
                        e = Reflect.construct(n, arguments, o)
                    } else e = n.apply(this, arguments);
                    return b(this, e)
                }
            }

            function b(t, r) {
                if (r && ("object" == i(r) || "function" == typeof r)) return r;
                if (void 0 !== r) throw new TypeError("Derived constructors may only return object or undefined");
                return function(t) {
                    if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return t
                }(t)
            }

            function d(t) {
                return (d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
                    return t.__proto__ || Object.getPrototypeOf(t)
                })(t)
            }
            var p = function(t, r, e, n) {
                    return new(e || (e = Promise))((function(o, a) {
                        function i(t) {
                            try {
                                c(n.next(t))
                            } catch (t) {
                                a(t)
                            }
                        }

                        function u(t) {
                            try {
                                c(n.throw(t))
                            } catch (t) {
                                a(t)
                            }
                        }

                        function c(t) {
                            var r;
                            t.done ? o(t.value) : (r = t.value, r instanceof e ? r : new e((function(t) {
                                t(r)
                            }))).then(i, u)
                        }
                        c((n = n.apply(t, r || [])).next())
                    }))
                },
                m = function(t) {
                    ! function(t, r) {
                        if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function");
                        t.prototype = Object.create(r && r.prototype, {
                            constructor: {
                                value: t,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(t, "prototype", {
                            writable: !1
                        }), r && f(t, r)
                    }(a, t);
                    var r, e, n, o = l(a);

                    function a() {
                        return u(this, a), o.apply(this, arguments)
                    }
                    return r = a, (e = [{
                        key: "searchMembers",
                        value: function(t) {
                            return p(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var e;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.next = 2, this.post("/bot-api/admin2/v2/search/members", t);
                                        case 2:
                                            return e = r.sent, r.abrupt("return", e.data);
                                        case 4:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, this)
                            })))
                        }
                    }, {
                        key: "getBoardClearanceInfo",
                        value: function() {
                            return p(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, this.get("/bot-api/admin2/v2/organize/articles");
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
                        key: "getClearanceTargetsInfo",
                        value: function(t) {
                            var r = t.bbsNo,
                                e = t.startDate,
                                n = t.endDate,
                                o = t.writerName,
                                a = t.writerId,
                                i = t.filesCount,
                                u = t.commentsCount;
                            return p(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var c;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, this.get("/bot-api/admin2/v2/organize/articles/search", {
                                                params: {
                                                    boardNo: null != r ? r : 0,
                                                    startDate: null == e ? void 0 : e.replace(/\./g, "-"),
                                                    endDate: null == n ? void 0 : n.replace(/\./g, "-"),
                                                    writerName: (null == o ? void 0 : o.length) ? o : void 0,
                                                    writerId: a,
                                                    fileCount: i,
                                                    commentCount: u
                                                }
                                            });
                                        case 2:
                                            return c = t.sent, t.abrupt("return", c.data);
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, this)
                            })))
                        }
                    }, {
                        key: "clearBoardArticles",
                        value: function(t) {
                            return p(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.abrupt("return", this.post("/bot-api/admin2/v2/organize/articles", t));
                                        case 1:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, this)
                            })))
                        }
                    }, {
                        key: "getClearanceHistory",
                        value: function() {
                            return this.get("/bot-api/admin2/v2/organize/articles/history/progress").then((function(t) {
                                return t.data
                            })).catch((function(t) {
                                if ("NOT_FOUND_PROGRESS_HISTORY" === t.response.data.code) return null;
                                throw t
                            }))
                        }
                    }, {
                        key: "getBoardArticlesCount",
                        value: function(t) {
                            return p(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var e;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.next = 2, this.get("/bot-api/admin2/v2/boards/count", {
                                                params: {
                                                    boardNos: t.filter(Boolean).join(",")
                                                }
                                            });
                                        case 2:
                                            return e = r.sent, r.abrupt("return", e.data.boards.reduce((function(t, r) {
                                                return Object.assign(Object.assign({}, t), (e = {}, n = r.boardNo, o = r.articleCount, (n = s(n)) in e ? Object.defineProperty(e, n, {
                                                    value: o,
                                                    enumerable: !0,
                                                    configurable: !0,
                                                    writable: !0
                                                }) : e[n] = o, e));
                                                var e, n, o
                                            }), {}));
                                        case 4:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, this)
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
                            return p(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.abrupt("return", this.get("/bot-api/admin2/v2/domain/config/note").then((function(t) {
                                                return t.data
                                            })));
                                        case 1:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, this)
                            })))
                        }
                    }, {
                        key: "setNoteConfig",
                        value: function(t) {
                            return this.put("/bot-api/admin2/v2/domain/config/note", t)
                        }
                    }, {
                        key: "getGeneralConfig",
                        value: function() {
                            return this.get("/bot-api/admin2/v2/domain/config")
                        }
                    }, {
                        key: "setGeneralConfig",
                        value: function(t) {
                            return this.patch("/bot-api/admin2/v2/domain/config", t)
                        }
                    }]) && c(r.prototype, e), n && c(r, n), Object.defineProperty(r, "prototype", {
                        writable: !1
                    }), a
                }(a.a);
            m.servicePath = "/home";
            var y, v, h = m;

            function g(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var e = 0, n = Array(r); e < r; e++) n[e] = t[e];
                return n
            }! function(t) {
                t.ALL = "ALL", t.CUSTOM = "CUSTOM", t.ADMIN_ONLY = "ADMIN_WRITE_ONLY"
            }(y || (y = {})),
            function(t) {
                t.ALL = "ALL", t.CUSTOM = "CUSTOM"
            }(v || (v = {}));
            var O, w = new h({
                defaultConfigs: {
                    transformResponse: [o.c].concat((O = n.a.defaults.transformResponse, function(t) {
                        if (Array.isArray(t)) return g(t)
                    }(O) || function(t) {
                        if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                    }(O) || function(t, r) {
                        if (t) {
                            if ("string" == typeof t) return g(t, r);
                            var e = {}.toString.call(t).slice(8, -1);
                            return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? g(t, r) : void 0
                        }
                    }(O) || function() {
                        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }()))
                }
            });
            r.c = w
        },
        1941: function(t, r, e) {
            "use strict";
            e.d(r, "a", (function() {
                return i
            })), e.d(r, "b", (function() {
                return u
            }));
            var n = e(12),
                o = e.n(n),
                a = e(1734),
                i = (o.a.shape({
                    photoUrl: o.a.string,
                    name: o.a.string.isRequired,
                    contactNo: o.a.number.isRequired,
                    i18nName: o.a.string,
                    nickName: o.a.string,
                    companyName: o.a.string,
                    executive: o.a.bool,
                    position: o.a.string,
                    groupName: o.a.string,
                    domainName: o.a.string,
                    email: o.a.string,
                    department: o.a.string
                }), o.a.shape({
                    tenantBoard: o.a.bool,
                    title: o.a.string.isRequired,
                    boardNo: o.a.oneOfType([o.a.number, o.a.string]),
                    displayDepth: o.a.number,
                    bbsType: o.a.oneOf(Object.values(a.f)),
                    listType: o.a.string,
                    readAuthType: o.a.oneOf(Object.values(a.d)),
                    writeAuthType: o.a.oneOf(Object.values(a.d)),
                    ownerDomainId: o.a.number,
                    subBoardList: o.a.arrayOf(o.a.object)
                })),
                u = o.a.shape({
                    historyNo: o.a.string.isRequired,
                    memberName: o.a.string.isRequired,
                    fileSize: o.a.number.isRequired,
                    registUtcYmdt: o.a.number.isRequired,
                    expireUtcYmdt: o.a.number.isRequired,
                    expireYn: o.a.string.isRequired,
                    statusCode: o.a.string.isRequired,
                    failReasonCode: o.a.string,
                    fileUrl: o.a.string
                })
        },
        1956: function(t, r, e) {
            "use strict";
            var n = e(0),
                o = e.n(n),
                a = e(45),
                i = e(1691),
                u = e(15),
                c = e(145),
                s = e(1711);

            function f(t) {
                return function(t) {
                    if (Array.isArray(t)) return l(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || function(t, r) {
                    if (t) {
                        if ("string" == typeof t) return l(t, r);
                        var e = {}.toString.call(t).slice(8, -1);
                        return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? l(t, r) : void 0
                    }
                }(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var e = 0, n = Array(r); e < r; e++) n[e] = t[e];
                return n
            }
            r.a = function(t) {
                return [{
                    label: o.a.createElement(i.a, null, (function(t) {
                        return t("home.general.tabtit")
                    })),
                    link: "/service/board/general"
                }, {
                    label: o.a.createElement(i.a, null, (function(t) {
                        return t("home.main.tabtit")
                    })),
                    link: "/service/board/main"
                }, {
                    label: o.a.createElement(i.a, null, (function(r) {
                        return t == u.d.SMALL ? r("home.board.mtabtit") : r("home.board.tabtit")
                    })),
                    link: "/service/board/boards"
                }].concat(f(Object(s.d)("/service/board/clear")({
                    isMobile: a.isMobile
                }) ? [{
                    label: Object(c.b)("board.cleanup.selmethod.btn.cleanup"),
                    link: "/service/board/clear"
                }] : []), [{
                    label: o.a.createElement(i.a, null, (function(t) {
                        return t("home.boardbackup.tabtit")
                    })),
                    link: "/service/board/post-backups"
                }])
            }
        },
        2144: function(t, r, e) {
            "use strict";
            e.d(r, "a", (function() {
                return P
            }));
            var n = e(0),
                o = e(7),
                a = e.n(o),
                i = e(1784),
                u = e(1712),
                c = e(175),
                s = e(216),
                f = e(220),
                l = e(1734),
                b = e(1768);

            function d(t) {
                return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function p(t, r) {
                var e = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    r && (n = n.filter((function(r) {
                        return Object.getOwnPropertyDescriptor(t, r).enumerable
                    }))), e.push.apply(e, n)
                }
                return e
            }

            function m(t) {
                for (var r = 1; r < arguments.length; r++) {
                    var e = null != arguments[r] ? arguments[r] : {};
                    r % 2 ? p(Object(e), !0).forEach((function(r) {
                        y(t, r, e[r])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(e)) : p(Object(e)).forEach((function(r) {
                        Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(e, r))
                    }))
                }
                return t
            }

            function y(t, r, e) {
                return (r = function(t) {
                    var r = function(t, r) {
                        if ("object" != d(t) || !t) return t;
                        var e = t[Symbol.toPrimitive];
                        if (void 0 !== e) {
                            var n = e.call(t, r || "default");
                            if ("object" != d(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === r ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == d(r) ? r : r + ""
                }(r)) in t ? Object.defineProperty(t, r, {
                    value: e,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[r] = e, t
            }

            function v(t, r) {
                var e = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                if (!e) {
                    if (Array.isArray(t) || (e = O(t)) || r && t && "number" == typeof t.length) {
                        e && (t = e);
                        var n = 0,
                            o = function() {};
                        return {
                            s: o,
                            n: function() {
                                return n >= t.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: t[n++]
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
                var a, i = !0,
                    u = !1;
                return {
                    s: function() {
                        e = e.call(t)
                    },
                    n: function() {
                        var t = e.next();
                        return i = t.done, t
                    },
                    e: function(t) {
                        u = !0, a = t
                    },
                    f: function() {
                        try {
                            i || null == e.return || e.return()
                        } finally {
                            if (u) throw a
                        }
                    }
                }
            }

            function h(t) {
                return function(t) {
                    if (Array.isArray(t)) return w(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || O(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(t, r) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, r) {
                    var e = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != e) {
                        var n, o, a, i, u = [],
                            c = !0,
                            s = !1;
                        try {
                            if (a = (e = e.call(t)).next, 0 === r) {
                                if (Object(e) !== e) return;
                                c = !1
                            } else
                                for (; !(c = (n = a.call(e)).done) && (u.push(n.value), u.length !== r); c = !0);
                        } catch (t) {
                            s = !0, o = t
                        } finally {
                            try {
                                if (!c && null != e.return && (i = e.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw o
                            }
                        }
                        return u
                    }
                }(t, r) || O(t, r) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(t, r) {
                if (t) {
                    if ("string" == typeof t) return w(t, r);
                    var e = {}.toString.call(t).slice(8, -1);
                    return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? w(t, r) : void 0
                }
            }

            function w(t, r) {
                (null == r || r > t.length) && (r = t.length);
                for (var e = 0, n = Array(r); e < r; e++) n[e] = t[e];
                return n
            }

            function j(t, r, e, n, o, a, i) {
                try {
                    var u = t[a](i),
                        c = u.value
                } catch (t) {
                    return void e(t)
                }
                u.done ? r(c) : Promise.resolve(c).then(n, o)
            }

            function S(t) {
                return function() {
                    var r = this,
                        e = arguments;
                    return new Promise((function(n, o) {
                        var a = t.apply(r, e);

                        function i(t) {
                            j(a, n, o, i, u, "next", t)
                        }

                        function u(t) {
                            j(a, n, o, i, u, "throw", t)
                        }
                        i(void 0)
                    }))
                }
            }
            var A = new Map,
                R = function() {
                    var t = S(regeneratorRuntime.mark((function t(r) {
                        var e, n;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    if (!((e = r.filter((function(t) {
                                            return !A.has("".concat(t))
                                        }))).length > 0)) {
                                        t.next = 6;
                                        break
                                    }
                                    return t.next = 4, i.c.getBoardArticlesCount(e);
                                case 4:
                                    n = t.sent, Object.entries(n).forEach((function(t) {
                                        var r = g(t, 2),
                                            e = r[0],
                                            n = r[1];
                                        return A.set("".concat(e), n)
                                    }));
                                case 6:
                                    return t.abrupt("return", r.reduce((function(t, r) {
                                        return t[r] = A.get("".concat(r)), t
                                    }), {}));
                                case 7:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })));
                    return function(r) {
                        return t.apply(this, arguments)
                    }
                }();

            function P(t, r) {
                var e = Object(u.a)(t, r, null, {
                        axiosInstance: b.a
                    }),
                    o = e.data,
                    i = e.mergeData,
                    d = e.reloadData,
                    p = e.resetData,
                    y = e.commitData,
                    g = e.isDataChanged,
                    O = function() {
                        var t = S(regeneratorRuntime.mark((function t() {
                            var r, e, n, a, i, u, c, s, l;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (o) {
                                            t.next = 2;
                                            break
                                        }
                                        return t.abrupt("return");
                                    case 2:
                                        if (0 !== o.length) {
                                            t.next = 4;
                                            break
                                        }
                                        return t.abrupt("return", []);
                                    case 4:
                                        r = o.reduce((function(t, r) {
                                            return r.subBoardList ? [].concat(h(t), [r], h(r.subBoardList)) : [].concat(h(t), [r])
                                        }), []), e = {}, n = Object(f.a)(r, 50), a = Object(f.a)(n, 5), i = v(a), t.prev = 9, i.s();
                                    case 11:
                                        if ((u = i.n()).done) {
                                            t.next = 20;
                                            break
                                        }
                                        return c = u.value, t.next = 15, Promise.all(c.map((function(t) {
                                            return R(t.map((function(t) {
                                                var r = t.bbsNo,
                                                    e = t.boardNo;
                                                return null != r ? r : e
                                            })))
                                        })));
                                    case 15:
                                        s = t.sent, l = s.reduce((function(t, r) {
                                            return m(m({}, t), r)
                                        }), {}), Object.assign(e, l);
                                    case 18:
                                        t.next = 11;
                                        break;
                                    case 20:
                                        t.next = 25;
                                        break;
                                    case 22:
                                        t.prev = 22, t.t0 = t.catch(9), i.e(t.t0);
                                    case 25:
                                        return t.prev = 25, i.f(), t.finish(25);
                                    case 28:
                                        return t.abrupt("return", o.map((function(t) {
                                            var r;
                                            return m(m({}, t), {}, {
                                                count: e[t.bbsNo],
                                                subBoardList: null === (r = t.subBoardList) || void 0 === r ? void 0 : r.map((function(t) {
                                                    return m(m({}, t), {}, {
                                                        count: e[t.bbsNo]
                                                    })
                                                }))
                                            })
                                        })));
                                    case 29:
                                    case "end":
                                        return t.stop()
                                }
                            }), t, null, [
                                [9, 22, 25, 28]
                            ])
                        })));
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }(),
                    w = Object(s.c)(S(regeneratorRuntime.mark((function t() {
                        var r;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.next = 2, O();
                                case 2:
                                    return (r = t.sent) && c.a.hide(), t.abrupt("return", r);
                                case 5:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    }))), [o]);
                Object(n.useEffect)((function() {
                    o || c.a.show()
                }), [o]), Object(n.useEffect)((function() {
                    o || A.clear()
                }), [o]);
                var j = Object(n.useRef)();
                Object(n.useEffect)((function() {
                    !a.a.isEmpty(o) && a.a.isEmpty(j.current) && (j.current = a.a.cloneDeep(o))
                }), [o]);
                var P = o ? function t(r) {
                        var e, n = v(r);
                        try {
                            for (n.s(); !(e = n.n()).done;) {
                                var o = e.value;
                                if (o.bbsType === l.f.BOARD) return o;
                                if (o.subBoardList) return t(o.subBoardList)
                            }
                        } catch (t) {
                            n.e(t)
                        } finally {
                            n.f()
                        }
                        return null
                    }(o) : null,
                    E = 0,
                    L = 0;
                ! function t(r) {
                    if (r) {
                        var e, n = v(r);
                        try {
                            for (n.s(); !(e = n.n()).done;) {
                                var o = e.value;
                                o.bbsType === l.f.BOARD ? E++ : (L++, t(o.subBoardList))
                            }
                        } catch (t) {
                            n.e(t)
                        } finally {
                            n.f()
                        }
                    }
                }(o);
                var N = function(t, r) {
                    return null != t && null != r && t + "" == r + ""
                };
                return {
                    boards: w,
                    setBoards: function(t) {
                        var r = t.map((function(t) {
                            var r;
                            return "GROUP_TITLE" === t.bbsType ? m(m({}, t), {}, {
                                subBoardList: null === (r = t.subBoardList) || void 0 === r ? void 0 : r.map((function(r) {
                                    return m(m({}, r), {}, {
                                        parentBbsNo: t.boardNo
                                    })
                                }))
                            }) : m(m({}, t), {}, {
                                parentBbsNo: 0
                            })
                        }));
                        i(r)
                    },
                    reloadBoards: function() {
                        d("".concat(t, "?sendAudit=false"))
                    },
                    removeBoard: function(t) {
                        function r(t, r) {
                            if ("GROUP_TITLE" === r.bbsType) {
                                var e = t.findIndex((function(t) {
                                        var e = t.boardNo;
                                        return N(e, r.boardNo)
                                    })),
                                    n = t[e];
                                return [].concat(h(t.slice(0, e)), h(n.subBoardList || []), h(t.slice(e + 1)))
                            }
                            return t.map((function(t) {
                                return t.subBoardList ? m(m({}, t), {}, {
                                    subBoardList: t.subBoardList.filter((function(t) {
                                        var e = t.boardNo;
                                        return !N(e, r.boardNo)
                                    }))
                                }) : t
                            })).filter((function(t) {
                                var e = t.boardNo;
                                return !N(e, r.boardNo)
                            }))
                        }
                        i((function(e) {
                            return Array.isArray(t) ? t.reduce((function(t, e) {
                                return r(t, e)
                            }), e) : r(e, t)
                        }))
                    },
                    firstBoard: P,
                    boardCount: E,
                    totalCount: E + L,
                    replaceBoard: function(t) {
                        var r = a.a.cloneDeep(o);
                        i(r.map((function(r) {
                            return r.subBoardList && (r.subBoardList = r.subBoardList.map((function(r) {
                                return N(r.boardNo, t.boardNo) ? t : r
                            }))), N(r.boardNo, t.boardNo) ? t : r
                        })))
                    },
                    boardNoEquals: N,
                    commitData: y,
                    resetData: p,
                    isDataChanged: g
                }
            }
        }
    }
]);
//# sourceMappingURL=28.40ee54f34c61c955f9b2.js.map