(window.webpackJsonp = window.webpackJsonp || []).push([
    [1227], {
        1717: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return l
            })), n.d(t, "a", (function() {
                return u
            }));
            var r = n(0),
                a = n(45),
                o = n(28),
                i = n(1723),
                c = n(1738);

            function l() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(r.useContext)(c.a),
                    n = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    i = s(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return u(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: o.a && a.isMobile,
                        url: i || "/api/".concat(n).concat(null == t ? void 0 : t.url)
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
                return E
            })), n.d(t, "e", (function() {
                return A
            })), n.d(t, "b", (function() {
                return N
            })), n.d(t, "d", (function() {
                return O
            })), n.d(t, "a", (function() {
                return S
            })), n.d(t, "c", (function() {
                return I
            }));
            var r = n(85),
                a = n.n(r),
                o = n(140),
                i = n(143),
                c = n(30),
                l = n(1740),
                u = n(222);

            function s(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function d(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, f(r.key), r)
                }
            }

            function f(e) {
                var t = function(e, t) {
                    if ("object" != b(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != b(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == b(t) ? t : t + ""
            }

            function m(e, t) {
                return (m = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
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
                    var n, r = h(e);
                    if (t) {
                        var a = h(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return p(this, n)
                }
            }

            function p(e, t) {
                if (t && ("object" == b(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function h(e) {
                return (h = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function b(e) {
                return (b = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var y = function(e, t, n, r) {
                    var a, o = arguments.length,
                        i = o < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : b(Reflect)) && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, n, r);
                    else
                        for (var c = e.length - 1; c >= 0; c--)(a = e[c]) && (i = (o < 3 ? a(i) : o > 3 ? a(t, n, i) : a(t, n)) || i);
                    return o > 3 && i && Object.defineProperty(t, n, i), i
                },
                w = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                g = function(e) {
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
                        }), t && m(e, t)
                    }(c, e);
                    var t, n, r, i = v(c);

                    function c() {
                        return s(this, c), i.apply(this, arguments)
                    }
                    return t = c, (n = [{
                        key: "getIssueList",
                        value: function(e, t) {
                            var n;
                            return w(this, void 0, void 0, regeneratorRuntime.mark((function r() {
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
                                                        }).toFormat(l.a)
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
                            return w(this, void 0, void 0, regeneratorRuntime.mark((function t() {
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
                            return w(this, void 0, void 0, regeneratorRuntime.mark((function t() {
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
                                o = !1;
                            return this.get("/archive/api/v2/".concat(e, "/users"), {
                                params: {
                                    offset: n,
                                    limit: a,
                                    sendAudit: o
                                }
                            }).then((function(o) {
                                var i = o.data;
                                return w(t, void 0, void 0, regeneratorRuntime.mark((function t() {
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
            g.servicePath = "/audit", y([Object(c.b)()], g.prototype, "getIssueList", null), y([Object(c.b)()], g.prototype, "addIssue", null), y([Object(c.b)()], g.prototype, "editIssue", null), y([Object(c.b)()], g.prototype, "deleteIssue", null), y([Object(c.b)()], g.prototype, "getSearchedMessage", null), y([Object(c.b)()], g.prototype, "getSearchedChatRoom", null), y([Object(c.b)()], g.prototype, "downloadBundleMessage", null), y([Object(c.b)()], g.prototype, "searchMail", null), y([Object(c.b)()], g.prototype, "readMail", null), y([Object(c.b)()], g.prototype, "requestMailDownload", null), y([Object(c.b)()], g.prototype, "requestMailDownloadAll", null), y([Object(c.b)()], g.prototype, "getIssue", null), y([Object(c.b)()], g.prototype, "getMailSecurityLevel", null), y([Object(c.b)()], g.prototype, "getMailArchiveUseInfo", null), y([Object(c.b)()], g.prototype, "getMessageArchiveUseInfo", null), y([Object(c.b)()], g.prototype, "getDownloadList", null), y([Object(c.b)()], g.prototype, "getDownloadPath", null);
            var E, _, A, N, O, S, I, M = g;
            ! function(e) {
                e.INTERNAL = "1", e.BOT = "2", e.LINKED_EXTERNAL = "3", e.LINKED_LINE = "4", e.LINE = "5", e.EXTERNAL = "6", e.GUEST = "7", e.INTERNAL_LINE_OA = "8", e.INTERNAL_MAIL = "9", e.EXTERNAL_LINE_OA = "10", e.EXTERNAL_MAIL = "11", e.NONE = ""
            }(E || (E = {})),
            function(e) {
                e[e.ALL = 100] = "ALL", e[e.NORMAL = 0] = "NORMAL", e[e.IN_HOUSE = 1] = "IN_HOUSE", e[e.SECRET = 2] = "SECRET", e[e.PRIVATE = 3] = "PRIVATE"
            }(_ || (_ = {})),
            function(e) {
                e.MAIL = "0", e.MESSAGE = "1"
            }(A || (A = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE", e.NONE = "NONE"
            }(N || (N = {})),
            function(e) {
                e[e.MAIL = 0] = "MAIL", e[e.MESSAGE = 1] = "MESSAGE"
            }(O || (O = {})),
            function(e) {
                e.MAIL = "mail", e.MESSAGE = "message"
            }(S || (S = {})),
            function(e) {
                e.DOMAIN = "DOMAIN", e.MEMBER = "MEMBER", e.DISUSE = "DISUSE"
            }(I || (I = {}));
            var j = new M;
            t.g = j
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
                    l = void 0 === c ? "get" : c,
                    u = e.target,
                    s = void 0 === u ? n : u,
                    d = e.contentType,
                    f = "GET" === l.toUpperCase() ? e.params : e.data;
                if (!Object(r.b)(o)) throw new Error("Invalid URL: ".concat(o));
                if (n) {
                    var m = document.getElementById(n);
                    m || ((m = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(m)), m.setAttribute("style", "display:none;"), m.setAttribute("name", "".concat(s))
                }
                var v = document.getElementById(a);
                v ? v.innerHTML = "" : ((v = document.createElement("form")).setAttribute("id", a), document.body.appendChild(v)), v.setAttribute("style", "display:none;"), v.setAttribute("action", o), v.setAttribute("method", l), v.setAttribute("target", null != s ? s : "_self"), d && v.setAttribute("enctype", d), (v = i(v, f || {})).submit()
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
        2648: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                o = n(214),
                i = n(7),
                c = n.n(i),
                l = n(140),
                u = n(139),
                s = n(1720),
                d = n(143),
                f = n(1715),
                m = n(1703),
                v = n(1693),
                p = n(1727),
                h = n(85),
                b = n.n(h),
                y = n(1694),
                w = n(1717),
                g = n(6),
                E = function(e) {
                    return 0 === e ? "" : e >= 1073741824 ? "".concat(Math.floor(e / 1024 / 1024 / 1024 * 10) / 10, "GB") : e >= 1048576 ? "".concat(Math.floor(e / 1024 / 1024 * 10) / 10, "MB") : "".concat(Math.floor(e / 1024 * 10) / 10, "KB")
                };

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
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
            var N = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                O = g.a.AUDIT_URL,
                S = "".concat(O, "/archive/watch/api/v2/download"),
                I = function(e) {
                    var t = e.opened,
                        n = e.onClose,
                        o = e.downloadType,
                        i = e.downloadSn,
                        l = e.roomId,
                        f = e.title,
                        m = e.fileSize,
                        v = e.issueName,
                        p = _(Object(r.useState)({}), 2),
                        h = p[0],
                        g = p[1],
                        A = Object(u.a)().t,
                        O = Object(w.b)({
                            href: S
                        }),
                        I = function(e, t) {
                            return {
                                method: "get",
                                headers: {
                                    accept: "application/vnd.ms-excel,text/csv;"
                                },
                                responseType: "blob",
                                params: {
                                    fileName: e,
                                    filePath: t,
                                    issueName: v,
                                    issueType: o
                                },
                                paramsSerializer: function(e) {
                                    return b.a.stringify(e)
                                }
                            }
                        };
                    return Object(r.useEffect)((function() {
                        void 0 !== i && s.g.getDownloadPath({
                            downloadSn: i,
                            roomId: l
                        }).then((function(e) {
                            g(e.data)
                        }))
                    }), [i]), !t || c.a.isEmpty(h) ? null : a.a.createElement(y.a, {
                        className: "layer_container"
                    }, a.a.createElement("div", {
                        className: "ly_common ly_page ly_fadein ly_archive "
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, o === s.d.MESSAGE ? A("archive.down.download_message") : A("archive.down.download_mail")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("p", {
                        className: "desc"
                    }, o === s.d.MESSAGE ? A("archive.down.message_size_desc") : A("archive.down.mail_size_desc")), a.a.createElement("div", {
                        className: "cont"
                    }, a.a.createElement("h4", {
                        className: "file_name"
                    }, f || ""), a.a.createElement("div", {
                        className: "tb_info"
                    }, a.a.createElement("span", {
                        className: "txt"
                    }, A("archive.down.result_desc"), " ", a.a.createElement("em", null, E(m)))), a.a.createElement("div", {
                        className: "lw_table tb_cols"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, A("archive.down.fileName")), a.a.createElement("div", {
                        className: "lw_th volume"
                    }, A("archive.down.fileSize")), a.a.createElement("div", {
                        className: "lw_th file"
                    }, A("archive.down.download"))), a.a.createElement("div", {
                        className: "tbody"
                    }, h.pathSizeList.map((function(e, t) {
                        var n = function(e, t) {
                            var n = t.split("/"),
                                r = n[n.length - 1],
                                a = r.split(".")[r.split(".").length - 1],
                                o = r.match(/(\d+)./),
                                i = o && o.length > 1 ? o[1] : 0,
                                c = "Text";
                            return r.match(/forwardmsg_attach/) ? c = "Binded Message_Files" : r.match(/forwardmsg/) ? c = "Binded Message" : r.match(/attach/) && (c = "All Files"), "".concat(e, "_").concat(c, "(").concat(i, ").").concat(a)
                        }(f, e.path);
                        return a.a.createElement("div", {
                            className: "lw_tr",
                            key: t
                        }, a.a.createElement("div", {
                            className: "lw_td"
                        }, a.a.createElement("input", {
                            type: "checkbox",
                            id: "chk_".concat(t),
                            name: "mailfile"
                        }), a.a.createElement("label", {
                            htmlFor: "chk_".concat(t)
                        }, n)), a.a.createElement("div", {
                            className: "lw_td volume"
                        }, E(e.size)), a.a.createElement("div", {
                            className: "lw_td file"
                        }, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                return N(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var r;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, d.b.checkSessionId();
                                            case 2:
                                                r = I(n, e.path), O(r);
                                            case 4:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        }, A("archive.down.download"))))
                    })))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: n
                    }, A("common.close"))))
                };

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return j(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? j(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var k = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                L = function() {
                    var e = Object(u.a)().t,
                        t = M(Object(r.useState)(), 2),
                        n = t[0],
                        i = t[1],
                        f = M(Object(r.useState)(1), 2),
                        h = f[0],
                        b = f[1],
                        y = Object(r.useRef)(null),
                        w = M(Object(r.useState)({}), 2),
                        g = w[0],
                        _ = w[1],
                        A = M(Object(r.useState)(!1), 2),
                        N = A[0],
                        O = A[1],
                        S = function() {
                            s.g.getDownloadList({
                                startOffset: 1 + 20 * (h - 1),
                                countLimit: 20,
                                currentPage: h
                            }).then((function(e) {
                                e.data && i({
                                    downloadList: e.data.downloadList,
                                    totalCount: e.data.totalCount
                                })
                            }))
                        };
                    Object(r.useEffect)((function() {
                        S()
                    }), []), Object(r.useEffect)((function() {
                        c.a.isEmpty(n) || (window.scrollTo(0, 0), y.current && (y.current.scrollTop = 0), S())
                    }), [h]);
                    var j = Object(m.e)((function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return j.close()
                            }
                        }, e("common.close"))
                    }));
                    return a.a.createElement(v.c, {
                        breadcrumbs: [{
                            label: e("gnb.archive")
                        }]
                    }, a.a.createElement(v.b, {
                        className: "archive fix_layout",
                        bodyClassName: "ly_support",
                        guide: "/adm-acvdownload-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        title: e("lnb.archive.download")
                    }, a.a.createElement("div", {
                        className: "tb_wrap"
                    }, a.a.createElement("div", {
                        className: "tb_info_area"
                    }, a.a.createElement("p", {
                        className: "txt"
                    }, e("archive.down.result_desc"), " ", a.a.createElement("em", null, (null == n ? void 0 : n.totalCount) || 0))), a.a.createElement("div", {
                        className: "lw_table tb_cols_multihead_head tb_download"
                    }, a.a.createElement("div", {
                        className: "lw_tr thead"
                    }, a.a.createElement("div", {
                        className: "lw_th type"
                    }, e("archive.down.issue_type")), a.a.createElement("div", {
                        className: "lw_th"
                    }, e("archive.down.downloadname")), a.a.createElement("div", {
                        className: "lw_th state"
                    }, e("archive.down.status")), a.a.createElement("div", {
                        className: "lw_th size"
                    }, e("archive.down.fileSize")), a.a.createElement("div", {
                        className: "lw_th downtime"
                    }, e("archive.down.available_time")), a.a.createElement("div", {
                        className: "lw_th downtime"
                    }, e("archive.down.request_time")), a.a.createElement("div", {
                        className: "lw_th requester"
                    }, e("archive.down.requestor")))), a.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: y
                    }, a.a.createElement("div", {
                        className: "lw_table tb_cols_multihead tb_download"
                    }, n ? 0 === (null == n ? void 0 : n.downloadList.length) ? a.a.createElement(o.h, {
                        icon: "data",
                        desc: e("archive.down.no_result")
                    }) : n.downloadList.map((function(t) {
                        return a.a.createElement("div", {
                            className: "lw_tr",
                            key: t.downloadSn
                        }, a.a.createElement("div", {
                            className: "lw_td type"
                        }, t.downloadType === s.d.MAIL ? e("archive.mail") : e("archive.message")), a.a.createElement("div", {
                            className: "lw_td"
                        }, a.a.createElement("p", {
                            className: "tit"
                        }, a.a.createElement("strong", null, t.title))), a.a.createElement("div", {
                            className: "lw_td state"
                        }, t.fileCount > 0 && t.availableTime > 0 ? a.a.createElement("button", {
                            type: "button",
                            className: "btn_download",
                            onClick: function() {
                                return k(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, d.b.checkSessionId();
                                            case 2:
                                                _(Object.assign({}, t)), O(!0);
                                            case 4:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, e("archive.down.download")) : e("archive.down.status_ready")), a.a.createElement("div", {
                            className: "lw_td size"
                        }, E(t.fileSize)), a.a.createElement("div", {
                            className: "lw_td downtime",
                            title: e("archive.down.available_time")
                        }, t.availableTime ? l.DateTime.fromSeconds(t.availableTime).toFormat("yyyy.LL.dd HH:mm") : ""), a.a.createElement("div", {
                            className: "lw_td downtime"
                        }, l.DateTime.fromSeconds(t.requestTime).toFormat("yyyy.LL.dd HH:mm")), a.a.createElement("div", {
                            className: "lw_td requester"
                        }, t.requestorRaw ? a.a.createElement(o.b, {
                            className: "name",
                            onClick: function() {
                                return j.open({
                                    id: t.requestorRaw
                                })
                            }
                        }, t.requestorName) : t.requestor))
                    })) : null))), n && n.totalCount > 0 && a.a.createElement(p.c, {
                        itemTotal: n.totalCount,
                        itemMaxCountPerPage: 20,
                        page: h,
                        onChangePage: b
                    }), a.a.createElement(I, Object.assign({
                        opened: N
                    }, g, {
                        onClose: function() {
                            return O(!1)
                        }
                    }))))
                };
            t.default = function() {
                return a.a.createElement(f.a, null, a.a.createElement(L, null))
            }
        }
    }
]);
//# sourceMappingURL=1227.b958430b274babdfbc4a.js.map