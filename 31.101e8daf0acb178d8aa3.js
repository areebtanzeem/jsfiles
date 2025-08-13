(window.webpackJsonp = window.webpackJsonp || []).push([
    [31], {
        1717: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return c
            })), n.d(t, "a", (function() {
                return s
            }));
            var r = n(0),
                i = n(45),
                o = n(28),
                u = n(1723),
                a = n(1738);

            function c() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(r.useContext)(a.a),
                    n = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    u = l(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return s(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: o.a && i.isMobile,
                        url: u || "/api/".concat(n).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function s(e) {
                var t = e.url;
                e.isMobile && !t.includes("#w_download") && (t += "#w_download");
                var n = e.method || "get",
                    r = function(e) {
                        return "post" === e.method || "POST" === e.method
                    }(e) ? e.data : e.params,
                    i = document.getElementById("downloadModuleIframe"),
                    o = document.getElementById("downloadModuleForm");
                i || (i = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), o ? o.innerHTML = "" : (o = document.createElement("form")).setAttribute("id", "downloadModuleForm"), e.isMobile || (i.setAttribute("style", "display:none;"), i.setAttribute("name", "download_frame"), document.body.appendChild(i)), o.setAttribute("style", "display:none;"), e.isMobile || o.setAttribute("target", "download_frame"), o.setAttribute("action", t), o.setAttribute("method", n), e.contentType && o.setAttribute("enctype", e.contentType), o = Object(u.a)(o, r || {}), document.body.appendChild(o), o.submit()
            }

            function l(e) {
                return "string" == typeof e.href
            }
        },
        1718: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return i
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
                i = function(e) {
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
                return E
            })), n.d(t, "e", (function() {
                return O
            })), n.d(t, "b", (function() {
                return w
            })), n.d(t, "d", (function() {
                return M
            })), n.d(t, "a", (function() {
                return S
            })), n.d(t, "c", (function() {
                return j
            }));
            var r = n(85),
                i = n.n(r),
                o = n(140),
                u = n(143),
                a = n(30),
                c = n(1740),
                s = n(222);

            function l(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function f(e, t) {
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

            function p(e, t) {
                return (p = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function v(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = b(e);
                    if (t) {
                        var i = b(this).constructor;
                        n = Reflect.construct(r, arguments, i)
                    } else n = r.apply(this, arguments);
                    return h(this, n)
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

            function b(e) {
                return (b = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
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
            var m = function(e, t, n, r) {
                    var i, o = arguments.length,
                        u = o < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : y(Reflect)) && "function" == typeof Reflect.decorate) u = Reflect.decorate(e, t, n, r);
                    else
                        for (var a = e.length - 1; a >= 0; a--)(i = e[a]) && (u = (o < 3 ? i(u) : o > 3 ? i(t, n, u) : i(t, n)) || u);
                    return o > 3 && u && Object.defineProperty(t, n, u), u
                },
                g = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(i, o) {
                        function u(e) {
                            try {
                                c(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function a(e) {
                            try {
                                c(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? i(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(u, a)
                        }
                        c((r = r.apply(e, t || [])).next())
                    }))
                },
                A = function(e) {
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
                        }), t && p(e, t)
                    }(a, e);
                    var t, n, r, u = v(a);

                    function a() {
                        return l(this, a), u.apply(this, arguments)
                    }
                    return t = a, (n = [{
                        key: "getIssueList",
                        value: function(e, t) {
                            var n;
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var i, u;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.next = 2, this.get("/archive/api/v2/issue", {
                                                params: e
                                            });
                                        case 2:
                                            return i = r.sent, u = i.data, r.abrupt("return", {
                                                userIdInfoMap: null == u ? void 0 : u.userIdInfoMap,
                                                totalCount: null == u ? void 0 : u.totalCount,
                                                mailArchiveScope: null == u ? void 0 : u.mailArchiveScopeInfo,
                                                messageArchiveScope: null == u ? void 0 : u.messageArchiveScopeInfo,
                                                issueList: (null === (n = null == u ? void 0 : u.issueList) || void 0 === n ? void 0 : n.map((function(e) {
                                                    var n, r;
                                                    return Object.assign(Object.assign({}, e), {
                                                        issueType: "".concat(e.issueType),
                                                        name: (null === (n = null == u ? void 0 : u.userIdInfoMap[e.issueAuthor]) || void 0 === n ? void 0 : n.name) || (null == e ? void 0 : e.issueAuthor),
                                                        email: null === (r = null == u ? void 0 : u.userIdInfoMap[e.issueAuthor]) || void 0 === r ? void 0 : r.email,
                                                        modifiedDate: o.DateTime.fromMillis(1e3 * e.modifiedTime, {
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
                                                        return i.a.stringify(e)
                                                    }
                                                })
                                            }, t.abrupt("return", Object(s.a)(n, e).then((function(e) {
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
                                                        return i.a.stringify(e)
                                                    }
                                                }))
                                            }, t.abrupt("return", Object(s.a)(n, e).then((function(e) {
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
                                n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
                                r = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                                i = 100,
                                o = !1;
                            return this.get("/archive/api/v2/".concat(e, "/users"), {
                                params: {
                                    offset: n,
                                    limit: i,
                                    sendAudit: o
                                }
                            }).then((function(o) {
                                var u = o.data;
                                return g(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var o, a;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (o = null != u ? u : [], r && !(o.length < i)) {
                                                    t.next = 3;
                                                    break
                                                }
                                                return t.abrupt("return", o);
                                            case 3:
                                                return t.next = 5, this.getArchiveUsers(e, n + i);
                                            case 5:
                                                return a = t.sent, t.abrupt("return", o.concat(a));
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
                    }]) && f(t.prototype, n), r && f(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), a
                }(u.a);
            A.servicePath = "/audit", m([Object(a.b)()], A.prototype, "getIssueList", null), m([Object(a.b)()], A.prototype, "addIssue", null), m([Object(a.b)()], A.prototype, "editIssue", null), m([Object(a.b)()], A.prototype, "deleteIssue", null), m([Object(a.b)()], A.prototype, "getSearchedMessage", null), m([Object(a.b)()], A.prototype, "getSearchedChatRoom", null), m([Object(a.b)()], A.prototype, "downloadBundleMessage", null), m([Object(a.b)()], A.prototype, "searchMail", null), m([Object(a.b)()], A.prototype, "readMail", null), m([Object(a.b)()], A.prototype, "requestMailDownload", null), m([Object(a.b)()], A.prototype, "requestMailDownloadAll", null), m([Object(a.b)()], A.prototype, "getIssue", null), m([Object(a.b)()], A.prototype, "getMailSecurityLevel", null), m([Object(a.b)()], A.prototype, "getMailArchiveUseInfo", null), m([Object(a.b)()], A.prototype, "getMessageArchiveUseInfo", null), m([Object(a.b)()], A.prototype, "getDownloadList", null), m([Object(a.b)()], A.prototype, "getDownloadPath", null);
            var E, I, O, w, M, S, j, L = A;
            ! function(e) {
                e.INTERNAL = "1", e.BOT = "2", e.LINKED_EXTERNAL = "3", e.LINKED_LINE = "4", e.LINE = "5", e.EXTERNAL = "6", e.GUEST = "7", e.INTERNAL_LINE_OA = "8", e.INTERNAL_MAIL = "9", e.EXTERNAL_LINE_OA = "10", e.EXTERNAL_MAIL = "11", e.NONE = ""
            }(E || (E = {})),
            function(e) {
                e[e.ALL = 100] = "ALL", e[e.NORMAL = 0] = "NORMAL", e[e.IN_HOUSE = 1] = "IN_HOUSE", e[e.SECRET = 2] = "SECRET", e[e.PRIVATE = 3] = "PRIVATE"
            }(I || (I = {})),
            function(e) {
                e.MAIL = "0", e.MESSAGE = "1"
            }(O || (O = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE", e.NONE = "NONE"
            }(w || (w = {})),
            function(e) {
                e[e.MAIL = 0] = "MAIL", e[e.MESSAGE = 1] = "MESSAGE"
            }(M || (M = {})),
            function(e) {
                e.MAIL = "mail", e.MESSAGE = "message"
            }(S || (S = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE"
            }(j || (j = {}));
            var R = new L;
            t.g = R
        },
        1723: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return i
            })), n.d(t, "a", (function() {
                return u
            }));
            var r = n(1718);

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = t.iframe,
                    i = t.form,
                    o = e.url,
                    a = e.method,
                    c = void 0 === a ? "get" : a,
                    s = e.target,
                    l = void 0 === s ? n : s,
                    f = e.contentType,
                    d = "GET" === c.toUpperCase() ? e.params : e.data;
                if (!Object(r.b)(o)) throw new Error("Invalid URL: ".concat(o));
                if (n) {
                    var p = document.getElementById(n);
                    p || ((p = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(p)), p.setAttribute("style", "display:none;"), p.setAttribute("name", "".concat(l))
                }
                var v = document.getElementById(i);
                v ? v.innerHTML = "" : ((v = document.createElement("form")).setAttribute("id", i), document.body.appendChild(v)), v.setAttribute("style", "display:none;"), v.setAttribute("action", o), v.setAttribute("method", c), v.setAttribute("target", null != l ? l : "_self"), f && v.setAttribute("enctype", f), (v = u(v, d || {})).submit()
            }

            function o(e, t) {
                var n = document.createElement("input");
                return n.setAttribute("name", e), n.setAttribute("value", t), n
            }

            function u(e, t) {
                return Object.keys(t).forEach((function(n) {
                    var r = t[n];
                    if (Array.isArray(r)) r.forEach((function(t) {
                        e.appendChild(o(n, t))
                    }));
                    else {
                        var i = o(n, r);
                        e.appendChild(i)
                    }
                })), e
            }
        },
        2014: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            }));
            var r = n(1720);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function o(e, t, n) {
                return (t = function(e) {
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
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var u = [r.f.BOT, r.f.LINE, r.f.GUEST, r.f.EXTERNAL_LINE_OA, r.f.EXTERNAL_MAIL],
                a = function(e) {
                    var t, n, r = "string" == typeof e.senderType ? "sender" : "receiver",
                        i = "".concat(r, "Type"),
                        a = "".concat(r, "Name"),
                        c = "".concat(r, "Email"),
                        s = "".concat(r, "Display");
                    return function(e) {
                        return !u.includes(e)
                    }(e[i]) ? (o(n = {}, a, e[a]), o(n, c, e[c]), n) : (o(t = {}, a, e[s]), o(t, c, ""), t)
                }
        }
    }
]);
//# sourceMappingURL=31.101e8daf0acb178d8aa3.js.map