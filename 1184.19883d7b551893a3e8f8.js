(window.webpackJsonp = window.webpackJsonp || []).push([
    [1184, 15, 31, 1186], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var r = n(0),
                a = n(7),
                i = n.n(a);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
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
                    var i = o(a, 2),
                        l = i[0],
                        s = i[1];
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

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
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
            var f = {
                added: null,
                removed: null
            };
            var p = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    o = a[0],
                    l = a[1],
                    c = Object(r.useState)(f),
                    d = m(c, 2),
                    p = d[0],
                    b = d[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != o) return "object" !== s(e) || "object" !== s(o) ? e === o ? void b(f) : void b({
                            added: e,
                            removed: o
                        }) : void b({
                            added: u(o, e, t),
                            removed: u(e, o, t)
                        });
                        l(e)
                    }
                }), [e]);
                var y = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    l(t), b(f)
                };
                return [p, y, o]
            }
        },
        1717: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return c
            })), n.d(t, "a", (function() {
                return u
            }));
            var r = n(0),
                a = n(45),
                i = n(28),
                o = n(1723),
                l = n(1738);

            function c() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(r.useContext)(l.a),
                    n = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    o = s(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return u(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: i.a && a.isMobile,
                        url: o || "/api/".concat(n).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function u(e) {
                var t = e.url;
                e.isMobile && !t.includes("#w_download") && (t += "#w_download");
                var n = e.method || "get",
                    r = function(e) {
                        return "post" === e.method || "POST" === e.method
                    }(e) ? e.data : e.params,
                    a = document.getElementById("downloadModuleIframe"),
                    i = document.getElementById("downloadModuleForm");
                a || (a = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), i ? i.innerHTML = "" : (i = document.createElement("form")).setAttribute("id", "downloadModuleForm"), e.isMobile || (a.setAttribute("style", "display:none;"), a.setAttribute("name", "download_frame"), document.body.appendChild(a)), i.setAttribute("style", "display:none;"), e.isMobile || i.setAttribute("target", "download_frame"), i.setAttribute("action", t), i.setAttribute("method", n), e.contentType && i.setAttribute("enctype", e.contentType), i = Object(o.a)(i, r || {}), document.body.appendChild(i), i.submit()
            }

            function s(e) {
                return "string" == typeof e.href
            }
        },
        1718: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }));
            var r = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return ["http:", "https:"].includes(t.protocol)
                    } catch (e) {
                        return !1
                    }
                },
                a = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return Boolean(t)
                    } catch (e) {
                        return !1
                    }
                }
        },
        1720: function(e, t, n) {
            "use strict";
            n.d(t, "f", (function() {
                return O
            })), n.d(t, "e", (function() {
                return j
            })), n.d(t, "b", (function() {
                return N
            })), n.d(t, "d", (function() {
                return S
            })), n.d(t, "a", (function() {
                return _
            })), n.d(t, "c", (function() {
                return I
            }));
            var r = n(85),
                a = n.n(r),
                i = n(140),
                o = n(143),
                l = n(30),
                c = n(1740),
                u = n(222);

            function s(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function m(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, d(r.key), r)
                }
            }

            function d(e) {
                var t = function(e, t) {
                    if ("object" != v(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != v(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == v(t) ? t : t + ""
            }

            function f(e, t) {
                return (f = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function p(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = y(e);
                    if (t) {
                        var a = y(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return b(this, n)
                }
            }

            function b(e, t) {
                if (t && ("object" == v(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function y(e) {
                return (y = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function v(e) {
                return (v = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var h = function(e, t, n, r) {
                    var a, i = arguments.length,
                        o = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : v(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, n, r);
                    else
                        for (var l = e.length - 1; l >= 0; l--)(a = e[l]) && (o = (i < 3 ? a(o) : i > 3 ? a(t, n, o) : a(t, n)) || o);
                    return i > 3 && o && Object.defineProperty(t, n, o), o
                },
                g = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function o(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                E = function(e) {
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
                        }), t && f(e, t)
                    }(l, e);
                    var t, n, r, o = p(l);

                    function l() {
                        return s(this, l), o.apply(this, arguments)
                    }
                    return t = l, (n = [{
                        key: "getIssueList",
                        value: function(e, t) {
                            var n;
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var a, o;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.next = 2, this.get("/archive/api/v2/issue", {
                                                params: e
                                            });
                                        case 2:
                                            return a = r.sent, o = a.data, r.abrupt("return", {
                                                userIdInfoMap: null == o ? void 0 : o.userIdInfoMap,
                                                totalCount: null == o ? void 0 : o.totalCount,
                                                mailArchiveScope: null == o ? void 0 : o.mailArchiveScopeInfo,
                                                messageArchiveScope: null == o ? void 0 : o.messageArchiveScopeInfo,
                                                issueList: (null === (n = null == o ? void 0 : o.issueList) || void 0 === n ? void 0 : n.map((function(e) {
                                                    var n, r;
                                                    return Object.assign(Object.assign({}, e), {
                                                        issueType: "".concat(e.issueType),
                                                        name: (null === (n = null == o ? void 0 : o.userIdInfoMap[e.issueAuthor]) || void 0 === n ? void 0 : n.name) || (null == e ? void 0 : e.issueAuthor),
                                                        email: null === (r = null == o ? void 0 : o.userIdInfoMap[e.issueAuthor]) || void 0 === r ? void 0 : r.email,
                                                        modifiedDate: i.DateTime.fromMillis(1e3 * e.modifiedTime, {
                                                            zone: t
                                                        }).toFormat(c.a)
                                                    })
                                                }))) || []
                                            });
                                        case 5:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, this)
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
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r = this;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return n = function(e) {
                                                return r.get("/archive/api/v2/message/search", {
                                                    params: e,
                                                    paramsSerializer: function(e) {
                                                        return a.a.stringify(e)
                                                    }
                                                })
                                            }, t.abrupt("return", Object(u.a)(n, e).then((function(e) {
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
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r = this;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return n = function(e) {
                                                return r.post("/archive/api/v2/message/search", Object.assign(Object.assign({}, e), {
                                                    paramsSerializer: function(e) {
                                                        return a.a.stringify(e)
                                                    }
                                                }))
                                            }, t.abrupt("return", Object(u.a)(n, e).then((function(e) {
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
                                    return a.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "searchMail",
                        value: function(e) {
                            return this.get("/archive/api/v2/issue/search", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return a.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "readMail",
                        value: function(e) {
                            return this.get("/archive/api/v2/read", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return a.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "requestMailDownload",
                        value: function(e) {
                            return this.get("/archive/api/v2/download/mail", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return a.a.stringify(e)
                                }
                            })
                        }
                    }, {
                        key: "requestMailDownloadAll",
                        value: function(e) {
                            return this.get("/archive/api/v2/download/mail/all", {
                                params: e,
                                paramsSerializer: function(e) {
                                    return a.a.stringify(e)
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
                                n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                                r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                                a = 100,
                                i = !1;
                            return this.get("/archive/api/v2/".concat(e, "/users"), {
                                params: {
                                    offset: n,
                                    limit: a,
                                    sendAudit: i
                                }
                            }).then((function(i) {
                                var o = i.data;
                                return g(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var i, l;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (i = null != o ? o : [], r && !(i.length < a)) {
                                                    t.next = 3;
                                                    break
                                                }
                                                return t.abrupt("return", i);
                                            case 3:
                                                return t.next = 5, this.getArchiveUsers(e, n + a);
                                            case 5:
                                                return l = t.sent, t.abrupt("return", i.concat(l));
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
                    }]) && m(t.prototype, n), r && m(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), l
                }(o.a);
            E.servicePath = "/audit", h([Object(l.b)()], E.prototype, "getIssueList", null), h([Object(l.b)()], E.prototype, "addIssue", null), h([Object(l.b)()], E.prototype, "editIssue", null), h([Object(l.b)()], E.prototype, "deleteIssue", null), h([Object(l.b)()], E.prototype, "getSearchedMessage", null), h([Object(l.b)()], E.prototype, "getSearchedChatRoom", null), h([Object(l.b)()], E.prototype, "downloadBundleMessage", null), h([Object(l.b)()], E.prototype, "searchMail", null), h([Object(l.b)()], E.prototype, "readMail", null), h([Object(l.b)()], E.prototype, "requestMailDownload", null), h([Object(l.b)()], E.prototype, "requestMailDownloadAll", null), h([Object(l.b)()], E.prototype, "getIssue", null), h([Object(l.b)()], E.prototype, "getMailSecurityLevel", null), h([Object(l.b)()], E.prototype, "getMailArchiveUseInfo", null), h([Object(l.b)()], E.prototype, "getMessageArchiveUseInfo", null), h([Object(l.b)()], E.prototype, "getDownloadList", null), h([Object(l.b)()], E.prototype, "getDownloadPath", null);
            var O, w, j, N, S, _, I, T = E;
            ! function(e) {
                e.INTERNAL = "1", e.BOT = "2", e.LINKED_EXTERNAL = "3", e.LINKED_LINE = "4", e.LINE = "5", e.EXTERNAL = "6", e.GUEST = "7", e.INTERNAL_LINE_OA = "8", e.INTERNAL_MAIL = "9", e.EXTERNAL_LINE_OA = "10", e.EXTERNAL_MAIL = "11", e.NONE = ""
            }(O || (O = {})),
            function(e) {
                e[e.ALL = 100] = "ALL", e[e.NORMAL = 0] = "NORMAL", e[e.IN_HOUSE = 1] = "IN_HOUSE", e[e.SECRET = 2] = "SECRET", e[e.PRIVATE = 3] = "PRIVATE"
            }(w || (w = {})),
            function(e) {
                e.MAIL = "0", e.MESSAGE = "1"
            }(j || (j = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE", e.NONE = "NONE"
            }(N || (N = {})),
            function(e) {
                e[e.MAIL = 0] = "MAIL", e[e.MESSAGE = 1] = "MESSAGE"
            }(S || (S = {})),
            function(e) {
                e.MAIL = "mail", e.MESSAGE = "message"
            }(_ || (_ = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE"
            }(I || (I = {}));
            var k = new T;
            t.g = k
        },
        1723: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return a
            })), n.d(t, "a", (function() {
                return o
            }));
            var r = n(1718);

            function a(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = t.iframe,
                    a = t.form,
                    i = e.url,
                    l = e.method,
                    c = void 0 === l ? "get" : l,
                    u = e.target,
                    s = void 0 === u ? n : u,
                    m = e.contentType,
                    d = "GET" === c.toUpperCase() ? e.params : e.data;
                if (!Object(r.b)(i)) throw new Error("Invalid URL: ".concat(i));
                if (n) {
                    var f = document.getElementById(n);
                    f || ((f = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("name", "".concat(s))
                }
                var p = document.getElementById(a);
                p ? p.innerHTML = "" : ((p = document.createElement("form")).setAttribute("id", a), document.body.appendChild(p)), p.setAttribute("style", "display:none;"), p.setAttribute("action", i), p.setAttribute("method", c), p.setAttribute("target", null != s ? s : "_self"), m && p.setAttribute("enctype", m), (p = o(p, d || {})).submit()
            }

            function i(e, t) {
                var n = document.createElement("input");
                return n.setAttribute("name", e), n.setAttribute("value", t), n
            }

            function o(e, t) {
                return Object.keys(t).forEach((function(n) {
                    var r = t[n];
                    if (Array.isArray(r)) r.forEach((function(t) {
                        e.appendChild(i(n, t))
                    }));
                    else {
                        var a = i(n, r);
                        e.appendChild(a)
                    }
                })), e
            }
        },
        1759: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return i
            })), n.d(t, "d", (function() {
                return o
            })), n.d(t, "b", (function() {
                return l
            })), n.d(t, "c", (function() {
                return c
            })), n.d(t, "e", (function() {
                return v
            })), n.d(t, "g", (function() {
                return g
            })), n.d(t, "f", (function() {
                return E
            }));
            var r = n(10),
                a = n(44),
                i = function() {
                    return Object(a.c)((function(e) {
                        return {
                            type: "alert",
                            title: r.a.t("audit.mon.label.noRule"),
                            onConfirm: e
                        }
                    }))
                },
                o = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("audit.mon.lbl.authAlert3"),
                        onConfirm: a.c.close
                    })
                },
                l = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("mon.mail.changeorder.multi.alertTitle"),
                        description: r.a.t("mon.mail.changeorder.multi.alertcontent"),
                        onConfirm: a.c.close
                    })
                },
                c = function() {
                    return Object(a.c)({
                        type: "alert",
                        title: r.a.t("audit.mon.label.selectRule"),
                        onConfirm: a.c.close
                    })
                },
                u = n(0),
                s = n.n(u),
                m = n(7),
                d = n.n(m);

            function f(e) {
                return function(e) {
                    if (Array.isArray(e)) return y(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || b(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || b(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                if (e) {
                    if ("string" == typeof e) return y(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                }
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var v = function(e, t) {
                    return e.split(t).map((function(e) {
                        return s.a.createElement("span", {
                            key: e
                        }, e, s.a.createElement("br", null))
                    }))
                },
                h = function(e, t) {
                    return e < t ? -1 : e > t ? 1 : 0
                },
                g = function(e, t) {
                    return Object.entries(e).every((function(e) {
                        var n = p(e, 2),
                            r = n[0],
                            a = n[1],
                            i = t[r],
                            o = d.a.isArray(a) ? f(a).sort(h) : a,
                            l = d.a.isArray(i) ? f(i).sort(h) : i;
                        return d.a.isEqual(o, l)
                    }))
                },
                E = function(e, t) {
                    if (!e || !t) return !1;
                    var n = e.getBoundingClientRect(),
                        r = t.getBoundingClientRect();
                    return n.top < r.bottom && n.bottom > r.top && n.left < r.right && n.right > r.left
                }
        },
        1780: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return s
            })), n.d(t, "a", (function() {
                return m
            }));
            var r = n(0),
                a = n.n(r),
                i = n(140);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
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
            var c = "yyyy. LL. dd.",
                u = "HH:mm:ss",
                s = function(e) {
                    var t = e.dateTime,
                        n = i.DateTime.fromMillis(t).toFormat(c),
                        r = i.DateTime.fromMillis(t).toFormat(u);
                    return a.a.createElement(a.a.Fragment, null, n, a.a.createElement("br", null), r)
                },
                m = function(e) {
                    var t = o(e.dateTime.split(" "), 2),
                        n = t[0],
                        r = t[1];
                    return a.a.createElement(a.a.Fragment, null, n, a.a.createElement("br", null), r)
                }
        },
        1929: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return ne
            })), n.d(t, "b", (function() {
                return ae
            })), n.d(t, "a", (function() {
                return ie
            }));
            var r = n(0),
                a = n.n(r),
                i = n(85),
                o = n.n(i),
                l = n(140),
                c = n(12),
                u = n.n(c),
                s = n(45),
                m = n(139),
                d = n(143),
                f = n(1728),
                p = n(44),
                b = n(1717),
                y = n(6),
                v = n(15),
                h = n(1693),
                g = n(1740),
                E = n(37),
                O = n(7),
                w = n.n(O),
                j = n(1694),
                N = n(1696),
                S = n(1703),
                _ = n(1702),
                I = n(1966),
                T = n(1750),
                k = n(1698),
                A = n(2009);

            function C(e) {
                return (C = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function x(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function R(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            x(i, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            x(i, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function D(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function P(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? D(Object(n), !0).forEach((function(t) {
                        M(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : D(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function M(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != C(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != C(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == C(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return F(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? F(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var U = {
                    EVERY_DAY: {
                        value: 1,
                        labelName: "audit.mon.layer.report.everyDay"
                    },
                    EVERY_WEEK: {
                        value: 7,
                        labelName: "audit.mon.layer.report.weekly"
                    }
                },
                H = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                B = function(e) {
                    return {
                        reportEmail: e.reportEmail,
                        targetDomainIds: e.targetDomainIds,
                        reportTerm: e.reportTerm.toString(),
                        domains: e.domains
                    }
                };

            function K(e) {
                var t, n, i = e.closeHandler,
                    o = e.monitorType,
                    l = Object(m.a)().t,
                    c = L(Object(r.useState)(), 2),
                    u = c[0],
                    s = c[1],
                    b = function(e) {
                        s((function(t) {
                            return P(P({}, t), e)
                        }))
                    },
                    y = L(Object(_.a)(u), 1)[0],
                    h = !(!y.added && !y.removed),
                    g = Object(v.e)().data,
                    E = g.domainId,
                    O = g.isTenantTopManager,
                    N = L(Object(r.useState)(""), 2),
                    T = N[0],
                    C = N[1],
                    x = Object.values(U),
                    D = function() {
                        var e = R(regeneratorRuntime.mark((function e() {
                            var t, n, r, a, i, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, f.g.getMonitoringReport(o, E);
                                    case 3:
                                        a = e.sent, i = a.data, l = {
                                            reportEmail: null !== (t = null == i ? void 0 : i.reportEmail) && void 0 !== t ? t : "",
                                            targetDomainIds: null !== (n = null == i ? void 0 : i.targetDomainIds) && void 0 !== n ? n : [],
                                            reportTerm: (null == i ? void 0 : i.reportTerm) || U.EVERY_DAY.value,
                                            domains: null !== (r = null == i ? void 0 : i.domains) && void 0 !== r ? r : []
                                        }, s(l), e.next = 12;
                                        break;
                                    case 9:
                                        return e.prev = 9, e.t0 = e.catch(0), e.abrupt("return");
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 9]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                Object(r.useEffect)((function() {
                    D()
                }), []);
                var M = function(e) {
                        if (O && 0 === (null == e ? void 0 : e.domains.length) && 0 === (null == e ? void 0 : e.targetDomainIds.length)) throw Error(l("audit.mon.lbl.invalidDomain"))
                    },
                    F = function() {
                        var e = R(regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, d.b.checkSessionId();
                                    case 2:
                                        t = B(u);
                                        try {
                                            M(t), f.g.postMonitoringReport(o, E, B(u)).then(i)
                                        } catch (e) {
                                            n = e.message, Object(p.c)((function(e) {
                                                return {
                                                    type: "alert",
                                                    title: n,
                                                    onConfirm: e
                                                }
                                            }))
                                        }
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    K = function() {
                        var e;
                        if ((null === (e = u.reportEmail) || void 0 === e ? void 0 : e.split(",").length) >= 5) throw new Error(l("audit.lbl.contact.addressLimit", {
                            maxLength: 5
                        }))
                    },
                    Y = function(e) {
                        var t;
                        if (K(), !RegExp(H).test(e)) throw new Error(l("audit.mon.layer.form.alertWrongMail"));
                        if ((null === (t = u.reportEmail) || void 0 === t ? void 0 : t.indexOf(e)) > -1) throw new Error(l("audit.label.duplicatedAddress", {
                            n: e
                        }))
                    },
                    q = Object(r.useMemo)((function() {
                        var e;
                        return (null == u ? void 0 : u.reportEmail) && (null === (e = u.reportEmail) || void 0 === e ? void 0 : e.split(",").length) >= 5
                    }), [u]),
                    $ = Object(S.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: R(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(k.a)();
                                        case 3:
                                            $.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, l("audit.btn.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return z(e.selectedItems)
                            }
                        }, l("audit.btn.submit")))
                    }), {
                        max: 5 - (null == u || null === (t = u.reportEmail) || void 0 === t ? void 0 : t.split(",").filter((function(e) {
                            return !w.a.isEmpty(e)
                        })).length)
                    }),
                    z = function(e) {
                        $.close();
                        try {
                            var t;
                            null == e || e.forEach((function(e) {
                                var t = e.accountId;
                                Y(t)
                            })), b({
                                reportEmail: null === (t = u.reportEmail) || void 0 === t ? void 0 : t.split(",").concat(null == e ? void 0 : e.map((function(e) {
                                    return e.accountId
                                }))).filter((function(e) {
                                    return "" !== e
                                })).join(",")
                            })
                        } catch (e) {
                            var n = e.message;
                            Object(p.c)((function(e) {
                                return {
                                    type: "alert",
                                    title: n,
                                    onConfirm: e
                                }
                            }))
                        }
                    },
                    G = function() {
                        var e = R(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!h) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(k.a)();
                                    case 3:
                                        i();
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return !w.a.isEmpty(u) && a.a.createElement(j.a, null, a.a.createElement("div", {
                    className: "ly_common ly_report ly_page"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, l("audit.mon.layer.report.title")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: G
                }, l("audit.btn.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: F
                }, l("audit.btn.save"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "cont"
                }, a.a.createElement("h4", null, l("audit.mon.layer.report.period")), a.a.createElement(I.a, {
                    name: "reportTerm_option",
                    value: u.reportTerm,
                    options: x.map((function(e) {
                        var t = e.value,
                            n = e.labelName;
                        return {
                            value: t,
                            label: l(n)
                        }
                    })),
                    onChange: function(e) {
                        var t = e.target.value;
                        b({
                            reportTerm: parseInt(t)
                        })
                    }
                }), a.a.createElement("h4", null, l("audit.log.admin.detail.audit_monitoring_logs.emailAddress")), a.a.createElement("div", {
                    className: "srch_member indent"
                }, "mail" === o ? a.a.createElement("button", {
                    type: "button",
                    className: "btn_contact",
                    onClick: function() {
                        try {
                            K(), $.open()
                        } catch (t) {
                            var e = t.message;
                            Object(p.c)((function(t) {
                                return {
                                    type: "alert",
                                    title: e,
                                    onConfirm: t
                                }
                            }))
                        }
                    },
                    disabled: q
                }, l("audit.btn.addEmail")) : a.a.createElement(A.a, {
                    name: "userInput",
                    outerClassName: "task",
                    value: T,
                    onChange: function(e) {
                        var t = e.target.value;
                        C(t)
                    },
                    placeholder: l("audit.mon.layer.form.desc14")
                }, a.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        try {
                            var e;
                            Y(T), -1 === u.reportEmail.indexOf(T) && b({
                                reportEmail: null === (e = u.reportEmail) || void 0 === e ? void 0 : e.split(",").concat(T).filter((function(e) {
                                    return !w.a.isEmpty(e)
                                })).join(",")
                            })
                        } catch (e) {
                            var t = e.message;
                            Object(p.c)((function(e) {
                                return {
                                    type: "alert",
                                    title: t,
                                    onConfirm: e
                                }
                            }))
                        }
                        C("")
                    },
                    disabled: q
                }, l("audit.btn.addEmail"))), a.a.createElement("ul", {
                    className: "member_list results"
                }, "" !== u.reportEmail && (null === (n = u.reportEmail) || void 0 === n ? void 0 : n.split(",").map((function(e) {
                    return a.a.createElement("li", {
                        className: "has_txt",
                        key: e
                    }, a.a.createElement("div", {
                        className: "infor"
                    }, a.a.createElement("div", {
                        className: "txt"
                    }, a.a.createElement("span", {
                        className: "email"
                    }, e))), a.a.createElement("button", {
                        type: "button",
                        className: "remove",
                        onClick: function() {
                            return function(e) {
                                var t;
                                b({
                                    reportEmail: null === (t = u.reportEmail) || void 0 === t ? void 0 : t.split(",").filter((function(t) {
                                        return t !== e
                                    })).join(",")
                                })
                            }(e)
                        }
                    }, a.a.createElement("i", null, l("home.label.mmbr.notchecked.btn"))))
                }))))), a.a.createElement("p", {
                    className: "lw_note"
                }, l("audit.mon.layer.form.desc4")), O && a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", null, " ", l("audit.mon.layer.report.scope")), a.a.createElement(V, {
                    selection: null == u ? void 0 : u.targetDomainIds,
                    onChangeSelection: function(e) {
                        return b(P(P({}, u), {}, {
                            targetDomainIds: e,
                            domains: e
                        }))
                    }
                })))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: G
                }, l("audit.btn.cancel"))))
            }

            function V(e) {
                var t = e.selection,
                    n = e.onChangeSelection,
                    i = e.disabled,
                    o = void 0 !== i && i,
                    l = Object(N.c)(),
                    c = Object(m.a)().t,
                    u = Object(v.e)().data.tenantDomainList,
                    s = L(Object(r.useState)(""), 2),
                    d = s[0],
                    f = s[1];
                return Object(r.useEffect)((function() {
                    R(regeneratorRuntime.mark((function e() {
                        var t, n, r;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, l.get("/admin/common/tenants/info");
                                case 2:
                                    n = e.sent, r = n.data, f(null == r || null === (t = r.tenantNames) || void 0 === t ? void 0 : t.tenantName);
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))()
                }), []), a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "policy_range_box"
                }, a.a.createElement("div", {
                    className: "hd"
                }, "".concat(c("audit.label.company"), " / ").concat(c("audit.log.admin.detail.audit_monitoring_logs.domain_id"))), a.a.createElement("div", {
                    className: "scrl"
                }, a.a.createElement(T.d, {
                    selection: t,
                    onChangeSelection: n
                }, a.a.createElement("ul", null, a.a.createElement("li", {
                    className: "corp"
                }, a.a.createElement(T.c, {
                    text: d,
                    disabled: o
                })), u.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.domainId
                    }, a.a.createElement(T.b, {
                        disabled: o,
                        name: parseInt(e.domainId),
                        text: "".concat(e.companyName, " / ").concat(e.domain, " (").concat(e.domainId, ")")
                    }))
                })))))))
            }
            K.propTypes = {
                closeHandler: u.a.func,
                monitorType: u.a.string
            }, V.propTypes = {
                selection: u.a.array,
                onChangeSelection: u.a.func,
                disabled: u.a.bool
            };
            var Y = n(1755),
                q = n(1943);

            function $(e) {
                return ($ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function z(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function G(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            z(i, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            z(i, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function W(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function X(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? W(Object(n), !0).forEach((function(t) {
                        J(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : W(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function J(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != $(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != $(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == $(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Q(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Z(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Z(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ee = y.a.AUDIT_URL,
                te = Object(r.createContext)(),
                ne = function() {
                    return Object(r.useContext)(te)
                },
                re = function(e) {
                    return l.DateTime.fromFormat(e, Y.a).toFormat("yyyyLLdd")
                };

            function ae(e) {
                var t = e.getExtraDetail,
                    n = e.monitorType,
                    i = e.logToItem,
                    c = e.logToDetailItem,
                    u = e.children,
                    E = Object(v.e)(),
                    O = E.data,
                    w = E.ui.view,
                    j = O.tenantId,
                    N = O.domainId,
                    S = O.isTenantTopManager,
                    _ = O.product,
                    I = O.tenantDomainList,
                    T = O.instance,
                    k = Object(h.f)(),
                    A = Object(m.a)().t,
                    C = _.isFree ? 14 : Y.e,
                    x = Object(r.useMemo)((function() {
                        return I && I.some((function(e) {
                            var t = e.instance;
                            return T !== t
                        }))
                    }), [I]),
                    R = {
                        domainId: x ? N : "",
                        startDate: l.DateTime.local().minus({
                            days: C
                        }).toFormat(Y.a),
                        endDate: l.DateTime.local().toFormat(Y.a)
                    },
                    D = Q(Object(r.useState)(R), 2),
                    P = D[0],
                    M = D[1],
                    L = Q(Object(r.useState)(), 2),
                    F = L[0],
                    U = L[1],
                    H = Object(r.useRef)(),
                    B = Object(r.useRef)(),
                    V = w === v.d.SMALL,
                    $ = y.g,
                    z = function() {
                        var e = G(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, d.b.checkSessionId();
                                    case 2:
                                        Object(b.a)({
                                            url: "".concat(ee, "/audit/watch/monitoring/").concat(n, "/logs.csv"),
                                            method: "get",
                                            headers: {
                                                accept: "application/vnd.ms-excel,text/csv;"
                                            },
                                            responseType: "blob",
                                            params: W(P),
                                            paramsSerializer: function(e) {
                                                return o.a.stringify(e)
                                            },
                                            isMobile: s.isMobile
                                        });
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    W = function(e) {
                        var t = {};
                        return Object.entries(e).filter((function(e) {
                            var t = Q(e, 2),
                                n = t[0],
                                r = t[1];
                            return "domainId" === n || !!r
                        })).forEach((function(e) {
                            var n = Q(e, 2),
                                r = n[0],
                                a = n[1];
                            if ("startDate" === r) t[r] = re(a);
                            else if ("endDate" === r) t[r] = re(a);
                            else if ("domainId" === r && a) {
                                t.rangeName = Object(q.a)(a, S), t[r] = a;
                                var i = S ? I.find((function(e) {
                                    return e.domainId === a
                                })).instance : T;
                                t.rl = g.d[i]
                            } else "domainId" !== r || a ? t[r] = a : (t.rangeName = Object(q.a)(a, S), t[r] = N)
                        })), t.tenantId = j, t.domainId || (t.domainId = N), t.tenantId || (t.tenantId = j), B.current = t.rl, t
                    },
                    J = function() {
                        var e = G(regeneratorRuntime.mark((function e() {
                            var t, r, a, o, l = arguments;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return t = l.length > 0 && void 0 !== l[0] ? l[0] : P, e.prev = 1, r = W(X(X({}, t), {}, {
                                            convert: "Y"
                                        })), e.next = 5, f.g.getLogs(n, r);
                                    case 5:
                                        a = e.sent, o = {
                                            firstKey: a.data.firstKey,
                                            firstTimestamp: a.data.firstTimestamp,
                                            lastKey: a.data.lastKey,
                                            lastTimestamp: a.data.lastTimestamp,
                                            isLastPage: a.data.isLastPage,
                                            logItems: a.data.data.map(i)
                                        }, U(o), e.next = 13;
                                        break;
                                    case 10:
                                        e.prev = 10, e.t0 = e.catch(1), U(void 0);
                                    case 13:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [1, 10]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Z = Q(Object(r.useState)(0), 2),
                    ne = Z[0],
                    ae = Z[1],
                    ie = Q(Object(r.useState)(!1), 2),
                    oe = ie[0],
                    le = ie[1],
                    ce = Q(Object(r.useState)(!1), 2),
                    ue = ce[0],
                    se = ce[1],
                    me = Q(Object(r.useState)(null), 2),
                    de = me[0],
                    fe = me[1],
                    pe = Q(Object(r.useState)(!1), 2),
                    be = pe[0],
                    ye = pe[1],
                    ve = Q(Object(r.useState)({}), 2),
                    he = ve[0],
                    ge = ve[1];
                return Object(r.useEffect)((function() {
                    J()
                }), []), a.a.createElement(te.Provider, {
                    value: {
                        data: F,
                        handleClickPreviousList: function() {
                            var e = X(X({}, P), {}, {
                                backward: !0,
                                key: F.firstKey,
                                timestamp: F.firstTimestamp,
                                convert: "Y"
                            });
                            J(e).then((function() {
                                var e;
                                ae(ne - 1), null == H || null === (e = H.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        handleClickNextList: function() {
                            var e = X(X({}, P), {}, {
                                key: F.lastKey,
                                timestamp: F.lastTimestamp,
                                convert: "Y"
                            });
                            J(e).then((function() {
                                var e;
                                ae(ne + 1), null == H || null === (e = H.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        handleSubmitSearchForm: function(e) {
                            M(e);
                            var t = X(X({}, e), {}, {
                                convert: "Y"
                            });
                            J(t).then((function() {
                                var e;
                                le(!0), ae(0), se(!1), null == H || null === (e = H.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        searched: oe,
                        currentPageIndex: ne,
                        initialQueryParams: R,
                        searchDetailOpened: ue,
                        handleChangeSearchDetailOpened: function() {
                            se((function(e) {
                                return !e
                            }))
                        },
                        openedListItemDetail: de,
                        handleClickListItemEventTarget: function(e) {
                            return G(regeneratorRuntime.mark((function n() {
                                var r, a, i;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.next = 2, d.b.checkSessionId();
                                        case 2:
                                            if (!(r = F.logItems.find((function(t) {
                                                    return t.id === e
                                                })))) {
                                                n.next = 15;
                                                break
                                            }
                                            if (r.rl = B.current, !t) {
                                                n.next = 11;
                                                break
                                            }
                                            return n.next = 8, t(r, O);
                                        case 8:
                                            n.t0 = n.sent, n.next = 12;
                                            break;
                                        case 11:
                                            n.t0 = {};
                                        case 12:
                                            a = n.t0, i = c(X(X({}, r), a)), fe(i);
                                        case 15:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        },
                        handleClickListItemDetailClose: function() {
                            return fe(null)
                        },
                        validateLogSearchForm: function(e) {
                            var t = Math.ceil(l.DateTime.fromFormat(e.startDate, Y.a).diffNow().as("days")),
                                n = Math.ceil(l.DateTime.fromFormat(e.endDate, Y.a).diffNow().as("days")),
                                r = l.DateTime.fromFormat(e.endDate, Y.a).diff(l.DateTime.fromFormat(e.startDate, Y.a), "day").toObject().days;
                            return n > 0 ? {
                                type: "END_DATE_OVER_TODAY"
                            } : t > 0 ? {
                                type: "START_DATE_OVER_TODAY"
                            } : !$ && (Math.abs(n) > C || Math.abs(t) > C) ? {
                                type: "PERIOD_OVER",
                                msg: _.isFree ? A("audit.common.datepicker.alert.2w") : A("audit.common.datepicker.alert.6m")
                            } : r < 0 ? {
                                type: "REVERSE_PERIOD"
                            } : void 0
                        },
                        handleErrorLogSearchForm: function(e, t, n, r) {
                            var a = e.type,
                                i = e.msg,
                                o = l.DateTime.local().toFormat(Y.a);
                            switch (a) {
                                case "PERIOD_OVER":
                                    return Object(p.c)({
                                        title: i,
                                        type: "alert",
                                        onConfirm: p.c.close
                                    });
                                case "REVERSE_PERIOD":
                                case "START_DATE_OVER_TODAY":
                                    return r("startDate", t.endDate), r("endDate", t.endDate), void n(X(X({}, t), {}, {
                                        startDate: t.endDate,
                                        endDate: t.endDate
                                    }));
                                case "END_DATE_OVER_TODAY":
                                    return r("endDate", o), void n(X(X({}, t), {}, {
                                        endDate: o
                                    }))
                            }
                        },
                        listRef: H,
                        openMonitoringReport: function() {
                            return ye(!0)
                        },
                        contextOpenedListItem: he,
                        handleCloseListItemUserContext: function() {
                            return ge(null)
                        },
                        handleOpenListItemUserContext: function(e, t) {
                            return function() {
                                return ge({
                                    id: e,
                                    type: t
                                })
                            }
                        },
                        handleLogDownload: z,
                        queryData: P,
                        handleRuleClick: function(e, t, r, a) {
                            t = t || N;
                            var i = a ? "/monitoring/".concat(n, "/rules#rule/").concat(e, "/").concat(t, "/").concat(a, "/").concat(Math.floor(r / 1e3)) : "/monitoring/".concat(n, "/rules#rule/").concat(e, "/").concat(t, "/").concat(Math.floor(r / 1e3));
                            k.push(i, {
                                rl: B.current,
                                backPath: k.location.pathname
                            })
                        },
                        isSmallView: V,
                        isMultiInstance: x
                    }
                }, u, be && !V && a.a.createElement(K, {
                    closeHandler: function() {
                        return ye(!1)
                    },
                    monitorType: n
                }))
            }

            function ie() {
                var e, t = ne(),
                    n = t.data,
                    r = t.currentPageIndex,
                    i = t.handleClickPreviousList,
                    o = t.handleClickNextList,
                    l = Object(m.a)().t;
                return a.a.createElement("div", {
                    className: "text_pagination"
                }, 0 !== r && a.a.createElement("a", {
                    href: "#",
                    className: "page_prev ico_prev",
                    onClick: Object(E.a)(i)
                }, l("audit.list.prev")), (null == n || null === (e = n.logItems) || void 0 === e ? void 0 : e.length) > 0 && !n.isLastPage && a.a.createElement("a", {
                    href: "#",
                    className: "page_next ico_next",
                    onClick: Object(E.a)(o)
                }, l("audit.list.next")))
            }
            ae.propTypes = {
                getExtraDetail: u.a.func,
                monitorType: u.a.string.isRequired,
                logToItem: u.a.func.isRequired,
                children: u.a.node,
                logToDetailItem: u.a.func
            }
        },
        1988: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(214),
                o = n(139);
            t.a = function(e) {
                var t = e.isSearched,
                    n = e.type,
                    r = Object(o.a)().t;
                if (t) return a.a.createElement("div", {
                    className: "list_empty"
                }, a.a.createElement("i", {
                    className: "ico_empty_search"
                }), a.a.createElement("p", null, r("audit.list.noResults")));
                var l = r("audit.list.noResults_desc1");
                return "mail" === n ? l = r("audit.list.noResults_desc2") : "drive" === n && (l = r("audit.list.noResults_desc3")), a.a.createElement(i.h, {
                    icon: "data",
                    title: r("audit.mon.lbl.listCover3"),
                    desc: l
                })
            }
        },
        1989: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(214),
                o = n(139),
                l = n(1755);
            t.a = function(e) {
                var t = e.count,
                    n = e.onClick,
                    r = Object(o.a)().t;
                return a.a.createElement("div", {
                    className: "lw_td filtered",
                    title: r("audit.listHeader.filteredCount")
                }, function() {
                    switch (t) {
                        case l.b:
                            return null;
                        case "error":
                            return a.a.createElement(i.b, {
                                className: "detail",
                                onClick: n
                            }, "error");
                        case 0:
                            return "".concat(t).concat(r("audit.mon.lbl.total"));
                        default:
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement(i.b, {
                                className: "detail",
                                onClick: n
                            }, t), r("audit.mon.lbl.total"))
                    }
                }())
            }
        },
        1990: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n(1728),
                i = n(15);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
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
            var c = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, i) {
                    function o(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function l(e) {
                        try {
                            c(r.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function c(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(o, l)
                    }
                    c((r = r.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = Object(i.e)().data.domainId,
                    n = o(Object(r.useState)(0), 2),
                    l = n[0],
                    u = n[1],
                    s = function(t) {
                        return c(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var r, i;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        return n.next = 2, a.g.getSyncStatus(e, t, {
                                            domainId: t
                                        });
                                    case 2:
                                        r = n.sent, i = r.data, u(i.count);
                                    case 5:
                                    case "end":
                                        return n.stop()
                                }
                            }), n)
                        })))
                    };
                return Object(r.useEffect)((function() {
                    s(t)
                }), []), {
                    activeCount: l,
                    loadActiveCount: s
                }
            }
        },
        1991: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n(140),
                i = n(1728),
                o = n(15),
                l = n(1755);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var s = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function o(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, l)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                m = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                d = function(e) {
                    return -1 === e || void 0 === e ? "error" : e >= l.c ? "99999+" : e
                };
            t.a = function(e, t) {
                var n = Object(o.e)().data,
                    u = n.domainId,
                    f = n.timezone,
                    p = c(Object(r.useState)(), 2),
                    b = p[0],
                    y = p[1],
                    v = function(t, n) {
                        return s(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                            var o, l, c;
                            return regeneratorRuntime.wrap((function(r) {
                                for (;;) switch (r.prev = r.next) {
                                    case 0:
                                        return o = {
                                            rules: t.rules.map((function(e) {
                                                return {
                                                    ruleNo: e.countId,
                                                    createdDate: a.DateTime.fromMillis(e.createdTime).toFormat("yyyyLLddHHmmss")
                                                }
                                            })),
                                            startDate: a.DateTime.local().minus({
                                                days: 179
                                            }).toFormat("yyyyLLdd"),
                                            endDate: a.DateTime.local().toFormat("yyyyLLdd"),
                                            timezone: f
                                        }, l = Object.assign({}, n.rl ? {
                                            rl: n.rl
                                        } : {}), r.next = 4, i.g.getRuleFilteredCount(e, n.domainId, o, l).then((function(e) {
                                            return e.data.result
                                        })).catch((function() {
                                            return {}
                                        }));
                                    case 4:
                                        c = r.sent, y(Object.assign(Object.assign({}, t), {
                                            rules: t.rules.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    filteredCount: d(c[e.countId])
                                                })
                                            }))
                                        }));
                                    case 6:
                                    case "end":
                                        return r.stop()
                                }
                            }), r)
                        })))
                    },
                    h = function(n) {
                        return s(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                            var a, o, c, u, s;
                            return regeneratorRuntime.wrap((function(r) {
                                for (;;) switch (r.prev = r.next) {
                                    case 0:
                                        return a = n.domainId, o = m(n, ["domainId"]), r.next = 3, i.g.getRules(e, a, o);
                                    case 3:
                                        return c = r.sent, u = c.data.items.map(t), s = {
                                            rules: u.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    domainId: a,
                                                    filteredCount: l.b
                                                })
                                            })),
                                            rulesTotal: c.data.totalCount,
                                            totalPages: c.data.totalPages
                                        }, y(s), r.abrupt("return", s);
                                    case 8:
                                    case "end":
                                        return r.stop()
                                }
                            }), r)
                        })))
                    },
                    g = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                            domainId: u
                        };
                        return s(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, h(e);
                                    case 2:
                                        return n = t.sent, t.next = 5, v(n, e);
                                    case 5:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    };
                return Object(r.useEffect)((function() {
                    g()
                }), []), {
                    data: b,
                    reloadData: g
                }
            }
        },
        1992: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return h
            }));
            var r = n(0),
                a = n.n(r),
                i = n(21),
                o = n.n(i),
                l = n(12),
                c = n.n(l),
                u = n(139),
                s = n(1713),
                m = n(1708),
                d = n(15),
                f = n(1726),
                p = n(1929),
                b = n(2008);

            function y(e) {
                return function(e) {
                    if (Array.isArray(e)) return v(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return v(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function h(e) {
                var t = e.detailOpened,
                    n = e.isFreePlan,
                    r = void 0 !== n && n,
                    i = e.onChangeDetailOpened,
                    l = e.children,
                    c = Object(s.e)().handleSubmit,
                    v = Object(d.e)().data,
                    h = v.isTenantTopManager,
                    E = v.tenantDomainList,
                    O = Object(p.c)().isMultiInstance,
                    w = Object(u.a)().t,
                    j = function() {
                        return i(!1)
                    },
                    N = O ? [] : [{
                        value: "",
                        label: w("audit.log.filter.tenantAll")
                    }],
                    S = h && [].concat(N, y(E.map((function(e) {
                        return {
                            value: e.domainId,
                            label: e.companyName
                        }
                    }))));
                return a.a.createElement("div", {
                    className: o()("tb_info_area", {
                        open_option: t
                    })
                }, a.a.createElement("div", {
                    className: "search"
                }, a.a.createElement("div", {
                    className: "task"
                }, h && a.a.createElement(s.a, {
                    type: b.a,
                    name: "domainId",
                    options: S
                }), a.a.createElement("div", {
                    className: "period"
                }, a.a.createElement("span", {
                    className: "input_date"
                }, a.a.createElement("label", {
                    htmlFor: "periodStartId",
                    className: "blind"
                }, w("audit.log.calendar.detail.CREATE_OR_MODIFY_SCHEDULE.startDateTime")), a.a.createElement(s.a, {
                    type: f.b,
                    id: "periodStartId",
                    name: "startDate",
                    readOnly: !0
                })), a.a.createElement("span", {
                    className: "hyphen"
                }, "-"), a.a.createElement("span", {
                    className: "input_date"
                }, a.a.createElement("label", {
                    htmlFor: "periodEndId",
                    className: "blind"
                }, w("audit.log.calendar.detail.CREATE_OR_MODIFY_SCHEDULE.endDateTime")), a.a.createElement(s.a, {
                    type: f.b,
                    id: "periodEndId",
                    name: "endDate",
                    readOnly: !0
                }))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: c
                }, w("audit.btn.search")), " ", r && a.a.createElement(m.b, null)), a.a.createElement("div", {
                    className: "task_sub"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_more_option",
                    onClick: function() {
                        return i(!t)
                    }
                }, w("audit.btn.detail"))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: j
                }, a.a.createElement("i", {
                    className: "blind"
                }, w("audit.lbl.pageBack")))), a.a.createElement("div", {
                    className: "search_option"
                }, a.a.createElement("ul", null, " ", h && a.a.createElement(g, {
                    label: w("audit.log.admin.detail.archive_issueManagement_find.domain")
                }, a.a.createElement(s.a, {
                    type: b.a,
                    name: "domainId",
                    options: S
                })), a.a.createElement(g, {
                    label: w("audit.lbl.range")
                }, a.a.createElement("div", {
                    className: "period"
                }, a.a.createElement(s.a, {
                    type: f.b,
                    name: "startDate",
                    readOnly: !0
                }), a.a.createElement("span", {
                    className: "hyphen"
                }, "-"), a.a.createElement(s.a, {
                    type: f.b,
                    name: "endDate",
                    readOnly: !0
                }))), l), a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: j
                }, w("audit.btn.close")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: c
                }, w("audit.btn.search")))))
            }

            function g(e) {
                var t = e.label,
                    n = e.children;
                return a.a.createElement("li", null, a.a.createElement("span", {
                    className: "item_label"
                }, t), n)
            }
            h.propTypes = {
                detailOpened: c.a.bool.isRequired,
                isFreePlan: c.a.bool,
                onChangeDetailOpened: c.a.func.isRequired,
                children: c.a.node
            }, h.DetailItem = g, g.propTypes = {
                label: c.a.string.isRequired,
                children: c.a.node.isRequired
            }
        },
        1997: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(142),
                o = n(15),
                l = n(37),
                c = n(21),
                u = n.n(c),
                s = n(12),
                m = n.n(s),
                d = n(139),
                f = n(143),
                p = n(6),
                b = n(84),
                y = n(1720),
                v = [y.f.LINE, y.f.EXTERNAL],
                h = function(e) {
                    return v.includes(e)
                };

            function g(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return E(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? E(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function E(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var O = p.a.MAIL_URL,
                w = p.a.MESSAGE_URL,
                j = "".concat(O, "/write/popup?srvid=audit&to="),
                N = "".concat(w, "/sendMessage?serviceId=works&initEmails=");

            function S(e) {
                var t = e.onClose,
                    n = e.userId,
                    i = e.email,
                    c = e.userType,
                    s = e.userDomainId,
                    m = e.elemRef,
                    p = Object(d.a)().t,
                    y = Object(b.b)(),
                    v = Object(o.e)().data.domainId,
                    E = g(Object(r.useState)(!0), 2),
                    O = E[0],
                    w = E[1],
                    S = g(Object(r.useState)(!0), 2),
                    _ = S[0],
                    I = S[1];
                Object(r.useEffect)((function() {
                    f.c.getServiceOn({
                        userId: n,
                        domainId: s || v
                    }).then((function(e) {
                        var t = e.data,
                            n = t.service,
                            r = t.isInternalMember;
                        c ? (w(!h(c) && n.includes("mail")), I(!h(c) && n.includes("message"))) : (w(!r || n.includes("mail")), I(!!r && n.includes("message")))
                    }))
                }), []);
                return a.a.createElement("div", {
                    ref: m,
                    className: "ly_context"
                }, a.a.createElement("ul", null, a.a.createElement("li", {
                    className: u()({
                        disabled: !O
                    })
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(l.a)((function() {
                        t(), y.open("".concat(j).concat(i), "mail", "width=913,height=650,resizable=yes,status=no,menubar=no")
                    }))
                }, p("audit.lib.contact_layer.sendMail"))), a.a.createElement("li", {
                    className: u()({
                        disabled: !_
                    })
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(l.a)((function() {
                        t(), y.open("".concat(N).concat(JSON.stringify([i || n])), "talk", "width=800,height=578,resizable=yes,status=no,menubar=no")
                    }))
                }, p("audit.lib.contact_layer.sendTalk")))))
            }

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return I(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? I(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            S.propTypes = {
                onClose: m.a.func.isRequired,
                userId: m.a.string.isRequired,
                email: m.a.string.isRequired,
                userType: m.a.string,
                userDomainId: m.a.string,
                elemRef: m.a.object
            };
            var T = function(e) {
                var t = e.children,
                    n = e.className,
                    r = void 0 === n ? "name" : n;
                return a.a.createElement("span", {
                    className: r
                }, t)
            };
            t.a = function(e) {
                var t = e.NameTag,
                    n = void 0 === t ? T : t,
                    c = e.nameTagProps,
                    u = void 0 === c ? {} : c,
                    s = e.name,
                    m = e.email,
                    d = e.userType,
                    f = e.userId,
                    p = e.userDomainId,
                    b = Object(o.e)().data,
                    y = b["WORKS-partnerAccess"],
                    v = b.instance,
                    h = b.domainId,
                    g = Object(o.e)().ui.view,
                    E = _(Object(r.useState)(!1), 2),
                    O = E[0],
                    w = E[1],
                    j = Object(r.useRef)(null),
                    N = Object(r.useRef)(null);
                return Object(i.e)([j, N], (function() {
                    w(!1)
                })), a.a.createElement(a.a.Fragment, null, s && a.a.createElement(n, Object.assign({}, u), s), g === o.d.SMALL || "Y" === y && "jp2" === v ? a.a.createElement("span", {
                    className: "email"
                }, m) : a.a.createElement("a", {
                    href: "#",
                    className: "email",
                    onClick: Object(l.a)((function() {
                        return w(!0)
                    })),
                    ref: j
                }, m), O && a.a.createElement(S, {
                    email: m,
                    elemRef: N,
                    onClose: function() {
                        return w(!1)
                    },
                    userType: d,
                    userId: f,
                    userDomainId: p || h
                }))
            }
        },
        2014: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return l
            }));
            var r = n(1720);

            function a(e) {
                return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function i(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != a(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != a(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == a(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var o = [r.f.BOT, r.f.LINE, r.f.GUEST, r.f.EXTERNAL_LINE_OA, r.f.EXTERNAL_MAIL],
                l = function(e) {
                    var t, n, r = "string" == typeof e.senderType ? "sender" : "receiver",
                        a = "".concat(r, "Type"),
                        l = "".concat(r, "Name"),
                        c = "".concat(r, "Email"),
                        u = "".concat(r, "Display");
                    return function(e) {
                        return !o.includes(e)
                    }(e[a]) ? (i(n = {}, l, e[l]), i(n, c, e[c]), n) : (i(t = {}, l, e[u]), i(t, c, ""), t)
                }
        },
        2088: function(e, t, n) {
            "use strict";
            var r = n(1708),
                a = {
                    message: {
                        type: r.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(r.e)({
                    freePlanInfo: a
                })
            }
        },
        2089: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(1691);
            t.a = [{
                label: a.a.createElement(i.a, null, (function(e) {
                    return e("audit.mon.lbl.manageRule")
                })),
                link: "/monitoring/message/rules"
            }, {
                label: a.a.createElement(i.a, null, (function(e) {
                    return e("audit.mon.lbl.monitoring")
                })),
                link: "/monitoring/message/logs"
            }]
        },
        2090: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(1691);
            t.a = function(e) {
                var t = e.receiverInfoList,
                    n = e.receiverCount;
                return e.hashKey ? n ? a.a.createElement(i.a, null, (function(e) {
                    return e("audit.lbl.count", {
                        n: n
                    })
                })) : a.a.createElement(i.a, null, (function(e) {
                    return e("audit.lbl.countBig", {
                        n: t.length
                    })
                })) : a.a.createElement(i.a, null, (function(e) {
                    return e("audit.lbl.count", {
                        n: n || t.length
                    })
                }))
            }
        },
        2100: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return h
            }));
            var r = n(0),
                a = n.n(r),
                i = n(85),
                o = n.n(i),
                l = n(12),
                c = n.n(l),
                u = n(139),
                s = n(1692),
                m = n(143),
                d = n(215),
                f = n(1694),
                p = n(1717);

            function b(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }
            var y = n(6).a.AUDIT_URL,
                v = "".concat(y, "/audit/watch/monitoring/api/message/receiverInfoList");

            function h(e) {
                var t = e.receiverInfo,
                    n = e.onClickCloseButton,
                    r = Object(u.a)().t,
                    i = t.receiverInfoList,
                    l = t.hashKey,
                    c = t.senderId,
                    y = t.domainId,
                    h = t.rl,
                    g = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.b.checkSessionId();
                                    case 2:
                                        Object(p.a)({
                                            url: v,
                                            method: "get",
                                            isPublic: !1,
                                            headers: {
                                                accept: "application/vnd.ms-excel,text/csv;"
                                            },
                                            responseType: "blob",
                                            params: {
                                                hashKey: l,
                                                senderId: c,
                                                domainId: y,
                                                rl: h
                                            },
                                            paramsSerializer: function(e) {
                                                return o.a.stringify(e)
                                            }
                                        });
                                    case 3:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var i = e.apply(t, n);

                                function o(e) {
                                    b(i, r, a, o, l, "next", e)
                                }

                                function l(e) {
                                    b(i, r, a, o, l, "throw", e)
                                }
                                o(void 0)
                            }))
                        });
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }();
                return null != i && i.length ? a.a.createElement(f.a, null, a.a.createElement(d.a, {
                    className: "ly_common ly_receiver_list ly_page ly_fadein"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, r("common.receiverList.title")), "" !== l && a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: g
                }, r("common.receiverList.downloadAll"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "cont"
                }, a.a.createElement("div", {
                    className: "tb_info"
                }, a.a.createElement("span", {
                    className: "txt"
                }, a.a.createElement(s.a, {
                    i18nKey: "common.receiverList.totalCount",
                    values: {
                        N: function(e) {
                            var t = e.hashKey,
                                n = e.receiverCount,
                                a = e.receiverInfoList;
                            return t && !n ? r("audit.lbl.countBig", {
                                n: a.length
                            }) : n || a.length
                        }(t)
                    },
                    components: [a.a.createElement("em", {
                        key: "totalCount"
                    })]
                })))), a.a.createElement("div", {
                    className: "lw_table tb_cols_line"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, r("common.receiverList.name")), a.a.createElement("div", {
                    className: "lw_th id"
                }, r("common.receiverList.id"))), a.a.createElement("div", {
                    className: "tbody"
                }, i.map((function(e) {
                    return a.a.createElement("div", {
                        key: e.receiverId,
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("span", {
                        className: "name"
                    }, e.receiverName)), a.a.createElement("div", {
                        className: "lw_td id"
                    }, e.receiverEmail))
                }))))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: n
                }, r("audit.btn.close")))) : null
            }
            h.propTypes = {
                receiverInfo: c.a.shape({
                    receiverInfoList: c.a.array,
                    hashKey: c.a.string,
                    senderId: c.a.string,
                    domainId: c.a.string,
                    rl: c.a.string
                }),
                onClickCloseButton: c.a.func
            }
        },
        2167: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "logToItem", (function() {
                return q
            })), n.d(t, "default", (function() {
                return G
            }));
            var r = n(0),
                a = n.n(r),
                i = n(214),
                o = n(21),
                l = n.n(o),
                c = n(10),
                u = n(2262),
                s = n.n(u),
                m = n(45),
                d = n(139),
                f = n(143),
                p = n(1699),
                b = n(1694),
                y = n(1715),
                v = n(1717),
                h = n(6),
                g = n(1713),
                E = n(1711),
                O = n(1693),
                w = n(1726),
                j = n(2014),
                N = n(37),
                S = n(1997),
                _ = n(2090),
                I = n(1745),
                T = n(1992),
                k = n(1929),
                A = n(2088),
                C = n(2100),
                x = n(2089);

            function R(e) {
                return (R = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function D(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function P(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            D(i, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            D(i, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function M(e) {
                return function(e) {
                    if (Array.isArray(e)) return K(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || B(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function F(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? L(Object(n), !0).forEach((function(t) {
                        U(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : L(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function U(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != R(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != R(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == R(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function H(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || B(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, t) {
                if (e) {
                    if ("string" == typeof e) return K(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? K(e, t) : void 0
                }
            }

            function K(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var V = h.a.AUDIT_URL,
                Y = "".concat(V, "/audit/watch/monitoring/api/message/down"),
                q = function(e) {
                    var t = H(e.receiverInfoList, 1)[0];
                    return F(F(F(F({}, e), Object(j.a)(e)), t), {}, {
                        receiverInfoList: e.receiverInfoList.map((function(e) {
                            return F(F({}, e), Object(j.a)(e))
                        }))
                    }, Object(j.a)(t))
                },
                $ = {
                    date: c.a.t("audit.mon.layer.detail.date"),
                    from: c.a.t("audit.log.admin.detail.audit_management_logs_message.sender"),
                    rcpto: c.a.t("audit.log.admin.detail.audit_management_logs_message.receiver"),
                    roodId: c.a.t("audit.mon.layer.detail.roomId"),
                    message: c.a.t("audit.mon.layer.detail.message"),
                    fileOrigin: c.a.t("audit.mon.layer.detail.file")
                },
                z = function(e) {
                    return {
                        date: e.date,
                        from: a.a.createElement(a.a.Fragment, null, e.senderName, " ", e.senderEmail && a.a.createElement("span", {
                            className: "email"
                        }, e.senderEmail)),
                        rcpto: function(t) {
                            return e.receiverInfoList.length <= 1 ? a.a.createElement(a.a.Fragment, null, e.receiverName, " ", e.receiverEmail && a.a.createElement("span", {
                                className: "email"
                            }, e.receiverEmail)) : a.a.createElement(a.a.Fragment, null, Object(_.a)(e), " ", a.a.createElement("a", {
                                href: "#",
                                className: "link",
                                onClick: function(n) {
                                    n.preventDefault(), t(F({}, e))
                                }
                            }, c.a.t("audit.mon.lbl.detail")))
                        },
                        roodId: e.roomId,
                        message: e.message,
                        fileOrigin: e.attachFilePath && function(t) {
                            return a.a.createElement("a", {
                                href: "#",
                                className: "link",
                                onClick: function(n) {
                                    n.preventDefault(), t({
                                        fileName: e.attachFileName,
                                        filePath: e.attachFilePath,
                                        rl: e.rl,
                                        domainId: e.domainId,
                                        ruleNo: e.ruleId
                                    })
                                }
                            }, e.attachFileName)
                        }
                    }
                };

            function G() {
                return a.a.createElement(y.c, null, a.a.createElement(k.b, {
                    monitorType: "message",
                    logToItem: q,
                    logToDetailItem: z
                }, a.a.createElement(W, null)))
            }

            function W() {
                var e, t, n, o = Object(d.a)().t,
                    c = Object(E.f)(),
                    u = Object(A.a)().isFreePlan,
                    y = Object(k.c)(),
                    h = y.data,
                    j = y.handleSubmitSearchForm,
                    R = y.initialQueryParams,
                    D = y.searchDetailOpened,
                    L = y.handleChangeSearchDetailOpened,
                    U = y.openedListItemDetail,
                    B = y.handleClickListItemEventTarget,
                    K = y.handleClickListItemDetailClose,
                    V = y.validateLogSearchForm,
                    q = y.handleErrorLogSearchForm,
                    z = y.openMonitoringReport,
                    G = y.handleLogDownload,
                    W = y.handleRuleClick,
                    X = y.isSmallView,
                    J = y.currentPageIndex,
                    Q = H(Object(r.useState)({}), 2),
                    Z = Q[0],
                    ee = Q[1],
                    te = null !== (e = null === (t = c.find((function(e) {
                        return e.id === E.a.MONITORING_MESSAGE
                    }))) || void 0 === t ? void 0 : t.name) && void 0 !== e ? e : "",
                    ne = Object(r.useRef)();
                Object(r.useEffect)((function() {
                    X ? window.scrollTo(0, 0) : ne.current && (ne.current.scrollTop = 0)
                }), [J]);
                var re = function(e, t) {
                    switch (e) {
                        case "fileOrigin":
                            return t((function(e) {
                                return function(e) {
                                    Object(v.a)({
                                        url: Y,
                                        method: "get",
                                        responseType: "blob",
                                        params: e,
                                        isMobile: m.isMobile,
                                        paramsSerializer: function(e) {
                                            return s.a.stringify(e)
                                        }
                                    })
                                }(e)
                            }));
                        case "rcpto":
                            return t((function(e) {
                                return ee(e)
                            }));
                        default:
                            return t
                    }
                };
                return a.a.createElement(O.c, {
                    breadcrumbs: [{
                        label: o("audit.mon.outLog.contHeader.title")
                    }],
                    banners: M(u("message") ? [p.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(O.b, {
                    className: l()("monitoring", "fix_layout", {
                        ui_freeplus: u("message")
                    }),
                    headless: D,
                    title: te,
                    guide: "/adm-mtrms-qm",
                    warnningRibbon: o("audit.policy.guidemessage"),
                    tabs: x.a,
                    task: !u("message") && a.a.createElement(a.a.Fragment, null, !X && a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: z
                    }, o("audit.mon.btn.openReport")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onMouseDown: G,
                        disabled: !(h && h.logItems.length > 0)
                    }, o("audit.btn.downloadLogs")))
                }, a.a.createElement("div", {
                    className: "tb_wrap"
                }, a.a.createElement(g.b, {
                    initialValues: R,
                    validate: V,
                    onError: q,
                    onSubmit: j
                }, a.a.createElement(T.a, {
                    detailOpened: D,
                    isFreePlan: u("message"),
                    onChangeDetailOpened: L
                }, a.a.createElement(T.a.DetailItem, {
                    label: o("audit.listHeader.policyId")
                }, a.a.createElement(g.a, {
                    type: I.h,
                    name: "ruleNo",
                    initialValue: ""
                })), a.a.createElement(T.a.DetailItem, {
                    label: o("audit.log.admin.detail.audit_management_logs_message.sender")
                }, a.a.createElement(g.a, {
                    type: I.i,
                    name: "sender",
                    initialValue: ""
                })), a.a.createElement(T.a.DetailItem, {
                    label: o("audit.log.admin.detail.audit_monitoring_logs.email")
                }, a.a.createElement(g.a, {
                    type: I.i,
                    name: "receiver",
                    initialValue: ""
                })))), a.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_mail"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th cont"
                }, o("audit.listHeader.message")), a.a.createElement("div", {
                    className: "lw_th id"
                }, o("audit.listHeader.policyId")), a.a.createElement("div", {
                    className: "lw_th date"
                }, o("audit.listHeader.date")), a.a.createElement("div", {
                    className: "lw_th sender"
                }, o("audit.listHeader.sender")), a.a.createElement("div", {
                    className: "lw_th receiver"
                }, o("audit.listHeader.receiver")), a.a.createElement("div", {
                    className: "lw_th msg_id"
                }, o("audit.listHeader.roomId")))), h && 0 === h.logItems.length && a.a.createElement(i.h, {
                    icon: "search",
                    desc: o("mmbr.list.emptytxt.search")
                }), (null == h || null === (n = h.logItems) || void 0 === n ? void 0 : n.length) > 0 && a.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: ne
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols tb_mail"
                }, h.logItems.map((function(e) {
                    return a.a.createElement("div", {
                        key: e.id,
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_td cont"
                    }, a.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(N.a)(B(e.id))
                    }, a.a.createElement("span", null, e.message))), a.a.createElement("div", {
                        className: "lw_td id",
                        title: o("audit.listHeader.policyId")
                    }, a.a.createElement("a", {
                        href: "#",
                        className: "rule",
                        onClick: Object(N.a)((function() {
                            return W(e.ruleId, e.domainId, 1e3)
                        }))
                    }, e.ruleId)), a.a.createElement("div", {
                        className: "lw_td date",
                        title: o("audit.listHeader.date")
                    }, a.a.createElement(w.a, {
                        date: e.date
                    })), a.a.createElement("div", {
                        className: "lw_td sender",
                        title: o("audit.mon.layer.form.sender")
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("span", {
                        className: "name"
                    }, e.senderName), a.a.createElement("span", {
                        className: "email"
                    }, e.senderEmail))), a.a.createElement("div", {
                        className: "lw_td receiver"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, 1 === e.receiverInfoList.length && a.a.createElement(S.a, {
                        name: e.receiverName,
                        email: e.receiverEmail,
                        userId: e.receiverId,
                        userType: e.receiverType
                    }), e.receiverInfoList.length > 1 && a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                        className: "name"
                    }, Object(_.a)(e)), a.a.createElement("a", {
                        href: "#",
                        className: "detail",
                        onClick: Object(N.a)(P(regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, f.b.checkSessionId();
                                    case 2:
                                        ee(F({}, e));
                                    case 3:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        }))))
                    }, o("audit.mon.lbl.detail"))))), a.a.createElement("div", {
                        className: "lw_td msg_id"
                    }, e.roomId))
                }))))), a.a.createElement(k.a, null)), U && a.a.createElement(b.a, null, a.a.createElement("div", {
                    className: "ly_common ly_page ly_info_detail"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, o("audit.mon.layer.detail.lyrtit")), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("dl", {
                    className: "info_list"
                }, Object.entries(U).map((function(e) {
                    var t = H(e, 2),
                        n = t[0],
                        i = t[1];
                    return i ? a.a.createElement(r.Fragment, {
                        key: n
                    }, a.a.createElement("dt", null, $[n]), a.a.createElement("dd", null, re(n, i))) : null
                })))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: K
                }, o("audit.btn.close")))), a.a.createElement(C.a, {
                    receiverInfo: Z,
                    onClickCloseButton: function() {
                        return ee({})
                    }
                }))
            }
        },
        2263: function(e, t) {},
        2607: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                i = n(214),
                o = n(21),
                l = n.n(o),
                c = n(7),
                u = n.n(c),
                s = n(139),
                m = n(143),
                d = n(1728),
                f = n(1699),
                p = n(1715),
                b = n(44),
                y = n(15),
                v = n(1711),
                h = n(1693),
                g = n(1727),
                E = n(1750),
                O = n(1759),
                w = n(37),
                j = n(1780),
                N = n(1988),
                S = n(1989),
                _ = n(1755),
                I = n(1943),
                T = n(1745),
                k = n(1990),
                A = n(2088),
                C = n(1991),
                x = n(2089),
                R = n(140),
                D = n(45),
                P = n(1694),
                M = n(1717),
                L = n(6),
                F = n(2090),
                U = n(2100),
                H = n(2167);

            function B(e) {
                return (B = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function K(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function V(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? K(Object(n), !0).forEach((function(t) {
                        Y(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : K(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Y(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != B(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != B(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == B(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function q(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function $(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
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
            var G = L.a.AUDIT_URL,
                W = "".concat(G, "/audit/watch/monitoring/api/message/down");

            function X() {
                var e = Object(y.e)().data.tenantId,
                    t = Object(h.g)(),
                    n = t.params.ruleId,
                    i = t.state,
                    o = i.title,
                    l = i.filteredCount,
                    c = i.createdTime,
                    u = i.targetTenantId,
                    m = i.domainId,
                    f = i.rangeName,
                    p = Object(s.a)().t,
                    b = new Date,
                    v = $(Object(r.useState)({}), 2),
                    g = v[0],
                    E = v[1],
                    O = $(Object(r.useState)(0), 2),
                    N = O[0],
                    S = O[1],
                    _ = $(Object(r.useState)(null), 2),
                    I = _[0],
                    T = _[1],
                    k = $(Object(r.useState)({
                        rangeName: f,
                        ruleNo: "".concat(n),
                        domainId: m,
                        tenantId: u > 0 ? u : e,
                        startDate: R.DateTime.max(R.DateTime.local().minus({
                            days: 179
                        }), R.DateTime.fromMillis(c)).toFormat("yyyyMMddHHmmss"),
                        endDate: R.DateTime.fromMillis(b.getTime()).toFormat("yyyyMMdd")
                    }), 2),
                    A = k[0],
                    C = k[1],
                    x = $(Object(r.useState)(null), 2),
                    L = x[0],
                    B = x[1],
                    K = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var n, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, d.g.getLogs("message", V(V({}, t), {}, {
                                            convert: "Y"
                                        }));
                                    case 3:
                                        n = e.sent, r = {
                                            firstKey: n.data.firstKey,
                                            lastKey: n.data.lastKey,
                                            isFirstPage: n.data.isFirstPage,
                                            isLastPage: n.data.isLastPage,
                                            firstTimestamp: n.data.firstTimestamp,
                                            lastTimestamp: n.data.lastTimestamp,
                                            items: n.data.data.map(H.logToItem)
                                        }, B(r), e.next = 11;
                                        break;
                                    case 8:
                                        return e.prev = 8, e.t0 = e.catch(0), e.abrupt("return");
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 8]
                            ])
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var i = e.apply(t, n);

                                function o(e) {
                                    q(i, r, a, o, l, "next", e)
                                }

                                function l(e) {
                                    q(i, r, a, o, l, "throw", e)
                                }
                                o(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }();
                Object(r.useEffect)((function() {
                    null !== L && (K(A).then((function() {
                        var e = A.backward;
                        S(e ? N - 1 : N + 1)
                    })), Y.current.scrollTop = 0)
                }), [A]), Object(r.useEffect)((function() {
                    K(A)
                }), []);
                var Y = Object(r.createRef)();
                return a.a.createElement(h.d, {
                    className: "monitoring fix_layout",
                    title: p("audit.mon.layer.filtered.lyrtit")
                }, a.a.createElement("div", {
                    className: "tb_wrap"
                }, a.a.createElement("div", {
                    className: "tb_info_area"
                }, a.a.createElement("div", {
                    className: "search"
                }, a.a.createElement("div", {
                    className: "task"
                }, a.a.createElement("p", {
                    className: "info"
                }, a.a.createElement("span", {
                    className: "tit"
                }, p("audit.listHeader.policyId")), a.a.createElement("em", null, n)), a.a.createElement("p", {
                    className: "info"
                }, a.a.createElement("span", {
                    className: "tit"
                }, p("audit.listHeader.policyTitle")), a.a.createElement("em", null, o))), a.a.createElement("div", {
                    className: "task_sub"
                }, a.a.createElement("p", {
                    className: "txt"
                }, p("audit.lbl.all"), " ", a.a.createElement("em", null, l))))), a.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_filtered"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th cont"
                }, p("audit.listHeader.message")), a.a.createElement("div", {
                    className: "lw_th date"
                }, p("audit.listHeader.date")), a.a.createElement("div", {
                    className: "lw_th sender"
                }, p("audit.listHeader.sender")), a.a.createElement("div", {
                    className: "lw_th receiver"
                }, p("audit.listHeader.receiver")), a.a.createElement("div", {
                    className: "lw_th msg_id"
                }, p("audit.listHeader.roomId")))), L && 0 === L.items.length && a.a.createElement("div", {
                    className: "list_empty"
                }, a.a.createElement("i", {
                    className: "ico_empty_search"
                }), a.a.createElement("p", null, p("audit.list.no_sync"))), (null == L ? void 0 : L.items.length) > 0 && a.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: Y
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols tb_filtered"
                }, L.items.map((function(e, t) {
                    return a.a.createElement("div", {
                        key: t,
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_td cont"
                    }, a.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(w.a)((function() {
                            return T(e)
                        }))
                    }, a.a.createElement("span", null, e.message))), a.a.createElement("div", {
                        className: "lw_td date"
                    }, a.a.createElement(j.a, {
                        dateTime: e.date
                    })), a.a.createElement("div", {
                        className: "lw_td sender"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("span", {
                        className: "name"
                    }, e.senderName), e.senderEmail && a.a.createElement("p", {
                        className: "email"
                    }, e.senderEmail))), a.a.createElement("div", {
                        className: "lw_td receiver"
                    }, 1 === e.receiverInfoList.length && a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("span", {
                        className: "name"
                    }, e.receiverName), e.receiverEmail && a.a.createElement("p", {
                        className: "email"
                    }, e.receiverEmail)), e.receiverInfoList.length > 1 && a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("span", {
                        className: "name"
                    }, Object(F.a)(e)), a.a.createElement("a", {
                        href: "#",
                        className: "detail",
                        onClick: Object(w.a)((function() {
                            return E(V({}, e))
                        }))
                    }, p("audit.mon.lbl.detail")))), a.a.createElement("div", {
                        className: "lw_td msg_id"
                    }, e.roomId))
                }))))), L && a.a.createElement("div", {
                    className: "text_pagination"
                }, N > 0 && a.a.createElement("a", {
                    href: "#",
                    className: "page_prev ico_prev",
                    onClick: Object(w.a)((function() {
                        return C(V(V({}, A), {}, {
                            backward: !0,
                            key: L.firstKey,
                            timestamp: L.firstTimestamp
                        }))
                    }))
                }, p("audit.list.prev")), !1 === L.isLastPage && a.a.createElement("a", {
                    href: "#",
                    className: "page_next ico_next",
                    onClick: Object(w.a)((function() {
                        return C(V(V({}, A), {}, {
                            backward: !1,
                            key: L.lastKey,
                            timestamp: L.lastTimestamp
                        }))
                    }))
                }, p("audit.list.next"))), a.a.createElement(U.a, {
                    receiverInfo: g,
                    onClickCloseButton: function() {
                        return E({})
                    }
                }), !!I && a.a.createElement(P.a, null, a.a.createElement("div", {
                    className: "ly_common ly_page ly_info_detail"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, p("audit.mon.layer.detail.lyrtit")), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("dl", {
                    className: "info_list"
                }, a.a.createElement("dt", null, p("audit.mon.layer.detail.date")), a.a.createElement("dd", null, I.date), a.a.createElement("dt", null, p("audit.log.admin.detail.audit_management_logs_message.sender")), a.a.createElement("dd", null, I.senderName, " ", I.senderEmail && a.a.createElement("span", {
                    className: "email"
                }, I.senderEmail)), a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", null, p("audit.log.admin.detail.audit_management_logs_message.receiver")), a.a.createElement("dd", null, 0 === I.receiverInfoList.length && "-", 1 === I.receiverInfoList.length && a.a.createElement(a.a.Fragment, null, I.receiverName, " ", I.receiverEmail && a.a.createElement("span", {
                    className: "email"
                }, I.receiverEmail)), I.receiverInfoList.length > 1 && a.a.createElement(a.a.Fragment, null, Object(F.a)(I), " ", a.a.createElement("a", {
                    href: "#",
                    className: "link",
                    onClick: Object(w.a)((function() {
                        E(V({}, I))
                    }))
                }, p("audit.mon.lbl.detail"))))), a.a.createElement("dt", null, p("audit.mon.layer.detail.roomId")), a.a.createElement("dd", null, I.roomId), a.a.createElement("dt", null, p("audit.mon.layer.detail.message")), a.a.createElement("dd", null, I.message), "" !== I.attachFileName && a.a.createElement(a.a.Fragment, null, a.a.createElement("dt", null, p("audit.mon.layer.detail.file")), a.a.createElement("dd", null, a.a.createElement("a", {
                    href: "#",
                    className: "link",
                    onClick: Object(w.a)((function() {
                        return e = I.attachFileName, t = I.attachFilePath, void Object(M.a)({
                            url: W,
                            method: "get",
                            isMobile: D.isMobile,
                            params: {
                                fileName: e,
                                filePath: t,
                                ruleNo: n
                            }
                        });
                        var e, t
                    }))
                }, I.attachFileName))))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        return T(null)
                    }
                }, p("audit.btn.close")))))
            }
            var J = n(12),
                Q = n.n(J),
                Z = n(31),
                ee = n(1698),
                te = n(2193),
                ne = n(1703),
                re = "patternSender",
                ae = "patternReceiver",
                ie = "actionNotiMessage";

            function oe(e) {
                return (oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function le(e) {
                return function(e) {
                    if (Array.isArray(e)) return ce(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ce(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ce(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ce(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function ue(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function se(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ue(Object(n), !0).forEach((function(t) {
                        me(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ue(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function me(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != oe(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != oe(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == oe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var de = function(e) {
                return e.includes(":") ? e.split(":")[0] : e
            };

            function fe(e) {
                var t, n = e.contactLayerType,
                    r = e.data,
                    i = e.setData,
                    o = e.readOnly,
                    l = Object(s.a)().t,
                    c = n === ie ? 5 : 50,
                    u = "".concat(n, "Use"),
                    m = Object(ne.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: m.close
                        }, l("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                m.close();
                                var t = e.selectedItems.map((function(e) {
                                        var t = e.accountId,
                                            n = e.domainId,
                                            r = e.id;
                                        return "".concat(t, ":").concat(r, ":").concat(n)
                                    })),
                                    a = t.find((function(e) {
                                        return r[n].includes(e)
                                    }));
                                a ? Object(b.c)({
                                    type: "alert",
                                    title: l("audit.label.duplicatedAddress", {
                                        n: de(a)
                                    }),
                                    onConfirm: b.c.close
                                }) : i(se(se({}, r), {}, me({}, n, [].concat(le(r[n]), le(t)))))
                            }
                        }, l("common.confirm")))
                    }), {
                        max: c - r[n].length
                    });
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    name: "",
                    id: n,
                    checked: r[u],
                    onChange: function() {
                        return i(se(se({}, r), {}, me({}, u, !r[u])))
                    },
                    disabled: o
                }), a.a.createElement("label", {
                    htmlFor: n
                }, l("audit.mon.layer.form.config"))), r[u] && a.a.createElement("div", {
                    className: "settings"
                }, a.a.createElement("div", {
                    className: "srch_member"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_contact",
                    onClick: function() {
                        if (r[n].length >= c) return Object(b.c)({
                            type: "alert",
                            title: l("audit.lbl.contact.addressLimit", {
                                maxLength: c
                            }),
                            onConfirm: b.c.close
                        });
                        m.open()
                    },
                    disabled: o
                }, l("audit.btn.contact")), a.a.createElement("ul", {
                    className: "member_list results"
                }, null === (t = r[n]) || void 0 === t ? void 0 : t.map((function(e) {
                    return a.a.createElement("li", {
                        key: e,
                        className: "has_txt"
                    }, a.a.createElement("div", {
                        className: "infor"
                    }, a.a.createElement("div", {
                        className: "txt"
                    }, a.a.createElement("span", {
                        className: "email"
                    }, de(e)))), a.a.createElement("button", {
                        className: "remove",
                        onClick: function() {
                            return t = e, void i(se(se({}, r), {}, me({}, n, r[n].filter((function(e) {
                                return e !== t
                            })))));
                            var t
                        },
                        disabled: o
                    }, a.a.createElement("i", null, l("audit.mon.layer.form.accessibility.unselectMmbr"))))
                }))), r[n].length > 0 && a.a.createElement("button", {
                    type: "button",
                    className: "btn_all_del",
                    onClick: function() {
                        return i(se(se({}, r), {}, me({}, n, [])))
                    },
                    disabled: o
                }, l("audit.btn.deleteAll")))))
            }
            fe.propTypes = {
                contactLayerType: Q.a.string,
                data: Q.a.object,
                setData: Q.a.func,
                readOnly: Q.a.bool
            };
            var pe = fe,
                be = n(215),
                ye = n(1719);

            function ve() {
                return (ve = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function he(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ge(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ge(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ge(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Ee = ["DOMAIN_USER"];

            function Oe(e) {
                var t = e.handleClickItem,
                    n = e.pageDisabled,
                    i = Object(s.a)().t,
                    o = he(Object(r.useState)(!1), 2),
                    c = o[0],
                    u = o[1],
                    m = Object(r.useRef)(null),
                    d = Object(ye.k)({
                        kinds: Ee
                    }),
                    f = d.searchedContacts,
                    p = d.searchContacts,
                    b = d.setSearchedContacts,
                    y = Object(ye.i)(f),
                    v = y.scrollRef,
                    h = y.focusedItem,
                    g = y.focusedItemIndex,
                    E = y.resetFocusItem,
                    O = y.focusNextItem,
                    w = y.focusPrevItem,
                    j = function(e) {
                        var n = e.accountId;
                        t(n), m.current.value = "", u(!1)
                    };
                return a.a.createElement("div", {
                    className: l()("task", {
                        is_typing: c
                    })
                }, a.a.createElement("input", {
                    type: "text",
                    ref: m,
                    onInput: function(e) {
                        var t = e.target;
                        t.value.trim() ? (p(t.value.trim()), u(!0)) : u(!1), E()
                    },
                    onKeyDown: function(e) {
                        if (f.length) switch (e.keyCode) {
                            case ye.d.UP:
                                w();
                                break;
                            case ye.d.DOWN:
                                O();
                                break;
                            case ye.d.ENTER:
                                j(h), E()
                        }
                    },
                    placeholder: i("audit.monitoring.mail.rules.form.mailAddr"),
                    disabled: n
                }), a.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        var e = m.current.value;
                        t(e), m.current.value = "", u(!1)
                    },
                    disabled: n
                }, i("audit.btn.addEmail")), a.a.createElement(be.a, {
                    className: "",
                    onBlur: function() {
                        u(!1), b([])
                    }
                }, (null == f ? void 0 : f.length) > 0 && a.a.createElement("ul", {
                    className: "member_list",
                    ref: v
                }, null == f ? void 0 : f.map((function(e, t) {
                    return a.a.createElement(ye.b, ve({
                        key: e.accountId
                    }, e, {
                        focus: t === g,
                        onMouseDown: function() {
                            return j(e)
                        }
                    }))
                })))))
            }
            Oe.propTypes = {
                handleClickItem: Q.a.func,
                pageDisabled: Q.a.bool
            };
            var we = Oe,
                je = n(142);

            function Ne(e) {
                return (Ne = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Se(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function _e(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Se(Object(n), !0).forEach((function(t) {
                        Ie(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Se(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Ie(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ne(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Ne(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ne(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Te(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ke(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ke(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ke(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function Ae(e) {
                var t = e.children,
                    n = Object(s.a)().t,
                    i = Te(Object(r.useState)(!1), 2),
                    o = i[0],
                    c = i[1],
                    u = Object(r.useRef)(null),
                    m = Object(je.d)((function(e) {
                        var t = e.target;
                        u.current.contains(t) || c(!1)
                    }));
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("a", {
                    ref: u,
                    href: "#",
                    className: l()("ico_help", {
                        on: o
                    }),
                    onClick: function(e) {
                        e.preventDefault(), c(!0)
                    }
                }, n("common.help")), o && a.a.createElement("div", {
                    ref: m,
                    className: "ly_tooltip",
                    style: _e({}, {
                        left: Math.floor(u.current.offsetLeft) - 31,
                        top: u.current.offsetTop + 17 + 10
                    })
                }, a.a.createElement("p", {
                    className: "msg"
                }, t), a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        c(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, n("common.tooltip.close")))))
            }

            function Ce(e) {
                return (Ce = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function xe(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function Re(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? xe(Object(n), !0).forEach((function(t) {
                        De(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xe(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function De(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ce(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Ce(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ce(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            Ae.propTypes = {
                children: Q.a.node.isRequired
            };
            var Pe = {
                    title: "",
                    actionType: "NEW",
                    targetDomainIds: [],
                    rangeType: "",
                    patternSender: [],
                    patternReceiver: [],
                    patternAttach: !1,
                    patternBotType: "E",
                    patternContentsType: "C",
                    patternContentsKeyword: "",
                    actionNotiMail: [],
                    actionNotiMessage: [],
                    actionNotiTermSec: "3600",
                    actionExternalSend: !0,
                    actionInternalSend: !!L.e,
                    patternSenderUse: !1,
                    patternReceiverUse: !1,
                    actionNotiMessageUse: !1,
                    actionNotiMailUse: !1,
                    patternContentsTypeUse: !1
                },
                Me = function(e) {
                    return "" === e ? [] : e.split(",")
                },
                Le = function(e) {
                    return Re(Re({}, e), {}, {
                        targetDomainIds: e.targetDomainIds,
                        patternSender: Me(e.patternSender),
                        patternReceiver: Me(e.patternReceiver),
                        patternAttach: "Y" === e.patternAttach,
                        actionExternalSend: "E" === e.rangeType || "A" === e.rangeType,
                        actionInternalSend: "I" === e.rangeType || "A" === e.rangeType,
                        actionNotiTermSec: "" + e.actionNotiTermSec,
                        actionNotiMail: Me(e.actionNotiMail),
                        actionNotiMessage: Me(e.actionNotiMessage),
                        patternSenderUse: "" !== e.patternSender,
                        patternReceiverUse: "" !== e.patternReceiver,
                        actionNotiMessageUse: "" !== e.actionNotiMessage,
                        actionNotiMailUse: "" !== e.actionNotiMail,
                        patternContentsTypeUse: "D" !== e.patternContentsType,
                        patternContentsType: "D" === e.patternContentsType ? "C" : e.patternContentsType,
                        patternContentsKeyword: e.patternContentsKeyword,
                        isTenantRule: !!e.targetTenantId
                    })
                },
                Fe = function(e) {
                    return {
                        title: e.title,
                        targetDomainIds: e.targetDomainIds.map((function(e) {
                            return parseInt(e)
                        })),
                        rangeType: e.actionExternalSend ? e.actionInternalSend ? "A" : "E" : e.actionInternalSend ? "I" : "",
                        patternSender: e.patternSenderUse ? e.patternSender.join(",") : "",
                        patternReceiver: e.patternReceiverUse ? e.patternReceiver.join(",") : "",
                        patternAttach: e.patternAttach ? "Y" : "N",
                        patternBotType: e.patternBotType,
                        patternContentsType: e.patternContentsTypeUse ? e.patternContentsType : "D",
                        patternContentsKeyword: e.patternContentsTypeUse ? e.patternContentsKeyword : "",
                        actionNotiMail: e.actionNotiMailUse ? e.actionNotiMail.join(",") : "",
                        actionNotiMessage: e.actionNotiMessageUse ? e.actionNotiMessage.join(",") : "",
                        actionNotiTermSec: e.actionNotiTermSec
                    }
                };

            function Ue(e) {
                return (Ue = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function He(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ge(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ze(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Be(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function Ke(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            Be(i, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            Be(i, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function Ve(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function Ye(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ve(Object(n), !0).forEach((function(t) {
                        qe(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ve(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function qe(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ue(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Ue(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ue(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function $e(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || ze(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ze(e, t) {
                if (e) {
                    if ("string" == typeof e) return Ge(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ge(e, t) : void 0
                }
            }

            function Ge(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var We = function(e) {
                    var t = e.patternSender,
                        n = e.patternSenderUse,
                        r = e.patternReceiver,
                        a = e.patternReceiverUse,
                        i = e.patternContentsTypeUse,
                        o = e.patternContentsKeyword,
                        l = e.patternAttach;
                    return (!n || 0 !== t.length) && ((!a || 0 !== r.length) && (!(i && !o) && (n && t.length > 0 || a && r.length > 0 || i && o || l)))
                },
                Xe = function(e) {
                    var t = e.actionNotiMailUse,
                        n = e.actionNotiMail,
                        r = e.actionNotiMessageUse,
                        a = e.actionNotiMessage;
                    return (!t || 0 !== n.length) && (!r || 0 !== a.length)
                };

            function Je(e) {
                var t = e.onSave,
                    n = void 0 === t ? u.a.noop : t,
                    i = Object(s.a)().t,
                    o = Object(Z.h)(),
                    c = Object(y.e)().data,
                    m = c.tenantDomainList,
                    f = c.isTenantTopManager,
                    p = c.domainId,
                    v = Object(h.g)(),
                    g = v.params,
                    E = g.newOrRuleId,
                    w = g.domainId,
                    j = g.logTimestamp,
                    N = v.goToBack,
                    S = "new" === E ? "NEW" : "EDIT",
                    _ = w || p,
                    I = "new" !== E && j > 0 || !f && 0 === E.indexOf("T"),
                    T = Object(r.useRef)(C),
                    k = Object(r.useRef)(),
                    A = $e(Object(r.useState)({}), 2),
                    C = A[0],
                    x = A[1],
                    R = $e(Object(r.useState)(!1), 2),
                    D = R[0],
                    P = R[1],
                    M = Object(r.useRef)(!0),
                    F = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                        M.current = e, N()
                    },
                    U = function(e) {
                        var t = e.target,
                            n = t.type,
                            r = t.name,
                            a = t.value,
                            i = t.checked,
                            o = ["radio", "checkbox"].includes(n);
                        x(Ye(Ye({}, C), {}, qe({}, r, o ? i : a)))
                    },
                    H = function(e) {
                        var t = e.target,
                            n = t.checked,
                            r = t.name;
                        if (n) return U(e);
                        ("actionExternalSend" === r && C.actionInternalSend || "actionInternalSend" === r && C.actionExternalSend) && U(e)
                    },
                    B = function() {
                        var e = Ke(regeneratorRuntime.mark((function e() {
                            var t, n, r, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (T.current = Ye(Ye({}, Pe), {}, f ? {
                                                targetDomainIds: m.map((function(e) {
                                                    var t = e.domainId;
                                                    return parseInt(t, 10)
                                                })),
                                                isTenantRule: f
                                            } : {
                                                targetDomainIds: [parseInt(w)]
                                            }), "NEW" !== S) {
                                            e.next = 4;
                                            break
                                        }
                                        return x(T.current), e.abrupt("return");
                                    case 4:
                                        return e.prev = 4, e.next = 7, d.f.resourceRouting({
                                            type: "domain",
                                            value: _
                                        }).getMonitoringRule({
                                            domainId: _,
                                            ruleId: E
                                        });
                                    case 7:
                                        t = e.sent, T.current = Le(t.data), x(T.current), k.current = "Y" === t.data.activated, e.next = 22;
                                        break;
                                    case 13:
                                        if (e.prev = 13, e.t0 = e.catch(4), a = null !== (n = null === (r = e.t0.response) || void 0 === r ? void 0 : r.data) && void 0 !== n ? n : {}, a.code !== d.a.NOT_EXIST) {
                                            e.next = 21;
                                            break
                                        }
                                        return e.next = 19, Object(O.a)();
                                    case 19:
                                        return o.goBack(), e.abrupt("return");
                                    case 21:
                                        throw e.t0;
                                    case 22:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [4, 13]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                Object(r.useEffect)((function() {
                    B()
                }), []), Object(r.useEffect)((function() {
                    u.a.isEmpty(C)
                }), [C.actionType]), Object(r.useEffect)((function() {
                    P(!Object(O.g)(C, T.current))
                }), [C]);
                var K = function(e) {
                        return Object(b.c)({
                            type: "alert",
                            title: e,
                            onConfirm: b.c.close
                        })
                    },
                    V = function() {
                        return F(!0)
                    },
                    Y = function() {
                        var e = Ke(regeneratorRuntime.mark((function e() {
                            var t, r, a, o, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ((t = Ye(Ye({}, C), {}, {
                                                title: C.title.trim(),
                                                patternContentsKeyword: C.patternContentsKeyword.trim()
                                            })).title) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.abrupt("return", K(i("audit.mon.lbl.invalidTitle")));
                                    case 3:
                                        if (!f || 0 !== t.targetDomainIds.length) {
                                            e.next = 5;
                                            break
                                        }
                                        return e.abrupt("return", K(i("audit.mon.lbl.invalidDomain")));
                                    case 5:
                                        if (We(t)) {
                                            e.next = 7;
                                            break
                                        }
                                        return e.abrupt("return", K(i("audit.mon.lbl.invalidPattern")));
                                    case 7:
                                        if (Xe(C)) {
                                            e.next = 9;
                                            break
                                        }
                                        return e.abrupt("return", K(i("audit.mon.lbl.invalidAction")));
                                    case 9:
                                        if (!k.current) {
                                            e.next = 12;
                                            break
                                        }
                                        return e.next = 12, Object(b.c)((function(e, t) {
                                            return {
                                                type: "confirm",
                                                title: i("audit.monitoring.rules.update_activated.confirm"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 12:
                                        if (e.prev = 12, r = Fe(t), "NEW" !== S) {
                                            e.next = 19;
                                            break
                                        }
                                        return e.next = 17, d.f.postMonitoringRule(w, r);
                                    case 17:
                                        e.next = 21;
                                        break;
                                    case 19:
                                        return e.next = 21, d.f.putMonitoringRule(w, Ye(Ye({}, r), {}, {
                                            ruleId: t.ruleId
                                        }));
                                    case 21:
                                        T.current = t, e.next = 30;
                                        break;
                                    case 24:
                                        if (e.prev = 24, e.t0 = e.catch(12), l = null !== (a = null === (o = e.t0.response) || void 0 === o ? void 0 : o.data) && void 0 !== a ? a : {}, l.code !== d.a.MAX_COUNT_OVER) {
                                            e.next = 30;
                                            break
                                        }
                                        return e.next = 30, Object(b.c)((function(e) {
                                            return {
                                                type: "alert",
                                                title: i("audit.mon.msg.layer.policynumexceed"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 30:
                                        return e.prev = 30, F(), n("NEW" === S), e.finish(30);
                                    case 34:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [12, 24, 30, 34]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return u.a.isEmpty(C) ? null : a.a.createElement(h.d, {
                    className: "monitoring",
                    title: i(I ? "audit.mon.btn.viewMsgRule" : "NEW" === S ? "audit.mon.layer.form.createRule" : "audit.mon.btn.editMsgRule"),
                    tab: C.actionType,
                    onChangeTab: function(e) {
                        return x(Ye(Ye({}, C), {}, {
                            actionType: e
                        }))
                    },
                    supportsSmallView: !1,
                    task: !I && a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: V
                    }, i("audit.btn.cancel")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: Y,
                        disabled: !D
                    }, i("audit.btn.save"))),
                    onLeave: function() {
                        var e = Ke(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!M.current || !D) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(ee.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }()
                }, a.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, a.a.createElement("div", {
                    className: "lw_tr has_input"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.mon.layer.form.ruleTitle")), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("div", {
                    className: "input_box"
                }, a.a.createElement("label", {
                    htmlFor: "rule-".concat(E, "-title"),
                    className: "blind"
                }, i("audit.mon.layer.form.ruleTitle")), a.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "rule-".concat(E, "-title"),
                    name: "title",
                    value: null == C ? void 0 : C.title,
                    onChange: U,
                    disabled: I
                }))))), a.a.createElement("h4", {
                    className: "sub_title"
                }, i("audit.mon.layer.form.condition")), a.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, a.a.createElement(te.a, {
                    selection: C.targetDomainIds,
                    onChangeSelection: function(e) {
                        x(Ye(Ye({}, C), {}, {
                            targetDomainIds: e
                        }))
                    },
                    disabled: I || !C.isTenantRule
                }), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.mon.layer.form.message")), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check01",
                    name: "actionInternalSend",
                    checked: C.actionInternalSend,
                    onChange: H,
                    disabled: L.e || I
                }), a.a.createElement("label", {
                    htmlFor: "check01"
                }, i("audit.mon.layer.form.internal"))), !L.e && a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check02",
                    name: "actionExternalSend",
                    checked: C.actionExternalSend,
                    onChange: H,
                    disabled: I
                }), a.a.createElement("label", {
                    htmlFor: "check02"
                }, i("audit.mon.layer.form.ext"))))), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.mon.layer.form.sender"), a.a.createElement(Ae, null, i("audit.mon.layer.form.desc2"), " ", a.a.createElement("br", null), i("audit.mon.layer.form.desc3"))), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement(pe, {
                    contactLayerType: re,
                    data: C,
                    setData: x,
                    readOnly: I
                }))), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.mon.layer.form.receiver"), a.a.createElement(Ae, null, i("audit.mon.layer.form.desc2"), " ", a.a.createElement("br", null), i("audit.mon.layer.form.desc3"))), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement(pe, {
                    contactLayerType: ae,
                    data: C,
                    setData: x,
                    readOnly: I
                }))), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.mon.layer.form.contentsFilter")), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: l()("lw_checkbox", {
                        disabled: C.patternAttach
                    }),
                    id: "check05",
                    name: "patternContentsTypeUse",
                    checked: C.patternContentsTypeUse,
                    disabled: I || C.patternAttach,
                    onChange: U
                }), a.a.createElement("label", {
                    htmlFor: "check05"
                }, i("audit.mon.layer.form.config"))), (null == C ? void 0 : C.patternContentsTypeUse) && a.a.createElement("div", {
                    className: "settings"
                }, a.a.createElement("span", {
                    className: "tit"
                }, i("audit.mon.layer.form.contents"), a.a.createElement(Ae, null, i("audit.mon.layer.form.contentsFilterDesc_massage"))), a.a.createElement("div", {
                    className: "input_wrap"
                }, a.a.createElement("div", {
                    className: "lw_selectbox selectbox_jp"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id01",
                    className: "lw_selectbox_label"
                }, function() {
                    switch (C.patternContentsType) {
                        case "C":
                            return i("audit.mon.layer.form.msgContent");
                        case "N":
                            return i("audit.mon.layer.form.attachment");
                        default:
                            return i("audit.mon.layer.form.msgContent")
                    }
                }()), a.a.createElement("select", {
                    id: "selectbox_id01",
                    className: "lw_selectbox_source",
                    name: "patternContentsType",
                    value: C.patternContentsType,
                    onChange: U,
                    disabled: I
                }, a.a.createElement("option", {
                    value: "C"
                }, i("audit.mon.layer.form.msgContent")), a.a.createElement("option", {
                    value: "N"
                }, i("audit.mon.layer.form.attachment")))), a.a.createElement("div", {
                    className: "input_box"
                }, a.a.createElement("label", {
                    htmlFor: "inp02",
                    className: "blind"
                }, i("audit.monitoring.mail.rules.form.insertText")), a.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    id: "inp02",
                    placeholder: i("audit.mon.layer.form.desc12"),
                    name: "patternContentsKeyword",
                    defaultValue: C.patternContentsKeyword,
                    onChange: U,
                    disabled: I
                })))))), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.monitoring.mail.rule.attachment_file")), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check06",
                    name: "patternAttach",
                    checked: C.patternAttach,
                    onChange: U,
                    disabled: I || C.patternContentsTypeUse
                }), a.a.createElement("label", {
                    htmlFor: "check06"
                }, i("audit.mon.layer.form.config"))))), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.log.message.label.botMessage")), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("div", {
                    className: "lw_selectbox selectbox_jp"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id02",
                    className: "lw_selectbox_label"
                }, function() {
                    switch (C.patternBotType) {
                        case "E":
                            return i("audit.log.message.botMessage.exclude");
                        case "I":
                            return i("audit.log.message.botMessage.include");
                        case "O":
                            return i("audit.monitoring.message.botMessage.only");
                        default:
                            return i("audit.log.message.botMessage.exclude")
                    }
                }()), a.a.createElement("select", {
                    htmlFor: "selectbox_id02",
                    name: "patternBotType",
                    className: "lw_selectbox_source",
                    value: C.patternBotType,
                    onChange: U,
                    disabled: I
                }, a.a.createElement("option", {
                    value: "E"
                }, i("audit.log.message.botMessage.exclude")), a.a.createElement("option", {
                    value: "I"
                }, i("audit.log.message.botMessage.include")), a.a.createElement("option", {
                    value: "O"
                }, i("audit.monitoring.message.botMessage.only"))))))), a.a.createElement("h4", {
                    className: "sub_title"
                }, i("audit.monitoring.rule.notiToAdmin")), a.a.createElement("div", {
                    className: "lw_table tb_rows"
                }, a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.mon.layer.form.notiTerm")), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("div", {
                    className: "lw_selectbox selectbox_jp"
                }, a.a.createElement("label", {
                    htmlFor: "selectbox_id03",
                    className: l()("lw_selectbox_label", {
                        disabled: I
                    })
                }, function() {
                    switch (C.actionNotiTermSec) {
                        case "3600":
                            return i("audit.mon.layer.report.everyHour");
                        case "21600":
                            return i("audit.mon.layer.report.every6Hours");
                        default:
                            return i("audit.mon.layer.report.everyHour")
                    }
                }()), a.a.createElement("select", {
                    id: "selectbox_id03",
                    className: "lw_selectbox_source",
                    name: "actionNotiTermSec",
                    value: C.actionNotiTermSec,
                    onChange: U,
                    disabled: I
                }, a.a.createElement("option", {
                    value: "3600"
                }, i("audit.mon.layer.report.everyHour")), a.a.createElement("option", {
                    value: "21600"
                }, i("audit.mon.layer.report.every6Hours")))))), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.monitoring.rule.notiByMail"), a.a.createElement(Ae, null, i("audit.mon.layer.form.desc4"))), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement("span", {
                    className: "check_cover"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check07",
                    name: "actionNotiMailUse",
                    checked: C.actionNotiMailUse,
                    onChange: U,
                    disabled: I
                }), a.a.createElement("label", {
                    htmlFor: "check07"
                }, i("audit.mon.layer.form.config"))), (null == C ? void 0 : C.actionNotiMailUse) && a.a.createElement("div", {
                    className: "settings"
                }, a.a.createElement("div", {
                    className: "srch_member"
                }, a.a.createElement(we, {
                    handleClickItem: function(e) {
                        var t = "",
                            n = C.actionNotiMail.find((function(t) {
                                return t === e
                            }));
                        if (5 === C.actionNotiMail.length ? t = i("audit.mon.layer.form.desc4") : n ? t = i("audit.label.duplicatedAddress", {
                                n: n
                            }) : /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/.test(e) || (t = i("audit.mon.layer.form.alertWrongMail")), t) return Object(b.c)({
                            type: "alert",
                            title: t,
                            onConfirm: b.c.close
                        });
                        x(Ye(Ye({}, C), {}, {
                            actionNotiMail: [].concat(He(C.actionNotiMail), [e])
                        }))
                    },
                    pageDisabled: I
                }), a.a.createElement("ul", {
                    className: "member_list results alarm"
                }, null == C ? void 0 : C.actionNotiMail.map((function(e) {
                    return a.a.createElement("li", {
                        key: e,
                        className: "has_txt"
                    }, a.a.createElement("div", {
                        className: "infor"
                    }, a.a.createElement("div", {
                        className: "txt"
                    }, a.a.createElement("span", {
                        className: "email"
                    }, e))), a.a.createElement("button", {
                        type: "button",
                        className: "remove",
                        onClick: function() {
                            return t = e, void x(Ye(Ye({}, C), {}, {
                                actionNotiMail: C.actionNotiMail.filter((function(e) {
                                    return e !== t
                                }))
                            }));
                            var t
                        },
                        disabled: I
                    }, a.a.createElement("i", null, i("audit.mon.layer.form.accessibility.unselectMmbr"))))
                }))))))), a.a.createElement("div", {
                    className: "lw_tr"
                }, a.a.createElement("div", {
                    className: "lw_th"
                }, i("audit.monitoring.rule.notiByMessage"), a.a.createElement(Ae, null, i("audit.mon.layer.form.desc4"))), a.a.createElement("div", {
                    className: "lw_td"
                }, a.a.createElement(pe, {
                    contactLayerType: ie,
                    data: C,
                    setData: x,
                    readOnly: I
                })))), !I && a.a.createElement("div", {
                    className: "btn_area"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: Y,
                    disabled: !D
                }, i("audit.btn.save")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: V
                }, i("audit.btn.cancel"))))
            }

            function Qe(e) {
                return (Qe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ze(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function et(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            Ze(i, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            Ze(i, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function tt(e) {
                return function(e) {
                    if (Array.isArray(e)) return at(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || rt(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function nt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, o, l = [],
                            c = !0,
                            u = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (l.push(r.value), l.length !== t); c = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || rt(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function rt(e, t) {
                if (e) {
                    if ("string" == typeof e) return at(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? at(e, t) : void 0
                }
            }

            function at(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function it(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function ot(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? it(Object(n), !0).forEach((function(t) {
                        lt(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : it(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function lt(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Qe(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Qe(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Qe(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            Je.propTypes = {
                onSave: Q.a.func
            };
            var ct = function(e) {
                return ot(ot({}, e), {}, {
                    ruleNo: "".concat(e.targetTenantId > 0 ? "T" : "").concat(e.ruleNo),
                    id: "".concat(e.targetTenantId > 0 ? "T" : "").concat(e.ruleId),
                    countId: "".concat(e.targetTenantId > 0 ? "T" : "").concat(e.ruleNo)
                })
            };

            function ut() {
                var e, t, n = Object(s.a)().t,
                    o = Object(h.f)(),
                    c = Object(v.f)(),
                    p = Object(y.e)().data,
                    R = p.domainId,
                    D = p.isTenantTopManager,
                    P = Object(y.e)().ui.view,
                    M = Object(A.a)().isFreePlan,
                    L = Object(k.a)("message"),
                    F = L.activeCount,
                    U = L.loadActiveCount,
                    H = Object(C.a)("message", ct),
                    B = H.data,
                    K = H.reloadData,
                    V = nt(Object(r.useState)(R), 2),
                    Y = V[0],
                    q = V[1],
                    $ = nt(Object(r.useState)({
                        domainId: R
                    }), 2),
                    z = $[0],
                    G = $[1],
                    W = nt(Object(r.useState)(1), 2),
                    J = W[0],
                    Q = W[1],
                    Z = nt(Object(r.useState)(!1), 2),
                    ee = Z[0],
                    te = Z[1],
                    ne = nt(Object(r.useState)(!1), 2),
                    re = ne[0],
                    ae = ne[1],
                    ie = nt(Object(r.useState)([]), 2),
                    oe = ie[0],
                    le = ie[1],
                    ce = nt(Object(r.useState)(!1), 2),
                    ue = ce[0],
                    se = ce[1],
                    me = Object(r.useRef)(),
                    de = Object(r.createRef)(),
                    fe = P === y.d.SMALL,
                    pe = null !== (e = null === (t = c.find((function(e) {
                        return e.id === v.a.MONITORING_MESSAGE
                    }))) || void 0 === t ? void 0 : t.name) && void 0 !== e ? e : "",
                    be = function() {
                        return oe.reduce((function(e, t) {
                            return t.startsWith("T") ? ot(ot({}, e), {}, {
                                tenantRules: [].concat(tt(e.tenantRules), [t.slice(1)])
                            }) : ot(ot({}, e), {}, {
                                domainRules: [].concat(tt(e.domainRules), [t])
                            })
                        }), {
                            tenantRules: [],
                            domainRules: []
                        })
                    },
                    ye = function() {
                        var e = et(regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.b.checkSessionId();
                                    case 2:
                                        return e.next = 4, Object(b.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: n(ue ? "audit.mon.lbl.confirmDel" : "audit.monitoring.rules.delete_activated.confirm"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 4:
                                        t = be(), d.f.deleteRules(z.domainId, ot({
                                            tenantRules: t.tenantRules.join(","),
                                            domainRules: t.domainRules.join(",")
                                        }, me.current ? {
                                            rl: me.current
                                        } : {})).then((function() {
                                            le([]), K(ot(ot({}, z), {}, {
                                                page: J
                                            })), U(Y)
                                        }));
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    ve = function() {
                        var e = et(regeneratorRuntime.mark((function e() {
                            var t, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.b.checkSessionId();
                                    case 2:
                                        if (t = be(), D || !t.tenantRules.length) {
                                            e.next = 6;
                                            break
                                        }
                                        return Object(O.d)(), e.abrupt("return");
                                    case 6:
                                        return e.next = 8, Object(b.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: n(ue ? "audit.monitoring.rules.activate.confirm" : "audit.monitoring.rules.deactivate.confirm"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 8:
                                        r = ot({
                                            tenantRules: t.tenantRules.join(","),
                                            domainRules: t.domainRules.join(","),
                                            status: ue ? "on" : "off"
                                        }, me.current ? {
                                            rl: me.current
                                        } : {}), d.f.patchRules(z.domainId, r).then((function() {
                                            le([]), K(ot(ot({}, z), {}, {
                                                page: J
                                            })), U(Y)
                                        }));
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    he = function() {
                        var e = et(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.b.checkSessionId();
                                    case 2:
                                        if (!(B.rulesTotal >= _.d)) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.abrupt("return", Object(b.c)({
                                            type: "alert",
                                            title: n("audit.mon.msg.layer.policynumexceed"),
                                            onConfirm: b.c.close
                                        }));
                                    case 4:
                                        o.push("#rule/new/".concat(R, "/0"));
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    ge = function(e) {
                        return function() {
                            return o.push("#rule/".concat(e.ruleNo, "/").concat(e.domainId, "/0"), {
                                rl: me.current
                            })
                        }
                    },
                    Ee = function(e) {
                        return function() {
                            return o.push("#".concat(e.ruleNo, "/filtered"), ot(ot({}, e), {}, {
                                rangeName: Object(I.a)(z.domainId, D)
                            }))
                        }
                    };
                return Object(r.useEffect)((function() {
                    re && P !== y.d.SMALL && ae(!1)
                }), [P]), Object(r.useEffect)((function() {
                    B && (le([]), K(ot(ot({}, z), {}, {
                        page: J
                    })), fe ? window.scrollTo(0, 0) : null != de && de.current && (de.current.scrollTop = 0))
                }), [J]), Object(r.useEffect)((function() {
                    B && J > B.totalPages && B.totalPages > 0 && Q(B.totalPages)
                }), [B]), Object(r.useEffect)((function() {
                    if (1 === oe.length) {
                        var e = nt(oe, 1)[0],
                            t = null == B ? void 0 : B.rules.find((function(t) {
                                return t.id === e
                            }));
                        return se("N" === t.activated)
                    }
                    var n = [];
                    oe.map((function(e) {
                        var t = null == B ? void 0 : B.rules.find((function(t) {
                            var n = t.id,
                                r = t.activated;
                            return e === n && "Y" === r
                        }));
                        t && n.push(t)
                    })), se(n.length < 1)
                }), [oe]), a.a.createElement(h.c, {
                    breadcrumbs: [{
                        label: n("audit.mon.lbl.monitoring")
                    }],
                    banners: tt(M("message") ? [f.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(h.b, {
                    className: l()("monitoring", "fix_layout", {
                        ui_freeplus: M("message")
                    }),
                    headless: re,
                    title: pe,
                    guide: "/adm-mtrms-qm",
                    warnningRibbon: n("audit.policy.guidemessage"),
                    tabs: x.a,
                    task: !fe && !M("message") && a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: he
                    }, n("audit.mon.btn.addRule"))
                }, a.a.createElement("div", {
                    className: "tb_wrap"
                }, a.a.createElement("div", {
                    className: l()("tb_info_area", {
                        open_option: re,
                        editing: !u.a.isEmpty(oe)
                    })
                }, a.a.createElement(T.e, {
                    query: z,
                    onChangeQuery: G,
                    onSearch: function() {
                        te(!0), q(z.domainId), U(z.domainId), 1 === J ? K(ot(ot({}, z), {}, {
                            page: J
                        })) : Q(1), me.current = z.rl
                    },
                    filters: [{
                        name: "ruleNo",
                        label: n("audit.listHeader.ruleId"),
                        type: T.h,
                        initialValue: ""
                    }, {
                        name: "title",
                        label: n("audit.listHeader.ruleTitle"),
                        type: T.h,
                        initialValue: ""
                    }, {
                        name: "author",
                        label: n("audit.listHeader.author"),
                        type: T.i,
                        initialValue: ""
                    }, {
                        name: "activated",
                        label: n("audit.listHeader.useStatus"),
                        type: T.g,
                        initialValue: "Y",
                        options: [{
                            value: "Y",
                            label: n("audit.mon.lbl.inuse")
                        }, {
                            value: "N",
                            label: n("audit.mon.lbl.stop")
                        }]
                    }],
                    rulesTotal: F,
                    onChangeDetailOpened: ae,
                    isFreePlan: M("message")
                }), a.a.createElement("div", {
                    className: "editing_bar"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: ye
                }, n("audit.btn.delete")), a.a.createElement("button", {
                    type: "button",
                    className: "btn_status",
                    onClick: ve
                }, n(ue ? "audit.lbl.enable" : "audit.lbl.disable")))), a.a.createElement(E.d, {
                    selection: oe,
                    onChangeSelection: le
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols_head tb_msg_policy"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th chk"
                }, a.a.createElement(E.c, null)), a.a.createElement("div", {
                    className: "lw_th cont"
                }, n("audit.listHeader.ruleTitle")), a.a.createElement("div", {
                    className: "lw_th status"
                }, n("audit.listHeader.useStatus")), a.a.createElement("div", {
                    className: "lw_th filtered"
                }, n("audit.listHeader.filteredCount"), a.a.createElement(i.c, null, n("audit.mon.inRule.search.guide"))), a.a.createElement("div", {
                    className: "lw_th id"
                }, n("audit.listHeader.ruleId")), a.a.createElement("div", {
                    className: "lw_th admin"
                }, n("audit.listHeader.author")), a.a.createElement("div", {
                    className: "lw_th date"
                }, n("audit.listHeader.date")))), 0 === (null == B ? void 0 : B.rules.length) && a.a.createElement(N.a, {
                    isSearched: ee,
                    type: "message"
                }), (null == B ? void 0 : B.rules.length) > 0 && a.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: de
                }, a.a.createElement("div", {
                    className: "lw_table tb_cols tb_msg_policy"
                }, B.rules.map((function(e) {
                    return a.a.createElement("div", {
                        key: e.ruleId,
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_td chk"
                    }, a.a.createElement(E.b, {
                        name: e.id
                    })), a.a.createElement("div", {
                        className: "lw_td cont"
                    }, a.a.createElement("a", {
                        href: "#",
                        className: "tit",
                        onClick: Object(w.a)(ge(e))
                    }, a.a.createElement("span", null, e.title))), a.a.createElement("div", {
                        className: "lw_td status"
                    }, "Y" === e.activated ? a.a.createElement("em", {
                        className: "point"
                    }, n("audit.mon.lbl.inuse")) : n("audit.mon.lbl.stop")), a.a.createElement(S.a, {
                        count: e.filteredCount,
                        onClick: Ee(e)
                    }), a.a.createElement("div", {
                        className: "lw_td id",
                        title: n("audit.listHeader.ruleId")
                    }, e.ruleNo), a.a.createElement("div", {
                        className: "lw_td admin"
                    }, a.a.createElement("div", {
                        className: "box"
                    }, a.a.createElement("span", {
                        className: "name"
                    }, e.authorName), a.a.createElement("span", {
                        className: "email"
                    }, e.author))), a.a.createElement("div", {
                        className: "lw_td date"
                    }, a.a.createElement(j.b, {
                        dateTime: e.createdTime
                    })))
                })))))), !(null == B || !B.rulesTotal) > 0 && a.a.createElement(g.c, {
                    itemTotal: B.rulesTotal,
                    itemMaxCountPerPage: 50,
                    page: J,
                    onChangePage: Q
                })), a.a.createElement(h.e, {
                    hash: "#:ruleId/filtered"
                }, a.a.createElement(X, null)), a.a.createElement(h.e, {
                    hash: "#rule/:newOrRuleId/:domainId/:logTimestamp",
                    onBack: function() {
                        var e, t = o.location,
                            n = t.state,
                            r = t.pathname;
                        o.push(null !== (e = null == n ? void 0 : n.backPath) && void 0 !== e ? e : r)
                    }
                }, a.a.createElement(Je, {
                    onSave: function(e) {
                        if (e) {
                            le([]), K(ot(ot({}, z), {}, {
                                page: J
                            }));
                            var t = document.querySelector(".lw_table_scroll");
                            t && (t.scrollTop = 0)
                        } else K(ot(ot({}, z), {}, {
                            page: J
                        }));
                        U(Y)
                    }
                })))
            }
            t.default = function() {
                return a.a.createElement(p.c, null, a.a.createElement(ut, null))
            }
        }
    }
]);
//# sourceMappingURL=1184.19883d7b551893a3e8f8.js.map