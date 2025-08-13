(window.webpackJsonp = window.webpackJsonp || []).push([
    [1261], {
        1954: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                l = n(214),
                c = n(1706);
            t.a = function(e) {
                var t = e.id,
                    n = e.item,
                    i = Object(r.useContext)(c.a),
                    o = i.initialized,
                    s = i.selectedIds,
                    u = i.enable,
                    p = i.disable,
                    d = i.select,
                    m = i.unselect,
                    f = i.setItem,
                    v = s.includes(t);
                return Object(r.useEffect)((function() {
                    if (void 0 !== o) return u(t), f(t, n),
                        function() {
                            return p(t)
                        }
                }), [o]), a.a.createElement(l.s.CheckboxCell, {
                    checked: s.includes(t),
                    onChange: function() {
                        v ? m(t) : d(t)
                    }
                })
            }
        },
        1955: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                l = n(214),
                c = n(1706);
            t.a = function(e) {
                var t = e.type,
                    n = Object(r.useContext)(c.a),
                    i = n.isAllSelected,
                    o = n.selectEnabledAll,
                    s = n.unselectEnabledAll;
                return a.a.createElement(l.s.CheckboxCell, {
                    type: t,
                    checked: i,
                    onChange: function() {
                        i ? s() : o()
                    }
                })
            }
        },
        2641: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                l = n(214),
                c = n(7),
                i = n(140),
                o = n(139),
                s = n(1692),
                u = n(1724),
                p = n(44),
                d = n(175),
                m = n(1693),
                f = n(1727),
                v = n(31),
                b = n(215),
                y = n(1703),
                h = n(109),
                E = n(1706),
                g = n(1954),
                w = n(1955),
                _ = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                };

            function C(e, t) {
                return _(this, void 0, void 0, regeneratorRuntime.mark((function n() {
                    var r;
                    return regeneratorRuntime.wrap((function(n) {
                        for (;;) switch (n.prev = n.next) {
                            case 0:
                                return n.prev = 0, n.next = 3, u.c.getAppInstallationInfo(e, t).catch((function() {
                                    return null
                                }));
                            case 3:
                                return r = n.sent, n.abrupt("return", !(!r || ![u.a.INSTALLED, u.a.UNUPDATABLE].includes(r)));
                            case 7:
                                return n.prev = 7, n.t0 = n.catch(0), n.abrupt("return", !1);
                            case 10:
                            case "end":
                                return n.stop()
                        }
                    }), n, null, [
                        [0, 7]
                    ])
                })))
            }
            var I = n(141);

            function x(e) {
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
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                },
                k = function(e, t, n) {
                    return A(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                        var a, l, c, i, o;
                        return regeneratorRuntime.wrap((function(r) {
                            for (;;) switch (r.prev = r.next) {
                                case 0:
                                    return r.next = 2, u.c.getRequestedAppUsers(e, {
                                        nextCursor: t,
                                        count: n
                                    });
                                case 2:
                                    if (a = r.sent, l = a.data, c = l.users.map((function(e) {
                                            return e.userIdNo
                                        })), i = [], !(c.length > 0)) {
                                        r.next = 11;
                                        break
                                    }
                                    return r.next = 9, I.f.getUsersInfo({
                                        userIds: c,
                                        excludeAwaitingUser: !1,
                                        excludeResignedUser: !1
                                    });
                                case 9:
                                    o = r.sent, i = l.users.reduce((function(e, t) {
                                        var n = o.find((function(e) {
                                            return String(e.id) === t.userIdNo
                                        }));
                                        return n ? [].concat(x(e), [Object.assign(Object.assign({}, t), n)]) : e
                                    }), []);
                                case 11:
                                    return r.abrupt("return", {
                                        users: i,
                                        appId: l.appId,
                                        version: l.version,
                                        name: l.name,
                                        profileImageUrl: l.profileImageUrl,
                                        shortDescription: l.shortDescription,
                                        isInstalledApp: l.isInstalledApp,
                                        remainLicense: l.remainLicense
                                    });
                                case 12:
                                case "end":
                                    return r.stop()
                            }
                        }), r)
                    })))
                };

            function S(e) {
                return function(e) {
                    if (Array.isArray(e)) return q(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || O(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = l.call(n)).done) && (i.push(r.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || O(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function O(e, t) {
                if (e) {
                    if ("string" == typeof e) return q(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? q(e, t) : void 0
                }
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var R = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, l) {
                        function c(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                },
                U = function(e) {
                    var t = e.app,
                        n = e.onClose,
                        c = Object(v.h)(),
                        s = Object(o.a)().t,
                        m = Object(E.d)({
                            multiple: !0,
                            namespace: "app_requested_users"
                        }),
                        f = m.hasSelected,
                        _ = m.selectedIds,
                        I = m.unselectAll,
                        x = Object(y.e)((function() {
                            return a.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return x.close()
                                }
                            }, s("common.close"))
                        })),
                        N = j(Object(r.useState)(), 2),
                        A = N[0],
                        O = N[1],
                        q = j(Object(r.useState)(1), 1)[0];
                    Object(r.useEffect)((function() {
                        R(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, d.a.show(), e.next = 4, k(t.appId, q, 20);
                                    case 4:
                                        n = e.sent, O(n), e.next = 11;
                                        break;
                                    case 8:
                                        e.prev = 8, e.t0 = e.catch(0), console.error(e.t0);
                                    case 11:
                                        return e.prev = 11, d.a.hide(), e.finish(11);
                                    case 14:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 8, 11, 14]
                            ])
                        })))
                    }), []), Object(r.useEffect)((function() {
                        0 === (null == A ? void 0 : A.users.length) && n(!0)
                    }), [null == A ? void 0 : A.users.length]);
                    var U = function(e) {
                            return function() {
                                x.open({
                                    id: e
                                })
                            }
                        },
                        D = function(e) {
                            return function() {
                                return R(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                    var r;
                                    return regeneratorRuntime.wrap((function(n) {
                                        for (;;) switch (n.prev = n.next) {
                                            case 0:
                                                return n.prev = 0, d.a.show(), n.next = 4, u.c.approveAppInstall(t.appId, e);
                                            case 4:
                                                O((function(t) {
                                                    if (t) return Object.assign(Object.assign({}, t), {
                                                        users: t.users.filter((function(t) {
                                                            return !e.includes(String(t.id))
                                                        }))
                                                    })
                                                })), n.next = 11;
                                                break;
                                            case 7:
                                                n.prev = 7, n.t0 = n.catch(0), "ADD_USERS_CANNOT_EXCEED_LICENSE_COUNT" === (null === (r = null === n.t0 || void 0 === n.t0 ? void 0 : n.t0.response) || void 0 === r ? void 0 : r.data.code) && Object(p.a)({
                                                    title: s("appdirectory.apprequestlist.approve.alert01.tit"),
                                                    description: s("appdirectory.apprequestlist.approve.alert01.desc")
                                                });
                                            case 11:
                                                return n.prev = 11, d.a.hide(), n.finish(11);
                                            case 14:
                                            case "end":
                                                return n.stop()
                                        }
                                    }), n, null, [
                                        [0, 7, 11, 14]
                                    ])
                                })))
                            }
                        },
                        T = function(e) {
                            return function() {
                                return R(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                    return regeneratorRuntime.wrap((function(n) {
                                        for (;;) switch (n.prev = n.next) {
                                            case 0:
                                                return n.prev = 0, d.a.show(), n.next = 4, u.c.rejectAppInstall(t.appId, e);
                                            case 4:
                                                O((function(t) {
                                                    if (t) return Object.assign(Object.assign({}, t), {
                                                        users: t.users.filter((function(t) {
                                                            return !e.includes(String(t.id))
                                                        }))
                                                    })
                                                })), n.next = 10;
                                                break;
                                            case 7:
                                                n.prev = 7, n.t0 = n.catch(0), console.warn(n.t0);
                                            case 10:
                                                return n.prev = 10, d.a.hide(), n.finish(10);
                                            case 13:
                                            case "end":
                                                return n.stop()
                                        }
                                    }), n, null, [
                                        [0, 7, 10, 13]
                                    ])
                                })))
                            }
                        };
                    return a.a.createElement(h.a, null, a.a.createElement(b.a, {
                        className: "ly_common ly_app_request_list ly_page"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, s("appdirectory.apprequestlist.pgtit")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "app_info_cover"
                    }, a.a.createElement("span", {
                        className: "thumbnail"
                    }, a.a.createElement("img", {
                        src: null == A ? void 0 : A.profileImageUrl,
                        width: "105",
                        height: "105",
                        alt: null == A ? void 0 : A.name
                    })), a.a.createElement("div", {
                        className: "app_info"
                    }, a.a.createElement("span", {
                        className: "app_name"
                    }, null == A ? void 0 : A.name), a.a.createElement("p", {
                        className: "description"
                    }, null == A ? void 0 : A.shortDescription), !!(null == A ? void 0 : A.remainLicense) && a.a.createElement("span", {
                        className: "license_count"
                    }, s("appdirectory.setting.license.left"), " ", a.a.createElement("em", {
                        className: "cnt"
                    }, A.remainLicense)), !(null == A ? void 0 : A.isInstalledApp) && a.a.createElement("span", {
                        className: "license_count"
                    }, a.a.createElement("span", {
                        className: "not_installed"
                    }, s("appdirectory.apprequestlist.desc.notinstalled")))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_app_manage",
                        onClick: function() {
                            return R(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, r, a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (A) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            return e.next = 4, u.c.getAppVersion(A.appId);
                                        case 4:
                                            return t = e.sent, n = t.latestVersion, e.next = 8, C(A.appId, n);
                                        case 8:
                                            r = e.sent, a = r ? "/appdirectory/setting/".concat(A.appId, "/").concat(n) : "/appdirectory/detail/".concat(A.appId, "/").concat(n), c.push(a, {
                                                appMainPagePath: c.location.pathname
                                            });
                                        case 11:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, (null == A ? void 0 : A.isInstalledApp) ? s("appdirectory.apprequestlist.lyr.btn.manage") : s("appdirectory.apprequestlist.lyr.btn.detail"))), a.a.createElement(E.a.Provider, {
                        value: m
                    }, a.a.createElement(l.s, null, f && a.a.createElement(l.t, {
                        tasks: [{
                            label: s("common.cancel"),
                            onClick: function() {
                                I()
                            }
                        }].concat(S((null == A ? void 0 : A.isInstalledApp) ? [{
                            color: "blue",
                            label: s("appdirectory.apprequestlist.btn.approve"),
                            onClick: D(_)
                        }] : []), [{
                            color: "red",
                            label: s("appdirectory.apprequestlist.btn.disapprove"),
                            onClick: T(_)
                        }])
                    }), a.a.createElement(l.s.Head, {
                        style: {}
                    }, a.a.createElement(l.s.Row, null, a.a.createElement(w.a, {
                        type: "head"
                    }), a.a.createElement("div", {
                        className: "lwds_table_th thumbnail"
                    }), a.a.createElement(l.s.Cell, null, s("appdirectory.apprequestlist.lbl.mmbr")), a.a.createElement(l.s.Cell, {
                        size: "xlarge"
                    }, s("appdirectory.apprequestlist.lbl.date")), a.a.createElement("div", {
                        className: "lwds_table_th manage"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, "manage")))), a.a.createElement("div", {
                        className: "lwds_table_scroller"
                    }, a.a.createElement("div", {
                        className: "lwds_table lwds_table_body"
                    }, null == A ? void 0 : A.users.map((function(e) {
                        return a.a.createElement(l.s.Row, {
                            key: e.id,
                            checked: _.includes(String(e.id))
                        }, a.a.createElement(g.a, {
                            id: String(e.id),
                            item: Object.assign({}, e)
                        }), a.a.createElement("div", {
                            className: "lwds_table_td thumbnail",
                            onClick: U(String(e.id))
                        }, a.a.createElement("span", {
                            className: "thumb_cover"
                        }, a.a.createElement("img", {
                            src: e.photoUrl,
                            alt: e.name
                        }))), a.a.createElement("div", {
                            className: "lwds_table_td",
                            "data-cell-title": s("appdirectory.apprequestlist.lbl.mmbr"),
                            onClick: U(String(e.id))
                        }, a.a.createElement("span", {
                            className: "name_cover"
                        }, a.a.createElement("span", {
                            className: "name"
                        }, e.name), e.i18nName && a.a.createElement("span", {
                            className: "name_en"
                        }, e.i18nName)), e.accountId && a.a.createElement("span", {
                            className: "email"
                        }, e.accountId)), a.a.createElement(l.s.Cell, {
                            cellTitle: s("appdirectory.apprequestlist.lbl.date"),
                            size: "xlarge",
                            pcOnly: !0
                        }, a.a.createElement("span", null, i.DateTime.fromMillis(e.requestDate).toFormat("yyyy-MM-dd hh:mm"))), a.a.createElement("div", {
                            className: "lwds_table_td manage"
                        }, (null == A ? void 0 : A.isInstalledApp) && a.a.createElement("button", {
                            type: "button",
                            className: "btn_action point_blue",
                            onClick: D([String(e.id)])
                        }, s("appdirectory.apprequestlist.btn.approve")), a.a.createElement("button", {
                            type: "button",
                            className: "btn_action point_red",
                            onClick: T([String(e.id)])
                        }, s("appdirectory.apprequestlist.btn.disapprove"))))
                    }))))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return n(!1)
                        }
                    }, s("common.close"))))
                };

            function D(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, l, c, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = l.call(n)).done) && (i.push(r.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return i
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
            var z = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, l) {
                    function c(e) {
                        try {
                            o(r.next(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function i(e) {
                        try {
                            o(r.throw(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function o(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, i)
                    }
                    o((r = r.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e, t, n = Object(o.a)().t,
                    v = D(Object(r.useState)(), 2),
                    b = v[0],
                    y = v[1],
                    h = D(Object(r.useState)([]), 2),
                    E = h[0],
                    g = h[1],
                    w = D(Object(r.useState)(1), 2),
                    _ = w[0],
                    C = w[1],
                    I = D(Object(r.useState)(null), 2),
                    x = I[0],
                    N = I[1],
                    A = function() {
                        return z(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, u.c.getRequestedApps({
                                            nextCursor: 1 === _ ? void 0 : _,
                                            count: 20
                                        });
                                    case 3:
                                        t = e.sent, n = t.data, y(n), g(n.apps), e.next = 12;
                                        break;
                                    case 9:
                                        e.prev = 9, e.t0 = e.catch(0), console.error(e.t0);
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 9]
                            ])
                        })))
                    };
                Object(r.useEffect)((function() {
                    d.a.show(), A().finally((function() {
                        d.a.hide()
                    }))
                }), []);
                var k = function(e) {
                        return function() {
                            N({
                                appId: e
                            })
                        }
                    },
                    S = function(e) {
                        return function() {
                            return z(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, d.a.show(), t.next = 4, u.c.rejectAppInstallAll(e);
                                        case 4:
                                            return g(E.filter((function(t) {
                                                return t.appId !== e
                                            }))), t.next = 7, A();
                                        case 7:
                                            t.next = 12;
                                            break;
                                        case 9:
                                            t.prev = 9, t.t0 = t.catch(0), console.warn(t.t0);
                                        case 12:
                                            return t.prev = 12, d.a.hide(), t.finish(12);
                                        case 15:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, 9, 12, 15]
                                ])
                            })))
                        }
                    };
                return a.a.createElement(a.a.Fragment, null, a.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: n("gnb.appdirectory")
                    }]
                }, a.a.createElement(m.b, {
                    className: "appdirectory fix_layout",
                    title: n("appdirectory.apprequestlist.pgtit")
                }, a.a.createElement(l.s, null, a.a.createElement(l.u, {
                    labels: [a.a.createElement(s.a, {
                        i18nKey: "appdirectory.apprequestlist.appcount",
                        components: [a.a.createElement("em", {
                            className: "point"
                        })],
                        values: {
                            n: null !== (e = null == b ? void 0 : b.appCount) && void 0 !== e ? e : 0
                        }
                    }), a.a.createElement(s.a, {
                        i18nKey: "appdirectory.apprequestlist.requestcount",
                        components: [a.a.createElement("em", {
                            className: "point"
                        })],
                        values: {
                            n: null !== (t = null == b ? void 0 : b.requestCount) && void 0 !== t ? t : 0
                        }
                    })],
                    tasks: []
                }), a.a.createElement(l.s.Head, null, a.a.createElement(l.s.Cell, null, n("appdirectory.installedapp.lbl.appname")), a.a.createElement(l.s.Cell, {
                    size: "small"
                }, n("app_info_payment")), a.a.createElement(l.s.Cell, {
                    size: "large"
                }, n("appdirectory.apprequestlist.lbl.date")), a.a.createElement(l.s.Cell, {
                    size: "xlarge"
                }, n("appdirectory.apprequestlist.lbl.mmbr")), a.a.createElement(l.s.Cell, {
                    size: "medium"
                }), a.a.createElement(l.s.Cell, {
                    size: "medium"
                })), a.a.createElement(l.s.Body, null, E.map((function(e) {
                    var t, r = "".concat(e.latestRequestedUser.name).concat(e.latestRequestedUser.department ? " (".concat(e.latestRequestedUser.department, ")") : "");
                    return a.a.createElement(l.s.Row, null, a.a.createElement(l.s.Cell, {
                        onClick: k(e.appId)
                    }, a.a.createElement("div", {
                        className: "app_name_cover"
                    }, a.a.createElement("span", {
                        className: "thumb_cover"
                    }, a.a.createElement("img", {
                        src: e.profileImageUrl,
                        width: "45",
                        height: "45",
                        alt: e.name
                    })), a.a.createElement("span", {
                        className: "app_name"
                    }, e.name))), a.a.createElement(l.s.Cell, {
                        size: "small",
                        onClick: k(e.appId)
                    }, "FREE" === e.paymentType ? n("app_info_free") : n("app_info_paid")), a.a.createElement(l.s.Cell, {
                        size: "large",
                        onClick: k(e.appId)
                    }, i.DateTime.fromMillis(e.latestRequestedDate).toFormat("yyyy-MM-dd hh:mm")), a.a.createElement(l.s.Cell, {
                        size: "xlarge",
                        onClick: k(e.appId)
                    }, e.requestedUserCount > 1 ? "".concat(r, " ").concat(n("common.membercount.others", {
                        n: e.requestedUserCount - 1
                    })) : r), a.a.createElement(l.s.Cell, {
                        size: "medium"
                    }, e.isInstalledApp ? a.a.createElement("button", {
                        type: "button",
                        className: "btn_action point_blue",
                        onClick: (t = e.appId, function() {
                            return z(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, d.a.show(), e.next = 4, u.c.approveAppInstallAll(t);
                                        case 4:
                                            return g(E.filter((function(e) {
                                                return e.appId !== t
                                            }))), e.next = 7, A();
                                        case 7:
                                            e.next = 13;
                                            break;
                                        case 9:
                                            e.prev = 9, e.t0 = e.catch(0), "ADD_USERS_CANNOT_EXCEED_LICENSE_COUNT" === (null === (r = null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.response) || void 0 === r ? void 0 : r.data.code) && Object(p.a)({
                                                title: n("appdirectory.apprequestlist.approve.alert01.tit"),
                                                description: n("appdirectory.apprequestlist.approve.alert01.desc")
                                            });
                                        case 13:
                                            return e.prev = 13, d.a.hide(), e.finish(13);
                                        case 16:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 9, 13, 16]
                                ])
                            })))
                        })
                    }, n("appdirectory.apprequestlist.btn.approveall")) : a.a.createElement("button", {
                        type: "button",
                        className: "btn_action",
                        disabled: !0
                    }, n("appdirectory.apprequestlist.status.notinstalled"))), a.a.createElement(l.s.Cell, {
                        size: "medium"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_action point_red",
                        onClick: S(e.appId)
                    }, n("appdirectory.apprequestlist.btn.disapproveall"))))
                })))), !!(null == b ? void 0 : b.requestCount) && a.a.createElement(f.c, {
                    itemTotal: b.appCount,
                    itemMaxCountPerPage: 20,
                    page: _,
                    onChangePage: C
                }))), x && a.a.createElement(U, {
                    app: x,
                    onClose: function(e) {
                        e && (d.a.show(), Object(c.delay)((function() {
                            A().finally((function() {
                                d.a.hide()
                            }))
                        }), 3e3)), N(null)
                    }
                }))
            }
        }
    }
]);
//# sourceMappingURL=1261.fe17a67754dc4ac5a35e.js.map