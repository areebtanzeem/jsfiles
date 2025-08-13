(window.webpackJsonp = window.webpackJsonp || []).push([
    [15], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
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
                        var r, a, o, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return c(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? c(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function c(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t, n) {
                var r = null;
                return "object" !== u(t) || null === t || Object.entries(t).forEach((function(a) {
                    var o = i(a, 2),
                        c = o[0],
                        s = o[1];
                    n(e[c], s) || (r = null != r ? r : {}, "object" === u(e[c]) && "object" === u(s) ? r[c] = l(e[c], t[c], n) : r[c] = s)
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
                        var r, a, o, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = {
                added: null,
                removed: null
            };
            var p = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = d(n, 2),
                    i = a[0],
                    c = a[1],
                    u = Object(r.useState)(f),
                    m = d(u, 2),
                    p = m[0],
                    b = m[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != i) return "object" !== s(e) || "object" !== s(i) ? e === i ? void b(f) : void b({
                            added: e,
                            removed: i
                        }) : void b({
                            added: l(i, e, t),
                            removed: l(e, i, t)
                        });
                        c(e)
                    }
                }), [e]);
                var v = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), b(f)
                };
                return [p, v, i]
            }
        },
        1717: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return u
            })), n.d(t, "a", (function() {
                return l
            }));
            var r = n(0),
                a = n(45),
                o = n(28),
                i = n(1723),
                c = n(1738);

            function u() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(r.useContext)(c.a),
                    n = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    i = s(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return l(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: o.a && a.isMobile,
                        url: i || "/api/".concat(n).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function l(e) {
                var t = e.url;
                e.isMobile && !t.includes("#w_download") && (t += "#w_download");
                var n = e.method || "get",
                    r = function(e) {
                        return "post" === e.method || "POST" === e.method
                    }(e) ? e.data : e.params,
                    a = document.getElementById("downloadModuleIframe"),
                    o = document.getElementById("downloadModuleForm");
                a || (a = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), o ? o.innerHTML = "" : (o = document.createElement("form")).setAttribute("id", "downloadModuleForm"), e.isMobile || (a.setAttribute("style", "display:none;"), a.setAttribute("name", "download_frame"), document.body.appendChild(a)), o.setAttribute("style", "display:none;"), e.isMobile || o.setAttribute("target", "download_frame"), o.setAttribute("action", t), o.setAttribute("method", n), e.contentType && o.setAttribute("enctype", e.contentType), o = Object(i.a)(o, r || {}), document.body.appendChild(o), o.submit()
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
                return I
            })), n.d(t, "b", (function() {
                return S
            })), n.d(t, "d", (function() {
                return w
            })), n.d(t, "a", (function() {
                return A
            })), n.d(t, "c", (function() {
                return D
            }));
            var r = n(85),
                a = n.n(r),
                o = n(140),
                i = n(143),
                c = n(30),
                u = n(1740),
                l = n(222);

            function s(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function d(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, m(r.key), r)
                }
            }

            function m(e) {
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
                    var a, o = arguments.length,
                        i = o < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : y(Reflect)) && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, n, r);
                    else
                        for (var c = e.length - 1; c >= 0; c--)(a = e[c]) && (i = (o < 3 ? a(i) : o > 3 ? a(t, n, i) : a(t, n)) || i);
                    return o > 3 && i && Object.defineProperty(t, n, i), i
                },
                g = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        u((r = r.apply(e, t || [])).next())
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
                    }(c, e);
                    var t, n, r, i = p(c);

                    function c() {
                        return s(this, c), i.apply(this, arguments)
                    }
                    return t = c, (n = [{
                        key: "getIssueList",
                        value: function(e, t) {
                            var n;
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var a, i;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.next = 2, this.get("/archive/api/v2/issue", {
                                                params: e
                                            });
                                        case 2:
                                            return a = r.sent, i = a.data, r.abrupt("return", {
                                                userIdInfoMap: null == i ? void 0 : i.userIdInfoMap,
                                                totalCount: null == i ? void 0 : i.totalCount,
                                                mailArchiveScope: null == i ? void 0 : i.mailArchiveScopeInfo,
                                                messageArchiveScope: null == i ? void 0 : i.messageArchiveScopeInfo,
                                                issueList: (null === (n = null == i ? void 0 : i.issueList) || void 0 === n ? void 0 : n.map((function(e) {
                                                    var n, r;
                                                    return Object.assign(Object.assign({}, e), {
                                                        issueType: "".concat(e.issueType),
                                                        name: (null === (n = null == i ? void 0 : i.userIdInfoMap[e.issueAuthor]) || void 0 === n ? void 0 : n.name) || (null == e ? void 0 : e.issueAuthor),
                                                        email: null === (r = null == i ? void 0 : i.userIdInfoMap[e.issueAuthor]) || void 0 === r ? void 0 : r.email,
                                                        modifiedDate: o.DateTime.fromMillis(1e3 * e.modifiedTime, {
                                                            zone: t
                                                        }).toFormat(u.a)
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
                                            }, t.abrupt("return", Object(l.a)(n, e).then((function(e) {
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
                                            }, t.abrupt("return", Object(l.a)(n, e).then((function(e) {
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
                                o = !1;
                            return this.get("/archive/api/v2/".concat(e, "/users"), {
                                params: {
                                    offset: n,
                                    limit: a,
                                    sendAudit: o
                                }
                            }).then((function(o) {
                                var i = o.data;
                                return g(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var o, c;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (o = null != i ? i : [], r && !(o.length < a)) {
                                                    t.next = 3;
                                                    break
                                                }
                                                return t.abrupt("return", o);
                                            case 3:
                                                return t.next = 5, this.getArchiveUsers(e, n + a);
                                            case 5:
                                                return c = t.sent, t.abrupt("return", o.concat(c));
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
                    }]) && d(t.prototype, n), r && d(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), c
                }(i.a);
            E.servicePath = "/audit", h([Object(c.b)()], E.prototype, "getIssueList", null), h([Object(c.b)()], E.prototype, "addIssue", null), h([Object(c.b)()], E.prototype, "editIssue", null), h([Object(c.b)()], E.prototype, "deleteIssue", null), h([Object(c.b)()], E.prototype, "getSearchedMessage", null), h([Object(c.b)()], E.prototype, "getSearchedChatRoom", null), h([Object(c.b)()], E.prototype, "downloadBundleMessage", null), h([Object(c.b)()], E.prototype, "searchMail", null), h([Object(c.b)()], E.prototype, "readMail", null), h([Object(c.b)()], E.prototype, "requestMailDownload", null), h([Object(c.b)()], E.prototype, "requestMailDownloadAll", null), h([Object(c.b)()], E.prototype, "getIssue", null), h([Object(c.b)()], E.prototype, "getMailSecurityLevel", null), h([Object(c.b)()], E.prototype, "getMailArchiveUseInfo", null), h([Object(c.b)()], E.prototype, "getMessageArchiveUseInfo", null), h([Object(c.b)()], E.prototype, "getDownloadList", null), h([Object(c.b)()], E.prototype, "getDownloadPath", null);
            var O, j, I, S, w, A, D, T = E;
            ! function(e) {
                e.INTERNAL = "1", e.BOT = "2", e.LINKED_EXTERNAL = "3", e.LINKED_LINE = "4", e.LINE = "5", e.EXTERNAL = "6", e.GUEST = "7", e.INTERNAL_LINE_OA = "8", e.INTERNAL_MAIL = "9", e.EXTERNAL_LINE_OA = "10", e.EXTERNAL_MAIL = "11", e.NONE = ""
            }(O || (O = {})),
            function(e) {
                e[e.ALL = 100] = "ALL", e[e.NORMAL = 0] = "NORMAL", e[e.IN_HOUSE = 1] = "IN_HOUSE", e[e.SECRET = 2] = "SECRET", e[e.PRIVATE = 3] = "PRIVATE"
            }(j || (j = {})),
            function(e) {
                e.MAIL = "0", e.MESSAGE = "1"
            }(I || (I = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE", e.NONE = "NONE"
            }(S || (S = {})),
            function(e) {
                e[e.MAIL = 0] = "MAIL", e[e.MESSAGE = 1] = "MESSAGE"
            }(w || (w = {})),
            function(e) {
                e.MAIL = "mail", e.MESSAGE = "message"
            }(A || (A = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE"
            }(D || (D = {}));
            var N = new T;
            t.g = N
        },
        1723: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return a
            })), n.d(t, "a", (function() {
                return i
            }));
            var r = n(1718);

            function a(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = t.iframe,
                    a = t.form,
                    o = e.url,
                    c = e.method,
                    u = void 0 === c ? "get" : c,
                    l = e.target,
                    s = void 0 === l ? n : l,
                    d = e.contentType,
                    m = "GET" === u.toUpperCase() ? e.params : e.data;
                if (!Object(r.b)(o)) throw new Error("Invalid URL: ".concat(o));
                if (n) {
                    var f = document.getElementById(n);
                    f || ((f = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("name", "".concat(s))
                }
                var p = document.getElementById(a);
                p ? p.innerHTML = "" : ((p = document.createElement("form")).setAttribute("id", a), document.body.appendChild(p)), p.setAttribute("style", "display:none;"), p.setAttribute("action", o), p.setAttribute("method", u), p.setAttribute("target", null != s ? s : "_self"), d && p.setAttribute("enctype", d), (p = i(p, m || {})).submit()
            }

            function o(e, t) {
                var n = document.createElement("input");
                return n.setAttribute("name", e), n.setAttribute("value", t), n
            }

            function i(e, t) {
                return Object.keys(t).forEach((function(n) {
                    var r = t[n];
                    if (Array.isArray(r)) r.forEach((function(t) {
                        e.appendChild(o(n, t))
                    }));
                    else {
                        var a = o(n, r);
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
                return oe
            }));
            var r = n(0),
                a = n.n(r),
                o = n(85),
                i = n.n(o),
                c = n(140),
                u = n(12),
                l = n.n(u),
                s = n(45),
                d = n(139),
                m = n(143),
                f = n(1728),
                p = n(44),
                b = n(1717),
                v = n(6),
                y = n(15),
                h = n(1693),
                g = n(1740),
                E = n(37),
                O = n(7),
                j = n.n(O),
                I = n(1694),
                S = n(1696),
                w = n(1703),
                A = n(1702),
                D = n(1966),
                T = n(1750),
                N = n(1698),
                R = n(2009);

            function k(e) {
                return (k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function _(e, t, n, r, a, o, i) {
                try {
                    var c = e[o](i),
                        u = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function M(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            _(o, r, a, i, c, "next", e)
                        }

                        function c(e) {
                            _(o, r, a, i, c, "throw", e)
                        }
                        i(void 0)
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

            function L(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? C(Object(n), !0).forEach((function(t) {
                        x(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : C(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function x(e, t, n) {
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

            function P(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return U(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? U(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var F = {
                    EVERY_DAY: {
                        value: 1,
                        labelName: "audit.mon.layer.report.everyDay"
                    },
                    EVERY_WEEK: {
                        value: 7,
                        labelName: "audit.mon.layer.report.weekly"
                    }
                },
                Y = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                q = function(e) {
                    return {
                        reportEmail: e.reportEmail,
                        targetDomainIds: e.targetDomainIds,
                        reportTerm: e.reportTerm.toString(),
                        domains: e.domains
                    }
                };

            function B(e) {
                var t, n, o = e.closeHandler,
                    i = e.monitorType,
                    c = Object(d.a)().t,
                    u = P(Object(r.useState)(), 2),
                    l = u[0],
                    s = u[1],
                    b = function(e) {
                        s((function(t) {
                            return L(L({}, t), e)
                        }))
                    },
                    v = P(Object(A.a)(l), 1)[0],
                    h = !(!v.added && !v.removed),
                    g = Object(y.e)().data,
                    E = g.domainId,
                    O = g.isTenantTopManager,
                    S = P(Object(r.useState)(""), 2),
                    T = S[0],
                    k = S[1],
                    _ = Object.values(F),
                    C = function() {
                        var e = M(regeneratorRuntime.mark((function e() {
                            var t, n, r, a, o, c;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, f.g.getMonitoringReport(i, E);
                                    case 3:
                                        a = e.sent, o = a.data, c = {
                                            reportEmail: null !== (t = null == o ? void 0 : o.reportEmail) && void 0 !== t ? t : "",
                                            targetDomainIds: null !== (n = null == o ? void 0 : o.targetDomainIds) && void 0 !== n ? n : [],
                                            reportTerm: (null == o ? void 0 : o.reportTerm) || F.EVERY_DAY.value,
                                            domains: null !== (r = null == o ? void 0 : o.domains) && void 0 !== r ? r : []
                                        }, s(c), e.next = 12;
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
                var x = function(e) {
                        if (O && 0 === (null == e ? void 0 : e.domains.length) && 0 === (null == e ? void 0 : e.targetDomainIds.length)) throw Error(c("audit.mon.lbl.invalidDomain"))
                    },
                    U = function() {
                        var e = M(regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.b.checkSessionId();
                                    case 2:
                                        t = q(l);
                                        try {
                                            x(t), f.g.postMonitoringReport(i, E, q(l)).then(o)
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
                    B = function() {
                        var e;
                        if ((null === (e = l.reportEmail) || void 0 === e ? void 0 : e.split(",").length) >= 5) throw new Error(c("audit.lbl.contact.addressLimit", {
                            maxLength: 5
                        }))
                    },
                    z = function(e) {
                        var t;
                        if (B(), !RegExp(Y).test(e)) throw new Error(c("audit.mon.layer.form.alertWrongMail"));
                        if ((null === (t = l.reportEmail) || void 0 === t ? void 0 : t.indexOf(e)) > -1) throw new Error(c("audit.label.duplicatedAddress", {
                            n: e
                        }))
                    },
                    K = Object(r.useMemo)((function() {
                        var e;
                        return (null == l ? void 0 : l.reportEmail) && (null === (e = l.reportEmail) || void 0 === e ? void 0 : e.split(",").length) >= 5
                    }), [l]),
                    H = Object(w.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: M(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(N.a)();
                                        case 3:
                                            H.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, c("audit.btn.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return $(e.selectedItems)
                            }
                        }, c("audit.btn.submit")))
                    }), {
                        max: 5 - (null == l || null === (t = l.reportEmail) || void 0 === t ? void 0 : t.split(",").filter((function(e) {
                            return !j.a.isEmpty(e)
                        })).length)
                    }),
                    $ = function(e) {
                        H.close();
                        try {
                            var t;
                            null == e || e.forEach((function(e) {
                                var t = e.accountId;
                                z(t)
                            })), b({
                                reportEmail: null === (t = l.reportEmail) || void 0 === t ? void 0 : t.split(",").concat(null == e ? void 0 : e.map((function(e) {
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
                        var e = M(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!h) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(N.a)();
                                    case 3:
                                        o();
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
                return !j.a.isEmpty(l) && a.a.createElement(I.a, null, a.a.createElement("div", {
                    className: "ly_common ly_report ly_page"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, c("audit.mon.layer.report.title")), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: G
                }, c("audit.btn.cancel")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: U
                }, c("audit.btn.save"))), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "cont"
                }, a.a.createElement("h4", null, c("audit.mon.layer.report.period")), a.a.createElement(D.a, {
                    name: "reportTerm_option",
                    value: l.reportTerm,
                    options: _.map((function(e) {
                        var t = e.value,
                            n = e.labelName;
                        return {
                            value: t,
                            label: c(n)
                        }
                    })),
                    onChange: function(e) {
                        var t = e.target.value;
                        b({
                            reportTerm: parseInt(t)
                        })
                    }
                }), a.a.createElement("h4", null, c("audit.log.admin.detail.audit_monitoring_logs.emailAddress")), a.a.createElement("div", {
                    className: "srch_member indent"
                }, "mail" === i ? a.a.createElement("button", {
                    type: "button",
                    className: "btn_contact",
                    onClick: function() {
                        try {
                            B(), H.open()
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
                    disabled: K
                }, c("audit.btn.addEmail")) : a.a.createElement(R.a, {
                    name: "userInput",
                    outerClassName: "task",
                    value: T,
                    onChange: function(e) {
                        var t = e.target.value;
                        k(t)
                    },
                    placeholder: c("audit.mon.layer.form.desc14")
                }, a.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        try {
                            var e;
                            z(T), -1 === l.reportEmail.indexOf(T) && b({
                                reportEmail: null === (e = l.reportEmail) || void 0 === e ? void 0 : e.split(",").concat(T).filter((function(e) {
                                    return !j.a.isEmpty(e)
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
                    disabled: K
                }, c("audit.btn.addEmail"))), a.a.createElement("ul", {
                    className: "member_list results"
                }, "" !== l.reportEmail && (null === (n = l.reportEmail) || void 0 === n ? void 0 : n.split(",").map((function(e) {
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
                                    reportEmail: null === (t = l.reportEmail) || void 0 === t ? void 0 : t.split(",").filter((function(t) {
                                        return t !== e
                                    })).join(",")
                                })
                            }(e)
                        }
                    }, a.a.createElement("i", null, c("home.label.mmbr.notchecked.btn"))))
                }))))), a.a.createElement("p", {
                    className: "lw_note"
                }, c("audit.mon.layer.form.desc4")), O && a.a.createElement(a.a.Fragment, null, a.a.createElement("h4", null, " ", c("audit.mon.layer.report.scope")), a.a.createElement(V, {
                    selection: null == l ? void 0 : l.targetDomainIds,
                    onChangeSelection: function(e) {
                        return b(L(L({}, l), {}, {
                            targetDomainIds: e,
                            domains: e
                        }))
                    }
                })))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: G
                }, c("audit.btn.cancel"))))
            }

            function V(e) {
                var t = e.selection,
                    n = e.onChangeSelection,
                    o = e.disabled,
                    i = void 0 !== o && o,
                    c = Object(S.c)(),
                    u = Object(d.a)().t,
                    l = Object(y.e)().data.tenantDomainList,
                    s = P(Object(r.useState)(""), 2),
                    m = s[0],
                    f = s[1];
                return Object(r.useEffect)((function() {
                    M(regeneratorRuntime.mark((function e() {
                        var t, n, r;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, c.get("/admin/common/tenants/info");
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
                }, "".concat(u("audit.label.company"), " / ").concat(u("audit.log.admin.detail.audit_monitoring_logs.domain_id"))), a.a.createElement("div", {
                    className: "scrl"
                }, a.a.createElement(T.d, {
                    selection: t,
                    onChangeSelection: n
                }, a.a.createElement("ul", null, a.a.createElement("li", {
                    className: "corp"
                }, a.a.createElement(T.c, {
                    text: m,
                    disabled: i
                })), l.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.domainId
                    }, a.a.createElement(T.b, {
                        disabled: i,
                        name: parseInt(e.domainId),
                        text: "".concat(e.companyName, " / ").concat(e.domain, " (").concat(e.domainId, ")")
                    }))
                })))))))
            }
            B.propTypes = {
                closeHandler: l.a.func,
                monitorType: l.a.string
            }, V.propTypes = {
                selection: l.a.array,
                onChangeSelection: l.a.func,
                disabled: l.a.bool
            };
            var z = n(1755),
                K = n(1943);

            function H(e) {
                return (H = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function $(e, t, n, r, a, o, i) {
                try {
                    var c = e[o](i),
                        u = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function G(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            $(o, r, a, i, c, "next", e)
                        }

                        function c(e) {
                            $(o, r, a, i, c, "throw", e)
                        }
                        i(void 0)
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
                        if ("object" != H(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != H(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == H(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Q(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(e, t) {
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
                    return c.DateTime.fromFormat(e, z.a).toFormat("yyyyLLdd")
                };

            function ae(e) {
                var t = e.getExtraDetail,
                    n = e.monitorType,
                    o = e.logToItem,
                    u = e.logToDetailItem,
                    l = e.children,
                    E = Object(y.e)(),
                    O = E.data,
                    j = E.ui.view,
                    I = O.tenantId,
                    S = O.domainId,
                    w = O.isTenantTopManager,
                    A = O.product,
                    D = O.tenantDomainList,
                    T = O.instance,
                    N = Object(h.f)(),
                    R = Object(d.a)().t,
                    k = A.isFree ? 14 : z.e,
                    _ = Object(r.useMemo)((function() {
                        return D && D.some((function(e) {
                            var t = e.instance;
                            return T !== t
                        }))
                    }), [D]),
                    M = {
                        domainId: _ ? S : "",
                        startDate: c.DateTime.local().minus({
                            days: k
                        }).toFormat(z.a),
                        endDate: c.DateTime.local().toFormat(z.a)
                    },
                    C = Z(Object(r.useState)(M), 2),
                    L = C[0],
                    x = C[1],
                    P = Z(Object(r.useState)(), 2),
                    U = P[0],
                    F = P[1],
                    Y = Object(r.useRef)(),
                    q = Object(r.useRef)(),
                    V = j === y.d.SMALL,
                    H = v.g,
                    $ = function() {
                        var e = G(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, m.b.checkSessionId();
                                    case 2:
                                        Object(b.a)({
                                            url: "".concat(ee, "/audit/watch/monitoring/").concat(n, "/logs.csv"),
                                            method: "get",
                                            headers: {
                                                accept: "application/vnd.ms-excel,text/csv;"
                                            },
                                            responseType: "blob",
                                            params: X(L),
                                            paramsSerializer: function(e) {
                                                return i.a.stringify(e)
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
                            var t = Z(e, 2),
                                n = t[0],
                                r = t[1];
                            return "domainId" === n || !!r
                        })).forEach((function(e) {
                            var n = Z(e, 2),
                                r = n[0],
                                a = n[1];
                            if ("startDate" === r) t[r] = re(a);
                            else if ("endDate" === r) t[r] = re(a);
                            else if ("domainId" === r && a) {
                                t.rangeName = Object(K.a)(a, w), t[r] = a;
                                var o = w ? D.find((function(e) {
                                    return e.domainId === a
                                })).instance : T;
                                t.rl = g.d[o]
                            } else "domainId" !== r || a ? t[r] = a : (t.rangeName = Object(K.a)(a, w), t[r] = S)
                        })), t.tenantId = I, t.domainId || (t.domainId = S), t.tenantId || (t.tenantId = I), q.current = t.rl, t
                    },
                    W = function() {
                        var e = G(regeneratorRuntime.mark((function e() {
                            var t, r, a, i, c = arguments;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return t = c.length > 0 && void 0 !== c[0] ? c[0] : L, e.prev = 1, r = X(J(J({}, t), {}, {
                                            convert: "Y"
                                        })), e.next = 5, f.g.getLogs(n, r);
                                    case 5:
                                        a = e.sent, i = {
                                            firstKey: a.data.firstKey,
                                            firstTimestamp: a.data.firstTimestamp,
                                            lastKey: a.data.lastKey,
                                            lastTimestamp: a.data.lastTimestamp,
                                            isLastPage: a.data.isLastPage,
                                            logItems: a.data.data.map(o)
                                        }, F(i), e.next = 13;
                                        break;
                                    case 10:
                                        e.prev = 10, e.t0 = e.catch(1), F(void 0);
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
                    Q = Z(Object(r.useState)(0), 2),
                    ne = Q[0],
                    ae = Q[1],
                    oe = Z(Object(r.useState)(!1), 2),
                    ie = oe[0],
                    ce = oe[1],
                    ue = Z(Object(r.useState)(!1), 2),
                    le = ue[0],
                    se = ue[1],
                    de = Z(Object(r.useState)(null), 2),
                    me = de[0],
                    fe = de[1],
                    pe = Z(Object(r.useState)(!1), 2),
                    be = pe[0],
                    ve = pe[1],
                    ye = Z(Object(r.useState)({}), 2),
                    he = ye[0],
                    ge = ye[1];
                return Object(r.useEffect)((function() {
                    W()
                }), []), a.a.createElement(te.Provider, {
                    value: {
                        data: U,
                        handleClickPreviousList: function() {
                            var e = J(J({}, L), {}, {
                                backward: !0,
                                key: U.firstKey,
                                timestamp: U.firstTimestamp,
                                convert: "Y"
                            });
                            W(e).then((function() {
                                var e;
                                ae(ne - 1), null == Y || null === (e = Y.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        handleClickNextList: function() {
                            var e = J(J({}, L), {}, {
                                key: U.lastKey,
                                timestamp: U.lastTimestamp,
                                convert: "Y"
                            });
                            W(e).then((function() {
                                var e;
                                ae(ne + 1), null == Y || null === (e = Y.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        handleSubmitSearchForm: function(e) {
                            x(e);
                            var t = J(J({}, e), {}, {
                                convert: "Y"
                            });
                            W(t).then((function() {
                                var e;
                                ce(!0), ae(0), se(!1), null == Y || null === (e = Y.current) || void 0 === e || e.scrollTo(0, 0)
                            }))
                        },
                        searched: ie,
                        currentPageIndex: ne,
                        initialQueryParams: M,
                        searchDetailOpened: le,
                        handleChangeSearchDetailOpened: function() {
                            se((function(e) {
                                return !e
                            }))
                        },
                        openedListItemDetail: me,
                        handleClickListItemEventTarget: function(e) {
                            return G(regeneratorRuntime.mark((function n() {
                                var r, a, o;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.next = 2, m.b.checkSessionId();
                                        case 2:
                                            if (!(r = U.logItems.find((function(t) {
                                                    return t.id === e
                                                })))) {
                                                n.next = 15;
                                                break
                                            }
                                            if (r.rl = q.current, !t) {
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
                                            a = n.t0, o = u(J(J({}, r), a)), fe(o);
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
                            var t = Math.ceil(c.DateTime.fromFormat(e.startDate, z.a).diffNow().as("days")),
                                n = Math.ceil(c.DateTime.fromFormat(e.endDate, z.a).diffNow().as("days")),
                                r = c.DateTime.fromFormat(e.endDate, z.a).diff(c.DateTime.fromFormat(e.startDate, z.a), "day").toObject().days;
                            return n > 0 ? {
                                type: "END_DATE_OVER_TODAY"
                            } : t > 0 ? {
                                type: "START_DATE_OVER_TODAY"
                            } : !H && (Math.abs(n) > k || Math.abs(t) > k) ? {
                                type: "PERIOD_OVER",
                                msg: A.isFree ? R("audit.common.datepicker.alert.2w") : R("audit.common.datepicker.alert.6m")
                            } : r < 0 ? {
                                type: "REVERSE_PERIOD"
                            } : void 0
                        },
                        handleErrorLogSearchForm: function(e, t, n, r) {
                            var a = e.type,
                                o = e.msg,
                                i = c.DateTime.local().toFormat(z.a);
                            switch (a) {
                                case "PERIOD_OVER":
                                    return Object(p.c)({
                                        title: o,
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
                                    return r("endDate", i), void n(J(J({}, t), {}, {
                                        endDate: i
                                    }))
                            }
                        },
                        listRef: Y,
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
                        handleLogDownload: $,
                        queryData: L,
                        handleRuleClick: function(e, t, r, a) {
                            t = t || S;
                            var o = a ? "/monitoring/".concat(n, "/rules#rule/").concat(e, "/").concat(t, "/").concat(a, "/").concat(Math.floor(r / 1e3)) : "/monitoring/".concat(n, "/rules#rule/").concat(e, "/").concat(t, "/").concat(Math.floor(r / 1e3));
                            N.push(o, {
                                rl: q.current,
                                backPath: N.location.pathname
                            })
                        },
                        isSmallView: V,
                        isMultiInstance: _
                    }
                }, l, be && !V && a.a.createElement(B, {
                    closeHandler: function() {
                        return ve(!1)
                    },
                    monitorType: n
                }))
            }

            function oe() {
                var e, t = ne(),
                    n = t.data,
                    r = t.currentPageIndex,
                    o = t.handleClickPreviousList,
                    i = t.handleClickNextList,
                    c = Object(d.a)().t;
                return a.a.createElement("div", {
                    className: "text_pagination"
                }, 0 !== r && a.a.createElement("a", {
                    href: "#",
                    className: "page_prev ico_prev",
                    onClick: Object(E.a)(o)
                }, c("audit.list.prev")), (null == n || null === (e = n.logItems) || void 0 === e ? void 0 : e.length) > 0 && !n.isLastPage && a.a.createElement("a", {
                    href: "#",
                    className: "page_next ico_next",
                    onClick: Object(E.a)(i)
                }, c("audit.list.next")))
            }
            ae.propTypes = {
                getExtraDetail: l.a.func,
                monitorType: l.a.string.isRequired,
                logToItem: l.a.func.isRequired,
                children: l.a.node,
                logToDetailItem: l.a.func
            }
        },
        1992: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return h
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                c = n(12),
                u = n.n(c),
                l = n(139),
                s = n(1713),
                d = n(1708),
                m = n(15),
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
                    o = e.onChangeDetailOpened,
                    c = e.children,
                    u = Object(s.e)().handleSubmit,
                    y = Object(m.e)().data,
                    h = y.isTenantTopManager,
                    E = y.tenantDomainList,
                    O = Object(p.c)().isMultiInstance,
                    j = Object(l.a)().t,
                    I = function() {
                        return o(!1)
                    },
                    S = O ? [] : [{
                        value: "",
                        label: j("audit.log.filter.tenantAll")
                    }],
                    w = h && [].concat(S, v(E.map((function(e) {
                        return {
                            value: e.domainId,
                            label: e.companyName
                        }
                    }))));
                return a.a.createElement("div", {
                    className: i()("tb_info_area", {
                        open_option: t
                    })
                }, a.a.createElement("div", {
                    className: "search"
                }, a.a.createElement("div", {
                    className: "task"
                }, h && a.a.createElement(s.a, {
                    type: b.a,
                    name: "domainId",
                    options: w
                }), a.a.createElement("div", {
                    className: "period"
                }, a.a.createElement("span", {
                    className: "input_date"
                }, a.a.createElement("label", {
                    htmlFor: "periodStartId",
                    className: "blind"
                }, j("audit.log.calendar.detail.CREATE_OR_MODIFY_SCHEDULE.startDateTime")), a.a.createElement(s.a, {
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
                }, j("audit.log.calendar.detail.CREATE_OR_MODIFY_SCHEDULE.endDateTime")), a.a.createElement(s.a, {
                    type: f.b,
                    id: "periodEndId",
                    name: "endDate",
                    readOnly: !0
                }))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: u
                }, j("audit.btn.search")), " ", r && a.a.createElement(d.b, null)), a.a.createElement("div", {
                    className: "task_sub"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_more_option",
                    onClick: function() {
                        return o(!t)
                    }
                }, j("audit.btn.detail"))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: I
                }, a.a.createElement("i", {
                    className: "blind"
                }, j("audit.lbl.pageBack")))), a.a.createElement("div", {
                    className: "search_option"
                }, a.a.createElement("ul", null, " ", h && a.a.createElement(g, {
                    label: j("audit.log.admin.detail.archive_issueManagement_find.domain")
                }, a.a.createElement(s.a, {
                    type: b.a,
                    name: "domainId",
                    options: w
                })), a.a.createElement(g, {
                    label: j("audit.lbl.range")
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
                }))), c), a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: I
                }, j("audit.btn.close")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: u
                }, j("audit.btn.search")))))
            }

            function g(e) {
                var t = e.label,
                    n = e.children;
                return a.a.createElement("li", null, a.a.createElement("span", {
                    className: "item_label"
                }, t), n)
            }
            h.propTypes = {
                detailOpened: u.a.bool.isRequired,
                isFreePlan: u.a.bool,
                onChangeDetailOpened: u.a.func.isRequired,
                children: u.a.node
            }, h.DetailItem = g, g.propTypes = {
                label: u.a.string.isRequired,
                children: u.a.node.isRequired
            }
        },
        1997: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(142),
                i = n(15),
                c = n(37),
                u = n(21),
                l = n.n(u),
                s = n(12),
                d = n.n(s),
                m = n(139),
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
                        var r, a, o, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return c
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
                j = p.a.MESSAGE_URL,
                I = "".concat(O, "/write/popup?srvid=audit&to="),
                S = "".concat(j, "/sendMessage?serviceId=works&initEmails=");

            function w(e) {
                var t = e.onClose,
                    n = e.userId,
                    o = e.email,
                    u = e.userType,
                    s = e.userDomainId,
                    d = e.elemRef,
                    p = Object(m.a)().t,
                    v = Object(b.b)(),
                    y = Object(i.e)().data.domainId,
                    E = g(Object(r.useState)(!0), 2),
                    O = E[0],
                    j = E[1],
                    w = g(Object(r.useState)(!0), 2),
                    A = w[0],
                    D = w[1];
                Object(r.useEffect)((function() {
                    f.c.getServiceOn({
                        userId: n,
                        domainId: s || y
                    }).then((function(e) {
                        var t = e.data,
                            n = t.service,
                            r = t.isInternalMember;
                        u ? (j(!h(u) && n.includes("mail")), D(!h(u) && n.includes("message"))) : (j(!r || n.includes("mail")), D(!!r && n.includes("message")))
                    }))
                }), []);
                return a.a.createElement("div", {
                    ref: d,
                    className: "ly_context"
                }, a.a.createElement("ul", null, a.a.createElement("li", {
                    className: l()({
                        disabled: !O
                    })
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(c.a)((function() {
                        t(), v.open("".concat(I).concat(o), "mail", "width=913,height=650,resizable=yes,status=no,menubar=no")
                    }))
                }, p("audit.lib.contact_layer.sendMail"))), a.a.createElement("li", {
                    className: l()({
                        disabled: !A
                    })
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(c.a)((function() {
                        t(), v.open("".concat(S).concat(JSON.stringify([o || n])), "talk", "width=800,height=578,resizable=yes,status=no,menubar=no")
                    }))
                }, p("audit.lib.contact_layer.sendTalk")))))
            }

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return D(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? D(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function D(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            w.propTypes = {
                onClose: d.a.func.isRequired,
                userId: d.a.string.isRequired,
                email: d.a.string.isRequired,
                userType: d.a.string,
                userDomainId: d.a.string,
                elemRef: d.a.object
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
                    u = e.nameTagProps,
                    l = void 0 === u ? {} : u,
                    s = e.name,
                    d = e.email,
                    m = e.userType,
                    f = e.userId,
                    p = e.userDomainId,
                    b = Object(i.e)().data,
                    v = b["WORKS-partnerAccess"],
                    y = b.instance,
                    h = b.domainId,
                    g = Object(i.e)().ui.view,
                    E = A(Object(r.useState)(!1), 2),
                    O = E[0],
                    j = E[1],
                    I = Object(r.useRef)(null),
                    S = Object(r.useRef)(null);
                return Object(o.e)([I, S], (function() {
                    j(!1)
                })), a.a.createElement(a.a.Fragment, null, s && a.a.createElement(n, Object.assign({}, l), s), g === i.d.SMALL || "Y" === v && "jp2" === y ? a.a.createElement("span", {
                    className: "email"
                }, d) : a.a.createElement("a", {
                    href: "#",
                    className: "email",
                    onClick: Object(c.a)((function() {
                        return j(!0)
                    })),
                    ref: I
                }, d), O && a.a.createElement(w, {
                    email: d,
                    elemRef: S,
                    onClose: function() {
                        return j(!1)
                    },
                    userType: m,
                    userId: f,
                    userDomainId: p || h
                }))
            }
        }
    }
]);
//# sourceMappingURL=15.e5fbbc7b8b3d078996d8.js.map