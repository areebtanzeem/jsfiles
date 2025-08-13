(window.webpackJsonp = window.webpackJsonp || []).push([
    [30], {
        1769: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            }));
            var r = n(31);

            function a() {
                var e = Object(r.k)().params;
                return {
                    appId: e.appId,
                    version: e.version
                }
            }
        },
        1773: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return c
            })), n.d(t, "b", (function() {
                return s
            })), n.d(t, "d", (function() {
                return u
            })), n.d(t, "a", (function() {
                return l
            })), n.d(t, "f", (function() {
                return p
            })), n.d(t, "g", (function() {
                return d
            })), n.d(t, "e", (function() {
                return m
            }));
            var r = n(10),
                a = n(1724),
                o = n(28),
                i = n(6),
                c = function(e, t) {
                    var n = "",
                        r = t === o.h.ko_KR ? "kr" : t === o.h.ja_JP ? "jp" : t === o.h.en_US ? "en" : t === o.h.zh_CN ? "cn" : t === o.h.zh_TW ? "tw" : "",
                        c = "kr" === i.a.REGION ? "nw" : "lw";
                    switch (e) {
                        case a.b.BOT:
                            n = "bot";
                            break;
                        case a.b.MSG_ADD_ON:
                            n = "addon";
                            break;
                        case a.b.EXTERNAL_INTEGRATION:
                            return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_login_".concat(c, "_").concat(r, "_240219.png")
                    }
                    return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_".concat(n, "_").concat(r, ".png")
                },
                s = function(e, t) {
                    if (e !== a.b.EXTERNAL_INTEGRATION) return c(e, t);
                    var n = t === o.h.ko_KR ? "kr" : t === o.h.ja_JP ? "jp" : t === o.h.en_US ? "en" : t === o.h.zh_CN ? "cn" : t === o.h.zh_TW ? "tw" : "";
                    return "http://static.worksmobile.net/static/wm/admin/apps_guide/img_external_".concat(n, ".png")
                };

            function u(e) {
                switch (e) {
                    case "FR":
                        return r.a.t("appdirectory.detail.subtitle.free");
                    case "LT":
                        return r.a.t("appdirectory.detail.subtitle.lite");
                    case "BS":
                        return r.a.t("appdirectory.detail.subtitle.basic");
                    case "PRM":
                        return r.a.t("appdirectory.detail.subtitle.premium");
                    case "LT_T":
                        return r.a.t("appdirectory.detail.subtitle.litetrial");
                    case "BS_T":
                        return r.a.t("appdirectory.detail.subtitle.basictrial");
                    case "PRM_T":
                        return r.a.t("appdirectory.detail.subtitle.premiumtrial");
                    case "STD":
                        return r.a.t("appdirectory.detail.subtitle.standard");
                    case "STD_T":
                        return r.a.t("appdirectory.detail.subtitle.standardtrial");
                    case "ADV":
                        return r.a.t("appdirectory.detail.subtitle.advanced");
                    case "ADV_T":
                        return r.a.t("appdirectory.detail.subtitle.advancedtrial");
                    default:
                        return ""
                }
            }
            var l = ["FR", "LT", "BS", "PRM"],
                p = function(e) {
                    var t, n = {
                        from: "WORKS_APP_SETTING_POPUP",
                        nextPath: e
                    };
                    null === (t = window.opener) || void 0 === t || t.postMessage(n, "*")
                },
                d = ["contact", "login", "message", "calendar", "form", "task", "home", "mail", "drive", "mywork", "approval"],
                m = function(e) {
                    switch (e) {
                        case "message":
                            return r.a.t("common.service.message");
                        case "calendar":
                            return r.a.t("common.service.calendar");
                        case "home":
                            return r.a.t("common.service.home");
                        case "mail":
                            return r.a.t("common.service.mail");
                        case "drive":
                            return r.a.t("common.service.drive");
                        case "login":
                            return r.a.t("lnb.audit.login");
                        case "task":
                            return r.a.t("common.service.task");
                        case "contact":
                            return r.a.t("common.service.contact");
                        case "form":
                            return r.a.t("common.service.form");
                        case "approval":
                            return r.a.t("common.service.approval");
                        case "mywork":
                            return r.a.t("common.service.mywork");
                        default:
                            return ""
                    }
                }
        },
        1962: function(e, t, n) {
            "use strict";

            function r(e) {
                return (r = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function a(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function o(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, i(r.key), r)
                }
            }

            function i(e) {
                var t = function(e, t) {
                    if ("object" != r(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var a = n.call(e, t || "default");
                        if ("object" != r(a)) return a;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == r(t) ? t : t + ""
            }

            function c(e, t) {
                return (c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function s(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, r = l(e);
                    if (t) {
                        var a = l(this).constructor;
                        n = Reflect.construct(r, arguments, a)
                    } else n = r.apply(this, arguments);
                    return u(this, n)
                }
            }

            function u(e, t) {
                if (t && ("object" == r(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function l(e) {
                return (l = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var p = function(e) {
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
                    }), t && c(e, t)
                }(u, e);
                var t, n, r, i = s(u);

                function u() {
                    return a(this, u), i.apply(this, arguments)
                }
                return t = u, (n = [{
                    key: "getAppProducts",
                    value: function(e) {
                        return this.get("/p/pay/v2/eco-app-details/".concat(e)).then((function(e) {
                            return e.data
                        }))
                    }
                }, {
                    key: "getUsingApps",
                    value: function(e) {
                        return this.get("/p/pay/v2/eco-apps/".concat(e)).then((function(e) {
                            return e.data
                        }))
                    }
                }, {
                    key: "getUsingAppList",
                    value: function(e) {
                        return this.get("/p/pay/v2/eco-apps", {
                            params: e ? {
                                withdrawalType: e
                            } : {}
                        })
                    }
                }, {
                    key: "suspendEcoApps",
                    value: function() {
                        return this.post("/p/pay/v2/eco-apps/suspension")
                    }
                }]) && o(t.prototype, n), r && o(t, r), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), u
            }(n(42).a);
            p.servicePath = "/pay";
            var d = new p;
            t.a = d
        },
        2094: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            }));
            var r = n(6).a.PHASE,
                a = function(e, t, n, a) {
                    var o = "".concat({
                            alpha: "https://alpha-apps.worksmobile.com",
                            stage: "https://stage-apps.worksmobile.com",
                            real: "https://apps.worksmobile.com"
                        } [r]).concat("/apps/configuration/redirect"),
                        i = window.location.origin,
                        c = a ? "?".concat(new URLSearchParams(a).toString()) : "",
                        s = {
                            appId: e,
                            version: t,
                            nextUrl: "".concat(i, "/appdirectory/").concat(n, "/").concat(e, "/").concat(t).concat(c),
                            currentUrl: "".concat(i).concat(window.location.pathname)
                        };
                    return "".concat(o, "?").concat(new URLSearchParams(s).toString())
                }
        },
        2293: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                c = n(139);

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            s = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); s = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!s && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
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
            var l = function(e) {
                var t = e.permission,
                    n = Object(c.a)().t,
                    o = s(Object(r.useState)(!1), 2),
                    u = o[0],
                    l = o[1];
                return a.a.createElement("li", {
                    key: t.scope,
                    className: i()("apps_service_item", {
                        expanded: u
                    })
                }, a.a.createElement("div", {
                    className: "apps_service_hedaer"
                }, a.a.createElement("strong", {
                    className: "apps_service_title"
                }, t.scope), a.a.createElement("button", {
                    type: "button",
                    className: "btn_apps_service_expand",
                    onClick: function() {
                        return l((function(e) {
                            return !e
                        }))
                    }
                }, a.a.createElement("span", {
                    className: "blind"
                }, n("common.close")))), a.a.createElement("ul", {
                    className: "apps_service_detail_list"
                }, a.a.createElement("ul", {
                    className: "apps_service_detail_item"
                }, t.description)))
            };
            t.a = function(e) {
                var t = e.permissions;
                return a.a.createElement("div", {
                    className: "apps_service_box"
                }, a.a.createElement("ul", {
                    className: "apps_service_list"
                }, null == t ? void 0 : t.map((function(e) {
                    return a.a.createElement(l, {
                        key: e.scope,
                        permission: e
                    })
                }))))
            }
        },
        2294: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                i = n(21),
                c = n.n(i),
                s = n(139),
                u = n(1692),
                l = n(141),
                p = n(1724),
                d = n(1703),
                m = n(1719),
                f = n(7),
                b = n.n(f),
                v = n(12),
                y = n.n(v);

            function g() {
                return (g = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, c = [],
                            s = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                s = !1
                            } else
                                for (; !(s = (r = o.call(n)).done) && (c.push(r.value), c.length !== t); s = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!s && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (u) throw a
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
            var w = {
                name: "",
                id: ""
            };

            function O(e) {
                var t, n = e.name,
                    o = e.value,
                    i = e.params,
                    u = e.findDatas,
                    l = e.onBlur,
                    p = e.onChange,
                    d = e.placeholder,
                    f = e.forceUpdateFlag,
                    v = e.usePhoto,
                    y = e.resultListChildren,
                    _ = e.onClickContactBtn,
                    O = e.disabled,
                    j = Object(s.a)().t,
                    E = h(Object(r.useState)(!1), 2),
                    N = E[0],
                    A = E[1],
                    S = h(Object(r.useState)(""), 2),
                    k = S[0],
                    U = S[1],
                    I = Object(m.j)(u, i),
                    P = I.searchedDatas,
                    T = I.searchDatas,
                    C = I.setSearchedDatas,
                    R = Object(m.i)(P),
                    x = R.scrollRef,
                    D = R.focusedItem,
                    F = R.focusedItemIndex,
                    L = R.resetFocusItem,
                    M = R.focusNextItem,
                    B = R.focusPrevItem,
                    G = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : w;
                        return function() {
                            p(e), U(""), A(!1)
                        }
                    };
                return Object(r.useEffect)((function() {
                    U("")
                }), [f]), a.a.createElement("div", {
                    className: "srch_member"
                }, a.a.createElement("div", {
                    className: c()("task", {
                        is_typing: N
                    })
                }, a.a.createElement("input", {
                    type: "text",
                    name: n,
                    placeholder: d,
                    value: k,
                    className: c()({
                        disabled: O
                    }),
                    disabled: O,
                    onChange: function(e) {
                        o && p(w), A(!0);
                        var t = e.target.value.trim();
                        T(t), U(t), L()
                    },
                    onKeyDown: function(e) {
                        if (P.length) switch (e.keyCode) {
                            case m.d.UP:
                                B();
                                break;
                            case m.d.DOWN:
                                M();
                                break;
                            case m.d.ENTER:
                                G(D || w)(), L()
                        }
                    },
                    onBlur: function(e) {
                        l(e), C([]), L()
                    }
                }), a.a.createElement("button", {
                    type: "button",
                    className: c()({
                        disabled: O
                    }),
                    disabled: O,
                    onClick: _
                }, j("appdirectory.setting.layerentrance.contact")), o && a.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        p(null), U(""), A(!1)
                    }
                }, j("drive.common.lbl.remove")), !b.a.isEmpty(P) && (t = P, a.a.createElement("ul", {
                    className: "member_list",
                    ref: x
                }, t.map((function(e, t) {
                    return a.a.createElement(m.b, g({
                        key: e.id
                    }, e, {
                        focus: t === F,
                        usePhoto: v,
                        onMouseDown: G(e)
                    }))
                }))))), y)
            }
            O.propTypes = {
                name: y.a.string.isRequired,
                params: y.a.object,
                value: y.a.oneOfType([y.a.string, y.a.number]),
                findDatas: y.a.func,
                onChange: y.a.func.isRequired,
                onBlur: y.a.func,
                placeholder: y.a.string,
                forceUpdateFlag: y.a.any,
                usePhoto: y.a.bool,
                resultListChildren: y.a.node,
                onClickContactBtn: y.a.func,
                disabled: y.a.bool
            }, O.defaultProps = {
                placeholder: "",
                findDatas: m.g,
                resultListChildren: "",
                onBlur: function() {},
                renderItems: function() {
                    return ""
                },
                usePhoto: !1,
                onClickContactBtn: function() {}
            };
            var j = n(1769);

            function E(e) {
                return function(e) {
                    if (Array.isArray(e)) return N(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return N(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? N(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var A = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function i(e) {
                            try {
                                s(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                s(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        s((r = r.apply(e, t || [])).next())
                    }))
                },
                S = {
                    excludeAdditionalUser: !0,
                    keywordTargets: ["NAME", "EMAIL"],
                    searchOnlyDomain: !0,
                    ignoreAccessLimit: !0,
                    includeNoDisplay: !0,
                    contactStatuses: ["100", "300", "400", "600"],
                    kinds: ["DOMAIN_USER"]
                };
            t.a = function(e) {
                var t = e.appUserListInfo,
                    n = e.onChangeAppUserListInfo,
                    i = e.initSelectedUser,
                    f = void 0 !== i && i,
                    b = e.isPreInstallApp,
                    v = void 0 !== b && b,
                    y = e.isUnupdatable,
                    g = void 0 !== y && y,
                    h = e.isGroupApp,
                    _ = void 0 !== h && h,
                    w = e.isSuspendedApp,
                    N = e.disableAllUsers,
                    k = Object(s.a)().t,
                    U = Object(m.h)(),
                    I = v || g || w,
                    P = w,
                    T = Object(j.a)(),
                    C = T.appId,
                    R = T.version;
                Object(r.useEffect)((function() {
                    f ? n((function(e) {
                        return Object.assign(Object.assign({}, e), {
                            isForAllUsers: void 0
                        })
                    })) : p.c.getAppUserMetaAll(C, R).then((function(e) {
                        return A(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var r, a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (r = [], !(e.users.length > 0)) {
                                            t.next = 6;
                                            break
                                        }
                                        return t.next = 4, l.f.getManyUsersInfo({
                                            userIds: e.users.map((function(e) {
                                                return e.userIdNo
                                            })),
                                            searchOnlyDomain: !1,
                                            excludeAwaitingUser: !1,
                                            excludeResignedUser: !1,
                                            excludeAdditionalUser: !1
                                        });
                                    case 4:
                                        a = t.sent, r = a.map((function(e) {
                                            var t, n;
                                            return Object.assign(Object.assign({}, e), {
                                                userIdNo: String(e.id),
                                                name: e.name,
                                                position: null !== (t = e.levelName) && void 0 !== t ? t : "",
                                                department: null !== (n = e.orgUnitName) && void 0 !== n ? n : ""
                                            })
                                        }));
                                    case 6:
                                        n((function(t) {
                                            return Object.assign(Object.assign({}, t), {
                                                isForAllUsers: e.isForAllUsers,
                                                users: t.users.concat(r)
                                            })
                                        }));
                                    case 7:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }))
                }), []);
                var x = function(e) {
                        n((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                isForAllUsers: e
                            })
                        }))
                    },
                    D = function(e) {
                        n((function(t) {
                            var n = t.users,
                                r = t.addUsers,
                                a = t.removeUsers,
                                o = n.find((function(t) {
                                    return t.userIdNo === e
                                }));
                            return Object.assign(Object.assign({}, t), {
                                users: n.filter((function(t) {
                                    return t.userIdNo !== e
                                })),
                                addUsers: r.filter((function(t) {
                                    return t.userIdNo !== e
                                })),
                                removeUsers: o ? a.concat(o) : a
                            })
                        }))
                    },
                    F = Object(d.g)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: F.close
                        }, k("appdirectory.setting.mainbtn.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return function(e) {
                                    F.close();
                                    var r = e.filter((function(e) {
                                        var n = e.id;
                                        return t.users.every((function(e) {
                                            return e.userIdNo !== String(n)
                                        }))
                                    })).map(L);
                                    r && n((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            users: [].concat(E(r), E(e.users)),
                                            addUsers: [].concat(E(r), E(e.addUsers))
                                        })
                                    }))
                                }(e.selectedItems)
                            }
                        }, k("appdirectory.setting.mainbtn.save")))
                    }), {
                        title: k("appdirectory.setting.lbl.selectmmbr"),
                        max: 1e3
                    });

                function L(e) {
                    var t, n;
                    return Object.assign(Object.assign({}, e), {
                        userIdNo: e.id,
                        name: e.name,
                        position: null !== (t = e.levelName) && void 0 !== t ? t : "",
                        department: null !== (n = e.orgUnitName) && void 0 !== n ? n : ""
                    })
                }
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: c()("apps_member_box", {
                        selected: t.isForAllUsers
                    })
                }, a.a.createElement(o.m, {
                    name: "target_user_option",
                    checked: t.isForAllUsers,
                    onChange: function() {
                        return x(!0)
                    },
                    disabled: I || N,
                    label: k("appdirectory.setting.description.allmmbr")
                })), a.a.createElement("div", {
                    className: c()("apps_member_box", {
                        selected: !1 === t.isForAllUsers
                    })
                }, a.a.createElement(o.m, {
                    name: "target_user_option",
                    checked: !1 === t.isForAllUsers,
                    onChange: function() {
                        return x(!1)
                    },
                    disabled: I || _,
                    label: k("appdirectory.setting.opn.somemmbr")
                }), " ", _ && a.a.createElement(a.a.Fragment, null, " ", a.a.createElement(o.c, null, a.a.createElement(o.c.Message, null, a.a.createElement(u.a, {
                    i18nKey: "chat_bot_multilateral_chat_add_tooltip"
                })))), a.a.createElement(O, {
                    name: "",
                    params: Object.assign(Object.assign({}, S), U),
                    onChange: function(e) {
                        if (!t.users.some((function(t) {
                                var n = t.userIdNo;
                                return String(n) === String(e.id)
                            }))) {
                            var r = L(e);
                            n((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    users: [r].concat(E(e.users)),
                                    addUsers: [r].concat(E(e.addUsers))
                                })
                            }))
                        }
                    },
                    placeholder: k("security.extmsg.search.plhd"),
                    onClickContactBtn: function() {
                        return F.open()
                    },
                    usePhoto: !1,
                    disabled: P,
                    resultListChildren: a.a.createElement("ul", {
                        className: c()("member_list results", {
                            disabled: P
                        })
                    }, 0 === t.users.length ? a.a.createElement("li", {
                        className: "empty"
                    }, a.a.createElement("p", null, k("appdirectory.setting.mbr.emptytxt"))) : t.users.map((function(e) {
                        return a.a.createElement(m.b, Object.assign({
                            key: e.userIdNo
                        }, e, {
                            id: e.userIdNo,
                            orgUnitName: e.department,
                            organizationName: "",
                            usePhoto: !0,
                            useRemove: !0,
                            onRemove: D
                        }))
                    })))
                })))
            }
        }
    }
]);
//# sourceMappingURL=30.cf54e74341902b370760.js.map