(window.webpackJsonp = window.webpackJsonp || []).push([
    [1217], {
        1702: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return v
            }));
            var r = n(0),
                a = n(7),
                i = n.n(a);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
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

            function o(e) {
                return (o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t, n) {
                var r = null;
                return "object" !== o(t) || null === t || Object.entries(t).forEach((function(a) {
                    var i = l(a, 2),
                        c = i[0],
                        u = i[1];
                    n(e[c], u) || (r = null != r ? r : {}, "object" === o(e[c]) && "object" === o(u) ? r[c] = s(e[c], t[c], n) : r[c] = u)
                })), r
            }

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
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
            var f = {
                added: null,
                removed: null
            };
            var v = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.a.isEqual,
                    n = Object(r.useState)(e),
                    a = m(n, 2),
                    l = a[0],
                    c = a[1],
                    o = Object(r.useState)(f),
                    d = m(o, 2),
                    v = d[0],
                    b = d[1];
                Object(r.useEffect)((function() {
                    if (null != e) {
                        if (null != l) return "object" !== u(e) || "object" !== u(l) ? e === l ? void b(f) : void b({
                            added: e,
                            removed: l
                        }) : void b({
                            added: s(l, e, t),
                            removed: s(e, l, t)
                        });
                        c(e)
                    }
                }), [e]);
                var p = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    c(t), b(f)
                };
                return [v, p, l]
            }
        },
        1739: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return u
            })), n.d(t, "a", (function() {
                return m
            }));
            var r = n(0),
                a = n.n(r),
                i = n(12),
                l = n.n(i),
                c = n(1761),
                o = n(37),
                s = ["value"];

            function u() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                return e.find((function(e) {
                    return e.value === t
                })) || {}
            }

            function m(e) {
                var t = e.id,
                    n = e.name,
                    r = e.onChange,
                    i = e.selectOptions,
                    l = u(i, e.selectedValue),
                    m = Object(c.a)(l);
                return a.a.createElement("div", {
                    className: "lw_selectbox",
                    title: m
                }, a.a.createElement("label", {
                    htmlFor: t,
                    className: "lw_selectbox_label"
                }, m), a.a.createElement("select", {
                    id: t,
                    name: n || t,
                    className: "lw_selectbox_source",
                    value: l.value,
                    onClick: Object(o.b)(),
                    onChange: r
                }, i.filter((function(e) {
                    return !e.disabled
                })).map((function(e) {
                    var t = e.value,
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
                                var i = Object.getOwnPropertySymbols(e);
                                for (r = 0; r < i.length; r++) n = i[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                            }
                            return a
                        }(e, s);
                    return a.a.createElement("option", {
                        key: t,
                        value: t
                    }, Object(c.a)(n))
                }))))
            }
            m.propTypes = {
                id: l.a.string.isRequired,
                name: l.a.string,
                selectOptions: l.a.arrayOf(l.a.shape({
                    value: l.a.any,
                    label: l.a.node,
                    createLabel: l.a.func,
                    labelKey: l.a.string,
                    labelInterpolation: l.a.object
                })),
                onChange: l.a.func,
                selectedValue: l.a.any
            }, m.defaultProp = {
                selectOptions: []
            }
        },
        1954: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(214),
                l = n(1706);
            t.a = function(e) {
                var t = e.id,
                    n = e.item,
                    c = Object(r.useContext)(l.a),
                    o = c.initialized,
                    s = c.selectedIds,
                    u = c.enable,
                    m = c.disable,
                    d = c.select,
                    f = c.unselect,
                    v = c.setItem,
                    b = s.includes(t);
                return Object(r.useEffect)((function() {
                    if (void 0 !== o) return u(t), v(t, n),
                        function() {
                            return m(t)
                        }
                }), [o]), a.a.createElement(i.s.CheckboxCell, {
                    checked: s.includes(t),
                    onChange: function() {
                        b ? f(t) : d(t)
                    }
                })
            }
        },
        1955: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(214),
                l = n(1706);
            t.a = function(e) {
                var t = e.type,
                    n = Object(r.useContext)(l.a),
                    c = n.isAllSelected,
                    o = n.selectEnabledAll,
                    s = n.unselectEnabledAll;
                return a.a.createElement(i.s.CheckboxCell, {
                    type: t,
                    checked: c,
                    onChange: function() {
                        c ? s() : o()
                    }
                })
            }
        },
        2142: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                i = n(214);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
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
            t.a = function(e) {
                var t = e.onSubmit,
                    n = e.onClickBack,
                    c = e.placeholder,
                    o = l(Object(r.useState)(""), 2),
                    s = o[0],
                    u = o[1];
                return a.a.createElement(i.w, {
                    onChange: function(e) {
                        u(e)
                    },
                    value: s,
                    onSubmit: function() {
                        t(s)
                    },
                    placeholder: c,
                    onClickBack: n,
                    onClickOutside: n
                })
            }
        },
        2583: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                i = n(214),
                l = n(139),
                c = n(1737),
                o = n(2013),
                s = n(1712),
                u = n(44),
                m = n(1702),
                d = n(1693),
                f = n(216),
                v = n(1698),
                b = n(1952),
                p = n(2181),
                h = n(2179),
                y = n(10),
                E = n(1937),
                g = [{
                    id: 0,
                    label: y.a.t("teamgroup.note.trashkeep.opn.infinite")
                }, {
                    id: 5,
                    label: y.a.t("teamgroup.note.trashkeep.opn.nthday", {
                        N: "5"
                    })
                }, {
                    id: 15,
                    label: y.a.t("teamgroup.note.trashkeep.opn.nthday", {
                        N: "15"
                    })
                }, {
                    id: 30,
                    label: y.a.t("teamgroup.note.trashkeep.opn.nthday", {
                        N: "30"
                    })
                }, {
                    id: 50,
                    label: y.a.t("teamgroup.note.trashkeep.opn.nthday", {
                        N: "50"
                    })
                }],
                k = function(e) {
                    var t = e.data,
                        n = e.editing,
                        r = e.mergeData,
                        c = e.onChangeEditing,
                        o = Object(l.a)().t,
                        s = Object(E.a)().isVisible;
                    return a.a.createElement(i.q.Items, {
                        title: a.a.createElement("strong", null, o("teamgroup.note.trashkeep.lbl"))
                    }, a.a.createElement(i.q.Item, {
                        title: o("teamgroup.note.trashkeep.lbl"),
                        header: a.a.createElement(i.c, null, a.a.createElement(i.c.Message, null, s("message-folder") ? o("drive.trashset.desc") : o("drive.trashset.desc3"))),
                        editMode: !!n.emptyCycle,
                        onClickItem: c("emptyCycle"),
                        renderView: function() {
                            var e;
                            return a.a.createElement(i.q.ItemView, null, a.a.createElement(i.q.Paragraph, null, null === (e = g.find((function(e) {
                                return t.emptyCycle === e.id
                            }))) || void 0 === e ? void 0 : e.label))
                        },
                        renderEdit: function() {
                            return a.a.createElement(i.q.ItemEdit, null, a.a.createElement(i.p, {
                                style: {
                                    width: "323px"
                                },
                                options: g,
                                selectedId: t.emptyCycle,
                                onSelect: function(e) {
                                    r({
                                        emptyCycle: e.id
                                    })
                                }
                            }))
                        }
                    }))
                },
                O = n(1692),
                j = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                },
                C = function(e) {
                    var t = e.data,
                        n = e.editing,
                        r = e.mergeData,
                        c = e.onChangeEditing,
                        o = Object(l.a)().t,
                        s = Object(E.a)().isVisible,
                        m = function() {
                            return j(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (n = !t.useFileRequest) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 4, Object(u.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: y.a.t("drive.filesharelink.alert.title"),
                                                    description: y.a.t("assistant.offalert.guide"),
                                                    checks: [y.a.t("drive.filesharelink.alert.desc")],
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 4:
                                            r({
                                                useFileRequest: n
                                            });
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return s("file-request") ? a.a.createElement(i.q.Items, {
                        title: a.a.createElement("strong", null, o("message.general.function.header"))
                    }, s("file-request") && a.a.createElement(i.q.Item, {
                        title: o("drive.filesharelink.lbl"),
                        header: a.a.createElement(i.c, null, a.a.createElement(i.c.Message, null, s("message-folder") ? a.a.createElement(O.a, {
                            i18nKey: "drive.filesharelink.tooltip"
                        }) : a.a.createElement(O.a, {
                            i18nKey: "drive.filesharelink.tooltip2"
                        }))),
                        editMode: !!n.useFileRequest,
                        onClickItem: c("useFileRequest"),
                        renderView: function() {
                            return a.a.createElement(i.q.ItemView, null, a.a.createElement(i.q.Paragraph, null, t.useFileRequest ? o("common.use") : o("common.notuse")))
                        },
                        renderEdit: function() {
                            return a.a.createElement(i.q.ItemEdit, null, a.a.createElement(i.r, {
                                label: "switch",
                                checked: t.useFileRequest,
                                onChange: m
                            }), a.a.createElement(i.q.ParagraphLists, null, a.a.createElement("li", null, a.a.createElement(O.a, {
                                i18nKey: "drive.filesharelink.desc",
                                components: [a.a.createElement("span", {
                                    key: "0",
                                    className: "negative"
                                })]
                            }))))
                        }
                    })) : null
                },
                S = {
                    serviceCd: "SETTING"
                },
                w = ["useCollaboDriveOfficeLink", "useCollaboDrivePublicLink", "useCollaboDriveSecurityLink", "useMemberOfficeLink", "useMemberPublicLink", "useMemberSecurityLink", "useShareDriveOfficeLink", "useShareDrivePublicLink", "useShareDriveSecurityLink"],
                A = n(31),
                N = n(84);

            function x(e) {
                return (x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function I(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != x(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != x(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == x(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var _ = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                },
                L = function(e) {
                    var t = e.data,
                        n = e.editMode,
                        r = e.title,
                        c = e.type,
                        s = e.onChangeData,
                        m = e.onClickItem,
                        d = Object(l.a)().t,
                        f = Object(A.h)(),
                        v = t["use".concat(c, "OfficeLink")],
                        b = t["use".concat(c, "PublicLink")],
                        p = t["use".concat(c, "SecurityLink")];
                    return a.a.createElement(i.q.Item, {
                        title: r,
                        editMode: n,
                        onClickItem: m,
                        renderView: function() {
                            return a.a.createElement(i.q.ItemView, null, v && a.a.createElement(i.q.Paragraph, null, d("drive.companyfolder.linkauth.opn.employee")), b && a.a.createElement(i.q.Paragraph, null, d("drive.companyfolder.linkauth.opn.haslink")), p && a.a.createElement(i.q.Paragraph, null, d("drive.companyfolder.linkauth.opn.otp")), !v && !b && !p && a.a.createElement(i.q.Paragraph, null, "-"))
                        },
                        renderEdit: function() {
                            return a.a.createElement(i.q.ItemEdit, null, a.a.createElement(i.e, {
                                label: d("drive.companyfolder.linkauth.opn.employee"),
                                checked: v,
                                onChange: function() {
                                    s(I({}, "use".concat(c, "OfficeLink"), !v))
                                }
                            }), a.a.createElement(i.e, {
                                label: d("drive.companyfolder.linkauth.opn.haslink"),
                                checked: b,
                                onChange: function() {
                                    s(I({}, "use".concat(c, "PublicLink"), !b))
                                }
                            }), a.a.createElement(i.e, {
                                label: d("drive.companyfolder.linkauth.opn.otp"),
                                checked: p,
                                onChange: function() {
                                    return _(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                        var t, n;
                                        return regeneratorRuntime.wrap((function(e) {
                                            for (;;) switch (e.prev = e.next) {
                                                case 0:
                                                    if (!p || "Member" !== c) {
                                                        e.next = 9;
                                                        break
                                                    }
                                                    return t = [d("teamgroup.folder.linkshare.desc5")], e.next = 4, o.a.getMailSecurityOptions();
                                                case 4:
                                                    return n = e.sent, n.data.usesDriveLink && t.push(a.a.createElement(O.a, {
                                                        i18nKey: "teamgroup.folder.linkshare.desc6",
                                                        components: [a.a.createElement(N.a, {
                                                            className: "link",
                                                            onClick: function() {
                                                                f.push("/mail/security/general")
                                                            }
                                                        })]
                                                    })), e.next = 9, Object(u.c)((function(e, n) {
                                                        return {
                                                            type: "alert",
                                                            title: d("drivefolder.linkshare.private.otp.title"),
                                                            description: d("assistant.offalert.guide"),
                                                            checks: t,
                                                            onConfirm: e,
                                                            onCancel: n
                                                        }
                                                    }));
                                                case 9:
                                                    s(I({}, "use".concat(c, "SecurityLink"), !p));
                                                case 10:
                                                case "end":
                                                    return e.stop()
                                            }
                                        }), e)
                                    })))
                                }
                            }))
                        }
                    })
                },
                D = function(e) {
                    var t = e.data,
                        n = e.editing,
                        r = e.usePersonalFolder,
                        c = e.mergeData,
                        o = e.onChangeEditing,
                        s = Object(l.a)().t,
                        m = Object(E.a)().isVisible,
                        d = function(e) {
                            ! function(e) {
                                return (m("message-folder") ? w : w.filter((function(e) {
                                    return !e.includes("Collabo")
                                }))).some((function(t) {
                                    return e[t]
                                }))
                            }(Object.assign(Object.assign({}, t), e)) ? Object(u.c)({
                                title: s("drive.alert.companyfolder.linkauth.tit"),
                                onConfirm: u.c.close
                            }): c(e)
                        };
                    return a.a.createElement(i.q.Items, {
                        title: a.a.createElement(a.a.Fragment, null, a.a.createElement("strong", null, s("teamgroup.folder.linkauth.lbl")), a.a.createElement(i.c, null, a.a.createElement(i.c.Message, null, m("message-folder") ? s("drive.linkshare.linkauth.tooltip") : s("drive.linkshare.linkauth.tooltip2"))))
                    }, a.a.createElement(L, {
                        data: t,
                        editMode: !!n.shareDriveLinkAuth,
                        title: s("audit.log.admin.detail.drive_group_folder.useOfficeFolder"),
                        type: "ShareDrive",
                        onChangeData: d,
                        onClickItem: o("shareDriveLinkAuth")
                    }), m("message-folder") && a.a.createElement(L, {
                        data: t,
                        editMode: !!n.collaboDriveLinkAuth,
                        title: s("drive.filetransfer.opn.teamgroupfolder"),
                        type: "CollaboDrive",
                        onChangeData: d,
                        onClickItem: o("collaboDriveLinkAuth")
                    }), r && a.a.createElement(L, {
                        data: t,
                        editMode: !!n.personalFolderLinkAuth,
                        title: s("drive.privatefolder.header"),
                        type: "Member",
                        onChangeData: d,
                        onClickItem: o("personalFolderLinkAuth")
                    }))
                },
                T = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                },
                K = [{
                    id: -1,
                    label: y.a.t("drive.companyfolder.linklife.opn.nolimit")
                }, {
                    id: 7,
                    label: y.a.t("drive.companyfolder.linklife.opn.7d")
                }, {
                    id: 30,
                    label: y.a.t("drive.companyfolder.linklife.opn.30d")
                }, {
                    id: 90,
                    label: y.a.t("drive.companyfolder.linklife.opn.90d")
                }, {
                    id: 180,
                    label: y.a.t("drive.companyfolder.linklife.opn.d180")
                }],
                R = function(e) {
                    var t = e.data,
                        n = e.editing,
                        r = e.mergeData,
                        c = e.onChangeEditing,
                        s = Object(l.a)().t,
                        m = Object(E.a)().isVisible,
                        d = Object(A.h)(),
                        f = function() {
                            return T(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, i;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!t.linkShare) {
                                                e.next = 10;
                                                break
                                            }
                                            return n = [s("teamgroup.folder.linkshare.desc5")], e.next = 4, o.a.getMailSecurityOptions();
                                        case 4:
                                            i = e.sent, i.data.usesDriveLink && n.push(a.a.createElement(O.a, {
                                                i18nKey: "teamgroup.folder.linkshare.desc6",
                                                components: [a.a.createElement(N.a, {
                                                    className: "link",
                                                    onClick: function() {
                                                        d.push("/mail/security/general")
                                                    }
                                                })]
                                            })), Object(u.c)({
                                                type: "alert",
                                                title: s("teamgroup.folder.linkshare.title"),
                                                description: s("assistant.offalert.guide"),
                                                onConfirm: function() {
                                                    r({
                                                        linkShare: !1
                                                    }), u.c.close()
                                                },
                                                onCancel: u.c.close,
                                                checks: n
                                            }), e.next = 11;
                                            break;
                                        case 10:
                                            r({
                                                linkShare: !0
                                            });
                                        case 11:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return a.a.createElement(i.q.Items, {
                        title: a.a.createElement(a.a.Fragment, null, a.a.createElement("strong", null, s("drive.linkshare.linkexp.title")), a.a.createElement(i.c, null, a.a.createElement(i.c.Message, null, m("message-folder") ? s("drive.linkshare.linkexp.tooltip") : s("drive.linkshare.linkexp.tooltip2"))))
                    }, a.a.createElement(i.q.Item, {
                        title: s("drive.companyfolder.linkshare.lbl"),
                        editMode: !!n.linkShare,
                        onClickItem: c("linkShare"),
                        renderView: function() {
                            return a.a.createElement(i.q.ItemView, null, a.a.createElement(i.q.Paragraph, null, t.linkShare ? s("drive.companyfolder.opn.use") : s("drive.companyfolder.opn.notuse")))
                        },
                        renderEdit: function() {
                            return a.a.createElement(i.q.ItemEdit, null, a.a.createElement(i.r, {
                                label: "switch",
                                checked: t.linkShare,
                                onChange: f
                            }), a.a.createElement(i.q.ParagraphLists, null, a.a.createElement("li", null, a.a.createElement(O.a, {
                                i18nKey: "teamgroup.folder.linkshare.desc3",
                                components: [a.a.createElement("span", {
                                    key: "0",
                                    className: "negative"
                                })]
                            }))))
                        }
                    }), t.linkShare && a.a.createElement(i.q.Item, {
                        title: s("drive.common.lbl.linklife"),
                        editMode: !!n.linkMaxDuration,
                        onClickItem: c("linkMaxDuration"),
                        renderView: function() {
                            var e;
                            return a.a.createElement(i.q.ItemView, null, a.a.createElement(i.q.Paragraph, null, null === (e = K.find((function(e) {
                                return t.linkMaxDuration === e.id
                            }))) || void 0 === e ? void 0 : e.label))
                        },
                        renderEdit: function() {
                            return a.a.createElement(i.q.ItemEdit, null, a.a.createElement(i.p, {
                                style: {
                                    width: "323px"
                                },
                                options: K,
                                selectedId: t.linkMaxDuration,
                                onSelect: function(e) {
                                    r({
                                        linkMaxDuration: e.id
                                    })
                                }
                            }))
                        }
                    }))
                },
                M = n(6),
                P = function(e) {
                    var t = e.data,
                        n = e.editing,
                        r = e.mergeData,
                        c = e.onChangeEditing,
                        o = e.onClickSubPage,
                        s = Object(l.a)().t,
                        u = Object(N.b)();
                    return a.a.createElement(i.q.Items, {
                        title: a.a.createElement(a.a.Fragment, null, a.a.createElement("strong", null, s("audit.log.admin.detail.drive_group_folder.useOfficeFolder")), a.a.createElement(i.c, null, a.a.createElement(i.c.Message, null, s("drive.shareddrive.tooltip1")), a.a.createElement(i.b, {
                            onClick: function() {
                                u.open("".concat(M.a.GUIDE_DOCS_URL, "/adm-svcdr-general-sdqm"))
                            }
                        }, s("common.viewdetails"))))
                    }, a.a.createElement(i.q.Item, {
                        title: s("drive.shareddrive.authority"),
                        editMode: !!n.shareDriveCreatePermission,
                        onClickItem: c("shareDriveCreatePermission"),
                        renderView: function() {
                            return a.a.createElement(i.q.ItemView, null, a.a.createElement(i.q.Paragraph, null, "SERVICE_ADMIN" === t.shareDriveCreatePermission ? s("teamgroup.auth.creategroup.opn.manager") : s("teamgroup.auth.creategroup.opn.mmbr")), a.a.createElement(i.q.Paragraph, null, a.a.createElement("button", {
                                type: "button",
                                className: "lwds_button",
                                onClick: o
                            }, s("drive.shareddrive.manage.label"))))
                        },
                        renderEdit: function() {
                            return a.a.createElement(i.q.ItemEdit, null, a.a.createElement(i.m, {
                                label: s("teamgroup.auth.creategroup.opn.manager"),
                                checked: "SERVICE_ADMIN" === t.shareDriveCreatePermission,
                                onChange: function() {
                                    return r({
                                        shareDriveCreatePermission: "SERVICE_ADMIN"
                                    })
                                }
                            }), a.a.createElement(i.m, {
                                label: s("teamgroup.auth.creategroup.opn.mmbr"),
                                checked: "ANYONE" === t.shareDriveCreatePermission,
                                onChange: function() {
                                    return r({
                                        shareDriveCreatePermission: "ANYONE"
                                    })
                                }
                            }), a.a.createElement(i.q.Paragraph, null, a.a.createElement("button", {
                                type: "button",
                                className: "lwds_button",
                                onClick: o
                            }, s("drive.shareddrive.manage.label"))))
                        }
                    }))
                },
                q = n(140),
                B = n(215),
                F = n(175),
                V = n(1938),
                U = n(109),
                z = n(1706),
                Y = n(1954),
                W = n(1955),
                G = n(1697),
                $ = n(1709);

            function H(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return X(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? X(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var J = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                },
                Z = Object(U.b)((function(e) {
                    var t = e.onClose,
                        n = Object(z.d)({
                            multiple: !0,
                            namespace: "inactive_table"
                        }),
                        o = n.hasSelected,
                        s = n.selectedIds,
                        m = H(Object(r.useState)(0), 2),
                        d = m[0],
                        v = m[1],
                        b = H(Object(r.useState)(!0), 2),
                        p = b[0],
                        h = b[1],
                        E = Object(f.c)((function() {
                            return h(!0), c.a.getShareDrives({
                                status: "INACTIVE"
                            }).then((function(e) {
                                return e.data.items || []
                            })).finally((function() {
                                h(!1)
                            }))
                        }), [d]),
                        g = Object(l.a)().t;
                    Object(r.useEffect)((function() {
                        var e = n.selectedIds.length;
                        0 === e || e <= 10 || (Object(u.c)({
                            type: "alert",
                            title: g("drive.shareddrive.delete.sel.maxalert"),
                            onConfirm: u.c.close
                        }), n.selectedIds.slice(10).forEach(n.unselect))
                    }), [n.selectedIds]);
                    return a.a.createElement(U.a, null, a.a.createElement(B.a, {
                        className: "ly_common ly_page ly_restore_shared_drive"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.restore.btn"
                    })), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement(z.a.Provider, {
                        value: n
                    }, a.a.createElement(i.s, null, o && a.a.createElement(i.t, {
                        tasks: [{
                            label: a.a.createElement(O.a, {
                                i18nKey: "drive.companyfolder.btn.emptytrash"
                            }),
                            color: "red",
                            onClick: function() {
                                Object(u.c)({
                                    type: "alert",
                                    title: a.a.createElement(O.a, {
                                        i18nKey: "drive.shareddrive.perdelete.alert.cnt.title",
                                        values: {
                                            N: s.length
                                        }
                                    }),
                                    checks: [a.a.createElement(O.a, {
                                        i18nKey: "drive.shareddrive.perdelete.alert.cnt.desc"
                                    })],
                                    onDelete: function() {
                                        return J(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                            return regeneratorRuntime.wrap((function(e) {
                                                for (;;) switch (e.prev = e.next) {
                                                    case 0:
                                                        return e.prev = 0, u.c.close(), F.a.show(), e.next = 5, Promise.all(s.map((function(e) {
                                                            return J(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                                return regeneratorRuntime.wrap((function(t) {
                                                                    for (;;) switch (t.prev = t.next) {
                                                                        case 0:
                                                                            return t.next = 2, c.a.deleteShareDrive(e);
                                                                        case 2:
                                                                        case "end":
                                                                            return t.stop()
                                                                    }
                                                                }), t)
                                                            })))
                                                        })));
                                                    case 5:
                                                        e.next = 10;
                                                        break;
                                                    case 7:
                                                        e.prev = 7, e.t0 = e.catch(0), console.log(e.t0);
                                                    case 10:
                                                        return e.prev = 10, Object(G.a)(a.a.createElement(O.a, {
                                                            i18nKey: "drive.shareddrive.perdelete.toast"
                                                        })), F.a.hide(), e.finish(10);
                                                    case 14:
                                                        v((function(e) {
                                                            return e + 1
                                                        })), n.unselectEnabledAll();
                                                    case 16:
                                                    case "end":
                                                        return e.stop()
                                                }
                                            }), e, null, [
                                                [0, 7, 10, 14]
                                            ])
                                        })))
                                    },
                                    onCancel: function() {
                                        u.c.close()
                                    }
                                })
                            }
                        }, {
                            label: a.a.createElement(O.a, {
                                i18nKey: "common.cancel"
                            }),
                            onClick: function() {
                                n.unselectEnabledAll()
                            }
                        }]
                    }), a.a.createElement(i.s.Head, {
                        style: {}
                    }, a.a.createElement(i.s.Row, null, a.a.createElement(W.a, null), a.a.createElement(i.s.Cell, null, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.list.namesize"
                    })), a.a.createElement(i.s.Cell, {
                        size: "large"
                    }, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.list.sharewith"
                    })), a.a.createElement(i.s.Cell, {
                        size: "large"
                    }, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.list.sharelink"
                    })), a.a.createElement(i.s.Cell, {
                        size: "large"
                    }, a.a.createElement(O.a, {
                        i18nKey: "org.restoreorgdata.lbl.expiry"
                    })), a.a.createElement(i.s.Cell, {
                        size: "large"
                    }, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.manage.label"
                    })))), !p && E && !!E.length && a.a.createElement(i.s.Body, null, E.map((function(e) {
                        var t = e.shareDriveId,
                            r = Math.ceil(q.DateTime.fromMillis(e.deletionTime).diffNow().as("days"));
                        return a.a.createElement(i.s.Row, {
                            key: t,
                            checked: s.includes(t)
                        }, a.a.createElement(Y.a, {
                            id: t,
                            item: Object.assign({
                                id: t
                            }, e)
                        }), a.a.createElement(i.s.Cell, {
                            cellTitle: y.a.t("drive.shareddrive.list.namesize")
                        }, a.a.createElement("span", {
                            className: "ellipsis bold"
                        }, e.name), a.a.createElement("span", null, Object($.b)(e.quota.used, "", 1))), a.a.createElement(i.s.Cell, {
                            size: "large",
                            cellTitle: y.a.t("drive.shareddrive.list.sharewith")
                        }, a.a.createElement("span", null, e.visible && ("ALL" === e.accessType ? g("contact.customer.opn.all") : "MEMBER_ONLY" === e.accessType ? g("contact.customer.opn.mmbr") : "TENANT_ALL" === e.accessType ? g("common.sharewith.groupcompany") : ""), !e.visible && a.a.createElement(O.a, {
                            i18nKey: "mmbr.dash.security.org.opn.limited"
                        }))), a.a.createElement(i.s.Cell, {
                            size: "large",
                            cellTitle: y.a.t("drive.shareddrive.list.sharelink")
                        }, a.a.createElement("span", null, e.useLink ? a.a.createElement(O.a, {
                            i18nKey: "cm_option13"
                        }) : a.a.createElement(O.a, {
                            i18nKey: "cm_option14"
                        }))), a.a.createElement(i.s.Cell, {
                            size: "large",
                            cellTitle: y.a.t("org.restoreorgdata.lbl.expiry")
                        }, a.a.createElement("span", null, Object($.d)(e.deletionTime, "yyyy.MM.dd")), a.a.createElement("br", null), a.a.createElement("span", null, a.a.createElement(O.a, {
                            i18nKey: "common.remain.days",
                            values: {
                                N: r
                            },
                            components: [a.a.createElement("em", {
                                className: "color_point",
                                key: "0"
                            })]
                        }))), a.a.createElement(i.s.Cell, {
                            size: "large",
                            cellTitle: y.a.t("drive.shareddrive.manage.label")
                        }, a.a.createElement("span", null, a.a.createElement(i.d, {
                            size: "small",
                            label: a.a.createElement(O.a, {
                                i18nKey: "drive.shareddrive.restore.btn"
                            }),
                            onClick: function() {
                                var e;
                                e = t, Object(u.c)({
                                    type: "alert",
                                    title: a.a.createElement(O.a, {
                                        i18nKey: "drive.shareddrive.restore.alert"
                                    }),
                                    confirmLabel: a.a.createElement(O.a, {
                                        i18nKey: "drive.shareddrive.restore.btn"
                                    }),
                                    onConfirm: function() {
                                        return J(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                            return regeneratorRuntime.wrap((function(t) {
                                                for (;;) switch (t.prev = t.next) {
                                                    case 0:
                                                        return t.prev = 0, u.c.close(), F.a.show(), t.next = 5, c.a.setSharedDrivesStatus({
                                                            status: "ACTIVE",
                                                            id: e
                                                        });
                                                    case 5:
                                                        n.unselectEnabledAll(), Object(G.a)(a.a.createElement(O.a, {
                                                            i18nKey: "drive.shareddrive.restore.toast"
                                                        })), t.next = 12;
                                                        break;
                                                    case 9:
                                                        t.prev = 9, t.t0 = t.catch(0), console.log(t.t0);
                                                    case 12:
                                                        return t.prev = 12, F.a.hide(), t.finish(12);
                                                    case 15:
                                                        v((function(e) {
                                                            return e + 1
                                                        }));
                                                    case 16:
                                                    case "end":
                                                        return t.stop()
                                                }
                                            }), t, null, [
                                                [0, 9, 12, 15]
                                            ])
                                        })))
                                    },
                                    onCancel: function() {
                                        u.c.close()
                                    }
                                })
                            }
                        }))))
                    }))), E && !E.length && a.a.createElement(i.h, {
                        icon: "data",
                        desc: a.a.createElement(O.a, {
                            i18nKey: "drive.shareddrive.restoreempty.title"
                        })
                    })), o && a.a.createElement(V.a, {
                        selection: n
                    }))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    }, a.a.createElement(O.a, {
                        i18nKey: "common.close"
                    }))))
                })),
                Q = n(141),
                ee = n(1694),
                te = n(1719),
                ne = n(15),
                re = n(1703),
                ae = function(e) {
                    var t = e.onSelect,
                        n = e.selectedIds,
                        r = Object(re.d)((function(e) {
                            return a.a.createElement(a.a.Fragment, null, a.a.createElement(i.d, {
                                label: a.a.createElement(O.a, {
                                    i18nKey: "common.cancel"
                                }),
                                onClick: function() {
                                    r.close()
                                }
                            }), a.a.createElement(i.d, {
                                label: a.a.createElement(O.a, {
                                    i18nKey: "common.add"
                                }),
                                type: "contained",
                                onClick: function() {
                                    t(e.selectedItems), r.close()
                                }
                            }))
                        }), {
                            initialSelectedIds: n
                        });
                    return a.a.createElement(i.d, {
                        label: a.a.createElement(O.a, {
                            i18nKey: "drive.shareddrive.exception.addemptype"
                        }),
                        size: "large",
                        onClick: function() {
                            r.open()
                        }
                    })
                },
                ie = n(21),
                le = n.n(ie),
                ce = n(64),
                oe = n(142);

            function se(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ue(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ue(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ue(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var me = function(e) {
                var t = e.buttonElement,
                    n = e.rootElement,
                    i = e.value,
                    c = e.onClick,
                    o = e.onClose,
                    s = Object(l.a)().t,
                    u = Object(oe.d)((function(e) {
                        var n = e.target;
                        n instanceof Node && ((null == t ? void 0 : t.contains(n)) || o())
                    })),
                    m = se(Object(r.useState)({}), 2),
                    d = m[0],
                    f = m[1];
                Object(r.useLayoutEffect)((function() {
                    var e, r, a, i, l, c, o = null == t ? void 0 : t.getBoundingClientRect(),
                        s = null === (e = u.current) || void 0 === e ? void 0 : e.getBoundingClientRect(),
                        m = n.getBoundingClientRect(),
                        d = (null !== (r = null == o ? void 0 : o.top) && void 0 !== r ? r : 0) - m.top + (null !== (a = null == o ? void 0 : o.height) && void 0 !== a ? a : 0),
                        v = (null !== (i = null == o ? void 0 : o.left) && void 0 !== i ? i : 0) - m.left + (null !== (l = null == o ? void 0 : o.width) && void 0 !== l ? l : 0) - (null !== (c = null == s ? void 0 : s.width) && void 0 !== c ? c : 0);
                    f({
                        top: "".concat(d + 10, "px"),
                        left: "".concat(v, "px")
                    })
                }), []);
                var v = function(e) {
                    return function(t) {
                        t.preventDefault(), t.stopPropagation(), c(e), o()
                    }
                };
                return Object(ce.createPortal)(a.a.createElement("div", {
                    className: "layer_permission",
                    style: d,
                    ref: u
                }, a.a.createElement("ul", null, a.a.createElement("li", {
                    className: le()({
                        selected: "WRITABLE" === i
                    })
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: v("WRITABLE")
                }, a.a.createElement("span", null, s("drive.shareddrive.exception.edit.lbl")), a.a.createElement("p", null, s("drive.shareddrive.member.readdesc")))), a.a.createElement("li", {
                    className: le()({
                        selected: "READABLE" === i
                    })
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: v("READABLE")
                }, a.a.createElement("span", null, s("drive.shareddrive.exception.read.lbl")), a.a.createElement("p", null, s("drive.shareddrive.member.editdesc")))))), n)
            };

            function de(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return fe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function fe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ve = function(e) {
                    var t, n = e.value,
                        i = e.onChange,
                        c = Object(l.a)().t,
                        o = Object(r.useRef)(null),
                        s = de(Object(r.useState)(!1), 2),
                        u = s[0],
                        m = s[1];
                    return a.a.createElement("div", {
                        className: "permission_cover"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: le()("btn_permission", {
                            on: u
                        }),
                        onClick: function() {
                            m((function(e) {
                                return !e
                            }))
                        },
                        ref: o
                    }, "WRITABLE" === n ? c("drive.shareddrive.exception.edit.lbl") : "READABLE" === n ? c("drive.shareddrive.exception.read.lbl") : ""), u && a.a.createElement(me, {
                        value: n,
                        onClick: function(e) {
                            return i(e)
                        },
                        onClose: function() {
                            return m(!1)
                        },
                        buttonElement: o.current,
                        rootElement: null !== (t = document.getElementById("edit-member-list")) && void 0 !== t ? t : document.body
                    }))
                },
                be = function(e) {
                    var t = e.email,
                        n = e.accountId,
                        r = e.id,
                        i = e.executive,
                        c = e.levelName,
                        o = e.nickName,
                        s = e.orgUnitName,
                        u = e.organizationName,
                        m = e.photoUrl,
                        d = e.name,
                        f = e.i18nName,
                        v = e.permissionType,
                        b = e.onClickEdit,
                        p = e.onClickDelete,
                        h = Object(l.a)().t,
                        y = n || t,
                        E = "function" != typeof p;
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement("li", {
                        className: "has_thmb"
                    }, a.a.createElement("div", {
                        className: "thumb"
                    }, a.a.createElement("span", {
                        className: "thmb_area"
                    }, a.a.createElement("img", {
                        src: m,
                        alt: ""
                    }))), a.a.createElement("div", {
                        className: "infor"
                    }, a.a.createElement("div", {
                        className: "name_box"
                    }, a.a.createElement("strong", {
                        className: "name"
                    }, d), f && a.a.createElement("span", {
                        lang: "en",
                        className: "lang"
                    }, f), o && a.a.createElement("span", {
                        lang: "en",
                        className: "nick"
                    }, "[", o, "]"), E && a.a.createElement("span", {
                        className: "ico_master"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, "master"))), a.a.createElement("div", {
                        className: "txt"
                    }, c && a.a.createElement("span", {
                        className: le()({
                            position: i
                        })
                    }, c), s && a.a.createElement("span", {
                        className: "team"
                    }, s), u && a.a.createElement("span", {
                        className: "corp"
                    }, u), y && a.a.createElement("span", {
                        className: "email"
                    }, y))), !E && !!b && a.a.createElement(ve, {
                        value: v,
                        onChange: b
                    }), !E && a.a.createElement("button", {
                        type: "button",
                        className: "remove",
                        onClick: function() {
                            p(r)
                        }
                    }, a.a.createElement("i", null, h("bot.common.cancelselect.btn")))))
                };

            function pe(e) {
                return function(e) {
                    if (Array.isArray(e)) return Ee(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ye(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function he(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || ye(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ye(e, t) {
                if (e) {
                    if ("string" == typeof e) return Ee(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ee(e, t) : void 0
                }
            }

            function Ee(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ge = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                },
                ke = function(e) {
                    var t = e.blind;
                    return a.a.createElement("span", {
                        className: "required"
                    }, !t && a.a.createElement(O.a, {
                        i18nKey: "mmbr.mmbrinfo.required"
                    }), t && a.a.createElement("i", {
                        className: "blind"
                    }, a.a.createElement(O.a, {
                        i18nKey: "mmbr.mmbrinfo.required"
                    })))
                },
                Oe = {
                    name: "",
                    description: "",
                    accessType: "ALL",
                    useLink: !1,
                    visible: !0,
                    administrators: [],
                    members: [],
                    accessRestrictions: [],
                    permissionType: "WRITABLE"
                },
                je = function(e) {
                    var t, n, o, s, d = e.onClose,
                        b = e.groupId,
                        p = Object(l.a)().t,
                        h = !!b,
                        E = Object(f.c)((function() {
                            return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (t = Oe, !b) {
                                                e.next = 10;
                                                break
                                            }
                                            return F.a.show(), e.prev = 3, e.next = 6, c.a.getShareDrive(b);
                                        case 6:
                                            t = e.sent;
                                        case 7:
                                            return e.prev = 7, F.a.hide(), e.finish(7);
                                        case 10:
                                            return j(t), w(t), e.abrupt("return", t);
                                        case 13:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [3, , 7, 10]
                                ])
                            })))
                        }), [b], {
                            default: Oe
                        }),
                        g = he(Object(r.useState)(Oe), 2),
                        k = g[0],
                        j = g[1],
                        C = he(Object(m.a)(k), 2),
                        S = C[0],
                        w = C[1],
                        A = S.added || S.removed,
                        x = ["TENANT_ALL", "ALL"].includes(k.accessType),
                        I = ["ALL"].includes(k.accessType),
                        _ = "description_drive_public_group_modify",
                        L = Object(f.c)((function() {
                            return Q.f.getUserTypes(!1).then((function(e) {
                                return e.data
                            }))
                        }), []),
                        D = Object(f.c)((function() {
                            return c.a.getGeneralConfig().then((function(e) {
                                return e.useShareDriveOfficeLink || e.useShareDrivePublicLink || e.useShareDriveSecurityLink
                            }))
                        }), []),
                        T = Object(ne.e)().data,
                        K = T.domainId,
                        R = T.isMultiDomain,
                        M = Object(r.useMemo)((function() {
                            var e = E.administrators.some((function(e) {
                                return "".concat(e.domainId) !== "".concat(K)
                            }));
                            return [{
                                id: "MEMBER_ONLY",
                                label: p("drive.shareddrive.list.sharewith.select"),
                                isActive: !0
                            }, {
                                id: "ALL",
                                label: p("drive.shareddrive.list.sharewith.all"),
                                isActive: !("TENANT_ALL" === E.accessType && e)
                            }, {
                                id: "TENANT_ALL",
                                label: p("drive.shareddrive.list.sharewith.group"),
                                isActive: R
                            }].filter((function(e) {
                                return e.isActive
                            }))
                        }), [R, E]),
                        P = function() {
                            return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!A) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(v.a)();
                                        case 3:
                                            d();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return a.a.createElement(ee.a, null, a.a.createElement(B.a, {
                        className: "ly_common ly_page ly_add_shared_drive"
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, h ? a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.edit.title"
                    }) : a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.add.title"
                    })), a.a.createElement("div", {
                        className: "btn_box"
                    }, a.a.createElement(i.d, {
                        size: "large",
                        label: a.a.createElement(O.a, {
                            i18nKey: "common.cancel"
                        }),
                        onClick: P
                    }), a.a.createElement(i.d, {
                        size: "large",
                        type: "contained",
                        label: h ? a.a.createElement(O.a, {
                            i18nKey: "common.save"
                        }) : a.a.createElement(O.a, {
                            i18nKey: "common.add"
                        }),
                        onClick: function() {
                            return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, ge(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                var t, n, r, i, l;
                                                return regeneratorRuntime.wrap((function(e) {
                                                    for (;;) switch (e.prev = e.next) {
                                                        case 0:
                                                            if (e.prev = 0, !(k.name.trim().length < 1)) {
                                                                e.next = 3;
                                                                break
                                                            }
                                                            throw new Error("EMPTY_NAME");
                                                        case 3:
                                                            if (!/[<>:"/\\|?*]/.test(k.name)) {
                                                                e.next = 5;
                                                                break
                                                            }
                                                            throw new Error("DISABLED_NAME");
                                                        case 5:
                                                            if (!k.name.startsWith(".") && !k.name.endsWith(".")) {
                                                                e.next = 7;
                                                                break
                                                            }
                                                            throw new Error("DISABLED_NAME_DOT");
                                                        case 7:
                                                            if (!(k.administrators.length < 1)) {
                                                                e.next = 9;
                                                                break
                                                            }
                                                            throw new Error("EMPTY_MASTER");
                                                        case 9:
                                                            if (r = {
                                                                    name: k.name.trim(),
                                                                    description: k.description,
                                                                    accessType: k.accessType,
                                                                    useLink: k.useLink,
                                                                    visible: k.visible,
                                                                    members: x ? [] : k.members.map((function(e) {
                                                                        return {
                                                                            id: e.id,
                                                                            type: e.type,
                                                                            permissionType: e.permissionType
                                                                        }
                                                                    })),
                                                                    administrators: k.administrators.map((function(e) {
                                                                        return e.id
                                                                    })),
                                                                    accessRestrictions: I ? k.accessRestrictions.map((function(e) {
                                                                        return e.id
                                                                    })) : [],
                                                                    permissionType: x ? k.permissionType : void 0
                                                                }, F.a.show(), !b) {
                                                                e.next = 17;
                                                                break
                                                            }
                                                            return e.next = 14, c.a.setShareDrive(b, r);
                                                        case 14:
                                                            Object(G.a)(a.a.createElement(O.a, {
                                                                i18nKey: "home.changesaved.toast"
                                                            })), e.next = 20;
                                                            break;
                                                        case 17:
                                                            return e.next = 19, c.a.createShareDrive(r);
                                                        case 19:
                                                            Object(G.a)(a.a.createElement(O.a, {
                                                                i18nKey: "drive.shareddrive.add.toast"
                                                            }));
                                                        case 20:
                                                            e.next = 45;
                                                            break;
                                                        case 22:
                                                            e.prev = 22, e.t0 = e.catch(0), i = (null === (n = null === (t = null === e.t0 || void 0 === e.t0 ? void 0 : e.t0.response) || void 0 === t ? void 0 : t.data) || void 0 === n ? void 0 : n.code) || e.t0.message, l = {
                                                                title: a.a.createElement(O.a, {
                                                                    i18nKey: "common.error.500.temp-error"
                                                                }),
                                                                description: ""
                                                            }, e.t1 = i, e.next = "RESOURCE_ALREADY_EXIST" === e.t1 ? 29 : "DISABLED_NAME" === e.t1 ? 31 : "DISABLED_NAME_DOT" === e.t1 ? 33 : "EMPTY_NAME" === e.t1 ? 35 : "EMPTY_MASTER" === e.t1 ? 37 : "EXCEED_MAX_SIZE" === e.t1 ? 39 : 41;
                                                            break;
                                                        case 29:
                                                            return l.title = a.a.createElement(O.a, {
                                                                i18nKey: "drive.shareddrive.validation.alert.inuse"
                                                            }), e.abrupt("break", 43);
                                                        case 31:
                                                            return l.title = a.a.createElement(O.a, {
                                                                i18nKey: "drive.shareddrive.name.character.alert"
                                                            }), e.abrupt("break", 43);
                                                        case 33:
                                                            return l.title = a.a.createElement(O.a, {
                                                                i18nKey: "drive.shareddrive.name.period.alert"
                                                            }), e.abrupt("break", 43);
                                                        case 35:
                                                            return l.title = a.a.createElement(O.a, {
                                                                i18nKey: "drive.shareddrive.noname.alert"
                                                            }), e.abrupt("break", 43);
                                                        case 37:
                                                            return l.title = a.a.createElement(O.a, {
                                                                i18nKey: "drive.shareddrive.nomaster.alert"
                                                            }), e.abrupt("break", 43);
                                                        case 39:
                                                            return l.title = a.a.createElement(O.a, {
                                                                i18nKey: "drive.shareddrive.max.alert"
                                                            }), e.abrupt("break", 43);
                                                        case 41:
                                                            return l.description = i, e.abrupt("break", 43);
                                                        case 43:
                                                            throw Object(u.a)(l), e.t0;
                                                        case 45:
                                                            return e.prev = 45, F.a.hide(), e.finish(45);
                                                        case 48:
                                                        case "end":
                                                            return e.stop()
                                                    }
                                                }), e, null, [
                                                    [0, 22, 45, 48]
                                                ])
                                            })));
                                        case 2:
                                            d(!0);
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    })), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("p", {
                        className: "legend"
                    }, a.a.createElement(ke, null)), a.a.createElement("div", {
                        className: "lw_table tb_shared_drive"
                    }, a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement(ke, {
                        blind: !0
                    }), a.a.createElement(O.a, {
                        i18nKey: "common.name"
                    })), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(i.j, {
                        placeholder: y.a.t("mail.routing.manageRoute.noticeInputName"),
                        coverClassName: "counter",
                        value: k.name,
                        onChange: function(e) {
                            var t = e.target.value;
                            j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    name: t.slice(0, 80)
                                })
                            }))
                        }
                    }, a.a.createElement("span", {
                        className: "cnt"
                    }, a.a.createElement("em", {
                        className: "typed"
                    }, k.name.length), "/80")))), a.a.createElement("div", {
                        className: "lw_tr"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement(O.a, {
                        i18nKey: "common.desc"
                    })), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "ta_cover counter"
                    }, a.a.createElement("textarea", {
                        id: _,
                        placeholder: y.a.t("home.addboard.boarddesc.plhd"),
                        value: k.description,
                        onChange: function(e) {
                            var t = e.target.value;
                            j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    description: t.slice(0, 300)
                                })
                            }))
                        }
                    }), a.a.createElement("label", {
                        htmlFor: _
                    }, a.a.createElement("i", {
                        className: "blind"
                    }, a.a.createElement(O.a, {
                        i18nKey: "home.addboard.boarddesc.plhd"
                    }))), a.a.createElement("span", {
                        className: "cnt"
                    }, a.a.createElement("em", {
                        className: "typed"
                    }, k.description.length), "/300")))), a.a.createElement("div", {
                        className: "lw_tr line master"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement(ke, {
                        blind: !0
                    }), a.a.createElement(O.a, {
                        i18nKey: "grp.edit.lbl.master"
                    })), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("div", {
                        className: "srch_member"
                    }, a.a.createElement(te.a, {
                        params: {
                            kinds: ["DOMAIN_USER"],
                            searchOnlyDomain: !1,
                            excludeAdditionalUser: !1
                        },
                        name: "public_group_master",
                        placeholder: y.a.t("grp.edit.plhd.mmbrsearch"),
                        selectionLayer: {
                            max: 100,
                            title: a.a.createElement(O.a, {
                                i18nKey: "contact.customer.cngmaster.header"
                            })
                        },
                        onSelectContactItem: function(e) {
                            var t = e.map((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        id: "".concat(e.id),
                                        type: "USER"
                                    })
                                })),
                                n = k.administrators.map((function(e) {
                                    return e.id
                                })),
                                r = t.filter((function(e) {
                                    return !n.includes(e.id)
                                }));
                            r.length + n.length > 100 && (Object(u.a)({
                                title: a.a.createElement(O.a, {
                                    i18nKey: "drive.shareddrive.add.maxalert.100"
                                })
                            }), r = r.slice(0, 100 - n.length));
                            var i = r.map((function(e) {
                                    return e.id
                                })),
                                l = (k.members || []).filter((function(e) {
                                    return !i.includes(e.id)
                                }));
                            j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    administrators: [].concat(pe(r), pe(e.administrators)),
                                    members: l
                                })
                            }))
                        }
                    }), a.a.createElement("ul", {
                        className: "member_list results"
                    }, null === (t = null == k ? void 0 : k.administrators) || void 0 === t ? void 0 : t.map((function(e) {
                        return a.a.createElement(be, Object.assign({
                            key: "mater_".concat(e.id)
                        }, e, {
                            onClickDelete: function(e) {
                                var t = k.administrators.filter((function(t) {
                                    return t.id !== e
                                }));
                                j((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        administrators: t
                                    })
                                }))
                            }
                        }))
                    })))), a.a.createElement("p", {
                        className: "caption"
                    }, a.a.createElement("strong", null, !!k.administrators[0] && k.administrators[0].name), k.administrators.length > 1 && a.a.createElement(O.a, {
                        i18nKey: "org.restoreorgdata.extrammbr.lbl",
                        values: {
                            N: k.administrators.length - 1
                        }
                    })))), a.a.createElement("div", {
                        className: "lw_tr line permission"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement(ke, {
                        blind: !0
                    }), a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.list.sharewith"
                    })), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement(i.n, {
                        selectedId: k.accessType,
                        onSelect: function(e) {
                            return ge(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, a, i, l;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if ("TENANT_ALL" !== (n = e.id) || !k.accessRestrictions.length) {
                                                t.next = 4;
                                                break
                                            }
                                            return Object(u.c)({
                                                type: "alert",
                                                title: p("drive.shareddrive.exception.alert.title"),
                                                description: p("drive.shareddrive.exception.alert.desc"),
                                                onConfirm: u.c.close
                                            }), t.abrupt("return");
                                        case 4:
                                            if (!h) {
                                                t.next = 14;
                                                break
                                            }
                                            return t.next = 7, c.a.getShareDriveFolderHasPermissions(b);
                                        case 7:
                                            if (r = t.sent, a = ["MEMBER_ONLY", "ALL", "TENANT_ALL"], i = E.members.some((function(e) {
                                                    return "".concat(e.domainId) !== "".concat(K)
                                                })), l = a.indexOf(n) < a.indexOf(E.accessType) || "ALL" === n && "MEMBER_ONLY" === E.accessType && i, !r || !l) {
                                                t.next = 14;
                                                break
                                            }
                                            return Object(u.c)({
                                                type: "alert",
                                                title: p("drive.shareddrive.exception.alert.desc"),
                                                description: p("ALL" === n ? "drive.shareddrive.exception.alert.desc2" : "drive.shareddrive.exception.alert.desc3"),
                                                onConfirm: u.c.close
                                            }), t.abrupt("return");
                                        case 14:
                                            j((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    accessType: n,
                                                    permissionType: ["ALL", "TENANT_ALL"].includes(n) ? "WRITABLE" : e.permissionType
                                                })
                                            }));
                                        case 15:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        options: M
                    }), x && a.a.createElement("div", null, I && a.a.createElement("div", {
                        className: "set_employment_type"
                    }, a.a.createElement("strong", null, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.exception.lbl"
                    })), a.a.createElement("p", null, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.exception.desc2"
                    }))), a.a.createElement("div", {
                        className: "set_permission"
                    }, a.a.createElement(i.m, {
                        label: p("drive.shareddrive.exception.edit.lbl"),
                        checked: "WRITABLE" === k.permissionType,
                        onChange: function() {
                            j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    permissionType: "WRITABLE"
                                })
                            }))
                        }
                    }), a.a.createElement(i.c, null, p("drive.shareddrive.exception.edit.desc")), a.a.createElement(i.m, {
                        label: p("drive.shareddrive.exception.read.lbl"),
                        checked: "READABLE" === k.permissionType,
                        onChange: function() {
                            j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    permissionType: "READABLE"
                                })
                            }))
                        }
                    }), a.a.createElement(i.c, null, p("drive.shareddrive.exception.read.desc"))), I && a.a.createElement(a.a.Fragment, null, !!(null == L ? void 0 : L.length) && a.a.createElement(ae, {
                        selectedIds: k.accessRestrictions.map((function(e) {
                            return e.id
                        })),
                        onSelect: function(e) {
                            var t = e.map((function(e) {
                                return {
                                    id: "".concat(e.id),
                                    type: "EMPLOYEE_TYPE",
                                    createdTime: Date.now()
                                }
                            }));
                            j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    accessRestrictions: pe(t)
                                })
                            }))
                        }
                    }), a.a.createElement("div", {
                        className: "added_list"
                    }, !k.accessRestrictions.length && ((null == L ? void 0 : L.length) ? a.a.createElement(i.h, {
                        desc: a.a.createElement(O.a, {
                            i18nKey: "drive.shareddrive.exception.empty",
                            components: [a.a.createElement(N.a, {
                                href: "/member/job/user-types"
                            })]
                        })
                    }) : a.a.createElement(i.h, {
                        desc: a.a.createElement(a.a.Fragment, null, a.a.createElement(O.a, {
                            i18nKey: "drive.shareddrive.exception.notusing"
                        }), a.a.createElement("br", null), a.a.createElement(N.a, {
                            href: "/member/job/user-types"
                        }, a.a.createElement(O.a, {
                            i18nKey: "drive.shareddrive.exception.useemptype"
                        })))
                    })), !!k.accessRestrictions.length && a.a.createElement("ul", null, k.accessRestrictions.map((function(e) {
                        return a.a.createElement("li", null, a.a.createElement("span", {
                            className: "title"
                        }, ((null == L ? void 0 : L.find((function(t) {
                            return "".concat(t.id) === e.id
                        }))) || {}).name), a.a.createElement("button", {
                            type: "button",
                            className: "btn_remove",
                            onClick: function() {
                                var t = k.accessRestrictions.filter((function(t) {
                                    return t.id !== e.id
                                }));
                                j((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        accessRestrictions: t
                                    })
                                }))
                            }
                        }, a.a.createElement("i", {
                            className: "blind"
                        }, "remove")))
                    })))))), "MEMBER_ONLY" === k.accessType && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                        id: "edit-member-list",
                        className: "srch_member"
                    }, a.a.createElement(te.a, {
                        params: {
                            kinds: ["DOMAIN_USER", "DOMAIN_ORGUNIT", "DOMAIN_GROUPS"]
                        },
                        name: "public_group_member",
                        selectionLayer: {
                            max: 100
                        },
                        placeholder: y.a.t("grp.edit.plhd.mmbrsearch"),
                        onSelectContactItem: function(e) {
                            var t, n = e.map((function(e) {
                                    var t = "DOMAIN_GROUPS" === e.kind ? "GROUP" : "DOMAIN_USER" === e.kind ? "USER" : "ORGUNIT";
                                    return Object.assign(Object.assign({}, e), {
                                        id: "".concat(e.id),
                                        type: t
                                    })
                                })),
                                r = k.administrators.map((function(e) {
                                    return e.id
                                })),
                                i = (null === (t = k.members) || void 0 === t ? void 0 : t.map((function(e) {
                                    return e.id
                                }))) || [],
                                l = n.filter((function(e) {
                                    return !i.includes(e.id) && !r.includes(e.id)
                                }));
                            i.length + l.length > 2e3 && (Object(u.a)({
                                title: a.a.createElement(O.a, {
                                    i18nKey: "drive.shareddrive.add.maxalert.2000"
                                })
                            }), l = l.slice(0, 2e3 - i.length)), l = l.map((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    isModify: !0,
                                    permissionType: "WRITABLE"
                                })
                            })), j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    members: [].concat(pe(l), pe(e.members))
                                })
                            }))
                        }
                    }), a.a.createElement("ul", {
                        className: "member_list results"
                    }, null === (n = k.members) || void 0 === n ? void 0 : n.filter((function(e) {
                        return e.isModify
                    })).map((function(e) {
                        return a.a.createElement(be, Object.assign({
                            key: "addedMembers".concat(e.id)
                        }, e, {
                            onClickEdit: function(t) {
                                var n = k.members.map((function(n) {
                                    return n.id === e.id ? Object.assign(Object.assign({}, n), {
                                        permissionType: t
                                    }) : n
                                }));
                                j((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        members: n
                                    })
                                }))
                            },
                            onClickDelete: function(e) {
                                var t = k.members.filter((function(t) {
                                    return t.id !== e
                                }));
                                j((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        members: t
                                    })
                                }))
                            }
                        }))
                    })), null === (o = null == k ? void 0 : k.administrators) || void 0 === o ? void 0 : o.map((function(e) {
                        return a.a.createElement(be, Object.assign({
                            key: "member_".concat(e.id)
                        }, e))
                    })), null === (s = null == k ? void 0 : k.members) || void 0 === s ? void 0 : s.filter((function(e) {
                        return !e.isModify
                    })).map((function(e) {
                        return a.a.createElement(be, Object.assign({
                            key: "member_".concat(e.id)
                        }, e, {
                            onClickEdit: function(t) {
                                var n = k.members.map((function(n) {
                                    return n.id === e.id ? Object.assign(Object.assign({}, n), {
                                        permissionType: t
                                    }) : n
                                }));
                                j((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        members: n
                                    })
                                }))
                            },
                            onClickDelete: function(e) {
                                var t = k.members.filter((function(t) {
                                    return t.id !== e
                                }));
                                j((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        members: t
                                    })
                                }))
                            }
                        }))
                    })))), (null == k ? void 0 : k.administrators) && (null == k ? void 0 : k.members) && a.a.createElement("p", {
                        className: "caption"
                    }, a.a.createElement(O.a, {
                        i18nKey: "common.totalCount",
                        components: [a.a.createElement("strong", null)],
                        values: {
                            n: k.administrators.length + k.members.length
                        }
                    }))))), D && a.a.createElement("div", {
                        className: "lw_tr line toggle_type"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.linkshare.title"
                    })), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("p", {
                        className: "text_cover"
                    }, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.linkshare.desc"
                    })), a.a.createElement(i.r, {
                        label: "linkshare",
                        checked: k.useLink,
                        onChange: function(e) {
                            e.target.checked ? j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    useLink: !0
                                })
                            })) : Object(u.c)({
                                type: "alert",
                                title: a.a.createElement(O.a, {
                                    i18nKey: "drive.shareddrive.linkshare.notuse.title"
                                }),
                                description: a.a.createElement(O.a, {
                                    i18nKey: "drive.shareddrive.linkshare.notuse.desc"
                                }),
                                onCancel: function() {
                                    u.c.close()
                                },
                                confirmLabel: a.a.createElement(O.a, {
                                    i18nKey: "common.yes"
                                }),
                                cancelLabel: a.a.createElement(O.a, {
                                    i18nKey: "common.no"
                                }),
                                onConfirm: function() {
                                    j((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            useLink: !1
                                        })
                                    })), u.c.close()
                                }
                            })
                        }
                    }))), h && a.a.createElement("div", {
                        className: "lw_tr line toggle_type"
                    }, a.a.createElement("div", {
                        className: "lw_th"
                    }, a.a.createElement(O.a, {
                        i18nKey: "bot.info.public.lbl"
                    })), a.a.createElement("div", {
                        className: "lw_td"
                    }, a.a.createElement("p", {
                        className: "text_cover"
                    }, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.private.desc"
                    })), a.a.createElement(i.r, {
                        label: "visible",
                        checked: k.visible,
                        onChange: function(e) {
                            var t = e.target.checked;
                            b && !t ? Object(u.c)({
                                type: "alert",
                                title: a.a.createElement(O.a, {
                                    i18nKey: "drive.shareddrive.private.alert.title"
                                }),
                                checks: [a.a.createElement(O.a, {
                                    i18nKey: "drive.shareddrive.private.alert.desc"
                                })],
                                onCancel: function() {
                                    u.c.close()
                                },
                                confirmLabel: a.a.createElement(O.a, {
                                    i18nKey: "common.yes"
                                }),
                                cancelLabel: a.a.createElement(O.a, {
                                    i18nKey: "common.no"
                                }),
                                onConfirm: function() {
                                    j((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            visible: !1
                                        })
                                    })), u.c.close()
                                }
                            }) : j((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    visible: !k.visible
                                })
                            }))
                        }
                    }))))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: P
                    }, a.a.createElement(O.a, {
                        i18nKey: "common.close"
                    }))))
                },
                Ce = n(1733),
                Se = n(2142),
                we = n(1746);

            function Ae(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ne(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ne(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ne(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var xe = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, i) {
                    function l(e) {
                        try {
                            o(r.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function c(e) {
                        try {
                            o(r.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function o(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, c)
                    }
                    o((r = r.apply(e, t || [])).next())
                }))
            };
            var Ie = function(e) {
                var t = e.reloadFlag,
                    n = e.onClickModify,
                    o = e.onChangeCount,
                    s = void 0 === o ? function() {} : o,
                    m = function() {
                        var e = Ae(Object(r.useState)(!1), 2),
                            t = e[0],
                            n = e[1],
                            a = Ae(Object(r.useState)(), 2);
                        return {
                            isSearchMode: t,
                            setIsSearchMode: n,
                            searchItem: a[0],
                            setSearchItem: a[1]
                        }
                    }(),
                    d = m.isSearchMode,
                    v = m.setIsSearchMode,
                    b = m.searchItem,
                    p = m.setSearchItem,
                    h = Object(z.d)({
                        multiple: !0,
                        namespace: "active_public_group"
                    }),
                    E = h.hasSelected,
                    g = h.selectedIds,
                    k = Ae(Object(r.useState)(0), 2),
                    j = k[0],
                    C = k[1],
                    S = Ae(Object(r.useState)(!0), 2),
                    w = S[0],
                    A = S[1],
                    N = Object(f.c)((function() {
                        var e = !j && void 0 === b;
                        return A(!0), F.a.show(), c.a.getShareDrives(Object.assign(Object.assign(Object.assign({}, e ? {
                            serviceCd: "SHARE_DRIVE"
                        } : {}), {
                            status: "ACTIVE"
                        }), b ? {
                            name: b
                        } : {})).then((function(e) {
                            return e.data.items || []
                        })).finally((function() {
                            A(!1), F.a.hide()
                        }))
                    }), [j, b]),
                    x = Object(f.c)((function() {
                        return c.a.getShareDrives({
                            status: "INACTIVE"
                        }).then((function(e) {
                            return e.data.items || []
                        }))
                    }), [j]),
                    I = (N || []).reduce((function(e, t) {
                        var n;
                        return e + ((null === (n = null == t ? void 0 : t.quota) || void 0 === n ? void 0 : n.used) || 0)
                    }), 0) + (x || []).reduce((function(e, t) {
                        var n;
                        return e + (null === (n = t.quota) || void 0 === n ? void 0 : n.used) || 0
                    }), 0),
                    _ = Object(l.a)().t;
                Object(r.useEffect)((function() {
                    t && C((function(e) {
                        return e + 1
                    }))
                }), [t]), Object(r.useEffect)((function() {
                    var e = h.selectedIds.length;
                    0 === e || e <= 10 || (Object(u.c)({
                        type: "alert",
                        title: _("drive.shareddrive.delete.sel.maxalert"),
                        onConfirm: u.c.close
                    }), h.selectedIds.slice(10).forEach(h.unselect))
                }), [h.selectedIds]);
                var L = !!b,
                    D = function(e) {
                        var t = e ? [e] : g,
                            n = !e;
                        Object(u.c)({
                            type: "alert",
                            title: n ? a.a.createElement(O.a, {
                                i18nKey: "drive.shareddrive.delete.alert.cnt.title",
                                values: {
                                    N: t.length
                                }
                            }) : a.a.createElement(O.a, {
                                i18nKey: "drive.shareddrive.delete.alert.title"
                            }),
                            checks: [a.a.createElement(O.a, {
                                i18nKey: "drive.shareddrive.delete.alert.desc1"
                            })],
                            description: a.a.createElement(O.a, {
                                i18nKey: "drive.shareddrive.delete.alert.desc2"
                            }),
                            onDelete: function() {
                                return xe(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.prev = 0, u.c.close(), F.a.show(), e.next = 5, Promise.all(t.map((function(e) {
                                                    return xe(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                        return regeneratorRuntime.wrap((function(t) {
                                                            for (;;) switch (t.prev = t.next) {
                                                                case 0:
                                                                    return t.next = 2, c.a.setSharedDrivesStatus({
                                                                        id: e,
                                                                        status: "INACTIVE"
                                                                    });
                                                                case 2:
                                                                case "end":
                                                                    return t.stop()
                                                            }
                                                        }), t)
                                                    })))
                                                })));
                                            case 5:
                                                e.next = 10;
                                                break;
                                            case 7:
                                                e.prev = 7, e.t0 = e.catch(0), console.log(e.t0);
                                            case 10:
                                                return e.prev = 10, Object(G.a)(a.a.createElement(O.a, {
                                                    i18nKey: "drive.shareddrive.delete.toast"
                                                })), F.a.hide(), e.finish(10);
                                            case 14:
                                                C((function(e) {
                                                    return e + 1
                                                })), h.unselectEnabledAll();
                                            case 16:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [0, 7, 10, 14]
                                    ])
                                })))
                            },
                            onCancel: function() {
                                u.c.close()
                            }
                        })
                    },
                    T = N && x ? (null == N ? void 0 : N.length) + (null == x ? void 0 : x.length) : void 0;
                Object(r.useEffect)((function() {
                    "number" == typeof T && s(T)
                }), [T]);
                var K = function() {
                    v(!1), p("")
                };
                return a.a.createElement(z.a.Provider, {
                    value: h
                }, a.a.createElement(i.s, null, !E && d && a.a.createElement(Se.a, {
                    onSubmit: function(e) {
                        p(e), v(!1)
                    },
                    placeholder: y.a.t("drive.shareddrive.list.search"),
                    onClickBack: K
                }), E && a.a.createElement(i.t, {
                    tasks: [{
                        label: a.a.createElement(O.a, {
                            i18nKey: "common.delete"
                        }),
                        color: "red",
                        onClick: function() {
                            D()
                        }
                    }]
                }), L && a.a.createElement(i.v, {
                    keywords: [{
                        value: b
                    }],
                    resultCount: w ? 0 : (null == N ? void 0 : N.length) || 0,
                    tasks: [{
                        icon: "reset",
                        onClick: K
                    }],
                    onClickBack: K
                }), !L && a.a.createElement(i.u, {
                    labels: [a.a.createElement(a.a.Fragment, null, N && a.a.createElement(O.a, {
                        i18nKey: "mmbr.bulk.add.completion.lyr.all.number",
                        components: [a.a.createElement("em", {
                            className: "point",
                            key: "0"
                        })],
                        values: {
                            N: N.length
                        }
                    }), x && a.a.createElement(a.a.Fragment, null, " ", "(", a.a.createElement(O.a, {
                        i18nKey: "common.delete"
                    }), " ", a.a.createElement("em", {
                        className: "warn"
                    }, x.length), ")")), !w && a.a.createElement(a.a.Fragment, null, a.a.createElement(O.a, {
                        i18nKey: "stat.drive.personalstat.total",
                        components: [a.a.createElement("em", {
                            className: "point"
                        })],
                        values: {
                            N: Object($.b)(I, " ", 1)
                        }
                    }), a.a.createElement(i.c, null, a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.list.tooltip"
                    })))],
                    tasks: [{
                        icon: "search",
                        onClick: function() {
                            v(!0)
                        }
                    }]
                }), a.a.createElement(i.s.Head, {
                    style: {
                        paddingRight: "2px"
                    }
                }, a.a.createElement(W.a, null), a.a.createElement(i.s.Cell, null, a.a.createElement(O.a, {
                    i18nKey: "drive.shareddrive.list.namesize"
                })), a.a.createElement(i.s.Cell, {
                    size: "large"
                }, a.a.createElement(O.a, {
                    i18nKey: "drive.shareddrive.list.sharewith"
                })), a.a.createElement(i.s.Cell, {
                    size: "medium"
                }, a.a.createElement(O.a, {
                    i18nKey: "drive.shareddrive.list.sharelink"
                })), a.a.createElement(i.s.Cell, {
                    size: "large"
                }, a.a.createElement(O.a, {
                    i18nKey: "drive.shareddrive.list.crtdate"
                })), a.a.createElement(i.s.Cell, {
                    size: "large"
                }, a.a.createElement(O.a, {
                    i18nKey: "drive.shareddrive.manage.label"
                }))), N && !!N.length && a.a.createElement(i.s.Body, null, !w && N.map((function(e) {
                    var t = e.shareDriveId;
                    return a.a.createElement(i.s.Row, {
                        key: t,
                        checked: g.includes(t)
                    }, a.a.createElement(Y.a, {
                        id: t,
                        item: Object.assign({
                            id: t
                        }, e)
                    }), a.a.createElement(i.s.Cell, {
                        cellTitle: y.a.t("drive.shareddrive.list.namesize")
                    }, a.a.createElement("span", {
                        className: "ellipsis bold"
                    }, b ? a.a.createElement(we.a, {
                        keyword: b
                    }, e.name) : e.name), a.a.createElement("span", null, Object($.b)(e.quota.used, "", 1))), a.a.createElement(i.s.Cell, {
                        size: "large",
                        cellTitle: y.a.t("drive.shareddrive.list.sharewith")
                    }, a.a.createElement("span", null, e.visible && ("ALL" === e.accessType ? _("contact.customer.opn.all") : "MEMBER_ONLY" === e.accessType ? _("contact.customer.opn.mmbr") : "TENANT_ALL" === e.accessType ? _("common.sharewith.groupcompany") : ""), !e.visible && a.a.createElement(O.a, {
                        i18nKey: "mmbr.dash.security.org.opn.limited"
                    }))), a.a.createElement(i.s.Cell, {
                        size: "medium",
                        cellTitle: y.a.t("drive.shareddrive.list.sharelink")
                    }, a.a.createElement("span", null, e.useLink ? a.a.createElement(O.a, {
                        i18nKey: "cm_option13"
                    }) : a.a.createElement(O.a, {
                        i18nKey: "cm_option14"
                    }))), a.a.createElement(i.s.Cell, {
                        size: "large",
                        cellTitle: y.a.t("drive.shareddrive.list.crtdate")
                    }, a.a.createElement("span", null, Object($.d)(e.createdTime, "yyyy.MM.dd"))), a.a.createElement(i.s.Cell, {
                        size: "large",
                        cellTitle: y.a.t("drive.shareddrive.manage.label")
                    }, a.a.createElement("span", {
                        className: "links"
                    }, a.a.createElement(Ce.a, {
                        href: "#",
                        onClick: function() {
                            n(t)
                        }
                    }, a.a.createElement(O.a, {
                        i18nKey: "common.modify"
                    })), a.a.createElement(Ce.a, {
                        className: "color_red",
                        href: "#",
                        onClick: function() {
                            D(t)
                        }
                    }, a.a.createElement(O.a, {
                        i18nKey: "common.delete"
                    })))))
                }))), E && a.a.createElement(V.a, {
                    selection: h
                }), N && !N.length && a.a.createElement(i.h, {
                    icon: L ? "search" : "data",
                    title: L ? "" : a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.empty.title"
                    }),
                    desc: L ? a.a.createElement(O.a, {
                        i18nKey: "org.noresult.desc"
                    }) : a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.empty.desc"
                    })
                })))
            };

            function _e(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Le(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Le(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Le(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var De = function() {
                var e = _e(Object(r.useState)(0), 2),
                    t = e[0],
                    n = e[1],
                    l = _e(Object(r.useState)(), 2),
                    c = l[0],
                    o = l[1],
                    s = _e(Object(r.useState)(), 2),
                    m = s[0],
                    f = s[1];
                return a.a.createElement(a.a.Fragment, null, a.a.createElement(d.d, {
                    className: "service fix_layout",
                    title: a.a.createElement(O.a, {
                        i18nKey: "drive.shareddrive.pgtit"
                    }),
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement(i.d, {
                        label: a.a.createElement(O.a, {
                            i18nKey: "drive.shareddrive.restore.btn"
                        }),
                        onClick: function() {
                            var e;
                            null === (e = document.querySelector(".wrap")) || void 0 === e || e.classList.toggle("noscroll", !0), Z.open({
                                onClose: function() {
                                    var e;
                                    null === (e = document.querySelector(".wrap")) || void 0 === e || e.classList.toggle("noscroll", !1), Z.close(), n((function(e) {
                                        return e + 1
                                    }))
                                }
                            })
                        }
                    }), a.a.createElement(i.d, {
                        label: a.a.createElement(O.a, {
                            i18nKey: "audit.btn.add"
                        }),
                        onClick: function() {
                            "number" == typeof c && (c > 1e3 ? Object(u.a)({
                                title: a.a.createElement(O.a, {
                                    i18nKey: "drive.shareddrive.max.alert"
                                })
                            }) : f(""))
                        },
                        type: "contained"
                    }))
                }, a.a.createElement(Ie, {
                    reloadFlag: t,
                    onClickModify: function(e) {
                        var t;
                        null === (t = document.querySelector(".wrap")) || void 0 === t || t.classList.toggle("noscroll", !0), f(e)
                    },
                    onChangeCount: o
                })), "string" == typeof m && a.a.createElement(je, {
                    groupId: m,
                    onClose: function(e) {
                        var t;
                        null === (t = document.querySelector(".wrap")) || void 0 === t || t.classList.toggle("noscroll", !1), f(void 0), e && n((function(e) {
                            return e + 1
                        }))
                    }
                }))
            };

            function Te(e) {
                return (Te = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Ke(e) {
                return function(e) {
                    if (Array.isArray(e)) return qe(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Pe(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Re(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != Te(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != Te(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == Te(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Me(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, i, l, c = [],
                            o = !0,
                            s = !1;
                        try {
                            if (i = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (r = i.call(n)).done) && (c.push(r.value), c.length !== t); o = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || Pe(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Pe(e, t) {
                if (e) {
                    if ("string" == typeof e) return qe(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qe(e, t) : void 0
                }
            }

            function qe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Be = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, i) {
                        function l(e) {
                            try {
                                o(r.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function c(e) {
                            try {
                                o(r.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, c)
                        }
                        o((r = r.apply(e, t || [])).next())
                    }))
                },
                Fe = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                };
            t.default = function() {
                var e = Object(l.a)().t,
                    t = Object(d.f)(),
                    n = Object(s.a)(Object(h.getDataConfig)(), (function(e) {
                        return e.data
                    })).data,
                    y = Object(p.c)(S),
                    E = Me(Object(f.d)(null), 3),
                    g = E[0],
                    O = E[1],
                    j = E[2],
                    A = Me(Object(m.a)(g), 3),
                    N = A[0],
                    x = A[1],
                    I = A[2],
                    _ = Me(Object(r.useState)(!1), 2),
                    L = _[0],
                    T = _[1],
                    K = Me(Object(r.useState)({}), 2),
                    M = K[0],
                    q = K[1],
                    B = Object(r.useMemo)((function() {
                        return null == n ? void 0 : n.usePersonalFolder
                    }), [n]),
                    F = Object(r.useMemo)((function() {
                        return !(!N.added && !N.removed)
                    }), [N]),
                    V = Object(r.useCallback)((function() {
                        return j(I)
                    }), [I]),
                    U = function(e) {
                        return function() {
                            q((function(t) {
                                return Object.assign(Object.assign({}, t), Re({}, e, !t[e]))
                            }))
                        }
                    },
                    z = function() {
                        return Be(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        c.a.getGeneralConfig(!0).then((function(e) {
                                            var t = w.some((function(t) {
                                                return e[t]
                                            }));
                                            j(Object.assign(Object.assign(Object.assign({}, e), {
                                                linkShare: t
                                            }), t ? {} : Object.assign({}, Object.assign.apply(Object, [{}].concat(Ke(w.map((function(e) {
                                                return Re({}, e, !0)
                                            })))))))), x()
                                        }));
                                    case 1:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    };
                return Object(r.useEffect)((function() {
                    z()
                }), []), Object(r.useEffect)((function() {
                    q((function(e) {
                        return Object.assign(Object.assign({}, e), {
                            shareDriveLinkAuth: !1,
                            collaboDriveLinkAuth: !1,
                            personalFolderLinkAuth: !1
                        })
                    }))
                }), [null == g ? void 0 : g.linkShare]), a.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }]
                }, a.a.createElement(d.b, {
                    className: "sticky_box with_tab service",
                    title: e("lnb.service.drive"),
                    guide: "/adm-svcdr-general-qm",
                    sticky: !0,
                    tabs: h.tabs,
                    onLeave: !window.location.hash.startsWith("#file-version") && function(e) {
                        return Be(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!F) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(v.a)();
                                    case 3:
                                        return t.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    } || void 0,
                    task: a.a.createElement(b.a, {
                        onCancel: function() {
                            return Be(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!F) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(v.a)();
                                        case 3:
                                            V(), q({});
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        onSave: function() {
                            return Be(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, r, i, l, s, m, d, f, v, b;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (g) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 2:
                                            return t.next = 4, Object(u.c)((function(t, n) {
                                                return {
                                                    title: e("common.alert.confirmsave.tit"),
                                                    description: e("common.alert.confirmsave.desc.later"),
                                                    onConfirm: t,
                                                    onCancel: n
                                                }
                                            }));
                                        case 4:
                                            return t.prev = 4, i = g.linkShare, l = Fe(g, ["linkShare"]), t.next = 8, c.a.setGeneralConfig(i ? l : Object.assign(Object.assign({}, l), Object.assign.apply(Object, [{}].concat(Ke(w.map((function(e) {
                                                return Re({}, e, !1)
                                            })))))));
                                        case 8:
                                            return t.next = 10, o.a.getDriveSecurityLinkSetting();
                                        case 10:
                                            if (s = t.sent, m = s.data, d = m.useDriveLink, f = m.driveLinkCount, v = m.requiredDriveLink, b = (null === (n = N.removed) || void 0 === n ? void 0 : n.linkShare) || (null === (r = N.removed) || void 0 === r ? void 0 : r.useMemberSecurityLink), !d || !b) {
                                                t.next = 19;
                                                break
                                            }
                                            return t.next = 19, o.a.updateDriveSecurityLinkSetting({
                                                useDriveLink: !1,
                                                driveLinkCount: f,
                                                requiredDriveLink: v
                                            });
                                        case 19:
                                            return t.next = 21, z();
                                        case 21:
                                            q({}), Object(u.c)({
                                                title: e("common.alert.saveDone"),
                                                description: e("common.alert.confirmsave.desc.later"),
                                                onConfirm: u.c.close
                                            }), t.next = 28;
                                            break;
                                        case 25:
                                            t.prev = 25, t.t0 = t.catch(4), Object(u.c)({
                                                title: a.a.createElement("p", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: e("mmbr.dash.device.error")
                                                    }
                                                }),
                                                onConfirm: u.c.close
                                            });
                                        case 28:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [4, 25]
                                ])
                            })))
                        },
                        cancelDisabled: !F,
                        saveDisabled: !F
                    })
                }, a.a.createElement("div", null, a.a.createElement(i.q, null, g && a.a.createElement(a.a.Fragment, null, a.a.createElement(C, {
                    data: g,
                    editing: M,
                    mergeData: O,
                    onChangeEditing: U
                }), a.a.createElement(P, {
                    data: g,
                    editing: M,
                    mergeData: O,
                    onChangeEditing: U,
                    onClickSubPage: function() {
                        return t.push("#public-group")
                    }
                }), a.a.createElement(R, {
                    data: g,
                    editing: M,
                    mergeData: O,
                    onChangeEditing: U
                }), g.linkShare && a.a.createElement(D, {
                    data: g,
                    editing: M,
                    usePersonalFolder: B,
                    mergeData: O,
                    onChangeEditing: U
                }), a.a.createElement(k, {
                    data: g,
                    editing: M,
                    mergeData: O,
                    onChangeEditing: U
                }))), a.a.createElement(i.q, null, a.a.createElement(i.q.AdvancedButton, {
                    showAdvanced: L,
                    onClick: function(e) {
                        return T(e)
                    }
                }, e("drive.general.advanced")), a.a.createElement(p.a, {
                    data: y.data,
                    onClickSubPage: function() {
                        return t.push("#file-version")
                    }
                })))), a.a.createElement(d.e, {
                    hash: "#file-version"
                }, a.a.createElement(p.b, {
                    fileVersion: y
                })), a.a.createElement(d.e, {
                    hash: "#public-group"
                }, a.a.createElement(De, null)))
            }
        }
    }
]);
//# sourceMappingURL=1217.b8754de27422ded76c6b.js.map