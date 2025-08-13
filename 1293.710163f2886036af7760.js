(window.webpackJsonp = window.webpackJsonp || []).push([
    [1293], {
        1981: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a
            }));
            var r = n(140);

            function a(e) {
                return r.DateTime.fromMillis(e).toFormat("yyyy-MM-dd HH:mm:ss")
            }
        },
        2495: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                i = n(214),
                c = n(139),
                o = n(1692),
                u = n(1731),
                l = n(141),
                s = n(1703),
                m = n(44),
                d = n(1693),
                f = n(216),
                v = n(1981);

            function b(e) {
                return (b = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function p(e, t, n) {
                return (t = function(e) {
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
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, c, o = [],
                            u = !0,
                            l = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = i.call(n)).done) && (o.push(r.value), o.length !== t); u = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return g(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var h = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function c(e) {
                            try {
                                u(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            try {
                                u(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function u(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        u((r = r.apply(e, t || [])).next())
                    }))
                },
                k = i.u.labels.Point,
                E = i.s.Head,
                w = i.s.Row,
                O = i.s.Cell,
                j = i.s.CheckboxCell,
                S = i.s.Body;
            t.default = function() {
                var e = Object(c.a)().t,
                    t = y(Object(r.useState)((function() {
                        return Symbol(Date.now())
                    })), 2),
                    n = t[0],
                    b = t[1],
                    g = Object(s.e)((function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return g.close()
                            }
                        }, e("common.close"))
                    })),
                    x = y(Object(r.useState)(1), 2),
                    C = x[0],
                    I = x[1],
                    N = y(Object(r.useState)([]), 2),
                    D = N[0],
                    R = N[1],
                    A = Object(r.useRef)(!0),
                    z = y(Object(f.c)((function() {
                        return h(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, r, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (null !== D) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", []);
                                    case 2:
                                        return t = Object.assign({
                                            cursor: 20 * (C - 1) + 1,
                                            count: 20
                                        }, D.length > 0 ? {
                                            userIdNoList: D
                                        } : {}), A.current = !0, e.next = 6, u.b.getFidoUserDevices(t);
                                    case 6:
                                        return n = e.sent, r = n.totalCount, a = n.fidoUserDeviceDTOList, A.current = !1, e.abrupt("return", [a, r]);
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [C, D, n], {
                        default: []
                    }), 2),
                    U = z[0],
                    P = z[1],
                    M = y(Object(r.useState)({}), 2),
                    T = M[0],
                    _ = M[1],
                    F = Object.entries(T).some((function(e) {
                        return e[1]
                    })),
                    B = !!(null == U ? void 0 : U.length) && (null == U ? void 0 : U.every((function(e) {
                        return T[e.credentialId]
                    }))),
                    H = y(Object(r.useState)(!1), 2),
                    J = H[0],
                    L = H[1],
                    q = y(Object(r.useState)(""), 2),
                    K = q[0],
                    $ = q[1],
                    G = Object(f.c)((function() {
                        return h(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (K) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return", []);
                                    case 2:
                                        return e.next = 4, l.f.search({
                                            keyword: K,
                                            searchOnlyDomain: !0,
                                            kinds: ["DOMAIN_USER"]
                                        });
                                    case 4:
                                        return t = e.sent, n = t.data, e.abrupt("return", n.results.map((function(e) {
                                            return {
                                                id: e.id,
                                                name: e.name,
                                                email: e.accountId,
                                                profileUrl: e.photoUrl,
                                                i18nName: e.i18nName,
                                                nickName: e.nickName,
                                                position: e.positionName,
                                                executive: e.executive,
                                                team: e.orgUnitName,
                                                corp: e.organizationName
                                            }
                                        })));
                                    case 7:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [K]),
                    Q = function() {
                        L(!1), V()
                    },
                    V = function() {
                        I(1), R([]), $("")
                    };
                return a.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.security")
                    }]
                }, a.a.createElement(d.b, {
                    className: "security fix_layout",
                    title: e("fidodevice.pgtit"),
                    guide: "/adm-secregdvc-qm"
                }, a.a.createElement("div", {
                    className: "security_view"
                }, a.a.createElement(i.s, null, J || !K ? a.a.createElement(i.u, {
                    labels: [a.a.createElement(a.a.Fragment, null, e("fidodevice.lbl.summary"), " ", a.a.createElement(k, null, P))],
                    tasks: [{
                        icon: "search",
                        onClick: function() {
                            return L(!0)
                        }
                    }]
                }) : a.a.createElement(i.v, {
                    keywords: [{
                        value: K
                    }],
                    resultCount: null != P ? P : 0,
                    tasks: [{
                        icon: "reset",
                        onClick: V
                    }],
                    onClickBack: Q
                }), F && a.a.createElement(i.t, {
                    tasks: [{
                        label: e("fidodevice.tableaction.remove"),
                        onClick: function() {
                            return h(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, a, i, c, o;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!((n = Object.entries(T).filter((function(e) {
                                                    return e[1]
                                                }))).length < 1)) {
                                                t.next = 3;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 3:
                                            return r = 1 === n.length, a = n.some((function(e) {
                                                var t = y(e, 1)[0],
                                                    n = U.find((function(e) {
                                                        return e.credentialId === t
                                                    }));
                                                return !!n && n.masterDevice
                                            })), i = e(a ? r ? "mmbr.device.fido.alert.removeP.tit" : "mmbr.device.fido.alert.removePs.tit" : "mmbr.device.fido.alert.remove.tit"), c = a ? [e("mmbr.device.fido.alert.remove.desc01"), e("mmbr.device.fido.alert.removeP.desc02"), e("mmbr.device.fido.alert.remove.desc03")] : [e("mmbr.device.fido.alert.remove.desc01"), e("mmbr.device.fido.alert.remove.desc02")], t.next = 9, Object(m.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: i,
                                                    description: c,
                                                    onCancel: t,
                                                    onDelete: e
                                                }
                                            }));
                                        case 9:
                                            return o = n.map((function(e) {
                                                return y(e, 1)[0]
                                            })), t.next = 12, u.b.unregisterFidoUserDevice(o);
                                        case 12:
                                            _({}), b(Symbol(Date.now()));
                                        case 14:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }]
                }), J && a.a.createElement(i.w, {
                    placeholder: e("mmbr.search.plhd"),
                    value: K,
                    onClickBack: Q,
                    onChange: $,
                    onSubmit: function() {
                        return h(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (K) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        return e.next = 4, l.f.search({
                                            keyword: K,
                                            searchOnlyDomain: !0,
                                            kinds: ["DOMAIN_USER"]
                                        });
                                    case 4:
                                        t = e.sent, (n = t.data).totalCount > 0 ? R(n.results.map((function(e) {
                                            return "".concat(e.id)
                                        }))) : R(null), L(!1);
                                    case 8:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    autoCompleteItems: G,
                    onSelectInAutoComplete: function(e) {
                        return h(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        I(1), R(["".concat(e.id)]), $(e.name), L(!1);
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    },
                    onClickOutside: function() {
                        L(!1), $("")
                    }
                }), a.a.createElement(E, {
                    style: {
                        paddingRight: "2px"
                    }
                }, a.a.createElement(w, null, a.a.createElement(j, {
                    checked: B,
                    onChange: function(e) {
                        var t, n = e.currentTarget;
                        _(Object.fromEntries(null !== (t = null == U ? void 0 : U.map((function(e) {
                            return [e.credentialId, n.checked]
                        }))) && void 0 !== t ? t : []))
                    }
                }), a.a.createElement(O, null, e("fidodevice.lbl.devicename")), a.a.createElement(O, {
                    size: "medium"
                }, e("fidodevice.lbl.OS")), a.a.createElement(O, {
                    size: "xlarge"
                }, e("fidodevice.lbl.member")), a.a.createElement(O, {
                    size: "large"
                }, e("fidodevice.lbl.first")), a.a.createElement(O, {
                    size: "large"
                }, e("fidodevice.lbl.last")))), (null == U ? void 0 : U.length) > 0 && a.a.createElement(S, null, null == U ? void 0 : U.map((function(e) {
                    return a.a.createElement(w, {
                        key: e.credentialId,
                        checked: T[e.credentialId]
                    }, a.a.createElement(j, {
                        checked: T[e.credentialId],
                        onChange: function(t) {
                            var n = t.currentTarget;
                            _(Object.assign(Object.assign({}, T), p({}, e.credentialId, n.checked)))
                        }
                    }), a.a.createElement(O, null, a.a.createElement("span", {
                        className: "ellipsis bold"
                    }, e.deviceName)), a.a.createElement(O, {
                        size: "medium"
                    }, e.os), a.a.createElement(O, {
                        size: "xlarge"
                    }, a.a.createElement("span", {
                        className: "ellipsis",
                        onClick: function() {
                            return g.open({
                                id: e.userIdNo
                            })
                        }
                    }, e.name), a.a.createElement(i.b, {
                        className: "email ellipsis",
                        title: e.userId,
                        onClick: function() {
                            return g.open({
                                id: e.userIdNo
                            })
                        }
                    }, e.userId)), a.a.createElement(O, {
                        size: "large"
                    }, Object(v.a)(e.registerDate)), a.a.createElement(O, {
                        size: "large"
                    }, Object(v.a)(e.lastAuthDate)))
                }))), !A.current && !J && !(null == U ? void 0 : U.length) && (K ? a.a.createElement(i.h, {
                    icon: "search",
                    desc: e("fidodevice.search.noresult")
                }) : a.a.createElement(i.h, {
                    icon: "data",
                    title: e("mmbr.device.fido.emptytxt"),
                    desc: a.a.createElement(o.a, {
                        i18nKey: "accountsecurity.easylogin.fido.tooltip"
                    })
                })))), a.a.createElement(i.k, {
                    current: C,
                    totalCount: Math.ceil(P / 20) || 1,
                    onSelect: function(e) {
                        I(e), _({})
                    }
                })))
            }
        }
    }
]);
//# sourceMappingURL=1293.710163f2886036af7760.js.map