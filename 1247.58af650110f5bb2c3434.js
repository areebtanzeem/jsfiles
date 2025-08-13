(window.webpackJsonp = window.webpackJsonp || []).push([
    [1247], {
        1717: function(e, t, a) {
            "use strict";
            a.d(t, "b", (function() {
                return c
            })), a.d(t, "a", (function() {
                return u
            }));
            var n = a(0),
                r = a(45),
                o = a(28),
                l = a(1723),
                i = a(1738);

            function c() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(n.useContext)(i.a),
                    a = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    l = s(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return u(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: o.a && r.isMobile,
                        url: l || "/api/".concat(a).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function u(e) {
                var t = e.url;
                e.isMobile && !t.includes("#w_download") && (t += "#w_download");
                var a = e.method || "get",
                    n = function(e) {
                        return "post" === e.method || "POST" === e.method
                    }(e) ? e.data : e.params,
                    r = document.getElementById("downloadModuleIframe"),
                    o = document.getElementById("downloadModuleForm");
                r || (r = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), o ? o.innerHTML = "" : (o = document.createElement("form")).setAttribute("id", "downloadModuleForm"), e.isMobile || (r.setAttribute("style", "display:none;"), r.setAttribute("name", "download_frame"), document.body.appendChild(r)), o.setAttribute("style", "display:none;"), e.isMobile || o.setAttribute("target", "download_frame"), o.setAttribute("action", t), o.setAttribute("method", a), e.contentType && o.setAttribute("enctype", e.contentType), o = Object(l.a)(o, n || {}), document.body.appendChild(o), o.submit()
            }

            function s(e) {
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
                return l
            }));
            var n = a(1718);

            function r(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    a = t.iframe,
                    r = t.form,
                    o = e.url,
                    i = e.method,
                    c = void 0 === i ? "get" : i,
                    u = e.target,
                    s = void 0 === u ? a : u,
                    d = e.contentType,
                    m = "GET" === c.toUpperCase() ? e.params : e.data;
                if (!Object(n.b)(o)) throw new Error("Invalid URL: ".concat(o));
                if (a) {
                    var b = document.getElementById(a);
                    b || ((b = document.createElement("iframe")).setAttribute("id", a), document.body.appendChild(b)), b.setAttribute("style", "display:none;"), b.setAttribute("name", "".concat(s))
                }
                var p = document.getElementById(r);
                p ? p.innerHTML = "" : ((p = document.createElement("form")).setAttribute("id", r), document.body.appendChild(p)), p.setAttribute("style", "display:none;"), p.setAttribute("action", o), p.setAttribute("method", c), p.setAttribute("target", null != s ? s : "_self"), d && p.setAttribute("enctype", d), (p = l(p, m || {})).submit()
            }

            function o(e, t) {
                var a = document.createElement("input");
                return a.setAttribute("name", e), a.setAttribute("value", t), a
            }

            function l(e, t) {
                return Object.keys(t).forEach((function(a) {
                    var n = t[a];
                    if (Array.isArray(n)) n.forEach((function(t) {
                        e.appendChild(o(a, t))
                    }));
                    else {
                        var r = o(a, n);
                        e.appendChild(r)
                    }
                })), e
            }
        },
        2513: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                o = a(85),
                l = a.n(o),
                i = a(214),
                c = a(21),
                u = a.n(c),
                s = a(10),
                d = a(7),
                m = a.n(d),
                b = a(45),
                p = a(139),
                f = a(1692),
                v = a(143),
                g = a(1715),
                w = a(1717),
                y = a(6),
                h = a(15),
                E = a(1711),
                _ = a(1693),
                N = a(1727),
                A = a(1740),
                T = a(1726),
                j = a(1725),
                O = a(1729);

            function C(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, i = [],
                            c = !0,
                            u = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                c = !1
                            } else
                                for (; !(c = (n = o.call(a)).done) && (i.push(n.value), i.length !== t); c = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!c && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return k(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? k(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var I = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function l(e) {
                            try {
                                c(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                c(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, i)
                        }
                        c((n = n.apply(e, t || [])).next())
                    }))
                },
                x = y.a.AUDIT_URL,
                M = "".concat(x, "/audit/watch/api/logDownload/download"),
                S = function() {
                    var e = Object(p.a)().t,
                        t = Object(w.b)({
                            href: "".concat(M).concat(b.isMobile ? "#w_download" : "")
                        }),
                        a = Object(h.e)().data,
                        o = a.domainId,
                        c = a.tenantDomainList,
                        d = a.isTenantTopManager,
                        y = Object(E.f)(),
                        k = C(Object(n.useState)({}), 2),
                        x = k[0],
                        S = k[1],
                        H = C(Object(n.useState)(!1), 2),
                        L = H[0],
                        R = H[1],
                        U = C(Object(n.useState)(1), 2),
                        P = U[0],
                        q = U[1],
                        z = C(Object(n.useState)("".concat(o)), 2),
                        B = z[0],
                        D = z[1],
                        F = Object(n.useMemo)((function() {
                            var e, t;
                            return A.d[null !== (t = null === (e = c.find((function(e) {
                                return e.domainId === B
                            }))) || void 0 === e ? void 0 : e.instance) && void 0 !== t ? t : ""]
                        }), [B]),
                        G = function() {
                            v.c.resourceRouting({
                                type: "domain",
                                value: B,
                                size: 50
                            }).getLogDownloadList({
                                domainId: B,
                                size: 50,
                                page: P
                            }).then((function(e) {
                                var t;
                                e.data && S((t = e.data, Object.assign(Object.assign({}, t), {
                                    list: t.list.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            created_time: e.created_date,
                                            expired_time: e.expired_date,
                                            file_size: Object(T.h)(e.file_size),
                                            status: e.status
                                        })
                                    }))
                                })))
                            }))
                        };
                    return Object(n.useEffect)((function() {
                        G()
                    }), []), Object(n.useEffect)((function() {
                        m.a.isEmpty(x) || G()
                    }), [P, B]), r.a.createElement(g.b, null, r.a.createElement(_.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, r.a.createElement(_.b, {
                        className: "audit fix_layout",
                        title: e("audit.log.down.contHeader.title"),
                        guide: "/adm-addownload-qm",
                        warnningRibbon: e("audit.policy.guidemessage"),
                        headless: L
                    }, r.a.createElement("div", {
                        className: "tb_wrap"
                    }, r.a.createElement("div", {
                        className: u()("tb_info_area", {
                            open_option: L
                        })
                    }, r.a.createElement("div", {
                        className: "search"
                    }, r.a.createElement("div", {
                        className: "task"
                    }, d && r.a.createElement(j.h, {
                        name: "domainId",
                        value: B,
                        onChange: function(e) {
                            var t = e.target;
                            D(t.value), q(1)
                        },
                        options: c.map((function(e) {
                            return {
                                value: e.domainId,
                                label: e.companyName
                            }
                        }))
                    })), r.a.createElement("div", {
                        className: "task_sub"
                    }, r.a.createElement("span", {
                        className: "txt"
                    }, r.a.createElement(f.a, {
                        i18nKey: "common.receiverList.totalCount",
                        values: {
                            N: (null == x ? void 0 : x.totalCount) || 0
                        },
                        components: [r.a.createElement("em", {
                            key: "cnt",
                            className: "cnt"
                        })]
                    })), d && r.a.createElement("button", {
                        type: "button",
                        className: "btn_more_option btn_m",
                        onClick: function() {
                            return R(!0)
                        }
                    }, e("audit.btn.detail"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: function() {
                            return R(!1)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, e("audit.lbl.pageBack")))), d && r.a.createElement("div", {
                        className: "search_option"
                    }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, e("audit.mon.lbl.domain")), r.a.createElement("div", {
                        className: "lw_selectbox"
                    }, r.a.createElement(j.h, {
                        name: "domainId",
                        value: B,
                        onChange: function(e) {
                            var t = e.target;
                            D(t.value), q(1), R(!1)
                        },
                        options: c.map((function(e) {
                            return {
                                value: e.domainId,
                                label: e.companyName
                            }
                        }))
                    })))), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return R(!1)
                        }
                    }, e("common.close"))))), r.a.createElement("div", {
                        className: "lw_table tb_cols_head tb_log_download"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th svc"
                    }, e("audit.listHeader.log")), r.a.createElement("div", {
                        className: "lw_th cont"
                    }, e("audit.listHeader.downloadName")), r.a.createElement("div", {
                        className: "lw_th status"
                    }, e("audit.listHeader.processStatus")), r.a.createElement("div", {
                        className: "lw_th capacity"
                    }, e("audit.listHeader.capacity")), r.a.createElement("div", {
                        className: "lw_th date"
                    }, e("audit.listHeader.expTime")), r.a.createElement("div", {
                        className: "lw_th date"
                    }, e("audit.listHeader.reqTime")), r.a.createElement("div", {
                        className: "lw_th user"
                    }, e("audit.listHeader.requester")))), m.a.isEmpty(x) || 0 === x.list.length ? r.a.createElement(i.h, {
                        icon: "data",
                        desc: e("archive.down.no_result")
                    }) : r.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols tb_log_download"
                    }, x.list.map((function(a) {
                        return r.a.createElement("div", {
                            className: "lw_tr",
                            key: a.id
                        }, r.a.createElement("div", {
                            className: "lw_td svc"
                        }, function(e, t) {
                            var a, n;
                            switch (e) {
                                case "developer":
                                    return s.a.t("audit.log.down.logType.developer");
                                case "template":
                                    return s.a.t("audit.log.down.logType.template");
                                case "deleted-mail":
                                case "sent-mail":
                                case "received-mail":
                                case "read-mail":
                                case "read-receipt-mail":
                                    return s.a.t("audit.log.down.logType.mail");
                                case "home":
                                    return s.a.t("audit.log.down.logType.home");
                                case "note":
                                    return s.a.t("audit.log.down.logType.note");
                                case "share":
                                    return s.a.t("audit.log.down.logType.share");
                                case "form":
                                    return s.a.t("audit.log.down.logType.form");
                                case "contact":
                                    return s.a.t("audit.log.down.logType.contacts");
                                case "calendar":
                                    return s.a.t("audit.log.down.logType.calendar");
                                case "drive":
                                    return s.a.t("audit.log.down.logType.drive");
                                case "auth":
                                    return s.a.t("audit.log.down.logType.login");
                                case "admin":
                                    return s.a.t("audit.log.down.logType.admin");
                                case "message":
                                case "message-join-exit":
                                    return null !== (n = null === (a = t.find((function(e) {
                                        return e.id === E.a.AUDIT_MESSAGE
                                    }))) || void 0 === a ? void 0 : a.name) && void 0 !== n ? n : s.a.t("audit.log.down.logType.message");
                                case "task":
                                    return s.a.t("audit.log.down.logType.task");
                                case "call":
                                    return s.a.t("audit.log.down.logType.call");
                                case "mobile-capture":
                                    return s.a.t("lnb.audit.screenshots");
                                case "file-download":
                                    return s.a.t("audit.file.auth.contHeader.title");
                                case "bot":
                                    return s.a.t("audit.log.botAPI.contHeader.title");
                                case "workson-join-left":
                                case "workson-share":
                                    return s.a.t("lnb.audit.workon");
                                case "clovanote":
                                    return s.a.t("product.clovanote");
                                case "approval":
                                    return s.a.t("lnb.audit.approval");
                                case "payroll":
                                    return s.a.t("lnb.audit.payroll");
                                default:
                                    return ""
                            }
                        }(a.service, y)), r.a.createElement("div", {
                            className: "lw_td cont"
                        }, a.file_name), r.a.createElement("div", {
                            className: "lw_td status"
                        }, -1 === a.status ? "error" : 100 === a.status ? r.a.createElement("button", {
                            type: "button",
                            onClick: function() {
                                return e = a.id, I(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                    return regeneratorRuntime.wrap((function(a) {
                                        for (;;) switch (a.prev = a.next) {
                                            case 0:
                                                return a.next = 2, v.b.checkSessionId();
                                            case 2:
                                                t({
                                                    method: "get",
                                                    headers: {
                                                        accept: "application/vnd.ms-excel,text/csv;"
                                                    },
                                                    responseType: "blob",
                                                    params: {
                                                        id: e,
                                                        rl: F
                                                    },
                                                    paramsSerializer: function(e) {
                                                        return l.a.stringify(e)
                                                    }
                                                });
                                            case 3:
                                            case "end":
                                                return a.stop()
                                        }
                                    }), a)
                                })));
                                var e
                            }
                        }, e("audit.log.down.processStatus.download")) : "".concat(a.status, "%")), r.a.createElement("div", {
                            className: "lw_td capacity"
                        }, a.file_size), r.a.createElement("div", {
                            className: "lw_td date",
                            title: e("audit.listHeader.expTime")
                        }, a.expired_time), r.a.createElement("div", {
                            className: "lw_td req_date"
                        }, a.created_time), r.a.createElement("div", {
                            className: "lw_td user"
                        }, r.a.createElement("div", {
                            className: "box"
                        }, r.a.createElement(O.e, {
                            name: a.requestor_name,
                            email: a.requestor_email
                        }))))
                    })))), (null == x ? void 0 : x.totalCount) > 0 && r.a.createElement(N.c, {
                        itemTotal: x.totalCount,
                        itemMaxCountPerPage: 50,
                        page: P,
                        onChangePage: q
                    })))))
                };
            t.default = function() {
                return r.a.createElement(g.b, null, r.a.createElement(S, null))
            }
        }
    }
]);
//# sourceMappingURL=1247.58af650110f5bb2c3434.js.map