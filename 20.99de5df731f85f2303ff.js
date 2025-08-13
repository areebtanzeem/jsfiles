(window.webpackJsonp = window.webpackJsonp || []).push([
    [20], {
        1720: function(e, t, r) {
            "use strict";
            r.d(t, "f", (function() {
                return w
            })), r.d(t, "e", (function() {
                return A
            })), r.d(t, "b", (function() {
                return E
            })), r.d(t, "d", (function() {
                return M
            })), r.d(t, "a", (function() {
                return R
            })), r.d(t, "c", (function() {
                return S
            }));
            var n = r(85),
                i = r.n(n),
                a = r(140),
                o = r(143),
                u = r(30),
                c = r(1740),
                s = r(222);

            function f(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function l(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, p(n.key), n)
                }
            }

            function p(e) {
                var t = function(e, t) {
                    if ("object" != y(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != y(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == y(t) ? t : t + ""
            }

            function v(e, t) {
                return (v = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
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
                    var r, n = g(e);
                    if (t) {
                        var i = g(this).constructor;
                        r = Reflect.construct(n, arguments, i)
                    } else r = n.apply(this, arguments);
                    return h(this, r)
                }
            }

            function h(e, t) {
                if (t && ("object" == y(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function g(e) {
                return (g = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function y(e) {
                return (y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var b = function(e, t, r, n) {
                    var i, a = arguments.length,
                        o = a < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, r) : n;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : y(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, r, n);
                    else
                        for (var u = e.length - 1; u >= 0; u--)(i = e[u]) && (o = (a < 3 ? i(o) : a > 3 ? i(t, r, o) : i(t, r)) || o);
                    return a > 3 && o && Object.defineProperty(t, r, o), o
                },
                m = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(i, a) {
                        function o(e) {
                            try {
                                c(n.next(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function u(e) {
                            try {
                                c(n.throw(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(o, u)
                        }
                        c((n = n.apply(e, t || [])).next())
                    }))
                },
                O = function(e) {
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
                        }), t && v(e, t)
                    }(u, e);
                    var t, r, n, o = d(u);

                    function u() {
                        return f(this, u), o.apply(this, arguments)
                    }
                    return t = u, (r = [{
                        key: "getIssueList",
                        value: function(e, t) {
                            var r;
                            return m(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var i, o;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.next = 2, this.get("/archive/api/v2/issue", {
                                                params: e
                                            });
                                        case 2:
                                            return i = n.sent, o = i.data, n.abrupt("return", {
                                                userIdInfoMap: null == o ? void 0 : o.userIdInfoMap,
                                                totalCount: null == o ? void 0 : o.totalCount,
                                                mailArchiveScope: null == o ? void 0 : o.mailArchiveScopeInfo,
                                                messageArchiveScope: null == o ? void 0 : o.messageArchiveScopeInfo,
                                                issueList: (null === (r = null == o ? void 0 : o.issueList) || void 0 === r ? void 0 : r.map((function(e) {
                                                    var r, n;
                                                    return Object.assign(Object.assign({}, e), {
                                                        issueType: "".concat(e.issueType),
                                                        name: (null === (r = null == o ? void 0 : o.userIdInfoMap[e.issueAuthor]) || void 0 === r ? void 0 : r.name) || (null == e ? void 0 : e.issueAuthor),
                                                        email: null === (n = null == o ? void 0 : o.userIdInfoMap[e.issueAuthor]) || void 0 === n ? void 0 : n.email,
                                                        modifiedDate: a.DateTime.fromMillis(1e3 * e.modifiedTime, {
                                                            zone: t
                                                        }).toFormat(c.a)
                                                    })
                                                }))) || []
                                            });
                                        case 5:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n, this)
                            })))
                        }
                    }, {
                        key: "addIssue",
                        value: function(e) {
                            return this.post("/archive/api/v2/issue", e)
                        }
                    }, {
                        key: "editIssue",
                        value: function(e) {
                            return this.put("/archive/api/v2/issue", e)
                        }
                    }, {
                        key: "deleteIssue",
                        value: function(e) {
                            return this.delete("/archive/api/v2/issue", {
                                data: e
                            })
                        }
                    }, {
                        key: "getSearchedMessage",
                        value: function(e) {
                            return m(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r, n = this;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return r = function(e) {
                                                return n.get("/archive/api/v2/message/search", {
                                                    params: e,
                                                    paramsSerializer: function(e) {
                                                        return i.a.stringify(e)
                                                    }
                                                })
                                            }, t.abrupt("return", Object(s.a)(r, e).then((function(e) {
                                                return e.data
                                            })));
                                        case 2:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }, {
                        key: "getSearchedChatRoom",
                        value: function(e) {
                            return m(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r, n = this;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return r = function(e) {
                                                return n.post("/archive/api/v2/message/search", Object.assign(Object.assign({}, e), {
                                                    paramsSerializer: function(e) {
                                                        return i.a.stringify(e)
                                                    }
                                                }))
                                            }, t.abrupt("return", Object(s.a)(r, e).then((function(e) {
                                                return e.data
                                            })));
                                        case 2:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }, {
                        key: "downloadBundleMessage",
                        value: function(e) {
                            return this.get("/archive/api/v2/download/bundleMessage", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return i.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "searchMail",
                        value: function(e) {
                            return this.get("/archive/api/v2/issue/search", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return i.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "readMail",
                        value: function(e) {
                            return this.get("/archive/api/v2/read", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return i.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "requestMailDownload",
                        value: function(e) {
                            return this.get("/archive/api/v2/download/mail", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return i.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "requestMailDownloadAll",
                        value: function(e) {
                            return this.get("/archive/api/v2/download/mail/all", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return i.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "getIssue",
                        value: function(e) {
                            return this.get("/archive/api/v2/issue/each?issueSn=".concat(e))
                        }
                    }, {
                        key: "getMailSecurityLevel",
                        value: function() {
                            return this.get("/archive/api/v2/mail/securityLevel")
                        }
                    }, {
                        key: "getMailArchiveUseInfo",
                        value: function(e) {
                            return this.get("/archive/api/v2/getMailArchiveUseInfo?userEmails=".concat(e))
                        }
                    }, {
                        key: "getMessageArchiveUseInfo",
                        value: function(e) {
                            return this.get("/archive/api/v2/getMsgArchiveUseInfo?userEmails=".concat(e))
                        }
                    }, {
                        key: "getDownloadList",
                        value: function(e) {
                            return this.get("/archive/api/v2/download/list", {
                                params: e
                            })
                        }
                    }, {
                        key: "getDownloadPath",
                        value: function(e) {
                            return this.get("/archive/api/v2/getDownloadPath", {
                                params: e
                            })
                        }
                    }, {
                        key: "getArchiveConfig",
                        value: function(e) {
                            var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                            return this.get("/archive/api/v2/".concat(e, "/config"), {
                                params: {
                                    sendAudit: t
                                }
                            })
                        }
                    }, {
                        key: "saveArchiveConfig",
                        value: function(e, t) {
                            return this.put("/archive/api/v2/".concat(e, "/config"), t)
                        }
                    }, {
                        key: "checkIsArchiveConfigPossible",
                        value: function(e) {
                            return this.get("/archive/api/v2/".concat(e, "/config/check"))
                        }
                    }, {
                        key: "getArchiveUsers",
                        value: function(e) {
                            var t = this,
                                r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                                n = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                                i = 100,
                                a = !1;
                            return this.get("/archive/api/v2/".concat(e, "/users"), {
                                params: {
                                    offset: r,
                                    limit: i,
                                    sendAudit: a
                                }
                            }).then((function(a) {
                                var o = a.data;
                                return m(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var a, u;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (a = null != o ? o : [], n && !(a.length < i)) {
                                                    t.next = 3;
                                                    break
                                                }
                                                return t.abrupt("return", a);
                                            case 3:
                                                return t.next = 5, this.getArchiveUsers(e, r + i);
                                            case 5:
                                                return u = t.sent, t.abrupt("return", a.concat(u));
                                            case 7:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t, this)
                                })))
                            })).catch((function() {
                                return []
                            }))
                        }
                    }, {
                        key: "checkIsArchiveUserAddable",
                        value: function(e, t) {
                            return this.get("/archive/api/v2/".concat(e, "/users/").concat(t, "/check-add"))
                        }
                    }, {
                        key: "checkIsArchiveUserDeletable",
                        value: function(e, t) {
                            return this.get("/archive/api/v2/".concat(e, "/users/").concat(t, "/check-delete"))
                        }
                    }]) && l(t.prototype, r), n && l(t, n), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), u
                }(o.a);
            O.servicePath = "/audit", b([Object(u.b)()], O.prototype, "getIssueList", null), b([Object(u.b)()], O.prototype, "addIssue", null), b([Object(u.b)()], O.prototype, "editIssue", null), b([Object(u.b)()], O.prototype, "deleteIssue", null), b([Object(u.b)()], O.prototype, "getSearchedMessage", null), b([Object(u.b)()], O.prototype, "getSearchedChatRoom", null), b([Object(u.b)()], O.prototype, "downloadBundleMessage", null), b([Object(u.b)()], O.prototype, "searchMail", null), b([Object(u.b)()], O.prototype, "readMail", null), b([Object(u.b)()], O.prototype, "requestMailDownload", null), b([Object(u.b)()], O.prototype, "requestMailDownloadAll", null), b([Object(u.b)()], O.prototype, "getIssue", null), b([Object(u.b)()], O.prototype, "getMailSecurityLevel", null), b([Object(u.b)()], O.prototype, "getMailArchiveUseInfo", null), b([Object(u.b)()], O.prototype, "getMessageArchiveUseInfo", null), b([Object(u.b)()], O.prototype, "getDownloadList", null), b([Object(u.b)()], O.prototype, "getDownloadPath", null);
            var w, I, A, E, M, R, S, j = O;
            ! function(e) {
                e.INTERNAL = "1", e.BOT = "2", e.LINKED_EXTERNAL = "3", e.LINKED_LINE = "4", e.LINE = "5", e.EXTERNAL = "6", e.GUEST = "7", e.INTERNAL_LINE_OA = "8", e.INTERNAL_MAIL = "9", e.EXTERNAL_LINE_OA = "10", e.EXTERNAL_MAIL = "11", e.NONE = ""
            }(w || (w = {})),
            function(e) {
                e[e.ALL = 100] = "ALL", e[e.NORMAL = 0] = "NORMAL", e[e.IN_HOUSE = 1] = "IN_HOUSE", e[e.SECRET = 2] = "SECRET", e[e.PRIVATE = 3] = "PRIVATE"
            }(I || (I = {})),
            function(e) {
                e.MAIL = "0", e.MESSAGE = "1"
            }(A || (A = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE", e.NONE = "NONE"
            }(E || (E = {})),
            function(e) {
                e[e.MAIL = 0] = "MAIL", e[e.MESSAGE = 1] = "MESSAGE"
            }(M || (M = {})),
            function(e) {
                e.MAIL = "mail", e.MESSAGE = "message"
            }(R || (R = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE"
            }(S || (S = {}));
            var k = new j;
            t.g = k
        },
        1993: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return n
            })), r.d(t, "b", (function() {
                return i
            })), r.d(t, "c", (function() {
                return a
            })), r.d(t, "d", (function() {
                return o
            }));
            var n = "yyyy. LL. dd",
                i = "yyyyLLdd",
                a = 100,
                o = {
                    DAY: {
                        labelKey: "common.formatter.message.type.voip.desc.minutes.days"
                    },
                    HOUR: {
                        labelKey: "common.formatter.message.type.voip.desc.hours"
                    },
                    MIN: {
                        labelKey: "common.formatter.message.type.voip.desc.minutes"
                    }
                }
        },
        2053: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return a
            }));
            var n = r(10),
                i = r(44),
                a = function() {
                    Object(i.c)({
                        type: "alert",
                        title: n.a.t("archive.error.temporary"),
                        onConfirm: i.c.close
                    })
                }
        },
        2083: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return l
            }));
            var n = r(141);

            function i(e) {
                return function(e) {
                    if (Array.isArray(e)) return a(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return a(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? a(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function a(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }
            var o = function(e, t, r, n) {
                return new(r || (r = Promise))((function(i, a) {
                    function o(e) {
                        try {
                            c(n.next(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function u(e) {
                        try {
                            c(n.throw(e))
                        } catch (e) {
                            a(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(o, u)
                    }
                    c((n = n.apply(e, t || [])).next())
                }))
            };

            function u(e) {
                for (var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, r = [], n = e.length, i = Math.floor(n / t) + (Math.floor(n % t) > 0 ? 1 : 0), a = 0; a < i; a++) r.push(e.splice(0, t));
                return r
            }

            function c(e, t) {
                return o(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                    var i, a, o;
                    return regeneratorRuntime.wrap((function(r) {
                        for (;;) switch (r.prev = r.next) {
                            case 0:
                                if (i = e.pop()) {
                                    r.next = 3;
                                    break
                                }
                                return r.abrupt("return", []);
                            case 3:
                                return r.next = 5, c(e, t);
                            case 5:
                                return a = r.sent, r.next = 8, n.f.getOrgunitsInfo({
                                    orgUnitIds: i,
                                    searchOnlyDomain: t
                                });
                            case 8:
                                return o = r.sent, r.abrupt("return", a.concat(o));
                            case 10:
                            case "end":
                                return r.stop()
                        }
                    }), r)
                })))
            }

            function s(e) {
                var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                return o(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                    var n, a;
                    return regeneratorRuntime.wrap((function(r) {
                        for (;;) switch (r.prev = r.next) {
                            case 0:
                                if (n = new Map, e.length) {
                                    r.next = 3;
                                    break
                                }
                                return r.abrupt("return", n);
                            case 3:
                                return a = u(i(e)), r.next = 6, c(a, t);
                            case 6:
                                return r.sent.forEach((function(e) {
                                    var t = "".concat(e.id);
                                    n.set(t, Object.assign(Object.assign({}, e), {
                                        id: t
                                    }))
                                })), r.abrupt("return", n);
                            case 9:
                            case "end":
                                return r.stop()
                        }
                    }), r)
                })))
            }

            function f(e, t, r, i, a) {
                return o(this, void 0, void 0, regeneratorRuntime.mark((function o() {
                    var u, c, s;
                    return regeneratorRuntime.wrap((function(o) {
                        for (;;) switch (o.prev = o.next) {
                            case 0:
                                if (u = e.pop()) {
                                    o.next = 3;
                                    break
                                }
                                return o.abrupt("return", []);
                            case 3:
                                return o.next = 5, f(e, t, r, i, a);
                            case 5:
                                return c = o.sent, o.next = 8, n.f.getUsersInfo({
                                    userIds: u,
                                    searchOnlyDomain: t,
                                    excludeAdditionalUser: r,
                                    excludeResignedUser: i,
                                    excludeAwaitingUser: a
                                });
                            case 8:
                                return s = o.sent, o.abrupt("return", c.concat(s));
                            case 10:
                            case "end":
                                return o.stop()
                        }
                    }), o)
                })))
            }

            function l(e) {
                var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
                    r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                    n = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
                    a = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
                return o(this, void 0, void 0, regeneratorRuntime.mark((function o() {
                    var c, s;
                    return regeneratorRuntime.wrap((function(o) {
                        for (;;) switch (o.prev = o.next) {
                            case 0:
                                if (c = new Map, e.length) {
                                    o.next = 3;
                                    break
                                }
                                return o.abrupt("return", c);
                            case 3:
                                return s = u(i(e)), o.next = 6, f(s, t, r, n, a);
                            case 6:
                                return o.sent.forEach((function(e) {
                                    var t = "".concat(e.id);
                                    c.set(t, Object.assign(Object.assign({}, e), {
                                        id: t
                                    }))
                                })), o.abrupt("return", c);
                            case 9:
                            case "end":
                                return o.stop()
                        }
                    }), o)
                })))
            }

            function p(e, t) {
                return o(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                    var i, a, o;
                    return regeneratorRuntime.wrap((function(r) {
                        for (;;) switch (r.prev = r.next) {
                            case 0:
                                if (i = e.pop()) {
                                    r.next = 3;
                                    break
                                }
                                return r.abrupt("return", []);
                            case 3:
                                return r.next = 5, p(e, t);
                            case 5:
                                return a = r.sent, r.next = 8, n.f.getGroupsInfo({
                                    groupIds: i,
                                    searchOnlyDomain: t
                                });
                            case 8:
                                return o = r.sent, r.abrupt("return", a.concat(o));
                            case 10:
                            case "end":
                                return r.stop()
                        }
                    }), r)
                })))
            }

            function v(e) {
                var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                return o(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                    var n, a;
                    return regeneratorRuntime.wrap((function(r) {
                        for (;;) switch (r.prev = r.next) {
                            case 0:
                                if (n = new Map, e.length) {
                                    r.next = 3;
                                    break
                                }
                                return r.abrupt("return", n);
                            case 3:
                                return a = u(i(e)), r.next = 6, p(a, t);
                            case 6:
                                return r.sent.forEach((function(e) {
                                    var t = "".concat(e.id);
                                    n.set(t, Object.assign(Object.assign({}, e), {
                                        id: t
                                    }))
                                })), r.abrupt("return", n);
                            case 9:
                            case "end":
                                return r.stop()
                        }
                    }), r)
                })))
            }
            t.a = function(e) {
                var t = e.members,
                    r = e.inDomain,
                    n = void 0 === r || r,
                    i = e.excludeAdditionalUser,
                    a = void 0 === i || i,
                    u = e.excludeResignedUser,
                    c = void 0 !== u && u,
                    f = e.excludeAwaitingUser,
                    p = void 0 === f || f;
                return o(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                    var r, i, o, u, f, d, h;
                    return regeneratorRuntime.wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return r = t.filter((function(e) {
                                    return "USER" === e.type
                                })).map((function(e) {
                                    return e.id
                                })), i = t.filter((function(e) {
                                    return "GROUP" === e.type
                                })).map((function(e) {
                                    return e.id
                                })), o = t.filter((function(e) {
                                    return "ORGUNIT" === e.type
                                })).map((function(e) {
                                    return e.id
                                })), e.next = 5, l(r, n, a, c, p);
                            case 5:
                                return u = e.sent, e.next = 8, v(i, n);
                            case 8:
                                return f = e.sent, e.next = 11, s(o, n);
                            case 11:
                                return d = e.sent, h = t.map((function(e) {
                                    var t;
                                    switch (e.type) {
                                        case "USER":
                                            t = u.get(e.id);
                                            break;
                                        case "GROUP":
                                            t = f.get(e.id);
                                            break;
                                        default:
                                            t = d.get(e.id)
                                    }
                                    return t ? Object.assign(Object.assign({}, e), t) : Object.assign(Object.assign({}, e), {
                                        status: "RESIGN"
                                    })
                                })), e.abrupt("return", {
                                    members: h,
                                    usersMap: u,
                                    groupsMap: f,
                                    teamsMap: d
                                });
                            case 14:
                            case "end":
                                return e.stop()
                        }
                    }), e)
                })))
            }
        }
    }
]);
//# sourceMappingURL=20.99de5df731f85f2303ff.js.map