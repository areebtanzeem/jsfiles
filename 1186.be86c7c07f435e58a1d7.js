(window.webpackJsonp = window.webpackJsonp || []).push([
    [1186, 15, 31], {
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
                var v = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    l(t), b(f)
                };
                return [p, v, o]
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
                return w
            })), n.d(t, "d", (function() {
                return S
            })), n.d(t, "a", (function() {
                return N
            })), n.d(t, "c", (function() {
                return _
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
                    if ("object" != y(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != y(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == y(t) ? t : t + ""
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
                    var n, r = v(e);
                    if (t) {
                        var a = v(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return b(this, n)
                }
            }

            function b(e, t) {
                if (t && ("object" == y(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function v(e) {
                return (v = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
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
            var h = function(e, t, n, r) {
                    var a, i = arguments.length,
                        o = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : y(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, n, r);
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
            var O, I, j, w, S, N, _, A = E;
            ! function(e) {
                e.INTERNAL = "1", e.BOT = "2", e.LINKED_EXTERNAL = "3", e.LINKED_LINE = "4", e.LINE = "5", e.EXTERNAL = "6", e.GUEST = "7", e.INTERNAL_LINE_OA = "8", e.INTERNAL_MAIL = "9", e.EXTERNAL_LINE_OA = "10", e.EXTERNAL_MAIL = "11", e.NONE = ""
            }(O || (O = {})),
            function(e) {
                e[e.ALL = 100] = "ALL", e[e.NORMAL = 0] = "NORMAL", e[e.IN_HOUSE = 1] = "IN_HOUSE", e[e.SECRET = 2] = "SECRET", e[e.PRIVATE = 3] = "PRIVATE"
            }(I || (I = {})),
            function(e) {
                e.MAIL = "0", e.MESSAGE = "1"
            }(j || (j = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE", e.NONE = "NONE"
            }(w || (w = {})),
            function(e) {
                e[e.MAIL = 0] = "MAIL", e[e.MESSAGE = 1] = "MESSAGE"
            }(S || (S = {})),
            function(e) {
                e.MAIL = "mail", e.MESSAGE = "message"
            }(N || (N = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE"
            }(_ || (_ = {}));
            var D = new A;
            t.g = D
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
                v = n(6),
                y = n(15),
                h = n(1693),
                g = n(1740),
                E = n(37),
                O = n(7),
                I = n.n(O),
                j = n(1694),
                w = n(1696),
                S = n(1703),
                N = n(1702),
                _ = n(1966),
                A = n(1750),
                D = n(1698),
                T = n(2009);

            function k(e) {
                return (k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function R(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function L(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            R(i, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            R(i, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function C(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function M(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? C(Object(n), !0).forEach((function(t) {
                        P(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : C(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function P(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != k(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != k(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == k(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function x(e, t) {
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
                B = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                H = function(e) {
                    return {
                        reportEmail: e.reportEmail,
                        targetDomainIds: e.targetDomainIds,
                        reportTerm: e.reportTerm.toString(),
                        domains: e.domains
                    }
                };

            function V(e) {
                var t, n, i = e.closeHandler,
                    o = e.monitorType,
                    l = Object(m.a)().t,
                    c = x(Object(r.useState)(), 2),
                    u = c[0],
                    s = c[1],
                    b = function(e) {
                        s((function(t) {
                            return M(M({}, t), e)
                        }))
                    },
                    v = x(Object(N.a)(u), 1)[0],
                    h = !(!v.added && !v.removed),
                    g = Object(y.e)().data,
                    E = g.domainId,
                    O = g.isTenantTopManager,
                    w = x(Object(r.useState)(""), 2),
                    A = w[0],
                    k = w[1],
                    R = Object.values(U),
                    C = function() {
                        var e = L(regeneratorRuntime.mark((function e() {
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
                    C()
                }), []);
                var P = function(e) {
                        if (O && 0 === (null == e ? void 0 : e.domains.length) && 0 === (null == e ? void 0 : e.targetDomainIds.length)) throw Error(l("audit.mon.lbl.invalidDomain"))
                    },
                    F = function() {
                        var e = L(regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, d.b.checkSessionId();
                                    case 2:
                                        t = H(u);
                                        try {
                                            P(t), f.g.postMonitoringReport(o, E, H(u)).then(i)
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
                    V = function() {
                        var e;
                        if ((null === (e = u.reportEmail) || void 0 === e ? void 0 : e.split(",").length) >= 5) throw new Error(l("audit.lbl.contact.addressLimit", {
                            maxLength: 5
                        }))
                    },
                    q = function(e) {
                        var t;
                        if (V(), !RegExp(B).test(e)) throw new Error(l("audit.mon.layer.form.alertWrongMail"));
                        if ((null === (t = u.reportEmail) || void 0 === t ? void 0 : t.indexOf(e)) > -1) throw new Error(l("audit.label.duplicatedAddress", {
                            n: e
                        }))
                    },
                    Y = Object(r.useMemo)((function() {
                        var e;
                        return (null == u ? void 0 : u.reportEmail) && (null === (e = u.reportEmail) || void 0 === e ? void 0 : e.split(",").length) >= 5
                    }), [u]),
                    z = Object(S.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: L(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(D.a)();
                                        case 3:
                                            z.close();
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
                                return G(e.selectedItems)
                            }
                        }, l("audit.btn.submit")))
                    }), {
                        max: 5 - (null == u || null === (t = u.reportEmail) || void 0 === t ? void 0 : t.split(",").filter((function(e) {
                            return !I.a.isEmpty(e)
                        })).length)
                    }),
                    G = function(e) {
                        z.close();
                        try {
                            var t;
                            null == e || e.forEach((function(e) {
                                var t = e.accountId;
                                q(t)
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
                    $ = function() {
                        var e = L(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!h) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(D.a)();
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
                return !I.a.isEmpty(u) && a.a.createElement(j.a, null, a.a.createElement("div", {
                    className: "ly_common ly_report ly_page"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, l("audit.mon.layer.report.title")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: $
                }, l("audit.btn.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: F
                }, l("audit.btn.save"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "cont"
                }, a.a.createElement("h4", null, l("audit.mon.layer.report.period")), a.a.createElement(_.a, {
                    name: "reportTerm_option",
                    value: u.reportTerm,
                    options: R.map((function(e) {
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
                            V(), z.open()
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
                    disabled: Y
                }, l("audit.btn.addEmail")) : a.a.createElement(T.a, {
                    name: "userInput",
                    outerClassName: "task",
                    value: A,
                    onChange: function(e) {
                        var t = e.target.value;
                        k(t)
                    },
                    placeholder: l("audit.mon.layer.form.desc14")
                }, a.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        try {
                            var e;
                            q(A), -1 === u.reportEmail.indexOf(A) && b({
                                reportEmail: null === (e = u.reportEmail) || void 0 === e ? void 0 : e.split(",").concat(A).filter((function(e) {
                                    return !I.a.isEmpty(e)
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
                        k("")
                    },
                    disabled: Y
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
                }, l("audit.mon.layer.form.desc4")), O && a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", null, " ", l("audit.mon.layer.report.scope")), a.a.createElement(K, {
                    selection: null == u ? void 0 : u.targetDomainIds,
                    onChangeSelection: function(e) {
                        return b(M(M({}, u), {}, {
                            targetDomainIds: e,
                            domains: e
                        }))
                    }
                })))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: $
                }, l("audit.btn.cancel"))))
            }

            function K(e) {
                var t = e.selection,
                    n = e.onChangeSelection,
                    i = e.disabled,
                    o = void 0 !== i && i,
                    l = Object(w.c)(),
                    c = Object(m.a)().t,
                    u = Object(y.e)().data.tenantDomainList,
                    s = x(Object(r.useState)(""), 2),
                    d = s[0],
                    f = s[1];
                return Object(r.useEffect)((function() {
                    L(regeneratorRuntime.mark((function e() {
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
                }, a.a.createElement(A.d, {
                    selection: t,
                    onChangeSelection: n
                }, a.a.createElement("ul", null, a.a.createElement("li", {
                    className: "corp"
                }, a.a.createElement(A.c, {
                    text: d,
                    disabled: o
                })), u.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.domainId
                    }, a.a.createElement(A.b, {
                        disabled: o,
                        name: parseInt(e.domainId),
                        text: "".concat(e.companyName, " / ").concat(e.domain, " (").concat(e.domainId, ")")
                    }))
                })))))))
            }
            V.propTypes = {
                closeHandler: u.a.func,
                monitorType: u.a.string
            }, K.propTypes = {
                selection: u.a.array,
                onChangeSelection: u.a.func,
                disabled: u.a.bool
            };
            var q = n(1755),
                Y = n(1943);

            function z(e) {
                return (z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function G(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function $(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            G(i, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            G(i, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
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

            function J(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? X(Object(n), !0).forEach((function(t) {
                        W(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : X(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function W(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != z(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != z(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == z(t) ? t : t + ""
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
            var ee = v.a.AUDIT_URL,
                te = Object(r.createContext)(),
                ne = function() {
                    return Object(r.useContext)(te)
                },
                re = function(e) {
                    return l.DateTime.fromFormat(e, q.a).toFormat("yyyyLLdd")
                };

            function ae(e) {
                var t = e.getExtraDetail,
                    n = e.monitorType,
                    i = e.logToItem,
                    c = e.logToDetailItem,
                    u = e.children,
                    E = Object(y.e)(),
                    O = E.data,
                    I = E.ui.view,
                    j = O.tenantId,
                    w = O.domainId,
                    S = O.isTenantTopManager,
                    N = O.product,
                    _ = O.tenantDomainList,
                    A = O.instance,
                    D = Object(h.f)(),
                    T = Object(m.a)().t,
                    k = N.isFree ? 14 : q.e,
                    R = Object(r.useMemo)((function() {
                        return _ && _.some((function(e) {
                            var t = e.instance;
                            return A !== t
                        }))
                    }), [_]),
                    L = {
                        domainId: R ? w : "",
                        startDate: l.DateTime.local().minus({
                            days: k
                        }).toFormat(q.a),
                        endDate: l.DateTime.local().toFormat(q.a)
                    },
                    C = Q(Object(r.useState)(L), 2),
                    M = C[0],
                    P = C[1],
                    x = Q(Object(r.useState)(), 2),
                    F = x[0],
                    U = x[1],
                    B = Object(r.useRef)(),
                    H = Object(r.useRef)(),
                    K = I === y.d.SMALL,
                    z = v.g,
                    G = function() {
                        var e = $(regeneratorRuntime.mark((function e() {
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
                                            params: X(M),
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
                    X = function(e) {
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
                                t.rangeName = Object(Y.a)(a, S), t[r] = a;
                                var i = S ? _.find((function(e) {
                                    return e.domainId === a
                                })).instance : A;
                                t.rl = g.d[i]
                            } else "domainId" !== r || a ? t[r] = a : (t.rangeName = Object(Y.a)(a, S), t[r] = w)
                        })), t.tenantId = j, t.domainId || (t.domainId = w), t.tenantId || (t.tenantId = j), H.current = t.rl, t
                    },
                    W = function() {
                        var e = $(regeneratorRuntime.mark((function e() {
                            var t, r, a, o, l = arguments;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return t = l.length > 0 && void 0 !== l[0] ? l[0] : M, e.prev = 1, r = X(J(J({}, t), {}, {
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
                    ve = pe[1],
                    ye = Q(Object(r.useState)({}), 2),
                    he = ye[0],
                    ge = ye[1];
                return Object(r.useEffect)((function() {
                    W()
                }), []), a.a.createElement(te.Provider, {
                    value: {
                        data: F,
                        handleClickPreviousList: function() {
                            var e = J(J({}, M), {}, {
                                backward: !0,
                                key: F.firstKey,
                                timestamp: F.firstTimestamp,
                                convert: "Y"
                            });
                            W(e).then((function() {
                                var e;
                                ae(ne - 1), null == B || null === (e = B.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        handleClickNextList: function() {
                            var e = J(J({}, M), {}, {
                                key: F.lastKey,
                                timestamp: F.lastTimestamp,
                                convert: "Y"
                            });
                            W(e).then((function() {
                                var e;
                                ae(ne + 1), null == B || null === (e = B.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        handleSubmitSearchForm: function(e) {
                            P(e);
                            var t = J(J({}, e), {}, {
                                convert: "Y"
                            });
                            W(t).then((function() {
                                var e;
                                le(!0), ae(0), se(!1), null == B || null === (e = B.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        searched: oe,
                        currentPageIndex: ne,
                        initialQueryParams: L,
                        searchDetailOpened: ue,
                        handleChangeSearchDetailOpened: function() {
                            se((function(e) {
                                return !e
                            }))
                        },
                        openedListItemDetail: de,
                        handleClickListItemEventTarget: function(e) {
                            return $(regeneratorRuntime.mark((function n() {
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
                                            if (r.rl = H.current, !t) {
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
                                            a = n.t0, i = c(J(J({}, r), a)), fe(i);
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
                            var t = Math.ceil(l.DateTime.fromFormat(e.startDate, q.a).diffNow().as("days")),
                                n = Math.ceil(l.DateTime.fromFormat(e.endDate, q.a).diffNow().as("days")),
                                r = l.DateTime.fromFormat(e.endDate, q.a).diff(l.DateTime.fromFormat(e.startDate, q.a), "day").toObject().days;
                            return n > 0 ? {
                                type: "END_DATE_OVER_TODAY"
                            } : t > 0 ? {
                                type: "START_DATE_OVER_TODAY"
                            } : !z && (Math.abs(n) > k || Math.abs(t) > k) ? {
                                type: "PERIOD_OVER",
                                msg: N.isFree ? T("audit.common.datepicker.alert.2w") : T("audit.common.datepicker.alert.6m")
                            } : r < 0 ? {
                                type: "REVERSE_PERIOD"
                            } : void 0
                        },
                        handleErrorLogSearchForm: function(e, t, n, r) {
                            var a = e.type,
                                i = e.msg,
                                o = l.DateTime.local().toFormat(q.a);
                            switch (a) {
                                case "PERIOD_OVER":
                                    return Object(p.c)({
                                        title: i,
                                        type: "alert",
                                        onConfirm: p.c.close
                                    });
                                case "REVERSE_PERIOD":
                                case "START_DATE_OVER_TODAY":
                                    return r("startDate", t.endDate), r("endDate", t.endDate), void n(J(J({}, t), {}, {
                                        startDate: t.endDate,
                                        endDate: t.endDate
                                    }));
                                case "END_DATE_OVER_TODAY":
                                    return r("endDate", o), void n(J(J({}, t), {}, {
                                        endDate: o
                                    }))
                            }
                        },
                        listRef: B,
                        openMonitoringReport: function() {
                            return ve(!0)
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
                        handleLogDownload: G,
                        queryData: M,
                        handleRuleClick: function(e, t, r, a) {
                            t = t || w;
                            var i = a ? "/monitoring/".concat(n, "/rules#rule/").concat(e, "/").concat(t, "/").concat(a, "/").concat(Math.floor(r / 1e3)) : "/monitoring/".concat(n, "/rules#rule/").concat(e, "/").concat(t, "/").concat(Math.floor(r / 1e3));
                            D.push(i, {
                                rl: H.current,
                                backPath: D.location.pathname
                            })
                        },
                        isSmallView: K,
                        isMultiInstance: R
                    }
                }, u, be && !K && a.a.createElement(V, {
                    closeHandler: function() {
                        return ve(!1)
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

            function v(e) {
                return function(e) {
                    if (Array.isArray(e)) return y(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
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
                    y = Object(d.e)().data,
                    h = y.isTenantTopManager,
                    E = y.tenantDomainList,
                    O = Object(p.c)().isMultiInstance,
                    I = Object(u.a)().t,
                    j = function() {
                        return i(!1)
                    },
                    w = O ? [] : [{
                        value: "",
                        label: I("audit.log.filter.tenantAll")
                    }],
                    S = h && [].concat(w, v(E.map((function(e) {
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
                }, I("audit.log.calendar.detail.CREATE_OR_MODIFY_SCHEDULE.startDateTime")), a.a.createElement(s.a, {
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
                }, I("audit.log.calendar.detail.CREATE_OR_MODIFY_SCHEDULE.endDateTime")), a.a.createElement(s.a, {
                    type: f.b,
                    id: "periodEndId",
                    name: "endDate",
                    readOnly: !0
                }))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: c
                }, I("audit.btn.search")), " ", r && a.a.createElement(m.b, null)), a.a.createElement("div", {
                    className: "task_sub"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_more_option",
                    onClick: function() {
                        return i(!t)
                    }
                }, I("audit.btn.detail"))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: j
                }, a.a.createElement("i", {
                    className: "blind"
                }, I("audit.lbl.pageBack")))), a.a.createElement("div", {
                    className: "search_option"
                }, a.a.createElement("ul", null, " ", h && a.a.createElement(g, {
                    label: I("audit.log.admin.detail.archive_issueManagement_find.domain")
                }, a.a.createElement(s.a, {
                    type: b.a,
                    name: "domainId",
                    options: S
                })), a.a.createElement(g, {
                    label: I("audit.lbl.range")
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
                }, I("audit.btn.close")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: c
                }, I("audit.btn.search")))))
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
                v = n(1720),
                y = [v.f.LINE, v.f.EXTERNAL],
                h = function(e) {
                    return y.includes(e)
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
                I = p.a.MESSAGE_URL,
                j = "".concat(O, "/write/popup?srvid=audit&to="),
                w = "".concat(I, "/sendMessage?serviceId=works&initEmails=");

            function S(e) {
                var t = e.onClose,
                    n = e.userId,
                    i = e.email,
                    c = e.userType,
                    s = e.userDomainId,
                    m = e.elemRef,
                    p = Object(d.a)().t,
                    v = Object(b.b)(),
                    y = Object(o.e)().data.domainId,
                    E = g(Object(r.useState)(!0), 2),
                    O = E[0],
                    I = E[1],
                    S = g(Object(r.useState)(!0), 2),
                    N = S[0],
                    _ = S[1];
                Object(r.useEffect)((function() {
                    f.c.getServiceOn({
                        userId: n,
                        domainId: s || y
                    }).then((function(e) {
                        var t = e.data,
                            n = t.service,
                            r = t.isInternalMember;
                        c ? (I(!h(c) && n.includes("mail")), _(!h(c) && n.includes("message"))) : (I(!r || n.includes("mail")), _(!!r && n.includes("message")))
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
                        t(), v.open("".concat(j).concat(i), "mail", "width=913,height=650,resizable=yes,status=no,menubar=no")
                    }))
                }, p("audit.lib.contact_layer.sendMail"))), a.a.createElement("li", {
                    className: u()({
                        disabled: !N
                    })
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(l.a)((function() {
                        t(), v.open("".concat(w).concat(JSON.stringify([i || n])), "talk", "width=800,height=578,resizable=yes,status=no,menubar=no")
                    }))
                }, p("audit.lib.contact_layer.sendTalk")))))
            }

            function N(e, t) {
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
                        if ("string" == typeof e) return _(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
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
            var A = function(e) {
                var t = e.children,
                    n = e.className,
                    r = void 0 === n ? "name" : n;
                return a.a.createElement("span", {
                    className: r
                }, t)
            };
            t.a = function(e) {
                var t = e.NameTag,
                    n = void 0 === t ? A : t,
                    c = e.nameTagProps,
                    u = void 0 === c ? {} : c,
                    s = e.name,
                    m = e.email,
                    d = e.userType,
                    f = e.userId,
                    p = e.userDomainId,
                    b = Object(o.e)().data,
                    v = b["WORKS-partnerAccess"],
                    y = b.instance,
                    h = b.domainId,
                    g = Object(o.e)().ui.view,
                    E = N(Object(r.useState)(!1), 2),
                    O = E[0],
                    I = E[1],
                    j = Object(r.useRef)(null),
                    w = Object(r.useRef)(null);
                return Object(i.e)([j, w], (function() {
                    I(!1)
                })), a.a.createElement(a.a.Fragment, null, s && a.a.createElement(n, Object.assign({}, u), s), g === o.d.SMALL || "Y" === v && "jp2" === y ? a.a.createElement("span", {
                    className: "email"
                }, m) : a.a.createElement("a", {
                    href: "#",
                    className: "email",
                    onClick: Object(l.a)((function() {
                        return I(!0)
                    })),
                    ref: j
                }, m), O && a.a.createElement(S, {
                    email: m,
                    elemRef: w,
                    onClose: function() {
                        return I(!1)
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
            var v = n(6).a.AUDIT_URL,
                y = "".concat(v, "/audit/watch/monitoring/api/message/receiverInfoList");

            function h(e) {
                var t = e.receiverInfo,
                    n = e.onClickCloseButton,
                    r = Object(u.a)().t,
                    i = t.receiverInfoList,
                    l = t.hashKey,
                    c = t.senderId,
                    v = t.domainId,
                    h = t.rl,
                    g = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.b.checkSessionId();
                                    case 2:
                                        Object(p.a)({
                                            url: y,
                                            method: "get",
                                            isPublic: !1,
                                            headers: {
                                                accept: "application/vnd.ms-excel,text/csv;"
                                            },
                                            responseType: "blob",
                                            params: {
                                                hashKey: l,
                                                senderId: c,
                                                domainId: v,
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
                return Y
            })), n.d(t, "default", (function() {
                return $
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
                v = n(1715),
                y = n(1717),
                h = n(6),
                g = n(1713),
                E = n(1711),
                O = n(1693),
                I = n(1726),
                j = n(2014),
                w = n(37),
                S = n(1997),
                N = n(2090),
                _ = n(1745),
                A = n(1992),
                D = n(1929),
                T = n(2088),
                k = n(2100),
                R = n(2089);

            function L(e) {
                return (L = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function C(e, t, n, r, a, i, o) {
                try {
                    var l = e[i](o),
                        c = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function M(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var i = e.apply(t, n);

                        function o(e) {
                            C(i, r, a, o, l, "next", e)
                        }

                        function l(e) {
                            C(i, r, a, o, l, "throw", e)
                        }
                        o(void 0)
                    }))
                }
            }

            function P(e) {
                return function(e) {
                    if (Array.isArray(e)) return V(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || H(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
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
                    t % 2 ? x(Object(n), !0).forEach((function(t) {
                        U(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : x(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function U(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != L(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != L(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == L(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function B(e, t) {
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
                }(e, t) || H(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function H(e, t) {
                if (e) {
                    if ("string" == typeof e) return V(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? V(e, t) : void 0
                }
            }

            function V(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var K = h.a.AUDIT_URL,
                q = "".concat(K, "/audit/watch/monitoring/api/message/down"),
                Y = function(e) {
                    var t = B(e.receiverInfoList, 1)[0];
                    return F(F(F(F({}, e), Object(j.a)(e)), t), {}, {
                        receiverInfoList: e.receiverInfoList.map((function(e) {
                            return F(F({}, e), Object(j.a)(e))
                        }))
                    }, Object(j.a)(t))
                },
                z = {
                    date: c.a.t("audit.mon.layer.detail.date"),
                    from: c.a.t("audit.log.admin.detail.audit_management_logs_message.sender"),
                    rcpto: c.a.t("audit.log.admin.detail.audit_management_logs_message.receiver"),
                    roodId: c.a.t("audit.mon.layer.detail.roomId"),
                    message: c.a.t("audit.mon.layer.detail.message"),
                    fileOrigin: c.a.t("audit.mon.layer.detail.file")
                },
                G = function(e) {
                    return {
                        date: e.date,
                        from: a.a.createElement(a.a.Fragment, null, e.senderName, " ", e.senderEmail && a.a.createElement("span", {
                            className: "email"
                        }, e.senderEmail)),
                        rcpto: function(t) {
                            return e.receiverInfoList.length <= 1 ? a.a.createElement(a.a.Fragment, null, e.receiverName, " ", e.receiverEmail && a.a.createElement("span", {
                                className: "email"
                            }, e.receiverEmail)) : a.a.createElement(a.a.Fragment, null, Object(N.a)(e), " ", a.a.createElement("a", {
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

            function $() {
                return a.a.createElement(v.c, null, a.a.createElement(D.b, {
                    monitorType: "message",
                    logToItem: Y,
                    logToDetailItem: G
                }, a.a.createElement(X, null)))
            }

            function X() {
                var e, t, n, o = Object(d.a)().t,
                    c = Object(E.f)(),
                    u = Object(T.a)().isFreePlan,
                    v = Object(D.c)(),
                    h = v.data,
                    j = v.handleSubmitSearchForm,
                    L = v.initialQueryParams,
                    C = v.searchDetailOpened,
                    x = v.handleChangeSearchDetailOpened,
                    U = v.openedListItemDetail,
                    H = v.handleClickListItemEventTarget,
                    V = v.handleClickListItemDetailClose,
                    K = v.validateLogSearchForm,
                    Y = v.handleErrorLogSearchForm,
                    G = v.openMonitoringReport,
                    $ = v.handleLogDownload,
                    X = v.handleRuleClick,
                    J = v.isSmallView,
                    W = v.currentPageIndex,
                    Q = B(Object(r.useState)({}), 2),
                    Z = Q[0],
                    ee = Q[1],
                    te = null !== (e = null === (t = c.find((function(e) {
                        return e.id === E.a.MONITORING_MESSAGE
                    }))) || void 0 === t ? void 0 : t.name) && void 0 !== e ? e : "",
                    ne = Object(r.useRef)();
                Object(r.useEffect)((function() {
                    J ? window.scrollTo(0, 0) : ne.current && (ne.current.scrollTop = 0)
                }), [W]);
                var re = function(e, t) {
                    switch (e) {
                        case "fileOrigin":
                            return t((function(e) {
                                return function(e) {
                                    Object(y.a)({
                                        url: q,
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
                    banners: P(u("message") ? [p.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(O.b, {
                    className: l()("monitoring", "fix_layout", {
                        ui_freeplus: u("message")
                    }),
                    headless: C,
                    title: te,
                    guide: "/adm-mtrms-qm",
                    warnningRibbon: o("audit.policy.guidemessage"),
                    tabs: R.a,
                    task: !u("message") && a.a.createElement(a.a.Fragment, null, !J && a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: G
                    }, o("audit.mon.btn.openReport")), a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onMouseDown: $,
                        disabled: !(h && h.logItems.length > 0)
                    }, o("audit.btn.downloadLogs")))
                }, a.a.createElement("div", {
                    className: "tb_wrap"
                }, a.a.createElement(g.b, {
                    initialValues: L,
                    validate: K,
                    onError: Y,
                    onSubmit: j
                }, a.a.createElement(A.a, {
                    detailOpened: C,
                    isFreePlan: u("message"),
                    onChangeDetailOpened: x
                }, a.a.createElement(A.a.DetailItem, {
                    label: o("audit.listHeader.policyId")
                }, a.a.createElement(g.a, {
                    type: _.h,
                    name: "ruleNo",
                    initialValue: ""
                })), a.a.createElement(A.a.DetailItem, {
                    label: o("audit.log.admin.detail.audit_management_logs_message.sender")
                }, a.a.createElement(g.a, {
                    type: _.i,
                    name: "sender",
                    initialValue: ""
                })), a.a.createElement(A.a.DetailItem, {
                    label: o("audit.log.admin.detail.audit_monitoring_logs.email")
                }, a.a.createElement(g.a, {
                    type: _.i,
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
                        onClick: Object(w.a)(H(e.id))
                    }, a.a.createElement("span", null, e.message))), a.a.createElement("div", {
                        className: "lw_td id",
                        title: o("audit.listHeader.policyId")
                    }, a.a.createElement("a", {
                        href: "#",
                        className: "rule",
                        onClick: Object(w.a)((function() {
                            return X(e.ruleId, e.domainId, 1e3)
                        }))
                    }, e.ruleId)), a.a.createElement("div", {
                        className: "lw_td date",
                        title: o("audit.listHeader.date")
                    }, a.a.createElement(I.a, {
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
                    }, Object(N.a)(e)), a.a.createElement("a", {
                        href: "#",
                        className: "detail",
                        onClick: Object(w.a)(M(regeneratorRuntime.mark((function t() {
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
                }))))), a.a.createElement(D.a, null)), U && a.a.createElement(b.a, null, a.a.createElement("div", {
                    className: "ly_common ly_page ly_info_detail"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, o("audit.mon.layer.detail.lyrtit")), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("dl", {
                    className: "info_list"
                }, Object.entries(U).map((function(e) {
                    var t = B(e, 2),
                        n = t[0],
                        i = t[1];
                    return i ? a.a.createElement(r.Fragment, {
                        key: n
                    }, a.a.createElement("dt", null, z[n]), a.a.createElement("dd", null, re(n, i))) : null
                })))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: V
                }, o("audit.btn.close")))), a.a.createElement(k.a, {
                    receiverInfo: Z,
                    onClickCloseButton: function() {
                        return ee({})
                    }
                }))
            }
        },
        2263: function(e, t) {}
    }
]);
//# sourceMappingURL=1186.be86c7c07f435e58a1d7.js.map