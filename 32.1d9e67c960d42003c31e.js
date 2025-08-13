(window.webpackJsonp = window.webpackJsonp || []).push([
    [32], {
        1963: function(e, t, a) {
            "use strict";
            a.d(t, "a", (function() {
                return g
            }));
            var n = a(0),
                r = a.n(n),
                o = a(12),
                l = a.n(o),
                c = a(139),
                s = a(215),
                i = a(44),
                u = a(37),
                m = a(1732);

            function d(e, t, a, n, r, o, l) {
                try {
                    var c = e[o](l),
                        s = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(s) : Promise.resolve(s).then(n, r)
            }

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function g(e) {
                var t = e.src,
                    a = e.fileExist,
                    o = e.changable,
                    l = void 0 === o || o,
                    b = e.onChangeThumbFile,
                    g = e.onDeleteThumbFile,
                    p = e.maxFileByte,
                    v = e.maxFileByteLabel,
                    E = Object(c.a)().t,
                    h = Object(n.useRef)(null),
                    y = f(Object(n.useState)(!1), 2),
                    N = y[0],
                    O = y[1],
                    _ = function() {
                        h.current.value = null, h.current.click()
                    },
                    k = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var a, n, r, o, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return a = t.currentTarget, n = a.files[0], e.next = 4, Object(m.b)(n);
                                    case 4:
                                        if (r = e.sent, o = r.byte, l = r.localUrl, p) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.abrupt("return", b(n, l));
                                    case 8:
                                        o > p ? Object(i.c)({
                                            title: E("mmbr.dash.alert.cantupload.tit"),
                                            description: E("mmbr.dash.alert.cantupload.size", {
                                                maxFileSize: v || "".concat(p, "byte")
                                            }),
                                            onConfirm: i.c.close
                                        }) : b(n, l);
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                a = arguments;
                            return new Promise((function(n, r) {
                                var o = e.apply(t, a);

                                function l(e) {
                                    d(o, n, r, l, c, "next", e)
                                }

                                function c(e) {
                                    d(o, n, r, l, c, "throw", e)
                                }
                                l(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }();
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: t,
                    alt: ""
                })), l && r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                    className: "f_pic"
                }, r.a.createElement("a", {
                    href: "#",
                    onClick: Object(u.a)((function() {
                        if (a) return O(!0);
                        _()
                    }))
                }, E("mmbr.device.status.registered"))), r.a.createElement("input", {
                    type: "file",
                    accept: "image/x-png, image/jpeg",
                    style: {
                        display: "none"
                    },
                    ref: h,
                    onChange: k
                }), N && r.a.createElement(s.a, {
                    className: "ly_context",
                    onBlur: function() {
                        return O(!1)
                    }
                }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("a", {
                    href: "#",
                    onClick: Object(u.a)((function() {
                        _(), O(!1)
                    }))
                }, E("companyinfo.btn.change"))), r.a.createElement("li", null, r.a.createElement("a", {
                    href: "#",
                    onClick: Object(u.a)((function() {
                        g(), O(!1)
                    }))
                }, E("common.delete"))))))))
            }
            g.propTypes = {
                src: l.a.string,
                fileExist: l.a.bool.isRequired,
                changable: l.a.bool,
                onChangeThumbFile: l.a.func.isRequired,
                onDeleteThumbFile: l.a.func.isRequired,
                maxFileByte: l.a.number,
                maxFileByteLabel: l.a.string
            }
        },
        2097: function(e, t, a) {
            "use strict";
            var n = a(0),
                r = a.n(n),
                o = a(1692),
                l = a(139),
                c = a(141);

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function i(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function u(e, t) {
                for (var a = 0; a < t.length; a++) {
                    var n = t[a];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, m(n.key), n)
                }
            }

            function m(e) {
                var t = function(e, t) {
                    if ("object" != s(e) || !e) return e;
                    var a = e[Symbol.toPrimitive];
                    if (void 0 !== a) {
                        var n = a.call(e, t || "default");
                        if ("object" != s(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == s(t) ? t : t + ""
            }

            function d(e, t) {
                return (d = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function f(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var a, n = g(e);
                    if (t) {
                        var r = g(this).constructor;
                        a = Reflect.construct(n, arguments, r)
                    } else a = n.apply(this, arguments);
                    return b(this, a)
                }
            }

            function b(e, t) {
                if (t && ("object" == s(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function g(e) {
                return (g = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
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
                    }), t && d(e, t)
                }(o, e);
                var t, a, n, r = f(o);

                function o() {
                    return i(this, o), r.apply(this, arguments)
                }
                return t = o, (a = [{
                    key: "getSupportStatus",
                    value: function(e) {
                        return this.get("/api/v1/admin/organizations/".concat(e, "/checkDeletion")).then((function(e) {
                            return e.data
                        }))
                    }
                }]) && u(t.prototype, a), n && u(t, n), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), o
            }(a(42).a);
            p.servicePath = "/whalespace";
            var v = new p,
                E = a(44),
                h = a(15),
                y = a(145),
                N = a(175),
                O = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function l(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                },
                _ = function(e) {
                    var t = e.hasSubOrgUnits,
                        a = e.product;
                    return O(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var n, l;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return n = [], l = a.isBasic || a.isPremium || a.isAdvanced, t ? n.push(l ? r.a.createElement(o.a, {
                                        i18nKey: "mmbr.alert.confirmdeleteorg.desc.parentbp"
                                    }) : r.a.createElement(o.a, {
                                        i18nKey: "mmbr.alert.confirmdeleteorg.desc.parentfl"
                                    })) : n.push(l ? r.a.createElement(o.a, {
                                        i18nKey: "mmbr.alert.confirmdeleteorg.desc.childbp"
                                    }) : r.a.createElement(o.a, {
                                        i18nKey: "mmbr.alert.confirmdeleteorg.desc.childfl"
                                    })), e.abrupt("return", Object(E.a)((function(e, a) {
                                        return {
                                            title: Object(y.b)("mmbr.alert.confirmdeleteorg.tit"),
                                            description: t ? Object(y.b)("mmbr.alert.confirmdeleteorg.desc.parent") : Object(y.b)("mmbr.alert.confirmdeleteorg.desc.child"),
                                            checks: n,
                                            children: r.a.createElement("p", {
                                                className: "msg_box"
                                            }, Object(y.b)("mmbr.alert.confirmdeleteorg.info.task")),
                                            onCancel: a,
                                            onConfirm: e
                                        }
                                    })));
                                case 4:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                };
            t.a = function() {
                var e = Object(l.a)().t,
                    t = Object(h.e)().data,
                    a = t.product,
                    r = t.verticalCode,
                    o = Object(n.useRef)(!1);
                return {
                    deleteOrgUnits: function(t, n) {
                        var l = n.hasSubOrgUnits,
                            s = n.onDelete;
                        return O(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                            var i, u;
                            return regeneratorRuntime.wrap((function(n) {
                                for (;;) switch (n.prev = n.next) {
                                    case 0:
                                        if (n.prev = 0, !r.isEdu) {
                                            n.next = 9;
                                            break
                                        }
                                        return n.next = 4, Promise.all(t.map((function(e) {
                                            return v.getSupportStatus(e)
                                        })));
                                    case 4:
                                        if (n.sent.every((function(e) {
                                                return e.canDelete
                                            }))) {
                                            n.next = 9;
                                            break
                                        }
                                        return n.next = 8, Object(E.c)((function(t, a) {
                                            return {
                                                title: e("org.alert.remainingdevice.tit"),
                                                onConfirm: a
                                            }
                                        }));
                                    case 8:
                                        return n.abrupt("return", n.sent);
                                    case 9:
                                        return n.next = 11, _({
                                            hasSubOrgUnits: l,
                                            product: a
                                        });
                                    case 11:
                                        if (!o.current) {
                                            n.next = 13;
                                            break
                                        }
                                        return n.abrupt("return");
                                    case 13:
                                        return o.current = !0, N.a.show(), n.next = 17, c.f.deleteOrgUnits(t);
                                    case 17:
                                        s(), n.next = 32;
                                        break;
                                    case 20:
                                        if (n.prev = 20, n.t0 = n.catch(0), u = null === (i = n.t0.response) || void 0 === i ? void 0 : i.data.code) {
                                            n.next = 25;
                                            break
                                        }
                                        return n.abrupt("return");
                                    case 25:
                                        n.t1 = u, n.next = "MEMBER_EXIST" === n.t1 ? 28 : 30;
                                        break;
                                    case 28:
                                        return Object(E.c)({
                                            title: e("mmbr.alert.remainmmbr.tit"),
                                            description: e("mmbr.alert.remainmmbr.desc"),
                                            onConfirm: E.c.close
                                        }), n.abrupt("break", 32);
                                    case 30:
                                        return Object(E.c)({
                                            title: e("org.alert.error.unknown.tit"),
                                            description: u,
                                            onConfirm: E.c.close
                                        }), n.abrupt("break", 32);
                                    case 32:
                                        return n.prev = 32, o.current = !1, N.a.hide(), n.finish(32);
                                    case 36:
                                    case "end":
                                        return n.stop()
                                }
                            }), n, null, [
                                [0, 20, 32, 36]
                            ])
                        })))
                    }
                }
            }
        },
        2278: function(e, t, a) {
            "use strict";
            a.r(t);
            var n = a(0),
                r = a.n(n),
                o = a(139),
                l = a(1699),
                c = a(15),
                s = a(1693),
                i = a(1730),
                u = a(1968),
                m = a.n(u),
                d = a(1757),
                f = a(1741),
                b = a(1702),
                g = a(1714),
                p = a(6),
                v = a(175),
                E = a(4),
                h = a(216),
                y = a(1698),
                N = a(21),
                O = a.n(N),
                _ = a(141),
                k = a(1753),
                j = a(2186),
                w = a(10),
                U = a(7),
                C = a.n(U),
                S = a(34),
                x = a(1960);

            function R(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return I(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? I(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var T = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function l(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                },
                A = {
                    fileType: "CSV",
                    fileName: "",
                    dataType: "ORG_UNIT",
                    withUsage: !1,
                    allOrgUnits: !0,
                    orgUnits: []
                },
                M = function(e) {
                    var t = w.a.t("common.servicename"),
                        a = "ORG_UNIT" === e.dataType ? "_organization" : "_organization_member";
                    return "".concat(t).concat(a, "_download")
                },
                D = function(e) {
                    var t = R(Object(n.useState)(e ? Object.assign(Object.assign({}, A), {
                            allOrgUnits: !1,
                            orgUnits: e
                        }) : A), 2),
                        a = t[0],
                        r = t[1];
                    return {
                        data: a,
                        updateData: function(e) {
                            r((function(t) {
                                return Object.assign(Object.assign({}, t), e)
                            }))
                        },
                        onClickDownload: function() {
                            return T(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, o, l;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, n = a.allOrgUnits ? [] : a.orgUnits.map((function(e) {
                                                return e.id
                                            })), e.next = 4, _.f.checkOrgUnitDownloadMemberCount({
                                                orgUnitIds: n
                                            }).catch((function(e) {
                                                var t;
                                                if ("EXCEEDED" === (null === (t = e.response) || void 0 === t ? void 0 : t.data.code)) throw Object(S.a)("MEMBER_COUNT_EXCEEDED");
                                                throw e
                                            }));
                                        case 4:
                                            return o = Object.assign(Object.assign({}, C.a.omit(a, ["orgUnits"])), {
                                                fileName: M(a),
                                                orgUnitIds: a.allOrgUnits ? [] : n
                                            }), e.next = 7, _.f.downloadOrgUnitInfo(o);
                                        case 7:
                                            return e.next = 9, Object(x.g)();
                                        case 9:
                                            r(A), e.next = 26;
                                            break;
                                        case 12:
                                            e.prev = 12, e.t0 = e.catch(0), l = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data.code, e.t1 = l, e.next = "MEMBER_COUNT_EXCEEDED" === e.t1 ? 18 : "ALREADY_RUNNING" === e.t1 ? 20 : "EXCEEDED" === e.t1 ? 22 : 24;
                                            break;
                                        case 18:
                                            return Object(x.f)(), e.abrupt("break", 26);
                                        case 20:
                                            return Object(x.c)(), e.abrupt("break", 26);
                                        case 22:
                                            return Object(x.d)(), e.abrupt("break", 26);
                                        case 24:
                                            return Object(x.b)(), e.abrupt("break", 26);
                                        case 26:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 12]
                                ])
                            })))
                        }
                    }
                };

            function F(e) {
                return function(e) {
                    if (Array.isArray(e)) return L(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? L(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var P = function() {
                    var e = Object(o.a)().t,
                        t = Object(c.e)().ui.view,
                        a = Object(k.a)().isFreePlan,
                        i = D(),
                        u = i.data,
                        m = i.updateData,
                        d = i.onClickDownload;
                    return Object(n.useEffect)((function() {
                        _.f.sendOrgUnitDownloadAuditLog()
                    }), []), r.a.createElement(s.d, {
                        title: e("mmbr.org.download"),
                        banners: F(a("member") ? [l.b.BLOCK_FREE_PLAN] : []),
                        className: "member",
                        bodyClassName: O()({
                            ui_freeplus: a("member")
                        }),
                        taskClassName: O()({
                            ui_freeplus: a("member")
                        }),
                        guide: "/adm-mbrorg-dl-qm",
                        task: t !== c.d.SMALL && r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            onClick: d,
                            disabled: !u.allOrgUnits && !u.orgUnits.length || a("member")
                        }, e("common.download")),
                        supportsSmallView: !1
                    }, r.a.createElement("div", {
                        className: "info_download"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_rows_drop"
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("common.download.format.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement(j.c, {
                        data: u,
                        updateData: m
                    }))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("common.download.data.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement(j.b, {
                        data: u,
                        updateData: m
                    }))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("mmbr.org.download.select.org.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement(j.d, {
                        data: u,
                        updateData: m
                    }))))))
                },
                B = a(214),
                G = a(12),
                q = a.n(G),
                H = a(2041),
                K = a(1696),
                V = a(1703),
                $ = a(44),
                z = a(223),
                W = a(1697),
                X = a(1700),
                Y = a(1735),
                J = a(2097),
                Z = a(37),
                Q = a(1709),
                ee = a(1692),
                te = a(215),
                ae = a(1694),
                ne = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function l(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                },
                re = function(e) {
                    var t = e.orgUnits,
                        a = e.onClose,
                        n = e.onDownload,
                        l = Object(o.a)().t,
                        c = D(t),
                        s = c.data,
                        i = c.updateData,
                        u = c.onClickDownload;
                    return r.a.createElement(ae.a, null, r.a.createElement(te.a, {
                        className: "ly_common ly_page ly_download_list"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, l("mmbr.org.download")), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: a
                    }, l("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return ne(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, u();
                                        case 2:
                                            n();
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, l("common.download"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "desc"
                    }, r.a.createElement(ee.a, {
                        i18nKey: "mmbr.org.download.selected.org.desc",
                        values: {
                            n: t.length
                        },
                        components: [r.a.createElement("span", {
                            key: "0",
                            className: "count"
                        })]
                    })), r.a.createElement("div", {
                        className: "download_option_box"
                    }, r.a.createElement("dl", null, r.a.createElement("dt", null, l("common.download.format.lbl")), r.a.createElement("dd", null, r.a.createElement(j.c, {
                        data: s,
                        updateData: i
                    })), r.a.createElement("dt", null, l("common.download.data.lbl")), r.a.createElement("dd", null, r.a.createElement(j.b, {
                        data: s,
                        updateData: i
                    }))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: a
                    }, l("common.close"))))
                },
                oe = a(2253);

            function le(e) {
                var t = e.name,
                    a = e.count;
                return r.a.createElement(te.a, {
                    className: "ly_drag_move",
                    style: {
                        display: "none"
                    }
                }, a <= 1 ? r.a.createElement("span", {
                    className: "drag_item"
                }, t) : r.a.createElement(ee.a, {
                    i18nKey: "org.move.hovertxt",
                    values: {
                        name: t,
                        n: a - 1
                    },
                    components: [r.a.createElement("span", {
                        key: "0",
                        className: "drag_item"
                    })]
                }))
            }
            le.propTypes = {
                name: q.a.string,
                count: q.a.number
            };
            var ce = a(45),
                se = a(142),
                ie = a(1746);

            function ue(e, t) {
                var a = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                if (!a) {
                    if (Array.isArray(e) || (a = function(e, t) {
                            if (e) {
                                if ("string" == typeof e) return me(e, t);
                                var a = {}.toString.call(e).slice(8, -1);
                                return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? me(e, t) : void 0
                            }
                        }(e)) || t && e && "number" == typeof e.length) {
                        a && (e = a);
                        var n = 0,
                            r = function() {};
                        return {
                            s: r,
                            n: function() {
                                return n >= e.length ? {
                                    done: !0
                                } : {
                                    done: !1,
                                    value: e[n++]
                                }
                            },
                            e: function(e) {
                                throw e
                            },
                            f: r
                        }
                    }
                    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }
                var o, l = !0,
                    c = !1;
                return {
                    s: function() {
                        a = a.call(e)
                    },
                    n: function() {
                        var e = a.next();
                        return l = e.done, e
                    },
                    e: function(e) {
                        c = !0, o = e
                    },
                    f: function() {
                        try {
                            l || null == a.return || a.return()
                        } finally {
                            if (c) throw o
                        }
                    }
                }
            }

            function me(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function de(e) {
                var t = e.id,
                    a = e.name,
                    l = e.managerName,
                    c = void 0 === l ? "" : l,
                    s = e.memberCount,
                    u = e.display,
                    m = void 0 === u || u,
                    d = e.totalUsage,
                    f = void 0 === d ? 0 : d,
                    b = e.selected,
                    g = e.keyword,
                    p = e.onSelect,
                    v = e.onClick,
                    E = e.onDragStart,
                    h = e.onDragDropUpperbar,
                    y = e.onDragDropUnderbar,
                    N = e.onDragDropHighlight,
                    _ = e.folded,
                    k = e.onClickFold,
                    j = e.isLastItem,
                    U = void 0 !== j && j,
                    C = e.style,
                    S = e.className,
                    x = e.showsUsage,
                    R = void 0 === x || x,
                    I = Object(o.a)().t,
                    T = Object(i.b)().isBlocked,
                    A = Object(n.useRef)(),
                    M = Object(n.useMemo)((function() {
                        return Number(f).toFixed(2)
                    }), [f]);
                Object(n.useEffect)((function() {
                    var e = A.current,
                        t = function() {
                            return h()
                        },
                        a = function() {
                            return y(!0)
                        },
                        n = function() {
                            return N()
                        },
                        r = function() {
                            return y()
                        };
                    return e.addEventListener("drop-before", t), e.addEventListener("drop-into-first", a), e.addEventListener("drop-into-last", n), e.addEventListener("drop-after", r),
                        function() {
                            e.removeEventListener("drop-before", t), e.removeEventListener("drop-into-first", a), e.removeEventListener("drop-into-last", n), e.removeEventListener("drop-after", r)
                        }
                }), [N, y, h]);
                var D = function(e) {
                    ! function(e) {
                        ge = !0, pe = document.getElementsByClassName("ly_drag_move")[0], document.body.classList.add("unselectable"), e.target.classList.add("dragging");
                        var t = je(e),
                            a = t.x,
                            n = t.y;
                        Oe(a, n, !0), ce.isMobile ? (e.target.addEventListener("touchmove", ye, {
                            passive: !1
                        }), e.target.addEventListener("touchend", Ne)) : (document.body.addEventListener("mousemove", ye, {
                            passive: !1
                        }), document.body.addEventListener("mouseup", Ne))
                    }(e), E()
                };
                return r.a.createElement("li", {
                    className: O()({
                        fold: _
                    }, S),
                    style: C
                }, r.a.createElement("span", {
                    ref: A,
                    draggable: !1,
                    className: O()("tree_item", {
                        selected: b
                    })
                }, r.a.createElement("span", {
                    className: O()("drag_handle", {
                        lastoflist: U
                    }),
                    onMouseDown: D,
                    onTouchStart: D
                }, !ce.isMobile && r.a.createElement("span", {
                    className: "cst_tooltip"
                }, I("common.grabber.tooltip"))), !T("orgunit") && r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "org_tree_".concat(t),
                    checked: b,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        p(t.checked)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "org_tree_".concat(t)
                }, r.a.createElement("i", {
                    className: "blind"
                }, w.a.t("home.board.select.select")))), k && r.a.createElement("button", {
                    type: "button",
                    className: "btn_toggle_tree",
                    onClick: Object(Z.b)(k)
                }, r.a.createElement("i", {
                    className: "blind"
                }, w.a.t("org.blind.openandclose.btn"))), r.a.createElement("a", {
                    href: "#",
                    className: "group_name",
                    onClick: Object(Z.a)(v)
                }, r.a.createElement("span", {
                    className: "txt"
                }, g ? r.a.createElement(ie.a, {
                    keyword: g
                }, a) : r.a.createElement(r.a.Fragment, null, a)), r.a.createElement("span", {
                    className: "cnt"
                }, s), !m && r.a.createElement("span", {
                    className: "ico_lock"
                }, r.a.createElement("i", {
                    className: "blind"
                }, w.a.t("org.blind.lock.lbl")))), r.a.createElement("span", {
                    className: "leader"
                }, c), R && r.a.createElement("span", {
                    className: "storage"
                }, M, "GB")))
            }

            function fe() {
                return !be && ge
            }
            de.propTypes = {
                id: q.a.number.isRequired,
                name: q.a.string.isRequired,
                managerName: q.a.string,
                memberCount: q.a.number.isRequired,
                display: q.a.bool,
                totalUsage: q.a.number,
                selected: q.a.bool.isRequired,
                keyword: q.a.string,
                onSelect: q.a.func.isRequired,
                onClick: q.a.func.isRequired,
                onDragStart: q.a.func.isRequired,
                onDragDropUpperbar: q.a.func.isRequired,
                onDragDropUnderbar: q.a.func.isRequired,
                onDragDropHighlight: q.a.func.isRequired,
                folded: q.a.bool,
                onClickFold: q.a.func,
                isLastItem: q.a.bool,
                style: q.a.object,
                className: q.a.string,
                showsUsage: q.a.bool
            };
            var be = !1,
                ge = !1,
                pe = null,
                ve = null,
                Ee = null,
                he = [];

            function ye(e) {
                var t, a;
                e.preventDefault();
                var n = je(e),
                    r = n.x,
                    o = n.y;
                if (Oe(r, o), ke(), ge && !be) {
                    var l = document.elementFromPoint(r, o).closest(".tree_item");
                    l && function(e, t) {
                        var a = e.getBoundingClientRect(),
                            n = a.top,
                            r = a.height;
                        t < n + r / 3 ? e.classList.add("drop_top") : t < n + 2 * r / 3 ? e.classList.add("drop_into") : e.classList.add("drop");
                        he.push(e)
                    }(l, o)
                }
                null === (t = (a = window).touchmoveCallback) || void 0 === t || t.call(a, e)
            }

            function Ne(e) {
                if (be = !0, setTimeout((function() {
                        var e;
                        _e(), ke(), null === (e = document.getElementsByClassName("dragging")[0]) || void 0 === e || e.classList.remove("dragging"), document.body.classList.remove("unselectable"), ge = !1, be = !1, ve = null, Ee = null
                    }), 0), ce.isMobile ? (e.target.removeEventListener("touchmove", ye, {
                        passive: !1
                    }), e.target.removeEventListener("touchend", Ne)) : (document.body.removeEventListener("mousemove", ye), document.body.removeEventListener("mouseup", Ne)), ge) {
                    var t = je(e),
                        a = function(e, t) {
                            return document.elementFromPoint(e, t).closest(".tree_item")
                        }(t.x, t.y);
                    a && function(e) {
                        _e(), e.classList.contains("drop_top") ? e.dispatchEvent(Object(se.a)("drop-before")) : e.classList.contains("drop_into") ? e.dispatchEvent(Object(se.a)("drop-into-last")) : e.classList.contains("drop") && (e.parentElement.children.length > 1 ? e.dispatchEvent(Object(se.a)("drop-into-first")) : e.dispatchEvent(Object(se.a)("drop-after")))
                    }(a)
                }
            }
            var Oe = C.a.throttle((function(e, t, a) {
                ve || (ve = e), Ee || (Ee = t), a && (pe.style.display = "block", pe.style.position = "fixed", pe.style.pointerEvents = "none", pe.style.willChange = "transform", pe.style.top = "".concat(Ee, "px"), pe.style.left = "".concat(ve, "px"));
                var n = e - ve,
                    r = t - Ee;
                pe.style.transform = "translate(".concat(n, "px, ").concat(r, "px)")
            }), 10);

            function _e() {
                pe.style.cssText = "display:none"
            }

            function ke() {
                var e, t = ue(he);
                try {
                    for (t.s(); !(e = t.n()).done;) {
                        var a = e.value;
                        a.classList.remove("drop"), a.classList.remove("drop_top"), a.classList.remove("drop_into")
                    }
                } catch (e) {
                    t.e(e)
                } finally {
                    t.f()
                }
                he = []
            }

            function je(e) {
                var t, a, n, r = (null !== (t = null === (a = e.changedTouches) || void 0 === a ? void 0 : a[0]) && void 0 !== t ? t : null === (n = e.touches) || void 0 === n ? void 0 : n[0]) || e;
                return {
                    x: r.clientX,
                    y: r.clientY
                }
            }
            var we = a(146),
                Ue = a(28);

            function Ce(e) {
                var t = e.keyword,
                    a = e.name,
                    n = e.i18nName,
                    o = e.i18nNames,
                    l = e.nickName,
                    c = e.positionName,
                    s = e.levelName,
                    i = e.executive,
                    u = e.orgUnitName,
                    m = e.orgUnitNames,
                    d = e.organizationName,
                    f = e.accountId,
                    b = e.email,
                    g = e.photoUrl,
                    p = e.deleted,
                    v = e.selected,
                    E = void 0 !== v && v,
                    h = e.onClick,
                    y = e.onClickDelete,
                    N = e.onMouseMove,
                    _ = r.a.createElement(r.a.Fragment, null, c, c && s ? "/" : "", s);
                return r.a.createElement("li", {
                    className: O()("has_thmb", {
                        removed: p
                    }),
                    style: E ? {
                        backgroundColor: "rgba(0, 0, 0, 0.04)"
                    } : {},
                    onMouseDown: h,
                    onMouseMove: N
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: g || Ue.d,
                    alt: ""
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name"
                }, t ? r.a.createElement(ie.a, {
                    keyword: t
                }, a) : r.a.createElement(r.a.Fragment, null, a)), (n || (null == o ? void 0 : o.length) > 0) && r.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, n || o[0].name), l && r.a.createElement("span", {
                    className: "nick"
                }, "[", l, "]")), r.a.createElement("div", {
                    className: "txt"
                }, (s || c) && r.a.createElement("strong", {
                    className: "position"
                }, i ? r.a.createElement("em", null, _) : _), (u || (null == m ? void 0 : m.length) > 0) && r.a.createElement("span", {
                    className: "team"
                }, u || m[0]), r.a.createElement("span", {
                    className: "corp"
                }, d), (f || b) && r.a.createElement("span", {
                    className: "email"
                }, f || b))), y && r.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: y
                }, r.a.createElement("i", null, w.a.t("bot.common.cancelselect.btn"))))
            }
            Ce.propTypes = {
                keyword: q.a.string,
                name: q.a.string.isRequired,
                i18nName: q.a.string,
                i18nNames: q.a.array,
                nickName: q.a.string,
                positionName: q.a.string,
                levelName: q.a.string,
                executive: q.a.bool,
                orgUnitName: q.a.string,
                orgUnitNames: q.a.array,
                organizationName: q.a.string,
                accountId: q.a.string,
                email: q.a.string,
                photoUrl: q.a.string,
                deleted: q.a.bool,
                selected: q.a.bool,
                onClick: q.a.func,
                onClickDelete: q.a.func,
                onMouseMove: q.a.func
            };
            var Se = a(85),
                xe = a.n(Se),
                Re = a(47);

            function Ie(e) {
                return (Ie = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var Te = ["value", "onChange", "onSelect", "excludeIds", "className", "params", "onlyCanReceiveEmail"];

            function Ae() {
                return (Ae = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a)({}).hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Me(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function De(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Me(Object(a), !0).forEach((function(t) {
                        Fe(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : Me(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function Fe(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ie(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != Ie(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ie(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function Le(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Pe(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Pe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function Be(e) {
                var t = e.value,
                    a = e.onChange,
                    o = e.onSelect,
                    l = e.excludeIds,
                    c = void 0 === l ? [] : l,
                    s = e.className,
                    i = void 0 === s ? "" : s,
                    u = e.params,
                    m = void 0 === u ? null : u,
                    d = e.onlyCanReceiveEmail,
                    f = void 0 !== d && d,
                    b = function(e, t) {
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
                            var o = Object.getOwnPropertySymbols(e);
                            for (n = 0; n < o.length; n++) a = o[n], -1 === t.indexOf(a) && {}.propertyIsEnumerable.call(e, a) && (r[a] = e[a])
                        }
                        return r
                    }(e, Te),
                    g = Le(Object(n.useState)(!1), 2),
                    p = g[0],
                    v = g[1],
                    E = Le(Object(n.useState)(null), 2),
                    h = E[0],
                    y = E[1],
                    N = Le(Object(K.d)([], {
                        method: "get",
                        url: "/contact/adminapi/v1/levels",
                        default: []
                    }), 1),
                    _ = Le(N[0], 1)[0],
                    k = Le(Object(K.d)([t, m], {
                        method: "get",
                        url: null != m && m.orgUnitId ? "/contact/adminapi/v2/orgunits/".concat(m.orgUnitId, "/members") : "/contact/adminapi/v1/users",
                        params: De(De({}, m), {}, {
                            keyword: t
                        }, Re.a),
                        paramsSerializer: function(e) {
                            return xe.a.stringify(e)
                        },
                        default: {
                            results: []
                        },
                        allowEmptyDeps: !1,
                        caching: !0
                    }), 1),
                    j = Le(k[0], 1)[0],
                    w = Object(n.useMemo)((function() {
                        return _.filter((function(e) {
                            return e.executive
                        })).map((function(e) {
                            return e.name
                        }))
                    }), [_]),
                    U = Object(n.useMemo)((function() {
                        var e = j.results;
                        return f && (e = e.filter((function(e) {
                            return e.receiveEmail
                        }))), 0 === c.length ? e : e.filter((function(e) {
                            var t;
                            return !c.includes(null !== (t = e.id) && void 0 !== t ? t : e.userId)
                        }))
                    }), [c, j]),
                    S = function(e) {
                        v(!1), o(e), y(e)
                    },
                    x = function() {
                        v(!0)
                    },
                    R = Object(n.useMemo)((function() {
                        return p && U.length > 0
                    }), [p, U]),
                    I = Le(Object(n.useState)(0), 2),
                    T = I[0],
                    A = I[1],
                    M = Le(function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            a = Object(n.useRef)(),
                            r = Object(n.useRef)();
                        return Object(n.useEffect)((function() {
                            var t = function(t) {
                                var n, o;
                                ce.isIE && e && (a.current || r.current) && (null !== (n = a.current) && void 0 !== n && n.contains(t.target) || null !== (o = r.current) && void 0 !== o && o.contains(t.target) || e())
                            };
                            return document.body.addEventListener("mousedown", t),
                                function() {
                                    document.body.removeEventListener("mousedown", t)
                                }
                        }), t), [a, r]
                    }((function() {
                        v(!1)
                    })), 2),
                    D = M[0],
                    F = M[1];
                Object(n.useLayoutEffect)((function() {
                    R && (A(0), Object(we.a)(F.current, 0))
                }), [R]);
                var L = function(e) {
                    return C.a.throttle((function() {
                        A(e)
                    }), 10)
                };
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("input", Ae({
                    type: "text",
                    className: O()("lw_input", i),
                    ref: D,
                    value: t,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        y(null), a(t.value), v(!0)
                    },
                    onClick: x,
                    onFocus: x,
                    onBlur: function() {
                        ce.isIE && document.activeElement === F.current || (v(!1), h || (y(null), a("")))
                    },
                    onKeyDown: function(e) {
                        if (0 !== U.length && R) {
                            var t = F.current;
                            if (38 === e.keyCode) {
                                e.preventDefault();
                                var a = Math.max(T - 1, 0);
                                return A(a), void Object(we.a)(t, a)
                            }
                            if (40 === e.keyCode) {
                                e.preventDefault();
                                var n = Math.min(T + 1, U.length - 1);
                                return A(n), void Object(we.a)(t, n)
                            }
                            13 !== e.keyCode || S(U[T])
                        }
                    }
                }, b)), R && r.a.createElement("div", {
                    className: "ly_autocomplete",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("ul", {
                    className: "member_list",
                    style: {
                        display: "block"
                    },
                    tabIndex: ce.isIE ? -1 : void 0,
                    ref: F
                }, U.map((function(e, t) {
                    return r.a.createElement(Ce, Ae({
                        key: e.id,
                        selected: T === t,
                        executive: w.includes(e.levelName),
                        onClick: (a = e, function() {
                            S(a)
                        }),
                        onMouseMove: L(t)
                    }, e));
                    var a
                })))))
            }

            function Ge(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return qe(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? qe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function qe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function He(e) {
                var t = e.searchForm,
                    a = e.onSubmit,
                    l = e.onSubmitDetail,
                    s = void 0 === l ? function() {} : l,
                    i = e.onClose,
                    u = e.useDetailSearch,
                    m = void 0 !== u && u,
                    d = Object(o.a)().t,
                    f = Ge(Object(n.useState)(!1), 2),
                    b = f[0],
                    g = f[1],
                    p = Object(c.e)().data.services,
                    v = Object(n.useRef)(null),
                    E = Ge(Object(n.useState)(!1), 2),
                    h = E[0],
                    y = E[1],
                    N = function() {
                        t.reset(), i()
                    };
                Object(we.c)();
                var _ = Ge(function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            a = Object(n.useRef)(),
                            r = Object(n.useRef)();
                        return Object(n.useEffect)((function() {
                            var t = function(t) {
                                var n, o;
                                e && (a.current || r.current) && (null !== (n = a.current) && void 0 !== n && n.contains(t.target) || null !== (o = r.current) && void 0 !== o && o.contains(t.target) || document.getElementById("modal-root").contains(t.target) || e())
                            };
                            return document.body.addEventListener("mousedown", t), document.body.addEventListener("touchstart", t),
                                function() {
                                    document.body.removeEventListener("mousedown", t), document.body.removeEventListener("touchstart", t)
                                }
                        }), t), [a, r]
                    }(N), 2),
                    k = _[0],
                    j = _[1];
                Object(n.useEffect)((function() {
                    var e;
                    null === (e = v.current) || void 0 === e || e.focus()
                }), []);
                return r.a.createElement("div", {
                    className: "search_cover"
                }, r.a.createElement("span", {
                    className: O()("lw_search", {
                        focus: b,
                        open_option: h
                    }),
                    onFocus: function() {
                        return g(!0)
                    },
                    onBlur: function() {
                        return g(!1)
                    },
                    ref: k
                }, r.a.createElement("label", {
                    htmlFor: "search_input",
                    className: "blind"
                }, w.a.t("mmbrinvite.approve.search.plhd")), r.a.createElement("input", {
                    id: "search_input",
                    type: "text",
                    className: "lw_input",
                    placeholder: w.a.t("org.search.plhd"),
                    ref: v,
                    value: t.value.keyword,
                    onChange: t.handleChange.keyword,
                    onKeyUp: function(e) {
                        var n;
                        if (13 === e.keyCode) {
                            if (null === (n = v.current) || void 0 === n || n.blur(), !t.value.keyword.trim()) return Object($.c)({
                                title: d("common.alert.nosearchword"),
                                onConfirm: function() {
                                    var e;
                                    null === (e = v.current) || void 0 === e || e.focus(), $.c.close()
                                }
                            });
                            a()
                        }
                    }
                }), m && r.a.createElement("button", {
                    type: "button",
                    className: "btn_more_option",
                    onClick: function() {
                        return y((function(e) {
                            return !e
                        }))
                    }
                }, w.a.t("common.detail")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: N
                }, r.a.createElement("i", {
                    className: "blind"
                }, w.a.t("org.blind.goback.btn")))), h && r.a.createElement("div", {
                    className: "search_option",
                    style: {
                        display: "block"
                    },
                    ref: j
                }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("span", {
                    className: "item_label"
                }, w.a.t("companyinfo.multilanguage.applyinfo.opn.org")), r.a.createElement("div", null, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    value: t.value.name,
                    onChange: t.handleChange.name
                }))), r.a.createElement("li", null, r.a.createElement("span", {
                    className: "item_label"
                }, p.has("mail") ? w.a.t("audit.log.admin.detail.dl.dlEmail") : "ID"), r.a.createElement("div", null, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    value: t.value.email,
                    onChange: t.handleChange.email
                }))), r.a.createElement("li", null, r.a.createElement("span", {
                    className: "item_label"
                }, w.a.t("org.mmbr.org.lbl")), r.a.createElement("div", {
                    className: "input_wrap"
                }, r.a.createElement(Be, {
                    value: t.value.userName,
                    onChange: function(e) {
                        t.update({
                            userName: e,
                            userId: null
                        })
                    },
                    onSelect: function(e) {
                        var a = e.id,
                            n = e.name;
                        t.update({
                            userId: a,
                            userName: n
                        })
                    }
                })))), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        return y(!1)
                    }
                }, w.a.t("common.close")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        var e = t.value,
                            a = e.name,
                            n = e.email,
                            r = e.userId;
                        if (!a.trim() && !n.trim() && !r) return Object($.c)({
                            title: d("common.alert.nosearchword"),
                            onConfirm: $.c.close
                        });
                        s()
                    }
                }, w.a.t("common.search")))))
            }
            Be.propTypes = {
                value: q.a.string.isRequired,
                onChange: q.a.func.isRequired,
                onSelect: q.a.func.isRequired,
                excludeIds: q.a.array,
                className: q.a.string,
                params: q.a.object,
                onlyCanReceiveEmail: q.a.bool
            }, He.propTypes = {
                searchForm: q.a.object.isRequired,
                onSubmit: q.a.func.isRequired,
                onSubmitDetail: q.a.func,
                onClose: q.a.func.isRequired,
                useDetailSearch: q.a.bool
            };
            var Ke = a(1737),
                Ve = a(2060),
                $e = a(84),
                ze = a(2254),
                We = a(2255);

            function Xe() {
                return (Xe = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a)({}).hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Ye(e, t, a, n, r, o, l) {
                try {
                    var c = e[o](l),
                        s = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(s) : Promise.resolve(s).then(n, r)
            }

            function Je(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ze(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Ze(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ze(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function Qe(e) {
                var t = e.orgUnitId,
                    a = e.onClose,
                    o = e.onChangeManager,
                    l = Object(K.c)(),
                    c = Je(Object(n.useState)(null), 2),
                    s = c[0],
                    i = c[1],
                    u = Je(Object(K.d)([t], {
                        method: "get",
                        url: "/contact/adminapi/v2/orgunits/".concat(t, "/members"),
                        params: Re.a,
                        default: {
                            results: []
                        }
                    }), 1),
                    m = Je(u[0], 1)[0];
                Object(n.useEffect)((function() {
                    var e = m.results.find((function(e) {
                        return e.manager
                    }));
                    if (e) return i(e.userId)
                }), [m]);
                var d = function() {
                        Object($.c)({
                            title: w.a.t("org.orginfo.appointhead.alert.confirmcancel"),
                            onCancel: $.c.close,
                            onConfirm: function() {
                                $.c.close(), a()
                            }
                        })
                    },
                    f = function() {
                        var e, n = (e = regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!s) {
                                            e.next = 5;
                                            break
                                        }
                                        return e.next = 3, l({
                                            method: "put",
                                            url: "/contact/adminapi/v1/orgunits/".concat(t, "/manager/").concat(s)
                                        });
                                    case 3:
                                        e.next = 7;
                                        break;
                                    case 5:
                                        return e.next = 7, l({
                                            method: "delete",
                                            url: "/contact/adminapi/v1/orgunits/".concat(t, "/manager")
                                        });
                                    case 7:
                                        Object(W.a)(w.a.t("org.orginfo.appointhead.toast.complete")), o(), a();
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                a = arguments;
                            return new Promise((function(n, r) {
                                var o = e.apply(t, a);

                                function l(e) {
                                    Ye(o, n, r, l, c, "next", e)
                                }

                                function c(e) {
                                    Ye(o, n, r, l, c, "throw", e)
                                }
                                l(void 0)
                            }))
                        });
                        return function() {
                            return n.apply(this, arguments)
                        }
                    }();
                return r.a.createElement(ae.a, null, r.a.createElement(te.a, {
                    className: "ly_common ly_page ly_member_select"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, w.a.t("org.orginfo.mmbr.btn.appointhead")), r.a.createElement("div", {
                    className: "btn_box full"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: d
                }, w.a.t("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: 0 === m.results.length,
                    onClick: f
                }, w.a.t("common.save"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "list_hd"
                }, r.a.createElement("span", null, w.a.t("form.general.recipient.opn.mmbr")), r.a.createElement("span", null, w.a.t("mmbr.mmbrinfo.opn.head"))), r.a.createElement("div", {
                    className: "list_cont"
                }, r.a.createElement("div", {
                    className: "member_list"
                }, m.results.map((function(e) {
                    return r.a.createElement(et, Xe({
                        key: e.userId,
                        selected: s === e.userId,
                        onSelect: i
                    }, e))
                }))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: d
                }, w.a.t("common.close"))))
            }

            function et(e) {
                var t = e.userId,
                    a = e.photoUrl,
                    n = e.name,
                    o = e.i18nName,
                    l = e.nickName,
                    c = e.accountId,
                    s = e.selected,
                    i = e.onSelect;
                return r.a.createElement("li", {
                    className: "has_thmb"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: a,
                    alt: ""
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name"
                }, n), o && r.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, o), l && r.a.createElement("span", {
                    className: "nick"
                }, "[", l, "]")), c && r.a.createElement("div", {
                    className: "txt"
                }, r.a.createElement("span", {
                    className: "email"
                }, c))), r.a.createElement("span", {
                    className: "slct"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "slct_member_".concat(t),
                    name: "slct_leader",
                    checked: s,
                    onClick: function() {
                        i(s ? null : t)
                    },
                    onChange: function() {}
                }), r.a.createElement("label", {
                    htmlFor: "slct_member_".concat(t)
                }, w.a.t("audit.mon.layer.form.selectmmbrs"))))
            }
            Qe.propTypes = {
                orgUnitId: q.a.number.isRequired,
                onClose: q.a.func.isRequired,
                onChangeManager: q.a.func.isRequired
            }, et.propTypes = {
                userId: q.a.number.isRequired,
                photoUrl: q.a.string,
                name: q.a.string.isRequired,
                i18nName: q.a.string,
                nickName: q.a.string,
                accountId: q.a.string,
                selected: q.a.bool.isRequired,
                onSelect: q.a.func.isRequired
            };
            var tt = a(1708),
                at = a(1963),
                nt = a(2256),
                rt = a(1732),
                ot = a(2257),
                lt = a(2258);

            function ct(e) {
                return (ct = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function st() {
                return (st = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a)({}).hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function it(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function ut(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? it(Object(a), !0).forEach((function(t) {
                        mt(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : it(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function mt(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ct(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != ct(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ct(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function dt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ft(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ft(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ft(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function bt(e) {
                var t = e.onClose,
                    a = e.orgUnitId,
                    o = e.description,
                    l = e.selectedMembers,
                    s = e.onChangeSelectedMembers,
                    i = e.onlyCanReceiveEmail,
                    u = void 0 !== i && i,
                    m = Object(d.a)(""),
                    f = dt(Object(n.useState)(l), 2),
                    b = f[0],
                    g = f[1],
                    p = Object(c.e)().data.domainId,
                    v = dt(Object(K.d)([], {
                        method: "get",
                        url: "/contact/adminapi/v1/levels"
                    }), 1),
                    E = dt(v[0], 1)[0],
                    h = Object(n.useMemo)((function() {
                        return E ? E.filter((function(e) {
                            return e.executive
                        })).map((function(e) {
                            return e.name
                        })) : []
                    }), [E]);
                return r.a.createElement(ae.a, null, r.a.createElement(te.a, {
                    className: "ly_common"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, w.a.t("audit.monitoring.drive.rule.designateUser")), r.a.createElement("p", {
                    className: "desc"
                }, o || w.a.t("org.advanced.mailinglist.appoint.desc")), r.a.createElement("div", {
                    className: "srch_member space"
                }, r.a.createElement("p", {
                    className: "caption",
                    dangerouslySetInnerHTML: {
                        __html: w.a.t("org.totalmmbr.desc", {
                            N: b.length
                        })
                    }
                }), r.a.createElement("div", {
                    className: "task"
                }, r.a.createElement(Be, {
                    placeholder: w.a.t("home.addboard.manager.plhd"),
                    value: m.value,
                    onChange: m.update,
                    onSelect: function(e) {
                        m.update(""), g((function(t) {
                            return t.concat(e)
                        }))
                    },
                    excludeIds: b.map((function(e) {
                        var t = e.id,
                            a = e.userId;
                        return t || a
                    })),
                    params: {
                        orgUnitId: a
                    },
                    onlyCanReceiveEmail: u
                })), r.a.createElement("ul", {
                    className: "member_list results"
                }, b.map((function(e) {
                    return r.a.createElement(Ce, st({
                        key: e.id || e.userId,
                        executive: h.includes(e.levelName),
                        onClickDelete: (t = e.id || e.userId, function() {
                            g((function(e) {
                                return e.filter((function(e) {
                                    return e.id !== t && e.userId !== t
                                }))
                            }))
                        })
                    }, e));
                    var t
                })), 0 === b.length && r.a.createElement("li", {
                    className: "empty"
                }, r.a.createElement("span", {
                    className: "title"
                }, w.a.t("org.advanced.mailinglist.designate.emptytxt"))))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: t
                }, w.a.t("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        s(b.map((function(e) {
                            return ut(ut({}, e), {}, {
                                domainId: p,
                                userId: e.id || e.userId
                            })
                        }))), t()
                    }
                }, w.a.t("common.save"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: t
                }, w.a.t("common.close"))))
            }
            bt.propTypes = {
                onClose: q.a.func.isRequired,
                orgUnitId: q.a.number,
                description: q.a.node,
                selectedMembers: q.a.array.isRequired,
                onChangeSelectedMembers: q.a.func.isRequired,
                onlyCanReceiveEmail: q.a.bool
            };
            var gt = Object(n.createContext)({
                    needsAlertEditBanner: !0
                }),
                pt = (gt.Provider, function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function l(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                }),
                vt = function(e) {
                    var t;
                    return null === (t = e.response) || void 0 === t ? void 0 : t.data.code
                },
                Et = function(e) {
                    switch (vt(e)) {
                        case "DUPLICATED":
                            return w.a.t("org.restoreorgdata.step2.grp.groupname.ertxt.inuse");
                        default:
                            return w.a.t("org.alert.error.unknown.tit")
                    }
                },
                ht = function(e) {
                    switch (vt(e)) {
                        case "DUPLICATED":
                            return w.a.t("mmbr.mmbrinfo.ertxt.id.inuse");
                        case "SIZE":
                            return w.a.t("grp.edit.alert.mailinglist.idrule");
                        case "START_CHAR":
                            return w.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule1");
                        case "LOWERCASE":
                            return w.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule2");
                        case "DOT":
                            return w.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule3");
                        case "DOMAIN":
                        case "INVALID":
                        case "SPECIAL_CHAR":
                            return w.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule4");
                        default:
                            return w.a.t("org.alert.error.unknown.tit")
                    }
                };

            function yt(e) {
                return (yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Nt(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != yt(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != yt(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == yt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function Ot(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _t(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? _t(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _t(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var kt = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, o) {
                    function l(e) {
                        try {
                            s(n.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        try {
                            s(n.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function s(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(l, c)
                    }
                    s((n = n.apply(e, t || [])).next())
                }))
            };

            function jt(e) {
                var t = "",
                    a = "";
                switch (e) {
                    case "calendar":
                        t = "grp.alert.caloff.tit", a = "grp.alert.caloff.desc";
                        break;
                    case "folder":
                        t = "grp.alert.driveoff.tit", a = "grp.alert.driveoff.desc";
                        break;
                    case "note":
                        t = "grp.alert.noteoff.tit", a = "grp.alert.noteoff.desc";
                        break;
                    case "message":
                        t = "grp.alert.msgoff.tit", a = "grp.alert.msgoff.desc"
                }
                return {
                    title: r.a.createElement(ee.a, {
                        i18nKey: t
                    }),
                    checks: r.a.createElement(ee.a, {
                        i18nKey: a
                    })
                }
            }
            var wt = p.a.GUIDE_DOCS_URL,
                Ut = {
                    photoUrl: Ue.c,
                    photoExistence: !1,
                    name: "",
                    description: "",
                    messageUse: !0,
                    noteUse: !0,
                    calendarUse: !0,
                    taskUse: !0,
                    folderUse: !0,
                    messageUsage: 0,
                    noteUsage: 0,
                    calendarUsage: 0,
                    taskUsage: 0,
                    folderUsage: 0,
                    email: "",
                    totalUsage: 0,
                    serviceManageEnable: !0,
                    serviceAlarm: !1,
                    display: !0,
                    receiveExternalMail: !1,
                    limitMembersToSendOut: !1,
                    membersToSendOut: [],
                    limitMembersToReceiveFrom: !1,
                    membersToReceiveFrom: [],
                    serviceUsage: [],
                    i18nName: [],
                    i18nNames: [],
                    onServices: ["MESSAGE"],
                    daysToCollaboSpaceExpiration: void 0
                },
                Ct = function(e) {
                    return 0 === e ? "0" : e.toFixed(2)
                };
            var St = function(e) {
                var t = e.onClose,
                    a = e.onNeedReloadOrgUnits,
                    l = e.onNeedReloadOrgUnitDetail,
                    s = void 0 === l ? C.a.noop : l,
                    u = e.hasSubOrgUnits,
                    m = void 0 !== u && u,
                    f = e.hasSuperOrgUnit,
                    b = void 0 !== f && f,
                    g = e.id,
                    E = Object(o.a)().t,
                    N = Object(i.b)().isBlocked,
                    j = Object($e.b)(),
                    w = Object(x.j)(),
                    U = function() {
                        var e = Object(o.a)().t,
                            t = Object(c.e)().data,
                            a = t.domain,
                            n = t.services.has("mail") ? e("org.mailinglist.lbl") : "ID";
                        return {
                            validateName: function(t) {
                                return pt(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                    return regeneratorRuntime.wrap((function(a) {
                                        for (;;) switch (a.prev = a.next) {
                                            case 0:
                                                if (t.trim()) {
                                                    a.next = 2;
                                                    break
                                                }
                                                return a.abrupt("return", e("org.orginfo.name.ertxt.none"));
                                            case 2:
                                                return a.abrupt("return", _.f.isValidOrgunitName(t).then((function() {
                                                    return ""
                                                })).catch((function() {
                                                    return e("org.editorg.unavailable")
                                                })));
                                            case 3:
                                            case "end":
                                                return a.stop()
                                        }
                                    }), a)
                                })))
                            },
                            validateEmail: function(t, r) {
                                return t.trim() ? t.includes("@") ? e("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule4") : _.f.isValidOrgunitEmail("".concat(t, "@").concat(a), r).then((function() {
                                    return ""
                                })).catch(ht) : e("org.alert.error.needlabel", {
                                    label: n
                                })
                            }
                        }
                    }(),
                    S = U.validateName,
                    R = U.validateEmail,
                    I = Ot(Object(n.useState)(!1), 2),
                    T = I[0],
                    A = I[1],
                    M = Ot(Object(n.useState)(!1), 2),
                    D = M[0],
                    F = M[1],
                    L = Object(c.e)().data,
                    P = L.domain,
                    G = L.gsaasProducts,
                    q = L.product,
                    H = L.services,
                    K = Object(k.a)().isFreePlan,
                    V = Object(lt.a)({
                        excludeMail: !0
                    }),
                    z = Object(d.a)(Ut),
                    Y = Ot(Object(n.useState)(), 2),
                    J = Y[0],
                    Z = Y[1],
                    Q = Ot(Object(n.useState)(), 2),
                    ne = Q[0],
                    re = Q[1],
                    oe = Ot(Object(h.d)({
                        name: "",
                        email: ""
                    }), 2),
                    le = oe[0],
                    ce = oe[1],
                    se = Ot(function(e) {
                        var t = Object(c.e)().data.multiLanguage,
                            a = Object(n.useMemo)((function() {
                                var e = t.useI18nLanguages,
                                    a = t.languages;
                                return e ? a : []
                            }), [t]),
                            r = Object(n.useMemo)((function() {
                                var t = {};
                                return a.forEach((function(a) {
                                    var n = e.find((function(e) {
                                        return e.language === a
                                    }));
                                    t[a] = (null == n ? void 0 : n.name) || ""
                                })), t
                            }), [a, e]),
                            o = Object(d.a)(r);
                        return Object(n.useEffect)((function() {
                            0 !== a.length && o.set(r)
                        }), [a, r]), [o, a]
                    }(z.value.i18nNames), 2),
                    ie = se[0],
                    ue = se[1],
                    me = Object(h.c)((function() {
                        return _.f.getDomainSyncConfigs()
                    })),
                    de = Object(n.useMemo)((function() {
                        return Math.min(89 - P.length, 64)
                    }), [P]),
                    fe = Object(n.useMemo)((function() {
                        return !K("orgUnitEditLayer") && (!!me && !(me.orgUnitSync && !me.orgUnitTeamUse))
                    }), [me, q, G]),
                    be = Object(n.useMemo)((function() {
                        return {
                            message: {
                                serviceName: E("common.service.message"),
                                serviceKey: "function"
                            },
                            note: {
                                serviceName: E("common.service.note"),
                                serviceKey: "note"
                            },
                            calendar: {
                                serviceName: E("org.orginfo.opn.cal"),
                                serviceKey: "cal"
                            },
                            task: {
                                serviceName: E("common.service.task"),
                                serviceKey: "task"
                            },
                            folder: {
                                serviceName: E("org.orginfo.opn.drive"),
                                serviceKey: "folder"
                            }
                        }
                    }), []),
                    ge = Object(n.useContext)(gt).needsAlertEditBanner,
                    pe = H.has("mail") ? E("org.mailinglist.lbl") : "ID",
                    ve = function() {
                        return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (t = V, !H.has("message")) {
                                            e.next = 4;
                                            break
                                        }
                                        return e.next = 4, _.f.getCollaboSpaceUsing().then((function(e) {
                                            Z(e), g || (t = {
                                                noteUse: e.note,
                                                taskUse: e.task,
                                                folderUse: e.folder,
                                                calendarUse: e.calendar
                                            })
                                        }));
                                    case 4:
                                        if (!g) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.abrupt("return", _.f.getOrgunit(g).then((function(e) {
                                            var t, a, n = e.data;
                                            z.update(Object.assign(Object.assign({}, n), {
                                                email: n.email.split("@")[0],
                                                photoUrl: n.photoExistence ? Object(x.k)(n.photoUrl) : Ue.c,
                                                limitMembersToSendOut: !!(null === (t = n.membersToSendOut) || void 0 === t ? void 0 : t.length),
                                                limitMembersToReceiveFrom: !!(null === (a = n.membersToReceiveFrom) || void 0 === a ? void 0 : a.length)
                                            }))
                                        })));
                                    case 6:
                                        return e.abrupt("return", _.f.getRandomEmail().then((function(e) {
                                            z.update(Object.assign(Object.assign(Object.assign({}, Ut), t), {
                                                email: e.split("@")[0]
                                            })), ie.reset()
                                        })));
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    Ee = function() {
                        return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return a = g ? {
                                            title: E("org.orginfo.alert.confirmcancel")
                                        } : {}, e.next = 3, Object(y.a)(a);
                                    case 3:
                                        t();
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    he = function(e) {
                        return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n, r, o, l, c, s, i, u, m, d;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.prev = 0, t.next = 3, S(z.value.name);
                                    case 3:
                                        if (!(l = t.sent)) {
                                            t.next = 7;
                                            break
                                        }
                                        throw ce({
                                            name: l
                                        }), new Error(l);
                                    case 7:
                                        return t.next = 9, R(z.value.email, g);
                                    case 9:
                                        if (!(c = t.sent)) {
                                            t.next = 13;
                                            break
                                        }
                                        throw ce({
                                            email: c
                                        }), new Error(c);
                                    case 13:
                                        if (delete(s = Object.assign(Object.assign(Object.assign({}, z.value), p.c ? {} : {
                                                folderUse: !1
                                            }), {
                                                name: z.value.name.trim(),
                                                description: z.value.description.trim(),
                                                email: "".concat(z.value.email.trim(), "@").concat(P),
                                                i18nNames: ue.map((function(e) {
                                                    return {
                                                        language: e,
                                                        name: ie.value[e].trim()
                                                    }
                                                }))
                                            })).photoUrl, delete s.thumbFile, !z.value.thumbFile) {
                                            t.next = 23;
                                            break
                                        }
                                        return i = Object(rt.a)(z.value.thumbFile), t.next = 20, _.f.setOrgunitPhoto(i);
                                    case 20:
                                        u = t.sent, m = u.data, s.photoPath = m;
                                    case 23:
                                        if (g) {
                                            t.next = 29;
                                            break
                                        }
                                        return t.next = 26, _.f.addOrgunit(s);
                                    case 26:
                                        Object(W.a)(E("org.orginfo.toast.added")), t.next = 32;
                                        break;
                                    case 29:
                                        return t.next = 31, _.f.setOrgunit(g, s);
                                    case 31:
                                        Object(W.a)(E("org.orginfo.toast.modified"));
                                    case 32:
                                        a(), e(), t.next = 49;
                                        break;
                                    case 36:
                                        if (t.prev = 36, t.t0 = t.catch(0), !!t.t0.isAxiosError) {
                                            t.next = 41;
                                            break
                                        }
                                        return t.abrupt("return", Object($.c)({
                                            type: "alert",
                                            title: t.t0.message,
                                            onConfirm: $.c.close
                                        }));
                                    case 41:
                                        d = null !== (o = null === (r = null === (n = t.t0.response) || void 0 === n ? void 0 : n.data) || void 0 === r ? void 0 : r.code) && void 0 !== o ? o : "", t.t1 = d, t.next = "EXCEEDED" === t.t1 ? 45 : "SPECIAL_CHAR" === t.t1 ? 47 : 49;
                                        break;
                                    case 45:
                                        return w.open(), t.abrupt("break", 49);
                                    case 47:
                                        return Object($.a)(E("org.editorg.unavailable")), t.abrupt("break", 49);
                                    case 49:
                                    case "end":
                                        return t.stop()
                                }
                            }), t, null, [
                                [0, 36]
                            ])
                        })))
                    },
                    ye = function(e) {
                        return function(t) {
                            return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                var n, o;
                                return regeneratorRuntime.wrap((function(a) {
                                    for (;;) switch (a.prev = a.next) {
                                        case 0:
                                            if (fe) {
                                                a.next = 2;
                                                break
                                            }
                                            return a.abrupt("return");
                                        case 2:
                                            if (n = t.currentTarget.checked, o = be[e].serviceName, "task" === e || n || !g) {
                                                a.next = 7;
                                                break
                                            }
                                            return a.next = 7, Object($.c)((function(t, a) {
                                                return Object.assign(Object.assign({
                                                    type: "alert"
                                                }, jt(e)), {
                                                    onCancel: a,
                                                    onConfirm: t
                                                })
                                            }));
                                        case 7:
                                            if (!J || J[e] || !n) {
                                                a.next = 10;
                                                break
                                            }
                                            return a.next = 10, Object($.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: E("org.functionoff.exception.alert.title", {
                                                        serviceName: o
                                                    }),
                                                    description: r.a.createElement(r.a.Fragment, null, r.a.createElement(ee.a, {
                                                        i18nKey: "org.functionoff.exception.alert.desc1",
                                                        values: {
                                                            serviceName: o
                                                        }
                                                    }), r.a.createElement("br", null), r.a.createElement($e.a, {
                                                        className: "link",
                                                        href: "/service/message/general"
                                                    }, E("grp.functionoff.exception.alert.desc2"))),
                                                    onCancel: t,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 10:
                                            z.update(Nt({}, "".concat(e, "Use"), n)), "message" !== e && !z.value.messageUse && n && z.update({
                                                messageUse: !0
                                            });
                                        case 12:
                                        case "end":
                                            return a.stop()
                                    }
                                }), a)
                            })))
                        }
                    };
                return Object(we.c)((function() {
                    return !g
                })), Object(n.useEffect)((function() {
                    v.a.show(), ve().then((function() {
                        return F(!0)
                    })).finally((function() {
                        return v.a.hide()
                    }))
                }), []), Object(n.useEffect)((function() {
                    ce({
                        name: ""
                    })
                }), [z.value.name]), Object(n.useEffect)((function() {
                    ce({
                        email: ""
                    })
                }), [z.value.email]), Object(n.useEffect)((function() {
                    ie.every((function(e, t) {
                        e || ce(Nt({}, t, ""))
                    }))
                }), [ie.value]), Object(n.useEffect)((function() {
                    z.value.limitMembersToSendOut || z.update({
                        membersToSendOut: []
                    })
                }), [z.value.limitMembersToSendOut]), Object(n.useEffect)((function() {
                    z.value.limitMembersToReceiveFrom || z.update({
                        membersToReceiveFrom: []
                    })
                }), [z.value.limitMembersToReceiveFrom]), Object(n.useEffect)((function() {
                    z.value.messageUse || z.update({
                        noteUse: !1,
                        calendarUse: !1,
                        taskUse: !1,
                        folderUse: !1
                    })
                }), [z.value.messageUse]), D && me ? r.a.createElement(ae.a, null, ne && r.a.createElement(bt, Object.assign({
                    onClose: function() {
                        return re(void 0)
                    }
                }, ne)), r.a.createElement(te.a, {
                    className: "ly_common ly_page ly_member_add"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, E(g ? "org.editorg.lyrtit" : "home.addboard.exception.org.btn.add")), ge && r.a.createElement("div", {
                    className: "ribbon undelible mobile_only"
                }, r.a.createElement("p", {
                    className: "msg"
                }, E("mmbr.modify.banner"))), r.a.createElement("div", {
                    className: "btn_box full"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: Ee
                }, E("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        he((function() {
                            return t({
                                localPhotoUrl: z.value.photoUrl
                            })
                        }))
                    }
                }, E(g ? "common.save" : "common.add")), !g && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_text",
                    onClick: function() {
                        he((function() {
                            return ve()
                        }))
                    }
                }, E("mmbr.addcomplete.btn.saveaddmore"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("p", {
                    className: "noti"
                }, r.a.createElement("em", {
                    className: "emp"
                }, E("org.noti.requireditem.lbl"))), r.a.createElement("div", {
                    className: O()("fm_members", "team_box", {
                        minimize: !T
                    })
                }, r.a.createElement("div", {
                    className: "member"
                }, r.a.createElement(at.a, {
                    src: z.value.photoExistence ? z.value.photoUrl : Ue.c,
                    fileExist: z.value.photoExistence || !1,
                    onChangeThumbFile: function(e) {
                        return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var a, n, r;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, Object(rt.b)(e);
                                    case 2:
                                        a = t.sent, n = a.byte, r = a.localUrl, n > 10485760 ? Object($.c)({
                                            title: E("mmbr.dash.alert.cantupload.tit"),
                                            description: E("mmbr.dash.alert.cantupload.size", {
                                                maxFileSize: "10MB"
                                            }),
                                            onConfirm: $.c.close
                                        }) : z.update({
                                            thumbFile: e,
                                            photoUrl: r,
                                            photoExistence: !0
                                        });
                                    case 5:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    onDeleteThumbFile: function() {
                        z.update({
                            thumbFile: null,
                            photoUrl: Ue.c,
                            photoExistence: !1
                        })
                    }
                }), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("p", {
                    className: "txt"
                }, r.a.createElement("span", {
                    dangerouslySetInnerHTML: {
                        __html: E("org.requireditem.orgname.lbl")
                    }
                })), r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: O()("lw_input", {
                        invalid: le.name
                    }),
                    placeholder: E("audit.log.admin.detail.group.groupName"),
                    value: z.value.name,
                    disabled: me.orgUnitSync || N("orgunit.modify.name"),
                    onChange: function(e) {
                        var t = e.currentTarget;
                        z.update({
                            name: t.value.slice(0, 100)
                        })
                    },
                    onBlur: function() {
                        return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, S(z.value.name);
                                    case 2:
                                        (t = e.sent) && ce({
                                            name: t
                                        });
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                })), le.name && r.a.createElement("p", {
                    className: "msg_alert"
                }, r.a.createElement("em", null, le.name)), ue.length > 0 && r.a.createElement("p", {
                    className: "txt"
                }, r.a.createElement("span", null, E("companyinfo.lbl.multilanguage"))), ue.map((function(e) {
                    return r.a.createElement(n.Fragment, {
                        key: e
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: O()("lw_input", {
                            invalid: le[e]
                        }),
                        placeholder: Ue.g.fromLocale(e),
                        value: ie.value[e] || "",
                        disabled: me.orgUnitSync,
                        maxLength: 100,
                        onChange: ie.handleChange[e]
                    })), le[e] && r.a.createElement("p", {
                        className: "msg_alert"
                    }, r.a.createElement("em", null, le[e])))
                })))), r.a.createElement("div", {
                    className: "body"
                }, r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, E("common.desc")), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: E("common.desc"),
                    value: z.value.description,
                    disabled: me.orgUnitSync,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        z.update({
                            description: t.value.slice(0, 160)
                        })
                    }
                }))), H.has("message") && r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd has_txt"
                }, E("message.general.msgfunction.lbl"), r.a.createElement(X.d, {
                    useCloseButton: !0
                }, r.a.createElement("p", {
                    className: "msg"
                }, E("mmbr.org.layer.tooltip")), r.a.createElement(B.b, {
                    onClick: function() {
                        var e = "".concat(wt, "/adm-mbrorg-ft");
                        j.open(e)
                    }
                }, E("common.viewdetails"))), K("orgUnitEditLayer") && r.a.createElement(tt.b, null)), r.a.createElement("div", {
                    className: O()("box fm_func", {
                        disabled: !fe
                    })
                }, r.a.createElement("div", {
                    className: "func"
                }, r.a.createElement("span", {
                    className: "label"
                }, E("common.service.message"), " (", r.a.createElement("span", {
                    className: "num"
                }, Ct(z.value.messageUsage)), "GB)", J && !J.message && r.a.createElement(ot.a, {
                    isUse: z.value.messageUse
                })), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "func_msg",
                    checked: z.value.messageUse,
                    onChange: ye("message")
                }), r.a.createElement("label", {
                    htmlFor: "func_msg"
                }, "toggle button")), r.a.createElement("div", {
                    className: "func"
                }, r.a.createElement("span", {
                    className: "label"
                }, r.a.createElement("i", null, E("org.restoreorgdata.subfunc.lbl")), E("common.service.note"), " (", r.a.createElement("span", {
                    className: "num"
                }, Ct(z.value.noteUsage)), "GB)", J && !J.note && r.a.createElement(ot.a, {
                    isUse: z.value.noteUse
                })), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "func_note",
                    checked: z.value.noteUse,
                    onChange: ye("note")
                }), r.a.createElement("label", {
                    htmlFor: "func_note"
                }, "toggle button")), r.a.createElement("div", {
                    className: "func"
                }, r.a.createElement("span", {
                    className: "label"
                }, r.a.createElement("i", null, E("org.restoreorgdata.subfunc.lbl")), E("org.orginfo.opn.cal"), " (", r.a.createElement("span", {
                    className: "num"
                }, Ct(z.value.calendarUsage)), "GB)", J && !J.calendar && r.a.createElement(ot.a, {
                    isUse: z.value.calendarUse
                })), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "func_calendar",
                    checked: z.value.calendarUse,
                    onChange: ye("calendar")
                }), r.a.createElement("label", {
                    htmlFor: "func_calendar"
                }, "toggle button")), r.a.createElement("div", {
                    className: "func"
                }, r.a.createElement("span", {
                    className: "label"
                }, r.a.createElement("i", null, E("org.restoreorgdata.subfunc.lbl")), E("common.service.task"), " (", r.a.createElement("span", {
                    className: "num"
                }, Ct(z.value.taskUsage)), "GB)", J && !J.task && r.a.createElement(ot.a, {
                    isUse: z.value.taskUse
                })), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "func_task",
                    checked: z.value.taskUse,
                    onChange: ye("task")
                }), r.a.createElement("label", {
                    htmlFor: "func_task"
                }, "toggle button")), p.c && r.a.createElement("div", {
                    className: "func"
                }, r.a.createElement("span", {
                    className: "label"
                }, r.a.createElement("i", null, E("org.restoreorgdata.subfunc.lbl")), E("org.orginfo.opn.drive"), " (", r.a.createElement("span", {
                    className: "num"
                }, Ct(z.value.folderUsage)), "GB)", J && !J.folder && r.a.createElement(ot.a, {
                    isUse: z.value.folderUse
                })), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "func_folder",
                    checked: z.value.folderUse,
                    onChange: ye("folder")
                }), r.a.createElement("label", {
                    htmlFor: "func_folder"
                }, "toggle button"))), r.a.createElement("div", {
                    className: "subtotal"
                }, r.a.createElement("span", {
                    className: "total",
                    dangerouslySetInnerHTML: {
                        __html: "".concat(E("org.lbl.storage.inuse.total", {
                            N: '<em class="cnt">'.concat(Ct(z.value.totalUsage), "</em>")
                        })).concat(void 0 !== z.value.daysToCollaboSpaceExpiration ? ' <span class="red">('.concat(E("common.delete.after.days", {
                            N: z.value.daysToCollaboSpaceExpiration
                        }), ")</span>") : "")
                    }
                }), r.a.createElement("span", {
                    className: "action"
                }, r.a.createElement("button", {
                    type: "button",
                    disabled: !g,
                    onClick: function() {
                        nt.a.open({
                            note: {
                                usage: z.value.noteUsage,
                                isCollaboSpace: z.value.onServices.includes("NOTE"),
                                deletable: z.value.deletableServices.includes("NOTE")
                            },
                            folder: {
                                usage: z.value.folderUsage,
                                isCollaboSpace: z.value.onServices.includes("FOLDER"),
                                deletable: z.value.deletableServices.includes("FOLDER")
                            },
                            calendar: {
                                usage: z.value.calendarUsage,
                                isCollaboSpace: z.value.onServices.includes("CALENDAR"),
                                deletable: z.value.deletableServices.includes("CALENDAR")
                            },
                            onClickDelete: function(e) {
                                return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var a;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, _.f.deleteOrgCollaboSapces({
                                                    id: g,
                                                    service: [e]
                                                });
                                            case 2:
                                                a = "calendarUsage", "FOLDER" === e ? a = "folderUsage" : "NOTE" === e && (a = "noteUsage"), z.update(Nt({}, a, 0));
                                            case 5:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            },
                            onClickClose: function() {
                                nt.a.close(), s()
                            }
                        })
                    }
                }, E("common.deldata.btn"))))), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement("em", {
                    className: "emp"
                }, E("mmbr.mmbrinfo.required")), pe), r.a.createElement("div", {
                    className: "box fm_func"
                }, r.a.createElement("div", {
                    className: "func"
                }, r.a.createElement("input", {
                    type: "text",
                    className: O()("lw_input", "w_limit", {
                        invalid: le.email
                    }),
                    placeholder: "ID",
                    value: z.value.email,
                    disabled: me.orgUnitSync,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        z.update({
                            email: t.value.slice(0, de)
                        })
                    },
                    onBlur: function() {
                        return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, R(z.value.email, g);
                                    case 2:
                                        (t = e.sent) && ce({
                                            email: t
                                        });
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }), r.a.createElement("strong", {
                    className: "domain"
                }, "@", P), le.email && r.a.createElement("p", {
                    className: "msg_alert"
                }, r.a.createElement("em", null, le.email)))))), r.a.createElement("button", {
                    type: "button",
                    className: O()("opt_toggle", {
                        fold: !T
                    }),
                    onClick: function() {
                        return A((function(e) {
                            return !e
                        }))
                    }
                }, E("common.advanced")), r.a.createElement("ul", {
                    className: "func_box minor"
                }, H.has("message") && r.a.createElement("li", {
                    className: O()("func", {
                        disabled: me.orgUnitSync
                    })
                }, r.a.createElement("i", {
                    className: "hd"
                }, E("org.advanced.orgheadauth.lbl")), r.a.createElement("p", null, E("org.advanced.orgheadauth.desc")), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "team_func1",
                    checked: z.value.serviceManageEnable,
                    disabled: me.orgUnitSync,
                    onChange: z.handleChange.serviceManageEnable
                }), r.a.createElement("label", {
                    htmlFor: "team_func1"
                }, "toggle button")), r.a.createElement("li", {
                    className: O()("func", {
                        disabled: me.orgUnitSync
                    })
                }, r.a.createElement("i", {
                    className: "hd"
                }, E("org.advanced.notifymmbr.lbl")), r.a.createElement("p", null, E("org.advanced.notifymmbr.desc")), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "team_func2",
                    checked: z.value.serviceAlarm,
                    disabled: me.orgUnitSync,
                    onChange: z.handleChange.serviceAlarm
                }), r.a.createElement("label", {
                    htmlFor: "team_func2"
                }, "toggle button")), r.a.createElement("li", {
                    className: O()("func", {
                        disabled: me.orgUnitSync
                    })
                }, r.a.createElement("i", {
                    className: "hd"
                }, E("audit.log.admin.detail.mmbr_security.orgUnitDisplay")), r.a.createElement("p", null, E("org.advanced.public.desc")), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "team_func3",
                    checked: z.value.display,
                    disabled: me.orgUnitSync,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        return kt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!(a = t.checked) || !b) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.next = 4, Object($.c)((function(e, t) {
                                            return {
                                                title: E("org.alert.change.openorg.tit"),
                                                description: E("org.alert.change.openorg.desc"),
                                                onCancel: t,
                                                onConfirm: e
                                            }
                                        }));
                                    case 4:
                                        e.next = 9;
                                        break;
                                    case 6:
                                        if (a || !m) {
                                            e.next = 9;
                                            break
                                        }
                                        return e.next = 9, Object($.c)((function(e, t) {
                                            return {
                                                title: E("org.orginfo.alert.public.off.tit"),
                                                description: E("org.orginfo.alert.public.off.desc"),
                                                onCancel: t,
                                                onConfirm: e
                                            }
                                        }));
                                    case 9:
                                        z.update({
                                            display: a
                                        });
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }), r.a.createElement("label", {
                    htmlFor: "team_func3"
                }, "toggle button")), H.has("mail") && r.a.createElement("li", {
                    className: "func"
                }, r.a.createElement("i", {
                    className: O()("hd", {
                        disabled: me.orgUnitSync
                    })
                }, E("org.advanced.setting.maillinglist")), r.a.createElement("div", {
                    className: O()("sub", {
                        disabled: me.orgUnitSync
                    })
                }, r.a.createElement("p", null, E("org.advanced.mailinglist.desc1")), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "team_func4",
                    checked: !z.value.receiveExternalMail,
                    disabled: me.orgUnitSync,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        z.update({
                            receiveExternalMail: !t.checked
                        })
                    }
                }), r.a.createElement("label", {
                    htmlFor: "team_func4"
                }, "toggle button")), g && r.a.createElement("div", {
                    className: O()("sub", {
                        disabled: me.orgUnitSync && !me.orgUnitTeamUse
                    })
                }, r.a.createElement("p", null, r.a.createElement(ee.a, {
                    i18nKey: "org.advanced.limitmmbr.desc"
                }), " ", r.a.createElement(B.b, {
                    className: O()("link", {
                        disabled: !z.value.limitMembersToSendOut || me.orgUnitSync && !me.orgUnitTeamUse
                    }),
                    onClick: function() {
                        z.value.limitMembersToSendOut && me && (!me.orgUnitSync || me.orgUnitTeamUse) && re({
                            description: E("org.advanced.mailinglist.appoint.desc2"),
                            selectedMembers: z.value.membersToSendOut,
                            onChangeSelectedMembers: function(e) {
                                z.update({
                                    membersToSendOut: e
                                })
                            },
                            orgUnitId: g,
                            onlyCanReceiveEmail: !0
                        })
                    }
                }, z.value.limitMembersToSendOut ? E("grp.edit.advanced.mailinglist.limitmmbr.btn", {
                    n: z.value.membersToSendOut.length
                }) : E("grp.edit.advanced.mailinglist.limitmmbr.btn2"))), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "team_func6",
                    checked: z.value.limitMembersToSendOut,
                    disabled: me.orgUnitSync && !me.orgUnitTeamUse,
                    onChange: z.handleChange.limitMembersToSendOut
                }), r.a.createElement("label", {
                    htmlFor: "team_func6"
                }, "toggle button")), r.a.createElement("div", {
                    className: O()("sub", {
                        disabled: me.orgUnitSync
                    })
                }, r.a.createElement("p", null, E("org.advanced.mailinglist.desc.limitmmbr"), " ", r.a.createElement(B.b, {
                    className: O()("link", {
                        disabled: !z.value.limitMembersToReceiveFrom || me.orgUnitSync
                    }),
                    onClick: function() {
                        z.value.limitMembersToReceiveFrom && me && !me.orgUnitSync && re({
                            description: E("org.advanced.mailinglist.appoint.desc"),
                            selectedMembers: z.value.membersToReceiveFrom,
                            onChangeSelectedMembers: function(e) {
                                z.update({
                                    membersToReceiveFrom: e
                                })
                            }
                        })
                    }
                }, z.value.limitMembersToReceiveFrom ? E("grp.edit.advanced.mailinglist.limitmmbr.btn", {
                    n: z.value.membersToReceiveFrom.length
                }) : E("grp.edit.advanced.mailinglist.limitmmbr.btn2"))), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "team_func7",
                    checked: z.value.limitMembersToReceiveFrom,
                    disabled: me.orgUnitSync,
                    onChange: z.handleChange.limitMembersToReceiveFrom
                }), r.a.createElement("label", {
                    htmlFor: "team_func7"
                }, "toggle button")))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: Ee
                }, E("common.close")))) : null
            };

            function xt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Rt(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Rt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Rt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var It, Tt = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function l(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                },
                At = p.a.MAIL_URL;
            ! function(e) {
                e.ORG_UNIT_INFO = "ORG_UNIT_INFO", e.MEMBERS = "MEMBERS"
            }(It || (It = {}));
            var Mt = function(e) {
                    var t, a, l = e.id,
                        s = e.hasSubOrgUnits,
                        u = e.hasSuperOrgUnit,
                        m = e.onClose,
                        d = e.onDeleteOrgUnit,
                        f = e.onNeedReloadOrgUnits,
                        b = e.initialTab,
                        g = void 0 === b ? It.ORG_UNIT_INFO : b,
                        v = Object(o.a)().t,
                        E = Object(i.b)().isBlocked,
                        y = Object($e.b)(),
                        N = Object(J.a)().deleteOrgUnits;
                    Object(we.c)();
                    var O = xt(Object(n.useState)(), 2),
                        k = O[0],
                        j = O[1],
                        w = xt(Object(n.useState)(null), 2),
                        U = w[0],
                        C = w[1],
                        S = Object(c.e)().data,
                        R = S.services,
                        I = S.domainSyncConfig,
                        T = S.domainId,
                        A = (null === (t = Object(c.e)().data["WORKS-serviceAuth"]) || void 0 === t ? void 0 : t.split(",")) || [],
                        M = xt(Object(n.useState)(), 2),
                        D = M[0],
                        F = M[1],
                        L = Object(h.c)((function() {
                            return Tt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!p.c) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 3, Ke.a.getTeamGroupResource(l);
                                        case 3:
                                            return t = e.sent, e.abrupt("return", t.useLink);
                                        case 5:
                                            return e.abrupt("return", !1);
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        })),
                        P = xt(Object(n.useState)(g), 2),
                        G = P[0],
                        q = P[1],
                        H = xt(Object(n.useState)([]), 2),
                        K = H[0],
                        z = H[1],
                        W = xt(Object(n.useState)(!1), 2),
                        X = W[0],
                        Y = W[1],
                        Z = Object(h.c)((function() {
                            return Ve.a.getHistoryMode(l)
                        })),
                        ne = Object(h.c)((function() {
                            return _.f.getCollaboSpaceUsing()
                        }), []);
                    Object(n.useEffect)((function() {
                        re(), oe()
                    }), []);
                    var re = function() {
                            return Tt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, _.f.getOrgunit(l);
                                        case 2:
                                            t = e.sent, a = t.data, F(Object.assign(Object.assign({}, a), {
                                                photoUrl: a.photoExistence ? Object(x.k)(a.photoUrl) : Ue.c
                                            }));
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        oe = function() {
                            return Tt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a, n, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, _.f.getAllOrgunitMembers(l);
                                        case 2:
                                            if (t = e.sent, a = t.results, !((n = a.findIndex((function(e) {
                                                    return e.manager
                                                }))) < 0)) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.abrupt("return", z(a));
                                        case 7:
                                            r = a[n], a.splice(n, 1), a.unshift(r), z(a);
                                        case 11:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        le = function() {
                            setTimeout((function() {
                                oe()
                            }), 500)
                        },
                        se = function(e) {
                            return function() {
                                String(e.domainId) === T && ie.open({
                                    id: e.userId,
                                    onDelete: le,
                                    onCancelDelete: le
                                })
                            }
                        },
                        ie = Object(V.e)((function() {
                            return r.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: ie.close
                            }, v("common.close"))
                        }));
                    return D ? r.a.createElement(ae.a, null, U && r.a.createElement(St, Object.assign({
                        onClose: function(e) {
                            j(null == e ? void 0 : e.localPhotoUrl), C(null), f()
                        },
                        onNeedReloadOrgUnits: function() {
                            f(), re()
                        },
                        onNeedReloadOrgUnitDetail: function() {
                            re()
                        }
                    }, U)), X && r.a.createElement(Qe, {
                        orgUnitId: l,
                        onClose: function() {
                            return Y(!1)
                        },
                        onChangeManager: function() {
                            f(), oe()
                        }
                    }), r.a.createElement(te.a, {
                        className: "ly_common ly_page ly_member_detail"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, v("org.orginfo.lyrtit")), r.a.createElement("div", {
                        className: "btn_box full"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            C({
                                id: l,
                                hasSubOrgUnits: s,
                                hasSuperOrgUnit: u
                            })
                        }
                    }, v("common.modify")), !E("user.modify.organization") && r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_text",
                        disabled: 0 === K.length || I.userSync,
                        onClick: function() {
                            I.userSync || Y(!0)
                        }
                    }, v("org.orginfo.mmbr.btn.appointhead"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "member main"
                    }, r.a.createElement("div", {
                        className: "thumb"
                    }, r.a.createElement("span", {
                        className: "thmb_area"
                    }, r.a.createElement("img", {
                        src: null != k ? k : D.photoUrl,
                        alt: ""
                    }))), r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("h4", {
                        className: "name"
                    }, D.name), !D.display && r.a.createElement("i", {
                        className: "ico_private"
                    }, v("org.noauth.opn")), !D.serviceAlarm && r.a.createElement("i", {
                        className: "ico_pushoff"
                    }, v("org.noalert.opn"))), r.a.createElement("p", {
                        className: "caption"
                    }, D.description), !E("orgunit.delete") && r.a.createElement("button", {
                        type: "button",
                        disabled: I.userSync,
                        onClick: function() {
                            return Tt(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (D) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            N([l], {
                                                hasSubOrgUnits: s,
                                                onDelete: function() {
                                                    Object($.c)({
                                                        type: "confirm",
                                                        title: v("mmbr.alert.confirmdelete.tit"),
                                                        onConfirm: function() {
                                                            $.c.close(), d()
                                                        }
                                                    })
                                                }
                                            });
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, r.a.createElement("em", null, v("mmbr.org.more.deleteorg"))))), G === It.ORG_UNIT_INFO && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "tab_menu"
                    }, r.a.createElement("span", {
                        className: "menu selected"
                    }, r.a.createElement("strong", {
                        className: "txt"
                    }, v("org.orginfo.lyrtit"))), r.a.createElement("span", {
                        className: "menu"
                    }, r.a.createElement(B.b, {
                        className: "txt",
                        onClick: function() {
                            return q(It.MEMBERS)
                        }
                    }, v("org.restoreorgdata.step2.grp.mmbr.lbl"), " (", K.length, ")"))), r.a.createElement("div", {
                        className: "tab_cont"
                    }, r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, v("companyinfo.multilanguage.applyinfo.opn.org")), r.a.createElement("p", null, r.a.createElement("strong", null, D.name)), null === (a = D.i18nNames) || void 0 === a ? void 0 : a.map((function(e) {
                        var t = e.language,
                            a = e.name;
                        return r.a.createElement("p", {
                            key: t,
                            className: "has_tit"
                        }, r.a.createElement("span", {
                            className: "s_tit"
                        }, Ue.g.fromLocale(t)), r.a.createElement("span", {
                            className: "txt"
                        }, a))
                    }))), D.description && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, v("common.desc")), r.a.createElement("p", null, D.description)), R.has("message") && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, v("message.general.msgfunction.lbl"), " ", r.a.createElement(ee.a, {
                        i18nKey: "grp.info.lbl.functiontotal",
                        values: {
                            n: Object(Q.e)(D.totalUsage)
                        },
                        components: [r.a.createElement("em", {
                            key: "0",
                            className: "point"
                        })]
                    }), " ", void 0 !== D.daysToCollaboSpaceExpiration && r.a.createElement("span", {
                        className: "red"
                    }, "(", v("common.delete.after.days", {
                        N: D.daysToCollaboSpaceExpiration
                    }), ")")), r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, v("common.service.message")), r.a.createElement("span", {
                        className: "txt"
                    }, D.messageUse ? v("message.general.showstatus.opn.use") : v("message.general.showstatus.opn.notuse"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(D.messageUsage)), " ", "GB)"), ne && !ne.message && D.messageUse && r.a.createElement(We.a, null)), r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, v("common.service.note")), r.a.createElement("span", {
                        className: "txt"
                    }, D.noteUse ? v("message.general.showstatus.opn.use") : v("message.general.showstatus.opn.notuse"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(D.noteUsage)), " ", "GB)"), ne && !ne.note && D.noteUse && r.a.createElement(We.a, null)), r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, v("org.orginfo.opn.cal")), r.a.createElement("span", {
                        className: "txt"
                    }, D.calendarUse ? v("message.general.showstatus.opn.use") : v("message.general.showstatus.opn.notuse"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(D.calendarUsage)), " ", "GB)"), ne && !ne.calendar && D.calendarUse && r.a.createElement(We.a, null)), r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, v("org.orginfo.opn.task")), r.a.createElement("span", {
                        className: "txt"
                    }, D.taskUse ? v("message.general.showstatus.opn.use") : v("message.general.showstatus.opn.notuse"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(D.taskUsage)), " ", "GB)"), ne && !ne.task && D.taskUse && r.a.createElement(We.a, null)), p.c && r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, v("teamgroup.folder.header")), r.a.createElement("span", {
                        className: "txt"
                    }, D.folderUse ? v("message.general.showstatus.opn.use") : v("message.general.showstatus.opn.notuse"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(D.folderUsage)), " ", "GB)"), ne && !ne.folder && D.folderUse && r.a.createElement(We.a, null))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, R.has("mail") ? v("org.mailinglist.lbl") : v("common.id")), r.a.createElement("p", null, r.a.createElement("i", {
                        className: "ico_email"
                    }, "email"), r.a.createElement(B.b, {
                        href: Object(ze.a)("mail/write?version=8&to=".concat(D.email)),
                        onClick: function() {
                            if (D && !ce.isMobile) return A.includes("mail_web") ? void y.open("".concat(At, "/write/popup?to=").concat(encodeURIComponent(D.email)), "mail", "width=1024,height=900,resizable=yes,status=no,menubar=no") : y.open("mailto:".concat(D.email))
                        }
                    }, D.email))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, v("drive.general.versionhistory.btn.set")), r.a.createElement("div", {
                        className: "txt"
                    }, R.has("message") && r.a.createElement("p", null, D.serviceManageEnable ? v("org.orginfo.status.orgheadauth.on") : v("org.orginfo.status.orgheadauth.off")), D.serviceAlarm ? r.a.createElement("p", null, v("org.orginfo.status.notifymmbr.on")) : r.a.createElement("p", null, v("org.orginfo.status.notifymmbr.off")), D.display ? r.a.createElement("p", null, v("org.orginfo.status.public.on")) : r.a.createElement("p", null, v("org.orginfo.status.public.off")), R.has("message") && r.a.createElement("p", {
                        className: "point"
                    }, 1 === (null == Z ? void 0 : Z.data.historyMode) ? v("org.orginfo.status.chathistory.on") : v("org.orginfo.status.chathistory.off")), R.has("message") && p.c && r.a.createElement("p", {
                        className: "point"
                    }, v(L ? "org.orginfo.status.drivelinkshare.on" : "org.orginfo.status.drivelinkshare.off")))))), G === It.MEMBERS && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "tab_menu"
                    }, r.a.createElement("span", {
                        className: "menu"
                    }, r.a.createElement(B.b, {
                        className: "txt",
                        onClick: function() {
                            return q(It.ORG_UNIT_INFO)
                        }
                    }, v("org.orginfo.lyrtit"))), r.a.createElement("span", {
                        className: "menu selected"
                    }, r.a.createElement("strong", {
                        className: "txt"
                    }, v("org.restoreorgdata.step2.grp.mmbr.lbl"), " (", K.length, ")"))), r.a.createElement("div", {
                        className: "tab_cont"
                    }, r.a.createElement("div", {
                        className: "member_list"
                    }, 0 === K.length && r.a.createElement("ul", null, r.a.createElement("li", {
                        className: "empty"
                    }, r.a.createElement("span", {
                        className: "title"
                    }, v("org.orginfo.mmbr.emptytxt")))), K.map((function(e) {
                        return r.a.createElement(Dt, Object.assign({
                            key: e.userId
                        }, e, {
                            onClick: se(e)
                        }))
                    })))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: m
                    }, v("common.close")))) : null
                },
                Dt = function(e) {
                    var t = e.photoUrl,
                        a = e.photoExistence,
                        n = void 0 !== a && a,
                        l = e.name,
                        c = e.nickName,
                        s = e.i18nName,
                        i = e.accountId,
                        u = e.manager,
                        m = e.deleted,
                        d = e.onClick,
                        f = Object(o.a)().t;
                    return r.a.createElement("li", {
                        className: O()("has_thmb", {
                            removed: m
                        }),
                        onClick: d
                    }, r.a.createElement("div", {
                        className: "thumb"
                    }, r.a.createElement("span", {
                        className: "thmb_area"
                    }, r.a.createElement("img", {
                        src: n ? t : Ue.d,
                        alt: ""
                    }))), r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("strong", {
                        className: "name"
                    }, l), m && r.a.createElement("span", {
                        className: "label_remove"
                    }, "(", r.a.createElement(ee.a, {
                        i18nKey: "common.mmbr.remove"
                    }), ")"), s && r.a.createElement("span", {
                        lang: "en",
                        className: "lang"
                    }, s), c && r.a.createElement("span", {
                        className: "nick"
                    }, "[", c, "]")), r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("span", {
                        className: "email"
                    }, i))), u && r.a.createElement("span", {
                        className: "master"
                    }, f("mmbr.mmbrinfo.opn.head")))
                };

            function Ft(e) {
                return (Ft = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Lt(e) {
                return function(e) {
                    if (Array.isArray(e)) return zt(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || $t(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pt() {
                return (Pt = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var a = arguments[t];
                        for (var n in a)({}).hasOwnProperty.call(a, n) && (e[n] = a[n])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Bt(e, t, a, n, r, o, l) {
                try {
                    var c = e[o](l),
                        s = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(s) : Promise.resolve(s).then(n, r)
            }

            function Gt(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var o = e.apply(t, a);

                        function l(e) {
                            Bt(o, n, r, l, c, "next", e)
                        }

                        function c(e) {
                            Bt(o, n, r, l, c, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function qt(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function Ht(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? qt(Object(a), !0).forEach((function(t) {
                        Kt(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : qt(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function Kt(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ft(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != Ft(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ft(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function Vt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || $t(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $t(e, t) {
                if (e) {
                    if ("string" == typeof e) return zt(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? zt(e, t) : void 0
                }
            }

            function zt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Wt = {
                DEFAULT: "DEAFULT",
                SEARCH: "SEARCH",
                SELECT: "SELECT",
                MOVE: "MOVE"
            };

            function Xt(e) {
                var t = e.gridMode,
                    a = e.orgUnits,
                    l = e.orgUnitChanged,
                    u = e.totalUsage,
                    m = e.totalCount,
                    d = e.searchForm,
                    f = e.searchResultOrgUnits,
                    b = e.onSubmit,
                    g = e.onSubmitDetail,
                    v = e.onNeedReloadOrgUnits,
                    h = e.onNeedResetOrgUnits,
                    N = e.onChangeGridMode,
                    j = e.onChangeOrgUnits,
                    w = Object(o.a)().t,
                    U = Object(c.e)().data,
                    C = U.services,
                    S = U.domainSyncConfig,
                    R = U.domainId,
                    I = U.gsaasProducts,
                    T = Object(c.e)().ui.view,
                    A = Object(s.f)(),
                    M = Object(i.b)().isBlocked,
                    D = Object(k.a)().isFreePlan,
                    F = Object(J.a)().deleteOrgUnits,
                    L = Object(K.c)(),
                    P = Object(n.useMemo)((function() {
                        return d.some((function(e) {
                            return e
                        })) && [Wt.DEFAULT, Wt.SELECT].includes(t)
                    }), [d, t]),
                    G = Vt(Object(n.useState)({}), 2),
                    q = G[0],
                    ee = G[1],
                    te = Object(n.useMemo)((function() {
                        function e(t) {
                            var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
                            return t.reduce((function(t, n) {
                                var r = t.concat(Ht(Ht({}, n), {}, {
                                    depth: a
                                }));
                                if (q[n.id]) {
                                    var o = e(n.subOrgUnits, a + 1);
                                    return r.concat(o)
                                }
                                return r
                            }), [])
                        }
                        return e(P ? f : a)
                    }), [q, a, P, f]),
                    ae = p.e || I.has([E.e.CORE, E.e.WORKS]),
                    ne = Object(n.useCallback)((function(e) {
                        return !(function e(t) {
                            var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                            return t && 0 !== t.length ? Math.max.apply(Math, Lt(t.map((function(t) {
                                return e(t.subOrgUnits, a + 1)
                            })))) : a
                        }(e) > 15) || (Object($.c)({
                            title: w("org.move.alert.limit.tit"),
                            description: w("org.move.alert.limit.desc"),
                            onConfirm: $.c.close
                        }), !1)
                    }), []),
                    ce = Object(H.b)({
                        items: d.some((function(e) {
                            return e
                        })) ? f : a,
                        setItems: j,
                        isEqualItem: function(e, t) {
                            return e.id === t.id
                        },
                        getSubItems: function(e) {
                            return e.subOrgUnits
                        },
                        setSubItems: function(e, t) {
                            e.subOrgUnits = t
                        },
                        shouldChangeItemsOnDrop: ne,
                        onDragStart: function(e) {
                            var t, a = e.draggingItems,
                                n = document.getElementsByClassName("ly_drag_move")[0];
                            if (n) {
                                var r = null === (t = a[0]) || void 0 === t ? void 0 : t.name,
                                    o = a.length;
                                n.innerHTML = o > 1 ? w("org.move.hovertxt", {
                                    name: r,
                                    n: o
                                }).replace("<0>", '<span class="drag_item">').replace("</0>", "</span>") : '<span class="drag_item">'.concat(r, "</span>")
                            }
                        }
                    }),
                    se = ce.selectedItems,
                    ie = ce.setSelectedItems,
                    ue = ce.isSelectedItem,
                    me = ce.selectAllItems,
                    be = ce.deselectItem,
                    ge = ce.deselectAllItems,
                    pe = ce.handleSelectItem,
                    ve = ce.handleDragStartItem,
                    Ee = ce.handleDragDropItemUpperbar,
                    he = ce.handleDragDropItemHighlight,
                    ye = ce.handleDragDropItemUnderbar,
                    Ne = Vt(Object(n.useState)(!1), 2),
                    Oe = Ne[0],
                    _e = Ne[1],
                    ke = Vt(Object(n.useState)(null), 2),
                    je = ke[0],
                    we = ke[1],
                    Ue = Vt(Object(n.useState)(!1), 2),
                    Ce = Ue[0],
                    Se = Ue[1],
                    xe = function() {
                        N(Wt.DEFAULT), ge()
                    };
                Object(n.useEffect)((function() {
                    se.length > 100 && (Object($.c)({
                        title: w("org.alert.maxselect.tit"),
                        description: w("org.alert.maxselect.desc"),
                        onConfirm: $.c.close
                    }), ie(se.slice(0, 101)), be(se[100], !0, !0))
                }), [se]), Object(n.useEffect)((function() {
                    _e(m > 0 && se.length === m)
                }), [se, m]), Object(n.useEffect)((function() {
                    return t === Wt.DEFAULT && se.length > 0 ? N(Wt.SELECT) : t === Wt.SELECT && 0 === se.length ? N(Wt.DEFAULT) : void 0
                }), [t, se]), Object(z.a)({
                    scrollContainer: document.getElementsByClassName("org_tree")[0],
                    disabled: function() {
                        return !fe() && T === c.d.SMALL
                    }
                }), Object(z.a)({
                    scrollContainer: document.documentElement,
                    disabled: function() {
                        return !fe() && T !== c.d.SMALL
                    }
                });
                var Re = function() {
                        var e = Gt(regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        t = se.filter((function(e) {
                                            var t = e.superOrgUnitId;
                                            return !t || se.every((function(e) {
                                                return e.id !== t
                                            }))
                                        })).map((function(e) {
                                            return e.id
                                        })), n = se.some((function(e) {
                                            var t, n = e.subOrgUnits,
                                                r = e.id;
                                            if ((null == n ? void 0 : n.length) > 0) return !0;
                                            var o = Jt(a, r);
                                            return (null == o || null === (t = o.subOrgUnits) || void 0 === t ? void 0 : t.length) > 0
                                        })), F(t, {
                                            hasSubOrgUnits: n,
                                            onDelete: function() {
                                                v(), xe(), Object(W.a)(w("org.toast.deleted"))
                                            }
                                        });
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
                    Ie = function() {
                        var e = Gt(regeneratorRuntime.mark((function e(t) {
                            var a, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return n = function(e) {
                                            var t = Yt(e);
                                            return L.put("/contact/adminapi/v1/orgunits/move", t)
                                        }, e.prev = 1, e.next = 4, n(t);
                                    case 4:
                                        xe(), v(), Object(W.a)(w("org.toast.moveorg.desc")), e.next = 13;
                                        break;
                                    case 9:
                                        e.prev = 9, e.t0 = e.catch(1), (a = e.t0.message) && Object($.c)({
                                            title: w("org.alert.error.unknown.tit"),
                                            description: a,
                                            onConfirm: $.c.close
                                        });
                                    case 13:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [1, 9]
                            ])
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Te = function() {
                        var e = Gt(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        Ie(a);
                                    case 1:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Ae = Object(V.f)((function(e) {
                        return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: Gt(regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.hasSelected) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.next = 3, Object(y.a)();
                                        case 3:
                                            Ae.close();
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }, w("common.cancel")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                De(e)
                            }
                        }, w("common.save")))
                    }), {
                        title: w("org.btn.moveorg"),
                        multiple: !1,
                        root: !1,
                        domainId: R
                    }),
                    Me = Object(n.useRef)(!1),
                    De = function() {
                        var e = Gt(regeneratorRuntime.mark((function e(t) {
                            var n, r, o, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!Me.current) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (Me.current = !0, n = t.selectedIds[0], r = Jt(a, n), o = Object(x.i)(se), l = Object(x.h)(a, o), Object(x.a)(l, r, o), !ne(l)) {
                                            e.next = 12;
                                            break
                                        }
                                        return j(l), e.next = 12, Ie(l);
                                    case 12:
                                        Ae.close(), Me.current = !1;
                                    case 14:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Fe = !!se.length,
                    Le = function(e) {
                        return function() {
                            if (d.every((function(e) {
                                    return !e
                                }))) return we(e);
                            var t = Jt(a, e.id);
                            t && we(t)
                        }
                    },
                    Pe = function() {
                        var e = Gt(regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, _.f.checkOrgUnitDownloadInProgress();
                                    case 2:
                                        if (t = e.sent, !t.data) {
                                            e.next = 7;
                                            break
                                        }
                                        return Object(x.c)(), e.abrupt("return");
                                    case 7:
                                        if (!(se.length > oe.a)) {
                                            e.next = 10;
                                            break
                                        }
                                        return Object(x.e)(), e.abrupt("return");
                                    case 10:
                                        Se(!0);
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Be = Vt(Object(Y.a)("detail/:id"), 2),
                    Ge = Be[0],
                    qe = Be[1];
                return Object(n.useEffect)((function() {
                    var e, t = null == Ge || null === (e = Ge.params) || void 0 === e ? void 0 : e.id;
                    if (t) {
                        var n = Jt(a, parseInt(t, 10));
                        n && we(n), qe("")
                    }
                }), [Ge, a]), r.a.createElement("section", {
                    className: "fix_contents"
                }, je && r.a.createElement(Mt, {
                    onClose: function() {
                        return we(null)
                    },
                    onDeleteOrgUnit: function() {
                        v(), we(null)
                    },
                    onNeedReloadOrgUnits: v,
                    id: je.id,
                    hasSubOrgUnits: !!je.subOrgUnits.length,
                    hasSuperOrgUnit: !!je.superOrgUnitId
                }), Ce && r.a.createElement(re, {
                    orgUnits: se.map((function(e) {
                        return {
                            id: e.id,
                            name: e.name
                        }
                    })),
                    onClose: function() {
                        return Se(!1)
                    },
                    onDownload: function() {
                        xe(), Se(!1)
                    }
                }), r.a.createElement(le, null), t === Wt.SELECT && r.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, T !== c.d.SMALL && r.a.createElement(X.a, {
                    type: "freeplan",
                    isHoverEnabled: D("member"),
                    direction: "right_bottom"
                }, r.a.createElement("button", {
                    type: "button",
                    disabled: D("member"),
                    onClick: Pe
                }, w("mmbr.org.download"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_reject",
                    disabled: S.userSync,
                    onClick: Re
                }, w("mmbr.selected.delete")), r.a.createElement("button", {
                    type: "button",
                    onClick: ge
                }, w("mmbr.tableaction.cancel"))), t === Wt.MOVE && r.a.createElement("div", {
                    className: "editing_bar",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        function e() {
                            xe(), h()
                        }
                        l ? Object(y.a)().then((function() {
                            e()
                        })) : e()
                    }
                }, w("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    onClick: Te,
                    disabled: !l
                }, w("common.save")), Fe && r.a.createElement("button", {
                    type: "button",
                    className: "pos_right",
                    onClick: function() {
                        var e = se.filter((function(e) {
                                return !!e.superOrgUnitId
                            })).map((function(e) {
                                return e.superOrgUnitId
                            })),
                            t = se.filter((function(t) {
                                var a = t.id;
                                return !e.includes(a)
                            })).map((function(e) {
                                return e.id
                            }));
                        Ae.open({
                            disabledIds: e.concat(t)
                        })
                    },
                    disabled: l
                }, w("org.btn.quickmove"))), t === Wt.SEARCH && r.a.createElement(He, {
                    searchForm: d,
                    onSubmit: b,
                    onSubmitDetail: g,
                    onClose: function() {
                        return N(Wt.DEFAULT)
                    },
                    useDetailSearch: !0
                }), r.a.createElement("div", {
                    className: "fix_head"
                }, d.every((function(e) {
                    return !e
                })) && r.a.createElement("div", {
                    className: "list_head"
                }, r.a.createElement("h1", null, r.a.createElement("span", {
                    className: "group_name"
                }, w("bot.info.auth.opn.all"), " ", r.a.createElement("em", {
                    className: "cnt"
                }, m)), ae && r.a.createElement("span", {
                    className: "group_name",
                    dangerouslySetInnerHTML: {
                        __html: w("org.usage.desc", {
                            usage: Object(Q.e)(u),
                            interpolation: {
                                escapeValue: !1
                            }
                        })
                    }
                }), M("orgunit") && r.a.createElement("span", {
                    className: "divide"
                }, r.a.createElement(B.b, {
                    className: "point",
                    onClick: function() {
                        return A.push("#restore")
                    }
                }, w("org.data.recovery.link")))), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: function() {
                        N(Wt.SEARCH)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, w("mmbr.search.detail.btn.search"))))), d.some((function(e) {
                    return e
                })) && r.a.createElement("div", {
                    className: "search_result_head"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        return d.reset()
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, w("org.blind.goback.btn"))), d.value.keyword ? r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, d.value.keyword)) : r.a.createElement(r.a.Fragment, null, d.value.name && r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, d.value.name), r.a.createElement("span", {
                    className: "option"
                }, "(", w("companyinfo.multilanguage.applyinfo.opn.org"), ")")), d.value.email && r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, d.value.email), r.a.createElement("span", {
                    className: "option"
                }, "(", C.has("mail") ? w("audit.log.admin.detail.group.groupEmailAddress") : "ID", ")")), d.value.userId && d.value.userName && r.a.createElement("span", {
                    className: "keyword_cover"
                }, r.a.createElement("span", {
                    className: "keyword"
                }, d.value.userName), r.a.createElement("span", {
                    className: "option"
                }, "(", w("org.mmbr.org.lbl"), ")"))), r.a.createElement("em", {
                    className: "cnt"
                }, f.length), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_search_reset",
                    onClick: function() {
                        d.reset(), T === c.d.SMALL && N(Wt.SEARCH)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, w("org.blind.cancelsearch.btn")))))), r.a.createElement("div", {
                    className: "fix_body"
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_head"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, !M("orgunit") && r.a.createElement("div", {
                    className: "lw_th check"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "check_all01",
                    checked: Oe,
                    onChange: function(e) {
                        e.currentTarget.checked ? me() : ge()
                    }
                }), r.a.createElement("label", {
                    htmlFor: "check_all01"
                }, r.a.createElement("i", {
                    className: "blind"
                }, w("org.blind.selectall.lbl")))), r.a.createElement("div", {
                    className: O()("lw_th", {
                        org_name: M("orgunit")
                    })
                }, w("audit.log.admin.detail.group.groupName")), r.a.createElement("div", {
                    className: "lw_th leader"
                }, w("audit.log.admin.detail.group.leaderUuid")), ae && r.a.createElement("div", {
                    className: "lw_th storage"
                }, w("drive.companyfolder.usedstorage.lbl")))), r.a.createElement("div", {
                    className: "lw_table_scoll"
                }, 0 === te.length ? r.a.createElement("ul", {
                    className: "org_tree"
                }, P ? r.a.createElement(B.h, {
                    icon: "search",
                    desc: w("mmbrinvite.approve.search.noresult")
                }) : r.a.createElement(B.h, {
                    icon: "data",
                    title: w("org.move.emptytxt.tit2"),
                    desc: w("org.move.emptytxt.desc2")
                })) : r.a.createElement("ul", {
                    className: O()("org_tree", {
                        drag_move: t === Wt.MOVE,
                        search_result: t === Wt.DEFAULT && d.some((function(e) {
                            return e
                        }))
                    })
                }, te.map((function(e, t) {
                    return function(e) {
                        var t, a = e.style,
                            n = e.index,
                            o = te[n];
                        return r.a.createElement(de, Pt({
                            key: o.id,
                            keyword: d.value.keyword || d.value.name || "",
                            selected: ue(o),
                            onSelect: function(e) {
                                e && ee(Ht(Ht({}, q), Object.fromEntries(function e(t) {
                                    var a;
                                    return (null !== (a = t.subOrgUnits) && void 0 !== a ? a : []).reduce((function(t, a) {
                                        return t.concat(e(a))
                                    }), [t.id])
                                }(o).map((function(e) {
                                    return [e, !0]
                                }))))), pe(o)(e)
                            },
                            onClick: Le(o),
                            onDragStart: ve(o),
                            onDragDropUpperbar: Ee(o),
                            onDragDropHighlight: he(o),
                            onDragDropUnderbar: ye(o),
                            folded: !q[o.id],
                            onClickFold: (null === (t = o.subOrgUnits) || void 0 === t ? void 0 : t.length) > 0 ? function() {
                                return ee(Ht(Ht({}, q), {}, Kt({}, o.id, !q[o.id])))
                            } : void 0,
                            isLastItem: te.length - 1 === n,
                            style: a,
                            className: "depth_".concat(o.depth),
                            showsUsage: ae
                        }, o))
                    }({
                        index: t
                    })
                })))), t !== Wt.MOVE && se.length > 0 && r.a.createElement("div", {
                    className: "selected_list_box"
                }, r.a.createElement("div", {
                    className: "count"
                }, r.a.createElement("span", null, w("mmbr.selected.status", {
                    N: se.length
                })), r.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: ge
                }, r.a.createElement("i", {
                    className: "blind"
                }, w("org.blind.cancelallselect.btn")))), r.a.createElement("ul", {
                    className: "selected_list"
                }, se.map((function(e) {
                    return r.a.createElement("li", {
                        key: e.id
                    }, r.a.createElement("a", {
                        href: "#",
                        className: "item groups",
                        onClick: Object(Z.a)()
                    }, e.name), r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: pe(e)
                    }, w("mmbr.selected.delete")))
                }))))))
            }

            function Yt(e) {
                var t = [];
                return null == e || e.forEach((function(e) {
                    t.push.apply(t, Lt(function e(t, a) {
                        var n, r = [{
                            level: a,
                            orgUnitId: t.id
                        }];
                        return null === (n = t.subOrgUnits) || void 0 === n || n.forEach((function(t) {
                            r.push.apply(r, Lt(e(t, a + 1)))
                        })), r
                    }(e, 1)))
                })), t
            }

            function Jt(e, t) {
                if (!e || 0 === e.length) return null;
                var a = e.find((function(e) {
                    return e.id === t
                }));
                if (a) return a;
                var n, r = function(e, t) {
                    var a = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (!a) {
                        if (Array.isArray(e) || (a = $t(e)) || t && e && "number" == typeof e.length) {
                            a && (e = a);
                            var n = 0,
                                r = function() {};
                            return {
                                s: r,
                                n: function() {
                                    return n >= e.length ? {
                                        done: !0
                                    } : {
                                        done: !1,
                                        value: e[n++]
                                    }
                                },
                                e: function(e) {
                                    throw e
                                },
                                f: r
                            }
                        }
                        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                    }
                    var o, l = !0,
                        c = !1;
                    return {
                        s: function() {
                            a = a.call(e)
                        },
                        n: function() {
                            var e = a.next();
                            return l = e.done, e
                        },
                        e: function(e) {
                            c = !0, o = e
                        },
                        f: function() {
                            try {
                                l || null == a.return || a.return()
                            } finally {
                                if (c) throw o
                            }
                        }
                    }
                }(e);
                try {
                    for (r.s(); !(n = r.n()).done;) {
                        var o = Jt(n.value.subOrgUnits, t);
                        if (o) return o
                    }
                } catch (e) {
                    r.e(e)
                } finally {
                    r.f()
                }
                return null
            }
            Xt.propTypes = {
                gridMode: q.a.oneOf(Object.values(Wt)).isRequired,
                orgUnits: q.a.array.isRequired,
                orgUnitChanged: q.a.bool.isRequired,
                totalUsage: q.a.number.isRequired,
                totalCount: q.a.number.isRequired,
                searchForm: q.a.object.isRequired,
                searchResultOrgUnits: q.a.array.isRequired,
                onSubmit: q.a.func.isRequired,
                onSubmitDetail: q.a.func.isRequired,
                onNeedReloadOrgUnits: q.a.func.isRequired,
                onNeedResetOrgUnits: q.a.func.isRequired,
                onChangeGridMode: q.a.func.isRequired,
                onChangeOrgUnits: q.a.func.isRequired
            };
            var Zt = a(25);

            function Qt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ea(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ea(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ea(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var ta = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, o) {
                    function l(e) {
                        try {
                            s(n.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        try {
                            s(n.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function s(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(l, c)
                    }
                    s((n = n.apply(e, t || [])).next())
                }))
            };

            function aa(e, t) {
                var a = 0;
                return t.forEach((function(t) {
                    return function e(t, n) {
                        if (0 === n.length) return;
                        var r = n[0].name,
                            o = t.find((function(e) {
                                return e.name === r
                            }));
                        o || (o = {
                            name: r,
                            subOrgUnits: []
                        }, t.push(o), a += 1);
                        e(o.subOrgUnits, n.slice(1))
                    }(e, t)
                })), a
            }

            function na(e) {
                return "EXCEEDED" === e.response.data.code ? function(e, t) {
                    return {
                        title: w.a.t("org.bulk.add.alert.limt.tit"),
                        description: w.a.t("org.bulk.add.alert.limt.desc"),
                        onConfirm: t
                    }
                } : function(e, t) {
                    return {
                        title: w.a.t("mmbr.bulk.alert.modify.invalidfile.tit"),
                        description: w.a.t("mmbr.bulk.alert.add.invalidfile.desc"),
                        onConfirm: t
                    }
                }
            }

            function ra(e) {
                var t = [],
                    a = {
                        0: {
                            subOrgUnits: t
                        }
                    };
                return e.forEach((function(e) {
                    var t, n = {
                        id: e.id,
                        managerName: e.managerName,
                        memberCount: e.memberCount,
                        name: e.name,
                        display: e.display,
                        totalUsage: e.totalUsage,
                        superOrgUnitId: 1 === e.level ? void 0 : a[e.level - 1].id,
                        subOrgUnits: []
                    };
                    null === (t = a[e.level - 1].subOrgUnits) || void 0 === t || t.push(n), a[e.level] = n
                })), t
            }

            function oa(e) {
                var t = [];
                return e.forEach((function(e, a) {
                    a > 0 && e.level - t[a - 1].level > 1 ? t[a] = Object.assign(Object.assign({}, e), {
                        level: t[a - 1].level + 1
                    }) : t[a] = e
                })), t
            }

            function la() {
                return ta(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                    var t, a, n, r, o, l, c;
                    return regeneratorRuntime.wrap((function(e) {
                        for (;;) switch (e.prev = e.next) {
                            case 0:
                                return e.next = 2, Promise.all([_.f.getOrgunits(), _.f.getOrgunitServiceUsage()]);
                            case 2:
                                return t = e.sent, a = Qt(t, 2), n = a[0].data, r = a[1].data, o = oa(n.results), l = ra(o), c = n.totalCount, e.abrupt("return", {
                                    orgUnits: l,
                                    totalUsage: r,
                                    totalCount: c
                                });
                            case 10:
                            case "end":
                                return e.stop()
                        }
                    }), e)
                })))
            }

            function ca(e) {
                return ta(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                    var a, n;
                    return regeneratorRuntime.wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                            case 0:
                                return t.next = 2, _.f.getOrgunits(e);
                            case 2:
                                return a = t.sent, n = a.data, t.abrupt("return", n.results.map((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        subOrgUnits: []
                                    })
                                })));
                            case 5:
                            case "end":
                                return t.stop()
                        }
                    }), t)
                })))
            }

            function sa(e) {
                return (sa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ia(e) {
                return function(e) {
                    if (Array.isArray(e)) return va(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || pa(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ua(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function ma(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? ua(Object(a), !0).forEach((function(t) {
                        da(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : ua(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function da(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != sa(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != sa(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == sa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function fa(e, t, a, n, r, o, l) {
                try {
                    var c = e[o](l),
                        s = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(s) : Promise.resolve(s).then(n, r)
            }

            function ba(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var o = e.apply(t, a);

                        function l(e) {
                            fa(o, n, r, l, c, "next", e)
                        }

                        function c(e) {
                            fa(o, n, r, l, c, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function ga(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || pa(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pa(e, t) {
                if (e) {
                    if ("string" == typeof e) return va(e, t);
                    var a = {}.toString.call(e).slice(8, -1);
                    return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? va(e, t) : void 0
                }
            }

            function va(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Ea = p.a.GUIDE_DOCS_URL,
                ha = 0,
                ya = 1;

            function Na(e) {
                var t = e.onNeedReloadOrgUnits,
                    a = Object(o.a)().t,
                    c = Object(k.a)().isFreePlan,
                    i = Object(n.useRef)(null),
                    u = Object(n.useRef)(null),
                    m = Object(n.useRef)(null),
                    d = Object(K.c)(),
                    f = Object($e.b)(),
                    b = Object(x.j)(),
                    g = ga(Object(n.useState)(ha), 2),
                    p = g[0],
                    v = g[1],
                    E = ga(Object(n.useState)(p), 2),
                    h = E[0],
                    y = E[1],
                    N = ga(Object(n.useState)(null), 2),
                    _ = N[0],
                    j = N[1],
                    w = ga(Object(n.useState)(null), 2),
                    U = w[0],
                    S = w[1],
                    R = ga(Object(n.useState)(null), 2),
                    I = R[0],
                    T = R[1],
                    A = Object(n.useMemo)((function() {
                        return (null == U ? void 0 : U.rows.every((function(e) {
                            return e.selected
                        }))) || !1
                    }), [U]),
                    M = Object(n.useMemo)((function() {
                        return (null == U ? void 0 : U.rows.filter((function(e) {
                            return e.selected
                        }))) || []
                    }), [U]),
                    D = Object(n.useMemo)((function() {
                        return M.length && M.every((function(e) {
                            return !e.hasError && e.items.every((function(e) {
                                return !Object.prototype.hasOwnProperty.call(e, "name") || e.name
                            }))
                        }))
                    }), [M]),
                    F = Object(n.useRef)(null);
                Object(n.useEffect)((function() {
                    d.post("/contact/adminapi/v1/orgunits/bulk/send-audit")
                }), []), Object(n.useEffect)((function() {
                    U && 0 === U.rows.length && (v(ha), y(ha), j(null), S(null))
                }), [U]);
                var L = function(e) {
                        return function() {
                            return p === e ? v(null) : e <= h ? v(e) : void Object($.c)({
                                title: a("domain.layer.msg.completeformerstep"),
                                onConfirm: $.c.close
                            })
                        }
                    },
                    P = function() {
                        m.current.value = null, m.current.click()
                    },
                    B = function() {
                        var e = ba(regeneratorRuntime.mark((function e(t) {
                            var n, r, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (o = function(e) {
                                                var t = Object(rt.a)(e);
                                                return d.post("/contact/adminapi/v1/orgunits/bulk/file-upload", t).catch((function(e) {
                                                    return Object($.c)(na(e))
                                                }))
                                            }, /(csv|xls|xlsx)$/.test(t.name)) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.abrupt("return", Object($.c)({
                                            title: a("mmbr.bulk.alert.wrongformat.tit"),
                                            description: a("mmbr.bulk.alert.wrongformat.desc"),
                                            onConfirm: $.c.close
                                        }));
                                    case 3:
                                        return e.next = 5, o(t);
                                    case 5:
                                        n = e.sent, r = n.data, S(ka(r)), j(t), h === ya && v(ya);
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    G = function(e) {
                        S(ma(ma({}, U), {}, {
                            rows: U.rows.map((function(t) {
                                return ma(ma({}, t), {}, {
                                    selected: e
                                })
                            }))
                        }))
                    },
                    q = function(e, t) {
                        return function(a) {
                            var n = a.currentTarget;
                            S(ma(ma({}, U), {}, {
                                rows: U.rows.map((function(a) {
                                    return a.id !== e ? a : ma(ma({}, a), {}, {
                                        items: a.items.map((function(e, a) {
                                            return a !== t ? e : ma(ma({}, e), {}, {
                                                name: n.value
                                            })
                                        }))
                                    })
                                }))
                            }))
                        }
                    },
                    H = function() {
                        var e = ba(regeneratorRuntime.mark((function e() {
                            var n, r, o, l, c, s, i, u, m, f;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return f = function(e) {
                                            d.get("/contact/adminapi/v1/orgunits/bulk/result", {
                                                params: {
                                                    pollingId: e
                                                }
                                            }).then((function(n) {
                                                var r, o, l, c = n.data;
                                                if (T(c), "RUNNING" === c.status) setTimeout((function() {
                                                    return f(e)
                                                }), 500);
                                                else if ("DONE" === c.status) {
                                                    var s;
                                                    Object($.c)({
                                                        type: "confirm",
                                                        title: a("org.bulk.add.alert.complete.tit"),
                                                        description: a("org.bulk.add.alert.complete.desc", {
                                                            N: '<strong class="point">'.concat(F.current, "</strong>"),
                                                            M: '<strong class="point">'.concat(c.count, "</strong>"),
                                                            interpolation: {
                                                                escapeValue: !1
                                                            }
                                                        }),
                                                        onConfirm: $.c.close
                                                    });
                                                    var i = (null === (s = c.failedResults) || void 0 === s ? void 0 : s.map((function(e) {
                                                            return e.row
                                                        }))) || [],
                                                        u = (r = M, o = i, l = C.a.isNumber(o) ? [o] : o, r.filter((function(e, t) {
                                                            return l.includes(t)
                                                        })));
                                                    S((function(e) {
                                                        return ma(ma({}, e), {}, {
                                                            rows: e.rows.filter((function(e) {
                                                                return !e.selected || u.includes(e)
                                                            }))
                                                        })
                                                    })), t()
                                                }
                                            }))
                                        }, m = function(e) {
                                            var t = M.map((function(e) {
                                                var t = e.items.map((function(e) {
                                                        return {
                                                            name: e.name
                                                        }
                                                    })),
                                                    a = ia(t).reverse(),
                                                    n = 0;
                                                for (n = 0; n < a.length && !a[n].name; n++);
                                                return t.slice(0, t.length - n)
                                            }));
                                            return F.current = aa(e, t), d.post("/contact/adminapi/v1/orgunits/bulk", t)
                                        }, u = function() {
                                            return d({
                                                method: "get",
                                                url: "/contact/adminapi/v1/orgunits?sendAudit=false",
                                                params: {
                                                    isDetail: !1
                                                }
                                            }).then((function(e) {
                                                return ra(e.data.results)
                                            }))
                                        }, e.prev = 3, e.next = 6, u();
                                    case 6:
                                        return n = e.sent, e.next = 9, m(n);
                                    case 9:
                                        r = e.sent, o = r.data, T({
                                            status: "RUNNING",
                                            count: 0
                                        }), f(o), e.next = 24;
                                        break;
                                    case 15:
                                        e.prev = 15, e.t0 = e.catch(3), i = null !== (l = null === (c = e.t0.response) || void 0 === c || null === (s = c.data) || void 0 === s ? void 0 : s.code) && void 0 !== l ? l : "", e.t1 = i, e.next = "EXCEEDED" === e.t1 ? 21 : 23;
                                        break;
                                    case 21:
                                        return b.open(), e.abrupt("break", 24);
                                    case 23:
                                        Object($.c)({
                                            title: a("org.alert.error.unknown.tit"),
                                            description: null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.message,
                                            onConfirm: $.c.close
                                        });
                                    case 24:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [3, 15]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return r.a.createElement(s.d, {
                    className: "member",
                    bodyClassName: O()({
                        ui_freeplus: c("member")
                    }),
                    title: a("mmbr.org.emptytxt.btn.bulkaddmmbr"),
                    guide: "/adm-mbrorg-baqm",
                    supportsSmallView: !1,
                    banners: ia(c("member") ? [l.b.BLOCK_FREE_PLAN] : [])
                }, r.a.createElement("ol", {
                    className: "lw_step_box"
                }, r.a.createElement("li", {
                    className: O()("item", {
                        fold: p !== ha,
                        disactive: h < ha
                    })
                }, r.a.createElement("h4", {
                    className: "tit"
                }, a("mmbr.bulk.add.fileupload.header")), _ && r.a.createElement("span", {
                    className: "selected_option"
                }, _.name), r.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    disabled: c("member"),
                    onClick: L(ha)
                }, r.a.createElement("i", null, a("common.opn.fold"))), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("div", {
                    className: "upload_file"
                }, r.a.createElement("p", {
                    className: "heading_txt"
                }, a("org.bulk.add.step1.desc")), r.a.createElement("a", {
                    href: "#",
                    className: "link_guide",
                    onClick: Object(Z.a)((function() {
                        f.open("".concat(Ea, "/adm-mbrorg-baguide"))
                    }))
                }, a("mmbr.bulk.fileupload.guide.link")), r.a.createElement("div", {
                    className: "btn_cover"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn ico_xls_20",
                    onClick: function() {
                        f.open("/assets/xls/".concat(Zt.a, "/").concat(a("common.servicename"), "_organization_sample.xlsx#download"), "_self")
                    }
                }, a("mmbr.bulk.fileupload.btn.xls"))), r.a.createElement("div", {
                    className: "upload_area",
                    onDragOver: Object(Z.a)(),
                    onDrop: Object(Z.a)((function(e) {
                        var t = e.dataTransfer.files[0];
                        B(t)
                    }))
                }, _ ? r.a.createElement("p", {
                    className: "source_file"
                }, r.a.createElement("span", {
                    className: "file_name"
                }, _.name), r.a.createElement("button", {
                    type: "button",
                    className: "btn_remove",
                    onClick: function() {
                        h === ya ? Object($.c)({
                            title: a("mmbr.bulk.file.confirmcancel.tit"),
                            description: a("mmbr.bulk.file.confirmcancel.desc"),
                            onCancel: $.c.close,
                            onConfirm: function() {
                                $.c.close(), j(null), S(null), v(ha), y(ha)
                            }
                        }) : (j(null), S(null))
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, a("home.boardbackup.status.delete")))) : r.a.createElement("p", {
                    className: "drag_here"
                }, a("mmbr.bulk.fileupload.plhd")), r.a.createElement("input", {
                    type: "file",
                    style: {
                        display: "none"
                    },
                    ref: m,
                    onChange: function(e) {
                        var t = e.currentTarget.files[0];
                        B(t)
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        h === ya ? Object($.c)({
                            title: a("mmbr.bulk.file.confirmchange.tit"),
                            description: a("mmbr.bulk.file.confirmchange.desc"),
                            onCancel: $.c.close,
                            onConfirm: function() {
                                $.c.close(), P()
                            }
                        }) : P()
                    }
                }, a("mmbr.bulk.fileupload.btn.browse")))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !U,
                    onClick: function() {
                        v(ya), y(ya)
                    }
                }, a("common.next"))))), r.a.createElement("li", {
                    className: O()("item", {
                        fold: p !== ya,
                        disactive: h < ya
                    })
                }, r.a.createElement("h4", {
                    className: "tit"
                }, a("mmbr.org.emptytxt.btn.bulkaddmmbr")), r.a.createElement("button", {
                    type: "button",
                    className: "btn_fold",
                    disabled: c("member"),
                    onClick: L(ya)
                }, r.a.createElement("i", null, a("common.opn.fold"))), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("div", {
                    className: "validation"
                }, r.a.createElement("div", {
                    className: "fixed_header"
                }, M.length > 0 && r.a.createElement("div", {
                    className: "editing_bar"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_delete",
                    onClick: function() {
                        S(ma(ma({}, U), {}, {
                            rows: U.rows.filter((function(e) {
                                return !e.selected
                            }))
                        }))
                    }
                }, a("common.delete")), r.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        return G(!1)
                    }
                }, a("common.cancel"))), r.a.createElement("div", {
                    className: "lw_table tb_cols_multihead",
                    ref: u
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th check"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "add_member_check_all",
                    checked: A,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        G(t.checked)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "add_member_check_all"
                }, r.a.createElement("i", {
                    className: "blind"
                }, a("form.template.blind.selectall")))), U && C.a.range(0, U.columnLength, 1).map((function(e) {
                    return r.a.createElement("div", {
                        key: e,
                        className: "lw_th"
                    }, a("org.bulk.add.file.lbl.depth", {
                        N: e + 1
                    }))
                }))))), r.a.createElement("div", {
                    className: "scroll_cover",
                    ref: i,
                    onScroll: function() {
                        u.current.style.left = "-".concat(i.current.scrollLeft, "px")
                    }
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_multihead"
                }, null == U ? void 0 : U.rows.map((function(e) {
                    return r.a.createElement(Oa, {
                        key: e.id,
                        id: e.id,
                        items: e.items,
                        selected: e.selected,
                        onSelect: (a = e.id, function(e) {
                            S(ma(ma({}, U), {}, {
                                rows: U.rows.map((function(t) {
                                    return t.id !== a ? t : ma(ma({}, t), {}, {
                                        selected: e
                                    })
                                }))
                            }))
                        }),
                        onBlurItem: (t = e.id, ba(regeneratorRuntime.mark((function e() {
                            var a, n, r, o, l, c;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        a = U.rows.find((function(e) {
                                            return e.id === t
                                        })), n = a.items.map((function(e) {
                                            return {
                                                name: e.name
                                            }
                                        })), r = ia(n).reverse(), o = 0, o = 0;
                                    case 5:
                                        if (!(o < r.length)) {
                                            e.next = 11;
                                            break
                                        }
                                        if (!r[o].name) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.abrupt("break", 11);
                                    case 8:
                                        o++, e.next = 5;
                                        break;
                                    case 11:
                                        return e.next = 13, d({
                                            method: "post",
                                            url: "/contact/adminapi/v1/orgunits/bulk/validation",
                                            data: n.slice(0, n.length - o)
                                        });
                                    case 13:
                                        l = e.sent, c = l.data, S((function(e) {
                                            var a = e.rows.map((function(a) {
                                                return a.id !== t ? a : ma(ma({}, a), {}, {
                                                    hasError: c.some((function(e) {
                                                        return e.duplicateError || e.lengthError || e.missingError || e.specialCharacterError
                                                    })),
                                                    items: [].concat(ia(c), ia(new Array(e.columnLength - c.length).fill({})))
                                                })
                                            }));
                                            return ja(a), ma(ma({}, e), {}, {
                                                rows: a
                                            })
                                        }));
                                    case 16:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))),
                        onChangeItemName: q
                    });
                    var t, a
                })))), "RUNNING" === (null == I ? void 0 : I.status) && r.a.createElement("div", {
                    className: "adding_progress"
                }, r.a.createElement("div", {
                    className: "ly_progress"
                }, r.a.createElement("p", {
                    className: "msg"
                }, a("org.bulk.add.system")), r.a.createElement("p", {
                    className: "cnt"
                }, r.a.createElement("em", null, null == I ? void 0 : I.count), "/", F.current)))), r.a.createElement("ul", {
                    className: "lw_note_list"
                }, r.a.createElement("li", null, r.a.createElement("div", {
                    dangerouslySetInnerHTML: {
                        __html: a("org.bulk.add.step2.desc", {
                            interpolation: {
                                escapeValue: !1
                            }
                        })
                    }
                }))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    disabled: !D,
                    onClick: H
                }, a("mmbr.bulk.file.btn.finish")))))))
            }

            function Oa(e) {
                var t = e.id,
                    a = e.items,
                    n = e.selected,
                    l = e.onSelect,
                    c = e.onChangeItemName,
                    s = e.onBlurItem,
                    i = Object(o.a)().t;
                return r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_td check"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "add_member_check_".concat(t),
                    checked: n,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        l(t.checked)
                    }
                }), r.a.createElement("label", {
                    htmlFor: "add_member_check_".concat(t)
                }, r.a.createElement("i", {
                    className: "blind"
                }, i("form.template.blind.selectall")))), a.map((function(e, a) {
                    var n = null != e && e.duplicateError ? i("org.bulk.add.file.ertxt.exist") : null != e && e.lengthError ? i("org.bulk.add.file.ertxt.namelength") : null != e && e.missingError ? i("org.bulk.add.file.ertxt.lacking") : null != e && e.specialCharacterError ? i("org.bulk.add.file.ertxt.spchar") : "";
                    return r.a.createElement(_a, {
                        key: a,
                        duplicate: null == e ? void 0 : e.duplicate,
                        name: (null == e ? void 0 : e.name) || "",
                        errorMessage: n,
                        onChange: c(t, a),
                        onBlur: s
                    })
                })))
            }

            function _a(e) {
                var t = e.name,
                    a = e.duplicate,
                    o = e.errorMessage,
                    l = e.onChange,
                    c = e.onBlur,
                    s = ga(Object(n.useState)(!!o), 2),
                    i = s[0],
                    u = s[1],
                    m = ga(Object(n.useState)(!1), 2),
                    d = m[0],
                    f = m[1];
                return Object(n.useEffect)((function() {
                    o && u(!0)
                }), [o]), Object(n.useEffect)((function() {
                    i && f(!o)
                }), [i, o]), r.a.createElement("div", {
                    className: O()("lw_td", {
                        error: i,
                        modified: d
                    })
                }, i ? r.a.createElement(r.a.Fragment, null, r.a.createElement("input", {
                    type: "text",
                    value: t,
                    onChange: l,
                    onBlur: c
                }), r.a.createElement(X.d, {
                    useCloseButton: !0,
                    className: "error_reason"
                }, r.a.createElement("p", {
                    className: "msg"
                }, o))) : r.a.createElement("span", {
                    className: O()("value", {
                        exist: a
                    })
                }, t))
            }

            function ka(e) {
                var t = e.reduce((function(e, t) {
                        return e > t.length ? e : t.length
                    }), 0),
                    a = e.map((function(e, a) {
                        return {
                            id: a,
                            selected: !1,
                            hasError: e.some((function(e) {
                                return e.duplicateError || e.lengthError || e.missingError || e.specialCharacterError
                            })),
                            items: [].concat(ia(e), ia(new Array(t - e.length).fill({})))
                        }
                    }));
                return ja(a), {
                    columnLength: t,
                    rows: a
                }
            }

            function ja(e) {
                e.forEach((function(t, a) {
                    var n = e.slice(0, a).some((function(e) {
                            return t.items.length === e.items.length && t.items.every((function(t, a) {
                                return t.name === e.items[a].name
                            }))
                        })),
                        r = function(e) {
                            for (var t = ia(e.items).reverse(), a = 0; a < t.length; a++)
                                if (t[a].name) return t[a]
                        }(t);
                    if (n) return t._hasError = t.hasError, t.hasError = !0, r._duplicateError = r.duplicateError, r.duplicateError = !0, !0;
                    void 0 !== t._hasError && (t.hasError = t._hasError), void 0 !== r._duplicateError && (r.duplicateError = r._duplicateError)
                }))
            }
            Na.propTypes = {
                onNeedReloadOrgUnits: q.a.func.isRequired
            }, Oa.propTypes = {
                id: q.a.number.isRequired,
                items: q.a.array.isRequired,
                selected: q.a.bool.isRequired,
                onSelect: q.a.func.isRequired,
                onChangeItemName: q.a.func.isRequired,
                onBlurItem: q.a.func.isRequired
            }, _a.propTypes = {
                name: q.a.string,
                duplicate: q.a.bool,
                errorMessage: q.a.string,
                onChange: q.a.func,
                onBlur: q.a.func
            };
            var wa = a(140),
                Ua = a(1727),
                Ca = function(e) {
                    var t = e.onClose,
                        a = e.teamName,
                        n = e.restoreTeamName,
                        o = e.restoreTeamType,
                        l = e.restoreDateTime,
                        c = e.totalUsage,
                        s = e.messageUse,
                        i = e.messageUsage,
                        u = e.noteUse,
                        m = e.noteUsage,
                        d = e.calendarUse,
                        f = e.calendarUsage,
                        b = e.taskUse,
                        g = e.taskUsage,
                        v = e.folderUse,
                        E = e.folderUsage;
                    return r.a.createElement(ae.a, null, r.a.createElement(te.a, {
                        className: "ly_common ly_page ly_member_detail"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, w.a.t("org.restoreorgdata.history.lyrtit")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "spot"
                    }, r.a.createElement("p", {
                        className: "txt",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.lyrdesc", {
                                teamName: a,
                                restoreTeamName: n
                            })
                        }
                    }), "ORGUNIT" === o && r.a.createElement("p", {
                        className: "txt alert"
                    }, w.a.t("org.restoreorgdata.history.opn.org")), "GROUP" === o && r.a.createElement("p", {
                        className: "txt alert"
                    }, w.a.t("org.restoreorgdata.history.opn.grp"))), r.a.createElement("div", {
                        className: "detail_box"
                    }, r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, w.a.t("org.restoreorgdata.history.lbl.time")), r.a.createElement("p", null, wa.DateTime.fromISO(l).toFormat("yyyy.MM.dd HH:mm"))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.ngb.desc", {
                                N: Object(Q.e)(c)
                            })
                        }
                    }), s || u || d || v ? r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, w.a.t("common.service.message")), r.a.createElement("span", {
                        className: "txt"
                    }, s ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(i)), " ", "GB") : r.a.createElement(r.a.Fragment, null, w.a.t("org.orginfo.status.function.notuse")))), r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, w.a.t("common.service.note")), r.a.createElement("span", {
                        className: "txt"
                    }, u ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(m)), " GB") : r.a.createElement(r.a.Fragment, null, w.a.t("org.orginfo.status.function.notuse")))), r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, w.a.t("org.orginfo.opn.cal")), r.a.createElement("span", {
                        className: "txt"
                    }, d ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(f)), " ", "GB") : r.a.createElement(r.a.Fragment, null, w.a.t("org.orginfo.status.function.notuse")))), r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, w.a.t("org.orginfo.opn.task")), r.a.createElement("span", {
                        className: "txt"
                    }, b ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(g)), " GB") : r.a.createElement(r.a.Fragment, null, w.a.t("org.orginfo.status.function.notuse")))), p.c && r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, w.a.t("teamgroup.folder.header")), r.a.createElement("span", {
                        className: "txt"
                    }, v ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "point"
                    }, Object(Q.e)(E)), " ", "GB") : r.a.createElement(r.a.Fragment, null, w.a.t("org.orginfo.status.function.notuse"))))) : r.a.createElement("p", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, w.a.t("common.notuse")))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, w.a.t("common.close"))))
                };

            function Sa(e, t, a, n, r, o, l) {
                try {
                    var c = e[o](l),
                        s = c.value
                } catch (e) {
                    return void a(e)
                }
                c.done ? t(s) : Promise.resolve(s).then(n, r)
            }

            function xa(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var o = e.apply(t, a);

                        function l(e) {
                            Sa(o, n, r, l, c, "next", e)
                        }

                        function c(e) {
                            Sa(o, n, r, l, c, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function Ra(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ia(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Ia(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ia(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }

            function Ta(e) {
                var t = e.onClose,
                    a = e.restoreStatus,
                    n = e.teamName,
                    l = e.teamDescription,
                    s = e.teamHierarchyPath,
                    i = e.teamEmail,
                    u = e.teamId,
                    m = e.managers,
                    d = void 0 === m ? [] : m,
                    f = e.display,
                    b = e.serviceAlarm,
                    g = e.serviceManageEnable,
                    v = e.totalUsage,
                    E = e.messageUse,
                    y = e.messageUsage,
                    N = e.noteUse,
                    O = e.noteUsage,
                    _ = e.calendarUse,
                    k = e.calendarUsage,
                    j = e.taskUse,
                    U = e.taskUsage,
                    C = e.folderUse,
                    S = e.folderUsage,
                    x = Object(o.a)().t,
                    R = Object(c.e)().data.services,
                    I = Object(V.e)((function() {
                        return r.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: I.close
                        }, x("common.close"))
                    })),
                    T = Ra(Object(K.d)([u], {
                        method: "get",
                        url: "/message/admingw/v1/team/".concat(u, "/historymode")
                    }), 1),
                    A = Ra(T[0], 1)[0],
                    M = Object(h.c)(xa(regeneratorRuntime.mark((function e() {
                        var t;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (!p.c) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.next = 3, Ke.a.getTeamGroupResource(u, "TEAM", !1);
                                case 3:
                                    return t = e.sent, e.abrupt("return", t.useLink);
                                case 5:
                                    return e.abrupt("return", !1);
                                case 6:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))),
                    D = function(e) {
                        return function() {
                            I.open({
                                id: e
                            })
                        }
                    };
                return r.a.createElement(ae.a, null, r.a.createElement(te.a, {
                    className: "ly_common ly_page ly_member_detail"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, w.a.t("org.orginfo.lyrtit")), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "spot"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("h4", {
                    className: "name"
                }, "".concat(n, " ")), !f && r.a.createElement("i", {
                    className: "ico_private"
                }, w.a.t("org.noauth.opn")), !b && r.a.createElement("i", {
                    className: "ico_pushoff"
                }, w.a.t("org.noalert.opn"))), l && r.a.createElement("p", {
                    className: "caption"
                }, l), "SUCCESS" === a && r.a.createElement("p", {
                    className: "alert"
                }, r.a.createElement("em", null, w.a.t("org.restoreorgdata.orginfo.desc.restored2")))), r.a.createElement("div", {
                    className: "detail_box"
                }, r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, w.a.t("security.drivelinks.linkinfo.lbl.directory.tit")), r.a.createElement("p", null, "".concat(null == s ? void 0 : s.replace(/\|/g, " > ")).concat(s && " > ").concat(n))), r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, w.a.t("companyinfo.multilanguage.applyinfo.opn.org")), r.a.createElement("p", null, n)), l && r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, w.a.t("common.desc")), r.a.createElement("p", null, l)), d.length > 0 && r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, w.a.t("mmbr.mmbrinfo.opn.head")), d.map((function(e) {
                    var t = e.userId,
                        a = e.name;
                    return r.a.createElement("p", {
                        key: t
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(Z.a)(D(t))
                    }, r.a.createElement("span", null, a)))
                }))), r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, R.has("mail") ? w.a.t("org.mailinglist.lbl") : "ID"), r.a.createElement("p", null, i)), r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, r.a.createElement(ee.a, {
                    i18nKey: "org.orginfo.func.ngb.desc",
                    values: {
                        N: Object(Q.e)(v)
                    },
                    components: [r.a.createElement("em", {
                        key: "0",
                        className: "point"
                    })]
                })), !E && !N && !_ && !C && r.a.createElement("p", {
                    className: "has_tit"
                }, r.a.createElement("span", {
                    className: "s_tit"
                }, w.a.t("common.notuse"))), E && r.a.createElement("p", {
                    className: "has_tit"
                }, r.a.createElement("span", {
                    className: "s_tit"
                }, w.a.t("common.service.message")), r.a.createElement("span", {
                    className: "txt"
                }, r.a.createElement("em", {
                    className: "point"
                }, Object(Q.e)(y)), " GB")), N && r.a.createElement("p", {
                    className: "has_tit"
                }, r.a.createElement("span", {
                    className: "s_tit"
                }, w.a.t("common.service.note")), r.a.createElement("span", {
                    className: "txt"
                }, r.a.createElement("em", {
                    className: "point"
                }, Object(Q.e)(O)), " GB")), _ && r.a.createElement("p", {
                    className: "has_tit"
                }, r.a.createElement("span", {
                    className: "s_tit"
                }, w.a.t("org.orginfo.opn.cal")), r.a.createElement("span", {
                    className: "txt"
                }, r.a.createElement("em", {
                    className: "point"
                }, Object(Q.e)(k)), " GB")), j && r.a.createElement("p", {
                    className: "has_tit"
                }, r.a.createElement("span", {
                    className: "s_tit"
                }, w.a.t("org.orginfo.opn.task")), r.a.createElement("span", {
                    className: "txt"
                }, r.a.createElement("em", {
                    className: "point"
                }, Object(Q.e)(U)), " GB")), p.c && C && r.a.createElement("p", {
                    className: "has_tit"
                }, r.a.createElement("span", {
                    className: "s_tit"
                }, w.a.t("teamgroup.folder.header")), r.a.createElement("span", {
                    className: "txt"
                }, r.a.createElement("em", {
                    className: "point"
                }, Object(Q.e)(S)), " GB"))), r.a.createElement("div", {
                    className: "detail_item"
                }, r.a.createElement("i", {
                    className: "hd"
                }, w.a.t("teamgroup.versionhistory.btn.set")), r.a.createElement("div", {
                    className: "txt"
                }, g ? r.a.createElement("p", null, w.a.t("org.orginfo.status.orgheadauth.on")) : r.a.createElement("p", null, w.a.t("org.orginfo.status.orgheadauth.off")), b ? r.a.createElement("p", null, w.a.t("org.orginfo.status.notifymmbr.on")) : r.a.createElement("p", null, w.a.t("org.orginfo.status.notifymmbr.off")), f ? r.a.createElement("p", null, w.a.t("org.orginfo.status.public.on")) : r.a.createElement("p", null, w.a.t("org.orginfo.status.public.off")), 1 === (null == A ? void 0 : A.historyMode) ? r.a.createElement("p", {
                    className: "point"
                }, x("org.orginfo.status.chathistory.on")) : r.a.createElement("p", {
                    className: "point"
                }, x("org.orginfo.status.chathistory.off")), p.c && (M ? r.a.createElement("p", {
                    className: "point"
                }, x("org.orginfo.status.drivelinkshare.on")) : r.a.createElement("p", {
                    className: "point"
                }, x("org.orginfo.status.drivelinkshare.off"))))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: t
                }, w.a.t("common.close"))))
            }
            Ta.propTypes = {
                onClose: q.a.func.isRequired,
                restoreStatus: q.a.string.isRequired,
                teamName: q.a.string.isRequired,
                teamDescription: q.a.string,
                teamHierarchyPath: q.a.string.isRequired,
                teamEmail: q.a.string.isRequired,
                teamId: q.a.number.isRequired,
                managers: q.a.array,
                display: q.a.bool,
                serviceAlarm: q.a.bool,
                serviceManageEnable: q.a.bool,
                totalUsage: q.a.number,
                messageUse: q.a.bool,
                messageUsage: q.a.number,
                noteUse: q.a.bool,
                noteUsage: q.a.number,
                calendarUse: q.a.bool,
                calendarUsage: q.a.number,
                taskUse: q.a.bool,
                taskUsage: q.a.number,
                folderUse: q.a.bool,
                folderUsage: q.a.number
            };
            var Aa = function(e) {
                var t = e.teamsFrom,
                    a = Object(o.a)().t;
                switch (t) {
                    case "FILTER":
                        return r.a.createElement(B.h, {
                            icon: "search",
                            title: a("mmbr.list.emptytxt.filter")
                        });
                    case "SEARCH":
                        return r.a.createElement(B.h, {
                            icon: "search",
                            title: a("bot.search.noresult")
                        });
                    case "NONE":
                    default:
                        return r.a.createElement(B.h, {
                            icon: "data",
                            title: a("org.restoreorgdata.emptytxt")
                        })
                }
            };

            function Ma(e) {
                return (Ma = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Da(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Ma(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != Ma(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Ma(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function Fa(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return La(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? La(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function La(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var Pa = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function l(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                },
                Ba = function() {
                    var e = Object(o.a)().t,
                        t = Object(i.b)().isBlocked,
                        a = Object(s.f)(),
                        l = Object(c.e)().ui.view,
                        u = Fa(Object(n.useState)([]), 2),
                        m = u[0],
                        f = u[1],
                        b = Fa(Object(n.useState)("NONE"), 2),
                        g = b[0],
                        E = b[1],
                        y = Fa(Object(n.useState)(0), 2),
                        N = y[0],
                        k = y[1],
                        j = Fa(Object(n.useState)(1), 2),
                        U = j[0],
                        C = j[1],
                        S = Fa(Object(n.useState)("DELETE_DATE"), 2),
                        x = S[0],
                        R = S[1],
                        I = Fa(Object(h.d)({
                            NAME: "DESC",
                            DELETE_DATE: "ASC",
                            USE_GB: "ASC"
                        }), 2),
                        T = I[0],
                        A = I[1],
                        M = Fa(Object(n.useState)("NONE"), 2),
                        D = M[0],
                        F = M[1],
                        L = Fa(Object(n.useState)(!1), 2),
                        P = L[0],
                        B = L[1],
                        G = Fa(Object(n.useState)(!1), 2),
                        q = G[0],
                        H = G[1],
                        K = Fa(Object(n.useState)(""), 2),
                        z = K[0],
                        X = K[1],
                        Y = Object(d.a)({
                            keyword: ""
                        }),
                        J = Fa(Object(n.useState)([]), 2),
                        Q = J[0],
                        ee = J[1],
                        ae = Fa(Object(n.useState)(), 2),
                        ne = ae[0],
                        re = ae[1],
                        oe = Fa(Object(n.useState)(), 2),
                        le = oe[0],
                        ce = oe[1],
                        se = Object(n.useRef)(null),
                        ie = Object(V.e)((function() {
                            return r.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: ie.close
                            }, e("common.close"))
                        }));
                    Object(n.useEffect)((function() {
                        var e = se.current;
                        e && (e.scrollTop = 0);
                        var t = document.querySelector(".contents.sub.member");
                        t && (t.scrollTop = 0)
                    }), [m]), Object(n.useEffect)((function() {
                        ue()
                    }), [U, D, z, T, x]);
                    var ue = function() {
                        _.f.getRemovedTeams({
                            maxResults: 15,
                            page: U,
                            filterType: z ? "NONE" : D,
                            keyword: z,
                            sortDirection: T[x],
                            sortField: x
                        }).then((function(e) {
                            var t = e.data;
                            f(t.results), k(t.totalCount), E(z ? "SEARCH" : "NONE" !== D ? "FILTER" : "NONE")
                        }))
                    };
                    Object(n.useEffect)((function() {
                        Q.length > 100 && (Object($.c)({
                            title: w.a.t("org.alert.maxselect.tit"),
                            description: w.a.t("org.alert.maxselect.desc"),
                            onConfirm: $.c.close
                        }), ee((function(e) {
                            return e.slice(0, 100)
                        })))
                    }), [Q]);
                    var me = function(e) {
                            return Q.some((function(t) {
                                return t.restoreId === e.restoreId
                            }))
                        },
                        de = function(e) {
                            me(e) || ee((function(t) {
                                return t.concat(e)
                            }))
                        },
                        fe = function(e) {
                            ee((function(t) {
                                return t.filter((function(t) {
                                    return t.restoreId !== e.restoreId
                                }))
                            }))
                        },
                        be = m.length > 0 && m.every(me),
                        ge = function(e) {
                            return function() {
                                F(e), C(1), B(!1)
                            }
                        },
                        pe = function(e) {
                            return function(t) {
                                if (t) {
                                    if (Q.length >= 100) return Object($.c)({
                                        title: w.a.t("org.alert.maxselect.tit"),
                                        description: w.a.t("org.alert.maxselect.desc"),
                                        onConfirm: $.c.close
                                    });
                                    de(e)
                                } else fe(e)
                            }
                        },
                        ve = function(e) {
                            return function() {
                                R(e), A(Da({}, e, "DESC" === T[e] ? "ASC" : "DESC"))
                            }
                        },
                        Ee = function(e) {
                            return function() {
                                return Pa(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var a, n;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return t.next = 2, _.f.getRemovedTeam(e.restoreId);
                                            case 2:
                                                a = t.sent, n = a.data, re(n);
                                            case 5:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        },
                        he = function(e) {
                            return function() {
                                var t, a = e.managers,
                                    n = null === (t = null == a ? void 0 : a[0]) || void 0 === t ? void 0 : t.userId;
                                n && ie.open({
                                    id: n
                                })
                            }
                        },
                        ye = function(e) {
                            return function() {
                                return Pa(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var n;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                return v.a.show(), t.next = 3, _.f.getRemovedTeam(e.restoreId).finally((function() {
                                                    return v.a.hide()
                                                }));
                                            case 3:
                                                n = t.sent, a.push("#restore/".concat(e.restoreId), {
                                                    orgUnitToRestore: n.data
                                                });
                                            case 5:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        },
                        Ne = function(e) {
                            return function() {
                                _.f.getRestorationResult(e.restoreId).then((function(e) {
                                    var t = e.data;
                                    return ce(t)
                                }))
                            }
                        };
                    return r.a.createElement(s.d, {
                        className: "member fix_layout",
                        title: w.a.t("org.restoreorgdata.pgtit"),
                        guide: "/adm-mbrorg-rstqm"
                    }, r.a.createElement("section", {
                        className: "fix_contents"
                    }, Q.length > 0 && r.a.createElement("div", {
                        className: "editing_bar",
                        style: {
                            display: "block"
                        }
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_reject",
                        onClick: function() {
                            return Pa(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return t = function() {
                                                return _.f.deleteRemovedTeams(Q.map((function(e) {
                                                    return e.restoreId
                                                })))
                                            }, e.prev = 1, e.next = 4, Object($.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: w.a.t("org.restoreorgdata.alert.confirmdelete.tit"),
                                                    description: w.a.t("org.restoreorgdata.alert.confirmdelete.desc"),
                                                    onCancel: t,
                                                    onDelete: e
                                                }
                                            }));
                                        case 4:
                                            return e.next = 6, t();
                                        case 6:
                                            ee([]), ue(), Object(W.a)(w.a.t("org.restoreorgdata.toast.deleted")), e.next = 14;
                                            break;
                                        case 11:
                                            e.prev = 11, e.t0 = e.catch(1), (null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.message) ? Object($.c)({
                                                title: e.t0.message,
                                                onConfirm: $.c.close
                                            }) : $.c.close();
                                        case 14:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [1, 11]
                                ])
                            })))
                        }
                    }, w.a.t("audit.log.note.action.note_delete")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            ee([])
                        }
                    }, w.a.t("common.cancel"))), q && r.a.createElement(He, {
                        searchForm: Y,
                        onSubmit: function() {
                            X(Y.value.keyword), Y.reset(), C(1), H(!1)
                        },
                        onClose: function() {
                            return H(!1)
                        },
                        useDetailSearch: !1
                    }), ne && r.a.createElement(Ta, Object.assign({
                        onClose: function() {
                            return re(void 0)
                        }
                    }, ne)), le && r.a.createElement(Ca, Object.assign({
                        onClose: function() {
                            return ce(void 0)
                        }
                    }, le)), r.a.createElement("div", {
                        className: "fix_head"
                    }, "SEARCH" !== g && r.a.createElement("div", {
                        className: "list_head"
                    }, r.a.createElement("h1", null, r.a.createElement("span", {
                        className: "group_name"
                    }, "NONE" === D ? w.a.t("mmbr.lbl.total") : "AVAILABLE" === D ? w.a.t("org.restoreorgdata.filter.opn.possible") : w.a.t("org.restoreorgdata.filter.opn.complete")), r.a.createElement("em", {
                        className: "cnt"
                    }, N)), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search",
                        onClick: function() {
                            return H((function(e) {
                                return !e
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("common.search"))), r.a.createElement("div", {
                        className: "btn_combo"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: O()("btn_filter", {
                            on: P || "NONE" !== D
                        }),
                        onClick: function() {
                            return B((function(e) {
                                return !e
                            }))
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("mmbr.search.plhd"))), P && r.a.createElement(te.a, {
                        className: "ly_context",
                        onBlur: function() {
                            return B(!1)
                        }
                    }, r.a.createElement("ul", null, r.a.createElement("li", {
                        className: O()({
                            on: "NONE" === D
                        })
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(Z.a)(ge("NONE"))
                    }, w.a.t("mmbr.lbl.total"))), r.a.createElement("li", {
                        className: O()({
                            on: "AVAILABLE" === D
                        })
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(Z.a)(ge("AVAILABLE"))
                    }, w.a.t("org.restoreorgdata.filter.opn.possible"))), r.a.createElement("li", {
                        className: O()({
                            on: "SUCCESS" === D
                        })
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(Z.a)(ge("SUCCESS"))
                    }, w.a.t("org.restoreorgdata.filter.opn.complete")))))))), "SEARCH" === g && r.a.createElement("div", {
                        className: "search_result_head"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: function() {
                            return X("")
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("org.blind.goback.btn"))), r.a.createElement("span", {
                        className: "keyword_cover"
                    }, r.a.createElement("span", {
                        className: "keyword"
                    }, z)), r.a.createElement("em", {
                        className: "cnt"
                    }, N), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search_reset",
                        onClick: function() {
                            X(""), F("NONE"), Y.reset(), l === c.d.SMALL && H(!0)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("org.blind.cancelsearch.btn")))))), r.a.createElement("div", {
                        className: "fix_body"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist_head"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, !t("orgunit.restore") && r.a.createElement("div", {
                        className: "lw_th check"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_all02",
                        checked: be,
                        onChange: function(e) {
                            e.currentTarget.checked ? m.forEach(de) : m.forEach(fe)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "check_all02"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("org.blind.selectall.lbl")))), r.a.createElement("div", {
                        className: "lw_th profile"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("org.blind.orgprofile.lbl"))), r.a.createElement("div", {
                        className: "lw_th group"
                    }, r.a.createElement("a", {
                        href: "#",
                        className: T.DELETE_DATE.toLowerCase(),
                        onClick: Object(Z.a)(ve("NAME"))
                    }, w.a.t("companyinfo.multilanguage.applyinfo.opn.org"))), r.a.createElement("div", {
                        className: "lw_th leader"
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(Z.a)()
                    }, w.a.t("mmbr.mmbrinfo.opn.head"))), r.a.createElement("div", {
                        className: "lw_th expire"
                    }, r.a.createElement("a", {
                        href: "#",
                        className: T.DELETE_DATE.toLowerCase(),
                        onClick: Object(Z.a)(ve("DELETE_DATE"))
                    }, w.a.t("org.data.expiredate.link"))), r.a.createElement("div", {
                        className: "lw_th user_storage"
                    }, r.a.createElement("a", {
                        href: "#",
                        className: T.DELETE_DATE.toLowerCase(),
                        onClick: Object(Z.a)(ve("USE_GB"))
                    }, w.a.t("grp.lbl.usedstorage"))), r.a.createElement("div", {
                        className: "lw_th function"
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(Z.a)()
                    }, w.a.t("message.general.function.header"))), r.a.createElement("div", {
                        className: "lw_th restore"
                    }, r.a.createElement("a", {
                        href: "#",
                        onClick: Object(Z.a)()
                    }, w.a.t("org.data.recovery.link"))))), r.a.createElement("div", {
                        className: "lw_table_scoll",
                        ref: se
                    }, m.length > 0 && r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, m.map((function(e) {
                        return r.a.createElement(Ga, {
                            key: e.restoreId,
                            keyword: z,
                            selected: me(e),
                            onSelect: pe(e),
                            onClick: Ee(e),
                            onClickManager: he(e),
                            onClickRestore: ye(e),
                            onClickRestorationDetail: Ne(e),
                            restoreId: e.restoreId,
                            teamName: e.teamName,
                            managers: e.managers,
                            display: e.display,
                            messageUse: e.messageUse,
                            noteUse: e.noteUse,
                            calendarUse: e.calendarUse,
                            taskUse: e.taskUse,
                            folderUse: p.c && e.folderUse,
                            remainingDay: e.remainingDay,
                            restoreStatus: e.restoreStatus,
                            deletedDateTime: e.deletedDateTime,
                            totalUsage: e.totalUsage
                        })
                    }))), 0 === m.length && r.a.createElement(Aa, {
                        teamsFrom: g
                    })), Q.length > 0 && r.a.createElement("div", {
                        className: "selected_list_box"
                    }, r.a.createElement("div", {
                        className: "count"
                    }, r.a.createElement("span", null, w.a.t("bot.selected.count", {
                        N: Q.length
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove_all",
                        onClick: function() {
                            return ee([])
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("org.blind.cancelallselect.btn")))), r.a.createElement("ul", {
                        className: "selected_list"
                    }, Q.map((function(e) {
                        return r.a.createElement("li", {
                            key: e.restoreId
                        }, r.a.createElement("a", {
                            href: "#",
                            className: "item groups",
                            onClick: Object(Z.a)()
                        }, e.teamName), r.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: function() {
                                ee(Q.filter((function(t) {
                                    return t !== e
                                })))
                            }
                        }, w.a.t("bot.selected.delete")))
                    })))))), N > 0 && r.a.createElement(Ua.c, {
                        page: U,
                        onChangePage: C,
                        itemTotal: N,
                        itemMaxCountPerPage: 15
                    }))
                },
                Ga = function(e) {
                    var t, a = e.keyword,
                        n = e.restoreId,
                        o = e.teamName,
                        l = e.managers,
                        c = e.display,
                        s = e.messageUse,
                        u = e.noteUse,
                        m = e.calendarUse,
                        d = e.taskUse,
                        f = e.folderUse,
                        b = e.remainingDay,
                        g = e.restoreStatus,
                        v = e.deletedDateTime,
                        E = e.selected,
                        h = e.totalUsage,
                        y = e.onSelect,
                        N = e.onClick,
                        _ = e.onClickManager,
                        k = e.onClickRestore,
                        j = e.onClickRestorationDetail,
                        U = Object(i.b)().isBlocked;
                    return r.a.createElement("div", {
                        className: "lw_tr"
                    }, !U("orgunit.restore") && r.a.createElement("div", {
                        className: "lw_td check"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_".concat(n),
                        checked: E,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            y(t.checked)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "check_".concat(n)
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("home.board.select.select")))), r.a.createElement("div", {
                        className: "lw_td profile"
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: Ue.c,
                        alt: ""
                    }))), r.a.createElement("div", {
                        className: "lw_td group"
                    }, r.a.createElement("strong", {
                        onClick: N
                    }, a ? r.a.createElement(ie.a, {
                        keyword: a
                    }, o) : r.a.createElement(r.a.Fragment, null, o)), !c && r.a.createElement("span", {
                        className: "ico_lock"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("org.blind.lock.lbl")))), r.a.createElement("div", {
                        className: "lw_td leader",
                        onClick: _
                    }, r.a.createElement("span", null, null === (t = null == l ? void 0 : l[0]) || void 0 === t ? void 0 : t.name)), r.a.createElement("div", {
                        className: "lw_td expire"
                    }, r.a.createElement("span", {
                        className: "date"
                    }, wa.DateTime.fromISO(v).plus({
                        day: 30
                    }).toFormat("yyyy.MM.dd")), r.a.createElement("span", {
                        className: "remain",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.status.life", {
                                N: b
                            })
                        }
                    })), r.a.createElement("div", {
                        className: "lw_td user_storage"
                    }, r.a.createElement("span", null, "".concat(Object(Q.e)(h), "GB"))), r.a.createElement("div", {
                        className: "lw_td function"
                    }, r.a.createElement("span", {
                        className: O()({
                            disabled: !s
                        })
                    }, w.a.t("common.service.message")), r.a.createElement("span", {
                        className: O()({
                            disabled: !u
                        })
                    }, w.a.t("common.service.note")), r.a.createElement("span", {
                        className: O()({
                            disabled: !m
                        })
                    }, w.a.t("org.orginfo.opn.cal")), r.a.createElement("span", {
                        className: O()({
                            disabled: !d
                        })
                    }, w.a.t("org.orginfo.opn.task")), p.c && r.a.createElement("span", {
                        className: O()({
                            disabled: !f
                        })
                    }, w.a.t("teamgroup.folder.header"))), r.a.createElement("div", {
                        className: "lw_td restore"
                    }, "SUCCESS" === g && r.a.createElement("a", {
                        href: "#",
                        className: "view_detail",
                        onClick: Object(Z.a)(j)
                    }, r.a.createElement("span", {
                        className: "msg"
                    }, w.a.t("org.restoreorgdata.status.complete")), r.a.createElement("span", {
                        className: "link_label"
                    }, w.a.t("stat.sharedstorage.detail.view"))), "AVAILABLE" === g && r.a.createElement("button", {
                        type: "button",
                        className: "btn_restore",
                        onClick: k
                    }, w.a.t("audit.log.note.action.note_retrieve"))))
                },
                qa = Ba,
                Ha = a(2015);

            function Ka(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Va(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? Va(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Va(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var $a = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, o) {
                        function l(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function c(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                },
                za = 0,
                Wa = 1,
                Xa = 1,
                Ya = 2,
                Ja = function(e) {
                    var t, a, l, u, f, b, g, v, E, y, N, k, j, U, C, S, x, R, I, T, A, M, D, F, L, P, B = e.onFinishRestore,
                        G = Object(i.b)().isBlocked,
                        q = Object(s.g)(),
                        H = q.state,
                        K = q.goToBack,
                        z = H.orgUnitToRestore,
                        W = Object(Ha.d)(),
                        X = Object(c.e)().data,
                        Y = X.domain,
                        J = X.domainId,
                        te = X.services,
                        ae = X.domainSyncConfig,
                        ne = Object(o.a)().t,
                        re = G("orgunit.restore.toorgunit") ? Wa : za,
                        oe = Ka(Object(n.useState)(re), 2),
                        le = oe[0],
                        se = oe[1],
                        ie = Ka(Object(n.useState)(re), 2),
                        ue = ie[0],
                        me = ie[1],
                        de = Ka(Object(n.useState)(!0), 2),
                        fe = de[0],
                        be = de[1],
                        ge = Object(n.useRef)(!1),
                        pe = Ka(Object(n.useState)(G("orgunit.restore.toorgunit") ? "CREATE_NEW_GROUP" : "SELECT_ORG_UNIT"), 2),
                        ve = pe[0],
                        Ee = pe[1],
                        he = Ka(Object(n.useState)([]), 2),
                        ye = he[0],
                        Ne = he[1],
                        Oe = Ka(Object(n.useState)([]), 2),
                        _e = Oe[0],
                        ke = Oe[1],
                        je = Ka(Object(n.useState)([]), 2),
                        Ue = je[0],
                        Se = je[1],
                        xe = Ka(Object(h.d)({
                            groupName: "",
                            email: ""
                        }), 2),
                        Ie = xe[0],
                        Te = xe[1],
                        Ae = Ka(Object(h.d)({
                            orgUnit: !1,
                            manager: !1,
                            member: !1
                        }), 2),
                        Me = Ae[0],
                        De = Ae[1],
                        Fe = Object(d.a)({
                            orgUnitNameInput: "",
                            selectedOrgUnit: null,
                            allowCheckbox1: !1,
                            allowCheckbox2: !1,
                            groupName: z.teamName,
                            managerNameInput: "",
                            selectedManagers: [],
                            memberNameInput: "",
                            selectedMembers: [],
                            useEmail: !0,
                            email: (null === (a = null === (t = z.teamEmail) || void 0 === t ? void 0 : t.split("@")) || void 0 === a ? void 0 : a[0].startsWith("dl_")) ? null === (u = null === (l = z.teamEmail) || void 0 === l ? void 0 : l.split("@")) || void 0 === u ? void 0 : u[0] : ""
                        }),
                        Le = Object(h.c)((function() {
                            return _.f.countGroupMembers(Fe.value.selectedMembers.map((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    domainId: J
                                })
                            }))).then((function(e) {
                                return e.data
                            }))
                        }), [Fe.value.selectedMembers], {
                            default: 0
                        }),
                        Pe = Object(V.f)((function(e) {
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: Pe.close
                            }, w.a.t("common.cancel")), r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: tt(e.selectedIds[0])
                            }, w.a.t("common.confirm")))
                        }), {
                            disabledIds: Fe.value.selectedOrgUnit ? [Fe.value.selectedOrgUnit.id] : []
                        }),
                        Be = Object(V.g)((function(e) {
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: Be.close
                            }, w.a.t("common.cancel")), r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                onClick: at(e.selectedItems)
                            }, w.a.t("common.confirm")))
                        }), {
                            title: ne("grp.selectmaster.lyrtit")
                        }),
                        Ge = Object(V.g)((function(e) {
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: Ge.close
                            }, w.a.t("common.cancel")), r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                onClick: rt(e.selectedItems)
                            }, w.a.t("common.confirm")))
                        }), {
                            title: ne("grp.selectmmbr.lyrtit"),
                            inTenantRange: !0,
                            withGroup: !0,
                            withOrgUnit: !0
                        }),
                        qe = Object(n.useMemo)((function() {
                            return !!(Fe.value.orgUnitNameInput && ye.length && Me.orgUnit)
                        }), [ye, Fe.value.orgUnitNameInput, Me.orgUnit]),
                        He = Object(n.useMemo)((function() {
                            return !!(Fe.value.managerNameInput && _e.length && Me.manager)
                        }), [_e, Fe.value.managerNameInput, Me.manager]),
                        Ke = Object(n.useMemo)((function() {
                            return !!(Fe.value.memberNameInput && Ue.length && Me.member)
                        }), [Ue, Fe.value.memberNameInput, Me.member]),
                        Ve = Object(n.useMemo)((function() {
                            return !Ie.groupName && (!(te.has("mail") && Fe.value.useEmail && Ie.email) && 0 !== Fe.value.selectedManagers.length)
                        }), [Ie.groupName, Ie.email, Fe.value.useEmail, Fe.value.selectedManagers, Fe.value.selectedMembers]);
                    Object(n.useEffect)((function() {
                        "CREATE_NEW_GROUP" !== ve && be(!0)
                    }), [ve]), Object(n.useEffect)((function() {
                        "CREATE_NEW_GROUP" === ve && (null == z ? void 0 : z.managers) && Promise.all(z.managers.map((function(e) {
                            var t = e.userId;
                            return _.f.getUserInfo(t).then(Za)
                        }))).then(nt)
                    }), [ve, z.managers]), Object(n.useEffect)((function() {
                        "CREATE_NEW_GROUP" === ve && (Fe.value.email || _.f.getRandomEmail("groups").then((function(e) {
                            Fe.update({
                                useEmail: !0,
                                email: e.split("@")[0]
                            })
                        })))
                    }), [ve]), Object(n.useEffect)((function() {
                        if ("CREATE_NEW_GROUP" === ve) {
                            if (Te({
                                    groupName: ""
                                }), !Fe.value.groupName.trim()) return Te({
                                groupName: w.a.t("org.restoreorgdata.step2.grp.groupname.ertxt.none")
                            });
                            $e(Fe.value.groupName)
                        }
                    }), [ve, Fe.value.groupName]), Object(n.useEffect)((function() {
                        if ("CREATE_NEW_GROUP" === ve) return Te({
                            email: ""
                        }), Fe.value.email.trim() ? Fe.value.email.endsWith(".") || Fe.value.email.match(/\.{2,}/) ? Te({
                            email: w.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule3")
                        }) : void ze("".concat(Fe.value.email, "@").concat(Y)) : Te({
                            email: w.a.t("grp.edit.alert.mailinglist.required")
                        })
                    }), [ve, Fe.value.email]), Object(n.useEffect)((function() {
                        Fe.value.orgUnitNameInput && We(Fe.value.orgUnitNameInput)
                    }), [Fe.value.orgUnitNameInput]), Object(n.useEffect)((function() {
                        Fe.value.managerNameInput && Xe(Fe.value.managerNameInput)
                    }), [Fe.value.managerNameInput]), Object(n.useEffect)((function() {
                        Fe.value.memberNameInput && Ye(Fe.value.memberNameInput)
                    }), [Fe.value.memberNameInput]);
                    var $e = Object(n.useCallback)((function(e) {
                            return _.f.isValidGroupName(e).then((function(e) {
                                return be(!1), e
                            })).catch((function(e) {
                                var t;
                                if (fe && "DUPLICATED" === (null === (t = e.response.data) || void 0 === t ? void 0 : t.code)) return Fe.update({
                                    groupName: Qa(Fe.value.groupName)
                                });
                                Te({
                                    groupName: Et(e)
                                })
                            }))
                        }), [fe, ve, Fe.value.groupName]),
                        ze = Object(n.useMemo)((function() {
                            return function(e) {
                                return _.f.isValidOrgunitEmail(e).catch((function(e) {
                                    Te({
                                        email: ht(e)
                                    })
                                }))
                            }
                        }), []),
                        We = Object(n.useMemo)((function() {
                            return m()((function(e) {
                                return _.f.getOrgunits({
                                    name: e,
                                    isDetail: !1
                                }).then((function(e) {
                                    var t = e.data;
                                    Ne(t.results)
                                }))
                            }), 275)
                        }), []),
                        Xe = Object(n.useMemo)((function() {
                            return m()((function(e) {
                                return _.f.search(Object.assign({
                                    excludeAdditionalUser: !0,
                                    keyword: e,
                                    kinds: ["DOMAIN_USER"],
                                    searchOnlyDomain: !1
                                }, Re.a)).then((function(e) {
                                    var t = e.data;
                                    ke(t.results.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            type: (t = e.kind, "DOMAIN_USER" === t ? "USER" : "DOMAIN_ORGUNIT" === t ? "ORGUNIT" : "GROUP")
                                        });
                                        var t
                                    })))
                                }))
                            }), 275)
                        }), []),
                        Ye = Object(n.useMemo)((function() {
                            return m()((function(e) {
                                return _.f.search(Object.assign({
                                    excludeAdditionalUser: !1,
                                    keyword: e,
                                    kinds: ["DOMAIN_USER", "DOMAIN_ORGUNIT", "DOMAIN_GROUPS"],
                                    searchOnlyDomain: !1
                                }, Re.a)).then((function(e) {
                                    var t = e.data;
                                    Se(t.results.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            type: (t = e.kind, "DOMAIN_USER" === t ? "USER" : "DOMAIN_ORGUNIT" === t ? "ORGUNIT" : "GROUP")
                                        });
                                        var t
                                    })))
                                }))
                            }), 275)
                        }), []),
                        Je = function(e) {
                            return function() {
                                return le === e ? se(null) : e <= ue ? se(e) : void Object($.c)({
                                    title: w.a.t("domain.layer.msg.completeformerstep"),
                                    onConfirm: $.c.close
                                })
                            }
                        },
                        Ze = function() {
                            if (null !== le) {
                                var e = le + 1;
                                se(e), e > ue && me(e)
                            }
                        },
                        Qe = function(e) {
                            return function(t) {
                                var a = t.currentTarget;
                                return $a(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (a.checked) {
                                                    t.next = 2;
                                                    break
                                                }
                                                return t.abrupt("return");
                                            case 2:
                                                if (t.prev = 2, !(ue > za)) {
                                                    t.next = 6;
                                                    break
                                                }
                                                return t.next = 6, Object($.c)((function(e, t) {
                                                    return {
                                                        title: w.a.t("org.restoreorgdata.alert.re.tit"),
                                                        description: w.a.t("org.restoreorgdata.alert.re.desc"),
                                                        onCancel: t,
                                                        onConfirm: e
                                                    }
                                                }));
                                            case 6:
                                                Ee(e), me(za), Fe.reset();
                                            case 9:
                                                return t.prev = 9, $.c.close(), t.finish(9);
                                            case 12:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t, null, [
                                        [2, , 9, 12]
                                    ])
                                })))
                            }
                        },
                        et = function(e) {
                            return function() {
                                Fe.update({
                                    selectedOrgUnit: e
                                }), Ne([])
                            }
                        },
                        tt = function(e) {
                            return function() {
                                _.f.getOrgunit(e).then((function(e) {
                                    var t = e.data;
                                    Fe.update({
                                        selectedOrgUnit: t
                                    }), Pe.close()
                                }))
                            }
                        },
                        at = function(e) {
                            return function() {
                                return $a(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                Be.close(), nt(e);
                                            case 2:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        },
                        nt = function(e) {
                            return $a(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            Fe.update({
                                                selectedManagers: Fe.value.selectedManagers.filter((function(t) {
                                                    var a = t.id;
                                                    return e.every((function(e) {
                                                        return e.id !== a
                                                    }))
                                                })).concat(e),
                                                selectedMembers: Fe.value.selectedMembers.filter((function(t) {
                                                    var a = t.id;
                                                    return e.every((function(e) {
                                                        return e.id !== a
                                                    }))
                                                })).concat(e.map((function(e) {
                                                    return Object.assign(Object.assign({}, e), {
                                                        type: "USER"
                                                    })
                                                })))
                                            });
                                        case 1:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        rt = function(e) {
                            return function() {
                                return $a(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var a;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                Ge.close(), a = e.map((function(e) {
                                                    var t = "DOMAIN_USER" === e.kind ? "USER" : "DOMAIN_ORGUNIT" === e.kind ? "ORGUNIT" : "GROUP";
                                                    return Object.assign(Object.assign({}, e), {
                                                        type: t
                                                    })
                                                })), Fe.update({
                                                    selectedMembers: Fe.value.selectedMembers.filter((function(e) {
                                                        var t = e.id;
                                                        return a.every((function(e) {
                                                            return e.id !== t
                                                        }))
                                                    })).concat(a)
                                                });
                                            case 3:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        },
                        ot = function(e) {
                            Fe.update({
                                managerNameInput: "",
                                selectedManagers: Fe.value.selectedManagers.filter((function(t) {
                                    return t.id !== e.id
                                })).concat(e),
                                selectedMembers: Fe.value.selectedMembers.filter((function(t) {
                                    return t.id !== e.id
                                })).concat(e)
                            }), ke([])
                        },
                        lt = function(e) {
                            return function() {
                                ot(e)
                            }
                        },
                        ct = function(e) {
                            return function() {
                                Fe.update({
                                    selectedManagers: Fe.value.selectedManagers.filter((function(t) {
                                        return t !== e
                                    }))
                                })
                            }
                        },
                        st = function(e) {
                            Fe.update({
                                memberNameInput: "",
                                selectedMembers: Fe.value.selectedMembers.filter((function(t) {
                                    return t.id !== e.id
                                })).concat(e)
                            }), Se([])
                        },
                        it = function(e) {
                            return function() {
                                st(e)
                            }
                        },
                        ut = function(e) {
                            return function() {
                                Fe.update({
                                    selectedMembers: Fe.value.selectedMembers.filter((function(t) {
                                        return t !== e
                                    }))
                                })
                            }
                        },
                        mt = Object(n.useMemo)((function() {
                            return Math.min(64, 89 - Y.length)
                        }), [Y]),
                        dt = Ka(Object(n.useState)(0), 2),
                        ft = dt[0],
                        bt = dt[1],
                        gt = Ka(en((function() {
                            De({
                                orgUnit: !1
                            })
                        })), 2),
                        pt = gt[0],
                        vt = gt[1];
                    Object(n.useLayoutEffect)((function() {
                        qe && (bt(0), Object(we.a)(vt.current, 0))
                    }), [qe]);
                    var yt = function(e) {
                            return function() {
                                bt(e)
                            }
                        },
                        Nt = Ka(Object(n.useState)(0), 2),
                        Ot = Nt[0],
                        _t = Nt[1],
                        kt = Ka(en((function() {
                            De({
                                member: !1
                            })
                        })), 2),
                        jt = kt[0],
                        wt = kt[1];
                    Object(n.useLayoutEffect)((function() {
                        Ke && (_t(0), Object(we.a)(wt.current, 0))
                    }), [Ke]);
                    var Ut = function(e) {
                            return function() {
                                _t(e)
                            }
                        },
                        Ct = Ka(Object(n.useState)(0), 2),
                        St = Ct[0],
                        xt = Ct[1],
                        Rt = Ka(en((function() {
                            De({
                                manager: !1
                            })
                        })), 2),
                        It = Rt[0],
                        Tt = Rt[1];
                    Object(n.useLayoutEffect)((function() {
                        He && (xt(0), Object(we.a)(Tt.current, 0))
                    }), [He]);
                    var At = function(e) {
                            return function() {
                                xt(e)
                            }
                        },
                        Mt = ae.dlSync && p.f;
                    return r.a.createElement(s.d, {
                        className: "member",
                        title: w.a.t("org.restoreorgdata.pgtit"),
                        guide: "/adm-mbrorg-rstqm",
                        onLeave: function(e) {
                            if (ge.current) return e();
                            Object($.c)({
                                title: w.a.t("org.restoreorgdata.alert.confirmexit.tit"),
                                description: w.a.t("org.restoreorgdata.alert.confirmexit.desc"),
                                onCancel: $.c.close,
                                onConfirm: function() {
                                    $.c.close(), e()
                                }
                            })
                        }
                    }, r.a.createElement("ol", {
                        className: "lw_step_box"
                    }, r.a.createElement("li", {
                        className: O()("item", {
                            fold: le !== za,
                            disactive: ue < za
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, w.a.t("org.restoreorgdata.step1.header")), r.a.createElement("span", {
                        className: "selected_option"
                    }, "SELECT_ORG_UNIT" === ve ? w.a.t("org.restoreorgdata.history.opn.org") : w.a.t("org.restoreorgdata.history.opn.grp")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Je(za)
                    }, r.a.createElement("i", null, w.a.t("common.opn.open"))), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "restore_method"
                    }, r.a.createElement("div", {
                        className: "option_item"
                    }, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "password_method",
                        id: "password_method01",
                        checked: "SELECT_ORG_UNIT" === ve,
                        disabled: G("orgunit.restore.toorgunit"),
                        onChange: Qe("SELECT_ORG_UNIT")
                    }), r.a.createElement("label", {
                        htmlFor: "password_method01"
                    }, w.a.t("org.restoreorgdata.step1.opn.org.tit"))), r.a.createElement("p", {
                        className: "desc",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.step1.opn.org.desc")
                        }
                    })), r.a.createElement("div", {
                        className: "option_item"
                    }, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "password_method",
                        id: "password_method02",
                        disabled: Mt,
                        checked: "CREATE_NEW_GROUP" === ve,
                        onChange: Qe("CREATE_NEW_GROUP")
                    }), r.a.createElement("label", {
                        htmlFor: "password_method02"
                    }, w.a.t("org.restoreorgdata.step1.opn.grp.tit"))), Mt ? r.a.createElement("p", {
                        className: "desc alert"
                    }, w.a.t("org.restoreorgdata.step1.opn.grp.integration")) : r.a.createElement("p", {
                        className: "desc",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.step1.opn.grp.desc", {
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: Ze
                    }, w.a.t("common.next"))))), "CREATE_NEW_GROUP" === ve && r.a.createElement("li", {
                        className: O()("item", {
                            fold: le !== Wa,
                            disactive: ue < Wa
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, w.a.t("org.restoreorgdata.step2.grp.header")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Je(Wa)
                    }, r.a.createElement("i", null, w.a.t("common.opn.fold"))), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "add_new_group"
                    }, r.a.createElement("p", {
                        className: "noti"
                    }, r.a.createElement("em", {
                        className: "emp"
                    }, w.a.t("mmbr.mmbrinfo.required"))), r.a.createElement("div", {
                        className: "lw_table tb_rows"
                    }, r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, r.a.createElement("em", {
                        className: "emp"
                    }, w.a.t("mmbr.mmbrinfo.required")), w.a.t("companyinfo.lbl.groupname")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: O()("lw_input", {
                            invalid: Ie.groupName
                        }),
                        placeholder: w.a.t("org.restoreorgdata.orgname.plhd"),
                        value: Fe.value.groupName,
                        onChange: Fe.handleChange.groupName,
                        maxLength: 100
                    })), Ie.groupName && r.a.createElement("p", {
                        className: "msg_alert"
                    }, r.a.createElement("em", null, Ie.groupName)))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, r.a.createElement("em", {
                        className: "emp"
                    }, w.a.t("mmbr.mmbrinfo.required")), w.a.t("org.restoreorgdata.step2.grp.master.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "box srch_member"
                    }, r.a.createElement("div", {
                        className: "task"
                    }, r.a.createElement("input", {
                        type: "text",
                        placeholder: w.a.t("home.addboard.manager.plhd"),
                        ref: It,
                        value: Fe.value.managerNameInput,
                        onChange: Fe.handleChange.managerNameInput,
                        onFocus: function() {
                            return De({
                                manager: !0
                            })
                        },
                        onBlur: function() {
                            ce.isIE && document.activeElement === Tt.current || De({
                                manager: !1
                            })
                        },
                        onKeyDown: function(e) {
                            if (He) {
                                var t = Tt.current;
                                if (38 === e.keyCode) {
                                    e.preventDefault();
                                    var a = Math.max(St - 1, 0);
                                    return xt(a), void Object(we.a)(t, a)
                                }
                                if (40 === e.keyCode) {
                                    e.preventDefault();
                                    var n = Math.min(St + 1, _e.length - 1);
                                    return xt(n), void Object(we.a)(t, n)
                                }
                                13 === e.keyCode && ot(_e[St])
                            }
                        }
                    }), r.a.createElement("button", {
                        type: "button",
                        onClick: Be.open
                    }, w.a.t("contact.pgtit")), He && r.a.createElement("ul", {
                        className: "member_list",
                        style: {
                            display: "block"
                        },
                        ref: Tt,
                        tabIndex: ce.isIE ? -1 : void 0
                    }, _e.map((function(e, t) {
                        return r.a.createElement(Ce, Object.assign({
                            key: "".concat(e.domainId).concat(e.id),
                            usePhoto: !0,
                            selected: St === t,
                            onClick: lt(e),
                            onMouseMove: At(t)
                        }, e))
                    })))), r.a.createElement("ul", {
                        className: "member_list results"
                    }, Fe.value.selectedManagers.map((function(e) {
                        return r.a.createElement(Ce, Object.assign({
                            key: "".concat(e.domainId).concat(e.id),
                            usePhoto: !0,
                            onClickDelete: ct(e)
                        }, e))
                    }))), Fe.value.selectedManagers.length > 0 && r.a.createElement("p", {
                        className: "caption ft"
                    }, r.a.createElement("strong", null, Fe.value.selectedManagers[0].name), " ", Fe.value.selectedManagers.length > 1 && r.a.createElement(ee.a, {
                        i18nKey: "org.restoreorgdata.extrammbr.lbl",
                        values: {
                            N: Fe.value.selectedManagers.length - 1
                        }
                    }))))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, w.a.t("form.general.recipient.opn.mmbr")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "box srch_member"
                    }, r.a.createElement("div", {
                        className: "task"
                    }, r.a.createElement("input", {
                        type: "text",
                        placeholder: w.a.t("home.addboard.manager.plhd"),
                        ref: jt,
                        value: Fe.value.memberNameInput,
                        onChange: Fe.handleChange.memberNameInput,
                        onFocus: function() {
                            return De({
                                member: !0
                            })
                        },
                        onBlur: function() {
                            ce.isIE && document.activeElement === wt.current || De({
                                member: !1
                            })
                        },
                        onKeyDown: function(e) {
                            if (Ke) {
                                var t = wt.current;
                                if (38 === e.keyCode) {
                                    e.preventDefault();
                                    var a = Math.max(Ot - 1, 0);
                                    return _t(a), void Object(we.a)(t, a)
                                }
                                if (40 === e.keyCode) {
                                    e.preventDefault();
                                    var n = Math.min(Ot + 1, Ue.length - 1);
                                    return _t(n), void Object(we.a)(t, n)
                                }
                                13 === e.keyCode && st(Ue[Ot])
                            }
                        }
                    }), r.a.createElement("button", {
                        type: "button",
                        onClick: Ge.open
                    }, w.a.t("contact.pgtit")), Ke && r.a.createElement("ul", {
                        className: "member_list",
                        style: {
                            display: "block"
                        },
                        ref: wt,
                        tabIndex: ce.isIE ? -1 : void 0
                    }, Ue.map((function(e, t) {
                        return r.a.createElement(Ce, Object.assign({
                            key: "".concat(e.domainId).concat(e.id),
                            usePhoto: !0,
                            selected: Ot === t,
                            onClick: it(e),
                            onMouseMove: Ut(t)
                        }, e))
                    })))), r.a.createElement("ul", {
                        className: "member_list results"
                    }, Fe.value.selectedMembers.map((function(e) {
                        return r.a.createElement(Ce, Object.assign({
                            key: "".concat(e.domainId).concat(e.id),
                            usePhoto: !0,
                            onClickDelete: ut(e)
                        }, e))
                    }))), Le > 0 && r.a.createElement("p", {
                        className: "caption ft",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.totalmmbr.desc", {
                                N: Le
                            })
                        }
                    })))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, w.a.t("message.general.function.header")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "box fm_func"
                    }, r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, w.a.t("message.pgtit")), r.a.createElement("span", {
                        className: "value"
                    }, z.messageUse ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "cnt"
                    }, Object(Q.e)(z.messageUsage)), "GB") : r.a.createElement(r.a.Fragment, null, w.a.t("common.notuse")))), r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.subfunc.note.lbl")
                        }
                    }), r.a.createElement("span", {
                        className: "value"
                    }, z.noteUse ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "cnt"
                    }, Object(Q.e)(z.noteUsage)), "GB") : r.a.createElement(r.a.Fragment, null, w.a.t("common.notuse")))), r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.subfunc.calender.lbl")
                        }
                    }), r.a.createElement("span", {
                        className: "value"
                    }, z.calendarUse ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "cnt"
                    }, Object(Q.e)(z.calendarUsage)), "GB") : r.a.createElement(r.a.Fragment, null, w.a.t("common.notuse")))), r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.subfunc.task.lbl")
                        }
                    }), r.a.createElement("span", {
                        className: "value"
                    }, z.taskUse ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "cnt"
                    }, Object(Q.e)(z.taskUsage)), "GB") : r.a.createElement(r.a.Fragment, null, w.a.t("common.notuse")))), p.c && r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.subfunc.folder.lbl")
                        }
                    }), r.a.createElement("span", {
                        className: "value"
                    }, z.folderUse ? r.a.createElement(r.a.Fragment, null, r.a.createElement("em", {
                        className: "cnt"
                    }, Object(Q.e)(z.folderUsage)), "GB") : r.a.createElement(r.a.Fragment, null, w.a.t("common.notuse"))))), te.has("mail") && r.a.createElement("div", {
                        className: "box fm_func"
                    }, r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, w.a.t("org.mailinglist.lbl")), r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "func_note",
                        checked: Fe.value.useEmail,
                        onChange: Fe.handleChange.useEmail
                    }), r.a.createElement("label", {
                        htmlFor: "func_note"
                    }, "toggle button")), Fe.value.useEmail && r.a.createElement("div", {
                        className: "func has_depth"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, r.a.createElement("i", null, w.a.t("org.restoreorgdata.subfunc.lbl"))), r.a.createElement("input", {
                        type: "text",
                        className: O()("lw_input w_limit", {
                            invalid: Ie.email
                        }),
                        placeholder: "ID",
                        value: Fe.value.email,
                        onChange: Fe.handleChange.email,
                        maxLength: mt
                    }), r.a.createElement("strong", {
                        className: "domain"
                    }, "@", Y), Ie.email && r.a.createElement("p", {
                        className: "msg_alert"
                    }, r.a.createElement("em", null, Ie.email))))))), r.a.createElement("ul", {
                        className: "lw_note_list"
                    }, r.a.createElement("li", {
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.step2.grp.notify1")
                        }
                    }), r.a.createElement("li", null, w.a.t("org.restoreorgdata.step2.grp.notify2")))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: !Ve,
                        onClick: function() {
                            return $a(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a, n, r, o, l, c, s, i, u;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return u = function() {
                                                var e = {
                                                    managers: Fe.value.selectedManagers.map((function(e) {
                                                        return {
                                                            domainId: Number(e.domainId || J),
                                                            id: e.id,
                                                            type: "USER"
                                                        }
                                                    })),
                                                    members: Fe.value.selectedMembers.map((function(e) {
                                                        return {
                                                            domainId: Number(e.domainId || J),
                                                            id: e.id,
                                                            type: e.type
                                                        }
                                                    })),
                                                    name: Fe.value.groupName
                                                };
                                                return Fe.value.useEmail && Fe.value.email && (e.email = "".concat(Fe.value.email, "@").concat(Y)), _.f.restoreTeamToNewGroup(z.restoreId, e)
                                            }, e.prev = 1, e.next = 4, u();
                                        case 4:
                                            return e.next = 6, Object($.c)((function(e) {
                                                return {
                                                    title: w.a.t("org.restoreorgdata.alert.success.grp.tit"),
                                                    description: w.a.t("org.restoreorgdata.alert.success.grp.desc"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 6:
                                            B(), ge.current = !0, K(), e.next = 24;
                                            break;
                                        case 11:
                                            e.prev = 11, e.t0 = e.catch(1), c = null !== (n = null === (a = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data) || void 0 === a ? void 0 : a.code) && void 0 !== n ? n : "", s = null !== (l = null === (o = null === (r = e.t0.response) || void 0 === r ? void 0 : r.data) || void 0 === o ? void 0 : o.message) && void 0 !== l ? l : "", e.t1 = c, e.next = "EXCEEDED" === e.t1 ? 18 : "INVALID" === e.t1 ? 21 : 23;
                                            break;
                                        case 18:
                                            return i = function() {
                                                ge.current = !0
                                            }, W.open(i), e.abrupt("break", 24);
                                        case 21:
                                            return "managers" === s && Object($.c)({
                                                type: "alert",
                                                title: w.a.t("grp.alert.max.manager.tit"),
                                                onConfirm: $.c.close
                                            }), e.abrupt("break", 24);
                                        case 23:
                                            Object($.c)({
                                                title: w.a.t("org.restoreorgdata.alert.fail.org.tit2"),
                                                description: w.a.t("org.restoreorgdata.alert.fail.org.desc"),
                                                onConfirm: $.c.close
                                            });
                                        case 24:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [1, 11]
                                ])
                            })))
                        }
                    }, w.a.t("org.restoreorgdata.grp.btn"))))), "SELECT_ORG_UNIT" === ve && r.a.createElement(r.a.Fragment, null, r.a.createElement("li", {
                        className: O()("item", {
                            fold: le !== Xa,
                            disactive: ue < Xa
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, w.a.t("mmbr.selectorg.lyrtit")), r.a.createElement("span", {
                        className: "selected_option"
                    }, null === (f = Fe.value.selectedOrgUnit) || void 0 === f ? void 0 : f.name), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Je(Xa)
                    }, r.a.createElement("i", null, w.a.t("common.opn.fold"))), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "choose_group"
                    }, r.a.createElement("span", {
                        className: "tf_cover"
                    }, r.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        ref: pt,
                        placeholder: w.a.t("org.restoreorgdata.step2.org.search.plhd"),
                        value: (null === (v = null === (g = null === (b = Fe.value.selectedOrgUnit) || void 0 === b ? void 0 : b.i18nNames) || void 0 === g ? void 0 : g.find((function(e) {
                            return e.language === Zt.a
                        }))) || void 0 === v ? void 0 : v.name) || (null === (E = Fe.value.selectedOrgUnit) || void 0 === E ? void 0 : E.name) || Fe.value.orgUnitNameInput,
                        onChange: Fe.handleChange.orgUnitNameInput,
                        onFocus: function() {
                            return De({
                                orgUnit: !0
                            })
                        },
                        onBlur: function() {
                            ce.isIE && document.activeElement === vt.current || De({
                                orgUnit: !1
                            })
                        },
                        onKeyDown: function(e) {
                            if (qe) {
                                var t = vt.current;
                                if (38 === e.keyCode) {
                                    e.preventDefault();
                                    var a = Math.max(ft - 1, 0);
                                    return bt(a), void Object(we.a)(t, a)
                                }
                                if (40 === e.keyCode) {
                                    e.preventDefault();
                                    var n = Math.min(ft + 1, ye.length - 1);
                                    return bt(n), void Object(we.a)(t, n)
                                }
                                13 === e.keyCode && (Fe.update({
                                    selectedOrgUnit: ye[ft]
                                }), Ne([]))
                            }
                        }
                    }), Fe.value.selectedOrgUnit && r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: function() {
                            Fe.update({
                                selectedOrgUnit: null,
                                orgUnitNameInput: ""
                            }), me(Xa)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, w.a.t("bot.selected.delete"))), qe && r.a.createElement("div", {
                        className: "ly_context autocomplete",
                        style: {
                            top: "100%"
                        },
                        ref: vt,
                        tabIndex: ce.isIE ? -1 : void 0
                    }, r.a.createElement("ul", null, ye.map((function(e, t) {
                        return r.a.createElement("li", {
                            key: e.id,
                            className: O()({
                                selected: ft === t
                            }),
                            onMouseMove: yt(t)
                        }, r.a.createElement("a", {
                            href: "#",
                            onMouseDown: Object(Z.a)(et(e))
                        }, e.name))
                    }))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_org_tree",
                        onClick: Pe.open
                    }, w.a.t("audit.mon.layer.form.contact")), r.a.createElement("span", {
                        className: "check_cover"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "checkbox1",
                        checked: Fe.value.allowCheckbox1,
                        onChange: Fe.handleChange.allowCheckbox1
                    }), r.a.createElement("label", {
                        htmlFor: "checkbox1",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.step2.org.notify1")
                        }
                    })), r.a.createElement("span", {
                        className: "check_cover"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "checkbox2",
                        checked: Fe.value.allowCheckbox2,
                        onChange: Fe.handleChange.allowCheckbox2
                    }), r.a.createElement("label", {
                        htmlFor: "checkbox2",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.step2.org.notify2")
                        }
                    }))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        disabled: !Fe.value.selectedOrgUnit || !Fe.value.allowCheckbox1 || !Fe.value.allowCheckbox2,
                        onClick: Ze
                    }, w.a.t("common.next"))))), r.a.createElement("li", {
                        className: O()("item", {
                            fold: le !== Ya,
                            disactive: ue < Ya
                        })
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, w.a.t("org.data.recovery.link")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold",
                        onClick: Je(Ya)
                    }, r.a.createElement("i", null, w.a.t("common.opn.fold"))), r.a.createElement("div", {
                        className: "box"
                    }, r.a.createElement("div", {
                        className: "restore_confirm"
                    }, r.a.createElement("p", {
                        className: "heading_txt",
                        dangerouslySetInnerHTML: {
                            __html: w.a.t("org.restoreorgdata.step3.org.summary", {
                                teamName1: '<span class="group_name">'.concat(z.teamName, "</span>"),
                                teamName2: '<span class="group_name">'.concat(null === (y = Fe.value.selectedOrgUnit) || void 0 === y ? void 0 : y.name, "</span>"),
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), r.a.createElement("div", {
                        className: "restore_summary"
                    }, r.a.createElement("div", {
                        className: "group_info"
                    }, r.a.createElement("strong", {
                        className: "group_name"
                    }, z.teamName), r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("common.service.message")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !z.messageUse
                        })
                    }, z.messageUse ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(z.messageUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("common.service.note")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !z.noteUse
                        })
                    }, z.noteUse ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(z.noteUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("org.orginfo.opn.cal")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !z.calendarUse
                        })
                    }, z.calendarUse ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(z.calendarUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("org.orginfo.opn.task")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !z.taskUse
                        })
                    }, z.taskUse ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(z.taskUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))), p.c && r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("teamgroup.folder.header")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !z.folderUse
                        })
                    }, z.folderUse ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(z.folderUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))))), r.a.createElement("div", {
                        className: "group_info to"
                    }, r.a.createElement("strong", {
                        className: "group_name"
                    }, null === (N = Fe.value.selectedOrgUnit) || void 0 === N ? void 0 : N.name), r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("common.service.message")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !(null === (k = Fe.value.selectedOrgUnit) || void 0 === k ? void 0 : k.messageUse)
                        })
                    }, (null === (j = Fe.value.selectedOrgUnit) || void 0 === j ? void 0 : j.messageUse) ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(null === (U = Fe.value.selectedOrgUnit) || void 0 === U ? void 0 : U.messageUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("common.service.note")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !(null === (C = Fe.value.selectedOrgUnit) || void 0 === C ? void 0 : C.noteUse)
                        })
                    }, (null === (S = Fe.value.selectedOrgUnit) || void 0 === S ? void 0 : S.noteUse) ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(null === (x = Fe.value.selectedOrgUnit) || void 0 === x ? void 0 : x.noteUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("org.orginfo.opn.cal")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !(null === (R = Fe.value.selectedOrgUnit) || void 0 === R ? void 0 : R.calendarUse)
                        })
                    }, (null === (I = Fe.value.selectedOrgUnit) || void 0 === I ? void 0 : I.calendarUse) ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(null === (T = Fe.value.selectedOrgUnit) || void 0 === T ? void 0 : T.calendarUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("org.orginfo.opn.task")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !(null === (A = Fe.value.selectedOrgUnit) || void 0 === A ? void 0 : A.taskUse)
                        })
                    }, (null === (M = Fe.value.selectedOrgUnit) || void 0 === M ? void 0 : M.taskUse) ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(null === (D = Fe.value.selectedOrgUnit) || void 0 === D ? void 0 : D.taskUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse")))), p.c && r.a.createElement("li", null, r.a.createElement("span", {
                        className: "svc_name"
                    }, w.a.t("teamgroup.folder.header")), r.a.createElement("span", {
                        className: O()({
                            state: H,
                            unused: !(null === (F = Fe.value.selectedOrgUnit) || void 0 === F ? void 0 : F.folderUse)
                        })
                    }, (null === (L = Fe.value.selectedOrgUnit) || void 0 === L ? void 0 : L.folderUse) ? r.a.createElement(r.a.Fragment, null, w.a.t("common.use"), " (", r.a.createElement("em", {
                        className: "count"
                    }, Object(Q.e)(null === (P = Fe.value.selectedOrgUnit) || void 0 === P ? void 0 : P.folderUsage)), " ", "GB)") : "".concat(w.a.t("common.notuse"))))), r.a.createElement("span", {
                        className: "warn"
                    }, w.a.t("org.restoreorgdata.step3.org.notify"))))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return $a(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return t = function() {
                                                return _.f.restoreTeamToOrgunit(z.restoreId, Fe.value.selectedOrgUnit.id)
                                            }, e.prev = 1, e.next = 4, t();
                                        case 4:
                                            return e.next = 6, Object($.c)((function(e) {
                                                return {
                                                    title: w.a.t("org.restoreorgdata.alert.success.org.tit"),
                                                    description: w.a.t("org.restoreorgdata.alert.success.org.desc"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 6:
                                            B(), ge.current = !0, K(), e.next = 14;
                                            break;
                                        case 11:
                                            e.prev = 11, e.t0 = e.catch(1), Object($.c)({
                                                title: w.a.t("org.restoreorgdata.alert.fail.org.tit"),
                                                description: w.a.t("org.restoreorgdata.alert.fail.org.desc"),
                                                onConfirm: $.c.close
                                            });
                                        case 14:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [1, 11]
                                ])
                            })))
                        }
                    }, w.a.t("org.data.recovery.link"))))))))
                };

            function Za(e) {
                var t, a, n = e.data,
                    r = n.organizations.find((function(e) {
                        return e.represent
                    })),
                    o = null == r ? void 0 : r.orgUnits.find((function(e) {
                        return e.represent
                    }));
                return Object.assign(Object.assign({}, n), {
                    accountId: (null == r ? void 0 : r.accountId) || "",
                    i18nName: "".concat((null === (t = n.i18nNames[0]) || void 0 === t ? void 0 : t.lastName) || "").concat((null === (a = n.i18nNames[0]) || void 0 === a ? void 0 : a.firstName) || ""),
                    levelName: n.levelName || "",
                    name: "".concat(n.name.lastName || "").concat(n.name.firstName || ""),
                    organizationName: (null == r ? void 0 : r.name) || "",
                    positionName: (null == o ? void 0 : o.positionName) || "",
                    orgUnitName: o.name,
                    type: "USER"
                })
            }

            function Qa(e) {
                var t = /\([0-9]+\)$/;
                if (t.test(e)) {
                    var a = e.match(t),
                        n = Number(a[0].slice(1, -1));
                    return e.replace(t, "(".concat(n + 1, ")"))
                }
                return "".concat(e, "(1)")
            }

            function en(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                    a = Object(n.useRef)(null),
                    r = Object(n.useRef)(null);
                return Object(n.useEffect)((function() {
                    var t = function(t) {
                        var n, o;
                        ce.isIE && e && (a.current || r.current) && ((null === (n = a.current) || void 0 === n ? void 0 : n.contains(t.target)) || (null === (o = r.current) || void 0 === o ? void 0 : o.contains(t.target)) || e())
                    };
                    return document.body.addEventListener("mousedown", t),
                        function() {
                            document.body.removeEventListener("mousedown", t)
                        }
                }), t), [a, r]
            }

            function tn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, o, l, c = [],
                            s = !0,
                            i = !1;
                        try {
                            if (o = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                s = !1
                            } else
                                for (; !(s = (n = o.call(a)).done) && (c.push(n.value), c.length !== t); s = !0);
                        } catch (e) {
                            i = !0, r = e
                        } finally {
                            try {
                                if (!s && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (i) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return an(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? an(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function an(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var nn = function(e, t, a, n) {
                return new(a || (a = Promise))((function(r, o) {
                    function l(e) {
                        try {
                            s(n.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function c(e) {
                        try {
                            s(n.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function s(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                            e(t)
                        }))).then(l, c)
                    }
                    s((n = n.apply(e, t || [])).next())
                }))
            };

            function rn() {
                var e = this,
                    t = Object(o.a)().t,
                    a = Object(i.b)().isBlocked,
                    l = Object(s.f)(),
                    u = Object(c.e)().data,
                    N = u.domainSyncConfig,
                    O = u.gsaasProducts,
                    _ = p.e || O.has([E.e.CORE, E.e.WORKS]),
                    k = tn(Object(h.d)(null), 3),
                    j = k[0],
                    w = k[1],
                    U = k[2],
                    C = tn(Object(b.a)(j), 3),
                    S = C[0],
                    x = C[1],
                    R = C[2],
                    I = Object(n.useMemo)((function() {
                        return !(!S.added && !S.removed)
                    }), [S]),
                    T = function() {
                        return nn(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, la();
                                    case 2:
                                        t = e.sent, U(t), x(t);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    };
                Object(n.useEffect)((function() {
                    j ? v.a.hide() : (v.a.show(), T())
                }), [!!j]);
                var A = tn(Object(n.useState)(Wt.DEFAULT), 2),
                    M = A[0],
                    D = A[1],
                    F = tn(Object(n.useState)(!1), 2),
                    L = F[0],
                    B = F[1],
                    G = tn(Object(n.useState)(!1), 2),
                    q = G[0],
                    H = G[1],
                    K = Object(d.a)({
                        keyword: "",
                        name: "",
                        email: "",
                        userId: "",
                        userName: ""
                    }),
                    V = tn(Object(n.useState)([]), 2),
                    $ = V[0],
                    z = V[1],
                    W = Object(n.useCallback)(m()((function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {};
                        return ca(e).then((function(e) {
                            z(e), D(Wt.DEFAULT)
                        })).finally(t)
                    }), 275), []);
                Object(n.useEffect)((function() {
                    B(M !== Wt.DEFAULT)
                }), [M]);
                var X = function() {
                    v.a.show(), setTimeout((function() {
                        Promise.all([T(), z([])]).finally(v.a.hide)
                    }), 500)
                };
                return r.a.createElement(r.a.Fragment, null, r.a.createElement(s.b, {
                    className: "member fix_layout",
                    title: t("lnb.mmbr.org"),
                    guide: "/adm-mbrorg-qm",
                    headless: L,
                    task: !a("orgunit") && r.a.createElement(r.a.Fragment, null, r.a.createElement(f.a, {
                        className: "lw_btn_drop btn_more",
                        label: t("mmbr.btn.more.dropdown")
                    }, !N.userSync && r.a.createElement(f.a.Item, {
                        onClick: function() {
                            return l.push("#batch-post")
                        }
                    }, t("mmbr.org.emptytxt.btn.bulkaddmmbr")), _ && r.a.createElement(f.a.Item, {
                        onClick: function() {
                            return l.push("#restore")
                        }
                    }, t("org.restoreorgdata.pgtit")), r.a.createElement(f.a.Item, {
                        onClick: function() {
                            return l.push("#download")
                        }
                    }, t("mmbr.org.download"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        disabled: N.userSync || M !== Wt.DEFAULT || !(null == j ? void 0 : j.orgUnits.length) || K.some((function(e) {
                            return e
                        })),
                        onClick: function() {
                            D(Wt.MOVE)
                        }
                    }, t("org.btn.moveorg")), !N.userSync && r.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            H(!0)
                        }
                    }, t("org.btn.addorg"))),
                    onLeave: function(t) {
                        return nn(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!I) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(y.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, j && r.a.createElement(g.b, null, r.a.createElement(Xt, {
                    gridMode: M,
                    orgUnits: j.orgUnits,
                    orgUnitChanged: I,
                    totalUsage: j.totalUsage,
                    totalCount: K.some((function(e) {
                        return e
                    })) ? $.length : j.totalCount,
                    searchForm: K,
                    searchResultOrgUnits: K.some((function(e) {
                        return e
                    })) ? $ : [],
                    onSubmit: function() {
                        v.a.show();
                        var e = {},
                            t = K.value.keyword.trim();
                        t && (e.keyword = t), W(e, (function() {
                            v.a.hide(), K.update({
                                keyword: t
                            })
                        }))
                    },
                    onSubmitDetail: function() {
                        v.a.show();
                        var e = {},
                            t = K.value.name.trim();
                        t && (e.name = t);
                        var a = K.value.email.trim();
                        a && (e.email = a);
                        var n = K.value.userId;
                        n && (e.userId = n), W(e, (function() {
                            v.a.hide(), K.update({
                                keyword: "",
                                name: t,
                                email: a,
                                userId: n
                            })
                        }))
                    },
                    onNeedReloadOrgUnits: X,
                    onNeedResetOrgUnits: function() {
                        return U(R)
                    },
                    onChangeGridMode: D,
                    onChangeOrgUnits: function(e) {
                        w({
                            orgUnits: e
                        })
                    }
                }))), r.a.createElement(s.e, {
                    hash: "#batch-post"
                }, r.a.createElement(Na, {
                    onNeedReloadOrgUnits: X
                })), r.a.createElement(s.e, {
                    hash: "#download"
                }, r.a.createElement(P, null)), _ && r.a.createElement(r.a.Fragment, null, r.a.createElement(s.e, {
                    hash: "#restore"
                }, r.a.createElement(qa, null)), r.a.createElement(s.e, {
                    hash: "#restore/:restoreId",
                    onBack: function() {
                        return l.push("#restore")
                    }
                }, r.a.createElement(Ja, {
                    onFinishRestore: T
                }))), q && r.a.createElement(St, {
                    onClose: function() {
                        return H(!1)
                    },
                    onNeedReloadOrgUnits: T
                }))
            }

            function on(e) {
                return function(e) {
                    if (Array.isArray(e)) return ln(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ln(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? ln(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ln(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var cn = function() {
                var e = Object(o.a)().t,
                    t = Object(c.e)().data.domainSyncConfig,
                    a = Object(i.b)().isBlocked;
                return r.a.createElement(s.c, {
                    breadcrumbs: [{
                        label: e("lnb.mmbr.mmbr")
                    }],
                    banners: [].concat(on(t.userSync ? [l.b.ORGUNIT_SYNC_STRICT] : []), on(a("orgunit") ? [l.b.WORKPLACE_APPOINTMENT] : []))
                }, r.a.createElement(rn, null))
            };
            t.default = function() {
                return r.a.createElement(i.a, null, r.a.createElement(cn, null))
            }
        }
    }
]);
//# sourceMappingURL=32.1d9e67c960d42003c31e.js.map