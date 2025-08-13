(window.webpackJsonp = window.webpackJsonp || []).push([
    [1245], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var r = n(0),
                a = n(7),
                o = n.n(a);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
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

            function l(e) {
                return (l = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function u(e, t, n) {
                var r = null;
                return "object" !== l(t) || null === t || Object.entries(t).forEach((function(a) {
                    var o = c(a, 2),
                        i = o[0],
                        s = o[1];
                    n(e[i], s) || (r = null != r ? r : {}, "object" === l(e[i]) && "object" === l(s) ? r[i] = u(e[i], t[i], n) : r[i] = s)
                })), r
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return m(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var f = {
                added: null,
                removed: null
            };
            var p = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : o.a.isEqual,
                    n = Object(r.useState)(e),
                    a = d(n, 2),
                    c = a[0],
                    i = a[1],
                    l = Object(r.useState)(f),
                    m = d(l, 2),
                    p = m[0],
                    b = m[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != c) return "object" !== s(e) || "object" !== s(c) ? e === c ? void b(f) : void b({
                            added: e,
                            removed: c
                        }) : void b({
                            added: u(c, e, t),
                            removed: u(e, c, t)
                        });
                        i(e)
                    }
                }), [e]);
                var E = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    i(t), b(f)
                };
                return [p, E, c]
            }
        },
        1716: function(e, t, n) {
            "use strict";
            var r = n(1708),
                a = n(4),
                o = {
                    board: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    message: {
                        type: r.d.SOME_FREE
                    },
                    "message-folder": {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.DRIVE]
                    },
                    calendar: {
                        type: r.d.SOME_FREE
                    },
                    contact: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: r.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: r.d.ALL_FREE
                    },
                    drive: {
                        type: r.d.ALL_FREE
                    },
                    form: {
                        type: r.d.SOME_FREE
                    },
                    bot: {
                        type: r.d.SOME_FREE
                    },
                    template: {
                        type: r.d.EXCLUDE_PAID,
                        products: [a.e.APPROVAL]
                    },
                    "video-conference": {
                        type: r.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(r.e)({
                    freePlanInfo: o
                })
            }
        },
        2049: function(e, t, n) {
            "use strict";
            var r = n(139),
                a = n(15),
                o = n(1711),
                c = n(2016);

            function i(e) {
                return function(e) {
                    if (Array.isArray(e)) return l(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return l(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? l(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function l(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function() {
                var e = Object(r.a)().t,
                    t = Object(c.a)().isVisible,
                    n = Object(a.e)().data,
                    l = n.optionProducts,
                    u = n.productTypeCodes;
                return [{
                    label: e("contact.general.tabtit"),
                    link: "/service/contact/general"
                }].concat(i(t("shared-contact") ? [{
                    label: e("contact.customer.tabtit"),
                    link: "/service/contact/shared"
                }] : []), i(Object(o.d)("/service/contact/cxtalk")({
                    optionProducts: l,
                    productTypeCodes: u
                }) ? [{
                    label: e("cstalk_contact_admin"),
                    link: "/service/contact/cxtalk"
                }] : []))
            }
        },
        2597: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return X
            }));
            var r, a = n(0),
                o = n.n(a),
                c = n(214),
                i = n(139),
                l = n(141),
                u = n(44),
                s = n(1702),
                d = n(1693),
                m = n(216),
                f = n(1697),
                p = n(1698),
                b = n(2016),
                E = n(2049),
                g = n(1716),
                y = n(21),
                v = n.n(y),
                h = n(1708),
                A = function(e) {
                    var t = e.title,
                        n = e.description,
                        r = e.value,
                        a = e.onChange,
                        l = e.isEditing,
                        u = e.onChangeEditing,
                        s = e.isFreePlanDisabled,
                        d = void 0 !== s && s,
                        m = Object(i.a)().t,
                        f = function(e) {
                            var t = e.currentTarget.checked;
                            a(t)
                        };
                    return o.a.createElement(c.q.Item, {
                        title: t,
                        header: d && o.a.createElement(h.b, null),
                        className: v()({
                            ui_freeplus: d
                        }),
                        editMode: l,
                        onClickItem: function(e) {
                            d || u(e)
                        },
                        renderView: function() {
                            return o.a.createElement(c.q.ItemView, null, m(r ? "contact.opn.show" : "contact.opn.notshow"))
                        },
                        renderEdit: function() {
                            return o.a.createElement(c.q.ItemEdit, null, o.a.createElement(c.r, {
                                label: t,
                                checked: r,
                                onChange: f
                            }), o.a.createElement(c.q.ParagraphLists, null, o.a.createElement("li", null, n)))
                        }
                    })
                },
                O = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        r = e.isEditing,
                        a = e.onChangeEditing,
                        c = Object(i.a)().t,
                        l = Object(g.a)().isFreePlan;
                    return o.a.createElement(A, {
                        title: c("contact.showconcurrentleave.header"),
                        description: c("contact.showconcurrentleave.desc"),
                        value: t,
                        onChange: n,
                        isEditing: r,
                        onChangeEditing: a,
                        isFreePlanDisabled: l("contact-display-members-on-leave")
                    })
                },
                I = n(1692),
                S = n(15),
                C = n(84),
                L = function(e) {
                    var t = e.isEditing,
                        n = e.value,
                        r = e.onChange,
                        l = e.onChangeEditing,
                        u = Object(i.a)().t,
                        s = Object(S.e)().data.services,
                        d = Object(g.a)().isFreePlan,
                        m = Object(a.useMemo)((function() {
                            return {
                                ALL: u("teamgroup.auth.creategroup.opn.mmbr"),
                                ADMIN: u("teamgroup.auth.creategroup.opn.manager")
                            }
                        }), []);
                    return o.a.createElement(c.q.Item, {
                        title: u("teamgroup.auth.creategroup.lbl"),
                        header: d("contact-create-group") && o.a.createElement(h.b, null),
                        className: v()({
                            ui_freeplus: d("contact-create-group")
                        }),
                        editMode: t,
                        onClickItem: function(e) {
                            d("contact-create-group") || l(e)
                        },
                        renderView: function() {
                            return o.a.createElement(c.q.ItemView, null, n ? m.ALL : m.ADMIN)
                        },
                        renderEdit: function() {
                            return o.a.createElement(c.q.ItemEdit, null, o.a.createElement(c.n, {
                                alignItems: "vertical",
                                options: [{
                                    id: "ADMIN",
                                    label: m.ADMIN
                                }, {
                                    id: "ALL",
                                    label: m.ALL
                                }],
                                selectedId: n ? "ALL" : "ADMIN",
                                onSelect: function(e) {
                                    var t = e.id;
                                    return r("ALL" === t)
                                }
                            }), o.a.createElement(c.q.ParagraphLists, null, s.has("message") && o.a.createElement(o.a.Fragment, null, o.a.createElement("li", null, u("grp.set.auth.creategroup.desc1")), o.a.createElement("li", null, o.a.createElement(I.a, {
                                i18nKey: "grp.set.auth.creategroup.desc2",
                                components: [o.a.createElement(C.a, {
                                    href: "/service/message/general"
                                })]
                            }))), o.a.createElement("li", null, u("teamgroup.auth.creategroup.desc"))))
                        }
                    })
                },
                j = n(10),
                w = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        r = e.isEditing,
                        a = e.onChangeEditing,
                        l = Object(i.a)().t,
                        u = {
                            ALL: j.a.t("contact.customer.opn.all"),
                            MEMBER: j.a.t("contact.customer.opn.mmbr")
                        };
                    return o.a.createElement(c.q.Item, {
                        title: l("contact.default.lbl"),
                        editMode: r,
                        onClickItem: a,
                        renderView: function() {
                            return o.a.createElement(c.q.ItemView, null, "ALL" === t ? u.ALL : "MEMBER" === t ? u.MEMBER : null)
                        },
                        renderEdit: function() {
                            return o.a.createElement(c.q.ItemEdit, null, o.a.createElement(c.p, {
                                style: {
                                    width: "323px"
                                },
                                options: [{
                                    id: "ALL",
                                    label: u.ALL
                                }, {
                                    id: "MEMBER",
                                    label: u.MEMBER
                                }],
                                selectedId: t,
                                onSelect: function(e) {
                                    var t = e.id;
                                    return n(t)
                                }
                            }), o.a.createElement(c.q.ParagraphLists, null, o.a.createElement("li", null, l("contact.default.desc"))))
                        }
                    })
                },
                T = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        r = e.isEditing,
                        a = e.onChangeEditing,
                        l = Object(i.a)().t,
                        u = {
                            ADMIN: j.a.t("template.auth.opn.manager"),
                            USER: j.a.t("template.auth.opn.mmbr")
                        };
                    return o.a.createElement(c.q.Item, {
                        title: l("contact.comtag.lbl"),
                        editMode: r,
                        onClickItem: a,
                        renderView: function() {
                            return o.a.createElement(c.q.ItemView, null, "ADMIN" === t ? u.ADMIN : "USER" === t ? u.USER : null)
                        },
                        renderEdit: function() {
                            return o.a.createElement(c.q.ItemEdit, null, o.a.createElement(c.p, {
                                style: {
                                    width: "323px"
                                },
                                options: [{
                                    id: "ADMIN",
                                    label: u.ADMIN
                                }, {
                                    id: "USER",
                                    label: u.USER
                                }],
                                selectedId: t,
                                onSelect: function(e) {
                                    var t = e.id;
                                    return n(t)
                                }
                            }), o.a.createElement(c.q.ParagraphLists, null, o.a.createElement("li", null, l("contact.comtag.desc"))))
                        }
                    })
                };
            ! function(e) {
                e[e.DO_NOT_AUTO_DELETE = -1] = "DO_NOT_AUTO_DELETE", e[e.THIRTY_DAYS = 30] = "THIRTY_DAYS", e[e.SIXTY_DAYS = 60] = "SIXTY_DAYS", e[e.NINETY_DAYS = 90] = "NINETY_DAYS"
            }(r || (r = {}));
            var D = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        a = e.isEditing,
                        l = e.onChangeEditing,
                        u = Object(i.a)().t,
                        s = Object(g.a)().isFreePlan,
                        d = function(e) {
                            switch (e) {
                                case r.DO_NOT_AUTO_DELETE:
                                    return j.a.t("contact.opn.donotdelete");
                                case r.THIRTY_DAYS:
                                    return j.a.t("contact.opn.30d");
                                case r.SIXTY_DAYS:
                                    return j.a.t("contact.opn.60d");
                                case r.NINETY_DAYS:
                                    return j.a.t("contact.opn.90d");
                                default:
                                    return ""
                            }
                        };
                    return o.a.createElement(c.q.Item, {
                        title: u("contact.trash.lbl"),
                        header: s("contact") && o.a.createElement(h.b, null),
                        className: v()({
                            ui_freeplus: s("contact")
                        }),
                        editMode: a,
                        onClickItem: function(e) {
                            s("contact") || l(e)
                        },
                        renderView: function() {
                            return o.a.createElement(c.q.ItemView, null, d(t))
                        },
                        renderEdit: function() {
                            return o.a.createElement(c.q.ItemEdit, null, o.a.createElement(c.p, {
                                style: {
                                    width: "323px"
                                },
                                options: [{
                                    id: r.DO_NOT_AUTO_DELETE,
                                    label: d(r.DO_NOT_AUTO_DELETE)
                                }, {
                                    id: r.THIRTY_DAYS,
                                    label: d(r.THIRTY_DAYS)
                                }, {
                                    id: r.SIXTY_DAYS,
                                    label: d(r.SIXTY_DAYS)
                                }, {
                                    id: r.NINETY_DAYS,
                                    label: d(r.NINETY_DAYS)
                                }],
                                selectedId: t,
                                onSelect: function(e) {
                                    var t = e.id;
                                    return n(t)
                                }
                            }))
                        }
                    })
                },
                M = {
                    ALL: j.a.t("all.mmbr.export.external.contacts"),
                    ADMIN: j.a.t("admin.export.external.contacts")
                },
                _ = function(e) {
                    var t = e.value,
                        n = e.isEditing,
                        r = e.onChange,
                        a = e.onChangeEditing,
                        l = Object(i.a)().t;
                    return o.a.createElement(c.q.Item, {
                        title: l("export.external.contacts.lbl"),
                        header: o.a.createElement(c.c, null, o.a.createElement("p", {
                            className: "msg"
                        }, l("export.external.contacts.tooltip"))),
                        editMode: n,
                        onClickItem: a,
                        renderView: function() {
                            return o.a.createElement(c.q.ItemView, null, t ? M.ADMIN : M.ALL)
                        },
                        renderEdit: function() {
                            return o.a.createElement(c.q.ItemEdit, null, o.a.createElement(c.n, {
                                alignItems: "vertical",
                                options: [{
                                    id: "ALL",
                                    label: M.ALL
                                }, {
                                    id: "ADMIN",
                                    label: M.ADMIN
                                }],
                                selectedId: t ? "ADMIN" : "ALL",
                                onSelect: function(e) {
                                    var t = e.id;
                                    return r("ADMIN" === t)
                                }
                            }))
                        }
                    })
                },
                x = n(1691),
                N = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                P = o.a.createElement(x.a, null, (function(e) {
                    return e("common.opn.allow")
                })),
                R = o.a.createElement(x.a, null, (function(e) {
                    return e("common.opn.notallow")
                })),
                k = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        r = e.isEditing,
                        a = e.onChangeEditing,
                        l = Object(i.a)().t,
                        s = function(e) {
                            return N(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (r = e.currentTarget.checked, t.prev = 1, r) {
                                                t.next = 5;
                                                break
                                            }
                                            return t.next = 5, Object(u.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: o.a.createElement(I.a, {
                                                        i18nKey: "contact.alert.mytag.tit",
                                                        components: [o.a.createElement("span", {
                                                            key: "0",
                                                            className: "red"
                                                        })]
                                                    }),
                                                    description: o.a.createElement(o.a.Fragment, null, o.a.createElement(I.a, {
                                                        i18nKey: "contact.alert.mytag.desc",
                                                        components: [o.a.createElement("span", {
                                                            key: "0",
                                                            className: "red"
                                                        })]
                                                    }), o.a.createElement("br", null), l("security.extmsg.alert.common.desc")),
                                                    onCancel: t,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 5:
                                            n(r), t.next = 11;
                                            break;
                                        case 8:
                                            t.prev = 8, t.t0 = t.catch(1), console.error(t.t0);
                                        case 11:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [1, 8]
                                ])
                            })))
                        };
                    return o.a.createElement(c.q.Item, {
                        title: l("contact.mytag.lbl"),
                        editMode: r,
                        onClickItem: a,
                        renderView: function() {
                            return o.a.createElement(c.q.ItemView, null, t ? P : R)
                        },
                        renderEdit: function() {
                            return o.a.createElement(c.q.ItemEdit, null, o.a.createElement(c.r, {
                                label: l("contact.mytag.lbl"),
                                checked: t,
                                onChange: s
                            }), o.a.createElement(c.q.ParagraphLists, null, o.a.createElement("li", null, l("contact.mytag.desc"))))
                        }
                    })
                },
                q = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                };

            function Y(e) {
                return (Y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function U(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Y(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Y(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Y(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function V(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return F(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? F(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var B = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                },
                K = {
                    publicTagCreationAuthority: !1,
                    useUserTag: !1,
                    opening: !1,
                    recycleBinKeepingPeriod: !1,
                    sharedContactExportAdminsOnly: !1,
                    groupCreationPermission: !1,
                    displayAdditionalAndLeaveOfAbsenceMemberCount: !1
                };

            function X() {
                var e = this,
                    t = Object(i.a)().t,
                    n = Object(b.a)().isVisible,
                    r = Object(E.a)(),
                    g = V(Object(m.d)(void 0), 3),
                    y = g[0],
                    v = g[1],
                    h = g[2],
                    A = V(Object(s.a)(y), 3),
                    I = A[0],
                    S = A[1],
                    C = A[2],
                    j = Object(a.useMemo)((function() {
                        return !(!I.added && !I.removed)
                    }), [I]),
                    M = Object(a.useCallback)((function() {
                        return h(C)
                    }), [C, h]),
                    x = V(Object(m.d)(K), 3),
                    N = x[0],
                    P = x[1],
                    R = x[2],
                    Y = function() {
                        R(K)
                    },
                    F = function(e) {
                        return {
                            value: y[e],
                            isEditing: N[e],
                            onChange: function(t) {
                                return v(U({}, e, t))
                            },
                            onChangeEditing: function(t) {
                                return P(U({}, e, t))
                            }
                        }
                    };
                return Object(a.useEffect)((function() {
                    (function() {
                        return q(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, l.f.getContactSettings();
                                    case 2:
                                        return t = e.sent, e.abrupt("return", (r = void 0, a = void 0, o = void 0, c = void 0, {
                                            publicTagCreationAuthority: null !== (r = (n = t).publicTagCreationAuthority) && void 0 !== r ? r : "ADMIN",
                                            useUserTag: null !== (a = n.useUserTag) && void 0 !== a && a,
                                            opening: n.opening ? "ALL" : "MEMBER",
                                            recycleBinKeepingPeriod: null !== (o = n.recycleBinKeepingPeriod) && void 0 !== o ? o : -1,
                                            sharedContactExportAdminsOnly: null !== (c = n.sharedContactExportAdminsOnly) && void 0 !== c && c,
                                            groupCreationPermission: !!n.groupCreationPermission,
                                            displayAdditionalAndLeaveOfAbsenceMemberCount: n.displayAdditionalAndLeaveOfAbsenceMemberCount
                                        }));
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                                var n, r, a, o, c
                            }), e)
                        })))
                    })().then(h)
                }), []), o.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: t("gnb.service")
                    }]
                }, o.a.createElement(d.b, {
                    className: "service",
                    title: t("contact.pgtit"),
                    guide: "/adm-svcct-general-qm",
                    tabs: r,
                    task: o.a.createElement(o.a.Fragment, null, o.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            return B(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Object(p.a)();
                                        case 2:
                                            M(), Y();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: !j
                    }, t("common.cancel")), o.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            return B(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (y) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            return e.prev = 2, e.next = 5, Object(u.c)((function(e, n) {
                                                return {
                                                    type: "alert",
                                                    title: t("common.alert.confirmsave.tit"),
                                                    description: t("common.alert.confirmsave.desc.five"),
                                                    onCancel: n,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 5:
                                            return u.c.close(), S(), e.next = 9, l.f.setContactSettings({
                                                displayAdditionalAndLeaveOfAbsenceMemberCount: y.displayAdditionalAndLeaveOfAbsenceMemberCount,
                                                groupCreationPermission: y.groupCreationPermission,
                                                opening: "ALL" === y.opening,
                                                publicTagCreationAuthority: y.publicTagCreationAuthority,
                                                recycleBinKeepingPeriod: y.recycleBinKeepingPeriod,
                                                useUserTag: y.useUserTag,
                                                sharedContactExportAdminsOnly: y.sharedContactExportAdminsOnly
                                            });
                                        case 9:
                                            Object(f.a)(t("common.toast.saved")), Y(), e.next = 16;
                                            break;
                                        case 13:
                                            e.prev = 13, e.t0 = e.catch(2), console.warn(e.t0);
                                        case 16:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [2, 13]
                                ])
                            })))
                        },
                        disabled: !j
                    }, t("common.save"))),
                    sticky: !0,
                    onLeave: function(t) {
                        return B(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!j) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(p.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }, y && o.a.createElement("div", null, o.a.createElement(c.q, null, n("shared-contact") && o.a.createElement(o.a.Fragment, null, o.a.createElement(c.q.Items, {
                    title: o.a.createElement("strong", null, t("contact.customer.header"))
                }, o.a.createElement(T, Object.assign({}, F("publicTagCreationAuthority"))), o.a.createElement(k, Object.assign({}, F("useUserTag"))), o.a.createElement(w, Object.assign({}, F("opening"))), o.a.createElement(D, Object.assign({}, F("recycleBinKeepingPeriod"))), o.a.createElement(_, Object.assign({}, F("sharedContactExportAdminsOnly"))))), o.a.createElement(c.q.Items, {
                    title: o.a.createElement("strong", null, t("grp.btn.add.opn.grp"))
                }, o.a.createElement(L, Object.assign({}, F("groupCreationPermission")))), o.a.createElement(c.q.Items, {
                    title: o.a.createElement("strong", null, t("contact.company.header"))
                }, o.a.createElement(O, Object.assign({}, F("displayAdditionalAndLeaveOfAbsenceMemberCount"))))))))
            }
        }
    }
]);
//# sourceMappingURL=1245.76310b7d4ca088877edc.js.map