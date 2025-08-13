(window.webpackJsonp = window.webpackJsonp || []).push([
    [1269], {
        1716: function(e, t, n) {
            "use strict";
            var a = n(1708),
                r = n(4),
                l = {
                    board: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    message: {
                        type: a.d.SOME_FREE
                    },
                    "message-folder": {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.DRIVE]
                    },
                    calendar: {
                        type: a.d.SOME_FREE
                    },
                    contact: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: a.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: a.d.ALL_FREE
                    },
                    drive: {
                        type: a.d.ALL_FREE
                    },
                    form: {
                        type: a.d.SOME_FREE
                    },
                    bot: {
                        type: a.d.SOME_FREE
                    },
                    template: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    "video-conference": {
                        type: a.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(a.e)({
                    freePlanInfo: l
                })
            }
        },
        2143: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var a = n(0),
                r = n.n(a),
                l = n(21),
                o = n.n(l),
                c = n(12),
                i = n.n(c),
                u = n(139),
                m = n(215),
                s = n(37);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, o, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function b(e) {
                var t = e.editing,
                    n = e.title,
                    l = e.tooltipMessage,
                    c = e.children,
                    i = e.editable,
                    f = void 0 === i || i,
                    b = Object(u.a)().t,
                    d = p(Object(a.useState)(!1), 2),
                    v = d[0],
                    E = d[1],
                    y = p(Object(a.useState)(!1), 2),
                    g = y[0],
                    h = y[1];
                return Object(a.useEffect)((function() {
                    t || h(!1)
                }), [t]), r.a.createElement("div", {
                    className: o()("option", {
                        being_setup: g
                    }),
                    onClick: function() {
                        return h((function(e) {
                            return !e
                        }))
                    }
                }, r.a.createElement("div", {
                    className: "hd"
                }, r.a.createElement("em", {
                    className: "title"
                }, n), l && r.a.createElement("div", {
                    className: "help_box",
                    onClick: function(e) {
                        e.stopPropagation(), e.preventDefault()
                    }
                }, r.a.createElement("a", {
                    href: "#",
                    className: "ico_help",
                    onClick: Object(s.a)((function() {
                        return E(!0)
                    }))
                }, b("common.help")), v && r.a.createElement(m.a, {
                    className: "ly_tooltip",
                    onBlur: function() {
                        return E(!1)
                    }
                }, r.a.createElement("p", {
                    className: "msg"
                }, l.split("\n").map((function(e) {
                    return r.a.createElement(r.a.Fragment, null, e, r.a.createElement("br", null))
                }))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_tooltip_close",
                    onClick: function() {
                        return E(!1)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, b("common.tooltip.close")))))), f && r.a.createElement("button", {
                    type: "button",
                    className: "btn_setup"
                }, b("common.set.btn")), c)
            }
            b.propTypes = {
                editing: i.a.bool.isRequired,
                title: i.a.string.isRequired,
                tooltipMessage: i.a.string,
                children: i.a.node,
                editable: i.a.bool
            }
        },
        2653: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return C
            }));
            var a = n(0),
                r = n.n(a),
                l = n(31),
                o = n(21),
                c = n.n(o),
                i = n(139),
                u = n(1699),
                m = n(1696),
                s = n(44),
                p = n(1693),
                f = n(1697),
                b = n(1698),
                d = n(37),
                v = n(1716),
                E = n(2143);

            function y(e) {
                return (y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function g(e, t, n, a, r, l, o) {
                try {
                    var c = e[l](o),
                        i = c.value
                } catch (e) {
                    return void n(e)
                }
                c.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function h(e) {
                return function(e) {
                    if (Array.isArray(e)) return N(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || w(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function _(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function O(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? _(Object(n), !0).forEach((function(t) {
                        S(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function S(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != y(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != y(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == y(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, o, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (c.push(a.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw r
                            }
                        }
                        return c
                    }
                }(e, t) || w(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                if (e) {
                    if ("string" == typeof e) return N(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? N(e, t) : void 0
                }
            }

            function N(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var P = Object(d.b)();

            function A() {
                var e = Object(i.a)().t,
                    t = Object(m.c)(),
                    n = Object(v.a)().isFreePlan,
                    l = Object(a.useRef)(),
                    o = j(Object(a.useState)(!1), 2),
                    d = o[0],
                    y = o[1],
                    _ = j(Object(a.useState)(!1), 2),
                    S = _[0],
                    w = _[1],
                    N = j(Object(a.useState)({}), 2),
                    A = N[0],
                    C = N[1],
                    k = d ? A.usingTemplate ? e("template.usage.opn.use") : e("template.usage.opn.notuse") : "",
                    x = d ? "all" === A.creatingFrameAuth ? e("template.auth.opn.mmbr") : e("template.auth.opn.manager") : "",
                    F = d ? 1 === A.imageSavePeriod ? e("template.null_2") : 3 === A.imageSavePeriod ? e("template.null_3") : 6 === A.imageSavePeriod ? e("template.null_4") : 24 === A.imageSavePeriod ? e("template.null_6") : 36 === A.imageSavePeriod ? e("template.null_7") : e("template.null_5") : "";
                Object(a.useEffect)((function() {
                    t.get("/template/v2/api/manager/settings").then((function(e) {
                        var t = e.data;
                        l.current = t, C(t)
                    })).finally((function() {
                        return y(!0)
                    }))
                }), []);
                var M = function() {
                        w(!1), C(l.current)
                    },
                    R = function() {
                        l.current = A, t.put("/template/v2/api/manager/settings", A).then(M).then((function() {
                            return Object(f.a)(e("common.toast.saved"))
                        }))
                    },
                    I = function(e) {
                        S || w(!0), C(O(O({}, A), {}, {
                            creatingFrameAuth: e
                        }))
                    };
                return r.a.createElement(p.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }],
                    banners: h(n("template") ? [u.b.BLOCK_FREE_PLAN] : [])
                }, r.a.createElement(p.b, {
                    className: "service",
                    title: e("lnb.service.template"),
                    guide: "/adm-svctpl-qm",
                    task: !n("template") && r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        disabled: !S,
                        onClick: function() {
                            Object(b.a)().then(M).catch((function() {}))
                        }
                    }, e("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        disabled: !S,
                        onClick: function() {
                            Object(s.c)((function(t, n) {
                                return {
                                    title: e("common.alert.confirmsave.tit"),
                                    description: e("common.alert.confirmsave.desc.ten"),
                                    onConfirm: t,
                                    onCancel: n
                                }
                            })).then(R).catch((function() {}))
                        }
                    }, e("common.save"))),
                    onLeave: function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!S) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(b.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(a, r) {
                                var l = e.apply(t, n);

                                function o(e) {
                                    g(l, a, r, o, c, "next", e)
                                }

                                function c(e) {
                                    g(l, a, r, o, c, "throw", e)
                                }
                                o(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }()
                }, r.a.createElement("div", {
                    className: c()("template", "svc_option", "single", {
                        ui_freeplus: n("template")
                    })
                }, r.a.createElement(E.a, {
                    editing: S,
                    editable: !n("template"),
                    title: e("form.template.lbl.tempate_usage"),
                    tooltipMessage: "".concat(e("template.usage.tooltip"), "\n").concat(e("template.usage.tooltip2"))
                }, r.a.createElement("div", {
                    className: "set"
                }, k), r.a.createElement("div", {
                    className: "setting"
                }, r.a.createElement("div", {
                    className: "fm"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "template1",
                    name: "template1",
                    checked: !!A.usingTemplate,
                    onClick: P,
                    onChange: function() {
                        S || w(!0), C(O(O({}, A), {}, {
                            usingTemplate: !A.usingTemplate
                        }))
                    }
                }), r.a.createElement("label", {
                    htmlFor: "template1",
                    onClick: P
                }, e("template.common.sellect.btn"))))), !!A.usingTemplate && r.a.createElement(r.a.Fragment, null, r.a.createElement(E.a, {
                    editing: S,
                    editable: !n("template"),
                    title: e("template.public.auth.lyrtit"),
                    tooltipMessage: e("template.auth.tooltip")
                }, r.a.createElement("div", {
                    className: "set"
                }, x), r.a.createElement("div", {
                    className: "setting"
                }, r.a.createElement("p", {
                    className: "fm_chk"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "template2_1",
                    name: "template2",
                    checked: "all" === A.creatingFrameAuth,
                    onClick: P,
                    onChange: function() {
                        return I("all")
                    }
                }), r.a.createElement("label", {
                    htmlFor: "template2_1",
                    onClick: P
                }, e("template.auth.opn.mmbr"))), r.a.createElement("p", {
                    className: "fm_chk"
                }, r.a.createElement("input", {
                    type: "radio",
                    className: "lw_radio",
                    id: "template2_2",
                    name: "template2",
                    checked: "admin" === A.creatingFrameAuth,
                    onClick: P,
                    onChange: function() {
                        return I("admin")
                    }
                }), r.a.createElement("label", {
                    htmlFor: "template2_2",
                    onClick: P
                }, e("template.auth.opn.manager"))))), r.a.createElement(E.a, {
                    editing: S,
                    editable: !n("template"),
                    title: e("template.null_1"),
                    tooltipMessage: e("template.null_8")
                }, r.a.createElement("div", {
                    className: "set"
                }, F), r.a.createElement("div", {
                    className: "setting"
                }, r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_id02",
                    className: "lw_selectbox_label",
                    onClick: P
                }, F), r.a.createElement("select", {
                    id: "selectbox_id02",
                    className: "lw_selectbox_source",
                    value: A.imageSavePeriod || 12,
                    onClick: P,
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        S || w(!0), C(O(O({}, A), {}, {
                            imageSavePeriod: parseInt(t)
                        }))
                    }
                }, r.a.createElement("option", {
                    value: 1
                }, e("template.null_2")), r.a.createElement("option", {
                    value: 3
                }, e("template.null_3")), r.a.createElement("option", {
                    value: 6
                }, e("template.null_4")), r.a.createElement("option", {
                    value: 12
                }, e("template.null_5")), r.a.createElement("option", {
                    value: 24
                }, e("template.null_6")), r.a.createElement("option", {
                    value: 36
                }, e("template.null_7")))))), r.a.createElement(E.a, {
                    editing: S,
                    editable: !n("template"),
                    title: e("template.null_9")
                }, r.a.createElement("div", {
                    className: "set"
                }, "".concat(A.imageMaxSize || 10, "MB")), r.a.createElement("div", {
                    className: "setting"
                }, r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: "selectbox_id03",
                    className: "lw_selectbox_label",
                    onClick: P
                }, "".concat(A.imageMaxSize || 10, "MB")), r.a.createElement("select", {
                    id: "selectbox_id03",
                    className: "lw_selectbox_source",
                    value: A.imageMaxSize || 10,
                    onClick: P,
                    onChange: function(e) {
                        var t = e.currentTarget.value;
                        S || w(!0), C(O(O({}, A), {}, {
                            imageMaxSize: parseInt(t)
                        }))
                    }
                }, r.a.createElement("option", {
                    value: 2
                }, "2MB"), r.a.createElement("option", {
                    value: 5
                }, "5MB"), r.a.createElement("option", {
                    value: 10
                }, "10MB"), r.a.createElement("option", {
                    value: 15
                }, "15MB"))), r.a.createElement("p", {
                    className: "lw_note"
                }, e("template.null_10"))))))))
            }

            function C() {
                return r.a.createElement(l.e, null, r.a.createElement(l.c, {
                    path: "/service/template",
                    component: A
                }))
            }
        }
    }
]);
//# sourceMappingURL=1269.7c9469787ee3d075fa56.js.map