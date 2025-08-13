(window.webpackJsonp = window.webpackJsonp || []).push([
    [1314], {
        2646: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return x
            }));
            var n = a(0),
                r = a.n(n),
                l = a(1692),
                i = a(139),
                c = a(143),
                o = a(1715),
                s = a(110),
                u = a(6),
                m = a(1713),
                d = a(1694),
                b = a(21),
                f = a.n(b),
                v = a(45),
                h = a(215),
                g = a(44),
                E = a(142);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return _(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? _(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var y = function(e) {
                    var t = e.src,
                        a = e.onClose,
                        i = e.errorMessage,
                        c = e.onError,
                        o = p(Object(n.useState)(), 2),
                        s = o[0],
                        u = o[1],
                        m = p(Object(n.useState)(), 2),
                        d = m[0],
                        b = m[1],
                        _ = p(Object(n.useState)(!0), 2),
                        y = _[0],
                        w = _[1],
                        N = p(Object(n.useState)(!1), 2),
                        O = N[0],
                        j = N[1],
                        S = p(Object(n.useState)(100), 2),
                        I = S[0],
                        C = S[1],
                        k = p(Object(n.useState)({}), 2),
                        A = k[0],
                        D = k[1],
                        H = p(Object(n.useState)(!1), 2),
                        T = H[0],
                        x = H[1],
                        K = Object(E.d)((function() {
                            return x((function(e) {
                                return !e
                            }))
                        })),
                        F = p(Object(n.useState)({
                            fit: !0,
                            origin: !0
                        }), 2),
                        M = F[0],
                        R = F[1];
                    Object(E.b)("resize", (function() {
                        R({
                            fit: !0,
                            origin: !0
                        }), v.isIE && x(!1)
                    }), []);
                    var P = function(e) {
                        y ? y && D(s && 100 !== e ? {
                            width: s.width * e / 100,
                            height: s.height * e / 100
                        } : {}) : D(d && 100 !== e ? {
                            width: d.width * e / 100,
                            height: d.height * e / 100
                        } : {})
                    };
                    return O ? null : r.a.createElement(h.a, {
                        className: f()("ly_common ly_image_viewer", {
                            show_toolbars: T
                        })
                    }, r.a.createElement("div", {
                        className: f()("view_contents", {
                            fit_contain: y && 100 === I
                        })
                    }, r.a.createElement("img", {
                        src: t,
                        alt: "screen shot img",
                        style: A,
                        onError: function() {
                            j(!0), Object(g.c)({
                                title: i || r.a.createElement(l.a, {
                                    i18nKey: "common.error.500.temp-error"
                                }),
                                onConfirm: function() {
                                    g.c.close(), c && c()
                                }
                            })
                        },
                        ref: function(e) {
                            if (e && e.width && e.height)
                                if (y && M.fit) {
                                    if (v.isIE && !T) return;
                                    u({
                                        width: null == e ? void 0 : e.width,
                                        height: null == e ? void 0 : e.height
                                    }), R((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            fit: !1
                                        })
                                    }))
                                } else y || !M.origin || d || (b({
                                    width: null == e ? void 0 : e.width,
                                    height: null == e ? void 0 : e.height
                                }), R((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        origin: !1
                                    })
                                })))
                        }
                    })), r.a.createElement("div", {
                        className: "tool_cover",
                        ref: K
                    }, y && 100 === I ? r.a.createElement("button", {
                        type: "button",
                        className: "btn_view_origin",
                        onClick: function() {
                            w(!1), D({}), C(100)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "origin")) : r.a.createElement("button", {
                        type: "button",
                        className: "btn_view_fit",
                        onClick: function() {
                            w(!0), D({}), C(100)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "fit")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_view_zoomout",
                        disabled: 100 === I,
                        onClick: function() {
                            var e = Math.max(100, I - 20);
                            C(e), P(e)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "-")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_view_zoomin",
                        disabled: 200 === I,
                        onClick: function() {
                            var e = Math.min(200, I + 20);
                            C(e), P(e)
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "+"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: a
                    }, r.a.createElement(l.a, {
                        i18nKey: "common.close"
                    })))
                },
                w = function(e) {
                    return r.a.createElement(d.a, null, r.a.createElement(y, Object.assign({}, e)))
                },
                N = a(1693),
                O = a(1725),
                j = a(1721),
                S = a(1729);

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, l, i, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (l = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                o = !1
                            } else
                                for (; !(o = (n = l.call(a)).done) && (c.push(n.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != a.return && (i = a.return(), Object(i) !== i)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return C(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? C(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            var k = function(e, t, a, n) {
                    return new(a || (a = Promise))((function(r, l) {
                        function i(e) {
                            try {
                                o(n.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(n.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof a ? t : new a((function(e) {
                                e(t)
                            }))).then(i, c)
                        }
                        o((n = n.apply(e, t || [])).next())
                    }))
                },
                A = u.a.AUDIT_URL;

            function D(e) {
                return {
                    id: e.id,
                    os: e.os,
                    userName: e.name,
                    uuid: e.uuid,
                    email: e.email,
                    device: e.device,
                    vendorId: e.vendorId,
                    captureType: e.captureType,
                    date: e.date,
                    filePath: e.filePath
                }
            }
            var H = function(e) {
                    var t = e.children,
                        a = "string" == typeof t;
                    return r.a.createElement("strong", {
                        className: "name",
                        title: a ? t : void 0
                    }, t)
                },
                T = function() {
                    var e = Object(i.a)().t,
                        t = Object(j.d)(),
                        a = t.ready,
                        o = t.openDownloadLayer,
                        u = t.data,
                        d = t.error,
                        b = t.handleSubmitSearchForm,
                        f = t.initialQueryParams,
                        v = t.searchDetailOpened,
                        h = t.handleChangeSearchDetailOpened,
                        g = t.validateSearchForm,
                        E = t.handleErrorSearchForm,
                        p = t.listRef,
                        _ = t.isFreePlan,
                        y = I(Object(n.useState)(""), 2),
                        C = y[0],
                        D = y[1],
                        T = u && 0 === u.logItems.length,
                        x = function() {
                            D("")
                        };
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement(N.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, r.a.createElement(N.b, {
                        className: "audit fix_layout",
                        title: e("lnb.audit.screenshots"),
                        guide: "/adm-adcap-qm",
                        headless: v,
                        warnningRibbon: e("audit.policy.guidemessage"),
                        task: r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                o("screen_capture")
                            },
                            disabled: T || _
                        }, e("audit.btn.downloadLogs"))
                    }, a && r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "tb_wrap"
                    }, r.a.createElement(m.b, {
                        initialValues: f,
                        validate: g,
                        onError: E,
                        onSubmit: b
                    }, r.a.createElement(O.g, {
                        detailOpened: v,
                        onChangeDetailOpened: h
                    }, r.a.createElement(O.g.DetailItem, {
                        label: e("audit.listHeader.user")
                    }, r.a.createElement(m.a, {
                        type: O.j,
                        name: "email",
                        initialValue: ""
                    })), r.a.createElement(O.g.DetailItem, {
                        label: e("audit.search.device.lbl")
                    }, r.a.createElement(m.a, {
                        type: O.i,
                        name: "device",
                        initialValue: "",
                        placeholder: e("audit.search.device.placeholder")
                    })), r.a.createElement(O.g.DetailItem, {
                        label: e("audit.search.osver.lbl")
                    }, r.a.createElement(m.a, {
                        type: O.i,
                        name: "os",
                        initialValue: ""
                    })), r.a.createElement(O.g.DetailItem, {
                        label: e("audit.listHeader.format")
                    }, r.a.createElement(m.a, {
                        type: O.h,
                        name: "captureType",
                        initialValue: "",
                        options: [{
                            value: "",
                            labelKey: "audit.label.all"
                        }, {
                            value: "image",
                            labelKey: "audit.log.admin.detail.audit_management_logs_screenshots_image"
                        }, {
                            value: "video",
                            labelKey: "audit.log.admin.detail.audit_management_logs_screenshots_vedio"
                        }]
                    })))), r.a.createElement("div", {
                        className: "lw_table tb_cols_head tb_msg"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th user"
                    }, e("audit.listHeader.user")), r.a.createElement("div", {
                        className: "lw_th device"
                    }, e("audit.listHeader.device.vendorID")), r.a.createElement("div", {
                        className: "lw_th os"
                    }, e("audit.listHeader.os")), r.a.createElement("div", {
                        className: "lw_th date"
                    }, e("audit.listHeader.screenshots.date")), r.a.createElement("div", {
                        className: "lw_th small"
                    }, e("audit.listHeader.format")))), d && r.a.createElement(S.d, null), T && r.a.createElement(S.c, null), u && u.logItems.length > 0 && r.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: p
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols tb_msg"
                    }, u.logItems.map((function(t) {
                        return r.a.createElement("div", {
                            className: "lw_tr",
                            key: t.id
                        }, r.a.createElement("div", {
                            className: "lw_td user"
                        }, r.a.createElement(S.e, {
                            name: t.userName,
                            NameTag: H,
                            email: t.email
                        })), r.a.createElement("div", {
                            className: "lw_td device",
                            title: e("audit.listHeader.device.vendorID")
                        }, r.a.createElement("span", {
                            className: "el_cover"
                        }, t.device), r.a.createElement("span", {
                            className: "el_cover"
                        }, t.vendorId)), r.a.createElement("div", {
                            className: "lw_td os",
                            title: e("audit.listHeader.os")
                        }, r.a.createElement("span", {
                            className: "el_cover"
                        }, t.os)), r.a.createElement("div", {
                            className: "lw_td date",
                            title: e("audit.listHeader.screenshots.date")
                        }, r.a.createElement(S.a, {
                            date: t.date
                        })), r.a.createElement("div", {
                            className: "lw_td small",
                            title: e("audit.listHeader.format")
                        }, r.a.createElement("span", null, function(e) {
                            switch (e) {
                                case "image":
                                    return r.a.createElement(l.a, {
                                        i18nKey: "audit.log.admin.detail.audit_management_logs_screenshots_image"
                                    });
                                case "video":
                                    return r.a.createElement(l.a, {
                                        i18nKey: "audit.log.admin.detail.audit_management_logs_screenshots_vedio"
                                    });
                                default:
                                    return e
                            }
                        }(t.captureType)), r.a.createElement("button", {
                            type: "button",
                            className: "btn_preview",
                            onClick: (a = t.id, function() {
                                return k(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, n, r;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.next = 2, c.b.checkSessionId();
                                            case 2:
                                                t = Object(s.e)("".concat(A, "/audit/watch/log/capture/download")), n = encodeURIComponent("screen_capture_".concat(Date.now(), ".png")), r = "".concat(t, "?id=").concat(a, "&fileName=").concat(n), D(r);
                                            case 6:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            })
                        }, "[", e("audit.log.admin.detail.audit_management_logs_screenshots_view"), "]")));
                        var a
                    }))))), r.a.createElement(j.a, null)))), C && r.a.createElement(w, {
                        src: C,
                        onError: x,
                        onClose: x,
                        errorMessage: e("audit.screenshot.view.alert.fail")
                    }))
                };

            function x() {
                return r.a.createElement(o.b, null, r.a.createElement(j.b, {
                    logToItem: D,
                    serviceCode: "mobile-capture"
                }, r.a.createElement(T, null)))
            }
        }
    }
]);
//# sourceMappingURL=1314.0821247e875e82626920.js.map