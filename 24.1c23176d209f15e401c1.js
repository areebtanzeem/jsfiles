(window.webpackJsonp = window.webpackJsonp || []).push([
    [24], {
        1694: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                c = n(12),
                u = n.n(c),
                s = n(64),
                l = n.n(s),
                f = n(25),
                d = n(37);

            function p(e) {
                var t = e.dimmed,
                    n = void 0 === t || t,
                    r = e.supportsPortal,
                    o = void 0 === r || r,
                    c = e.rootElement,
                    u = void 0 === c ? document.getElementById("modal-root") : c,
                    s = e.children,
                    p = a.a.createElement("div", {
                        className: i()("ly_wrap", {
                            dimmed: n
                        }, f.a, {
                            ua_win: navigator.platform.includes("Win")
                        }),
                        onClick: Object(d.b)()
                    }, s);
                return o ? l.a.createPortal(p, u) : p
            }
            p.propTypes = {
                dimmed: u.a.bool,
                supportsPortal: u.a.bool,
                rootElement: u.a.element,
                children: u.a.node.isRequired
            }
        },
        1696: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return s
            })), n.d(t, "c", (function() {
                return E
            })), n.d(t, "d", (function() {
                return v
            })), n.d(t, "b", (function() {
                return l.b
            }));
            var r = n(0),
                a = n.n(r),
                o = n(31),
                i = n(1711),
                c = n(15),
                u = n(42),
                s = function(e) {
                    var t = e.children,
                        n = Object(o.i)().pathname,
                        s = Object(i.e)(),
                        l = Object(c.e)().data.userIdNo;
                    return Object(r.useEffect)((function() {
                        var e, t = function(e) {
                                var t = e.path;
                                return n.startsWith(t)
                            },
                            r = s.find(t),
                            a = null === (e = (null == r ? void 0 : r.lnbs.find(t)) || r) || void 0 === e ? void 0 : e.code;
                        u.a.setMenuCode(a)
                    }), [s, n]), Object(r.useEffect)((function() {
                        u.a.setUserId(l)
                    }), [l]), a.a.createElement(a.a.Fragment, null, t)
                },
                l = n(1738),
                f = n(98),
                d = n(110);

            function p(e) {
                var t, n;
                return "UNAUTHORIZED" === (null === (n = null === (t = e.response) || void 0 === t ? void 0 : t.data) || void 0 === n ? void 0 : n.code) && Object(d.c)(), Promise.reject(e)
            }
            var m = ["get", "post", "put", "patch", "delete"];

            function E() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(r.useContext)(l.a),
                    n = e.isPublic ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    a = e.axiosInstance || f.a,
                    o = Object(r.useCallback)((function(e, t) {
                        return "/api".concat(t, "/").concat(n).concat(e)
                    }), [n]),
                    i = Object(r.useMemo)((function() {
                        return function e() {
                            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
                                n = function(e) {
                                    return a(Object.assign(Object.assign({}, e), {
                                        url: o(e.url, t)
                                    })).catch(p)
                                };
                            return m.forEach((function(e) {
                                n[e] = function(n) {
                                    for (var r = arguments.length, i = new Array(r > 1 ? r - 1 : 0), c = 1; c < r; c++) i[c - 1] = arguments[c];
                                    return a[e].apply(a, [o(n, t)].concat(i)).catch(p)
                                }
                            })), n.resourceLocation = function(t) {
                                return e("/rl/".concat(t))
                            }, n.resourceDomain = function(t) {
                                return e("/rd/".concat(t))
                            }, n
                        }()
                    }), [o, a]);
                return i
            }
            var b = n(7),
                S = n.n(b);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var A = {};

            function v(e, t) {
                var n = E(),
                    a = y(Object(r.useState)({
                        data: t.default || null,
                        response: null,
                        error: null
                    }), 2),
                    o = a[0],
                    i = a[1],
                    c = Object(r.useCallback)((function(e, n, r) {
                        i({
                            data: e,
                            response: n,
                            error: r
                        }), t.caching && (A[I(t)] = {
                            data: e,
                            response: n,
                            error: r
                        })
                    }), [t]),
                    u = Object(r.useMemo)((function() {
                        if (!S.a.isPlainObject(t)) throw new Error("[useWatcher] invalid params");
                        var e = function(e) {
                            var r, a = null !== (r = null == e ? void 0 : e.source) && void 0 !== r ? r : t;
                            if (!a.url) throw new Error("[useWatcher] url not exist");
                            return n(a).then((function(e) {
                                return c(e.data, e, null), Promise.resolve(e.data)
                            })).catch((function(e) {
                                return c(null, null, e), Promise.reject(e)
                            }))
                        };
                        return t.debounce ? S.a.debounce(e, t.debounce) : t.throttle ? S.a.throttle(e, t.throttle) : e
                    }), e);
                return Object(r.useEffect)((function() {
                    if (!1 === t.allowEmptyDeps && e.every((function(e) {
                            return S.a.isEmpty(S.a.isString(e) ? e.trim() : e)
                        }))) return c(t.default || null, null, null);
                    if (t.caching) {
                        var n = A[I(t)];
                        if (n) return void i(n)
                    }
                    t.url && u()
                }), e), [
                    [o.data, u], {
                        response: o.response,
                        error: o.error
                    }
                ]
            }

            function I(e) {
                var t = e.data ? JSON.stringify(e.data) : "",
                    n = e.params ? JSON.stringify(e.params) : "";
                return "".concat(e.method).concat(e.url).concat(t).concat(n)
            }
        },
        1699: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return H
            })), n.d(t, "c", (function() {
                return g
            })), n.d(t, "d", (function() {
                return q
            })), n.d(t, "b", (function() {
                return r
            }));
            var r, a = n(0),
                o = n.n(a),
                i = n(139),
                c = n(6),
                u = n(107),
                s = function() {
                    var e = Object(i.a)().t;
                    return o.a.createElement("div", {
                        className: "ribbon"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, e("board.archivedboard.banner.desc")), o.a.createElement("span", {
                        className: "link_cover"
                    }, o.a.createElement(u.b, {
                        to: "/service/board/post-backups",
                        className: "link"
                    }, e("board.archivedboard.banner.btn"))))
                },
                l = n(214),
                f = n(46),
                d = n(44),
                p = n(15),
                m = n(25),
                E = n(84),
                b = function(e, t, n, r) {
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
                S = c.a.DOMAIN_OWNERSHIP_CHECK_GUIDE_URL,
                y = c.a.DOMAIN_OWNERSHIP_CHECK_HELP_URL,
                _ = c.a.COMMON_URL,
                A = function(e) {
                    var t = e.onClose,
                        n = Object(i.a)().t,
                        r = Object(p.e)(),
                        c = r.data.region,
                        u = r.reloadGlobalData,
                        s = Object(E.b)(),
                        A = Object(a.useRef)(!1),
                        v = function() {
                            if ("jp" === c) {
                                var e = "ja_JP" === m.a ? "" : "/en";
                                s.open(S.replace("/jp", "/jp".concat(e)))
                            } else s.open(S)
                        },
                        I = function() {
                            s.open(y)
                        };
                    return o.a.createElement("div", {
                        className: "ribbon"
                    }, o.a.createElement("p", {
                        className: "msg",
                        dangerouslySetInnerHTML: {
                            __html: n("banner.domainownership.text")
                        }
                    }), o.a.createElement("span", {
                        className: "link_cover"
                    }, o.a.createElement(l.b, {
                        className: "link",
                        onClick: function() {
                            return b(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r, a, i;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, !A.current) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 3:
                                            return A.current = !0, e.next = 6, f.h.activateDomainOwnership().catch((function(e) {
                                                return e.response
                                            }));
                                        case 6:
                                            if (r = e.sent, a = r.data, i = r.status, /^2\d{2}/.test(i) || "already domain status is normal" === a.message) {
                                                e.next = 11;
                                                break
                                            }
                                            throw new Error;
                                        case 11:
                                            return e.next = 13, f.h.activateMxRecord().catch((function(e) {
                                                return e.response
                                            }));
                                        case 13:
                                            Object(d.c)({
                                                type: "confirm",
                                                title: n("banner.alert.domainownership.complete.tit"),
                                                description: o.a.createElement(o.a.Fragment, null, o.a.createElement("p", null, n("banner.alert.domainownership.complete.desc1")), o.a.createElement("p", null, n("banner.alert.domainownership.complete.desc2"))),
                                                confirmLabel: n("banner.alert.domainownership.complete.btn.start"),
                                                onConfirm: function() {
                                                    window.location.href = "".concat(_, "/proxy/my")
                                                },
                                                onClose: function() {
                                                    t(), u(), d.c.close()
                                                }
                                            }), e.next = 19;
                                            break;
                                        case 16:
                                            e.prev = 16, e.t0 = e.catch(0), Object(d.c)({
                                                type: "alert",
                                                title: n("banner.alert.domainownership.incomplete.tit"),
                                                description: o.a.createElement("div", {
                                                    className: "mxrecord_desc"
                                                }, o.a.createElement("div", {
                                                    className: "infor"
                                                }, o.a.createElement("p", null, n("banner.alert.domainownership.incomplete.desc1")), o.a.createElement("p", null, n("banner.alert.domainownership.incomplete.desc2"))), o.a.createElement("button", {
                                                    type: "button",
                                                    className: "lw_btn",
                                                    onClick: v
                                                }, n("domainownership.lyr.tit")), o.a.createElement("p", {
                                                    className: "desc"
                                                }, n("domainownership.lyr.help_1"), " ", o.a.createElement(l.b, {
                                                    onClick: I
                                                }, n("domainownership.lyr.help_2")), n("domainownership.lyr.help_3"))),
                                                onConfirm: d.c.close
                                            });
                                        case 19:
                                            return e.prev = 19, A.current = !1, e.finish(19);
                                        case 22:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 16, 19, 22]
                                ])
                            })))
                        }
                    }, n("banner.domainownership.link"))), o.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, n("banner.blind.close"))))
                };
            ! function(e) {
                e.AUDIT_MESSAGE_CONTENT_CHANGE = "AUDIT_MESSAGE_CONTENT_CHANGE", e.MONITORING_MESSAGE_CONTENT_CHANGE = "MONITORING_MESSAGE_CONTENT_CHANGE", e.CHECK_DOMAIN_OWNERSHIP = "CHECK_DOMAIN_OWNERSHIP", e.CHECK_MX_RECORD = "CHECK_MX_RECORD", e.DOMAIN_SYNC_STRICT = "DOMAIN_SYNC_STRICT", e.ORGUNIT_SYNC_STRICT = "ORGUNIT_SYNC_STRICT", e.SSO_SYNC_STRICT = "SSO_SYNC_STRICT", e.BLOCK_FREE_PLAN = "BLOCK_FREE_PLAN", e.WORKPLACE_APPOINTMENT = "WORKPLACE_APPOINTMENT", e.PAID_APP = "PAID_APP", e.SUSPENDED_APP = "SUSPENDED_APP", e.USER_FIELD_CONFIG_BLOCK_FREE_PLAN = "USER_FIELD_CONFIG_BLOCK_FREE_PLAN", e.BOARD_ARCHIVE_LIMIT = "BOARD_ARCHIVE_LIMIT"
            }(r || (r = {}));
            var v = c.a.GUIDE_DOCS_URL,
                I = function(e) {
                    var t = e.type,
                        n = e.onClose,
                        a = Object(i.a)().t;
                    return o.a.createElement("div", {
                        className: "ribbon free_onboarding"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, function(e) {
                        switch (e) {
                            case r.SSO_SYNC_STRICT:
                                return a("banner.sso.text");
                            case r.ORGUNIT_SYNC_STRICT:
                                return a("banner.orgsync.text");
                            case r.DOMAIN_SYNC_STRICT:
                                return a("banner.orgsyncsso.text");
                            default:
                                return ""
                        }
                    }(t)), o.a.createElement("span", {
                        className: "link_cover"
                    }, o.a.createElement(E.a, {
                        className: "link",
                        href: "".concat(v, "/adm-sso-bn")
                    }, a("common.viewdetails"))), o.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: n
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, a("banner.blind.close"))))
                },
                O = n(45),
                T = n(31),
                R = n(1711),
                h = c.a.PRICING_URL,
                g = function() {
                    var e = Object(p.e)().data,
                        t = e.isGsaas,
                        n = e.partnership,
                        r = Object(R.f)(),
                        a = Object(T.h)(),
                        o = Object(E.b)({
                            externalBrowser: !0
                        });
                    return function() {
                        var e;
                        if (O.isIOS || O.isAndroid) return o.open(h);
                        if (t) return a.push("/billing/apply-product");
                        if (n) return a.push("/upgrade/usage-status");
                        var i = r.find((function(e) {
                            var t = e.id;
                            return [R.a.PAY_UPGRADE, R.a.UPGRADE_UPGRADE].includes(t)
                        }));
                        a.push(null !== (e = null == i ? void 0 : i.path) && void 0 !== e ? e : "/pay/upgrade")
                    }
                },
                C = function(e) {
                    var t = e.message,
                        n = Object(i.a)().t,
                        r = g();
                    return o.a.createElement("div", {
                        className: "ribbon free_plan"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, t || n("banner.freeplan.text")), o.a.createElement("span", {
                        className: "link_cover"
                    }, o.a.createElement(l.b, {
                        className: "link",
                        onClick: r
                    }, n("banner.freeplan.link"))))
                },
                N = n(1692),
                P = function(e) {
                    var t = e.onClose,
                        n = Object(i.a)().t;
                    return o.a.createElement("div", {
                        className: "ribbon"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, o.a.createElement(N.a, {
                        i18nKey: "audit.msgcontent.change_noti.banner",
                        components: [o.a.createElement("em", {
                            key: "0",
                            className: "warn"
                        })]
                    })), o.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, n("banner.blind.close"))))
                },
                U = function(e) {
                    var t = e.onClose,
                        n = Object(i.a)().t;
                    return o.a.createElement("div", {
                        className: "ribbon"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, o.a.createElement(N.a, {
                        i18nKey: "mon.msgcontent.change_noti.banner",
                        components: [o.a.createElement("em", {
                            key: "0",
                            className: "warn"
                        })]
                    })), o.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, n("banner.blind.close"))))
                },
                D = n(2202);

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? L(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var M = function(e) {
                    var t = e.onClose,
                        n = Object(i.a)().t,
                        r = Object(E.b)(),
                        u = j(Object(a.useState)((function() {
                            return "#mxrecord" === window.location.hash && "/" === window.location.pathname
                        })), 2),
                        s = u[0],
                        f = u[1];
                    return o.a.createElement(o.a.Fragment, null, o.a.createElement("div", {
                        className: "ribbon"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, o.a.createElement(N.a, {
                        i18nKey: "banner.mxrecord.text",
                        components: [o.a.createElement("em", {
                            key: "0",
                            className: "warn"
                        })]
                    })), o.a.createElement("span", {
                        className: "link_cover"
                    }, o.a.createElement(l.b, {
                        className: "link",
                        onClick: function() {
                            return f(!0)
                        }
                    }, n("banner.mxrecord.link1")), !c.e && o.a.createElement(l.b, {
                        className: "link",
                        onClick: function() {
                            return r.open(c.a.EXTERNAL_MAIL_CONNECTION_URL)
                        }
                    }, n("banner.mxrecord.link2"))), o.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, n("banner.blind.close")))), s && o.a.createElement(D.a, {
                        onClose: function() {
                            return f(!1)
                        },
                        onSuccess: t
                    }))
                },
                w = function() {
                    var e = Object(i.a)().t;
                    return o.a.createElement("div", {
                        className: "ribbon"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, "* ", e("apps_paid_od_op_text")))
                },
                G = function() {
                    return o.a.createElement("div", {
                        className: "ribbon"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, o.a.createElement(N.a, {
                        i18nKey: "AD_status_Suspend_appdetail",
                        components: [o.a.createElement("em", {
                            key: "0",
                            className: "warn"
                        })]
                    })))
                },
                k = c.a.GUIDE_DOCS_URL,
                V = function(e) {
                    var t = e.onClose,
                        n = Object(i.a)().t;
                    return o.a.createElement("div", {
                        className: "ribbon"
                    }, o.a.createElement("p", {
                        className: "msg"
                    }, n("banner.workplace.text")), o.a.createElement("span", {
                        className: "link_cover"
                    }, o.a.createElement(E.a, {
                        href: "".concat(k, "/adm-sso-bn"),
                        className: "link"
                    }, n("banner.workplace.link"))), o.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, o.a.createElement("i", {
                        className: "blind"
                    }, n("banner.blind.close"))))
                };

            function x(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var H = function(e) {
                    var t = e.type,
                        n = Object(i.a)().t,
                        u = x(Object(a.useState)(!0), 2),
                        l = u[0],
                        f = u[1],
                        d = function() {
                            return f(!1)
                        };
                    if (!l) return null;
                    switch (t) {
                        case r.CHECK_DOMAIN_OWNERSHIP:
                            return o.a.createElement(A, {
                                onClose: d
                            });
                        case r.CHECK_MX_RECORD:
                            return o.a.createElement(M, {
                                onClose: d
                            });
                        case r.DOMAIN_SYNC_STRICT:
                        case r.ORGUNIT_SYNC_STRICT:
                        case r.SSO_SYNC_STRICT:
                            return c.g ? null : o.a.createElement(I, {
                                type: t,
                                onClose: d
                            });
                        case r.BLOCK_FREE_PLAN:
                            return o.a.createElement(C, null);
                        case r.WORKPLACE_APPOINTMENT:
                            return o.a.createElement(V, {
                                onClose: d
                            });
                        case r.PAID_APP:
                            return o.a.createElement(w, null);
                        case r.SUSPENDED_APP:
                            return o.a.createElement(G, null);
                        case r.USER_FIELD_CONFIG_BLOCK_FREE_PLAN:
                            return o.a.createElement(C, {
                                message: n("mmbr.setting.fieldmng.freeplan.desc")
                            });
                        case r.BOARD_ARCHIVE_LIMIT:
                            return o.a.createElement(s, null);
                        case r.AUDIT_MESSAGE_CONTENT_CHANGE:
                            return o.a.createElement(P, {
                                onClose: d
                            });
                        case r.MONITORING_MESSAGE_CONTENT_CHANGE:
                            return o.a.createElement(U, {
                                onClose: d
                            });
                        default:
                            return null
                    }
                },
                B = n(120),
                F = n(28);

            function W(e) {
                return function(e) {
                    if (Array.isArray(e)) return $(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || X(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || X(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                if (e) {
                    if ("string" == typeof e) return $(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $(e, t) : void 0
                }
            }

            function $(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var q = function() {
                var e = Object(p.e)().data,
                    t = e.region,
                    n = e.activeMxRecord,
                    o = e.onServices,
                    i = e.onFunctionCodes,
                    c = e.domainStatusCode,
                    u = K(Object(a.useState)([]), 2),
                    s = u[0],
                    l = u[1],
                    f = o.includes(F.l.MAIL),
                    d = i.includes(B.a.USE_EXTERNAL_IMAP);
                return Object(a.useEffect)((function() {
                    l([].concat(W(c === F.e.WAIT ? [r.CHECK_DOMAIN_OWNERSHIP] : []), W(function() {
                        if (!f) return !1;
                        if ("jp" !== t) {
                            if (c === F.e.NORMAL && !n && !d || c === F.e.FREEZE) return !0
                        } else if (c !== F.e.WAIT && !n && !d) return !0;
                        return !1
                    }() ? [r.CHECK_MX_RECORD] : [])))
                }), [e]), s
            }
        },
        1704: function(e, t, n) {
            "use strict";

            function r(e) {
                return "number" != typeof e && "string" != typeof e ? "".concat(e) : e.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
            }

            function a(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                return e ? Number((e / 1073741824).toFixed(t)) : 0
            }

            function o(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                return e ? Number((e / 1099511627776).toFixed(t)) : 0
            }
            n.d(t, "a", (function() {
                return r
            })), n.d(t, "b", (function() {
                return a
            })), n.d(t, "c", (function() {
                return o
            }))
        },
        1705: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                c = n(139),
                u = n(142),
                s = n(37),
                l = n(218);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            t.a = function(e) {
                var t = e.children,
                    n = e.direction,
                    o = e.className,
                    d = void 0 === o ? "" : o,
                    p = e.coverClassName,
                    m = e.initialOpened,
                    E = Object(c.a)().t,
                    b = f(Object(r.useState)(m), 2),
                    S = b[0],
                    y = b[1],
                    _ = Object(r.useRef)(null),
                    A = Object(r.useRef)(null),
                    v = Object(u.d)((function(e) {
                        var t, n = e.target;
                        n instanceof Node && ((null === (t = _.current) || void 0 === t ? void 0 : t.contains(n)) || y(!1))
                    }));
                return Object(l.b)({
                    parentRef: A,
                    repaint: Boolean(S)
                }), a.a.createElement("div", {
                    ref: A,
                    className: null != p ? p : "tooltip_cover"
                }, a.a.createElement("a", {
                    href: "#",
                    className: i()("ico_help", {
                        on: S
                    }, d),
                    onClick: function(e) {
                        e.preventDefault(), e.stopPropagation(), y((function(e) {
                            return !e
                        }))
                    },
                    ref: _
                }, a.a.createElement("i", {
                    className: "blind"
                }, E("common.help"))), S && a.a.createElement("div", {
                    className: i()("ly_tooltip", {
                        direction_top: "top" === n,
                        arr_right_top: "right_top" === n,
                        arr_right_bottom: "right_bottom" === n,
                        arr_left_bottom: "left_bottom" === n
                    }),
                    ref: v,
                    onClick: Object(s.b)(),
                    style: {
                        zIndex: 999
                    }
                }, a.a.createElement("p", {
                    className: "msg"
                }, t), a.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return y(!1)
                    }
                }, a.a.createElement("i", {
                    className: "blind"
                }, E("common.closetooltip.label.btn")))))
            }
        },
        1708: function(e, t, n) {
            "use strict";
            n.d(t, "e", (function() {
                return l
            })), n.d(t, "d", (function() {
                return r
            })), n.d(t, "a", (function() {
                return S
            })), n.d(t, "b", (function() {
                return R
            })), n.d(t, "c", (function() {
                return I
            }));
            var r, a = n(7),
                o = n.n(a),
                i = n(15),
                c = n(4),
                u = n(6),
                s = [c.e.ATTENDANCE, c.e.PAYROLL, c.e.FINANCE];
            ! function(e) {
                e.ALL_FREE = "ALL_FREE", e.SOME_FREE = "SOME_FREE", e.INCLUDE_PAID = "INCLUDE_PAID", e.EXCLUDE_PAID = "EXCLUDE_PAID"
            }(r || (r = {}));
            var l = function(e) {
                    var t = e.isEmptyDisabled,
                        n = void 0 === t || t,
                        a = Object(i.e)().data,
                        c = a.gsaasProducts,
                        l = a.product;
                    return {
                        isFreePlan: function(t) {
                            if (u.e) return l.isFree;
                            if (c.isEmpty) return n;
                            if (c.isFree) return !0;
                            if (c.products.every((function(e) {
                                    return !e.isFree
                                }))) return !1;
                            if (c.isCorePaid) return !1;
                            var a = e.freePlanInfo[t],
                                i = a.type,
                                f = a.products,
                                d = void 0 === f ? [] : f;
                            if (i === r.ALL_FREE) return c.isFree;
                            if (i === r.SOME_FREE) return c.isCoreFree;
                            var p = c.products.filter((function(e) {
                                return !e.isFree
                            })).filter((function(e) {
                                return ! function(e) {
                                    var t = e.productGroup.productGroupId;
                                    return s.includes(t)
                                }(e)
                            })).map((function(e) {
                                return e.productGroup.productGroupId
                            }));
                            return i === r.INCLUDE_PAID ? !o.a.difference(p, d).length : i === r.EXCLUDE_PAID ? !p.some((function(e) {
                                return d.includes(e)
                            })) : !!o.a.difference(p, d).length
                        }
                    }
                },
                f = n(0),
                d = n.n(f),
                p = n(214),
                m = n(139),
                E = n(1692),
                b = n(1699),
                S = function(e) {
                    var t = e.icon,
                        n = e.children,
                        r = e.direction,
                        a = Object(m.a)().t,
                        o = Object(b.c)();
                    return d.a.createElement(p.c, {
                        type: "freeplan",
                        direction: r,
                        icon: t
                    }, d.a.createElement(p.c.Message, null, n || d.a.createElement(E.a, {
                        i18nKey: "tooltip.fr01",
                        components: [d.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), d.a.createElement(p.c.Link, {
                        onClick: o
                    }, a("tooltip.fr02")))
                },
                y = n(21),
                _ = n.n(y),
                A = n(142),
                v = n(37),
                I = function(e) {
                    var t = e.align,
                        n = void 0 === t ? "left" : t,
                        r = e.direction,
                        a = void 0 === r ? "top" : r,
                        o = e.desc,
                        i = e.layerRef,
                        c = e.style,
                        u = Object(m.a)().t,
                        s = Object(b.c)();
                    return d.a.createElement("div", {
                        className: _()("ly_tooltip_free_plan", "arr_".concat(n, "_").concat(a)),
                        style: Object.assign(Object.assign({}, c), {
                            display: "block"
                        }),
                        ref: i
                    }, d.a.createElement("p", {
                        className: "msg"
                    }, null != o ? o : d.a.createElement(E.a, {
                        i18nKey: "tooltip.fr01",
                        components: [d.a.createElement("strong", {
                            key: "0",
                            className: "product_name"
                        })]
                    })), d.a.createElement(p.b, {
                        onClick: s
                    }, u("tooltip.fr02")))
                };

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var R = function(e) {
                var t = e.align,
                    n = void 0 === t ? "left" : t,
                    r = e.direction,
                    a = void 0 === r ? "top" : r,
                    o = e.desc,
                    i = e.onOpened,
                    c = void 0 === i ? function() {} : i,
                    u = e.onClosed,
                    s = void 0 === u ? function() {} : u,
                    l = Object(m.a)().t,
                    p = O(Object(f.useState)(!1), 2),
                    E = p[0],
                    b = p[1],
                    S = function(e) {
                        b(e), e ? c() : s()
                    },
                    y = Object(f.useRef)(null),
                    T = Object(A.d)((function(e) {
                        var t, n = e.target;
                        (null === (t = y.current) || void 0 === t ? void 0 : t.contains(n)) || S(!1)
                    }));
                return d.a.createElement("div", {
                    className: "tooltip_cover"
                }, d.a.createElement("a", {
                    href: "#",
                    className: _()("ico_free_plan"),
                    onClick: Object(v.a)((function() {
                        return S((function(e) {
                            return !e
                        }))
                    })),
                    ref: y
                }, d.a.createElement("i", {
                    className: "blind"
                }, l("common.help"))), E && d.a.createElement(I, {
                    align: n,
                    direction: a,
                    desc: o,
                    layerRef: T
                }))
            }
        },
        1711: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return w
            })), n.d(t, "g", (function() {
                return k
            })), n.d(t, "e", (function() {
                return V
            })), n.d(t, "f", (function() {
                return x
            })), n.d(t, "h", (function() {
                return N
            })), n.d(t, "a", (function() {
                return v.a
            })), n.d(t, "c", (function() {
                return K
            })), n.d(t, "d", (function() {
                return X
            }));
            var r = n(0),
                a = n.n(r),
                o = n(45),
                i = n(139),
                c = n(31),
                u = n(46),
                s = n(1731),
                l = n(1724),
                f = n(28),
                d = n(29),
                p = n(6),
                m = n(15),
                E = n(2099),
                b = n(1735),
                S = n(108),
                y = n(2104),
                _ = n(216),
                A = n(4),
                v = n(1742),
                I = n(10);

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var R = p.a.TARGET,
                h = p.a.PHASE,
                g = p.e ? "publicworks" : R || "lineworks",
                C = h || "alpha";

            function N() {
                var e = I.a.options.defaultNS,
                    t = O(Object(r.useState)([]), 2),
                    a = t[0],
                    o = t[1],
                    i = O(Object(r.useState)(), 2),
                    c = i[0],
                    u = i[1];
                return Object(r.useEffect)((function() {
                    I.a.on("languageChanged", (function(e) {
                        u(e)
                    }))
                }), []), Object(r.useEffect)((function() {
                    n(2200)("./".concat(g, "-").concat(C, "-menus")).catch((function() {
                        return n(2200)("./".concat("lineworks", "-").concat("alpha", "-menus"))
                    })).then((function(e) {
                        return o(e.default)
                    }))
                }), [c, e]), a
            }

            function P(e) {
                return function(e) {
                    if (Array.isArray(e)) return j(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || D(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || D(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function D(e, t) {
                if (e) {
                    if ("string" == typeof e) return j(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? j(e, t) : void 0
                }
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = Object(r.createContext)([]);

            function M(e, t) {
                return !!e.authAll || !e.authNone && !e.noPermssionMenus.includes(t)
            }
            var w = function(e) {
                    var t = e.children,
                        n = Object(i.a)().t,
                        I = N(),
                        O = Object(m.e)().data,
                        T = O.domainId,
                        R = O.isDomainUse,
                        h = O.region,
                        g = O.product,
                        C = O.partnership,
                        D = O.canUseRepackagingProduct,
                        j = O.services,
                        w = O.isPartnerClient,
                        G = O.domainStatusCode,
                        k = O.domainSyncConfig.ssoUse,
                        V = O.isGsaas,
                        x = O.gsaasProducts,
                        Y = O.optionProducts,
                        H = O.productTypeCodes,
                        B = O.tenantId,
                        F = O.verticalCode,
                        W = O.accessPolicyStatus,
                        K = O.isRepresentDomain,
                        X = Object(c.i)(),
                        $ = "".concat(X.pathname).concat(X.search),
                        q = f.e.WITHDRAW_STANDBY === G,
                        J = U(Object(b.b)(), 1)[0],
                        Z = function(e) {
                            var t = X.pathname;
                            return t === e || t.startsWith("".concat(e, "/"))
                        },
                        Q = Object(_.c)((function() {
                            return !p.g && !p.e && l.c.getAppDirectoryVisibility()
                        })),
                        z = Object(_.c)((function() {
                            return !k && s.b.getLoginTypePolicy(!1).then((function(e) {
                                return "Y" === e.data.fidoYn
                            }))
                        }), [Date.now()]),
                        ee = Object(_.c)((function() {
                            return u.h.getAuditAuthList().then((function(e) {
                                return e.data
                            }))
                        }), [$]),
                        te = Object(_.c)((function() {
                            return u.h.getMenuCodes()
                        }), [$]),
                        ne = Object(r.useMemo)((function() {
                            if (!ee || !te) return [];
                            if (void 0 === Q) return [];
                            var e = I.find((function(e) {
                                return e.id === v.a.AUDIT_WHALESPACE_ADMIN
                            }));
                            return I.filter((function(t) {
                                if ("section" === t.type) return !0;
                                if (t.id === v.a.__DIVIDER__) return !0;
                                if (te.every((function(e) {
                                        var n;
                                        return !(t.code === e || (null === (n = t.codes) || void 0 === n ? void 0 : n.includes(e)))
                                    }))) return !1;
                                if (d.a.ENT_LINE_TAIWAN && [v.a.PURCHASE_LICENSE_MANAGE, v.a.APPDIRECTORY, v.a.APPDIRECTORY_MAIN, v.a.APPDIRECTORY_INSTALLED_APPS, v.a.APPDIRECTORY_APP_REQUESTS].includes(t.id)) return !1;
                                if ([v.a.APPDIRECTORY, v.a.APPDIRECTORY_MAIN, v.a.APPDIRECTORY_INSTALLED_APPS, v.a.APPDIRECTORY_APP_REQUESTS].includes(t.id)) return !!Q;
                                if ([v.a.SECURITY_SIMPLE_AUTH].includes(t.id)) return !!z;
                                if ([v.a.GENERAL_DOMAIN].includes(t.id)) return R;
                                if ([v.a.MEMBER_ORG_UNITS].includes(t.id)) return !(F.isEdu && T === B);
                                if (t.id === v.a.SECURITY_CONDITIONAL_ACCESS_POLICY) return ["IN_USE", "STANDBY"].includes(W);
                                if (t.id === v.a.SECURITY_NETWORK) return "IN_USE" !== W;
                                if ([v.a.SERVICE_SUPPORT_MEMBER, v.a.SERVICE_SUPPORT_WORKFLOW, v.a.SERVICE_SUPPORT_RESERVE, v.a.SERVICE_SUPPORT_PLEDGE, v.a.SERVICE_SUPPORT_TIMECLOCK, v.a.SERVICE_SUPPORT_SALARY, v.a.SERVICE_SUPPORT_EXPENSE, v.a.SERVICE_SUPPORT_BIZCOST, v.a.SERVICE_SUPPORT_BUDGET, v.a.SERVICE_SUPPORT_FINANCE, v.a.SERVICE_SUPPORT_SALES, v.a.SERVICE_SUPPORT_TAX, v.a.SERVICE_SUPPORT_SCA].includes(t.id)) return function(e, t, n, r) {
                                    switch (e) {
                                        case v.a.SERVICE_SUPPORT_MEMBER:
                                        case v.a.SERVICE_SUPPORT_WORKFLOW:
                                        case v.a.SERVICE_SUPPORT_SCA:
                                            return t.has([A.e.APPROVAL]);
                                        case v.a.SERVICE_SUPPORT_EXPENSE:
                                        case v.a.SERVICE_SUPPORT_BIZCOST:
                                        case v.a.SERVICE_SUPPORT_BUDGET:
                                        case v.a.SERVICE_SUPPORT_FINANCE:
                                        case v.a.SERVICE_SUPPORT_SALES:
                                            return t.has([A.e.FINANCE]);
                                        case v.a.SERVICE_SUPPORT_TIMECLOCK:
                                            return t.has([A.e.ATTENDANCE]);
                                        case v.a.SERVICE_SUPPORT_SALARY:
                                            return t.has([A.e.PAYROLL]);
                                        case v.a.SERVICE_SUPPORT_RESERVE:
                                            return (null == r ? void 0 : r.includes("COB_RSV")) || n.some((function(e) {
                                                return "RSV" === e.optionProductId
                                            }));
                                        case v.a.SERVICE_SUPPORT_PLEDGE:
                                            return n.some((function(e) {
                                                return "PLG" === e.optionProductId
                                            }));
                                        case v.a.SERVICE_SUPPORT_TAX:
                                            return n.some((function(e) {
                                                return "TXI" === e.optionProductId
                                            }));
                                        default:
                                            return !1
                                    }
                                }(t.id, x, Y, H);
                                switch (t.id) {
                                    case v.a.AUDIT:
                                        return M(ee) || e;
                                    case v.a.AUDIT_ADMIN:
                                        return M(ee, "admin");
                                    case v.a.AUDIT_LOGIN:
                                        return M(ee, "login");
                                    case v.a.AUDIT_BOARD:
                                        return M(ee, "board");
                                    case v.a.AUDIT_DRIVE:
                                        return M(ee, "drive");
                                    case v.a.AUDIT_CALENDAR:
                                        return M(ee, "calendar");
                                    case v.a.AUDIT_CONTACT:
                                        return M(ee, "contact");
                                    case v.a.AUDIT_TASK:
                                        return M(ee, "task");
                                    case v.a.AUDIT_FORM:
                                        return M(ee, "form");
                                    case v.a.AUDIT_SCREEN_SHARE:
                                        return M(ee, "screen-sharing");
                                    case v.a.AUDIT_NOTE:
                                        return M(ee, "note");
                                    case v.a.AUDIT_MAIL:
                                        return M(ee, "mail");
                                    case v.a.AUDIT_MESSAGE:
                                        return M(ee, "message");
                                    case v.a.AUDIT_TEL_MESSAGE:
                                        return M(ee, "call");
                                    case v.a.AUDIT_TEMPLATE:
                                        return M(ee, "template");
                                    case v.a.AUDIT_FILE_DOWNLOAD:
                                        return M(ee, "file");
                                    case v.a.AUDIT_BOT_API:
                                        return M(ee, "bot-api");
                                    case v.a.AUDIT_SCREEN_CAPTURE:
                                        return M(ee, "mobile-screen-capture");
                                    case v.a.AUDIT_DEVELOPERS_CONSOLE:
                                        return M(ee, "developer-console");
                                    case v.a.AUDIT_LOG_DOWNLOAD:
                                        return M(ee, "log-download")
                                }
                                return v.a.SECURITY_GROUP !== t.id || V || "kr" !== h ? [v.a.SERVICE_WHALESPACE_DEVICES, v.a.SERVICE_WHALESPACE_BROWSER, v.a.SERVICE_WHALESPACE_SETTINGS].includes(t.id) ? !K : g.isStandard && [v.a.SERVICE_DRIVE, v.a.STATISTICS_DRIVE, v.a.MONITORING_DRIVE].includes(t.id) ? j.has("drive") : [v.a.SERVICE_CXTALK].includes(t.id) ? j.has("cstalk") : (![v.a.PAY, v.a.PAY_USAGE_STATUS, v.a.PAY_BILLING_HISTORY, v.a.PAY_USAGE_HISTORY, v.a.PAY_UPGRADE, v.a.PAY_OPTIONS, v.a.PAY_PAYMENT_METHOD, v.a.PAY_SETTINGS, v.a.UPGRADE, v.a.UPGRADE_USAGE_STATUS, v.a.UPGRADE_BILLING_HISTORY, v.a.UPGRADE_USAGE_HISTORY, v.a.UPGRADE_UPGRADE, v.a.UPGRADE_OPTIONS, v.a.UPGRADE_PAYMENT_METHOD, v.a.UPGRADE_SETTINGS].includes(t.id) || "jp" !== h) && ((![v.a.PAY, v.a.UPGRADE].includes(t.id) || !o.isIOS && !o.isAndroid) && ((![v.a.PAY_UPGRADE, v.a.UPGRADE_UPGRADE].includes(t.id) || !(o.isIOS || o.isAndroid || q)) && ((![v.a.PAY_USAGE_STATUS, v.a.PAY_BILLING_HISTORY, v.a.PAY_USAGE_HISTORY, v.a.PAY_PAYMENT_METHOD, v.a.PAY_SETTINGS, v.a.PAY_OPTIONS, v.a.UPGRADE_USAGE_STATUS, v.a.UPGRADE_OPTIONS, v.a.UPGRADE_USAGE_HISTORY, v.a.UPGRADE_UPGRADE, v.a.UPGRADE_BILLING_HISTORY, v.a.UPGRADE_PAYMENT_METHOD, v.a.UPGRADE_SETTINGS, v.a.PURCHASE_BILLING, v.a.PURCHASE_BILLING_USAGE_STATUS, v.a.PURCHASE_BILLING_APPLY_PRODUCT, v.a.PURCHASE_BILLING_USAGE_HISTORY, v.a.PURCHASE_BILLING_HISTORY, v.a.PURCHASE_BILLING_PAYMENT_METHOD].includes(t.id) || !o.isIOS && !o.isAndroid) && ([v.a.PAY_OPTIONS, v.a.UPGRADE_OPTIONS].includes(t.id) ? D && !q : ![v.a.PARTNERS, v.a.PARTNERS_SEARCH, v.a.PARTNERS_ACCESSBILITY].includes(t.id) || !(!V && "kr" === h && !C) && (w || !q))))) : p.d && (j.has("drive") || j.has("mail"))
                            })).map((function(e) {
                                return e.id !== v.a.AUDIT_DRIVE || j.has("drive") ? e.id !== v.a.SECURITY_DRIVE_LINKS || j.has("drive") ? [v.a.SERVICE_MESSAGE, v.a.STATISTICS_MESSAGE, v.a.AUDIT_MESSAGE, v.a.MONITORING_MESSAGE].includes(e.id) && j.has("roger") ? j.has("message") ? Object.assign(Object.assign({}, e), {
                                    name: "".concat(e.name, "/").concat(n("lnb.audit.roger"))
                                }) : Object.assign(Object.assign({}, e), {
                                    name: n("lnb.audit.roger")
                                }) : e.id === v.a.MONITORING_MESSAGE_CONTENT && j.has("roger") ? j.has("message") ? Object.assign(Object.assign({}, e), {
                                    name: n("lnb.monitoring.messagerogercontent")
                                }) : Object.assign(Object.assign({}, e), {
                                    name: n("lnb.monitoring.rogercontent")
                                }) : v.a.GENERAL_WITHDRAW === e.id && V ? Object.assign(Object.assign({}, e), {
                                    name: n("lnb.settings.unsubscribeworks")
                                }) : e : Object.assign(Object.assign({}, e), {
                                    name: n("teamgroup.folder.linksettings.title")
                                }) : Object.assign(Object.assign({}, e), {
                                    name: n("stat.drive.usage.share.teamgroup.lbl")
                                })
                            }))
                        }), [te, I, Q, z, R, h, C, g, ee, D]),
                        re = Object(r.useMemo)((function() {
                            return I.filter((function(e) {
                                return ne.every((function(t) {
                                    return t.path !== e.path
                                }))
                            })).reduce((function(e, t) {
                                var n = t.path,
                                    r = t.paths;
                                return r && e.push.apply(e, P(r)), (null == r ? void 0 : r.includes(n)) || e.push(n), e
                            }), [])
                        }), [ne]),
                        ae = Object(r.useMemo)((function() {
                            return !!ne.every((function(e) {
                                return e.id === v.a.__DIVIDER__
                            })) || "/" !== X.pathname && re.some(Z)
                        }), [X.pathname, re]);
                    if (["/pay", "/upgrade"].some(Z)) {
                        var oe = X.pathname.split("/").slice(2).join("/");
                        if (ne.some((function(e) {
                                return "/billing" === e.path
                            }))) {
                            var ie = "/";
                            switch (oe) {
                                case "usage-status":
                                    ie = "/billing/usage-status";
                                    break;
                                case "upgrade":
                                case "options":
                                    ie = "/billing/apply-product";
                                    break;
                                case "usage-history":
                                    ie = "/billing/usage-history";
                                    break;
                                case "billing-history":
                                    ie = "/billing/billing-history";
                                    break;
                                case "payment-method":
                                case "settings":
                                    ie = "/billing/payment-management"
                            }
                            return ne.some((function(e) {
                                return e.path === ie
                            })) ? a.a.createElement(E.a, {
                                to: ie
                            }) : a.a.createElement(E.a, {
                                to: "/"
                            })
                        }
                    }
                    return ["/public", "/campaign", "/filter/partner/confirm", "/manager/accept/mobile/auth"].every((function(e) {
                        return !Z(e)
                    })) && ae ? te && void 0 !== Q ? ["/upgrade/upgrade", "/pay/upgrade"].some(Z) ? o.isMobile && Object.hasOwnProperty.call(J, y.a) ? a.a.createElement(L.Provider, {
                        value: ne || []
                    }, t) : a.a.createElement(E.a, {
                        to: "/"
                    }) : a.a.createElement(S.c, null) : a.a.createElement(S.d, null) : a.a.createElement(L.Provider, {
                        value: ne || []
                    }, t)
                },
                G = n(2201);

            function k() {
                var e = Object(r.useContext)(L);
                return Object(r.useMemo)((function() {
                    return function(e) {
                        for (var t, n = [], r = 0; r < e.length; r++) {
                            var a = Object.assign({}, e[r]);
                            switch (a.type) {
                                case G.a.SECTION:
                                    a.gnbs = [], n.push(a);
                                    break;
                                case G.a.GNB:
                                    a.lnbs = [], n[n.length - 1].gnbs.push(a);
                                    break;
                                default:
                                    var o = n[n.length - 1],
                                        i = o.gnbs[o.gnbs.length - 1];
                                    null === (t = null == i ? void 0 : i.lnbs) || void 0 === t || t.push(a)
                            }
                        }
                        return n
                    }(e)
                }), [e])
            }

            function V() {
                var e = k();
                return Object(r.useMemo)((function() {
                    return e.map((function(e) {
                        return e.gnbs
                    })).flat()
                }), [e])
            }

            function x() {
                var e = V();
                return Object(r.useMemo)((function() {
                    return e.map((function(e) {
                        return e.lnbs
                    })).flat()
                }), [e])
            }
            var Y = n(32),
                H = n(1931),
                B = n(2016),
                F = n(1998),
                W = {
                    "/general/custom/mobile-app": function(e) {
                        var t = e.gsaasProducts;
                        return d.a.GOV || t.isEmpty || t.has(H.a.mobileApp)
                    },
                    "/general/custom/pc-web": function(e) {
                        return e.view !== m.d.SMALL
                    },
                    "/general/custom/pc-app": function(e) {
                        var t = e.view,
                            n = e.gsaasProducts;
                        return t !== m.d.SMALL && (d.a.GOV || n.isEmpty || n.has(H.a.pcApp))
                    },
                    "/general/domain#subdomains": function(e) {
                        var t = e.domain,
                            n = e.gsaasProducts;
                        return !d.a.GOV && !Object(F.b)(t) && !n.isCoreFree && n.has([A.e.CORE, A.e.WORKS])
                    },
                    "/service/board/clear": function(e) {
                        return !e.isMobile
                    },
                    "/mail/service/signature": function(e) {
                        return e.view !== m.d.SMALL
                    },
                    "/service/calendar/resource": function() {
                        return !d.a.INHOUSE
                    },
                    "/service/contact/shared": function(e) {
                        var t = e.gsaasProducts;
                        return Object(B.b)({
                            gsaasProducts: t
                        })
                    },
                    "/service/contact/cxtalk": function(e) {
                        var t = e.optionProducts,
                            n = e.productTypeCodes;
                        return (null == n ? void 0 : n.includes("COB_CSTALK")) || [Y.a.CSTALK_S, Y.a.CSTALK_M, Y.a.CSTALK_L].some((function(e) {
                            return t.has(e)
                        }))
                    },
                    "/security/devices/mobile": function(e) {
                        var t = e.isGsaas,
                            n = e.gsaasProducts;
                        return !t || n.has([A.e.CORE, A.e.APPROVAL])
                    },
                    "/security/devices/pc": function(e) {
                        var t = e.isGsaas,
                            n = e.gsaasProducts;
                        return !t || n.has([A.e.CORE, A.e.DRIVE])
                    },
                    "/security/devices/drive-mobile": function(e) {
                        return e.services.has("drive")
                    },
                    "/mail/security/spam-report": function() {
                        return d.a.GOV
                    },
                    "/archive/policy/message": function(e) {
                        var t = e.product,
                            n = e.optionProducts;
                        return t.isLite || t.isPremium || n.has(Y.a.MESSAGE_ARCHIVING)
                    },
                    "/archive/policy/mail": function(e) {
                        var t = e.product,
                            n = e.optionProducts;
                        return !t.isLite && (t.isPremium || n.has(Y.a.MAIL_ARCHIVING))
                    }
                };

            function K(e) {
                return e in W
            }

            function X(e) {
                return W[e]
            }
        },
        1724: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return S
            })), n.d(t, "a", (function() {
                return y
            }));
            var r = n(30),
                a = n(25),
                o = n(42);

            function i(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function c(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, u(r.key), r)
                }
            }

            function u(e) {
                var t = function(e, t) {
                    if ("object" != p(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != p(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == p(t) ? t : t + ""
            }

            function s(e, t) {
                return (s = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function l(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = d(e);
                    if (t) {
                        var a = d(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return f(this, n)
                }
            }

            function f(e, t) {
                if (t && ("object" == p(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function d(e) {
                return (d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function p(e) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var m = function(e, t, n, r) {
                    var a, o = arguments.length,
                        i = o < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : p(Reflect)) && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, n, r);
                    else
                        for (var c = e.length - 1; c >= 0; c--)(a = e[c]) && (i = (o < 3 ? a(i) : o > 3 ? a(t, n, i) : a(t, n)) || i);
                    return o > 3 && i && Object.defineProperty(t, n, i), i
                },
                E = function(e, t, n, r) {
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
                b = function(e) {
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
                        }), t && s(e, t)
                    }(u, e);
                    var t, n, r, o = l(u);

                    function u() {
                        return i(this, u), o.apply(this, arguments)
                    }
                    return t = u, (n = [{
                        key: "getAppDirectoryVisibility",
                        value: function() {
                            return this.get("/v1/admin/appdirectory/visibility").then((function(e) {
                                return e.data.isVisible
                            })).catch((function() {
                                return !1
                            }))
                        }
                    }, {
                        key: "getApps",
                        value: function() {
                            return this.get("/v1/admin/apps")
                        }
                    }, {
                        key: "getUsingPaidApps",
                        value: function() {
                            return this.get("/v1/admin/using-paid-apps").then((function(e) {
                                return e.data.usingPaidApps
                            })).catch((function() {
                                return !1
                            }))
                        }
                    }, {
                        key: "getApp",
                        value: function(e, t) {
                            return this.get("/v1/admin/".concat(e, "/versions/").concat(t, "/detail"))
                        }
                    }, {
                        key: "installApp",
                        value: function(e, t, n) {
                            return this.post("/v1/admin/".concat(e, "/versions/").concat(t, "/install"), n)
                        }
                    }, {
                        key: "installLicenseApp",
                        value: function(e, t, n) {
                            return this.post("/v1/admin/".concat(e, "/versions/").concat(t, "/license-app/install"), n)
                        }
                    }, {
                        key: "setLicenseApp",
                        value: function(e, t, n) {
                            return this.patch("/v1/admin/".concat(e, "/versions/").concat(t, "/license"), n)
                        }
                    }, {
                        key: "uninstallApp",
                        value: function(e, t) {
                            return this.delete("/v1/admin/".concat(e, "/versions/").concat(t, "/install"))
                        }
                    }, {
                        key: "updateApp",
                        value: function(e, t) {
                            return this.put("/v1/admin/".concat(e, "/versions/").concat(t, "/install"))
                        }
                    }, {
                        key: "getAppVersion",
                        value: function(e) {
                            return this.get("/v1/admin/apps/".concat(e, "/installed-version")).then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "getAppInstallationInfo",
                        value: function(e, t) {
                            return this.get("/v1/admin/apps/".concat(e, "/versions/").concat(t, "/installable")).then((function(e) {
                                return e.data.installStatusCode
                            }))
                        }
                    }, {
                        key: "getAppUserMeta",
                        value: function(e, t) {
                            var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                                r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 20,
                                a = {
                                    nextCursor: n,
                                    count: r
                                };
                            return this.get("/v1/admin/apps/".concat(e, "/versions/").concat(t, "/users"), {
                                params: a
                            })
                        }
                    }, {
                        key: "getAppUserMetaAll",
                        value: function(e, t) {
                            return E(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var r, a, o = this;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return r = {
                                                isForAllUsers: !1,
                                                userCount: 0,
                                                users: []
                                            }, a = function n(a) {
                                                return E(o, void 0, void 0, regeneratorRuntime.mark((function o() {
                                                    var i, c;
                                                    return regeneratorRuntime.wrap((function(o) {
                                                        for (;;) switch (o.prev = o.next) {
                                                            case 0:
                                                                return o.next = 2, this.getAppUserMeta(e, t, a);
                                                            case 2:
                                                                if (i = o.sent, !(c = i.data).isForAllUsers) {
                                                                    o.next = 7;
                                                                    break
                                                                }
                                                                return r.isForAllUsers = !0, o.abrupt("return");
                                                            case 7:
                                                                if (!(c.users.length < 1)) {
                                                                    o.next = 9;
                                                                    break
                                                                }
                                                                return o.abrupt("return");
                                                            case 9:
                                                                return r.userCount += c.users.length, r.users = r.users.concat(c.users), o.abrupt("return", n(a + 1));
                                                            case 12:
                                                            case "end":
                                                                return o.stop()
                                                        }
                                                    }), o, this)
                                                })))
                                            }, n.next = 4, a(1);
                                        case 4:
                                            return n.abrupt("return", r);
                                        case 5:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        }
                    }, {
                        key: "addAppUserMeta",
                        value: function(e, t, n) {
                            return this.post("/v1/admin/apps/".concat(e, "/versions/").concat(t, "/users"), n)
                        }
                    }, {
                        key: "updateAppUserMeta",
                        value: function(e, t, n) {
                            return this.patch("/v1/admin/apps/".concat(e, "/versions/").concat(t, "/users"), n)
                        }
                    }, {
                        key: "updateLicenseAppUserMeta",
                        value: function(e, t, n) {
                            return this.patch("/v1/admin/apps/".concat(e, "/versions/").concat(t, "/license-users"), n)
                        }
                    }, {
                        key: "getAppPaymentType",
                        value: function(e, t) {
                            return t ? this.get("/v1/admin/apps/".concat(e, "/versions/").concat(t, "/payment")).then((function(e) {
                                return e.data.paymentType
                            })) : Promise.resolve("FREE")
                        }
                    }, {
                        key: "getAppPermissions",
                        value: function(e, t) {
                            return E(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var r, o, i, c, u;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.next = 2, this.getApp(e, t).then((function(e) {
                                                return e.data
                                            }));
                                        case 2:
                                            if ("V2" !== n.sent.gatewayVersion) {
                                                n.next = 10;
                                                break
                                            }
                                            return n.next = 7, this.get("/v2/admin/apps/".concat(e, "/versions/").concat(t, "/permissions"));
                                        case 7:
                                            return r = n.sent, o = r.data, n.abrupt("return", o.permissions);
                                        case 10:
                                            return i = {
                                                language: a.a
                                            }, n.next = 13, this.get("/v1/admin/apps/".concat(e, "/versions/").concat(t, "/permissions"), {
                                                params: i
                                            });
                                        case 13:
                                            return c = n.sent, u = c.data, n.abrupt("return", u.permissions.map((function(e) {
                                                return {
                                                    scope: e.apiId,
                                                    description: e.apiDescription
                                                }
                                            })));
                                        case 16:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n, this)
                            })))
                        }
                    }, {
                        key: "getLicenseAppBillingType",
                        value: function(e) {
                            return E(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.abrupt("return", this.get("/v1/admin/apps/".concat(e, "/billing-types")).then((function(e) {
                                                return e.data.appBillingType
                                            })).catch((function() {
                                                return "FREE"
                                            })));
                                        case 1:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, this)
                            })))
                        }
                    }, {
                        key: "checkCustomerApps",
                        value: function(e, t) {
                            return this.get("/v1/admin/".concat(t, "/customer/").concat(e, "/checkedapps"))
                        }
                    }, {
                        key: "getPromotionBanners",
                        value: function(e) {
                            return this.get("/v1/admin/promotion-banners", {
                                params: {
                                    bannerType: e
                                }
                            })
                        }
                    }, {
                        key: "getUsecaseBanners",
                        value: function(e) {
                            return this.get("/v1/admin/userstory-banners", {
                                params: {
                                    bannerType: e
                                }
                            })
                        }
                    }, {
                        key: "getInstalledApps",
                        value: function(e) {
                            return this.get("/v1/admin/installed-apps", {
                                params: e
                            })
                        }
                    }, {
                        key: "getRequestedApps",
                        value: function(e) {
                            return this.get("/v1/admin/requested-apps", {
                                params: e
                            })
                        }
                    }, {
                        key: "getRequestedAppUsers",
                        value: function(e, t) {
                            return this.get("/v1/admin/requested-apps/".concat(e, "/users"), {
                                params: t
                            })
                        }
                    }, {
                        key: "approveAppInstallAll",
                        value: function(e) {
                            return this.post("/v1/admin/requested-apps/".concat(e, "/all"))
                        }
                    }, {
                        key: "approveAppInstall",
                        value: function(e, t) {
                            return this.post("/v1/admin/requested-apps/".concat(e), {
                                userIdNos: t
                            })
                        }
                    }, {
                        key: "rejectAppInstallAll",
                        value: function(e) {
                            return this.delete("/v1/admin/requested-apps/".concat(e, "/all"))
                        }
                    }, {
                        key: "rejectAppInstall",
                        value: function(e, t) {
                            return this.delete("/v1/admin/requested-apps/".concat(e), {
                                data: {
                                    userIdNos: t
                                }
                            })
                        }
                    }]) && c(t.prototype, n), r && c(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), u
                }(o.a);
            b.servicePath = "/eco", m([Object(r.c)()], b.prototype, "updateApp", null), m([Object(r.c)()], b.prototype, "getAppPermissions", null);
            var S, y, _ = b;
            ! function(e) {
                e.BOT = "BOT", e.MSG_ADD_ON = "MSG_ADD_ON", e.VOIP_ADD_ON = "VOIP_ADD_ON", e.EXTERNAL_INTEGRATION = "EXTERNAL_INTEGRATION"
            }(S || (S = {})),
            function(e) {
                e.INSTALLABLE = "00", e.INSTALLED = "10", e.NEED_LITE_PLAN = "20", e.NEED_BASIC_PLAN = "21", e.UNUPDATABLE = "22", e.NO_SERVICE_AUTHORITY = "23", e.NOT_MOST_RECENT = "30"
            }(y || (y = {}));
            var A = new _;
            t.c = A
        },
        1731: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return _
            }));
            var r = n(30),
                a = n(6),
                o = n(42);

            function i(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function c(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, u(r.key), r)
                }
            }

            function u(e) {
                var t = function(e, t) {
                    if ("object" != p(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != p(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == p(t) ? t : t + ""
            }

            function s(e, t) {
                return (s = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function l(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = d(e);
                    if (t) {
                        var a = d(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return f(this, n)
                }
            }

            function f(e, t) {
                if (t && ("object" == p(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function d(e) {
                return (d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function p(e) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var m = function(e, t, n, r) {
                    var a, o = arguments.length,
                        i = o < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, n) : r;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : p(Reflect)) && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, n, r);
                    else
                        for (var c = e.length - 1; c >= 0; c--)(a = e[c]) && (i = (o < 3 ? a(i) : o > 3 ? a(t, n, i) : a(t, n)) || i);
                    return o > 3 && i && Object.defineProperty(t, n, i), i
                },
                E = a.a.AUTH_URL,
                b = "/api/admin/v1/domains/security/login/types",
                S = "/api/admin/v1/domains/security/password",
                y = function(e) {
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
                        }), t && s(e, t)
                    }(u, e);
                    var t, n, r, o = l(u);

                    function u() {
                        return i(this, u), o.apply(this, arguments)
                    }
                    return t = u, (n = [{
                        key: "getAbusers",
                        value: function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                            return this.post("/api/admin/v1/members/abuser", e)
                        }
                    }, {
                        key: "getBlockStatus",
                        value: function(e) {
                            return this.get("/api/admin/v1/users/".concat(e, "/security/app/block/status"))
                        }
                    }, {
                        key: "setBlockStatus",
                        value: function(e, t) {
                            return this.put("/api/admin/v1/users/".concat(e, "/security/app/block/status"), t)
                        }
                    }, {
                        key: "getPasswordPolicy",
                        value: function() {
                            var e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
                            return this.get(S, {
                                params: {
                                    sendAudit: null == e || e
                                }
                            })
                        }
                    }, {
                        key: "setPasswordPolicy",
                        value: function(e) {
                            return this.put(S, e)
                        }
                    }, {
                        key: "getLoginPolicy",
                        value: function() {
                            return this.get("/api/admin/v1/domains/security/login")
                        }
                    }, {
                        key: "setLoginPolicy",
                        value: function(e) {
                            return this.put("/api/admin/v1/domains/security/login", e)
                        }
                    }, {
                        key: "getLoginTypePolicy",
                        value: function() {
                            var e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
                            return this.get(b, {
                                params: {
                                    sendAudit: e
                                }
                            })
                        }
                    }, {
                        key: "setLoginTypePolicy",
                        value: function(e) {
                            return this.put(b, e)
                        }
                    }, {
                        key: "getUserTwoStepAuth",
                        value: function(e) {
                            return this.get("/api/admin/v1/users/".concat(e, "/2step-login/status")).then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "setUserTwoStepAuth",
                        value: function(e, t) {
                            var n = {
                                    userTwoStepLoginYn: t ? "Y" : "N"
                                },
                                r = {
                                    userIdNo: e
                                };
                            return this.put("/api/admin/v1/users/".concat(e, "/2step-login/status"), n, {
                                params: r
                            })
                        }
                    }, {
                        key: "resetUserTwoStepAuth",
                        value: function(e) {
                            return this.delete("/api/admin/v1/users/".concat(e, "/2step-login/status"))
                        }
                    }, {
                        key: "logViewingAccountSecurity",
                        value: function() {
                            var e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
                            return this.post("/api/admin/v1/domains/security/audit/view", {
                                isSuccess: e
                            })
                        }
                    }, {
                        key: "logModifyingAccountSecurity",
                        value: function(e) {
                            var t = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
                            return this.post("/api/admin/v1/domains/security/audit/modify", Object.assign(Object.assign({}, e), {
                                isSuccess: t
                            }))
                        }
                    }, {
                        key: "getFidoUserDevices",
                        value: function(e) {
                            return a.g ? Promise.resolve({
                                totalCount: 0,
                                responseMetaData: {},
                                fidoUserDeviceDTOList: []
                            }) : this.get("/api/admin/v1/fido2/users/devices", {
                                params: Object.assign(Object.assign({}, e), e.userIdNoList ? {
                                    userIdNoList: e.userIdNoList.join(",")
                                } : {})
                            }).then((function(e) {
                                return e.data
                            })).catch((function() {
                                return {
                                    totalCount: 0,
                                    responseMetaData: {},
                                    fidoUserDeviceDTOList: []
                                }
                            }))
                        }
                    }, {
                        key: "unregisterFidoUserDevice",
                        value: function(e) {
                            var t = {
                                credentialIdList: e
                            };
                            return this.delete("/api/admin/v1/domains/security/fido2/device", {
                                data: t
                            })
                        }
                    }, {
                        key: "getFidoLoginHistories",
                        value: function(e) {
                            return this.get("/api/admin/v1/domains/security/fido2/device/history", {
                                params: e
                            }).then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "getModifyingPasswordDate",
                        value: function(e) {
                            return this.get("/api/admin/v1/users/".concat(e, "/security/password")).then((function(e) {
                                return e.data
                            })).catch((function(e) {
                                var t, n = {
                                    passwordModifyDate: "",
                                    passwordModifyElapsedDays: 0
                                };
                                return "ADMIN_REQUEST_PASSWORD_CHANGE" === (null === (t = e.response.data) || void 0 === t ? void 0 : t.code) ? Object.assign({
                                    requestsChangePassword: !0
                                }, n) : n
                            }))
                        }
                    }, {
                        key: "getBlockOverseas",
                        value: function() {
                            return this.get("/api/admin/v1/domains/security/network/country/restrict").then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "changeBlockOverseas",
                        value: function(e) {
                            return this.patch("/api/admin/v1/domains/security/network/country/restrict", e)
                        }
                    }, {
                        key: "getTotalExcludedUsers",
                        value: function() {
                            return this.get("/api/admin/v1/domains/security/network/ip/restrict/excluded-users/total").then((function(e) {
                                return e.data.userNum
                            }))
                        }
                    }, {
                        key: "getExcluededUsers",
                        value: function(e, t) {
                            return this.get("/api/admin/v1/domains/security/network/ip/restrict/excluded-users", {
                                params: {
                                    page: e,
                                    size: t
                                }
                            }).then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "removeExcluededUsers",
                        value: function(e) {
                            return this.delete("/api/admin/v1/domains/security/network/ip/restrict/excluded-users", {
                                data: {
                                    userList: e
                                }
                            })
                        }
                    }, {
                        key: "addExcluededUsers",
                        value: function(e) {
                            return this.put("/api/admin/v1/domains/security/network/ip/restrict/excluded-users", {
                                userList: e
                            })
                        }
                    }, {
                        key: "canResetPasswords",
                        value: function(e) {
                            return this.get("/api/admin/v1/domains/".concat(e, "/password/bulk-reset"))
                        }
                    }, {
                        key: "getPasswordEncryptionKey",
                        value: function() {
                            return this.get("/cors/v1/password/keys", {
                                baseURL: E
                            })
                        }
                    }, {
                        key: "validatePassword",
                        value: function(e) {
                            return this.post("/cors/v1/password/verify", e, {
                                baseURL: E
                            })
                        }
                    }, {
                        key: "getAccessLog",
                        value: function(e, t) {
                            return this.get("/api/admin/v2/users/".concat(e, "/access-log"), {
                                params: t
                            })
                        }
                    }]) && c(t.prototype, n), r && c(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), u
                }(o.a);
            y.servicePath = "/auth", m([Object(r.c)()], y.prototype, "setUserTwoStepAuth", null), m([Object(r.c)()], y.prototype, "resetUserTwoStepAuth", null), m([Object(r.c)()], y.prototype, "unregisterFidoUserDevice", null);
            var _, A = y;
            ! function(e) {
                e[e.ALPHABETIC_NUMERIC = 1] = "ALPHABETIC_NUMERIC", e[e.ALPHABETIC_NUMERIC_SPECTIAL = 2] = "ALPHABETIC_NUMERIC_SPECTIAL"
            }(_ || (_ = {}));
            var v = new A;
            t.b = v
        },
        1735: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return c
            })), n.d(t, "b", (function() {
                return m
            }));
            var r = n(0),
                a = n(31);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function c(e) {
                var t = Object(a.i)(),
                    n = Object(a.h)(),
                    i = o(Object(r.useState)((function() {
                        return u(t.hash, e)
                    })), 2),
                    c = i[0],
                    s = i[1];
                return Object(r.useEffect)((function() {
                    s(u(t.hash, e))
                }), [t.hash, e]), [c, function(e) {
                    return n.push("#".concat(e))
                }]
            }

            function u(e, t) {
                var n = (null == e ? void 0 : e.substring(1)) || "",
                    r = {
                        value: n,
                        params: {}
                    };
                if (!e || !t) return r;
                var a = t.split("/"),
                    o = n.split("/"),
                    i = !0,
                    c = {};
                for (var u in a) {
                    var l = a[u],
                        f = o[u];
                    if (l.startsWith(":")) c[s(l)] = f;
                    else if (l !== f) {
                        i = !1;
                        break
                    }
                }
                return i && (r.params = c), r
            }

            function s(e) {
                var t = e;
                return t.startsWith(":") && (t = t.substring(1)), t.endsWith("?") && (t = t.slice(-1)), t
            }

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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

            function p(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != l(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != l(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == l(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var m = function() {
                var e = Object(a.i)(),
                    t = Object(a.h)(),
                    n = {};
                return e.search && e.search.substr(1).split("&").forEach((function(e) {
                    var t = e.split("="),
                        r = t[0];
                    n = Object.assign(Object.assign({}, n), p({}, r, decodeURIComponent(t[1])))
                })), [n, function() {
                    var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        r = "";
                    Object.entries(n).forEach((function(e) {
                        var t = f(e, 2),
                            n = t[0],
                            a = t[1];
                        r = "".concat(r).concat(n, "=").concat(encodeURIComponent(String(a)), "&")
                    })), r = r.slice(0, -1), t.push("".concat(e.pathname, "?").concat(r).concat(e.hash))
                }]
            }
        },
        1738: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return s
            })), n.d(t, "b", (function() {
                return l
            }));
            var r = n(0),
                a = n.n(r),
                o = n(12),
                i = n.n(o),
                c = n(31),
                u = n(1711),
                s = Object(r.createContext)();

            function l(e) {
                var t = e.children,
                    n = Object(c.i)().pathname,
                    o = Object(u.e)(),
                    i = Object(r.useMemo)((function() {
                        var e, t = function(e) {
                                var t = e.path;
                                return n.startsWith(t)
                            },
                            r = o.find(t);
                        return null === (e = (null == r ? void 0 : r.lnbs.find(t)) || r) || void 0 === e ? void 0 : e.code
                    }), [o, n]),
                    l = Object(r.useMemo)((function() {
                        return {
                            menuCode: i
                        }
                    }), [i]);
                return a.a.createElement(s.Provider, {
                    value: l
                }, t)
            }
            l.propTypes = {
                children: i.a.node.isRequired
            }
        },
        1742: function(e, t, n) {
            "use strict";
            var r;
            ! function(e) {
                e.COMMON_MANAGEMENT = "COMMON_MANAGEMENT", e.SERVICE_MANAGEMENT = "SERVICE_MANAGEMENT", e.ETC_MANAGEMENT = "ETC_MANAGEMENT", e.__DIVIDER__ = "__DIVIDER__", e.GENERAL = "GENERAL", e.GENERAL_COMPANY = "GENERAL_COMPANY", e.GENERAL_CUSTOM = "GENERAL_CUSTOM", e.GENERAL_DOMAIN = "GENERAL_DOMAIN", e.GENERAL_TENANT = "GENERAL_TENANT", e.GENERAL_WITHDRAW = "GENERAL_WITHDRAW", e.MEMBER = "MEMBER", e.MEMBER_USERS = "MEMBER_USERS", e.MEMBER_INVITES = "MEMBER_INVITES", e.MEMBER_ORG_UNITS = "MEMBER_ORG_UNITS", e.MEMBER_GROUPS = "MEMBER_GROUPS", e.MEMBER_JOB = "MEMBER_JOB", e.MEMBER_STATUS = "MEMBER_STATUS", e.MEMBER_WAITING_USERS = "MEMBER_WAITING_USERS", e.SERVICE = "SERVICE", e.SERVICE_BOARD = "SERVICE_BOARD", e.SERVICE_MESSAGE = "SERVICE_MESSAGE", e.SERVICE_MAIL = "SERVICE_MAIL", e.SERVICE_CALENDAR = "SERVICE_CALENDAR", e.SERVICE_CONTACT = "SERVICE_CONTACT", e.SERVICE_DRIVE = "SERVICE_DRIVE", e.SERVICE_FORM = "SERVICE_FORM", e.SERVICE_BOT = "SERVICE_BOT", e.SERVICE_TEMPLATE = "SERVICE_TEMPLATE", e.SERVICE_VIDEO_CONFERENCE = "VIDEO_CONFERENCE", e.SERVICE_SECRETARY_BOT = "SERVICE_SECRETARY_BOT", e.SERVICE_SUPPORT_MEMBER = "SERVICE_SUPPORT_MEMBER", e.SERVICE_SUPPORT_WORKFLOW = "SERVICE_SUPPORT_WORKFLOW", e.SERVICE_SUPPORT_RESERVE = "SERVICE_SUPPORT_RESERVE", e.SERVICE_SUPPORT_PLEDGE = "SERVICE_SUPPORT_PLEDGE", e.SERVICE_SUPPORT_TIMECLOCK = "SERVICE_SUPPORT_TIMECLOCK", e.SERVICE_SUPPORT_SALARY = "SERVICE_SUPPORT_SALARY", e.SERVICE_SUPPORT_PERFORMANCE_REVIEW = "SERVICE_SUPPORT_PERFORMANCE_REVIEW", e.SERVICE_SUPPORT_EXPENSE = "SERVICE_SUPPORT_EXPENSE", e.SERVICE_SUPPORT_BUDGET = "SERVICE_SUPPORT_BUDGET", e.SERVICE_SUPPORT_FINANCE = "SERVICE_SUPPORT_FINANCE", e.SERVICE_SUPPORT_BIZCOST = "SERVICE_SUPPORT_BIZCOST", e.SERVICE_SUPPORT_SALES = "SERVICE_SUPPORT_SALES", e.SERVICE_SUPPORT_TAX = "SERVICE_SUPPORT_TAX", e.SERVICE_SUPPORT_SCA = "SERVICE_SUPPORT_SCA", e.SERVICE_WHALESPACE_ADMIN = "SERVICE_WHALESPACE_ADMIN", e.SERVICE_WHALESPACE_DEVICES = "SERVICE_WHALESPACE_DEVICES", e.SERVICE_WHALESPACE_BROWSER = "SERVICE_WHALESPACE_BROWSER", e.SERVICE_WHALESPACE_POLICY = "SERVICE_WHALESPACE_POLICY", e.SERVICE_WHALESPACE_SETTINGS = "SERVICE_WHALESPACE_SETTINGS", e.SERVICE_CLOVANOTE = "SERVICE_CLOVANOTE", e.SERVICE_CXTALK = "SERVICE_CXTALK", e.SERVICE_AISTUDIO = "SERVICE_AISTUDIO", e.SECURITY = "SECURITY", e.SECURITY_DEVICES = "SECURITY_DEVICES", e.SECURITY_ACCOUNT = "SECURITY_ACCOUNT", e.SECURITY_MOBILE = "SECURITY_MOBILE", e.SECURITY_NETWORK = "SECURITY_NETWORK", e.SECURITY_FILE = "SECURITY_FILE", e.SECURITY_MAIL = "SECURITY_MAIL", e.SECURITY_GROUP = "SECURITY_GROUP", e.SECURITY_ADMIN = "SECURITY_ADMIN", e.SECURITY_SERVICE = "SECURITY_SERVICE", e.SECURITY_ORGANIZATION = "SECURITY_ORGANIZATION", e.SECURITY_EXTERNAL_MESSAGING = "SECURITY_EXTERNAL_MESSAGING", e.SECURITY_DRIVE_LINKS = "SECURITY_DRIVE_LINKS", e.SECURITY_SIMPLE_AUTH = "SECURITY_SIMPLE_AUTH", e.SECURITY_CLOVANOTE = "SECURITY_CLOVANOTE", e.SECURITY_CONDITIONAL_ACCESS_POLICY = "SECURITY_CONDITIONAL_ACCESS_POLICY", e.STATISTICS = "STATISTICS", e.STATISTICS_ACCOUNTS = "STATISTICS_ACCOUNTS", e.STATISTICS_ACTIVE_USERS = "STATISTICS_ACTIVE_USERS", e.STATISTICS_WHALESPACE_ACTIVE_USERS = "STATISTICS_WHALESPACE_ACTIVE_USERS", e.STATISTICS_INSTALLATION = "STATISTICS_INSTALLATION", e.STATISTICS_SHARED_STORAGE = "STATISTICS_SHARED_STORAGE", e.STATISTICS_WHALESPACE_SERVICE_VISIT = "STATISTICS_WHALESPACE_SERVICE_VISIT", e.STATISTICS_BOARD = "STATISTICS_BOARD", e.STATISTICS_MESSAGE = "STATISTICS_MESSAGE", e.STATISTICS_MAIL = "STATISTICS_MAIL", e.STATISTICS_CALENDAR = "STATISTICS_CALENDAR", e.STATISTICS_CONTACT = "STATISTICS_CONTACT", e.STATISTICS_DRIVE = "STATISTICS_DRIVE", e.STATISTICS_FORM = "STATISTICS_FORM", e.STATISTICS_TASK = "STATISTICS_TASK", e.STATISTICS_CLOVANOTE = "STATISTICS_CLOVANOTE", e.STATISTICS_AISTUDIO = "STATISTICS_AISTUDIO", e.AUDIT = "AUDIT", e.AUDIT_ADMIN = "AUDIT_ADMIN", e.AUDIT_APPROVAL = "AUDIT_APPROVAL", e.AUDIT_WHALESPACE_ADMIN = "AUDIT_WHALESPACE_ADMIN", e.AUDIT_LOGIN = "AUDIT_LOGIN", e.AUDIT_BOARD = "AUDIT_BOARD", e.AUDIT_DRIVE = "AUDIT_DRIVE", e.AUDIT_CALENDAR = "AUDIT_CALENDAR", e.AUDIT_CONTACT = "AUDIT_CONTACT", e.AUDIT_TASK = "AUDIT_TASK", e.AUDIT_FORM = "AUDIT_FORM", e.AUDIT_SCREEN_SHARE = "AUDIT_SCREEN_SHARE", e.AUDIT_WORKSON = "AUDIT_WORKSON", e.AUDIT_NOTE = "AUDIT_NOTE", e.AUDIT_MAIL = "AUDIT_MAIL", e.AUDIT_MESSAGE = "AUDIT_MESSAGE", e.AUDIT_TEL_MESSAGE = "AUDIT_TEL_MESSAGE", e.AUDIT_TEMPLATE = "AUDIT_TEMPLATE", e.AUDIT_BOT_API = "AUDIT_BOT_API", e.AUDIT_DEVELOPERS_CONSOLE = "AUDIT_DEVELOPERS_CONSOLE", e.AUDIT_FILE_DOWNLOAD = "AUDIT_FILE_DOWNLOAD", e.AUDIT_SCREEN_CAPTURE = "AUDIT_SCREEN_CAPTURE", e.AUDIT_LOG_DOWNLOAD = "AUDIT_LOG_DOWNLOAD", e.AUDIT_CLOVANOTE = "AUDIT_CLOVANOTE", e.AUDIT_PAYROLL = "AUDIT_PAYROLL", e.MONITORING = "MONITORING", e.MONITORING_INCOMING_MAIL = "MONITORING_INCOMING_MAIL", e.MONITORING_OUTGOING_MAIL = "MONITORING_OUTGOING_MAIL", e.MONITORING_DRIVE = "MONITORING_DRIVE", e.MONITORING_MESSAGE = "MONITORING_MESSAGE", e.MONITORING_MESSAGE_CONTENT = "MONITORING_MESSAGE_CONTENT", e.MONITORING_WHITE_LIST = "MONITORING_WHITE_LIST", e.ARCHIVE = "ARCHIVE", e.ARCHIVE_POLICY = "ARCHIVE_POLICY", e.ARCHIVE_ISSUES = "ARCHIVE_ISSUES", e.ARCHIVE_DOWNLOADS = "ARCHIVE_DOWNLOADS", e.PAY = "PAY", e.PAY_USAGE_STATUS = "PAY_USAGE_STATUS", e.PAY_BILLING_HISTORY = "PAY_BILLING_HISTORY", e.PAY_USAGE_HISTORY = "PAY_USAGE_HISTORY", e.PAY_UPGRADE = "PAY_UPGRADE", e.PAY_OPTIONS = "PAY_OPTIONS", e.PAY_PAYMENT_METHOD = "PAY_PAYMENT_METHOD", e.PAY_SETTINGS = "PAY_SETTINGS", e.UPGRADE = "UPGRADE", e.UPGRADE_USAGE_STATUS = "UPGRADE_USAGE_STATUS", e.UPGRADE_BILLING_HISTORY = "UPGRADE_BILLING_HISTORY", e.UPGRADE_USAGE_HISTORY = "UPGRADE_USAGE_HISTORY", e.UPGRADE_UPGRADE = "UPGRADE_UPGRADE", e.UPGRADE_OPTIONS = "UPGRADE_OPTIONS", e.UPGRADE_PAYMENT_METHOD = "UPGRADE_PAYMENT_METHOD", e.UPGRADE_SETTINGS = "UPGRADE_SETTINGS", e.PURCHASE_BILLING = "PURCHASE_BILLING", e.PURCHASE_BILLING_USAGE_STATUS = "PURCHASE_BILLING_USAGE_STATUS", e.PURCHASE_BILLING_APPLY_PRODUCT = "PURCHASE_BILLING_APPLY_PRODUCT", e.PURCHASE_LICENSE_MANAGE = "PURCHASE_LICENSE_MANAGE", e.PURCHASE_BILLING_USAGE_HISTORY = "PURCHASE_BILLING_USAGE_HISTORY", e.PURCHASE_BILLING_HISTORY = "PURCHASE_BILLING_HISTORY", e.PURCHASE_BILLING_PAYMENT_METHOD = "PURCHASE_BILLING_PAYMENT_METHOD", e.PARTNERS = "PARTNERS", e.PARTNERS_SEARCH = "PARTNERS_SEARCH", e.PARTNERS_ACCESSBILITY = "PARTNERS_ACCESSBILITY", e.APPDIRECTORY = "APPDIRECTORY", e.APPDIRECTORY_MAIN = "APPDIRECTORY_MAIN", e.APPDIRECTORY_INSTALLED_APPS = "APPDIRECTORY_INSTALLED_APPS", e.APPDIRECTORY_APP_REQUESTS = "APPDIRECTORY_APP_REQUESTS"
            }(r || (r = {})), t.a = r
        },
        1771: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return a
            })), n.d(t, "a", (function() {
                return o
            }));
            var r = n(0),
                a = function() {
                    return Object(r.createContext)({
                        goNextStep: function() {},
                        goPrevStep: function() {},
                        steps: [],
                        current: {
                            title: "",
                            render: null,
                            index: 0
                        },
                        state: {}
                    })
                },
                o = a()
        },
        1930: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return E
            })), n.d(t, "d", (function() {
                return b
            })), n.d(t, "e", (function() {
                return _
            })), n.d(t, "b", (function() {
                return A
            })), n.d(t, "a", (function() {
                return v
            }));
            var r, a, o, i = n(10),
                c = n(6),
                u = n(145),
                s = n(32),
                l = n(4),
                f = n(1704);

            function d(e) {
                return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function p(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != d(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != d(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == d(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var m = c.a.GUIDE_DOCS_URL,
                E = function(e) {
                    var t;
                    return Object.assign(Object.assign({
                        FR: i.a.t("pay.word.item.free.extension"),
                        LT: i.a.t("pay.word.item.lite.lbl"),
                        BS: i.a.t("pay.word.item.basic.lbl"),
                        PRM: i.a.t("pay.word.item.premium.lbl")
                    }, "kr" === e ? {
                        LT_T: i.a.t("pay.word.item.lite_trial_kr"),
                        BS_T: i.a.t("pay.word.item.basic_trial_kr"),
                        PRM_T: i.a.t("pay.word.item.premium_trial_kr")
                    } : {
                        LT_T: i.a.t("pay.word.item.lite_trial_jp"),
                        BS_T: i.a.t("pay.word.item.basic_trial_jp"),
                        PRM_T: i.a.t("pay.word.item.premium_trial_jp")
                    }), (p(t = {}, s.c.standard.code, i.a.t("pay.word.item.standard.extension")), p(t, s.c.standardTrial.code, i.a.t("appdirectory.detail.subtitle.standardtrial")), p(t, s.c.advanced.code, i.a.t("pay.word.item.advanced.extension")), p(t, s.c.advancedTrial.code, i.a.t("appdirectory.detail.subtitle.advancedtrial")), t))
                },
                b = (p(r = {}, s.a.DRIVE, Object(u.b)("pay.option.drive.lbl")), p(r, s.a.MESSAGE_ARCHIVING, Object(u.b)("pay.option.message-archive.lbl")), p(r, s.a.MAIL_ARCHIVING, Object(u.b)("pay.option.mail-archive.lbl")), p(r, s.a.BUSINESS_CONTACT, Object(u.b)("pay.option.contact.lbl")), p(r, s.a.SHARED_STORAGE, Object(u.b)("pay.option.shared-storage.lbl")), p(r, s.a.OLD_ARCHIVING, Object(u.b)("pay.usagestatus.option.lbl.archive")), p(r, s.a.OLD_SHARED_STORAGE, Object(u.b)("pay.usagestatus.option.lbl.storage")), r),
                S = function(e) {
                    return Object(u.b)("option.product.contacts.max", {
                        n: Object(f.a)(e)
                    })
                },
                y = function(e) {
                    return Object(u.b)("pay.usagestatus.option.sharedstorage.desc_2", {
                        N: e
                    })
                },
                _ = (p(a = {}, s.b.BUSINESS_CONTACT_250K, S(25e4)), p(a, s.b.BUSINESS_CONTACT_500K, S(5e5)), p(a, s.b.BUSINESS_CONTACT_1500K, S(15e5)), p(a, s.b.BUSINESS_CONTACT_5000K, S(5e6)), p(a, s.b.SHARED_STORAGE_1TB, y(1)), p(a, s.b.SHARED_STORAGE_5TB, y(5)), p(a, s.b.SHARED_STORAGE_10TB, y(10)), p(a, s.b.SHARED_STORAGE_25TB, y(25)), p(a, s.b.SHARED_STORAGE_50TB, y(50)), p(a, s.b.SHARED_STORAGE_100TB, y(100)), p(a, s.b.SHARED_STORAGE_500TB, y(500)), a),
                A = function() {
                    return {
                        FREE: "-",
                        TRIAL: "-",
                        MONTHLY: i.a.t("pay.word.contract.monthly"),
                        ANNUAL: i.a.t("pay.word.contract.annual"),
                        ANNUAL_LICENSE: i.a.t("pay.word.contract.annual"),
                        ANNUAL_PREPAY_LICENSE: i.a.t("pay.word.contract.annualprepaid")
                    }
                },
                v = (p(o = {
                    PLATFORM: "".concat(m, "/join-userinfo-terms"),
                    PLATFORM_JP: "".concat(m, "/adm-ptn-terms"),
                    PERSONAL_INFO: "".concat(m, "/join-userinfo-privacy1"),
                    PERSONAL_INFO_JP: "".concat(m, "/adm-ptn-privacy"),
                    PERSONAL_INFO_DUTY: "".concat(m, "/join-userinfo-privacy2"),
                    API: "".concat(m, "/adm-blptn-api")
                }, l.e.CORE, "".concat(m, "/join-userinfo-coreterms")), p(o, l.e.DRIVE, "".concat(m, "/join-userinfo-drterms")), p(o, l.e.NOTE, "".concat(m, "/join-clova-terms")), p(o, l.e.APPROVAL, "".concat(m, "/join-userinfo-sptterms")), p(o, l.e.ATTENDANCE, "".concat(m, "/join-userinfo-sptterms")), p(o, l.e.PAYROLL, "".concat(m, "/join-userinfo-sptterms")), p(o, l.e.FINANCE, "".concat(m, "/join-userinfo-sptterms")), p(o, l.e.STORAGE, "".concat(m, "/adm-blupgrade-storage-terms ")), o)
        },
        1931: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return f
            }));
            var r = n(6),
                a = n(1708),
                o = n(15),
                i = n(4);

            function c(e) {
                return (c = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != c(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != c(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == c(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var f = {
                    commonColor: [i.e.CORE, i.e.WORKS, i.e.APPROVAL, i.e.DRIVE, i.e.NOTE, i.e.NOTE_AI],
                    mobileApp: [i.e.CORE, i.e.WORKS, i.e.APPROVAL],
                    pcWeb: [i.e.CORE, i.e.WORKS, i.e.APPROVAL, i.e.DRIVE, i.e.NOTE, i.e.NOTE_AI],
                    pcApp: [i.e.CORE, i.e.WORKS]
                },
                d = {
                    commonColor: {
                        type: a.d.ALL_FREE
                    },
                    mobileApp: {
                        type: a.d.EXCLUDE_PAID,
                        products: [i.e.APPROVAL]
                    },
                    pcWeb: {
                        type: a.d.ALL_FREE
                    },
                    pcApp: {
                        type: a.d.SOME_FREE
                    }
                };
            t.b = function() {
                var e = Object(o.e)().data.gsaasProducts,
                    t = Object(a.e)({
                        freePlanInfo: d
                    }).isFreePlan;
                return Object.entries(f).reduce((function(n, a) {
                    var o, c, l = s(a, 2),
                        f = l[0],
                        d = l[1],
                        p = (c = d, r.e ? {
                            blocked: !1,
                            preview: !0
                        } : e.isEmpty ? {
                            blocked: !0,
                            preview: !0
                        } : {
                            preview: e.products.filter((function(e) {
                                var t = e.productGroup.productGroupId;
                                return c.includes(t)
                            })).some((function(e) {
                                return !e.isFree
                            })) || e.every([i.e.CORE])
                        }),
                        m = p.blocked,
                        E = p.preview;
                    return Object.assign(Object.assign({}, n), (u(o = {}, "".concat(f, "Blocked"), null != m ? m : t(f)), u(o, "".concat(f, "Preview"), E), o))
                }), {})
            }
        },
        1964: function(e, t, n) {
            "use strict";

            function r(e) {
                var t, n, r;
                for (t = n = 0; r = e.charCodeAt(n++); t += r >> 11 ? 3 : r >> 7 ? 2 : 1);
                return t
            }

            function a(e, t) {
                var n, r, a;
                for (n = r = 0; a = e.charCodeAt(r++);)
                    if ((n += a >> 11 ? 3 : a >> 7 ? 2 : 1) > t) return e.slice(0, r - 1);
                return e
            }
            n.d(t, "a", (function() {
                return r
            })), n.d(t, "b", (function() {
                return a
            }))
        },
        1965: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return c
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o);

            function c(e) {
                var t = e.stepContext,
                    n = Object(r.useContext)(t),
                    o = n.steps,
                    c = n.current;
                return c.title ? a.a.createElement("div", {
                    className: "step_navigator"
                }, a.a.createElement("ul", null, o.filter((function(e) {
                    return !!e.title
                })).map((function(e, t) {
                    var n = e.title;
                    return a.a.createElement("li", {
                        key: t,
                        className: i()({
                            current: c.index === t,
                            passed: c.index > t
                        })
                    }, n)
                })))) : null
            }
        },
        1996: function(e, t, n) {
            "use strict";
            n.d(t, "e", (function() {
                return f
            })), n.d(t, "d", (function() {
                return d
            })), n.d(t, "b", (function() {
                return m
            })), n.d(t, "c", (function() {
                return S
            })), n.d(t, "f", (function() {
                return v
            })), n.d(t, "a", (function() {
                return C
            }));
            var r = n(0),
                a = n(7);

            function o(e) {
                return (o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function i(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != o(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != o(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == o(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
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
            var s = {
                    default: {},
                    validate: {},
                    errorMessage: {},
                    validateOn: ["change"]
                },
                l = {
                    set: function(e) {
                        return e
                    },
                    validate: {},
                    errorMessage: {}
                };

            function f() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object.assign(Object.assign({}, s), e),
                    n = Object(r.useRef)({}),
                    o = Object(r.useState)(t.default),
                    u = c(o, 2),
                    f = u[0],
                    d = u[1],
                    y = Object(r.useState)((function() {
                        return b(t.default, (function() {
                            return !1
                        }))
                    })),
                    _ = c(y, 2),
                    A = _[0],
                    v = _[1],
                    I = Object(r.useState)({}),
                    O = c(I, 2),
                    T = O[0],
                    R = O[1],
                    h = function(e) {
                        var r, o, u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                            s = Object.assign(Object.assign({}, l), u),
                            b = null !== (o = null !== (r = s.default) && void 0 !== r ? r : m(t.default, e)) && void 0 !== o ? o : "",
                            S = function(r, o) {
                                var i, u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                                if (u[e] = !0, s.validateWith) {
                                    var l = Object(a.isArray)(s.validateWith) ? s.validateWith : [s.validateWith];
                                    l.forEach((function(e) {
                                        var t;
                                        u[e] || null === (t = n.current[e]) || void 0 === t || t.validate(m(o, e), o, u)
                                    }))
                                }
                                var f = a.isPlainObject,
                                    d = Object.assign(Object.assign({}, f(t.validate) ? t.validate : {
                                        default: t.validate
                                    }), f(s.validate) ? s.validate : {
                                        default: s.validate
                                    }),
                                    b = Object.assign(Object.assign({}, f(t.errorMessage) ? t.errorMessage : {
                                        default: t.errorMessage
                                    }), f(s.errorMessage) ? s.errorMessage : {
                                        default: s.errorMessage
                                    }),
                                    S = Object.entries(d).find((function(e) {
                                        return !(0, c(e, 2)[1])(r, o)
                                    })),
                                    y = !!S && (null === (i = b[S[0]]) || void 0 === i || i);
                                return v((function(t) {
                                    return E(t, p(e, y))
                                })), !y
                            },
                            y = !!n.current[e],
                            _ = y ? m(f, e) : b;
                        y || (d((function(t) {
                            return E(t, p(e, b))
                        })), t.validateOn.includes("init") && S(b, f), n.current = Object.assign(Object.assign({}, n.current), i({}, e, {
                            validate: S
                        })));
                        var A = function() {
                                void 0 === m(T, e) && R((function(t) {
                                    return E(t, p(e, !0))
                                }))
                            },
                            I = function(n) {
                                var r = n.currentTarget,
                                    a = s.set(["checkbox", "radio"].includes(r.type) ? r.checked : r.value);
                                d((function(n) {
                                    var r = E(n, p(e, a));
                                    return t.validateOn.includes("change") && S(a, r), r
                                })), A()
                            },
                            O = function() {
                                t.validateOn.includes("blur") && S(_, f), A()
                            };
                        return {
                            value: _,
                            onChange: I,
                            onBlur: O
                        }
                    },
                    g = S(A, (function(e) {
                        return !e
                    })),
                    C = function(e, t) {
                        if (void 0 === t) {
                            var r = {};
                            return Object.entries(n.current).map((function(t) {
                                var n = c(t, 2),
                                    a = n[0],
                                    o = n[1].validate;
                                return r[a] || o(m(e, a), e, r)
                            })).every(Boolean)
                        }
                        return n[t] ? n[t].validate(m(e, t), e) : (console.error("[useForm] No element exist with name: ".concat(t)), !1)
                    },
                    N = function(e, t) {
                        d((function(n) {
                            var r = "function" == typeof e ? e(n) : e;
                            return (null == t ? void 0 : t.shouldValidate) && C(r), r
                        }))
                    };
                return {
                    as: h,
                    value: f,
                    setValue: N,
                    error: A,
                    valid: g,
                    validate: function(e) {
                        return C(f, e)
                    },
                    touchedFields: T
                }
            }

            function d(e) {
                return e.split(/\.|\[|\]/).filter(Boolean).map((function(e) {
                    return e.replace(/"|'/g, "")
                }))
            }

            function p(e, t) {
                return d(e).reverse().reduce((function(e, t) {
                    return /[^0-9]/g.test(t) ? i({}, t, e) : Array(Number(t)).fill(void 0).concat(e)
                }), t)
            }

            function m(e, t) {
                if (function(e, t) {
                        var n = e;
                        return d(t).every((function(e) {
                            return !!Object.prototype.hasOwnProperty.call(n, e) && (n = n[e], !0)
                        }))
                    }(e, t)) return d(t).reduce((function(e, t) {
                    return e[t]
                }), e)
            }

            function E(e, t) {
                return Object(a.mergeWith)(Object(a.cloneDeep)(e), t, (function() {
                    if (Object(a.isArray)(e) && Object(a.isArray)(t)) return e.length > t.length ? e.slice().map((function(e, n) {
                        return null != e ? e : t[n]
                    })) : t.slice().map((function(t, n) {
                        var r;
                        return null !== (r = e[n]) && void 0 !== r ? r : t
                    }))
                }))
            }

            function b(e, t) {
                return Object(a.isObject)(e) ? Object.fromEntries(Object.entries(e).map((function(e) {
                    var n = c(e, 2),
                        r = n[0],
                        o = n[1];
                    return Object(a.isArray)(o) ? [r, o.map((function(e) {
                        return b(e, t)
                    }))] : Object(a.isPlainObject)(o) ? [r, b(o, t)] : [r, t(o)]
                }))) : t(e)
            }

            function S(e, t) {
                return Object(a.isObject)(e) ? Object.values(e).every((function(e) {
                    return Object(a.isArray)(e) ? e.every((function(e) {
                        return S(e, t)
                    })) : Object(a.isPlainObject)(e) ? S(e, t) : t(e)
                })) : t(e)
            }
            var y = n(31);

            function _(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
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

            function v(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                    o = Object(y.h)(),
                    i = Object(r.useState)(t),
                    c = _(i, 2),
                    u = c[0],
                    s = c[1],
                    l = Object(r.useState)(n),
                    f = _(l, 2),
                    d = f[0],
                    p = f[1],
                    m = Object(a.isFunction)(e) ? e(d) : e,
                    E = Math.min(m.length - 1, u),
                    b = Object.assign(Object.assign({}, m[E]), {
                        index: E
                    }),
                    S = function(e) {
                        p((function(t) {
                            return Object.assign(Object.assign({}, t), e)
                        })), s((function(e) {
                            return Math.min(m.length - 1, e + 1)
                        }))
                    },
                    A = function(e) {
                        p((function(t) {
                            return Object.assign(Object.assign({}, t), e)
                        })), s((function(e) {
                            return Math.max(e - 1, 0)
                        })), 0 === u && o.goBack()
                    };
                return Object(r.useMemo)((function() {
                    return {
                        goPrevStep: A,
                        goNextStep: S,
                        steps: m,
                        current: b,
                        state: d
                    }
                }), [m, b, d])
            }

            function I(e) {
                return (I = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function R(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function h(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, g(r.key), r)
                }
            }

            function g(e) {
                var t = function(e, t) {
                    if ("object" != I(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != I(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == I(t) ? t : t + ""
            }
            var C = function() {
                function e() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    R(this, e), this.obj = t, this.obj = t
                }
                return function(e, t, n) {
                    t && h(e.prototype, t), n && h(e, n), Object.defineProperty(e, "prototype", {
                        writable: !1
                    })
                }(e, [{
                    key: "append",
                    value: function(e, t) {
                        var n, r, o;
                        return Object(a.isObject)(e) && (this.obj = Object.assign(Object.assign({}, this.obj), e)), Object(a.isString)(e) && (this.obj = Object.assign(Object.assign({}, this.obj), (n = {}, o = t, (r = g(r = e)) in n ? Object.defineProperty(n, r, {
                            value: o,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : n[r] = o, n))), console.error("[QueryString] invalid parameters."), this
                    }
                }, {
                    key: "get",
                    value: function(e) {
                        return this.obj[e]
                    }
                }, {
                    key: "toString",
                    value: function() {
                        var e = Object.entries(this.obj).reduce((function(e, t) {
                            var n = O(t, 2),
                                r = n[0],
                                a = n[1];
                            return null == a ? e : e.concat("".concat(r, "=").concat(encodeURIComponent(a)))
                        }), []);
                        return "?".concat(e.join("&"))
                    }
                }]), e
            }()
        },
        1998: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            })), n.d(t, "b", (function() {
                return a
            }));
            var r = ["by-works.net", "by-works.com", "by-works.biz"],
                a = function(e) {
                    return r.some((function(t) {
                        return e.endsWith(".".concat(t)) || e === t
                    }))
                }
        },
        2016: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return i
            }));
            var r = n(4),
                a = n(218),
                o = {
                    "shared-contact": {
                        visibleProducts: [r.e.CORE, r.e.WORKS]
                    },
                    "cstalk-contact": {
                        visibleProducts: [r.e.CORE, r.e.WORKS]
                    }
                },
                i = Object(a.a)(o)("shared-contact");
            t.a = function() {
                return Object(a.c)({
                    visibleInfo: o
                })
            }
        },
        2067: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return d
            })), n.d(t, "e", (function() {
                return p
            })), n.d(t, "h", (function() {
                return m
            })), n.d(t, "f", (function() {
                return E
            })), n.d(t, "i", (function() {
                return b
            })), n.d(t, "g", (function() {
                return S
            })), n.d(t, "c", (function() {
                return A
            })), n.d(t, "b", (function() {
                return v
            })), n.d(t, "d", (function() {
                return O
            }));
            var r = n(10),
                a = n(7),
                o = n.n(a),
                i = n(28),
                c = n(6),
                u = n(2197);

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function f(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != s(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != s(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == s(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function d(e) {
                var t = e.businessDetail;
                return {
                    companyName: E(e.companyName),
                    companyPhone: b(e.companyPhone),
                    managerEmail: S(e.managerEmail),
                    businessDetail: {
                        customerTaxReference: y(t.customerTaxReference),
                        president: m(t.president),
                        postCode: m(t.postCode),
                        address: m(t.address),
                        businessClass: m(t.businessClass),
                        businessCategory: m(t.businessCategory),
                        certifyFile: !!t.certifyFileName || _(t.certifyFile),
                        accountManagerName: m(t.accountManagerName),
                        accountManagerPhone: b(t.accountManagerPhone),
                        accountManagerEmail: S(t.accountManagerEmail)
                    }
                }
            }

            function p(e, t) {
                var n = e.businessDetail;
                if ("jp" === t) return m(e.companyName) && m(e.companyPhone) && !/^@|@$/.test(e.managerEmail) && m(n.postCode) && m(n.address);
                if ("kr" === t) {
                    if ([u.a.INDIVIDUAL_BUSINESS, u.a.CORPORATE_BUSINESS, u.a.PUBLIC_INSTITUTION].includes(n.businessType)) return m(e.companyName) && m(e.companyPhone) && !/^@|@$/.test(e.managerEmail) && m(n.customerTaxReference) && m(n.president) && m(n.address) && m(n.businessClass) && m(n.businessCategory) && (n.certifyFileName || n.certifyFile) && m(n.accountManagerName) && m(n.accountManagerPhone) && !/^@|@$/.test(n.accountManagerEmail);
                    if ([u.a.ETC].includes(n.businessType)) return m(e.companyName) && m(e.companyPhone) && !/^@|@$/.test(e.managerEmail) && m(n.president) && m(n.address)
                }
            }

            function m(e) {
                return !!e && "" !== e.trim()
            }

            function E(e) {
                var t = e.replace(/\s/g, "").toLowerCase();
                return !i.b.includes(t) && "" !== t
            }

            function b(e) {
                return /^[0-9\-*#+PT()]+$/.test(e)
            }

            function S(e) {
                return /^[\w~\-.]+@[\w~-]+(\.[\w~-]+)+$/.test(e)
            }

            function y(e) {
                return /^[0-9]{10}$/.test(e)
            }

            function _(e) {
                return !!e && !(e.size > 5242880)
            }

            function A(e) {
                switch (e) {
                    case u.a.INDIVIDUAL_BUSINESS:
                        return r.a.t("pay.upgrade.trialtopaid.companyinfo.type_private");
                    case u.a.CORPORATE_BUSINESS:
                        return r.a.t("pay.upgrade.trialtopaid.companyinfo.type_corp");
                    case u.a.PUBLIC_INSTITUTION:
                        return r.a.t("pay.upgrade.trialtopaid.companyinfo.type_public");
                    case u.a.ETC:
                        return r.a.t("pay.upgrade.trialtopaid.companyinfo.type_etc")
                }
            }

            function v(e) {
                var t = e.businessDetail;
                return t.businessType === u.a.ETC ? I({
                    companyName: e.companyName,
                    companyPhone: e.companyPhone,
                    managerEmail: e.managerEmail,
                    "businessDetail.businessType": t.businessType,
                    "businessDetail.president": t.president,
                    "businessDetail.address": t.address
                }) : I(function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? l(Object(n), !0).forEach((function(t) {
                            f(e, t, n[t])
                        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l(Object(n)).forEach((function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                        }))
                    }
                    return e
                }({
                    companyName: e.companyName,
                    companyPhone: e.companyPhone,
                    managerEmail: e.managerEmail,
                    "businessDetail.businessType": t.businessType,
                    "businessDetail.customerTaxReference": t.customerTaxReference,
                    "businessDetail.president": t.president,
                    "businessDetail.address": t.address,
                    "businessDetail.businessClass": t.businessClass,
                    "businessDetail.businessCategory": t.businessCategory,
                    "businessDetail.accountManagerName": t.accountManagerName,
                    "businessDetail.accountManagerPhone": t.accountManagerPhone,
                    "businessDetail.accountManagerEmail": t.accountManagerEmail
                }, t.certifyFile ? {
                    "businessDetail.certifyFile": t.certifyFile,
                    "businessDetail.certifyFileName": t.certifyFile.name
                } : {}))
            }

            function I() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = new FormData;
                return Object.keys(e).forEach((function(n) {
                    t.append(n, o.a.isString(e[n]) ? encodeURI(e[n]) : e[n])
                })), t
            }

            function O() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : c.a.REGION;
                return "".concat(c.a.GUIDE_DOCS_URL, "jp" === e ? "/adm-blupgrade-plan-qm3" : "/adm-blupgrade-paid-detail")
            }
        },
        2099: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return l
            }));
            var r = n(0),
                a = n.n(r),
                o = n(12),
                i = n.n(o),
                c = n(31),
                u = ["to"];

            function s() {
                return (s = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function l(e) {
                var t = e.to,
                    n = function(e, t) {
                        if (null == e) return {};
                        var n, r, a = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var r in e)
                                if ({}.hasOwnProperty.call(e, r)) {
                                    if (-1 !== t.indexOf(r)) continue;
                                    n[r] = e[r]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (r = 0; r < o.length; r++) n = o[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                        }
                        return a
                    }(e, u),
                    r = Object(c.i)();
                return a.a.createElement(c.b, s({
                    to: "".concat(t).concat(r.search).concat(r.hash)
                }, n))
            }
            l.propTypes = {
                to: i.a.string.isRequired
            }
        },
        2104: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return O
            })), n.d(t, "b", (function() {
                return T
            }));
            var r = n(0),
                a = n.n(r),
                o = n(7),
                i = n.n(o),
                c = n(45),
                u = n(139),
                s = n(176),
                l = n(28),
                f = n(44),
                d = n(6),
                p = n(15),
                m = n(84),
                E = n(2196),
                b = n(2199),
                S = n(1965),
                y = n(1771),
                _ = n(1996),
                A = function(e, t, n, r) {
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
                v = d.a.ADMIN_URL,
                I = d.a.PAY_URL,
                O = "completed";

            function T(e) {
                var t = this,
                    n = e.confirmLabel,
                    o = Object(u.a)().t,
                    d = Object(m.b)(),
                    T = Object(r.useContext)(y.a),
                    R = T.goPrevStep,
                    h = T.goNextStep,
                    g = T.state,
                    C = Object(p.e)().data,
                    N = C.domain,
                    P = C.product,
                    U = Object(_.e)({
                        validateOn: ["init", "change", "blur"],
                        default: {
                            companyName: "",
                            businessDetail: {
                                postCode: "",
                                address: ""
                            },
                            companyPhone: "",
                            managerEmail: ["", ""]
                        },
                        errorMessage: {
                            required: o("pay.upgrade.freetopaid.companyinfo.commonalert_info")
                        }
                    }),
                    D = U.value,
                    j = U.valid,
                    L = U.validate;
                return a.a.createElement(a.a.Fragment, null, a.a.createElement(S.a, {
                    stepContext: y.a
                }), a.a.createElement("div", {
                    className: "history_box"
                }, a.a.createElement(b.a, null), a.a.createElement("div", {
                    className: "sub_header"
                }, a.a.createElement("h4", {
                    className: "sub_title"
                }, o("pay.upgrade.step.pay-info.check.name"))), a.a.createElement(E.a, Object.assign({
                    state: g
                }, U))), a.a.createElement("div", {
                    className: "task_area"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return R()
                    }
                }, o("common.prev")), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !j,
                    onClick: function() {
                        return A(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, r, a, u, p, m, E;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (L()) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.next = 4, Object(f.c)((function(e, t) {
                                            return {
                                                type: "confirm",
                                                title: o("pay.upgrade.freetopaid.companyinfo.savealert.desc"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 4:
                                        return e.next = 6, s.c.setCompanyInfo({
                                            companyName: D.companyName,
                                            companyPhone: D.companyPhone,
                                            managerEmail: D.managerEmail.join("@"),
                                            businessDetail: D.businessDetail
                                        });
                                    case 6:
                                        return e.next = 8, s.c.getPaymentMethod();
                                    case 8:
                                        if (a = e.sent, !!i.a.isEmpty(a)) {
                                            e.next = 15;
                                            break
                                        }
                                        return e.next = 13, s.c.convertToPaid(Object.assign(Object.assign({
                                            plan: "yearly" === g.plan ? s.b.ANNUAL_LICENSE : s.b.MONTHLY
                                        }, "yearly" === g.plan ? {
                                            licenseCount: g.license
                                        } : {}), {
                                            productId: null === (t = g.product) || void 0 === t ? void 0 : t.code,
                                            domain: N
                                        }));
                                    case 13:
                                        return h(), e.abrupt("return");
                                    case 15:
                                        u = new _.a({
                                            baseItemId: null === (n = g.product) || void 0 === n ? void 0 : n.code,
                                            pmntPlan: "yearly" === g.plan ? s.b.ANNUAL_LICENSE : s.b.MONTHLY,
                                            licenseCount: "yearly" === g.plan ? g.license : void 0,
                                            domain: N
                                        }), c.isMobile ? (l.a ? (p = "".concat(v, "/assets/self-close.html"), u.append({
                                            cancelUrl: p
                                        }), u.append({
                                            returnUrl: p
                                        })) : (P.isTrial && u.append({
                                            trial: "true"
                                        }), u.append({
                                            cancelUrl: v
                                        }), u.append({
                                            returnUrl: "".concat(v, "/upgrade/upgrade?").concat(O)
                                        })), window.location.href = "".concat(I, "/payment/regular/register").concat(u)) : (m = function(e) {
                                            "WORKS_PAY_PAYMENT" === e.data.from && h()
                                        }, E = "".concat(I, "/payment/regular/register").concat(u), null === (r = d.open(E, "_system", "width=480,height=653")) || void 0 === r || r.onClose((function() {
                                            window.removeEventListener("message", m)
                                        })), window.addEventListener("message", m));
                                    case 17:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, n || o("pay.upgrade.btn.upgrade"))))
            }
        },
        2189: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return u
            })), n.d(t, "a", (function() {
                return l
            }));
            var r = n(0),
                a = n(144),
                o = n(6);

            function i(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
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
                var t = e.data,
                    n = e.label,
                    c = void 0 === n ? "Page" : n,
                    u = e.onApply,
                    s = Object(a.b)(),
                    l = i(Object(r.useState)(t), 2),
                    f = l[0],
                    d = l[1],
                    p = Object(r.useRef)(t),
                    m = function(e) {
                        p.current || (p.current = t), d(e), u && u(e)
                    };
                return Object(r.useEffect)((function() {
                    return d(t)
                }), [t]), Object(r.useEffect)((function() {
                    o.b && function(e, t) {
                        var n = Object.assign(Object.assign({}, t), {
                                id: e
                            }),
                            r = window.devTool.resources.findIndex((function(e) {
                                return e.id === n.id
                            }));
                        window.devTool.resources = -1 === r ? window.devTool.resources.concat(n) : window.devTool.resources.map((function(e, t) {
                            return t === r ? n : e
                        }))
                    }(s, {
                        label: c,
                        value: f,
                        onReload: function() {
                            var e, n = null !== (e = p.current) && void 0 !== e ? e : t;
                            d(n), m(n)
                        },
                        onApply: m
                    })
                }), [f]), Object(r.useEffect)((function() {
                    var e, t;
                    if (o.b) return null === (t = (e = window.devTool).update) || void 0 === t || t.call(e),
                        function() {
                            var e, t;
                            ! function(e) {
                                window.devTool.resources = window.devTool.resources.filter((function(t) {
                                    return t.id !== e
                                }))
                            }(s), null === (t = (e = window.devTool).update) || void 0 === t || t.call(e)
                        }
                }), []), f
            }
            var s = n(15);

            function l() {
                return u({
                    data: Object(s.f)().data,
                    label: "Global"
                }), null
            }
        },
        2196: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                c = n(139),
                u = n(176),
                s = n(15),
                l = n(1964),
                f = n(2067),
                d = n(2198),
                p = n(1996),
                m = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                };
            t.a = function(e) {
                var t = e.state,
                    n = e.isPaymentMethodPage,
                    o = void 0 !== n && n,
                    E = m(e, ["state", "isPaymentMethodPage"]),
                    b = Object(c.a)().t,
                    S = Object(s.e)().data.domain,
                    y = E.as,
                    _ = E.setValue,
                    A = E.error,
                    v = E.touchedFields,
                    I = function(e) {
                        return !(!Object(p.b)(v, Object(p.d)(e)[0]) || !Object(p.b)(A, e))
                    };
                return Object(r.useEffect)((function() {
                    "paymentInfo" in t || u.c.getCompanyInfo().then((function(e) {
                        var t, n, r, a = e.data;
                        _({
                            companyName: a.companyName,
                            businessDetail: {
                                postCode: null !== (t = a.businessDetail.postCode) && void 0 !== t ? t : "",
                                address: null !== (n = a.businessDetail.address) && void 0 !== n ? n : ""
                            },
                            companyPhone: null !== (r = a.companyPhone) && void 0 !== r ? r : "",
                            managerEmail: (a.managerEmail || "@").split("@")
                        }, {
                            shouldValidate: !0
                        })
                    }))
                }), []), a.a.createElement(a.a.Fragment, null, a.a.createElement("table", {
                    width: "100%",
                    cellPadding: "0",
                    cellSpacing: "0",
                    className: "row_type"
                }, a.a.createElement("tbody", null, a.a.createElement(d.a, {
                    label: b("pay.upgrade.freetopaid.companyinfo.groupname")
                }, S, " ", a.a.createElement("span", {
                    className: "desc"
                }, b(o ? "pay.upgrade.freetopaid.companyinfo.desc2" : "upgrade.groupname.guide"))), a.a.createElement(d.a, {
                    label: b("pay.upgrade.freetopaid.companyinfo.companyname")
                }, a.a.createElement("div", {
                    className: "input_cover"
                }, a.a.createElement("input", Object.assign({
                    type: "text",
                    className: i()("lw_input", {
                        invalid: I("companyName")
                    })
                }, y("companyName", {
                    set: function(e) {
                        return e.slice(0, 40)
                    },
                    validate: {
                        required: Boolean,
                        noForbiddenWords: f.f
                    },
                    errorMessage: {
                        noForbiddenWords: b("pay.upgrade.freetopaid.companyinfo.commonalert_companyname")
                    }
                }))), a.a.createElement("span", {
                    className: "msg"
                }, A.companyName))), a.a.createElement(d.a, {
                    label: b("pay.upgrade.freetopaid.companyinfo.address")
                }, a.a.createElement("p", {
                    className: "zipcode"
                }, a.a.createElement("input", Object.assign({
                    type: "text",
                    placeholder: b("pay.upgrade.freetopaid.companyinfo.plhd_postcode"),
                    className: i()("lw_input", {
                        invalid: I("businessDetail.postCode")
                    })
                }, y("businessDetail.postCode", {
                    set: function(e) {
                        return Object(l.b)(e.replace(/[^0-9]/g, ""), 30)
                    },
                    validate: {
                        required: function(e, t) {
                            return e && t.businessDetail.address
                        }
                    },
                    validateWith: "businessDetail.address"
                }))), a.a.createElement("span", {
                    className: "desc"
                }, b("pay.upgrade.freetopaid.companyinfo.address_notify"))), a.a.createElement("div", {
                    className: "input_cover"
                }, a.a.createElement("input", Object.assign({
                    type: "text",
                    placeholder: b("pay.upgrade.freetopaid.companyinfo.plhd_address"),
                    className: i()("lw_input", {
                        invalid: I("businessDetail.address")
                    })
                }, y("businessDetail.address", {
                    set: function(e) {
                        return Object(l.b)(e, 400)
                    },
                    validate: {
                        required: function(e, t) {
                            return e && t.businessDetail.postCode
                        }
                    },
                    validateWith: "businessDetail.postCode"
                }))), a.a.createElement("p", {
                    className: "msg"
                }, A.businessDetail.address))), a.a.createElement(d.a, {
                    label: b("pay.upgrade.freetopaid.companyinfo.telno")
                }, a.a.createElement("div", {
                    className: "input_cover"
                }, a.a.createElement("input", Object.assign({
                    type: "text",
                    className: i()("lw_input", {
                        invalid: I("companyPhone")
                    })
                }, y("companyPhone", {
                    set: function(e) {
                        return e.slice(0, 30)
                    },
                    validate: {
                        required: Boolean,
                        format: f.i
                    },
                    errorMessage: {
                        format: b("pay.upgrade.freetopaid.companyinfo.commonalert_telno")
                    }
                }))), a.a.createElement("p", {
                    className: "msg"
                }, A.companyPhone))), a.a.createElement(d.a, {
                    label: b("pay.upgrade.freetopaid.companyinfo.manageremail")
                }, a.a.createElement("div", {
                    className: "input_cover"
                }, a.a.createElement("input", Object.assign({
                    type: "text",
                    className: i()("lw_input", {
                        invalid: I("managerEmail[0]")
                    })
                }, y("managerEmail[0]", {
                    validate: {
                        required: function(e, t) {
                            return e || t.managerEmail[1]
                        },
                        format: function(e, t) {
                            return Object(f.g)("".concat(e, "@").concat(t.managerEmail[1]))
                        }
                    },
                    errorMessage: {
                        format: b("pay.upgrade.freetopaid.companyinfo.commonalert_mailaddress")
                    },
                    validateWith: "managerEmail[1]"
                }))), a.a.createElement("span", {
                    className: "divider"
                }, "@"), a.a.createElement("input", Object.assign({
                    type: "text",
                    className: i()("lw_input", {
                        invalid: I("managerEmail[1]")
                    })
                }, y("managerEmail[1]", {
                    validate: {
                        required: function(e, t) {
                            return e || t.managerEmail[0]
                        },
                        format: function(e, t) {
                            return Object(f.g)("".concat(t.managerEmail[0], "@").concat(e))
                        }
                    },
                    errorMessage: {
                        format: b("pay.upgrade.freetopaid.companyinfo.commonalert_mailaddress")
                    },
                    validateWith: "managerEmail[0]"
                }))), a.a.createElement("p", {
                    className: "msg"
                }, A.managerEmail[0] || A.managerEmail[1])), a.a.createElement("ul", {
                    className: "lw_note_list desc"
                }, a.a.createElement("li", null, b("pay.upgrade.freetopaid.companyinfo.manageremail_notify1")), a.a.createElement("li", null, b("pay.upgrade.freetopaid.companyinfo.manageremail_notify2")))))), a.a.createElement("ul", {
                    className: "lw_note_list payment_infor"
                }, o && a.a.createElement("li", null, b("pay.billinginforegister.desc")), a.a.createElement("li", null, b("pay.upgrade.freetopaid.companyinfo.desc1")), a.a.createElement("li", null, b("pay.upgrade.freetopaid.companyinfo.desc3"))))
            }
        },
        2197: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            })), n.d(t, "b", (function() {
                return a
            }));
            var r = {
                    CORPORATE_BUSINESS: "CORPORATE_BUSINESS",
                    INDIVIDUAL_BUSINESS: "INDIVIDUAL_BUSINESS",
                    PUBLIC_INSTITUTION: "PUBLIC_INSTITUTION",
                    ETC: "ETC",
                    toArray: function() {
                        return [r.INDIVIDUAL_BUSINESS, r.CORPORATE_BUSINESS, r.PUBLIC_INSTITUTION, r.ETC]
                    }
                },
                a = "네이버클라우드 주식회사는 세금계산서 발행 및 유료 서비스 제공을 위해 아래와 같이 개인정보를 처리합니다.\n\n1. 수집하는 개인정보 항목\n- 사업자 및 공공기관 회원: 회계 담당자 정보(이름, 연락처, 이메일주소), 사업자정보(법인명 또는 단체명, 대표자명, 사업장 주소, 사업자 등록증)\n- 기타 회원: 법인명 또는 단체명, 대표자명, 대표주소\n2. 개인정보의 이용목적: 세금계산서 발행 및 유료 서비스 제공을 위한 관련 제반 업무 처리\n3. 개인정보의 보유기간: 개인정보의 수집 및 이용목적이 달성되는 즉시 개인정보를 파기하며, 관련 법령에 별도의 보관기간이 있을 경우 해당 기간만큼 보관\n4. 동의를 거부할 권리 및 동의 거부에 따른 불이익: 본 동의는 세금계산서 발행을 위한 필수 동의로서 이를 거부할 경우, 유료 서비스 이용이 불가능함"
        },
        2198: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return i
            }));
            var r = n(0),
                a = n.n(r),
                o = n(1705);

            function i(e) {
                var t = e.label,
                    n = e.tooltip,
                    r = e.children;
                return a.a.createElement("tr", null, a.a.createElement("th", {
                    scope: "row"
                }, t, n && a.a.createElement(o.a, null, n)), a.a.createElement("td", null, r))
            }
        },
        2199: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return y
            }));
            var r = n(0),
                a = n.n(r),
                o = n(140),
                i = n(139),
                c = n(1692),
                u = n(176),
                s = n(6),
                l = n(15),
                f = n(25),
                d = n(84),
                p = n(216),
                m = n(1930),
                E = n(2198),
                b = n(1771),
                S = s.a.GUIDE_DOCS_URL;

            function y() {
                var e, t, n, s, y = Object(i.a)().t,
                    _ = Object(l.e)().data,
                    A = _.region,
                    v = _.product,
                    I = Object(r.useContext)(b.a).state,
                    O = v.isTrial && !(null === (e = I.product) || void 0 === e ? void 0 : e.isTrial),
                    T = Object(r.useMemo)((function() {
                        var e = "en_US" === f.a ? "LL.dd.yyyy" : "ja_JP" === f.a ? "yyyy/LL/dd" : "yyyy.LL.dd",
                            t = o.DateTime.local(),
                            n = "monthly" === I.plan ? t.endOf("month") : t.plus({
                                year: 1
                            }).minus({
                                day: 1
                            });
                        return "".concat(t.toFormat(e), " ~ ").concat(n.toFormat(e))
                    }), [I.plan, f.a]),
                    R = Object(p.b)((function() {
                        return u.c.getSubscription().then((function(e) {
                            return e.data
                        }))
                    })),
                    h = Object(r.useMemo)((function() {
                        return I.plan ? I.plan : R ? R.plan === u.b.MONTHLY ? "monthly" : "yearly" : void 0
                    }), [I, R]),
                    g = Object(p.b)((function() {
                        if (I.product) return u.c.getProduct(I.product.code).then((function(e) {
                            return e.data
                        }))
                    })),
                    C = null !== (t = null == R ? void 0 : R.member) && void 0 !== t ? t : 0,
                    N = null !== (n = null == g ? void 0 : g.priceInfo.monthlyPrice) && void 0 !== n ? n : 0,
                    P = null !== (s = null == g ? void 0 : g.priceInfo.yearlyPrice) && void 0 !== s ? s : 0;
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "sub_header"
                }, a.a.createElement("h4", {
                    className: "sub_title"
                }, y("pay.upgarde.step.confirm_purchase.tit"))), a.a.createElement("table", {
                    width: "100%",
                    cellPadding: "0",
                    cellSpacing: "0",
                    className: "row_type"
                }, a.a.createElement("tbody", null, a.a.createElement(E.a, {
                    label: y("pay.upgrade.trialtopaid.purchaseconfirm.plan")
                }, I.product ? Object(m.c)(A)[I.product.code] : ""), a.a.createElement(E.a, {
                    label: y("pay.upgrade.trialtopaid.purchaseconfirm.contract")
                }, "monthly" === h && y("pay.upgrade.freetopaid.chooseplan.monthlyoption"), "yearly" === h && a.a.createElement(a.a.Fragment, null, y("pay.upgrade.freetopaid.chooseplan.annualoption"), " ", a.a.createElement("span", {
                    className: "desc"
                }, a.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.plan_desc",
                    components: [a.a.createElement(d.a, {
                        href: "".concat(S, "/adm-blupgrade-penalty")
                    })]
                })))), a.a.createElement(E.a, {
                    label: y("pay.upgrade.freetopaid.purchaseconfirm.contractperiod")
                }, T, " ", "monthly" === I.plan && a.a.createElement(a.a.Fragment, null, a.a.createElement("br", null), a.a.createElement("span", {
                    className: "desc"
                }, y("pay.upgrade.freetopaid.purchaseconfirm.contractperiod_monthly_desc1"), a.a.createElement("br", null), a.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.contractperiod_monthly_desc2",
                    components: [a.a.createElement("strong", {
                        key: "0"
                    })]
                })))), "monthly" === I.plan && a.a.createElement(a.a.Fragment, null, a.a.createElement(E.a, {
                    label: y("pay.upgrade.freetopaid.purchaseconfirm.license_currentmember")
                }, a.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.license_membercount",
                    values: {
                        0: C
                    }
                })), a.a.createElement(E.a, {
                    label: y("pay.upgrade.freetopaid.purchaseconfirm.estimatedbill"),
                    tooltip: y("pay.upgrade.freetopaid.purchaseconfirm.estimatedbill_tooltip_monthly")
                }, a.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.estimatedbill_unit",
                    values: {
                        0: N * C
                    }
                }), " ", a.a.createElement("span", {
                    className: "tax"
                }, y("pay.upgrade.freetopaid.purchaseconfirm.estimatedbill_unit_tax")))), "yearly" === I.plan && !!I.license && a.a.createElement(a.a.Fragment, null, a.a.createElement(E.a, {
                    label: y("pay.upgrade.freetopaid.purchaseconfirm.license")
                }, I.license, y("mail.general.attachment.common.count.lbl"), " ", a.a.createElement("span", {
                    className: "desc"
                }, y("pay.upgrade.freetopaid.purchaseconfirm.license_currentmember"), " ", a.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.license_membercount",
                    values: {
                        0: C
                    }
                }))), a.a.createElement(E.a, {
                    label: y("pay.upgrade.freetopaid.purchaseconfirm.estimatedbill"),
                    tooltip: y("pay.upgrade.freetopaid.purchaseconfirm.estimatedbill_tooltip_annual")
                }, a.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.freetopaid.purchaseconfirm.estimatedbill_unit",
                    values: {
                        0: P * I.license
                    }
                }), " ", a.a.createElement("span", {
                    className: "tax"
                }, y("pay.upgrade.freetopaid.purchaseconfirm.estimatedbill_unit_tax")), " ", a.a.createElement("span", {
                    className: "desc"
                }, y("pay.upgrade.freetopaid.desc1")))), a.a.createElement(E.a, {
                    label: y("pay.upgrade.freetopaid.purchaseconfirm.billingdate")
                }, y("pay.upgrade.freetopaid.purchaseconfirm.billingdate_firstday")))), O && a.a.createElement("ul", {
                    className: "lw_note_list payment_infor"
                }, a.a.createElement("li", null, a.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.freetopaid.desc2",
                    components: [a.a.createElement(d.a, {
                        key: "0",
                        href: "https://line.worksmobile.com/jp/contactus/join/"
                    })]
                })), a.a.createElement("li", null, a.a.createElement(c.a, {
                    i18nKey: "pay.upgrade.freetopaid.desc3",
                    components: [a.a.createElement("strong", null)]
                }))))
            }
        },
        2200: function(e, t, n) {
            var r = {
                "./lineworks-alpha-menus": [2347, 1297],
                "./lineworks-real-menus": [2071, 1298],
                "./lineworks-stage-menus": [2348, 1276],
                "./publicworks-alpha-menus": [2349, 1299],
                "./publicworks-real-menus": [2072, 1300],
                "./publicworks-stage-menus": [2350, 1277],
                "./works-alpha-menus": [2351, 1301],
                "./works-cb-menus": [2352, 1278],
                "./works-real-menus": [1972, 1302],
                "./works-stage-menus": [2353, 1279]
            };

            function a(e) {
                if (!n.o(r, e)) return Promise.resolve().then((function() {
                    var t = new Error("Cannot find module '" + e + "'");
                    throw t.code = "MODULE_NOT_FOUND", t
                }));
                var t = r[e],
                    a = t[0];
                return n.e(t[1]).then((function() {
                    return n(a)
                }))
            }
            a.keys = function() {
                return Object.keys(r)
            }, a.id = 2200, e.exports = a
        },
        2201: function(e, t, n) {
            "use strict";
            var r;
            n.d(t, "a", (function() {
                    return r
                })),
                function(e) {
                    e.SECTION = "section", e.GNB = "gnb", e.LNB = "lnb", e.OUTLINK = "outlink"
                }(r || (r = {}))
        },
        2202: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                i = n(139),
                c = n(46),
                u = n(215),
                s = n(1694),
                l = n(29),
                f = n(44),
                d = n(6),
                p = n(15),
                m = n(84),
                E = n(146);

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            u = !0,
                            s = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); u = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return S(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? S(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function S(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var y = function(e, t, n, r) {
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
                _ = d.a.HOSTING_WHOIS_URL,
                A = d.a.HOSTING_GABIA_URL,
                v = d.a.MX_RECORD_HELP_URL,
                I = [{
                    priority: "10",
                    value: "",
                    host: ""
                }];
            t.a = function(e) {
                var t = e.onClose,
                    n = e.onSuccess,
                    d = void 0 === n ? function() {} : n,
                    S = e.domain,
                    O = e.mxRecordConfirmed,
                    T = void 0 !== O && O,
                    R = Object(i.a)().t,
                    h = Object(p.e)().reloadGlobalData,
                    g = Object(m.b)(),
                    C = b(Object(r.useState)(I), 2),
                    N = C[0],
                    P = C[1],
                    U = function(e) {
                        var t = e.mxRecordHost,
                            n = e.mxRecordValue;
                        P(Object.entries(n).map((function(e) {
                            var n = b(e, 2);
                            return {
                                priority: n[0],
                                value: n[1],
                                host: t
                            }
                        })))
                    };
                return Object(E.c)(), Object(r.useEffect)((function() {
                    S ? c.h.getDomainAlias(S).then((function(e) {
                        var t = e.data;
                        return U(t.mxRecordDTO)
                    })) : c.h.getMxRecord().then((function(e) {
                        var t = e.data;
                        return U(t)
                    }))
                }), [S]), a.a.createElement(s.a, null, a.a.createElement(u.a, {
                    className: "ly_common ly_page ly_mxrecord",
                    onBlur: t
                }, a.a.createElement("h3", {
                    className: "tit"
                }, R("banner.mxrecord.link1")), a.a.createElement("div", {
                    className: "scroller"
                }, a.a.createElement("div", {
                    className: "inner"
                }, a.a.createElement("div", {
                    className: "chk_domain"
                }, a.a.createElement("p", {
                    className: "status"
                }, R("mxrecord.instruction.lbl.status"), " :", " ", T ? a.a.createElement("em", null, R("mxrecord.instruction.status.confirmed")) : a.a.createElement("em", null, R("mxrecord.instruction.status.notconfirmed"))), a.a.createElement("p", {
                    className: "desc"
                }, R("mxrecord.instruction.notify.1")), a.a.createElement("p", {
                    className: "alert"
                }, R("mxrecord.instruction.notify.2"), R("mxrecord.instruction.notify.3")), a.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        return y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (e.prev = 0, !S) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.next = 4, c.h.updateDomainAliasMxRecord(S);
                                    case 4:
                                        e.next = 8;
                                        break;
                                    case 6:
                                        return e.next = 8, c.h.activateMxRecord();
                                    case 8:
                                        Object(f.c)({
                                            title: a.a.createElement(a.a.Fragment, null, R("banner.alert.mxrecord.complete"), a.a.createElement("br", null), R("mxrecord.lyr.alert.complete.desc")),
                                            onConfirm: function() {
                                                t(), d(), h(), f.c.close()
                                            }
                                        }), e.next = 14;
                                        break;
                                    case 11:
                                        e.prev = 11, e.t0 = e.catch(0), Object(f.c)({
                                            title: R("mxrecord.lyr.status.fail"),
                                            onConfirm: f.c.close
                                        });
                                    case 14:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 11]
                            ])
                        })))
                    }
                }, R("mxrecord.instruction.btn.check")))), a.a.createElement("ol", {
                    className: "step_box mxrecord_type"
                }, a.a.createElement("li", null, a.a.createElement("em", {
                    className: "hd"
                }, R("mxrecord.instruction.header.step1")), a.a.createElement("p", null, R("mxrecord.instruction.header.step1_tit")), l.a.ENT_NAVER && a.a.createElement("div", {
                    className: "hosts"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "whois",
                    onClick: function() {
                        return g.open(_)
                    }
                }, a.a.createElement("span", null, R("mxrecord.lyr.lbl.whois"))), a.a.createElement("button", {
                    type: "button",
                    className: "gabia",
                    onClick: function() {
                        return g.open(A)
                    }
                }, a.a.createElement("span", null, R("mxrecord.lyr.lbl.gabia"))))), a.a.createElement("li", null, a.a.createElement("em", {
                    className: "hd"
                }, R("mxrecord.instruction.header.step2")), a.a.createElement("p", null, R("mxrecord.instruction.header.step2_tit")), a.a.createElement("table", null, a.a.createElement("colgroup", null, a.a.createElement("col", {
                    className: "hosts"
                }), a.a.createElement("col", null), a.a.createElement("col", {
                    className: "last"
                })), a.a.createElement("thead", null, a.a.createElement("tr", null, a.a.createElement("th", {
                    scope: "col"
                }, R("mxrecord.instruction.mxinfo.lbl.host")), a.a.createElement("th", {
                    scope: "col"
                }, R("mxrecord.instruction.mxinfo.lbl.mxrecord")), a.a.createElement("th", {
                    scope: "col"
                }, R("mxrecord.instruction.mxinfo.lbl.priority")))), a.a.createElement("tbody", null, N.map((function(e) {
                    var t = e.host,
                        n = e.priority,
                        r = e.value;
                    return a.a.createElement("tr", {
                        key: r
                    }, a.a.createElement("td", {
                        title: R("mxrecord.instruction.mxinfo.lbl.host")
                    }, t || R("mxrecord.domainownership.blank")), a.a.createElement("td", {
                        title: R("mxrecord.instruction.mxinfo.lbl.mxrecord")
                    }, r), a.a.createElement("td", {
                        title: R("mxrecord.instruction.mxinfo.lbl.priority")
                    }, n))
                })))), a.a.createElement("ul", {
                    className: "desc"
                }, a.a.createElement("li", null, R("mxrecord.instruction.mxinfo.tip.0")), a.a.createElement("li", null, R("mxrecord.instruction.mxinfo.tip.1"), R("mxrecord.instruction.mxinfo.tip.2")), a.a.createElement("li", null, R("mxrecord.instruction.mxinfo.tip.3")))), a.a.createElement("li", null, a.a.createElement("em", {
                    className: "hd"
                }, R("mxrecord.instruction.header.step3")), a.a.createElement("p", null, R("mxrecord.instruction.header.step3_tit")), a.a.createElement("p", {
                    className: "desc"
                }, R("mxrecord.instruction.header.step3_desc")), a.a.createElement("p", {
                    className: "help"
                }, R("domainownership.instruction.help_1"), a.a.createElement(o.b, {
                    onClick: function() {
                        return g.open(v)
                    }
                }, R("domainownership.instruction.help_2")), R("domainownership.instruction.help_3"))))), a.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: t
                }, R("common.close"))))
            }
        }
    }
]);
//# sourceMappingURL=24.1c23176d209f15e401c1.js.map