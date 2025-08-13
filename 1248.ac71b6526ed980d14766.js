(window.webpackJsonp = window.webpackJsonp || []).push([
    [1248], {
        1717: function(t, e, n) {
            "use strict";
            n.d(e, "b", (function() {
                return c
            })), n.d(e, "a", (function() {
                return d
            }));
            var r = n(0),
                o = n(45),
                i = n(28),
                u = n(1723),
                a = n(1738);

            function c() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    e = Object(r.useContext)(a.a),
                    n = (null == t ? void 0 : t.isPublic) ? "public" : (null == e ? void 0 : e.menuCode) || "public",
                    u = l(t) ? t.href : void 0;
                return function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return d(Object.assign(Object.assign(Object.assign({}, t), e), {
                        isMobile: i.a && o.isMobile,
                        url: u || "/api/".concat(n).concat(null == e ? void 0 : e.url)
                    }))
                }
            }

            function d(t) {
                var e = t.url;
                t.isMobile && !e.includes("#w_download") && (e += "#w_download");
                var n = t.method || "get",
                    r = function(t) {
                        return "post" === t.method || "POST" === t.method
                    }(t) ? t.data : t.params,
                    o = document.getElementById("downloadModuleIframe"),
                    i = document.getElementById("downloadModuleForm");
                o || (o = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), i ? i.innerHTML = "" : (i = document.createElement("form")).setAttribute("id", "downloadModuleForm"), t.isMobile || (o.setAttribute("style", "display:none;"), o.setAttribute("name", "download_frame"), document.body.appendChild(o)), i.setAttribute("style", "display:none;"), t.isMobile || i.setAttribute("target", "download_frame"), i.setAttribute("action", e), i.setAttribute("method", n), t.contentType && i.setAttribute("enctype", t.contentType), i = Object(u.a)(i, r || {}), document.body.appendChild(i), i.submit()
            }

            function l(t) {
                return "string" == typeof t.href
            }
        },
        1718: function(t, e, n) {
            "use strict";
            n.d(e, "b", (function() {
                return r
            })), n.d(e, "a", (function() {
                return o
            }));
            var r = function(t) {
                    if (!t) return !1;
                    try {
                        var e = new URL(t);
                        return ["http:", "https:"].includes(e.protocol)
                    } catch (t) {
                        return !1
                    }
                },
                o = function(t) {
                    if (!t) return !1;
                    try {
                        var e = new URL(t);
                        return Boolean(e)
                    } catch (t) {
                        return !1
                    }
                }
        },
        1723: function(t, e, n) {
            "use strict";
            n.d(e, "b", (function() {
                return o
            })), n.d(e, "a", (function() {
                return u
            }));
            var r = n(1718);

            function o(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = e.iframe,
                    o = e.form,
                    i = t.url,
                    a = t.method,
                    c = void 0 === a ? "get" : a,
                    d = t.target,
                    l = void 0 === d ? n : d,
                    s = t.contentType,
                    f = "GET" === c.toUpperCase() ? t.params : t.data;
                if (!Object(r.b)(i)) throw new Error("Invalid URL: ".concat(i));
                if (n) {
                    var m = document.getElementById(n);
                    m || ((m = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(m)), m.setAttribute("style", "display:none;"), m.setAttribute("name", "".concat(l))
                }
                var b = document.getElementById(o);
                b ? b.innerHTML = "" : ((b = document.createElement("form")).setAttribute("id", o), document.body.appendChild(b)), b.setAttribute("style", "display:none;"), b.setAttribute("action", i), b.setAttribute("method", c), b.setAttribute("target", null != l ? l : "_self"), s && b.setAttribute("enctype", s), (b = u(b, f || {})).submit()
            }

            function i(t, e) {
                var n = document.createElement("input");
                return n.setAttribute("name", t), n.setAttribute("value", e), n
            }

            function u(t, e) {
                return Object.keys(e).forEach((function(n) {
                    var r = e[n];
                    if (Array.isArray(r)) r.forEach((function(e) {
                        t.appendChild(i(n, e))
                    }));
                    else {
                        var o = i(n, r);
                        t.appendChild(o)
                    }
                })), t
            }
        },
        2651: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(0),
                o = n.n(r),
                i = n(10),
                u = n(46),
                a = n(110),
                c = n(1717),
                d = n(1735);

            function l(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var n = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != n) {
                        var r, o, i, u, a = [],
                            c = !0,
                            d = !1;
                        try {
                            if (i = (n = n.call(t)).next, 0 === e) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = i.call(n)).done) && (a.push(r.value), a.length !== e); c = !0);
                        } catch (t) {
                            d = !0, o = t
                        } finally {
                            try {
                                if (!c && null != n.return && (u = n.return(), Object(u) !== u)) return
                            } finally {
                                if (d) throw o
                            }
                        }
                        return a
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return s(t, e);
                        var n = {}.toString.call(t).slice(8, -1);
                        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var n = 0, r = Array(e); n < e; n++) r[n] = t[n];
                return r
            }
            var f = /^(\d{4}-\d{2}-\d{2})[+\s](\d{2}:\d{2}:\d{2})$/,
                m = function() {
                    var t = Object(c.b)({
                            isPublic: !0
                        }),
                        e = l(Object(d.b)(), 1)[0],
                        n = f.test(e.requestDateTime) ? e.requestDateTime.replace("+", " ") : "";
                    return Object(r.useEffect)((function() {
                        n && u.h.getValidationOfAsyncDownload(n).then((function() {
                            t({
                                method: "get",
                                url: "/admin/security/devices/download/async",
                                params: {
                                    requestDateTime: n
                                }
                            })
                        })).catch((function(t) {
                            var e;
                            401 === (null === (e = t.response) || void 0 === e ? void 0 : e.status) ? Object(a.c)() : window.alert(i.a.t("devicestatus.download.browser.alert"))
                        }))
                    }), [n]), o.a.createElement(o.a.Fragment, null)
                };
            e.default = function() {
                return o.a.createElement(m, null)
            }
        }
    }
]);
//# sourceMappingURL=1248.ac71b6526ed980d14766.js.map