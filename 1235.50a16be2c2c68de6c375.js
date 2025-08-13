(window.webpackJsonp = window.webpackJsonp || []).push([
    [1235], {
        1709: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return r
            })), a.d(t, "g", (function() {
                return l
            })), a.d(t, "c", (function() {
                return i
            })), a.d(t, "b", (function() {
                return s
            })), a.d(t, "d", (function() {
                return o
            })), a.d(t, "f", (function() {
                return u
            })), a.d(t, "e", (function() {
                return m
            }));
            var n = a(140),
                r = ["byte", "KB", "MB", "GB", "TB"];

            function l(e, t) {
                var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "byte",
                    n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
                if ("number" != typeof e) return e;
                var l = r.findIndex((function(e) {
                        return e === a
                    })),
                    i = r.findIndex((function(e) {
                        return e === t
                    }));
                return (e / Math.pow(1024, i - l)).toFixed(n)
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "byte",
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                return "number" != typeof e ? e : s(c(t, e), a)
            }

            function c(e, t) {
                return "KB" === e ? 1024 * t : "MB" === e ? 1024 * t * 1024 : "GB" === e ? 1024 * t * 1024 * 1024 : t
            }

            function s(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                return e > Math.pow(1024, 4) ? "".concat((e / Math.pow(1024, 4)).toFixed(a)).concat(t, "TB") : e >= Math.pow(1024, 3) ? "".concat((e / Math.pow(1024, 3)).toFixed(a)).concat(t, "GB") : e >= Math.pow(1024, 2) ? "".concat((e / Math.pow(1024, 2)).toFixed(a)).concat(t, "MB") : "".concat((e / 1024).toFixed(a)).concat(t, "KB")
            }

            function o(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. L. d. HH:mm",
                    a = arguments.length > 2 ? arguments[2] : void 0;
                if ("number" != typeof e) return e;
                var r = Object.assign({}, a ? {
                    zone: a
                } : {});
                return n.DateTime.fromMillis(e, r).toFormat(t)
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy-MM-dd HH:mm";
                return e ? n.DateTime.fromISO(e).toFormat(t) : ""
            }

            function m(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
                return (Number(e) || 0).toFixed(t)
            }
        },
        1717: function(e, t, a) {
            "use strict";
            a.d(t, "b", (function() {
                return s
            })), a.d(t, "a", (function() {
                return o
            }));
            var n = a(0),
                r = a(45),
                l = a(28),
                i = a(1723),
                c = a(1738);

            function s() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(n.useContext)(c.a),
                    a = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    i = u(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return o(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: l.a && r.isMobile,
                        url: i || "/api/".concat(a).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function o(e) {
                var t = e.url;
                e.isMobile && !t.includes("#w_download") && (t += "#w_download");
                var a = e.method || "get",
                    n = function(e) {
                        return "post" === e.method || "POST" === e.method
                    }(e) ? e.data : e.params,
                    r = document.getElementById("downloadModuleIframe"),
                    l = document.getElementById("downloadModuleForm");
                r || (r = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), l ? l.innerHTML = "" : (l = document.createElement("form")).setAttribute("id", "downloadModuleForm"), e.isMobile || (r.setAttribute("style", "display:none;"), r.setAttribute("name", "download_frame"), document.body.appendChild(r)), l.setAttribute("style", "display:none;"), e.isMobile || l.setAttribute("target", "download_frame"), l.setAttribute("action", t), l.setAttribute("method", a), e.contentType && l.setAttribute("enctype", e.contentType), l = Object(i.a)(l, n || {}), document.body.appendChild(l), l.submit()
            }

            function u(e) {
                return "string" == typeof e.href
            }
        },
        1718: function(e, t, a) {
            "use strict";
            a.d(t, "b", (function() {
                return n
            })), a.d(t, "a", (function() {
                return r
            }));
            var n = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return ["http:", "https:"].includes(t.protocol)
                    } catch (e) {
                        return !1
                    }
                },
                r = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return Boolean(t)
                    } catch (e) {
                        return !1
                    }
                }
        },
        1723: function(e, t, a) {
            "use strict";
            a.d(t, "b", (function() {
                return r
            })), a.d(t, "a", (function() {
                return i
            }));
            var n = a(1718);

            function r(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    a = t.iframe,
                    r = t.form,
                    l = e.url,
                    c = e.method,
                    s = void 0 === c ? "get" : c,
                    o = e.target,
                    u = void 0 === o ? a : o,
                    m = e.contentType,
                    d = "GET" === s.toUpperCase() ? e.params : e.data;
                if (!Object(n.b)(l)) throw new Error("Invalid URL: ".concat(l));
                if (a) {
                    var f = document.getElementById(a);
                    f || ((f = document.createElement("iframe")).setAttribute("id", a), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("name", "".concat(u))
                }
                var b = document.getElementById(r);
                b ? b.innerHTML = "" : ((b = document.createElement("form")).setAttribute("id", r), document.body.appendChild(b)), b.setAttribute("style", "display:none;"), b.setAttribute("action", l), b.setAttribute("method", s), b.setAttribute("target", null != u ? u : "_self"), m && b.setAttribute("enctype", m), (b = i(b, d || {})).submit()
            }

            function l(e, t) {
                var a = document.createElement("input");
                return a.setAttribute("name", e), a.setAttribute("value", t), a
            }

            function i(e, t) {
                return Object.keys(t).forEach((function(a) {
                    var n = t[a];
                    if (Array.isArray(n)) n.forEach((function(t) {
                        e.appendChild(l(a, t))
                    }));
                    else {
                        var r = l(a, n);
                        e.appendChild(r)
                    }
                })), e
            }
        },
        2588: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return we
            }));
            var n = a(0),
                r = a.n(n),
                l = a(21),
                i = a.n(l),
                c = a(139),
                s = a(1699),
                o = a(15),
                u = a(1693),
                m = a(214),
                d = a(1737),
                f = a(44),
                b = a(175),
                v = a(2020),
                y = a(1709),
                p = {
                    serviceCd: "LINK"
                },
                E = a(10),
                h = a(1717),
                k = a(216);

            function N(e) {
                switch (e) {
                    case "RENAME":
                        return E.a.t("audit.log.drive.actionType.RN");
                    case "ACCESS":
                        return E.a.t("security.drivelinks.lbl.acces");
                    case "DOWNLOAD":
                        return E.a.t("audit.log.drive.actionType.DN");
                    case "UPLOAD":
                        return E.a.t("audit.log.drive.actionType.UP");
                    case "DELETE":
                        return E.a.t("audit.log.drive.actionType.RM");
                    case "CREATE_FOLDER":
                        return E.a.t("security.drivelinks.lbl.newfolder");
                    case "PREVIEW":
                        return E.a.t("drive.comm.label.preview");
                    case "OVERWRITE":
                        return E.a.t("security.drivelinks.lbl.overwrote");
                    case "MOVE":
                        return E.a.t("security.drivelinks.lbl.move");
                    case "COPY":
                        return E.a.t("security.drivelinks.lbl.copy");
                    default:
                        return ""
                }
            }
            var _ = function(e) {
                    var t = e.actor,
                        a = e.action,
                        n = e.fileName,
                        l = e.actionTime,
                        i = Object(c.a)().t,
                        s = Object(o.e)().data.timezone,
                        u = Object(y.d)(l, "yyyy. L. d. HH:mm", s);
                    return r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td user",
                        title: i("security.drivelinks.linkinfo.accessinfo.lbl.user")
                    }, r.a.createElement("span", {
                        className: "user_name",
                        title: t.name || t.email || t.ip
                    }, t.name || t.email || t.ip)), r.a.createElement("div", {
                        className: "lw_td file",
                        title: i("security.drivelinks.lbl.name")
                    }, r.a.createElement("span", {
                        className: "file_name",
                        title: n
                    }, n)), r.a.createElement("div", {
                        className: "lw_td act",
                        title: i("security.drivelinks.linkinfo.accessinfo.lbl.action")
                    }, r.a.createElement("span", {
                        title: N(a)
                    }, " ", N(a))), r.a.createElement("div", {
                        className: "lw_td date",
                        title: i("security.drivelinks.linkinfo.accessinfo.lbl.time")
                    }, r.a.createElement("span", {
                        title: u
                    }, u)))
                },
                g = function(e) {
                    var t, a = e.linkNo,
                        n = Object(c.a)().t,
                        l = Object(k.c)((function() {
                            return d.a.getLinkHistory(a, {
                                count: 100
                            }).then((function(e) {
                                return e.data
                            }))
                        })),
                        i = Object(h.b)({
                            href: null === (t = null == l ? void 0 : l._links[0]) || void 0 === t ? void 0 : t.href,
                            method: "get",
                            params: p
                        }),
                        s = (null == l ? void 0 : l.items) || [];
                    return l ? r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                        className: "sub_title"
                    }, n("security.drivelinks.linkinfo.accessinfo.header")), r.a.createElement(m.c, null, r.a.createElement(m.c.Message, null, n("security.drivelinks.linkinfo.accessinfo.tooltip"))), r.a.createElement("div", {
                        className: "tb_wrap"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_access_head"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th user"
                    }, n("security.drivelinks.linkinfo.accessinfo.lbl.user")), r.a.createElement("div", {
                        className: "lw_th file"
                    }, n("security.drivelinks.lbl.name")), r.a.createElement("div", {
                        className: "lw_th act"
                    }, n("security.drivelinks.linkinfo.accessinfo.lbl.action")), r.a.createElement("div", {
                        className: "lw_th date"
                    }, n("security.drivelinks.linkinfo.accessinfo.lbl.time")))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_access"
                    }, s.map((function(e) {
                        return r.a.createElement(_, Object.assign({
                            key: e.linkHistoryId
                        }, e))
                    })))), !s.length && r.a.createElement("div", {
                        className: "no_result link_access",
                        style: {
                            display: "block"
                        }
                    }, r.a.createElement("p", null, n("security.drivelinks.linkinfo.accessinfo.text.none")))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_download",
                        onClick: function() {
                            return i()
                        }
                    }, n("security.drivelinks.linkinfo.accessinfo.btn.download")))) : null
                };

            function w(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            s = !0,
                            o = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return O(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? O(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var j = function(e) {
                var t, a, l = e.linkNo,
                    i = Object(c.a)().t,
                    s = Object(o.e)().data.timezone,
                    u = w(Object(n.useState)(null), 2),
                    m = u[0],
                    f = u[1];
                if (Object(n.useEffect)((function() {
                        d.a.getLinkFile(l).then((function(e) {
                            var t = e.data;
                            f(t)
                        })).catch((function(e) {
                            console.log(e), f(null)
                        }))
                    }), []), null === m) return null;
                var b = m.filePath,
                    v = m.fileName,
                    p = m.fileType,
                    E = m.driveType,
                    h = "FOLDER" === p,
                    k = h ? i("org.orginfo.opn.drive") : "".concat(null === (a = null === (t = null == v ? void 0 : v.split(".")) || void 0 === t ? void 0 : t.pop()) || void 0 === a ? void 0 : a.toUpperCase(), "  ").concat(i("security.drivelinks.lbl.file"));
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                    className: "sub_title"
                }, i("security.drivelinks.linkinfo.header.file_folder")), r.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("security.drivelinks.lbl.name2")), r.a.createElement("div", {
                    className: "lw_td"
                }, v)), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("security.drivelinks.linkinfo.lbl.type")), r.a.createElement("div", {
                    className: "lw_td"
                }, k)), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("security.drivelinks.linkinfo.lbl.size")), r.a.createElement("div", {
                    className: "lw_td"
                }, h ? "-" : Object(y.c)(m.fileSize))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("security.drivelinks.linkinfo.lbl.directory.tit")), r.a.createElement("div", {
                    className: "lw_td"
                }, "".concat("COLLABO_DRIVE" === E ? i("security.drivelinks.linkinfo.lbl.directory.decs2") : "MY_DRIVE" === E ? i("security.drivelinks.linkinfo.lbl.directory.decs1") : "SHARE_DRIVE" === E ? i("audit.log.admin.detail.drive_group_folder.useOfficeFolder") : null).concat(b.split("/").join(" / ")))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("security.drivelinks.linkinfo.lbl.uploaddate")), r.a.createElement("div", {
                    className: "lw_td"
                }, Object(y.d)(m.createdTime, "yyyy.MM.dd", s))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, i("security.drivelinks.linkinfo.lbl.modifydate")), r.a.createElement("div", {
                    className: "lw_td"
                }, Object(y.d)(m.modifiedTime, "yyyy.MM.dd", s)))))
            };

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            s = !0,
                            o = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return A(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? A(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function A(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var I = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, l) {
                    function i(e) {
                        try {
                            s(n.next(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function c(e) {
                        try {
                            s(n.throw(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function s(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(i, c)
                    }
                    s((n = n.apply(e, t || [])).next())
                }))
            };

            function C(e) {
                var t = this,
                    a = e.shouldRequestBackPage,
                    l = Object(c.a)().t,
                    i = Object(o.e)().data.timezone,
                    s = Object(u.g)(),
                    p = s.params,
                    E = s.state,
                    h = p.id,
                    k = S(Object(n.useState)(null != E ? E : {}), 2),
                    N = k[0],
                    _ = k[1],
                    w = N.createUserName,
                    O = void 0 === w ? "" : w,
                    A = N.expireTime,
                    C = void 0 === A ? 0 : A,
                    T = N.linkType,
                    M = void 0 === T ? "" : T,
                    F = N.linkUrl,
                    D = void 0 === F ? "" : F,
                    x = N.securityLinkMembers,
                    L = void 0 === x ? [] : x,
                    R = S(Object(n.useState)(L), 2),
                    P = R[0],
                    U = R[1];
                return Object(n.useEffect)((function() {
                    return E || function e(a) {
                            return I(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, l, i;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, b.a.show(), t.next = 4, d.a.getLinkResources(Object.assign({
                                                serviceCd: "LINK"
                                            }, null != a ? a : {}));
                                        case 4:
                                            if (n = t.sent, r = n.items, l = n.nextCursor, !(i = r.find((function(e) {
                                                    return e.linkId === h
                                                })))) {
                                                t.next = 12;
                                                break
                                            }
                                            return _(i), U(i.securityLinkMembers), t.abrupt("return");
                                        case 12:
                                            if (l !== v.a) {
                                                t.next = 14;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 14:
                                            return t.next = 16, e(Object.assign(Object.assign({}, a), {
                                                cursor: l || ""
                                            }));
                                        case 16:
                                            return t.prev = 16, b.a.hide(), t.finish(16);
                                        case 19:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, , 16, 19]
                                ])
                            })))
                        }(),
                        function() {
                            a && a()
                        }
                }), []), r.a.createElement(u.d, {
                    title: l("security.drivelinks.linkinfo.lyrtit"),
                    className: "security"
                }, r.a.createElement("div", {
                    className: "drive_link_detail"
                }, r.a.createElement("div", {
                    className: "lw_table tb_rows_drop"
                }, r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("security.drivelinks.linkinfo.lbl.creator")), r.a.createElement("div", {
                    className: "lw_td"
                }, O)), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("drive.common.lbl.linklife")), r.a.createElement("div", {
                    className: "lw_td"
                }, C ? Object(y.d)(C, "yyyy.MM.dd", i) : l("common.none"))), r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("security.drivelinks.linkinfo.lbl.link")), r.a.createElement("div", {
                    className: "lw_td"
                }, D && r.a.createElement("div", {
                    className: "link_cover"
                }, r.a.createElement("a", {
                    href: D,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "link"
                }, D), r.a.createElement(m.d, {
                    label: l("security.drivelinks.btn.deletelink"),
                    color: "red",
                    size: "small",
                    onClick: function() {
                        return I(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, Object(f.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: l("security.drivelinks.alert.confirmdeletelink"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 3:
                                        return b.a.show(), e.next = 6, d.a.deleteLinkFile(h);
                                    case 6:
                                        window.history.back();
                                    case 7:
                                        return e.prev = 7, b.a.hide(), e.finish(7);
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 7, 10]
                            ])
                        })))
                    }
                })))), "SECURITY" === M && r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_th"
                }, l("security.drivelinks.linkinfo.lbl.emails")), r.a.createElement("div", {
                    className: "lw_td"
                }, 0 !== P.length && r.a.createElement("ul", {
                    className: "link_list"
                }, P.map((function(e) {
                    return r.a.createElement("li", {
                        key: e.email
                    }, r.a.createElement("span", null, e.email), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: function() {
                            return a = e.email, I(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return t = P.filter((function(e) {
                                                return e.email !== a
                                            })), e.prev = 1, e.next = 4, Object(f.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: l("security.drivelinks.alert.confirmdeletemail"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            return b.a.show(), e.next = 7, d.a.patchLinkMember(h, t.map((function(e) {
                                                return e.email
                                            })));
                                        case 7:
                                            U(t);
                                        case 8:
                                            return e.prev = 8, b.a.hide(), e.finish(8);
                                        case 11:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [1, , 8, 11]
                                ])
                            })));
                            var a
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, l("security.drivelinks.btn.deletelink"))))
                })))))), r.a.createElement(j, {
                    linkNo: h
                }), r.a.createElement(g, {
                    linkNo: h
                })))
            }
            var T = a(140),
                M = a(1713),
                F = a(1727),
                D = a(1691),
                x = a(1692);

            function L(e) {
                switch (e) {
                    case "SECURITY":
                        return r.a.createElement(D.a, null, (function(e) {
                            return e("security.drivelinks.auth.opn.otp")
                        }));
                    case "PUBLIC":
                        return r.a.createElement(D.a, null, (function(e) {
                            return e("security.drivelinks.auth.opn.anyone")
                        }));
                    case "PASSWORD":
                        return r.a.createElement(D.a, null, (function(e) {
                            return e("security.drivelinks.auth.opn.password")
                        }));
                    case "OFFICE":
                        return r.a.createElement(D.a, null, (function(e) {
                            return e("security.drivelinks.auth.opn.companyid")
                        }));
                    default:
                        return ""
                }
            }
            var R = function(e) {
                    var t = e.securityLinkMembers,
                        a = void 0 === t ? [] : t;
                    return a.length ? 1 === a.length ? r.a.createElement("span", {
                        className: "email ellipsis",
                        title: a[0].email
                    }, a[0].email) : r.a.createElement("span", {
                        className: "email ellipsis"
                    }, r.a.createElement(x.a, {
                        i18nKey: "contact.alert.multiple_members",
                        values: {
                            name: a[0].email,
                            N: a.length - 1
                        }
                    })) : null
                },
                P = function(e) {
                    var t = e.fileName,
                        a = e.linkType,
                        l = e.linkId,
                        i = e.createUserEmail,
                        s = e.createUserName,
                        m = e.linkUrl,
                        b = e.securityLinkMembers,
                        v = e.createdTime,
                        p = e.expireTime,
                        h = e.afterDelete,
                        k = Object(c.a)().t,
                        N = Object(o.e)().data.timezone,
                        _ = Object(u.f)(),
                        g = Object(n.useCallback)((function() {
                            Object(f.c)((function(e, t) {
                                return {
                                    type: "alert",
                                    title: E.a.t("security.drivelinks.alert.confirmdeletelink"),
                                    onConfirm: e,
                                    onCancel: t
                                }
                            })).then((function() {
                                d.a.deleteLinkFile(l).then(h)
                            }))
                        }), [l, h]),
                        w = Object(n.useCallback)((function(e) {
                            e.preventDefault(), _.push("#detail/".concat(l), {
                                createUserName: s,
                                expireTime: p,
                                linkType: a,
                                linkUrl: m,
                                securityLinkMembers: b
                            })
                        }), [l]);
                    return r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_td file"
                    }, r.a.createElement("strong", {
                        className: "file_name"
                    }, t)), r.a.createElement("div", {
                        className: "lw_td user",
                        title: k("security.drivelinks.linkinfo.lbl.creator")
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("span", {
                        className: "name"
                    }, s), r.a.createElement("a", {
                        className: "ellipsis email",
                        title: i
                    }, i))), r.a.createElement("div", {
                        className: "lw_td date",
                        title: k("security.drivelinks.lbl.date")
                    }, Object(y.d)(v, "yyyy. L. d. HH:mm", N)), r.a.createElement("div", {
                        className: "lw_td authority",
                        title: k("security.drivelinks.lbl.auth")
                    }, r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("span", {
                        className: "txt"
                    }, L(a)), r.a.createElement(R, {
                        securityLinkMembers: b
                    }))), r.a.createElement("div", {
                        className: "lw_td information",
                        title: k("security.drivelinks.lbl.info")
                    }, r.a.createElement("a", {
                        href: "#detail/".concat(l),
                        onClick: w,
                        className: "link"
                    }, k("security.drivelinks.btn.viewdetail"))), r.a.createElement("div", {
                        className: "lw_td manage",
                        title: k("security.drivelinks.lbl.manage")
                    }, r.a.createElement("div", {
                        className: "task"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: g
                    }, k("security.drivelinks.btn.deletelink")))))
                },
                U = function(e) {
                    var t = e.isSearched,
                        a = Object(c.a)().t;
                    return t ? r.a.createElement(m.h, {
                        icon: "search",
                        desc: a("security.drivelinks.search.alert.noresult")
                    }) : r.a.createElement(m.h, {
                        icon: "data",
                        desc: a("security.drivelinks.search.alert.noresult2")
                    })
                },
                B = function(e) {
                    var t = e.items,
                        a = e.reload,
                        n = e.isSearched,
                        l = Object(c.a)().t;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "lw_table tb_security_cols_multi_head tb_security_drive"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th file"
                    }, l("security.drivelinks.lbl.name")), r.a.createElement("div", {
                        className: "lw_th user"
                    }, l("security.drivelinks.lbl.creator")), r.a.createElement("div", {
                        className: "lw_th date"
                    }, l("security.drivelinks.lbl.date")), r.a.createElement("div", {
                        className: "lw_th authority"
                    }, l("security.drivelinks.lbl.auth")), r.a.createElement("div", {
                        className: "lw_th information"
                    }, l("security.drivelinks.lbl.info")), r.a.createElement("div", {
                        className: "lw_th manage"
                    }, l("security.drivelinks.lbl.manage")))), r.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_security_cols_multi tb_security_drive"
                    }, t && t.map((function(e) {
                        return r.a.createElement(P, Object.assign({
                            key: e.linkId,
                            afterDelete: a
                        }, e))
                    })), t && !t.length && r.a.createElement(U, {
                        isSearched: n
                    }))))
                },
                V = a(7),
                q = a.n(V),
                H = a(12),
                K = a.n(H),
                z = a(1726),
                W = a(1740),
                Y = ["className", "id", "label"];

            function $() {
                return ($ = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a)({}).hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function G(e) {
                var t = e.className,
                    a = e.id,
                    n = e.label,
                    l = function(e, t) {
                        if (null == e) return {};
                        var a, n, r = function(e, t) {
                            if (null == e) return {};
                            var a = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== t.indexOf(n)) continue;
                                    a[n] = e[n]
                                } return a
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var l = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < l.length; n++) a = l[n], -1 === t.indexOf(a) && {}.propertyIsEnumerable.call(e, a) && (r[a] = e[a])
                        }
                        return r
                    }(e, Y);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("label", {
                    htmlFor: a,
                    className: "field_label"
                }, n), r.a.createElement("input", $({
                    type: "text",
                    className: t,
                    id: a
                }, l)))
            }
            G.propTypes = {
                className: K.a.string,
                id: K.a.string.isRequired,
                label: K.a.string
            }, G.defaultProps = {
                label: "",
                className: ""
            };
            var J = a(1719),
                X = ["params", "getValueFromItem", "getLabelFromItem"];

            function Q() {
                return (Q = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a)({}).hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(null, arguments)
            }
            var Z = {
                kinds: ["DOMAIN_USER"]
            };

            function ee(e) {
                var t = e.params,
                    a = e.getValueFromItem,
                    n = e.getLabelFromItem,
                    l = function(e, t) {
                        if (null == e) return {};
                        var a, n, r = function(e, t) {
                            if (null == e) return {};
                            var a = {};
                            for (var n in e)
                                if ({}.hasOwnProperty.call(e, n)) {
                                    if (-1 !== t.indexOf(n)) continue;
                                    a[n] = e[n]
                                } return a
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var l = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < l.length; n++) a = l[n], -1 === t.indexOf(a) && {}.propertyIsEnumerable.call(e, a) && (r[a] = e[a])
                        }
                        return r
                    }(e, X);
                return r.a.createElement("div", {
                    className: "srch_member"
                }, r.a.createElement(J.c, Q({
                    params: Object.assign({}, Z, t),
                    getValueFromItem: a,
                    getLabelFromItem: n,
                    labelName: "createUserName"
                }, l)))
            }

            function te(e) {
                return (te = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ae(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != te(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != te(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == te(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function ne(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            s = !0,
                            o = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return re(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? re(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function re(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            ee.propTypes = {
                params: K.a.any,
                name: K.a.string.isRequired,
                value: K.a.string.isRequired,
                onChange: K.a.func.isRequired,
                onBlur: K.a.func,
                onRequest: K.a.func,
                getValueFromItem: K.a.func,
                getLabelFromItem: K.a.func,
                usePhoto: K.a.bool
            }, ee.defaultProps = {
                params: {},
                getValueFromItem: function(e) {
                    return e.id
                },
                getLabelFromItem: function(e) {
                    return e.name
                },
                usePhoto: !1
            };
            var le = [{
                label: "전체",
                value: "",
                labelKey: "security.drivelinks.auth.opn.all"
            }, {
                label: "누구나 접근",
                value: "PUBLIC",
                labelKey: "security.drivelinks.auth.opn.anyone"
            }, {
                label: "회사 ID로 접근",
                value: "OFFICE",
                labelKey: "security.drivelinks.auth.opn.companyid"
            }, {
                label: "비밀번호로 접근",
                value: "PASSWORD",
                labelKey: "security.drivelinks.auth.opn.password"
            }, {
                label: "OTP 인증으로 접근",
                value: "SECURITY",
                labelKey: "security.drivelinks.auth.opn.otp"
            }];

            function ie(e) {
                var t = e.shouldOpen,
                    a = e.setShouldOpen,
                    l = Object(c.a)().t,
                    s = Object(n.useCallback)((function() {
                        a((function(e) {
                            return !e
                        }))
                    }), []),
                    u = Object(o.e)().ui.view === o.d.SMALL,
                    m = Object(M.e)(),
                    d = m.handleSubmit,
                    f = m.setValues,
                    b = ne(Object(n.useState)(0), 2),
                    v = b[0],
                    y = b[1];
                return r.a.createElement("div", {
                    style: t ? {
                        display: "block"
                    } : {},
                    className: i()("tb_search_area", {
                        detail_search: t
                    })
                }, r.a.createElement("div", {
                    className: "search_bar"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: u ? s : q.a.noop
                }, l("audit.lbl.pageBack"))), r.a.createElement("div", {
                    className: "detail_area"
                }, r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("strong", {
                    className: "field_label"
                }, l("security.drivelinks.search.lbl.period")), r.a.createElement("div", {
                    className: "period"
                }, r.a.createElement("span", {
                    className: "date"
                }, r.a.createElement("label", {
                    htmlFor: "date_start",
                    className: "blind"
                }, l("security.drivelinks.lbl.startdate")), r.a.createElement(M.a, {
                    type: z.b,
                    id: "date_start",
                    name: "startDate",
                    initialValue: T.DateTime.local().minus({
                        months: 6
                    }).toFormat(W.b)
                })), r.a.createElement("span", {
                    className: "hyphen"
                }, "-"), r.a.createElement("span", {
                    className: "date"
                }, r.a.createElement("label", {
                    htmlFor: "date_end",
                    className: "blind"
                }, l("security.drivelinks.lbl.enddate")), r.a.createElement(M.a, {
                    type: z.b,
                    id: "date_end",
                    name: "endDate",
                    initialValue: T.DateTime.local().toFormat(W.b)
                })))), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("div", {
                    className: "input_wrap"
                }, r.a.createElement(M.a, {
                    type: G,
                    id: "resource_name",
                    label: l("security.drivelinks.lbl.name"),
                    name: "fileName",
                    className: "lw_input",
                    initialValue: ""
                }))), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("label", {
                    htmlFor: "user_os_version",
                    className: "field_label"
                }, l("security.drivelinks.linkinfo.lbl.creator")), r.a.createElement("div", {
                    className: "input_wrap"
                }, r.a.createElement(M.a, {
                    type: ee,
                    id: "create_user_id",
                    name: "createUserId",
                    onBlur: function(e) {
                        if (null != e && e.target) {
                            var t = e.target,
                                a = t.name,
                                n = t.value;
                            a && n && f((function(e) {
                                return Object.assign({}, e, ae({}, a, n))
                            }))
                        }
                    },
                    removeLabelFlag: v,
                    initialValue: ""
                }))), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("strong", {
                    className: "field_label"
                }, l("security.drivelinks.lbl.auth")), r.a.createElement(M.a, {
                    type: z.g,
                    options: le,
                    id: "link_type",
                    name: "linkType",
                    className: "lw_selectbox_source",
                    initialValue: ""
                })), r.a.createElement("div", {
                    className: "task"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: s
                }, l("common.close")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        d(), y((function(e) {
                            return e + 1
                        }))
                    }
                }, l("common.search")))))
            }

            function ce(e) {
                var t = e.onBack,
                    a = e.total,
                    n = Object(c.a)().t,
                    l = Object(M.e)(),
                    i = l.values,
                    s = l.setValues,
                    o = i.startDate,
                    u = i.endDate,
                    m = i.linkType,
                    d = i.createUserName,
                    f = i.fileName;
                return r.a.createElement("div", {
                    className: "tb_info_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: t
                }, n("archive.pageback")), r.a.createElement("span", {
                    className: "text"
                }, f && r.a.createElement("span", {
                    className: "option"
                }, r.a.createElement("em", {
                    className: "keyword"
                }, f), " (", n("security.drivelinks.lbl.name"), ")"), d && r.a.createElement("span", {
                    className: "option"
                }, r.a.createElement("em", {
                    className: "keyword"
                }, d), " (", n("security.drivelinks.linkinfo.lbl.creator"), ")"), m && r.a.createElement("span", {
                    className: "option"
                }, r.a.createElement("em", {
                    className: "keyword"
                }, L(m)), " (", n("security.drivelinks.lbl.auth"), ")"), o && u && r.a.createElement("span", {
                    className: "option"
                }, r.a.createElement("em", {
                    className: "keyword"
                }, o, "~", u), " ", "(", n("security.drivelinks.search.lbl.period"), ")"), a && r.a.createElement("em", {
                    className: "count"
                }, a)), r.a.createElement("div", {
                    className: "task"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_clear",
                    onClick: function() {
                        s((function(e) {
                            return {
                                startDate: e.startDate,
                                endDate: e.endDate
                            }
                        })), t()
                    }
                }, r.a.createElement("i", null, n("security.drivelinks.btn.deletelink")))))
            }
            ie.propTypes = {
                shouldOpen: K.a.bool.isRequired,
                setShouldOpen: K.a.func.isRequired
            }, ce.propTypes = {
                onBack: K.a.func.isRequired,
                total: K.a.number
            };
            var se = a(2019);

            function oe(e) {
                var t = e.children,
                    a = Object(c.a)().t,
                    n = Object(M.e)().handleSubmit,
                    l = Object(o.e)().data.timezone,
                    i = l.split("/")[1];
                return r.a.createElement("div", {
                    className: "search_filter_area"
                }, r.a.createElement("div", {
                    className: "period"
                }, r.a.createElement("span", {
                    className: "date"
                }, r.a.createElement("label", {
                    htmlFor: "date_start_01",
                    className: "blind"
                }, a("security.drivelinks.lbl.startdate")), r.a.createElement(M.a, {
                    type: z.b,
                    id: "date_start_01",
                    name: "startDate"
                })), r.a.createElement("span", {
                    className: "hyphen"
                }, "-"), r.a.createElement("span", {
                    className: "date"
                }, r.a.createElement("label", {
                    htmlFor: "date_end_01",
                    className: "blind"
                }, a("security.drivelinks.lbl.enddate")), r.a.createElement(M.a, {
                    type: z.b,
                    id: "date_end_01",
                    name: "endDate"
                }))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_search_filter",
                    onClick: n
                }, a("common.search")), r.a.createElement("em", {
                    className: "lw_note"
                }, i, " ", function(e) {
                    var t = se.find((function(t) {
                        return t[0] === e
                    }));
                    return t ? t[1] : ""
                }(l)), t)
            }

            function ue(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            s = !0,
                            o = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return me(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? me(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function me(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            oe.propTypes = {
                children: K.a.node
            };
            var de = T.DateTime.local().toFormat("yyyy.MM.dd"),
                fe = {
                    startDate: de,
                    endDate: de
                },
                be = {
                    startDate: de,
                    endDate: de,
                    createUserId: "",
                    linkType: ""
                },
                ve = function(e) {
                    var t = e.onDetailChange,
                        a = e.requestFlag,
                        l = Object(c.a)().t,
                        s = ue(Object(n.useState)(), 2),
                        o = s[0],
                        u = s[1],
                        m = function(e) {
                            d.a.getLinkResources(e).then((function(e) {
                                u(e)
                            }))
                        },
                        f = ue(Object(n.useState)(!1), 2),
                        b = f[0],
                        v = f[1],
                        y = ue(Object(n.useState)(!1), 2),
                        p = y[0],
                        E = y[1],
                        h = Object(n.useRef)(),
                        k = Object(n.useCallback)((function() {
                            return E(!1), h.current = {
                                offset: 0
                            }, {}
                        }), []),
                        N = Object(n.useCallback)((function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                            E(!0);
                            var t = h.current || {},
                                a = Object.assign(Object.assign({}, t), e);
                            return h.current = a, a
                        }), []),
                        _ = function(e) {
                            var t = N(function(e) {
                                var t = e.startDate,
                                    a = e.endDate,
                                    n = e.linkType,
                                    r = e.createUserId,
                                    l = e.fileName,
                                    i = t.split(".").map((function(e) {
                                        return e.trim()
                                    })).join("-"),
                                    c = a.split(".").map((function(e) {
                                        return e.trim()
                                    })).join("-");
                                return Object.assign(Object.assign(Object.assign({
                                    startDate: i,
                                    endDate: c
                                }, n ? {
                                    linkType: n
                                } : {}), r ? {
                                    createUserId: r
                                } : {}), l ? {
                                    fileName: l
                                } : {})
                            }(e));
                            m(t)
                        },
                        g = ue(Object(n.useState)(!1), 2),
                        w = g[0],
                        O = g[1],
                        j = Object(n.useCallback)((function() {
                            O(!1), N({
                                offset: 0
                            }), m(k())
                        }), []),
                        S = Object(n.useCallback)((function(e) {
                            var t = N({
                                cursor: e
                            });
                            m(t)
                        }), []);
                    Object(n.useEffect)((function() {
                        t && t(b)
                    }), [b]), Object(n.useEffect)((function() {
                        m(N({
                            serviceCd: "LINK"
                        }))
                    }), [a]);
                    var A = o && o.items.length;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "security_view"
                    }, r.a.createElement("div", {
                        className: i()("tb_wrap", {
                            search_result_mode: w
                        })
                    }, r.a.createElement(M.b, {
                        initialValues: be,
                        onSubmit: function(e) {
                            _(e), v(!1), O(!0)
                        }
                    }, r.a.createElement(ie, {
                        shouldOpen: b,
                        setShouldOpen: v
                    }), w && r.a.createElement(ce, {
                        onBack: j
                    })), r.a.createElement(M.b, {
                        initialValues: fe,
                        onSubmit: _
                    }, !w && r.a.createElement("div", {
                        className: "tb_info_area has_filter"
                    }, r.a.createElement(oe, null), r.a.createElement("div", {
                        className: "task"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: i()("btn_more_option", {
                            open: b
                        }),
                        onClick: function() {
                            return v((function(e) {
                                return !e
                            }))
                        }
                    }, l("common.detail"))))), o && r.a.createElement(B, {
                        items: null == o ? void 0 : o.items,
                        reload: function() {
                            m(N())
                        },
                        isSearched: p
                    }))), !!A && r.a.createElement(F.a, {
                        nextCursor: o.nextCursor,
                        onClickNext: S,
                        onClickPrev: S
                    }))
                },
                ye = a(1708),
                pe = a(4),
                Ee = {
                    securityDriveLink: {
                        type: ye.d.EXCLUDE_PAID,
                        products: [pe.e.DRIVE]
                    }
                },
                he = function() {
                    return Object(ye.e)({
                        freePlanInfo: Ee
                    })
                };

            function ke(e) {
                return function(e) {
                    if (Array.isArray(e)) return ge(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || _e(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ne(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            s = !0,
                            o = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || _e(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _e(e, t) {
                if (e) {
                    if ("string" == typeof e) return ge(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ge(e, t) : void 0
                }
            }

            function ge(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function we() {
                var e = Object(c.a)().t,
                    t = Object(o.e)().data.services,
                    a = he().isFreePlan,
                    l = Ne(Object(n.useState)(!1), 2),
                    m = l[0],
                    d = l[1],
                    f = Ne(Object(n.useState)(0), 2),
                    b = f[0],
                    v = f[1];
                return r.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: e("gnb.security")
                    }],
                    banners: ke(a("securityDriveLink") ? [s.b.BLOCK_FREE_PLAN] : [])
                }, r.a.createElement(u.b, {
                    title: t.has("drive") ? e("security.drivelinks.pgtit") : e("teamgroup.folder.linksettings.title"),
                    guide: "/adm-secdrlink-qm",
                    className: "security fix_layout",
                    bodyClassName: i()({
                        ui_freeplus: a("securityDriveLink")
                    }),
                    headless: m
                }, r.a.createElement(ve, {
                    onDetailChange: function(e) {
                        d(e)
                    },
                    requestFlag: b
                })), r.a.createElement(u.e, {
                    hash: "#detail/:id"
                }, r.a.createElement(C, {
                    shouldRequestBackPage: function() {
                        v((function(e) {
                            return e + 1
                        }))
                    }
                })))
            }
        }
    }
]);
//# sourceMappingURL=1235.50a16be2c2c68de6c375.js.map