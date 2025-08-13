(window.webpackJsonp = window.webpackJsonp || []).push([
    [1265], {
        2084: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return u
            }));
            var a = n(0),
                r = n(139),
                l = n(44);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function i(e) {
                var t = [];
                return e.forEach((function(e) {
                    return t.push(e)
                })), t
            }

            function s() {
                var e = Object(r.a)().t;
                return function() {
                    Object(l.c)({
                        title: e("org.alert.maxselect.tit"),
                        description: e("org.alert.maxselect.desc"),
                        onConfirm: l.c.close
                    })
                }
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
                        return !0
                    },
                    n = 100,
                    r = Object(a.useRef)(new Map),
                    l = Object(a.useState)(i(r.current)),
                    o = c(l, 2),
                    u = o[0],
                    m = o[1],
                    d = u.length,
                    f = d < n,
                    p = s(),
                    b = Object(a.useCallback)((function(e) {
                        t(e) && r.current.set(e.id, e)
                    }), [t]),
                    g = function(e, t) {
                        t ? f ? b(e) : p() : r.current.delete(e.id), m(i(r.current))
                    },
                    v = e.length && e.every((function(e) {
                        return r.current.get(e.id)
                    })),
                    y = function() {
                        var t = !1;
                        v ? e.forEach((function(e) {
                            return r.current.delete(e.id)
                        })) : (t = d + e.length > n, f && e.forEach((function(e) {
                            r.current.size < n && b(e)
                        }))), m(i(r.current)), t && p()
                    },
                    E = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "ALL";
                        "ALL" === e && r.current.clear(), r.current.delete(e), m(i(r.current))
                    },
                    h = v || !!u.length,
                    O = Object(a.useCallback)((function(e) {
                        return v || !!r.current.get(e)
                    }), [v]);
                return {
                    onCheckItem: g,
                    checkedAll: v,
                    checkedItems: u,
                    onChangeAll: y,
                    hasChecked: h,
                    removeCheckedItem: E,
                    getIsChecked: O
                }
            }
        },
        2085: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return i
            }));
            var a = n(0),
                r = n(7),
                l = n.n(r);

            function c(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function i() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : l.a.noop,
                    t = Object(a.useState)(""),
                    n = c(t, 2),
                    r = n[0],
                    o = n[1],
                    i = Object(a.useState)(!1),
                    s = c(i, 2),
                    u = s[0],
                    m = s[1],
                    d = Object(a.useMemo)((function() {
                        return l.a.debounce(e, 300)
                    }), [e]),
                    f = Object(a.useCallback)((function(e) {
                        o(e), d(e.trim())
                    }), []),
                    p = Object(a.useCallback)((function() {
                        m(!0)
                    }), []),
                    b = Object(a.useCallback)((function() {
                        m(!1)
                    }), []),
                    g = function() {
                        o(""), d(""), m(!1)
                    };
                return {
                    shouldSearch: u,
                    openSearch: p,
                    closeSearch: b,
                    keyword: r,
                    setKeyword: f,
                    resetSearch: g,
                    setShouldSearch: m,
                    searchDone: r && !u
                }
            }
        },
        2570: function(e, t, n) {
            "use strict";
            n.r(t);
            var a = n(0),
                r = n.n(a),
                l = n(139),
                c = n(31),
                o = n(141),
                i = n(1699),
                s = n(44),
                u = n(6),
                m = n(15),
                d = n(1693),
                f = n(4),
                p = n(146),
                b = n(1697),
                g = n(21),
                v = n.n(g),
                y = n(1753),
                E = n(1692),
                h = n(2186),
                O = function(e) {
                    var t = e.data,
                        n = e.updateData,
                        a = Object(l.a)().t,
                        c = Object(m.e)().data.services;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement(h.e, {
                        label: a("mmbr.group.download.data.info"),
                        bubbleTipMessage: r.a.createElement(E.a, {
                            i18nKey: "mmbr.group.download.data.info.tooltip"
                        }),
                        checked: "GROUP" === t.dataType,
                        onChange: function() {
                            n({
                                dataType: "GROUP"
                            })
                        }
                    }), c.has("message") && r.a.createElement(r.a.Fragment, null, r.a.createElement(h.a, {
                        label: a("mmbr.download.data.storage.used"),
                        checked: t.withUsage,
                        disabled: "GROUP_MEMBER" === t.dataType,
                        onChange: function(e) {
                            n({
                                withUsage: e.target.checked
                            })
                        }
                    }), r.a.createElement(h.a, {
                        label: a("mmbr.download.last.used.date"),
                        checked: t.withChannelUpdateTime,
                        disabled: "GROUP_MEMBER" === t.dataType,
                        onChange: function(e) {
                            n({
                                withChannelUpdateTime: e.target.checked
                            })
                        }
                    })), r.a.createElement(h.e, {
                        label: a("mmbr.group.download.data.mmbr"),
                        bubbleTipMessage: a("mmbr.group.download.data.mmbr.tooltip"),
                        checked: "GROUP_MEMBER" === t.dataType,
                        onChange: function() {
                            n({
                                dataType: "GROUP_MEMBER",
                                withUsage: !1,
                                withChannelUpdateTime: !1
                            })
                        }
                    }))
                },
                N = function(e) {
                    var t = e.data,
                        n = e.updateData;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        id: "ly_file_type_csv",
                        name: "ly_file_type",
                        className: "lw_radio",
                        value: "CSV",
                        checked: "CSV" === t.fileType,
                        onChange: function() {
                            return n({
                                fileType: "CSV"
                            })
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "ly_file_type_csv"
                    }, r.a.createElement("span", {
                        className: "ico_gul_20"
                    }), "CSV")), r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        id: "ly_file_type_xlsx",
                        name: "ly_file_type",
                        className: "lw_radio",
                        value: "EXCEL",
                        checked: "EXCEL" === t.fileType,
                        onChange: function() {
                            return n({
                                fileType: "EXCEL"
                            })
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "ly_file_type_xlsx"
                    }, r.a.createElement("span", {
                        className: "ico_xls_20"
                    }), "XLSX")))
                },
                j = n(214),
                _ = n(2015),
                k = n(1698),
                C = n(45),
                x = n(1733),
                S = n(215),
                w = n(1694),
                I = n(1706),
                A = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                R = function(e) {
                    var t = e.selectedGroups,
                        n = void 0 === t ? [] : t,
                        a = e.taskChildren,
                        c = e.onClose,
                        i = Object(l.a)().t,
                        s = Object(I.d)({
                            defaultSelectedItems: n.map((function(e) {
                                return [e.id, e]
                            }))
                        }),
                        u = Object(p.e)((function(e) {
                            return A(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, a, r;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return a = {
                                                cursor: e,
                                                maxResults: 50
                                            }, t.next = 3, o.f.getDownloadableGroups(a);
                                        case 3:
                                            return r = t.sent, t.abrupt("return", {
                                                values: r.data.groups,
                                                nextCursor: null !== (n = r.data.nextCursor) && void 0 !== n ? n : null
                                            });
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }), null),
                        m = u.values,
                        d = u.handleScroll;
                    return Object(p.c)(), r.a.createElement(w.a, null, r.a.createElement(S.a, {
                        className: "ly_common ly_page ly_org_tree",
                        onScroll: d
                    }, r.a.createElement("div", {
                        className: "tit_box"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, i("mmbr.group.download.select.group.lbl"))), r.a.createElement("div", {
                        className: "btn_box"
                    }, a(s)), r.a.createElement(I.a.Provider, {
                        value: s
                    }, r.a.createElement("div", {
                        className: "org_container"
                    }, r.a.createElement("section", {
                        className: "organization"
                    }, r.a.createElement("ul", {
                        className: "org_tree"
                    }, m.map((function(e) {
                        var t = s.selectedIds.includes(e.id),
                            n = function() {
                                t ? s.unselect(e.id) : s.select(e.id)
                            };
                        return r.a.createElement("li", {
                            key: e.id
                        }, r.a.createElement("span", {
                            className: v()("tree_item", "group", {
                                selected: t,
                                no_hover: C.isIOS
                            })
                        }, r.a.createElement("span", {
                            className: "check_cover"
                        }, r.a.createElement(I.b, {
                            id: e.id,
                            item: Object.assign({}, e),
                            onSelect: n
                        })), r.a.createElement(x.a, {
                            className: "group_name",
                            onClick: n
                        }, e.isExternal && r.a.createElement("span", {
                            className: "ico_lineworks"
                        }, r.a.createElement("i", {
                            className: "blind"
                        }, i("grp.btn.add.opn.extgrp"))), r.a.createElement("span", {
                            className: "txt"
                        }, e.name))))
                    })))), s.hasSelected && r.a.createElement("div", {
                        className: "selected_list_box"
                    }, r.a.createElement("div", {
                        className: "count"
                    }, r.a.createElement("span", null, i("common.select"), " ", s.selectedIds.length), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove_all",
                        onClick: function() {
                            return s.unselectAll()
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, i("groupcompany.blind.cancelselectall.btn")))), r.a.createElement("ul", {
                        className: "selected_list"
                    }, s.selectedItems.map((function(e) {
                        return r.a.createElement("li", {
                            key: e.id
                        }, r.a.createElement("span", {
                            className: v()("item", "groups", {
                                external: e.isExternal
                            })
                        }, e.name), r.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: function() {
                                return s.unselect(e.id)
                            }
                        }, i("common.delete")))
                    })))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return A(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!s.hasSelected) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(k.a)();
                                        case 3:
                                            c();
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, i("common.close"))))
                };

            function U(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var M = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                D = function(e) {
                    var t = e.data,
                        n = e.updateData,
                        c = Object(l.a)().t,
                        o = U(Object(a.useState)(!1), 2),
                        i = o[0],
                        s = o[1];
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "range_option_cover"
                    }, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "check_group",
                        id: "check_group_01",
                        checked: t.allGroups,
                        onChange: function() {
                            return n({
                                allGroups: !0
                            })
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "check_group_01"
                    }, c("mmbr.group.download.all.group"))), r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        name: "check_group",
                        id: "check_group_02",
                        checked: !t.allGroups,
                        onChange: function() {
                            n({
                                allGroups: !1
                            }), 0 === t.groups.length && s(!0)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "check_group_02"
                    }, c("mmbr.group.download.selectedgroups"))), r.a.createElement(j.d, {
                        label: c("mmbr.group.download.select.group.lbl"),
                        size: "small",
                        disabled: t.allGroups,
                        onClick: function() {
                            return s(!0)
                        }
                    })), !t.allGroups && r.a.createElement("div", {
                        className: "bubble_box"
                    }, r.a.createElement("ul", {
                        className: "selected_list"
                    }, t.groups.map((function(e) {
                        return r.a.createElement("li", {
                            key: e.id
                        }, r.a.createElement(j.b, {
                            className: v()("item", "groups", {
                                external: e.isExternal
                            })
                        }, e.name), r.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: function() {
                                var a = t.groups.filter((function(t) {
                                    return t.id !== e.id
                                }));
                                n({
                                    groups: a
                                })
                            }
                        }, c("common.delete")))
                    }))), r.a.createElement("div", {
                        className: "count"
                    }, r.a.createElement("span", null, r.a.createElement(E.a, {
                        i18nKey: "mmbr.group.download.selceted.group",
                        values: {
                            n: t.groups.length
                        },
                        components: [r.a.createElement("strong", {
                            key: "0"
                        })]
                    })))), i && r.a.createElement(R, {
                        taskChildren: function(e) {
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    return M(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                        return regeneratorRuntime.wrap((function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                                case 0:
                                                    if (!e.hasSelected) {
                                                        t.next = 3;
                                                        break
                                                    }
                                                    return t.next = 3, Object(k.a)();
                                                case 3:
                                                    s(!1);
                                                case 4:
                                                case "end":
                                                    return t.stop()
                                            }
                                        }), t)
                                    })))
                                }
                            }, c("common.cancel")), r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    var t = e.selectedItems.map((function(e) {
                                        return {
                                            id: e.id,
                                            name: e.name,
                                            isExternal: e.isExternal
                                        }
                                    }));
                                    t.length > 1e3 ? Object(_.a)() : (n({
                                        groups: t
                                    }), s(!1))
                                }
                            }, c("common.confirm")))
                        },
                        onClose: function() {
                            return s(!1)
                        },
                        selectedGroups: t.groups
                    }))
                },
                G = n(10),
                L = n(7),
                P = n.n(L),
                F = n(34),
                q = n(1960);

            function K(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Q(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var B = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                V = {
                    fileType: "CSV",
                    fileName: "",
                    dataType: "GROUP",
                    withUsage: !1,
                    withChannelUpdateTime: !1,
                    allGroups: !0,
                    groups: []
                },
                H = function(e) {
                    var t = G.a.t("common.servicename"),
                        n = "GROUP" === e.dataType ? "_group" : "_group_member";
                    return "".concat(t).concat(n, "_download")
                },
                W = function(e) {
                    var t = K(Object(a.useState)(e ? Object.assign(Object.assign({}, V), {
                            allGroups: !1,
                            groups: e
                        }) : V), 2),
                        n = t[0],
                        r = t[1];
                    return {
                        data: n,
                        updateData: function(e) {
                            r((function(t) {
                                return Object.assign(Object.assign({}, t), e)
                            }))
                        },
                        onClickDownload: function() {
                            return B(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a, l, c;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, a = n.allGroups ? [] : n.groups.map((function(e) {
                                                return e.id
                                            })), e.next = 4, o.f.checkGroupDownloadMemberCount({
                                                groupIds: a
                                            }).catch((function(e) {
                                                var t;
                                                if ("EXCEEDED" === (null === (t = e.response) || void 0 === t ? void 0 : t.data.code)) throw Object(F.a)("MEMBER_COUNT_EXCEEDED");
                                                throw e
                                            }));
                                        case 4:
                                            return l = Object.assign(Object.assign({}, P.a.omit(n, ["groups"])), {
                                                fileName: H(n),
                                                groupIds: n.allGroups ? [] : a
                                            }), e.next = 7, o.f.downloadGroupInfo(l);
                                        case 7:
                                            return e.next = 9, Object(_.c)();
                                        case 9:
                                            r(V), e.next = 26;
                                            break;
                                        case 12:
                                            e.prev = 12, e.t0 = e.catch(0), c = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data.code, e.t1 = c, e.next = "MEMBER_COUNT_EXCEEDED" === e.t1 ? 18 : "ALREADY_RUNNING" === e.t1 ? 20 : "EXCEEDED" === e.t1 ? 22 : 24;
                                            break;
                                        case 18:
                                            return Object(_.b)(), e.abrupt("break", 26);
                                        case 20:
                                            return Object(q.c)(), e.abrupt("break", 26);
                                        case 22:
                                            return Object(q.d)(), e.abrupt("break", 26);
                                        case 24:
                                            return Object(q.b)(), e.abrupt("break", 26);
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

            function z(e) {
                return function(e) {
                    if (Array.isArray(e)) return $(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return $(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var X = function() {
                    var e = Object(l.a)().t,
                        t = Object(m.e)().ui.view,
                        n = Object(y.a)().isFreePlan,
                        c = W(),
                        s = c.data,
                        u = c.updateData,
                        f = c.onClickDownload;
                    return Object(a.useEffect)((function() {
                        o.f.sendGroupDownloadAuditLog()
                    }), []), r.a.createElement(d.d, {
                        title: e("mmbr.group.download"),
                        banners: z(n("member") ? [i.b.BLOCK_FREE_PLAN] : []),
                        className: "member",
                        bodyClassName: v()({
                            ui_freeplus: n("member")
                        }),
                        taskClassName: v()({
                            ui_freeplus: n("member")
                        }),
                        guide: "/adm-mbrgrp-dl-qm",
                        task: t !== m.d.SMALL && r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            onClick: f,
                            disabled: !s.allGroups && !s.groups.length || n("member")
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
                    }, r.a.createElement(N, {
                        data: s,
                        updateData: u
                    }))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("common.download.data.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement(O, {
                        data: s,
                        updateData: u
                    }))), r.a.createElement("div", {
                        className: "lw_tr"
                    }, r.a.createElement("div", {
                        className: "lw_th"
                    }, e("mmbr.group.download.select.group.lbl")), r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement(D, {
                        data: s,
                        updateData: u
                    }))))))
                },
                Y = n(12),
                J = n.n(Y);

            function Z(e) {
                var t = e.onClose,
                    n = e.className,
                    a = e.children,
                    c = Object(l.a)().t;
                return r.a.createElement(w.a, null, r.a.createElement(S.a, {
                    className: v()("ly_common ly_page", n)
                }, a, r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: t
                }, c("common.close"))))
            }
            Z.propTypes = {
                onClose: J.a.func.isRequired,
                className: J.a.oneOfType([J.a.string, J.a.object]),
                children: J.a.node
            }, Z.defaultProps = {
                className: ""
            };
            var ee = n(28),
                te = n(1696),
                ne = n(2069),
                ae = n(2258),
                re = n(1702),
                le = n(175),
                ce = n(1732),
                oe = n(1719);

            function ie(e) {
                switch (e) {
                    case o.a.USER:
                        return o.b.USER;
                    case o.a.ORGUNIT:
                        return o.b.ORGUNIT;
                    case o.a.SHARED:
                        return o.b.SHARED;
                    case o.a.GROUP:
                        return o.b.GROUP;
                    case o.a.WORKSAT:
                    default:
                        return o.b.WORKSAT
                }
            }

            function se(e) {
                switch (e) {
                    case o.b.USER:
                        return o.a.USER;
                    case o.b.ORGUNIT:
                        return o.a.ORGUNIT;
                    case o.b.SHARED:
                        return o.a.SHARED;
                    case o.b.GROUP:
                        return o.a.GROUP;
                    case o.b.WORKSAT:
                    default:
                        return o.a.WORKSAT
                }
            }
            var ue = ["params", "getValueFromItem", "getLabelFromItem"];

            function me() {
                return (me = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }
            var de = ["ORGUNIT", "GROUP"],
                fe = [].concat(["USER", "SHARED"], de, [""]);

            function pe(e) {
                return {
                    domainId: e.domainId,
                    id: e.worksAtId || e.id,
                    name: e.name,
                    email: e.accountId || e.email,
                    photoUrl: e.photoUrl,
                    organizationName: e.organizationName,
                    orgUnitName: e.orgUnitName,
                    nickName: e.nickName,
                    i18nName: e.i18nName,
                    positionName: e.positionName,
                    levelName: e.levelName,
                    executive: e.executive,
                    worksAtType: e.worksAtType,
                    type: ie(e.kind)
                }
            }
            var be = {
                excludeAdditionalUser: !1
            };

            function ge(e) {
                var t = e.params,
                    n = e.getValueFromItem,
                    a = e.getLabelFromItem,
                    l = function(e, t) {
                        if (null == e) return {};
                        var n, a, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== t.indexOf(a)) continue;
                                    n[a] = e[a]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var l = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < l.length; a++) n = l[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, ue);
                return r.a.createElement(oe.c, me({
                    params: Object.assign({}, be, t),
                    getValueFromItem: n,
                    getLabelFromItem: a
                }, l))
            }

            function ve(e) {
                return (ve = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ye() {
                return (ye = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Ee(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function he(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Ee(Object(n), !0).forEach((function(t) {
                        Oe(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ee(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Oe(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != ve(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != ve(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == ve(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Ne(e, t, n, a, r, l, c) {
                try {
                    var o = e[l](c),
                        i = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function je(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var l = e.apply(t, n);

                        function c(e) {
                            Ne(l, a, r, c, o, "next", e)
                        }

                        function o(e) {
                            Ne(l, a, r, c, o, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function _e(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ke(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ke(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ke(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            ge.propTypes = {
                params: J.a.any,
                name: J.a.string.isRequired,
                value: J.a.string.isRequired,
                onChange: J.a.func.isRequired,
                onBlur: J.a.func,
                onRequest: J.a.func,
                getValueFromItem: J.a.func,
                getLabelFromItem: J.a.func,
                usePhoto: J.a.bool
            }, ge.defaultProps = {
                params: {},
                getValueFromItem: function(e) {
                    return e
                },
                getLabelFromItem: function() {
                    return ""
                },
                usePhoto: !0
            };

            function Ce(e) {
                return de.includes(e) ? ee.c : ee.d
            }

            function xe(e) {
                var t = e.id,
                    n = e.name,
                    a = e.email,
                    c = e.nickName,
                    o = e.executive,
                    i = e.i18nName,
                    s = e.positionName,
                    u = e.levelName,
                    m = e.orgUnitName,
                    d = e.organizationName,
                    f = e.photoUrl,
                    p = e.type,
                    b = e.hanedleItem,
                    g = Object(l.a)().t,
                    v = "";
                return s && u ? v = "".concat(s, "/").concat(u) : !s && u ? v = u : s && !u && (v = s), r.a.createElement("li", {
                    className: "has_thmb"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: f || Ce(p),
                    loading: "lazy"
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name"
                }, n), i && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, i)), c && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "nick"
                }, "[", c, "]"))), r.a.createElement("div", {
                    className: "txt"
                }, v && r.a.createElement("strong", {
                    className: "position"
                }, o ? r.a.createElement("em", null, v) : v), m && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "team"
                }, m)), d && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "corp"
                }, d)), a && r.a.createElement("span", {
                    className: "email"
                }, n === a ? "" : a))), r.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        b(t)
                    }
                }, r.a.createElement("i", null, g("bot.common.cancelselect.btn"))))
            }
            xe.propTypes = {
                id: J.a.oneOfType([J.a.string, J.a.number]),
                name: J.a.string,
                email: J.a.string,
                i18nName: J.a.string,
                nickName: J.a.string,
                executive: J.a.bool,
                positionName: J.a.string,
                levelName: J.a.string,
                orgUnitName: J.a.string,
                organizationName: J.a.string,
                photoUrl: J.a.string,
                type: J.a.oneOf(fe),
                hanedleItem: J.a.func.isRequired
            };
            var Se = {
                color: "#FD472B"
            };

            function we(e) {
                var t = e.title,
                    n = e.desc,
                    c = e.external,
                    i = e.filter,
                    u = e.mailing,
                    d = e.unValidMessage,
                    f = e.onClose,
                    p = e.onSave,
                    b = e.ableSave,
                    g = e.duplicateString,
                    y = e.emptyString,
                    E = e.placeholder,
                    h = Object(l.a)().t,
                    O = Object(te.c)(),
                    N = _e(Object(a.useState)(!1), 2),
                    j = N[0],
                    _ = N[1],
                    k = _e(Object(a.useState)(""), 2),
                    C = k[0],
                    x = k[1],
                    I = _e(Object(a.useState)(""), 2),
                    A = I[0],
                    R = I[1],
                    U = _e(Object(a.useState)(0), 2),
                    T = U[0],
                    M = U[1],
                    D = _e(Object(a.useState)((function() {
                        return (u || []).filter((function(e) {
                            return !d(e)
                        }))
                    })), 2),
                    G = D[0],
                    L = D[1];
                Object(a.useEffect)((function() {
                    u.find((function(e) {
                        var t = d(e);
                        return t && x(t), t
                    }))
                }), [u]);
                var P = Object(a.useCallback)((function() {
                        return Object(s.c)((function(e) {
                            return {
                                title: h("grp.edit.mailinglist.unvalid2"),
                                onConfirm: e
                            }
                        })).finally((function() {
                            s.c.close(), W(!1)
                        }))
                    })),
                    F = function(e) {
                        return G.find((function(t) {
                            return t.email === e
                        }))
                    },
                    q = function(e) {
                        return G.find((function(t) {
                            return "".concat(t.id, "-").concat(t.domainId) === "".concat(e.id, "-").concat(e.domainId)
                        }))
                    },
                    K = function() {
                        var e = je(regeneratorRuntime.mark((function e(t) {
                            var n, a, r, l, c;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if ("string" != typeof t.target.value) {
                                            e.next = 6;
                                            break
                                        }
                                        _(!0), n = t.target.value, R(n.trim()), e.next = 17;
                                        break;
                                    case 6:
                                        return a = t.target.value, r = pe(a), l = d(r), e.next = 11, o.f.getPrimaryMemberInfo([r.id]);
                                    case 11:
                                        if (c = e.sent, r = he(he({}, r), c[0]), !F(r.email) && !q(r)) {
                                            e.next = 15;
                                            break
                                        }
                                        return e.abrupt("return", void Object(s.c)({
                                            title: g,
                                            onConfirm: s.c.close
                                        }));
                                    case 15:
                                        l ? x(l) : (L((function(e) {
                                            return e.push(r), e
                                        })), x("")), _(!1);
                                    case 17:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(),
                    Q = Object(m.e)().data,
                    B = null == Q ? void 0 : Q.domainId,
                    V = _e(Object(a.useState)(!1), 2),
                    H = V[0],
                    W = V[1],
                    z = function(e) {
                        L((function(t) {
                            return t.filter((function(t) {
                                return t.id !== e
                            }))
                        }))
                    },
                    $ = c ? {
                        kinds: ["SHARED_CONTACT"],
                        externalContact: !0
                    } : {
                        searchInTenant: !0,
                        kinds: ["DOMAIN_USER"]
                    };
                return r.a.createElement(w.a, null, r.a.createElement(S.a, {
                    className: "ly_common"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, t), r.a.createElement("p", {
                    className: "desc"
                }, n), C && r.a.createElement("p", {
                    className: "desc",
                    style: Se
                }, C), r.a.createElement("div", {
                    className: "srch_member space"
                }, r.a.createElement("p", {
                    className: "caption",
                    dangerouslySetInnerHTML: {
                        __html: h("org.totalmmbr.desc", {
                            N: G.length
                        })
                    }
                }), r.a.createElement("div", {
                    className: v()("task", {
                        is_typing: j
                    })
                }, r.a.createElement(ge, {
                    name: "",
                    value: "",
                    filter: i,
                    removeLabelFlag: T,
                    onChange: K,
                    placeholder: E,
                    params: $
                }, c && r.a.createElement("button", {
                    type: "button",
                    onClick: function() {
                        if (F(A)) Object(s.c)({
                            title: g,
                            onConfirm: s.c.close
                        });
                        else if (W(!0), function(e) {
                                var t = null == e ? void 0 : e.split("@");
                                return 2 === (null == t ? void 0 : t.length) && t[0] && t[1]
                            }(A)) {
                            var e = d(A);
                            e ? (x(e), W(!1)) : O({
                                url: "/contact/adminapi/v1/shared/contacts",
                                method: "post",
                                data: {
                                    emails: [{
                                        content: A,
                                        represent: !0
                                    }],
                                    name: {
                                        firstName: A
                                    }
                                }
                            }).then((function(e) {
                                var t = e.data;
                                L((function(e) {
                                    return e.push({
                                        type: "SHARED",
                                        name: A,
                                        domainId: B,
                                        email: A,
                                        id: t
                                    }), e
                                })), M((function(e) {
                                    return e + 1
                                }))
                            })).catch(je(regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, P();
                                        case 2:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))).finally((function() {
                                R(""), W(!1)
                            }))
                        } else P()
                    },
                    disabled: H
                }, h("grp.edit.external.btn.regist")))), r.a.createElement("ul", {
                    className: "member_list results"
                }, G.map((function(e) {
                    return r.a.createElement(xe, ye({}, e, {
                        key: e.id,
                        id: e.id,
                        hanedleItem: z
                    }))
                })), !G.length && r.a.createElement("li", {
                    className: "empty"
                }, y))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: f
                }, h("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        p(G)
                    },
                    disabled: !b && !G.length
                }, h("common.save"))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: f
                }, h("common.close"))))
            }

            function Ie(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ae(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ae(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ae(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            we.propTypes = {
                title: J.a.string,
                desc: J.a.string,
                filter: J.a.func,
                mailing: J.a.array.isRequired,
                external: J.a.bool,
                unValidMessage: J.a.func,
                onClose: J.a.func.isRequired,
                onSave: J.a.func.isRequired,
                ableSave: J.a.bool,
                emptyString: J.a.string,
                placeholder: J.a.string,
                duplicateString: J.a.string
            }, we.defaultProps = {
                unValidMessage: function() {
                    return !1
                },
                mailing: [],
                emptyString: "",
                duplicateString: ""
            };

            function Re(e) {
                var t = e.masters,
                    n = e.users,
                    c = e.mailUse,
                    o = e.serviceManageEnable,
                    i = e.serviceAlarm,
                    u = e.display,
                    d = e.receiveExternalMail,
                    f = e.membersToReceiveFrom,
                    p = e.membersToSendout,
                    b = e.externalEmails,
                    g = e.isExternal,
                    E = e.onChange,
                    h = e.shouldShowAdv,
                    O = e.disabledMailing,
                    N = Object(l.a)().t,
                    j = Object(m.e)().data,
                    _ = j.product,
                    k = j.services,
                    C = Object(y.a)().isFreePlan,
                    x = Ie(Object(a.useState)(_.isFree ? !g : o), 2),
                    S = x[0],
                    w = x[1],
                    I = Ie(Object(a.useState)(i), 2),
                    A = I[0],
                    R = I[1],
                    U = Ie(Object(a.useState)(u), 2),
                    T = U[0],
                    M = U[1],
                    D = Ie(Object(a.useState)(!!p.length), 2),
                    G = D[0],
                    L = D[1],
                    P = Ie(Object(a.useState)(!!f.length), 2),
                    F = P[0],
                    q = P[1],
                    K = Ie(Object(a.useState)(f), 2),
                    Q = K[0],
                    B = K[1],
                    V = Ie(Object(a.useState)(p), 2),
                    H = V[0],
                    W = V[1],
                    z = Ie(Object(a.useState)(b), 2),
                    $ = z[0],
                    X = z[1],
                    Y = Ie(Object(a.useState)(d), 2),
                    J = Y[0],
                    Z = Y[1],
                    ee = Object(a.useCallback)((function(e, a) {
                        var r = n.filter((function(t) {
                            return t.id === e.id
                        })).length;
                        if (a) return !r;
                        var l = t.filter((function(t) {
                            return t.id === e.id
                        })).length;
                        return !r && !l
                    }), [n, t]),
                    te = Ie(Object(a.useState)(!1), 2),
                    ne = te[0],
                    ae = te[1];
                Object(a.useEffect)((function() {
                    E({
                        serviceManageEnable: S,
                        serviceAlarm: A,
                        display: T,
                        receiveExternalMail: J,
                        externalEmails: $,
                        membersToSendout: G ? H : [],
                        membersToReceiveFrom: F ? Q : []
                    })
                }), [S, A, T, G, F, J, $, H, Q]), Object(a.useEffect)((function() {
                    c || (Z(!0), X([]), q(!1), B([]), L(!1), W([]))
                }), [c]);
                var re = h ? {} : {
                    display: "none"
                };
                return r.a.createElement("ul", {
                    className: "func_box minor",
                    style: re
                }, k.has("message") && r.a.createElement("li", {
                    className: v()("func", {
                        disabled: C("groupEditLayer")
                    })
                }, r.a.createElement("i", {
                    className: "hd"
                }, N("grp.edit.advanced.master.lbl")), r.a.createElement("p", null, N("grp.edit.advanced.master.desc")), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "master_modify",
                    checked: _.isFree ? !g : S,
                    onChange: function() {
                        w((function(e) {
                            return !e
                        }))
                    },
                    disabled: C("groupEditLayer")
                }), r.a.createElement("label", {
                    htmlFor: "master_modify"
                }, "toggle button")), r.a.createElement("li", {
                    className: v()("func")
                }, r.a.createElement("i", {
                    className: "hd"
                }, N("grp.edit.advanced.mmbrnotify.lbl")), r.a.createElement("p", null, N("grp.edit.advanced.mmbrnotify.desc")), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "all_member_get_notify",
                    checked: A,
                    onChange: function() {
                        R((function(e) {
                            return !e
                        }))
                    }
                }), r.a.createElement("label", {
                    htmlFor: "all_member_get_notify"
                }, "toggle button")), r.a.createElement("li", {
                    className: v()("func", {
                        disabled: g
                    })
                }, r.a.createElement("i", {
                    className: "hd"
                }, N("grp.edit.advanced.public.lbl")), r.a.createElement("p", null, N("grp.edit.advanced.public.desc")), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "group_public_private",
                    checked: T,
                    disabled: g,
                    onChange: function() {
                        M((function(e) {
                            return !e
                        }))
                    }
                }), r.a.createElement("label", {
                    htmlFor: "group_public_private"
                }, "toggle button")), !g && k.has("mail") && c && r.a.createElement("li", {
                    className: v()("func", {
                        disabled: O
                    })
                }, r.a.createElement("i", {
                    className: "hd"
                }, N("org.advanced.setting.maillinglist")), r.a.createElement("div", {
                    className: "sub"
                }, r.a.createElement("p", null, N("grp.advanced.setting.limitExternal")), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "mailing_list_config",
                    checked: !J,
                    onChange: function() {
                        Z((function(e) {
                            return !e
                        }))
                    },
                    disabled: O
                }), r.a.createElement("label", {
                    htmlFor: "mailing_list_config"
                }, "toggle button")), r.a.createElement("div", {
                    className: "sub"
                }, r.a.createElement("p", null, N("org.advanced.limitmmbr.desc"), r.a.createElement("a", {
                    href: G && !O ? "#" : void 0,
                    className: v()("link", {
                        disabled: !G
                    }),
                    onClick: function(e) {
                        e.preventDefault(), G && !O && ae({
                            title: N("org.advanced.mailinglist.appoint.lyrtit"),
                            desc: N("org.advanced.mailinglist.appoint.desc2"),
                            mailing: H,
                            emptyString: N("org.advanced.mailinglist.designate.emptytxt"),
                            placeholder: N("grp.edit.plhd.mmbrsearch"),
                            duplicateString: N("grp.mailinglist.duplicate.mmbr"),
                            unValidMessage: function(e) {
                                return !!ee(e, !0) && N("grp.edit.mailinglist.unvalid")
                            },
                            ableSave: !0,
                            onSave: function(e) {
                                W(e), ae(!1)
                            },
                            onClose: function() {
                                ae(!1)
                            }
                        })
                    }
                }, G && N("grp.edit.advanced.mailinglist.limitmmbr.btn", {
                    n: H ? H.filter((function(e) {
                        return !ee(e)
                    })).length : 0
                }), !G && N("grp.edit.advanced.mailinglist.limitmmbr.btn2"))), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "mailing_limit_config",
                    checked: G,
                    onChange: function() {
                        L(!G), G && W([])
                    },
                    disabled: O
                }), r.a.createElement("label", {
                    htmlFor: "mailing_limit_config"
                }, "toggle button")), r.a.createElement("div", {
                    className: "sub"
                }, r.a.createElement("p", null, N("grp.edit.advanced.mailinglist.limitmmbr.desc"), r.a.createElement("a", {
                    href: F && !O ? "#" : void 0,
                    className: v()("link", {
                        disabled: !F
                    }),
                    onClick: function(e) {
                        e.preventDefault(), F && !O && ae({
                            title: N("org.advanced.mailinglist.appoint.lyrtit"),
                            desc: N("grp.advanced.mailinglist.appoint.desc"),
                            mailing: Q,
                            emptyString: N("org.advanced.mailinglist.designate.emptytxt"),
                            placeholder: N("grp.edit.plhd.mmbrsearch"),
                            duplicateString: N("grp.mailinglist.duplicate.mmbr"),
                            ableSave: !0,
                            onSave: function(e) {
                                B(e), ae(!1)
                            },
                            onClose: function() {
                                ae(!1)
                            }
                        })
                    }
                }, F && N("grp.edit.advanced.mailinglist.limitmmbr.btn", {
                    n: Q ? Q.length : 0
                }), !F && N("grp.edit.advanced.mailinglist.limitmmbr.btn2"))), r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "maliing_member_send_limit",
                    checked: F,
                    onChange: function() {
                        q(!F), F && B([])
                    },
                    disabled: O
                }), r.a.createElement("label", {
                    htmlFor: "maliing_member_send_limit"
                }, "toggle button")), r.a.createElement("div", {
                    className: "sub"
                }, r.a.createElement("p", null, N("grp.advanced.setting.sharedcontact"), r.a.createElement("a", {
                    href: O ? void 0 : "#",
                    className: "link",
                    onClick: function(e) {
                        e.preventDefault(), O || ae({
                            title: N("grp.edit.external.lyrtit"),
                            desc: N("grp.edit.external.lyrdesc"),
                            external: !0,
                            mailing: $,
                            emptyString: N("grp.edit.external.emptytxt"),
                            placeholder: N("grp.edit.external.placeholder"),
                            duplicateString: N("grp.edit.external.duplicate"),
                            filter: function(e) {
                                return Array.isArray(e) ? e.filter((function(e) {
                                    return e.email
                                })) : e
                            },
                            ableSave: !0,
                            onSave: function(e) {
                                e.length > 500 ? Object(s.c)({
                                    title: N("grp.alert.external.max"),
                                    onConfirm: s.c.close
                                }) : (X(e), ae(!1))
                            },
                            onClose: function() {
                                ae(!1)
                            }
                        })
                    }
                }, N("grp.edit.advanced.mailinglist.addext.btn", {
                    n: $.length
                })))), ne && r.a.createElement(we, ne)))
            }
            Re.propTypes = {
                masters: J.a.array,
                users: J.a.array,
                mailUse: J.a.bool,
                serviceManageEnable: J.a.bool,
                serviceAlarm: J.a.bool,
                display: J.a.bool,
                membersToReceiveFrom: J.a.array,
                membersToSendout: J.a.array,
                receiveExternalMail: J.a.bool,
                externalEmails: J.a.array,
                onChange: J.a.func.isRequired,
                isExternal: J.a.bool,
                disabledMailing: J.a.bool,
                shouldShowAdv: J.a.bool
            }, Re.defaultProps = {
                masters: [],
                users: [],
                serviceManageEnable: !0,
                serviceAlarm: !0,
                membersToReceiveFrom: [],
                membersToSendout: [],
                receiveExternalMail: !1,
                externalEmails: [],
                isExternal: !1,
                disabledMailing: !1
            };
            var Ue = n(144),
                Te = n(84),
                Me = n(216),
                De = n(46),
                Ge = n(2208),
                Le = n(2115),
                Pe = n(2113),
                Fe = n(37);

            function qe(e) {
                var t = e.worksAtId,
                    n = t ? o.a.WORKSAT : e.kind,
                    a = t || e.id;
                return "".concat(n, "-").concat(e.domainId, "-").concat(a)
            }
            var Ke = n(1741),
                Qe = n(1948),
                Be = n(2114),
                Ve = function(e) {
                    var t = e.id,
                        n = e.item,
                        l = Object(a.useContext)(I.a),
                        c = l.selectedIds,
                        o = l.select,
                        i = l.unselect,
                        s = c.includes(t),
                        u = function() {
                            return s ? i(t) : o(t)
                        };
                    return r.a.createElement("div", {
                        className: v()("lw_tr", {
                            selected: s
                        })
                    }, r.a.createElement("div", {
                        className: "lw_td check"
                    }, r.a.createElement(I.b, {
                        id: t,
                        item: n
                    })), r.a.createElement("div", {
                        className: "lw_td profile",
                        onClick: u
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: n.photoUrl,
                        alt: ""
                    }))), r.a.createElement("div", {
                        className: "lw_td user_name",
                        onClick: u
                    }, r.a.createElement("span", {
                        className: "name_cover"
                    }, r.a.createElement("span", {
                        className: "name"
                    }, n.name), n.i18nName && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                        className: "name_en"
                    }, n.i18nName))), "DOMAIN_USER" === n.kind && r.a.createElement("span", {
                        className: "team"
                    }, n.orgUnitName)))
                };

            function He(e) {
                return function(e) {
                    if (Array.isArray(e)) return $e(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || ze(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function We(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || ze(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ze(e, t) {
                if (e) {
                    if ("string" == typeof e) return $e(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $e(e, t) : void 0
                }
            }

            function $e(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Xe = function(e) {
                var t, n = e.selection,
                    c = e.orgUnit,
                    i = e.inTenantRange,
                    s = e.withOrgUnit,
                    u = e.withGroup,
                    m = e.excludeAdditionalUser,
                    d = e.worksAtType,
                    f = e.excludeStatues,
                    p = Object(te.c)(),
                    b = Object(l.a)().t,
                    g = We(Object(a.useState)(["DOMAIN_USER"]), 2),
                    v = g[0],
                    y = g[1],
                    E = Object(Qe.d)(p, {
                        domainId: c.domainId,
                        orgUnitId: c.id,
                        kinds: v,
                        searchOnlyDomain: !i,
                        excludeAdditionalUser: null != m ? m : !i,
                        worksAtType: d,
                        excludeStatues: f
                    }),
                    h = We(Object(a.useState)(!1), 2),
                    O = h[0],
                    N = h[1],
                    j = We(Object(a.useState)({
                        items: [],
                        total: 0
                    }), 2),
                    _ = j[0],
                    k = j[1],
                    C = Object(a.useRef)(null),
                    x = Object(a.useRef)(1);
                Object(a.useEffect)((function() {
                    C.current && (C.current.scrollTop = 0), x.current = 1, N(!0), E({
                        page: x.current
                    }).then((function(e) {
                        k(e), N(!1)
                    }))
                }), [c, v]);
                var S = We(Object(a.useState)(!1), 2),
                    w = S[0],
                    A = S[1],
                    R = We(Object(a.useState)(o.b.USER), 2),
                    U = R[0],
                    T = R[1];
                return r.a.createElement(I.a.Provider, {
                    value: n
                }, r.a.createElement("section", {
                    className: "fix_contents member_list"
                }, w && r.a.createElement(Be.a, {
                    inTenantRange: i,
                    withOrgUnit: s,
                    withGroup: u,
                    excludeAdditionalUser: m,
                    worksAtType: d,
                    onSelect: n.select,
                    onClose: function() {
                        return A(!1)
                    }
                }), r.a.createElement("div", {
                    className: "fix_head memlist_head"
                }, r.a.createElement("div", {
                    className: "list_head"
                }, r.a.createElement("h1", null, r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement(I.c, null)), r.a.createElement("span", {
                    className: "group_name"
                }, c.name), r.a.createElement("em", {
                    className: "cnt"
                }, _.total)), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    onClick: function() {
                        return A(!0)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, b("mmbr.search.plhd"))), s && r.a.createElement(Ke.b, {
                    className: "btn_filter",
                    hiddenLabel: b("mmbr.search.plhd"),
                    value: U,
                    onChange: function(e) {
                        switch (T(e), e) {
                            case o.b.ORGUNIT:
                                return y([o.a.ORGUNIT]);
                            case o.b.USER:
                                return y([o.a.USER]);
                            default:
                                return y([o.a.USER, o.a.ORGUNIT])
                        }
                    }
                }, r.a.createElement(Ke.b.Item, null, b("userselection.filter.all")), r.a.createElement(Ke.b.Item, {
                    value: o.b.ORGUNIT
                }, b("userselection.filter.org")), r.a.createElement(Ke.b.Item, {
                    value: o.b.USER
                }, b("userselection.filter.mmbr")))))), r.a.createElement("div", {
                    className: "fix_body"
                }, r.a.createElement("div", {
                    ref: C,
                    className: "lw_table_scoll",
                    onScroll: function(e) {
                        var t = e.currentTarget;
                        if (!(_.items.length >= _.total) && t.offsetHeight + t.scrollTop >= t.scrollHeight - 30) {
                            if (O) return;
                            x.current += 1, N(!0), E({
                                page: x.current
                            }).then((function(e) {
                                var t = e.items;
                                k((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        items: [].concat(He(e.items), He(t))
                                    })
                                })), N(!1)
                            }))
                        }
                    }
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist"
                }, Array.isArray(_.items) && !_.items.length && r.a.createElement("div", {
                    className: "lw_tr empty"
                }, r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("p", {
                    className: "msg no_img"
                }, b("common.contact.empty_member")))), (null !== (t = _.items) && void 0 !== t ? t : []).map((function(e) {
                    var t = qe(e);
                    return r.a.createElement(Ve, {
                        key: t,
                        id: t,
                        item: e
                    })
                })))))))
            };

            function Ye(e) {
                return function(e) {
                    if (Array.isArray(e)) return et(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Ze(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Je(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || Ze(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ze(e, t) {
                if (e) {
                    if ("string" == typeof e) return et(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? et(e, t) : void 0
                }
            }

            function et(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function tt() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                    t = arguments.length > 1 ? arguments[1] : void 0;
                return e.map(t)
            }

            function nt() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                    t = {};
                return e.forEach((function(e) {
                    t[e.selectionId] = e
                })), t
            }

            function at(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return rt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? rt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function rt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var lt = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                ct = function(e) {
                    var t = e.taskChildren,
                        n = e.title,
                        c = e.max,
                        o = e.inTenantRange,
                        i = void 0 !== o && o,
                        u = e.withOrgUnit,
                        d = void 0 !== u && u,
                        f = e.withGroup,
                        p = void 0 !== f && f,
                        b = e.excludeAdditionalUser,
                        g = e.groupTypes,
                        y = e.worksAtType,
                        E = e.initialSelectedValues,
                        h = e.excludeStatues,
                        O = e.excludeDynamicGroup,
                        N = e.onClose,
                        j = Object(l.a)().t,
                        _ = Object(m.e)(),
                        k = _.data,
                        C = k.companyI18nName,
                        x = k.domainId,
                        I = k.tenantDomainList,
                        A = _.ui.view,
                        R = at(Object(a.useState)(), 2),
                        U = R[0],
                        T = R[1],
                        M = !i || P.a.isEmpty(I);
                    Object(a.useEffect)((function() {
                        M ? Object(Pe.c)({
                            domainId: x,
                            name: C,
                            level: 0
                        }).then((function(e) {
                            return T(e)
                        })) : De.h.getTenantInfo().then((function(e) {
                            return e.data.tenantNames.tenantName
                        })).then((function(e) {
                            var t = I.map((function(e) {
                                    return {
                                        domainId: e.domainId,
                                        name: e.companyName,
                                        level: e.domainLevel
                                    }
                                })),
                                n = Object(Pe.b)(t, {
                                    name: e,
                                    level: 0
                                });
                            T(n)
                        }))
                    }), []), Object(a.useEffect)((function() {
                        var e = document.querySelector("#root .wrap");
                        if (e) return e.classList.add("noscroll"),
                            function() {
                                return e.classList.remove("noscroll")
                            }
                    }), []);
                    var D = at(Object(a.useState)({
                            domainId: Number(x),
                            name: C
                        }), 2),
                        G = D[0],
                        L = D[1],
                        F = at(Object(a.useState)(!1), 2),
                        q = F[0],
                        K = F[1];
                    Object(a.useEffect)((function() {
                        K(!1)
                    }), [A]);
                    var Q = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            t = e.namespace,
                            n = void 0 === t ? "" : t,
                            r = e.multiple,
                            l = void 0 === r || r,
                            c = e.defaultAllSelected,
                            o = void 0 !== c && c,
                            i = e.initialSelectedValues,
                            s = void 0 === i ? [] : i,
                            u = e.getSelectionId,
                            m = void 0 === u ? function(e) {
                                return e.id.toString()
                            } : u,
                            d = Object(a.useState)(""),
                            f = Je(d, 2),
                            p = f[0],
                            b = f[1],
                            g = Object(a.useState)([]),
                            v = Je(g, 2),
                            y = v[0],
                            E = v[1],
                            h = Object(a.useState)([]),
                            O = Je(h, 2),
                            N = O[0],
                            j = O[1],
                            _ = Object(a.useRef)({});
                        Object(a.useEffect)((function() {
                            b(n);
                            var e = tt(s, m);
                            _.current = nt(s.map((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    selectionId: m(e)
                                })
                            }))), j(e)
                        }), [n]);
                        var k = N.map((function(e) {
                                return _.current[e]
                            })),
                            C = y.length > 0 && y.every((function(e) {
                                return N.includes(e)
                            })),
                            x = N.length > 0,
                            S = y.length > 0,
                            w = function(e, t) {
                                _.current[e] = t
                            },
                            I = function(e) {
                                return _.current[e]
                            },
                            A = function(e, t) {
                                if (void 0 !== t && w(e, t), !l) return j([e]);
                                j((function(t) {
                                    return t.includes(e) ? t : [].concat(Ye(t), [e])
                                }))
                            },
                            R = function(e) {
                                E((function(t) {
                                    return [].concat(Ye(t), [e])
                                })), l && o && A(e)
                            },
                            U = function(e) {
                                E((function(t) {
                                    return t.filter((function(t) {
                                        return t !== e
                                    }))
                                }))
                            },
                            T = function(e) {
                                if (!l) return j([]);
                                j((function(t) {
                                    return t.filter((function(t) {
                                        return t !== e
                                    }))
                                }))
                            },
                            M = function() {
                                j([])
                            },
                            D = function() {
                                var e = y.filter((function(e) {
                                    return !N.includes(e)
                                }));
                                j((function(t) {
                                    return [].concat(Ye(t), Ye(e))
                                }))
                            },
                            G = function() {
                                j((function(e) {
                                    return e.filter((function(e) {
                                        return !y.includes(e)
                                    }))
                                }))
                            },
                            L = Object(Ue.b)();
                        return {
                            multiple: l,
                            initialized: p,
                            selectedIds: N,
                            selectedItems: k,
                            isAllSelected: C,
                            hasSelected: x,
                            hasEnableItems: S,
                            enable: R,
                            disable: U,
                            select: A,
                            unselect: T,
                            unselectAll: M,
                            selectEnabledAll: D,
                            unselectEnabledAll: G,
                            setItem: w,
                            getItem: I,
                            autoInputId: L
                        }
                    }({
                        initialSelectedValues: E,
                        getSelectionId: qe
                    });
                    Object(a.useEffect)((function() {
                        if (void 0 !== c) {
                            var e = Q.selectedIds.length;
                            0 === e || e <= c || (Object(s.c)({
                                type: "alert",
                                title: j(d || p ? "userselection.alert.max.nonepeople" : "userselection.alert.max.people", {
                                    max: c
                                }),
                                onConfirm: s.c.close
                            }), Q.selectedIds.slice(c).forEach(Q.unselect))
                        }
                    }), [Q.selectedIds]);
                    var B = at(Object(a.useState)("ORGUNITTREE"), 2),
                        V = B[0],
                        H = B[1],
                        W = function(e) {
                            return function() {
                                return H(e)
                            }
                        };
                    return r.a.createElement(w.a, null, r.a.createElement(S.a, {
                        className: "ly_common ly_page ly_organization"
                    }, r.a.createElement("div", {
                        className: "tit_box"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, n || j("userselection.layertitle"))), r.a.createElement("div", {
                        className: "btn_box"
                    }, t(Q)), p && r.a.createElement("ul", {
                        className: "tab_list",
                        role: "tablist"
                    }, r.a.createElement("li", {
                        className: v()({
                            selected: "ORGUNITTREE" === V
                        })
                    }, r.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        onClick: Object(Fe.a)(W("ORGUNITTREE"))
                    }, j("common.orgchart"))), r.a.createElement("li", {
                        className: v()({
                            selected: "GROUP" === V
                        })
                    }, r.a.createElement("a", {
                        href: "#",
                        role: "tab",
                        onClick: Object(Fe.a)(W("GROUP"))
                    }, j("common.group")))), r.a.createElement("div", {
                        className: "org_container"
                    }, "ORGUNITTREE" === V && r.a.createElement("div", {
                        className: v()("member_view", {
                            tree_view: q
                        })
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_fold_side",
                        onClick: function() {
                            return K(!q)
                        }
                    }, r.a.createElement("i", {
                        className: "tooltip"
                    }, j(q ? "mmbr.org.hide" : "mmbr.org.view"))), U ? r.a.createElement(Le.a, {
                        tree: U,
                        value: G,
                        onChange: function(e) {
                            L(e), K(!1)
                        },
                        onClickMockNode: function(e) {
                            return lt(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, Object(Pe.c)(e);
                                        case 2:
                                            (n = t.sent) && T(M ? n : function(e) {
                                                return Object(Pe.d)(n, e)
                                            });
                                        case 4:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }) : null, r.a.createElement(Xe, {
                        selection: Q,
                        orgUnit: G,
                        inTenantRange: i,
                        withOrgUnit: d,
                        withGroup: p,
                        excludeAdditionalUser: b,
                        worksAtType: y,
                        excludeStatues: h
                    })), "GROUP" === V && r.a.createElement(Ge.a, {
                        selection: Q,
                        inTenantRange: i,
                        withOrgUnit: d,
                        withGroup: p,
                        groupTypes: g,
                        worksAtType: y,
                        excludeDynamicGroup: O
                    }), Q.hasSelected && r.a.createElement("div", {
                        className: "selected_list_box"
                    }, r.a.createElement("div", {
                        className: "count"
                    }, r.a.createElement("span", null, j("common.select"), " ", Q.selectedIds.length), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove_all",
                        onClick: function() {
                            return Q.unselectAll()
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, j("common.cancelselectall")))), r.a.createElement("ul", {
                        className: "selected_list"
                    }, Q.selectedItems.map((function(e, t) {
                        var n, a = Q.selectedIds[t];
                        return r.a.createElement("li", {
                            key: a
                        }, r.a.createElement("span", {
                            className: v()("item", {
                                external: ["WORKS_AT"].includes(e.kind) || e.executive,
                                groups: ["DOMAIN_GROUPS", "DOMAIN_ORGUNIT", "WORKS_AT"].includes(e.kind)
                            })
                        }, e.name), r.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: (n = a, function() {
                                return Q.unselect(n)
                            })
                        }, j("common.delete")))
                    }))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: N
                    }, j("common.close"))))
                },
                ot = ["USER", "ORGUNIT", "GROUP", "SHARED", "WORKSAT"],
                it = ["EXTERNAL", "INTERNAL"],
                st = n(1737),
                ut = n(2060);

            function mt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return dt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? dt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function dt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var ft = "/contact/adminapi/v1/groups";
            var pt = function(e) {
                if (!e) return {};
                var t = e.groupSync;
                return {
                    groupSync: t,
                    externalCreate: !t || e.externalGroupUse,
                    internalModify: !t || !e.groupTeamUse
                }
            };

            function bt() {
                return {
                    data: Object(Me.c)((function() {
                        return o.f.getDomainSyncConfigs().then(pt)
                    }))
                }
            }
            var gt = function(e, t) {
                    return !!e || !(null == t ? void 0 : t.groupSync)
                },
                vt = function(e, t) {
                    return !e && (!!(null == t ? void 0 : t.groupSync) && t.internalModify)
                };

            function yt(e) {
                return (yt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Et() {
                return (Et = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function ht(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ot(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ot(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ot(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function Nt(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function jt(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Nt(Object(n), !0).forEach((function(t) {
                        _t(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Nt(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function _t(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != yt(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != yt(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == yt(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function kt(e) {
                return jt(jt({}, e), {}, {
                    accountId: e.email,
                    id: e.id,
                    kind: se(e.type)
                })
            }

            function Ct(e) {
                var t = e.photoUrl,
                    n = e.name,
                    c = e.id,
                    o = e.domainId,
                    i = e.executive,
                    s = e.levelName,
                    u = e.i18nName,
                    m = e.nickName,
                    d = e.email,
                    f = e.accountId,
                    p = e.positionName,
                    b = e.orgUnitName,
                    g = e.organizationName,
                    v = e.handleUser,
                    y = e.type,
                    E = e.disabled,
                    h = e.worksAtType,
                    O = Object(l.a)().t,
                    N = Object(a.useCallback)((function() {
                        v({
                            id: c,
                            domainId: o
                        })
                    }), [c]),
                    j = Object(a.useCallback)((function(e) {
                        var t = ["USER", "WORKSAT"].includes(y) ? ee.d : ee.c;
                        e.target.src = t
                    }), []),
                    _ = "";
                return p && s ? _ = "".concat(p, "/").concat(s) : !p && s ? _ = s : p && !s && (_ = p), r.a.createElement("li", {
                    className: "has_thmb"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: t,
                    alt: "",
                    loading: "lazy",
                    onError: j
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, !!h && r.a.createElement("span", {
                    className: "ico_lineworks"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "link works")), r.a.createElement("strong", {
                    className: "name"
                }, n), u && r.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, u), m && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "nick"
                }, "[", m, "]"))), r.a.createElement("div", {
                    className: "txt"
                }, _ && r.a.createElement("strong", {
                    className: "position"
                }, i ? r.a.createElement("em", null, _) : _), b && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "team"
                }, b)), g && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "corp"
                }, g)), r.a.createElement("span", {
                    className: "email"
                }, null != d ? d : f))), !E && r.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: N,
                    disabled: E
                }, r.a.createElement("i", null, O("bot.common.cancelselect.btn"))))
            }

            function xt(e) {
                var t = e.domId,
                    n = e.label,
                    c = e.list,
                    i = e.params,
                    s = e.addList,
                    u = e.deleteList,
                    d = e.modifyList,
                    f = e.title,
                    p = e.onChangeTotal,
                    b = e.children,
                    g = e.disabled,
                    y = e.isExternal,
                    E = e.renderTotal,
                    h = e.required,
                    O = void 0 === h || h,
                    N = e.emptyLabel,
                    j = Object(l.a)().t,
                    _ = Object(m.e)().data,
                    k = Object(Te.b)(),
                    C = parseInt(null == _ ? void 0 : _.domainId, 10),
                    x = i.kinds || [],
                    S = i.worksAtType,
                    w = function(e) {
                        return {
                            data: Object(Me.c)((function() {
                                return o.f.getGroupMemberCount(e)
                            }), [e])
                        }
                    }(c).data;
                Object(a.useEffect)((function() {
                    p(w)
                }), [w]);
                var I, A = ht(Object(a.useState)(!1), 2),
                    R = A[0],
                    U = A[1],
                    T = Object(a.useCallback)((function(e) {
                        var t = e.target.value;
                        if ("string" != typeof t) {
                            var n = Object.assign(pe(t), S ? {
                                type: "WORKSAT"
                            } : {});
                            U(!1), s(n)
                        } else U(!!t)
                    }), [s]),
                    M = Object(a.useCallback)((function(e) {
                        u(e)
                    }), [u]),
                    D = !x.includes("DOMAIN_ORGUNIT"),
                    G = function(e) {
                        q(), d(e.map((function(e) {
                            return Object.assign({
                                domainId: C
                            }, pe(e), S ? {
                                type: "WORKSAT"
                            } : {})
                        })))
                    },
                    L = ht(Object(a.useState)(!1), 2),
                    P = L[0],
                    F = L[1],
                    q = Object(a.useCallback)((function() {
                        return F(!1)
                    }), []),
                    K = Object(a.useCallback)((function() {
                        return F(!0)
                    }), []),
                    Q = Object(a.useCallback)((function(e) {
                        return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: q
                        }, j("common.cancel")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return G(e.selectedItems)
                            }
                        }, j("common.confirm")), !!S && r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_text",
                            onClick: function() {
                                k.open("/security/external-messaging/works")
                            }
                        }, j("grp.external.contact.member.useradd")))
                    }), [G]),
                    B = {
                        title: f,
                        inTenantRange: !0,
                        withOrgUnit: !D,
                        withGroup: !D && !S,
                        worksAtType: S
                    },
                    V = ((null == _ ? void 0 : _.tenantDomainList) || []).map((function(e) {
                        return e.domainId
                    })),
                    H = y ? (I = V, function(e) {
                        var t = se(e.type),
                            n = I.includes("".concat(e.domainId));
                        return jt(jt({}, kt(e)), {}, {
                            kind: n ? "DOMAIN_USER" : t
                        })
                    }) : kt;
                return r.a.createElement(r.a.Fragment, null, n && r.a.createElement("i", {
                    className: "hd"
                }, O && r.a.createElement("em", {
                    className: "emp"
                }, j("mmbr.mmbrinfo.required")), n), r.a.createElement("div", {
                    className: "box srch_member"
                }, r.a.createElement("div", {
                    className: v()("task", {
                        is_typing: R
                    })
                }, r.a.createElement(ge, {
                    name: t,
                    value: "",
                    placeholder: j("grp.edit.plhd.mmbrsearch"),
                    onChange: T,
                    params: i,
                    onBlur: function() {
                        U(!1)
                    },
                    disabled: g
                }, r.a.createElement("button", {
                    type: "button",
                    onClick: K,
                    disabled: g
                }, j("common.service.contact")))), r.a.createElement("ul", {
                    className: "member_list results"
                }, c.map((function(e) {
                    return r.a.createElement(Ct, Et({
                        key: "".concat(e.id, "-").concat(e.domainId),
                        handleUser: M,
                        isExternal: y,
                        disabled: g
                    }, e))
                })), N && 0 === c.length && r.a.createElement("li", {
                    className: "empty"
                }, r.a.createElement("p", null, N))), r.a.createElement("p", {
                    className: "caption ft"
                }, E(w), b)), P && r.a.createElement(ct, Et({
                    taskChildren: Q,
                    onClose: q,
                    initialSelectedValues: c.map(H),
                    excludeStatues: i.excludeStatues,
                    excludeDynamicGroup: i.excludeDynamicGroup
                }, B)))
            }
            Ct.propTypes = {
                photoUrl: J.a.string,
                name: J.a.string,
                id: J.a.number,
                i18nName: J.a.string,
                nickName: J.a.string,
                email: J.a.string,
                accountId: J.a.string,
                positionName: J.a.string,
                orgUnitName: J.a.string,
                executive: J.a.bool,
                levelName: J.a.string,
                organizationName: J.a.string,
                domainId: J.a.number,
                handleUser: J.a.func.isRequired,
                type: J.a.oneOf(ot),
                disabled: J.a.bool,
                isExternal: J.a.bool,
                worksAtType: J.a.string
            }, Ct.defaultProps = {
                tenantId: 0
            }, xt.propTypes = {
                domId: J.a.string.isRequired,
                label: J.a.node,
                list: J.a.array,
                params: J.a.object,
                addList: J.a.func.isRequired,
                deleteList: J.a.func.isRequired,
                modifyList: J.a.func.isRequired,
                title: J.a.string.isRequired,
                onChangeTotal: J.a.func,
                children: J.a.node,
                disabled: J.a.bool,
                isExternal: J.a.bool,
                renderTotal: J.a.func,
                required: J.a.bool,
                emptyLabel: J.a.node
            }, xt.defaultProps = {
                list: [],
                params: {},
                onChangeTotal: function() {},
                renderTotal: function(e) {
                    return r.a.createElement("span", {
                        className: "txt",
                        dangerouslySetInnerHTML: {
                            __html: G.a.t("archive.receivers.result_desc", {
                                n: "<strong>".concat(e, "</strong>"),
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    })
                }
            };
            var St = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                wt = Object(a.createContext)({});

            function It() {
                return Object(a.useContext)(wt)
            }
            var At = function(e) {
                    var t = e.children,
                        n = Object(Me.c)((function() {
                            return St(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.abrupt("return", o.f.getUserTypes().then((function(e) {
                                                return e.data
                                            })));
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), []),
                        a = Object(Me.c)((function() {
                            return St(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.abrupt("return", o.f.getLevels().then((function(e) {
                                                return e.data
                                            })));
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), []),
                        l = Object(Me.c)((function() {
                            return St(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.abrupt("return", o.f.getPositions().then((function(e) {
                                                return e.data
                                            })));
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), []),
                        c = Object(Me.c)((function() {
                            return St(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.abrupt("return", De.h.getTenantDomains());
                                        case 1:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }), []);
                    return r.a.createElement(wt.Provider, {
                        value: {
                            userTypes: n,
                            levels: a,
                            positions: l,
                            domains: c
                        }
                    }, t)
                },
                Rt = function(e) {
                    var t, n, l = e.id,
                        c = e.name,
                        o = e.onChange,
                        i = e.options,
                        s = e.value,
                        u = e.placeholder,
                        m = e.error,
                        d = e.children,
                        f = e.defaultValue,
                        p = Object(a.useMemo)((function() {
                            return s ? i : [{
                                value: void 0,
                                label: u,
                                disabled: !1
                            }].concat(i)
                        }), [i, u, s]),
                        b = Object(a.useMemo)((function() {
                            return p.find((function(e) {
                                return e.value === s
                            }))
                        }), [p, s]);
                    Object(a.useEffect)((function() {
                        "" === s && f && o(f)
                    }), [f, i, s]);
                    return r.a.createElement("div", {
                        className: "lw_selectbox"
                    }, r.a.createElement("label", {
                        htmlFor: l,
                        className: v()("lw_selectbox_label", {
                            invalid: m
                        })
                    }, null !== (n = null !== (t = null == b ? void 0 : b.label) && void 0 !== t ? t : null == b ? void 0 : b.value) && void 0 !== n ? n : u), m && r.a.createElement("p", {
                        className: "msg"
                    }, m), r.a.createElement("select", {
                        id: l,
                        name: c || l,
                        className: "lw_selectbox_source",
                        value: s,
                        onChange: function(e) {
                            o(e.target.value)
                        }
                    }, p.map((function(e) {
                        var t;
                        return r.a.createElement("option", {
                            key: e.value,
                            value: e.value,
                            disabled: e.disabled
                        }, null !== (t = e.label) && void 0 !== t ? t : e.value)
                    }))), d)
                },
                Ut = n(25),
                Tt = function(e) {
                    var t, n = e.key,
                        c = e.value,
                        o = e.onChange,
                        i = e.error,
                        s = Object(l.a)().t,
                        u = It().domains,
                        m = Object(a.useMemo)((function() {
                            return u ? u.map((function(e) {
                                var t = e.i18nInfo.useI18nCompanyName && e.i18nInfo.i18nCompanyNames[Ut.a] || e.companyName;
                                return {
                                    value: e.domainId,
                                    label: t
                                }
                            })) : []
                        }), [u]);
                    return r.a.createElement(Rt, {
                        id: "".concat(n, "-field"),
                        options: m,
                        value: c,
                        onChange: function(e) {
                            o(e)
                        },
                        placeholder: s("dynamic.condition.company.search"),
                        error: i,
                        defaultValue: null === (t = m[0]) || void 0 === t ? void 0 : t.value
                    })
                },
                Mt = n(1968),
                Dt = n.n(Mt),
                Gt = n(142),
                Lt = n(1746);

            function Pt(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ft(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ft(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ft(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function qt(e) {
                var t = e.id,
                    n = e.onChange,
                    l = e.data,
                    c = e.loader,
                    o = e.error,
                    i = e.placeholder,
                    s = Pt(Object(a.useState)(""), 2),
                    u = s[0],
                    m = s[1],
                    d = Pt(Object(a.useState)(!1), 2),
                    f = d[0],
                    b = d[1],
                    g = Pt(Object(a.useState)([]), 2),
                    y = g[0],
                    E = g[1],
                    h = Pt(Object(a.useState)(""), 2),
                    O = h[0],
                    N = h[1],
                    j = Pt(Object(a.useState)(void 0), 2),
                    _ = j[0],
                    k = j[1],
                    x = Pt(Object(a.useState)(""), 2),
                    S = x[0],
                    w = x[1],
                    I = Object(a.useRef)(),
                    A = Object(a.useRef)(!0),
                    R = Object(a.useRef)({}),
                    U = Object(a.useRef)(null),
                    T = Object(Gt.d)((function(e) {
                        var t, n = e.target;
                        (null === (t = U.current) || void 0 === t ? void 0 : t.contains(n)) || b(!1)
                    })),
                    M = Object(p.e)((function() {
                        return I.current && void 0 !== S ? c(S, I.current).then((function(e) {
                            var t, n;
                            return A.current && (A.current = !1, null === (t = T.current) || void 0 === t || t.scrollTo(0, 0), k(void 0)), Array.isArray(e) ? (n = e, I.current = void 0) : (n = e.values, I.current = e.nextCursor), n
                        })) : Promise.resolve([])
                    }), 1),
                    D = M.values,
                    G = M.handleScroll,
                    L = M.reset,
                    P = Object(a.useCallback)(Dt()((function(e) {
                        w(e)
                    }), 500), [w]);
                Object(a.useEffect)((function() {
                    var e;
                    m(null !== (e = l.name) && void 0 !== e ? e : ""), w("")
                }), [t]), Object(a.useEffect)((function() {
                    (null == l ? void 0 : l.name) && m(l.name), E([]), N("")
                }), [null == l ? void 0 : l.name]), Object(a.useEffect)((function() {
                    E(D), N(null != S ? S : "")
                }), [D]), Object(a.useEffect)((function() {
                    void 0 !== S && (A.current = !0, I.current = "1", L())
                }), [S]);
                var F = function(e) {
                        return function() {
                            k(e)
                        }
                    },
                    q = function(e) {
                        var t = y[e];
                        R.current = {
                            name: t.name,
                            value: t.value
                        }, n(t), w(void 0), b(!1)
                    },
                    K = function(e) {
                        return function() {
                            q(e)
                        }
                    };
                return r.a.createElement("div", {
                    className: v()("task", {
                        is_typing: f
                    })
                }, r.a.createElement("input", {
                    type: "text",
                    className: v()({
                        invalid: o
                    }),
                    autoComplete: "off",
                    value: u,
                    onChange: function(e) {
                        var t = e.target.value;
                        if (m(t), P(t), R.current.name !== t) {
                            var a = {
                                value: void 0,
                                name: void 0
                            };
                            n(a), R.current = a
                        }
                    },
                    onFocus: function() {
                        b(!0)
                    },
                    onBlur: function() {
                        T.current || (b(!1), k(void 0))
                    },
                    onKeyDown: function(e) {
                        if (f)
                            if ("ArrowUp" === e.key) {
                                if (void 0 === _) return;
                                var t = Math.max(_ - 1, 0);
                                k(t), Object(p.a)(T.current, t), e.preventDefault()
                            } else if ("ArrowDown" === e.key) {
                            var n = Math.min((null != _ ? _ : -1) + 1, y.length - 1);
                            k(n), Object(p.a)(T.current, n), e.preventDefault()
                        } else if ("Enter" === e.key) {
                            if (0 === y.length && l.name === u) return;
                            if (void 0 === _) return;
                            q(_)
                        }
                    },
                    placeholder: i,
                    ref: U
                }), o && r.a.createElement("p", {
                    className: "msg"
                }, o), f && y.length > 0 && r.a.createElement("ul", {
                    className: "member_list",
                    ref: T,
                    onScroll: G
                }, y.map((function(e, t) {
                    return r.a.createElement("li", {
                        className: v()("has_txt", {
                            focus: _ === t
                        }),
                        onMouseUp: C.isMobile ? void 0 : K(t),
                        onTouchEnd: C.isMobile ? K(t) : void 0,
                        onMouseEnter: F(t)
                    }, r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("strong", {
                        className: "name"
                    }, r.a.createElement(Lt.a, {
                        keyword: O
                    }, e.name))), e.email, r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("span", {
                        className: "email"
                    }, e.email))))
                }))))
            }
            var Kt = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Qt = function(e) {
                    var t = e.key,
                        n = e.data,
                        a = e.onChange,
                        c = e.error,
                        i = Object(l.a)().t,
                        s = function(e, t) {
                            return o.f.search({
                                keyword: e,
                                page: t,
                                maxResults: 10,
                                kinds: ["DOMAIN_GROUPS"],
                                searchOnlyDomain: !1,
                                excludeDynamicGroup: !0
                            }).then((function(e) {
                                var n = e.data,
                                    a = Math.ceil(n.totalCount / 10),
                                    r = parseInt(t, 10) + 1,
                                    l = a < r ? void 0 : String(r);
                                return {
                                    values: n.results.map((function(e) {
                                        var t;
                                        return {
                                            value: String(e.id),
                                            name: null !== (t = e.i18nName) && void 0 !== t ? t : e.name,
                                            email: e.email
                                        }
                                    })),
                                    nextCursor: l
                                }
                            }))
                        };
                    return r.a.createElement(qt, {
                        id: t,
                        onChange: function(e) {
                            a(e)
                        },
                        data: n,
                        loader: function(e, t) {
                            return Kt(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var a;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.next = 2, s(e, t);
                                        case 2:
                                            return a = n.sent, n.abrupt("return", a);
                                        case 4:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        },
                        placeholder: i("dynamic.condition.group.search"),
                        error: c
                    })
                },
                Bt = function(e) {
                    var t, n = e.key,
                        c = e.value,
                        o = e.onChange,
                        i = e.error,
                        s = Object(l.a)().t,
                        u = Object(a.useMemo)((function() {
                            return [{
                                label: "Y",
                                value: "true"
                            }, {
                                label: "N",
                                value: "false",
                                disabled: !0
                            }]
                        }), []);
                    return r.a.createElement(Rt, {
                        id: "".concat(n, "-field"),
                        options: u,
                        value: c,
                        onChange: function(e) {
                            o(e)
                        },
                        placeholder: s("dynamic.condition.ismanager.select"),
                        error: i,
                        defaultValue: null === (t = u[0]) || void 0 === t ? void 0 : t.value
                    })
                },
                Vt = function(e) {
                    var t, n = e.key,
                        c = e.value,
                        o = e.onChange,
                        i = e.error,
                        s = Object(l.a)().t,
                        u = It().levels,
                        m = Object(a.useMemo)((function() {
                            return u ? u.map((function(e) {
                                var t;
                                return {
                                    value: String(e.id),
                                    label: (null === (t = e.i18nNames.find((function(e) {
                                        return e.language === Ut.a
                                    }))) || void 0 === t ? void 0 : t.name) || e.name
                                }
                            })) : []
                        }), [u]);
                    return r.a.createElement(Rt, {
                        id: "".concat(n, "-field"),
                        options: m,
                        value: c,
                        onChange: function(e) {
                            o(e)
                        },
                        placeholder: s("dynamic.condition.level.select"),
                        error: i,
                        defaultValue: null === (t = m[0]) || void 0 === t ? void 0 : t.value
                    })
                },
                Ht = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Wt = function(e) {
                    var t = e.id,
                        n = e.data,
                        a = e.onChange,
                        c = e.error,
                        i = Object(l.a)().t,
                        s = function(e, t) {
                            return o.f.search({
                                keyword: e,
                                page: t,
                                kinds: ["DOMAIN_ORGUNIT"],
                                searchOnlyDomain: !1
                            }).then((function(e) {
                                var n = e.data,
                                    a = Math.ceil(n.totalCount / 10),
                                    r = parseInt(t, 10) + 1,
                                    l = a < r ? void 0 : String(r);
                                return {
                                    values: n.results.map((function(e) {
                                        var t;
                                        return {
                                            value: String(e.id),
                                            name: null !== (t = e.i18nName) && void 0 !== t ? t : e.name,
                                            email: e.email
                                        }
                                    })),
                                    nextCursor: l
                                }
                            }))
                        };
                    return r.a.createElement(qt, {
                        id: t,
                        onChange: function(e) {
                            a(e)
                        },
                        data: n,
                        loader: function(e, t) {
                            return Ht(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var a;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.next = 2, s(e, t);
                                        case 2:
                                            return a = n.sent, n.abrupt("return", a);
                                        case 4:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        },
                        placeholder: i("dynamic.condition.org.search"),
                        error: c
                    })
                },
                zt = function(e) {
                    var t, n = e.key,
                        c = e.value,
                        o = e.onChange,
                        i = e.error,
                        s = Object(l.a)().t,
                        u = It().positions,
                        m = Object(a.useMemo)((function() {
                            return u ? u.map((function(e) {
                                var t;
                                return {
                                    value: String(e.id),
                                    label: (null === (t = e.i18nNames.find((function(e) {
                                        return e.language === Ut.a
                                    }))) || void 0 === t ? void 0 : t.name) || e.name
                                }
                            })) : []
                        }), [u]);
                    return r.a.createElement(Rt, {
                        id: "".concat(n, "-field"),
                        options: m,
                        value: c,
                        onChange: function(e) {
                            o(e)
                        },
                        placeholder: s("dynamic.condition.position.select"),
                        error: i,
                        defaultValue: null === (t = m[0]) || void 0 === t ? void 0 : t.value
                    })
                };

            function $t(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Xt(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Xt(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Xt(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Yt = function(e) {
                    var t = e.value,
                        n = e.onChange,
                        l = e.error,
                        c = e.placeholder,
                        o = e.maxLength,
                        i = void 0 === o ? 100 : o,
                        s = $t(Object(a.useState)(!1), 2),
                        u = s[0],
                        m = s[1];
                    return r.a.createElement("div", {
                        className: v()("task", {
                            is_typing: u
                        })
                    }, r.a.createElement("input", {
                        type: "text",
                        className: v()({
                            invalid: l
                        }),
                        value: t,
                        onChange: function(e) {
                            var t = e.target.value;
                            n(t)
                        },
                        onFocus: function() {
                            return m(!0)
                        },
                        onBlur: function() {
                            return m(!1)
                        },
                        placeholder: c,
                        maxLength: i
                    }), l && r.a.createElement("p", {
                        className: "msg"
                    }, l))
                },
                Jt = function(e) {
                    var t = e.key,
                        n = e.value,
                        c = e.onChange,
                        o = e.error,
                        i = Object(l.a)().t,
                        s = It().userTypes,
                        u = Object(a.useMemo)((function() {
                            return s ? s.map((function(e) {
                                var t;
                                return {
                                    value: String(e.id),
                                    label: (null === (t = e.i18nNames.find((function(e) {
                                        return e.language === Ut.a
                                    }))) || void 0 === t ? void 0 : t.name) || e.name
                                }
                            })) : []
                        }), [s]);
                    return Object(a.useEffect)((function() {
                        n || c(u[0].value)
                    }), [u, n]), r.a.createElement(Rt, {
                        id: "".concat(t, "-field"),
                        options: u,
                        value: n,
                        onChange: function(e) {
                            c(e)
                        },
                        placeholder: i("dynamic.condition.usertype.select"),
                        error: o
                    })
                },
                Zt = function(e) {
                    var t, n, a, c = e.key,
                        o = e.data,
                        i = e.onChange,
                        s = Object(l.a)().t,
                        u = function(e, t) {
                            switch (e) {
                                case "BLANK":
                                    return G.a.t("dynamic.membershiprule.setting.select.value.error");
                                case "NOT_FOUND":
                                case "SINGLE_DOMAIN":
                                    return "DOMAIN_ID" === t ? G.a.t("dynamic.membershiprule.select.error") : G.a.t("dynamic.membershiprule.value.error");
                                default:
                                    return ""
                            }
                        }(null === (t = o.error) || void 0 === t ? void 0 : t.value, o.property);
                    switch (o.property) {
                        case "DOMAIN_ID":
                            return r.a.createElement(Tt, {
                                key: c,
                                value: o.value,
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e
                                    }))
                                },
                                error: u
                            });
                        case "ANCESTOR_ORG_UNIT_ID":
                        case "ORG_UNIT_ID":
                            return r.a.createElement(Wt, {
                                id: "".concat(c, "-").concat(o.property),
                                data: {
                                    value: o.value,
                                    name: null !== (n = o.name) && void 0 !== n ? n : ""
                                },
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e.value,
                                        name: e.name
                                    }))
                                },
                                error: u
                            });
                        case "GROUP_ID":
                            return r.a.createElement(Qt, {
                                key: c,
                                data: {
                                    value: o.value,
                                    name: null !== (a = o.name) && void 0 !== a ? a : ""
                                },
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e.value,
                                        name: e.name
                                    }))
                                },
                                error: u
                            });
                        case "LEVEL_ID":
                            return r.a.createElement(Vt, {
                                key: c,
                                value: o.value,
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e
                                    }))
                                },
                                error: u
                            });
                        case "POSITION_ID":
                            return r.a.createElement(zt, {
                                key: c,
                                value: o.value,
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e
                                    }))
                                },
                                error: u
                            });
                        case "USER_TYPE_ID":
                            return r.a.createElement(Jt, {
                                key: c,
                                value: o.value,
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e
                                    }))
                                },
                                error: u
                            });
                        case "IS_MANAGER":
                            return r.a.createElement(Bt, {
                                key: c,
                                value: o.value,
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e
                                    }))
                                },
                                error: u
                            });
                        case "LOCATION":
                            return r.a.createElement(Yt, {
                                value: o.value,
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e
                                    }))
                                },
                                placeholder: s("dynamic.condition.location.enter"),
                                error: u
                            });
                        case "TASK":
                            return r.a.createElement(Yt, {
                                value: o.value,
                                onChange: function(e) {
                                    return i(Object.assign(Object.assign({}, o), {
                                        value: e
                                    }))
                                },
                                placeholder: s("dynamic.condition.task.enter"),
                                error: u
                            })
                    }
                    return r.a.createElement(Yt, {
                        value: o.value,
                        onChange: function(e) {
                            return i(Object.assign(Object.assign({}, o), {
                                value: e
                            }))
                        },
                        error: u
                    })
                },
                en = [{
                    property: "DOMAIN_ID",
                    label: G.a.t("dynamic.condition.company")
                }, {
                    property: "ANCESTOR_ORG_UNIT_ID",
                    label: G.a.t("dynamic.condition.organization.include.sub-org")
                }, {
                    property: "ORG_UNIT_ID",
                    label: G.a.t("dynamic.condition.organization.exclude.sub-org")
                }, {
                    property: "GROUP_ID",
                    label: G.a.t("grp.pgtit")
                }, {
                    property: "USER_TYPE_ID",
                    label: G.a.t("ple.emptp.tabtit")
                }, {
                    property: "LEVEL_ID",
                    label: G.a.t("ple.level.tabtit")
                }, {
                    property: "POSITION_ID",
                    label: G.a.t("ple.position.tabtit")
                }, {
                    property: "IS_MANAGER",
                    label: G.a.t("dynamic.condition.ismanager")
                }, {
                    property: "LOCATION",
                    label: G.a.t("dynamic.condition.location")
                }, {
                    property: "TASK",
                    label: G.a.t("dynamic.condition.task")
                }],
                tn = function() {
                    var e, t, n, r, l, c, o = (e = Object(m.e)().data.isMultiDomain, t = It(), n = t.userTypes, r = t.levels, l = t.positions, c = t.domains, Object(a.useCallback)((function(t) {
                        switch (t) {
                            case "DOMAIN_ID":
                                return e && !!(null == c ? void 0 : c.length);
                            case "ANCESTOR_ORG_UNIT_ID":
                            case "ORG_UNIT_ID":
                            case "GROUP_ID":
                            case "IS_MANAGER":
                            case "LOCATION":
                            case "TASK":
                                return !0;
                            case "USER_TYPE_ID":
                                return !!(null == n ? void 0 : n.length);
                            case "LEVEL_ID":
                                return !!(null == r ? void 0 : r.length);
                            case "POSITION_ID":
                                return !!(null == l ? void 0 : l.length);
                            default:
                                return !1
                        }
                    }), [e, null == c ? void 0 : c.length, null == r ? void 0 : r.length, null == l ? void 0 : l.length, null == n ? void 0 : n.length]));
                    return Object(a.useMemo)((function() {
                        return en.map((function(e) {
                            return Object.assign(Object.assign({}, e), {
                                activated: o(e.property)
                            })
                        })).filter((function(e) {
                            return e.activated
                        })).map((function(e) {
                            return {
                                value: e.property,
                                label: e.label
                            }
                        }))
                    }), [o])
                },
                nn = function(e) {
                    var t, n, c, o = e.key,
                        i = e.data,
                        s = e.onChange,
                        u = e.onDelete,
                        m = Object(l.a)().t,
                        d = tn(),
                        f = Object(a.useMemo)((function() {
                            var e, t = null === (e = i.error) || void 0 === e ? void 0 : e.property;
                            if (t) return "BLANK" === t ? m("dynamic.membershiprule.setting.select.condition.error") : "SINGLE_DOMAIN" === t || "DISABLED" === t ? m("dynamic.membershiprule.condition.error") : t
                        }), [null === (t = i.error) || void 0 === t ? void 0 : t.property, m]),
                        p = Object(a.useMemo)((function() {
                            return [{
                                value: "EQUALS",
                                label: m("dynamic.comparison.operator.equals"),
                                activated: !0
                            }, {
                                value: "NOT",
                                label: m("dynamic.logical.operator.not"),
                                activated: !0,
                                disabled: "DOMAIN_ID" === i.property
                            }].filter((function(e) {
                                return e.activated
                            }))
                        }), [i.property]);
                    return r.a.createElement("div", {
                        className: "row"
                    }, r.a.createElement(Rt, {
                        id: "".concat(o, "-property"),
                        options: d,
                        value: i.property,
                        placeholder: i.property ? null === (n = en.find((function(e) {
                            return e.property === i.property
                        }))) || void 0 === n ? void 0 : n.label : m("dynamic.membershiprule.setting.select.condition"),
                        onChange: function(e) {
                            var t = {
                                property: e,
                                value: "",
                                name: ""
                            };
                            "DOMAIN_ID" === t.property && (t.opertator = "EQUALS"), s(Object.assign(Object.assign({}, i), t))
                        },
                        error: f
                    }, "DOMAIN_ID" === i.property && r.a.createElement(j.e, {
                        label: m("dynamic.add.original.company.member"),
                        checked: null === (c = i.options) || void 0 === c ? void 0 : c.isPrimaryOnly,
                        onChange: function(e) {
                            s(Object.assign(Object.assign({}, i), {
                                options: Object.assign(Object.assign({}, i.options), {
                                    isPrimaryOnly: e.target.checked
                                })
                            }))
                        }
                    })), void 0 !== i.property && r.a.createElement(r.a.Fragment, null, r.a.createElement(Rt, {
                        id: "".concat(o, "-operator"),
                        options: p,
                        value: i.opertator,
                        onChange: function(e) {
                            s(Object.assign(Object.assign({}, i), {
                                opertator: e
                            }))
                        }
                    }), r.a.createElement(Zt, {
                        key: "".concat(o, "-field"),
                        data: i,
                        onChange: function(e) {
                            s(Object.assign({}, e))
                        }
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: u
                    }, r.a.createElement("span", {
                        className: "blind"
                    }, m("common.delete"))))
                },
                an = {
                    property: void 0,
                    opertator: "EQUALS",
                    value: ""
                },
                rn = {
                    type: "simple",
                    simpleQuery: {
                        connection: "AND",
                        conditionGroups: [{
                            conditions: [Object.assign(Object.assign({}, an), {
                                id: "condition-new"
                            })]
                        }]
                    },
                    excludedMembers: []
                },
                ln = function(e) {
                    var t = e.key,
                        n = e.data,
                        a = e.onChange,
                        c = e.onDelete,
                        o = Object(l.a)().t;
                    return r.a.createElement("div", {
                        className: "condition_area"
                    }, r.a.createElement("div", {
                        className: "row"
                    }, n.conditions.length > 1 && r.a.createElement(Rt, {
                        id: "".concat(t, "-conditionGroup-connection"),
                        options: [{
                            value: "AND"
                        }, {
                            value: "OR"
                        }],
                        value: n.connection,
                        placeholder: o("dynamic.membershiprule.setting.select.condition"),
                        onChange: function(e) {
                            a(Object.assign(Object.assign({}, n), {
                                connection: e
                            }))
                        }
                    })), n.conditions.map((function(e, t) {
                        var l, c, i;
                        return r.a.createElement(nn, {
                            key: null !== (l = e.id) && void 0 !== l ? l : "condition-".concat(t),
                            data: e,
                            onChange: (i = t, function(e) {
                                var t = n.conditions.map((function(t, n) {
                                    return i === n ? Object.assign(Object.assign({}, e), {
                                        error: void 0
                                    }) : t
                                }));
                                a(Object.assign(Object.assign({}, n), {
                                    conditions: t
                                }))
                            }),
                            onDelete: (c = t, function() {
                                if (1 !== n.conditions.length) {
                                    var e = n.conditions.filter((function(e, t) {
                                            return t !== c
                                        })),
                                        t = 1 === e.length ? "AND" : n.connection;
                                    a(Object.assign(Object.assign({}, n), {
                                        conditions: e,
                                        connection: t
                                    }))
                                } else Object(s.a)({
                                    title: o("dynamic.membershiprule.setting.alert.rule")
                                })
                            })
                        })
                    })), r.a.createElement("div", {
                        className: "row"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "add_condition",
                        onClick: function() {
                            var e, t = Object.assign(Object.assign({}, an), {
                                    id: "condition-new-".concat(Object(Ue.a)())
                                }),
                                r = n.conditions.concat([t]),
                                l = null !== (e = n.connection) && void 0 !== e ? e : "AND";
                            a(Object.assign(Object.assign({}, n), {
                                conditions: r,
                                connection: l
                            }))
                        }
                    }, o("dynamic.condition.add")), r.a.createElement("button", {
                        type: "button",
                        className: "remove_group",
                        onClick: c
                    }, o("dynamic.conditiongroup.delete"))))
                },
                cn = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                on = function(e) {
                    switch (e) {
                        case "SINGLE_DOMAIN":
                            return {
                                property: "SINGLE_DOMAIN", value: "SINGLE_DOMAIN"
                            };
                        case "BLANK":
                            return {
                                value: "BLANK"
                            };
                        case "DISABLED":
                            return {
                                property: "DISABLED"
                            };
                        case "NOT_FOUND":
                            return {
                                value: "NOT_FOUND"
                            }
                    }
                    return {
                        property: void 0,
                        value: void 0
                    }
                },
                sn = function(e) {
                    var t;
                    return {
                        conditionGroups: e.conditionGroups.map((function(e) {
                            var t = e.conditions.map((function(e) {
                                var t;
                                return "DOMAIN_ID" === e.property && (t = {
                                    isPrimaryOnly: !!e.isPrimaryOnly
                                }), {
                                    id: "condition-".concat(Object(Ue.a)()),
                                    property: e.property,
                                    opertator: e.negative ? "NOT" : "EQUALS",
                                    value: e.value,
                                    name: e.displayName,
                                    error: on(e.error),
                                    options: t
                                }
                            }));
                            return {
                                id: "conditionGroup-".concat(Object(Ue.a)()),
                                conditions: t,
                                connection: e.connective,
                                error: e.error
                            }
                        })),
                        connection: null !== (t = e.connective) && void 0 !== t ? t : "AND",
                        error: e.error
                    }
                },
                un = function(e) {
                    if (!e) return rn;
                    if (!e.query && !e.simpleQuery) return {
                        type: "simple",
                        simpleQuery: rn.simpleQuery,
                        excludedMembers: e.exclude.userIds
                    };
                    var t;
                    if (e.simpleQuery) {
                        var n = e.simpleQuery;
                        t = sn(n)
                    }
                    return {
                        type: e.simpleQuery ? "simple" : "query",
                        query: e.query,
                        simpleQuery: t,
                        excludedMembers: e.exclude.userIds
                    }
                },
                mn = function(e) {
                    return {
                        conditionGroups: e.conditionGroups.map((function(e) {
                            return {
                                conditions: e.conditions.filter((function(e) {
                                    return !!e.property
                                })).map((function(e) {
                                    var t;
                                    return Object.assign({
                                        property: null !== (t = e.property) && void 0 !== t ? t : "DOMAIN_ID",
                                        negative: "NOT" === e.opertator,
                                        value: e.value,
                                        displayName: e.name
                                    }, e.options)
                                })),
                                connective: e.connection
                            }
                        })),
                        connective: e.connection
                    }
                },
                dn = function(e) {
                    var t, n;
                    return "simple" === e.type && e.simpleQuery && (t = mn(e.simpleQuery)), "query" === e.type && (n = e.query), {
                        simpleQuery: t,
                        query: n,
                        exclude: {
                            userIds: e.excludedMembers
                        }
                    }
                },
                fn = function(e, t) {
                    var n;
                    if ("EXCEED_PROPERTY_COUNT" === t.type) return [G.a.t("dynamic.membershiprule.setting.alert.maxcon", {
                        N: 10
                    })];
                    if ("EMPTY" === t.type) return [G.a.t("dynamic.condition.enter.error")];
                    var a = null !== (n = t.position) && void 0 !== n ? n : 0;
                    return [G.a.t("dynamic.membershiprule.setting.alert.nrightcon"), e.substring(a, a + 100)]
                },
                pn = function(e) {
                    var t = 0,
                        n = e.conditionGroups.map((function(e) {
                            var n = e.conditions.map((function(e) {
                                var n = {};
                                return e.property || (t += 1, n.property = "BLANK"), e.value || (t += 1, n.value = "BLANK"), Object.assign(Object.assign({}, e), {
                                    error: n
                                })
                            }));
                            return Object.assign(Object.assign({}, e), {
                                conditions: n
                            })
                        }));
                    return {
                        totalEmptyFields: t,
                        simpleQueryData: Object.assign(Object.assign({}, e), {
                            conditionGroups: n,
                            error: "BLANK"
                        })
                    }
                },
                bn = function(e) {
                    switch (e) {
                        case "DISABLED":
                            return {
                                title: G.a.t("dynamic.membershiprule.setting.alert.nrightcon")
                            };
                        case "NOT_SUPPORTED":
                        case "EXCEED_GROUP_COUNT":
                            return {
                                title: G.a.t("dynamic.membershiprule.cntuse.title"), description: G.a.t("dynamic.membershiprule.setting.alert.max.desc")
                            };
                        case "SINGLE_DOMAIN":
                        case "NOT_FOUND":
                            return {
                                title: G.a.t("dynamic.membershiprule.setting.alert.change.admin.setting")
                            };
                        default:
                            return {
                                title: G.a.t("dynamic.membershiprule.setting.etc.error.alert")
                            }
                    }
                },
                gn = function(e) {
                    return cn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var n, a, r, l, c, i, s, u, m, d, f, p;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    if (c = dn(e), "query" !== e.type) {
                                        t.next = 7;
                                        break
                                    }
                                    return t.next = 4, o.f.validateQuery(null !== (n = c.query) && void 0 !== n ? n : "").catch((function() {
                                        return {
                                            isError: !0,
                                            position: void 0,
                                            type: void 0,
                                            message: void 0,
                                            simpleQuery: void 0
                                        }
                                    }));
                                case 4:
                                    if (!(i = t.sent).isError) {
                                        t.next = 7;
                                        break
                                    }
                                    return t.abrupt("return", {
                                        hasError: !0,
                                        queryErrorData: i,
                                        type: e.type
                                    });
                                case 7:
                                    if ("simple" !== e.type || !e.simpleQuery || !c.simpleQuery) {
                                        t.next = 20;
                                        break
                                    }
                                    if (!((s = pn(e.simpleQuery)).totalEmptyFields > 0)) {
                                        t.next = 11;
                                        break
                                    }
                                    return t.abrupt("return", {
                                        hasError: !0,
                                        simpleQueryWithError: s.simpleQueryData,
                                        type: e.type
                                    });
                                case 11:
                                    return u = c.simpleQuery, t.next = 14, o.f.validateSimpleQuery(u);
                                case 14:
                                    if (m = t.sent, d = [], m.conditionGroups.forEach((function(e) {
                                            e.conditions.forEach((function(e) {
                                                e.error && d.push(e)
                                            }))
                                        })), !(m.error || d.length > 0)) {
                                        t.next = 20;
                                        break
                                    }
                                    return f = sn(m), t.abrupt("return", {
                                        hasError: !0,
                                        simpleQueryWithError: Object.assign(Object.assign({}, f), {
                                            error: null !== (a = f.error) && void 0 !== a ? a : d[0].error
                                        }),
                                        type: e.type
                                    });
                                case 20:
                                    if (t.t0 = Object, t.t1 = Object.assign({}, c), null === (r = c.simpleQuery) || void 0 === r) {
                                        t.next = 26;
                                        break
                                    }
                                    t.t2 = r, t.next = 29;
                                    break;
                                case 26:
                                    return t.next = 28, o.f.getSimpleQuery(null !== (l = c.query) && void 0 !== l ? l : "").then((function(e) {
                                        return e.simpleQuery
                                    }));
                                case 28:
                                    t.t2 = t.sent;
                                case 29:
                                    return t.t3 = t.t2, t.t4 = {
                                        simpleQuery: t.t3
                                    }, p = t.t0.assign.call(t.t0, t.t1, t.t4), t.abrupt("return", {
                                        hasError: !1,
                                        createdPayload: p,
                                        type: e.type
                                    });
                                case 33:
                                case "end":
                                    return t.stop()
                            }
                        }), t)
                    })))
                },
                vn = function(e) {
                    var t = e.photoUrl,
                        n = e.name,
                        l = e.executive,
                        c = e.levelName,
                        o = e.i18nName,
                        i = e.nickName,
                        s = e.email,
                        u = e.positionName,
                        m = e.orgUnitName,
                        d = e.organizationName,
                        f = e.type,
                        p = e.worksAtType,
                        b = Object(a.useCallback)((function(e) {
                            var t = ["USER", "WORKSAT"].includes(f) ? ee.d : ee.c;
                            e.target.src = t
                        }), []),
                        g = "";
                    return u && c ? g = "".concat(u, "/").concat(c) : !u && c ? g = c : u && !c && (g = u), r.a.createElement("li", {
                        className: "has_thmb"
                    }, r.a.createElement("div", {
                        className: "thumb"
                    }, r.a.createElement("span", {
                        className: "thmb_area"
                    }, r.a.createElement("img", {
                        src: null != t ? t : ee.d,
                        alt: "",
                        loading: "lazy",
                        onError: b
                    }))), r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, !!p && r.a.createElement("span", {
                        className: "ico_lineworks"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "link works")), r.a.createElement("strong", {
                        className: "name"
                    }, n), o && r.a.createElement("span", {
                        lang: "en",
                        className: "lang"
                    }, o), i && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                        className: "nick"
                    }, "[", i, "]"))), r.a.createElement("div", {
                        className: "txt"
                    }, g && r.a.createElement("strong", {
                        className: "position"
                    }, l ? r.a.createElement("em", null, g) : g), m && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                        className: "team"
                    }, m)), d && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                        className: "corp"
                    }, d)), r.a.createElement("span", {
                        className: "email"
                    }, s))))
                };

            function yn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return En(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? En(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function En(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var hn = function(e) {
                var t, n, c, i, s = e.data,
                    u = e.groupId,
                    m = e.isQueryUpdated,
                    d = e.onClose,
                    f = Object(l.a)().t,
                    b = yn(Object(a.useState)(), 2),
                    g = b[0],
                    y = b[1],
                    h = yn(Object(a.useState)(), 2),
                    O = h[0],
                    N = h[1],
                    j = Object(p.e)((function(e) {
                        var t = dn(s);
                        return (m ? function(e, t) {
                            return o.f.getMembersByQuery(e, t)
                        } : function(e, t) {
                            return o.f.getDynamicMembershipMembers(t)
                        })(t, {
                            cursor: e,
                            count: 50,
                            groupId: u
                        }).then((function(e) {
                            var t;
                            return (e.totalCount || e.limitExceededMemberCount) && y({
                                limitExceededMember: e.limitExceededMember,
                                limitExceededMemberCount: e.limitExceededMemberCount,
                                totalCount: e.totalCount
                            }), {
                                values: e.members,
                                nextCursor: null !== (t = e.nextCursor) && void 0 !== t ? t : null
                            }
                        })).catch((function(e) {
                            return N(e), Promise.resolve({
                                values: [],
                                nextCursor: null
                            })
                        }))
                    }), null),
                    _ = j.values,
                    k = j.handleScroll;
                return r.a.createElement(w.a, null, r.a.createElement(S.a, {
                    className: v()("ly_common ly_member")
                }, r.a.createElement("div", {
                    className: "tit_box"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, f("dynamic.membershiprule.setting.preview.member"))), r.a.createElement("div", {
                    className: "srch_member"
                }, r.a.createElement("p", {
                    className: "caption"
                }, r.a.createElement(E.a, {
                    i18nKey: "dynamic.membershiprule.count.member",
                    values: {
                        N: null !== (t = null == g ? void 0 : g.totalCount) && void 0 !== t ? t : "0"
                    },
                    components: [r.a.createElement("strong", null)]
                })), (null !== (n = null == g ? void 0 : g.limitExceededMemberCount) && void 0 !== n ? n : 0) > 0 && r.a.createElement("p", {
                    className: "red"
                }, f("dynamic.group.member.limit.alert"), r.a.createElement("br", null), (null == g ? void 0 : g.limitExceededMemberCount) && (g.limitExceededMemberCount > 1 ? f("dynamic.group.member.limit.alert.member.info.2", {
                    name: null === (c = g.limitExceededMember) || void 0 === c ? void 0 : c.name,
                    N: g.limitExceededMemberCount - 1
                }) : f("dynamic.group.member.limit.alert.member.info.1", {
                    name: null === (i = g.limitExceededMember) || void 0 === i ? void 0 : i.name
                }))), r.a.createElement("ul", {
                    className: "member_list results",
                    onScroll: k
                }, _.map((function(e) {
                    return r.a.createElement(vn, {
                        photoUrl: e.photoUrl,
                        name: e.name,
                        executive: e.executive,
                        levelName: e.levelName,
                        i18nName: e.i18nName,
                        nickName: e.nickName,
                        email: e.email,
                        positionName: e.positionName,
                        orgUnitName: e.orgUnitName,
                        organizationName: e.organizationName,
                        type: e.type,
                        worksAtType: e.worksAtType
                    })
                })), 0 === _.length && r.a.createElement("li", {
                    className: "empty"
                }, r.a.createElement("p", null, f(O ? "dynamic.group.member.limit.alert.etc.error" : "dynamic.membershiprule.setting.preview.no.match"))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        return d()
                    }
                }, f("common.close"))))
            };

            function On(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Nn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Nn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Nn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var jn = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                _n = function(e) {
                    var t, n, c, i = e.initialData,
                        m = e.onClose,
                        d = Object(l.a)().t,
                        f = On(Object(a.useState)(!1), 2),
                        p = f[0],
                        b = f[1],
                        g = On(Object(Me.d)(un(i)), 3),
                        y = g[0],
                        h = g[1],
                        O = g[2],
                        N = On(Object(a.useState)([]), 2),
                        j = N[0],
                        _ = N[1],
                        k = On(Object(re.a)(y), 2),
                        C = k[0],
                        x = k[1],
                        I = Object(a.useMemo)((function() {
                            return !(!C.added && !C.removed)
                        }), [C]),
                        A = On(Object(a.useState)(!1), 2),
                        R = A[0],
                        U = A[1],
                        T = Object(a.useMemo)((function() {
                            var e;
                            return "query" === y.type ? 0 === (null === (e = y.query) || void 0 === e ? void 0 : e.length) : "simple" !== y.type || !y.simpleQuery || 1 === y.simpleQuery.conditionGroups.length && 1 === y.simpleQuery.conditionGroups[0].conditions.length && void 0 === y.simpleQuery.conditionGroups[0].conditions[0].property
                        }), [y]);
                    Object(a.useEffect)((function() {
                        i && jn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, a, r, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (null == i ? void 0 : i.simpleQuery) {
                                            e.next = 6;
                                            break
                                        }
                                        return e.next = 3, o.f.getSimpleQuery(null !== (t = null == i ? void 0 : i.query) && void 0 !== t ? t : "");
                                    case 3:
                                        a = e.sent, (r = a.simpleQuery) && (n = sn(r));
                                    case 6:
                                        if (!(null == i ? void 0 : i.needsValidtation)) {
                                            e.next = 11;
                                            break
                                        }
                                        return e.next = 9, gn(y);
                                    case 9:
                                        (l = e.sent).hasError && "simple" === l.type && (n = l.simpleQueryWithError);
                                    case 11:
                                        if (n && h({
                                                type: "simple",
                                                simpleQuery: n
                                            }), !(y.excludedMembers.length > 0)) {
                                            e.next = 18;
                                            break
                                        }
                                        return e.t0 = _, e.next = 16, o.f.getManyUsersInfo({
                                            userIds: y.excludedMembers,
                                            searchOnlyDomain: !1
                                        }).then((function(e) {
                                            return e.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    type: "USER"
                                                })
                                            }))
                                        }));
                                    case 16:
                                        e.t1 = e.sent, (0, e.t0)(e.t1);
                                    case 18:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        }))).then((function() {
                            b(!0)
                        }))
                    }), [i]);
                    var M = function() {
                            return jn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!(!(null == i ? void 0 : i.query) && !(null == i ? void 0 : i.simpleQuery)) || !T) {
                                                e.next = 4;
                                                break
                                            }
                                            return m(), e.abrupt("return");
                                        case 4:
                                            if (!I) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.next = 7, Object(s.a)((function(e, t) {
                                                return {
                                                    title: d("dynamic.membershiprule.setting.close.alert.title"),
                                                    description: d("dynamic.membershiprule.setting.close.alert.desc"),
                                                    onConfirm: e,
                                                    onCancel: t,
                                                    confirmLabel: d("common.yes"),
                                                    cancelLabel: d("common.no")
                                                }
                                            }));
                                        case 7:
                                            (null == i ? void 0 : i.query) || (null == i ? void 0 : i.simpleQuery) ? m(i): m();
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        D = function(e) {
                            return function() {
                                return jn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var n, a, r, l, c, i, u, m, f, p, b, g, v;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (I || !y.query) {
                                                    t.next = 7;
                                                    break
                                                }
                                                if (y.queryError || (null === (n = y.simpleQuery) || void 0 === n ? void 0 : n.error) || (null === (a = y.simpleQuery) || void 0 === a ? void 0 : a.conditionGroups.some((function(e) {
                                                        return e.conditions.map((function(e) {
                                                            return Object.assign(Object.assign({}, e), {
                                                                error: void 0
                                                            })
                                                        })).some((function(e) {
                                                            return e.error
                                                        }))
                                                    })))) {
                                                    t.next = 7;
                                                    break
                                                }
                                                return l = Object.assign(Object.assign({}, y), {
                                                    type: e
                                                }), O(l), x(l), t.abrupt("return");
                                            case 7:
                                                if (c = {}, "query" !== e) {
                                                    t.next = 28;
                                                    break
                                                }
                                                if (i = y.simpleQuery, u = "", !i) {
                                                    t.next = 28;
                                                    break
                                                }
                                                if (1 !== (m = i.conditionGroups).length || 1 !== m[0].conditions.length || void 0 !== m[0].conditions[0].property) {
                                                    t.next = 17;
                                                    break
                                                }
                                                u = "", t.next = 27;
                                                break;
                                            case 17:
                                                return f = mn(i), t.next = 20, o.f.getQuery(f).catch((function() {
                                                    return {
                                                        isError: !0,
                                                        simpleQuery: f,
                                                        query: ""
                                                    }
                                                }));
                                            case 20:
                                                if (!(p = t.sent).isError) {
                                                    t.next = 26;
                                                    break
                                                }
                                                return t.next = 24, Object(s.a)((function(e, t) {
                                                    return {
                                                        title: d("dynamic.membershiprule.simple.setting.error.alert.title"),
                                                        description: d("dynamic.membershiprule.simple.setting.error.alert.desc"),
                                                        cancelLabel: d("dynamic.membershiprule.simple.setting.error.alert.btn1"),
                                                        confirmLabel: d("dynamic.membershiprule.simple.setting.error.alert.btn2"),
                                                        onCancel: e,
                                                        onConfirm: function() {
                                                            t()
                                                        }
                                                    }
                                                }));
                                            case 24:
                                                t.next = 27;
                                                break;
                                            case 26:
                                                u = null !== (r = p.query) && void 0 !== r ? r : "";
                                            case 27:
                                                c = {
                                                    query: u
                                                };
                                            case 28:
                                                if ("simple" !== e) {
                                                    t.next = 44;
                                                    break
                                                }
                                                if (b = y.query, g = rn.simpleQuery, !b) {
                                                    t.next = 43;
                                                    break
                                                }
                                                return t.next = 34, o.f.getSimpleQuery(b).catch((function() {
                                                    return {
                                                        isError: !0,
                                                        position: void 0,
                                                        type: void 0,
                                                        message: void 0,
                                                        simpleQuery: void 0
                                                    }
                                                }));
                                            case 34:
                                                if (!(v = t.sent).isError) {
                                                    t.next = 40;
                                                    break
                                                }
                                                return t.next = 38, Object(s.a)((function(e, t) {
                                                    return {
                                                        title: d("dynamic.membershiprule.query.setting.error.alert.title"),
                                                        description: d("dynamic.membershiprule.query.setting.error.alert.desc"),
                                                        cancelLabel: d("dynamic.membershiprule.query.setting.error.alert.btn1"),
                                                        confirmLabel: d("dynamic.membershiprule.query.setting.error.alert.btn2"),
                                                        onCancel: e,
                                                        onConfirm: function() {
                                                            h({
                                                                queryError: fn(b, v)
                                                            }), t()
                                                        }
                                                    }
                                                }));
                                            case 38:
                                                t.next = 43;
                                                break;
                                            case 40:
                                                if (v.simpleQuery) {
                                                    t.next = 42;
                                                    break
                                                }
                                                return t.abrupt("return");
                                            case 42:
                                                g = sn(v.simpleQuery);
                                            case 43:
                                                c = {
                                                    simpleQuery: g,
                                                    queryError: void 0
                                                };
                                            case 44:
                                                h(Object.assign({
                                                    type: e
                                                }, c)), x(Object.assign({
                                                    type: e
                                                }, c));
                                            case 46:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }
                        },
                        G = Object(a.useCallback)((function(e) {
                            var t = Array.isArray(e) ? e : [e];
                            t.some((function(e) {
                                return null == j ? void 0 : j.find((function(t) {
                                    return t.id === e.id
                                }))
                            })) ? Object(s.c)({
                                title: d("grp.mmbr.member.alreadyExist"),
                                onConfirm: s.c.close
                            }) : _((function(e) {
                                return e.concat(t)
                            }))
                        }), [j]),
                        L = Object(a.useCallback)((function(e) {
                            _((function(t) {
                                return t.filter((function(t) {
                                    return !(t.id === e.id)
                                }))
                            }))
                        }), []);
                    return p ? r.a.createElement(w.a, null, r.a.createElement(S.a, {
                        className: v()("ly_common ly_page ly_fadein ly_member_add ly_membership_rule")
                    }, r.a.createElement("div", {
                        className: "tit_box"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, d("dynamic.membershiprule.setting.add.title"))), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn aside_btn point",
                        onClick: function() {
                            return jn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, gn(y);
                                        case 2:
                                            if (!(n = e.sent).hasError) {
                                                e.next = 8;
                                                break
                                            }
                                            return "query" === n.type && h({
                                                queryError: fn(null !== (t = y.query) && void 0 !== t ? t : "", n.queryErrorData)
                                            }), "simple" === n.type && h({
                                                simpleQuery: n.simpleQueryWithError
                                            }), Object(s.a)({
                                                title: d("dynamic.membershiprule.setting.alert.nrightcon")
                                            }), e.abrupt("return");
                                        case 8:
                                            U(!0);
                                        case 9:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: T
                    }, d("dynamic.membershiprule.setting.preview")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: M
                    }, d("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return jn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n, a, r, l, c, i, u, f, p, b;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return r = Object.assign(Object.assign({}, y), {
                                                excludedMembers: null !== (t = null == j ? void 0 : j.map((function(e) {
                                                    return e.id
                                                }))) && void 0 !== t ? t : []
                                            }), e.next = 3, gn(r);
                                        case 3:
                                            if ((l = e.sent).hasError) {
                                                e.next = 15;
                                                break
                                            }
                                            if (c = l.createdPayload, null === (n = c.simpleQuery) || void 0 === n) {
                                                e.next = 10;
                                                break
                                            }
                                            e.next = 13;
                                            break;
                                        case 10:
                                            return e.next = 12, o.f.getSimpleQuery(null !== (a = y.query) && void 0 !== a ? a : "").then((function(e) {
                                                return e.simpleQuery
                                            }));
                                        case 12:
                                            c.simpleQuery = e.sent;
                                        case 13:
                                            return m(c), e.abrupt("return");
                                        case 15:
                                            if ("query" !== l.type) {
                                                e.next = 24;
                                                break
                                            }
                                            if ("EXCEED_GROUP_COUNT" !== l.queryErrorData.type) {
                                                e.next = 22;
                                                break
                                            }
                                            return i = bn(l.queryErrorData.type), e.next = 20, Object(s.a)((function(e) {
                                                return {
                                                    title: i.title,
                                                    description: i.description,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 20:
                                            return m(), e.abrupt("return");
                                        case 22:
                                            return e.next = 24, Object(s.a)((function(e, t) {
                                                var n, a;
                                                return {
                                                    title: (null !== (a = null === (n = r.query) || void 0 === n ? void 0 : n.length) && void 0 !== a ? a : 0) > 0 ? d("dynamic.membershiprule.setting.alert.nrightcon") : d("dynamic.condition.enter.error"),
                                                    onConfirm: function() {
                                                        var e;
                                                        h({
                                                            queryError: fn(null !== (e = y.query) && void 0 !== e ? e : "", l.queryErrorData)
                                                        }), t()
                                                    }
                                                }
                                            }));
                                        case 24:
                                            if ("simple" !== l.type) {
                                                e.next = 44;
                                                break
                                            }
                                            if ("EXCEED_GROUP_COUNT" !== (u = l.simpleQueryWithError.error)) {
                                                e.next = 32;
                                                break
                                            }
                                            return f = bn(u), e.next = 30, Object(s.a)((function(e) {
                                                return {
                                                    title: f.title,
                                                    description: f.description,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 30:
                                            return m(), e.abrupt("return");
                                        case 32:
                                            if (h({
                                                    simpleQuery: l.simpleQueryWithError
                                                }), "BLANK" !== u) {
                                                e.next = 40;
                                                break
                                            }
                                            if (1 !== (p = l.simpleQueryWithError.conditionGroups).length || 1 !== p[0].conditions.length || void 0 !== p[0].conditions[0].property) {
                                                e.next = 38;
                                                break
                                            }
                                            return Object(s.a)({
                                                title: d("dynamic.membershiprule.setting.close.alert")
                                            }), e.abrupt("return");
                                        case 38:
                                            return Object(s.a)({
                                                title: d("dynamic.membershiprule.setting.alert.nrightcon")
                                            }), e.abrupt("return");
                                        case 40:
                                            return b = bn(u), e.next = 43, Object(s.a)((function(e) {
                                                return {
                                                    title: b.title,
                                                    description: b.description,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 43:
                                            "NOT_SUPPORTED" === u && m();
                                        case 44:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, d("common.confirm"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "fm_members"
                    }, r.a.createElement("div", {
                        className: "field"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, d("dynamic.membershiprule.setting.enter.condition")), r.a.createElement("div", {
                        className: "box fm_condition srch_member"
                    }, r.a.createElement("div", {
                        className: "chk_type"
                    }, r.a.createElement("span", null, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "simple",
                        name: "queryType",
                        checked: "simple" === y.type,
                        onChange: D("simple")
                    }), r.a.createElement("label", {
                        htmlFor: "simple"
                    }, d("dynamic.membershiprule.setting.simple"))), r.a.createElement("span", null, r.a.createElement("input", {
                        type: "radio",
                        className: "lw_radio",
                        id: "query",
                        name: "queryType",
                        checked: "query" === y.type,
                        onChange: D("query")
                    }), r.a.createElement("label", {
                        htmlFor: "query"
                    }, d("dynamic.membershiprule.setting.query")))), "simple" === y.type && y.simpleQuery && r.a.createElement(At, null, y.simpleQuery.conditionGroups.length > 1 && r.a.createElement("div", {
                        className: "condition_text"
                    }, r.a.createElement(E.a, {
                        i18nKey: "dynamic.logical.operator.conditiongroup",
                        components: [r.a.createElement(Rt, {
                            id: "simpleQuery_connection",
                            options: [{
                                value: "AND"
                            }, {
                                value: "OR"
                            }],
                            value: null !== (t = y.simpleQuery.connection) && void 0 !== t ? t : "AND",
                            onChange: function(e) {
                                var t, n;
                                h({
                                    simpleQuery: Object.assign(Object.assign({}, y.simpleQuery), {
                                        conditionGroups: null !== (n = null === (t = y.simpleQuery) || void 0 === t ? void 0 : t.conditionGroups) && void 0 !== n ? n : [],
                                        connection: e
                                    })
                                })
                            }
                        })]
                    })), y.simpleQuery.conditionGroups.map((function(e, t) {
                        var n, a;
                        return r.a.createElement(ln, {
                            data: e,
                            key: null !== (n = e.id) && void 0 !== n ? n : "conditionGroup-temp-".concat(t),
                            onChange: function(e) {
                                if (y.simpleQuery) {
                                    var n = y.simpleQuery.conditionGroups.map((function(n, a) {
                                        return a === t ? e : n
                                    }));
                                    n.reduce((function(e, t) {
                                        return e + t.conditions.length
                                    }), 0) > 10 ? Object(s.a)({
                                        title: d("dynamic.membershiprule.setting.alert.maxcon", {
                                            N: 10
                                        })
                                    }) : h({
                                        simpleQuery: Object.assign(Object.assign({}, y.simpleQuery), {
                                            conditionGroups: n
                                        })
                                    })
                                }
                            },
                            onDelete: (a = t, function() {
                                if (y.simpleQuery)
                                    if (1 !== y.simpleQuery.conditionGroups.length) {
                                        var e = y.simpleQuery.conditionGroups.filter((function(e, t) {
                                            return t !== a
                                        }));
                                        h({
                                            simpleQuery: Object.assign(Object.assign({}, y.simpleQuery), {
                                                conditionGroups: e,
                                                connection: 1 === e.length ? void 0 : y.simpleQuery.connection
                                            })
                                        })
                                    } else Object(s.a)({
                                        title: d("dynamic.membershiprule.setting.alert.rule.group")
                                    })
                            })
                        })
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_add_group",
                        onClick: function() {
                            var e;
                            if (y.simpleQuery)
                                if (y.simpleQuery.conditionGroups.reduce((function(e, t) {
                                        return e + t.conditions.length
                                    }), 0) >= 10) Object(s.a)({
                                    title: d("dynamic.membershiprule.setting.alert.maxcon", {
                                        N: 10
                                    })
                                });
                                else {
                                    var t = y.simpleQuery.conditionGroups.concat([Object.assign(Object.assign({}, rn.simpleQuery.conditionGroups[0]), {
                                        id: "conditionGroup-new-".concat(Object(Ue.a)())
                                    })]);
                                    h({
                                        simpleQuery: Object.assign(Object.assign({}, y.simpleQuery), {
                                            conditionGroups: t,
                                            connection: null !== (e = y.simpleQuery.connection) && void 0 !== e ? e : "AND"
                                        })
                                    })
                                }
                        }
                    }, d("dynamic.conditiongroup.add"))), "query" === y.type && void 0 !== y.query && r.a.createElement(r.a.Fragment, null, r.a.createElement("textarea", {
                        placeholder: d("dynamic.membershiprule.setting.query.txtfield"),
                        className: v()({
                            invalid: y.queryError
                        }),
                        cols: 60,
                        rows: 6,
                        maxLength: 5e3,
                        value: y.query,
                        onChange: function(e) {
                            return h({
                                query: e.target.value
                            })
                        },
                        onBlur: function() {
                            return jn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (y.queryError) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            return e.next = 4, gn(y);
                                        case 4:
                                            if ("query" === (n = e.sent).type) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 7:
                                            h({
                                                queryError: n.hasError ? fn(null !== (t = y.query) && void 0 !== t ? t : "", n.queryErrorData) : void 0
                                            });
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }), null === (n = y.queryError) || void 0 === n ? void 0 : n.map((function(e) {
                        return r.a.createElement("p", {
                            className: "msg"
                        }, e)
                    })), r.a.createElement(Te.a, {
                        className: "link",
                        href: "".concat(u.a.GUIDE_DOCS_URL, "/adm-mbr-grp-qry-gd")
                    }, d("dynamic.membershiprule.setting.query.guide"))))), r.a.createElement("div", {
                        className: "field"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, d("dynamic.membershiprule.setting.except")), r.a.createElement(xt, {
                        domId: "excluded_member_input",
                        addList: G,
                        deleteList: L,
                        modifyList: _,
                        list: j,
                        title: d("dynamic.membershiprule.setting.select.except"),
                        params: {
                            searchInTenant: !0,
                            kinds: ["DOMAIN_USER"],
                            excludeStatues: ["RESIGN", "AWAITING"]
                        },
                        emptyLabel: d("dynamic.membershiprule.setting.except.txtfield"),
                        renderTotal: function(e) {
                            var t, n;
                            return e > 1 ? r.a.createElement("p", {
                                className: "acption ft",
                                dangerouslySetInnerHTML: {
                                    __html: d("org.restoreorgdata.step2.grp.master.total", {
                                        masterName: "<strong>".concat(null === (t = j[0]) || void 0 === t ? void 0 : t.name, "</strong>"),
                                        N: "<strong>".concat(e - 1, "</strong>"),
                                        interpolation: {
                                            escapeValue: !1
                                        }
                                    })
                                }
                            }) : r.a.createElement("strong", null, null === (n = j[0]) || void 0 === n ? void 0 : n.name)
                        }
                    })))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: M
                    }, d("common.close")), R && r.a.createElement(hn, {
                        data: Object.assign(Object.assign({}, y), {
                            excludedMembers: null !== (c = null == j ? void 0 : j.map((function(e) {
                                return e.id
                            }))) && void 0 !== c ? c : []
                        }),
                        onClose: function() {
                            return U(!1)
                        },
                        isQueryUpdated: !0
                    }))) : null
                };

            function kn(e) {
                var t = e.children,
                    n = Object(l.a)().t;
                return r.a.createElement("p", {
                    className: "txt"
                }, r.a.createElement("span", null, r.a.createElement("em", {
                    className: "emp"
                }, n("org.noti.requireditem.lbl")), t))
            }

            function Cn(e, t, n, a, r, l, c) {
                try {
                    var o = e[l](c),
                        i = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function xn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Sn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Sn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Sn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            kn.propTypes = {
                children: J.a.node.isRequired
            };
            var wn = {
                display: "none"
            };

            function In(e) {
                var t = e.name,
                    n = e.description,
                    c = e.photoExistence,
                    o = e.photoUrl,
                    i = e.disabled,
                    u = e.onChange,
                    m = e.fileRef,
                    d = Object(l.a)().t,
                    f = xn(Object(a.useState)(!1), 2),
                    p = f[0],
                    b = f[1],
                    g = Object(a.useRef)(),
                    v = xn(Object(a.useState)(c), 2),
                    y = v[0],
                    E = v[1],
                    h = xn(Object(a.useState)(n), 2),
                    O = h[0],
                    N = h[1],
                    j = xn(Object(a.useState)(t), 2),
                    _ = j[0],
                    k = j[1],
                    C = xn(Object(a.useState)(o), 2),
                    x = C[0],
                    S = C[1],
                    w = Object(a.useCallback)((function(e) {
                        var t = e.target.value;
                        t.length > 300 ? N(t.toString().substring(0, 300)) : N(t)
                    }), []),
                    I = Object(a.useCallback)((function(e) {
                        var t = e.target.value;
                        t.length > 100 ? k(t.toString().substring(0, 100)) : k(t)
                    }), []),
                    A = Object(te.c)(),
                    R = xn(Object(a.useState)(""), 2),
                    U = R[0],
                    T = R[1],
                    M = Object(a.useCallback)((function() {
                        var e = _.trim();
                        if (k(e), t !== e) return A({
                            url: "/contact/adminapi/v1/groups/validations/name",
                            method: "post",
                            data: {
                                value: e
                            }
                        }).then((function() {
                            T("")
                        })).catch((function(e) {
                            409 === e.response.status && T(G.a.t("grp.add.error.name_exist"))
                        }))
                    }), [_]),
                    D = Object(a.useCallback)((function() {
                        N(O.trim())
                    }), [O]),
                    L = Object(a.useCallback)((function() {
                        g.current.value = null, g.current.click()
                    }), []),
                    P = function() {
                        Object(s.c)({
                            title: d("mmbr.dash.alert.cantupload.tit"),
                            description: d("mmbr.dash.alert.cantupload.size", {
                                maxFileSize: "10MB"
                            }),
                            onConfirm: s.c.close
                        })
                    },
                    F = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e() {
                            var t, n, a, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!((t = g.current.files[0]) > 10485760)) {
                                            e.next = 5;
                                            break
                                        }
                                        return P(), b(!1), e.abrupt("return");
                                    case 5:
                                        return e.next = 7, Object(ce.b)(t);
                                    case 7:
                                        n = e.sent, a = n.byte, r = n.localUrl, a > 10485760 ? P() : (S(r), E(!0)), b(!1);
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(a, r) {
                                var l = e.apply(t, n);

                                function c(e) {
                                    Cn(l, a, r, c, o, "next", e)
                                }

                                function o(e) {
                                    Cn(l, a, r, c, o, "throw", e)
                                }
                                c(void 0)
                            }))
                        });
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }(),
                    q = Object(a.useCallback)((function(e) {
                        e.preventDefault(), y ? b((function(e) {
                            return !e
                        })) : L()
                    }), [y]);
                Object(a.useEffect)((function() {
                    m && (m.current = g.current), u({
                        name: _,
                        photoExistence: y,
                        description: O
                    })
                }), [_, O, y]);
                var K = Object(a.useRef)(),
                    Q = Object(a.useRef)(),
                    B = Object(a.useCallback)((function(e) {
                        var t, n, a = e.target;
                        null != Q && null !== (t = Q.current) && void 0 !== t && t.contains(a) || null != K && null !== (n = K.current) && void 0 !== n && n.contains(a) || b(!1)
                    }), []);
                return Object(a.useEffect)((function() {
                    return !i && document.body.addEventListener("click", B),
                        function() {
                            return !i && document.body.removeEventListener("click", B)
                        }
                })), r.a.createElement("div", {
                    className: "member"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: y ? x : ee.c,
                    alt: ""
                })), !i && r.a.createElement(r.a.Fragment, null, r.a.createElement("span", {
                    className: "f_pic"
                }, r.a.createElement("a", {
                    href: "#",
                    onClick: q,
                    ref: Q
                }, d("grp.edit.external.btn.regist"))), r.a.createElement("input", {
                    style: wn,
                    className: "blind",
                    type: "file",
                    name: "file",
                    ref: g,
                    onChange: F,
                    accept: "image/x-png, image/jpeg"
                })), !i && p && r.a.createElement("div", {
                    className: "ly_context",
                    ref: K
                }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("a", {
                    href: "#",
                    onClick: function(e) {
                        e.preventDefault(), L()
                    }
                }, d("common.change"))), r.a.createElement("li", null, r.a.createElement("a", {
                    href: "#",
                    onClick: function(e) {
                        e.preventDefault(), g.current.value = null, S(""), E(!1), b(!1)
                    }
                }, d("common.delete")))))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement(kn, null, d("grp.info.lbl.groupname")), r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: d("grp.info.lbl.groupname"),
                    value: _,
                    disabled: i,
                    onChange: I,
                    onBlur: M
                })), r.a.createElement("p", {
                    className: "msg_alert"
                }, r.a.createElement("em", null, U)), r.a.createElement("p", {
                    className: "txt"
                }, r.a.createElement("span", null, d("common.desc"))), r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: d("common.desc"),
                    value: O,
                    disabled: i,
                    onChange: w,
                    onBlur: D
                }))))
            }
            In.propTypes = {
                name: J.a.string,
                description: J.a.string,
                photoExistence: J.a.bool,
                photoUrl: J.a.string,
                disabled: J.a.bool,
                onChange: J.a.func.isRequired,
                fileRef: J.a.object
            }, In.defaultProps = {
                name: "",
                description: "",
                photoExistence: !1,
                disabled: !1,
                photoUrl: ee.c
            };
            var An = n(1708),
                Rn = n(2256),
                Un = n(2257),
                Tn = n(1709);

            function Mn(e) {
                return !(!e.endsWith(".") && !e.match(/\.{2,}/))
            }

            function Dn(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : P.a.noop,
                    n = Object(te.c)();
                return function(a, r) {
                    return n({
                        url: "/contact/adminapi/v1/groups/validations/email",
                        method: "post",
                        data: {
                            id: e,
                            value: a && r ? "".concat(a, "@").concat(r) : a
                        }
                    }).then((function() {
                        var e = !1;
                        return Mn(a) && (e = G.a.t("grp.edit.alert.mailinglist.iddot")), t(e), e
                    })).catch((function(e) {
                        var n = e.response,
                            r = n.status,
                            l = n.data,
                            c = "";
                        if (409 === r) t(G.a.t("grp.edit.alert.mailinglist.idinuse")), c = G.a.t("grp.edit.alert.mailinglist.idinuse");
                        else if (400 === r) {
                            switch (l.code) {
                                case "START_CHAR":
                                    c = a ? G.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule1") : G.a.t("grp.edit.alert.mailinglist.required");
                                    break;
                                case "SIZE":
                                case "INVALID":
                                    c = Mn(a) ? G.a.t("grp.edit.alert.mailinglist.iddot") : G.a.t("grp.edit.alert.mailinglist.idrule");
                                    break;
                                case "LOWERCASE":
                                    c = a.match(/^[a-z0-9!]/) ? G.a.t("grp.edit.alert.mailinglist.idcase") : G.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule1");
                                    break;
                                case "BLANK":
                                    c = G.a.t("grp.edit.alert.mailinglist.required");
                                    break;
                                default:
                                    c = G.a.t("grp.edit.alert.mailinglist.idrule")
                            }
                            t(c)
                        }
                        return c
                    }))
                }
            }

            function Gn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ln(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ln(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ln(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Pn = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Fn = u.a.GUIDE_DOCS_URL,
                qn = function(e) {
                    var t = e.isModify,
                        n = void 0 === t || t,
                        c = e.messageUse,
                        i = void 0 === c || c,
                        d = e.calendarUse,
                        f = void 0 === d || d,
                        p = e.taskUse,
                        b = void 0 === p || p,
                        g = e.folderUse,
                        h = void 0 === g || g,
                        O = e.mailUse,
                        N = void 0 === O || O,
                        _ = e.noteUse,
                        k = void 0 === _ || _,
                        C = e.isExternal,
                        x = void 0 !== C && C,
                        S = e.email,
                        w = void 0 === S ? "" : S,
                        I = e.onChange,
                        A = e.onChangeMessageUse,
                        R = e.onChangeValid,
                        U = e.onChangeMailUse,
                        T = void 0 === U ? P.a.noop : U,
                        M = e.disabledMailing,
                        D = void 0 !== M && M,
                        G = e.groupId,
                        L = e.messageUsage,
                        F = void 0 === L ? 0 : L,
                        q = e.calendarUsage,
                        K = void 0 === q ? 0 : q,
                        Q = e.taskUsage,
                        B = void 0 === Q ? 0 : Q,
                        V = e.folderUsage,
                        H = void 0 === V ? 0 : V,
                        W = e.noteUsage,
                        z = void 0 === W ? 0 : W,
                        $ = e.totalUsage,
                        X = void 0 === $ ? 0 : $,
                        Y = e.onServices,
                        J = void 0 === Y ? ["MESSAGE"] : Y,
                        Z = e.daysToCollaboSpaceExpiration,
                        ee = e.deletableServices,
                        ne = e.refetchUsage,
                        ae = Object(l.a)().t,
                        re = Object(te.c)(),
                        ce = Object(m.e)().data.services,
                        oe = Object(y.a)().isFreePlan,
                        ie = "".concat(Fn, "/adm-mbrgrp-ft"),
                        se = Gn(w.split("@"), 2),
                        ue = se[0],
                        me = se[1],
                        de = Gn(Object(a.useState)(ue), 2),
                        fe = de[0],
                        pe = de[1],
                        be = Gn(Object(a.useState)(""), 2),
                        ge = be[0],
                        ve = be[1],
                        ye = Gn(Object(a.useState)(ue), 2),
                        Ee = ye[0],
                        he = ye[1],
                        Oe = Gn(Object(a.useState)(me), 2),
                        Ne = Oe[0],
                        je = Oe[1],
                        _e = Gn(Object(a.useState)(), 2),
                        ke = _e[0],
                        Ce = _e[1];
                    Object(a.useEffect)((function() {
                        w || re.get("/contact/adminapi/v1/groups/new-email").then((function(e) {
                            var t = Gn(e.data.split("@"), 2),
                                n = t[0],
                                a = t[1];
                            pe(n), he(n), je(a)
                        })).catch((function(e) {
                            console.log(e)
                        }))
                    }), [w]);
                    var xe = Gn(Object(a.useState)(i), 2),
                        Se = xe[0],
                        we = xe[1],
                        Ie = Gn(Object(a.useState)(k), 2),
                        Ae = Ie[0],
                        Re = Ie[1],
                        Ue = Gn(Object(a.useState)(f), 2),
                        Me = Ue[0],
                        De = Ue[1],
                        Ge = Gn(Object(a.useState)(b), 2),
                        Le = Ge[0],
                        Pe = Ge[1],
                        Fe = Gn(Object(a.useState)(h), 2),
                        qe = Fe[0],
                        Ke = Fe[1],
                        Qe = Gn(Object(a.useState)(N), 2),
                        Be = Qe[0],
                        Ve = Qe[1],
                        He = Object(a.useCallback)((function() {
                            we(!1), Re(!1), De(!1), Pe(!1), Ke(!1)
                        }), []);
                    Object(a.useEffect)((function() {
                        A(Se)
                    }), [Se]);
                    var We = function(e) {
                            return Object(s.c)((function(t, n) {
                                return {
                                    type: "alert",
                                    title: r.a.createElement(E.a, {
                                        i18nKey: "grp.functionoff.exception.alert.title",
                                        values: {
                                            serviceName: e
                                        }
                                    }),
                                    description: r.a.createElement(r.a.Fragment, null, r.a.createElement(E.a, {
                                        i18nKey: "grp.functionoff.exception.alert.desc1",
                                        values: {
                                            serviceName: e
                                        }
                                    }), r.a.createElement("br", null), r.a.createElement(Te.a, {
                                        className: "link",
                                        href: "/service/message"
                                    }, ae("grp.functionoff.exception.alert.desc2"))),
                                    onConfirm: t,
                                    onCancel: n
                                }
                            }))
                        },
                        ze = function() {
                            he(""), ve("")
                        },
                        $e = Object(a.useRef)(null);
                    Object(a.useEffect)((function() {
                        var e = "";
                        Ee ? e = "".concat(Ee, "@").concat(Ne) : G || N || (e = "".concat(fe, "@").concat(Ne)), I({
                            messageUse: Se,
                            calendarUse: Me,
                            taskUse: Le,
                            folderUse: qe,
                            noteUse: Ae,
                            mailUse: Be,
                            email: e
                        }), R(ge)
                    }), [Se, Ae, Me, Le, qe, Be, Ne, ge, Ee]);
                    var Xe = Dn(G, ve),
                        Ye = Object(a.useCallback)((function() {
                            (G || fe !== Ee) && Xe(Ee, Ne)
                        }), [G, fe, Ee, Ne]);
                    return Object(a.useEffect)((function() {
                        ce.has("message") && (le.a.show(), o.f.getCollaboSpaceUsing().then((function(e) {
                            Ce(e), n || (Re(e.note), De(e.calendar), Ke(e.folder), Pe(e.task))
                        })).finally((function() {
                            le.a.hide()
                        })))
                    }), []), ce.has("message") ? r.a.createElement("div", {
                        className: "field"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, ae("message.general.msgfunction.lbl"), " ", r.a.createElement(j.c, null, r.a.createElement(j.c.Message, null, ae("mmbr.group.layer.tooltip")), r.a.createElement(Te.a, {
                        href: ie,
                        target: "_blank"
                    }, ae("domain.btn.seedetail"))), oe("groupEditLayer") && r.a.createElement(An.b, null)), r.a.createElement("div", {
                        className: v()("box", "fm_func", {
                            ui_freeplus: oe("groupEditLayer")
                        })
                    }, r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, ae("common.service.message"), "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(F)), " GB)", ke && !ke.message && r.a.createElement(Un.a, {
                        isUse: Se
                    })), r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "func_msg",
                        checked: Se,
                        onChange: function(e) {
                            return Pn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!(a = e.target.checked) || (null == ke ? void 0 : ke.message)) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 4, We(ae("common.service.message"));
                                        case 4:
                                            if (!n || a) {
                                                t.next = 10;
                                                break
                                            }
                                            return t.next = 7, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: ae("grp.alert.msgoff.tit"),
                                                    checks: r.a.createElement("p", null, r.a.createElement(E.a, {
                                                        i18nKey: "grp.alert.msgoff.desc"
                                                    })),
                                                    onCancel: t,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 7:
                                            He(), t.next = 11;
                                            break;
                                        case 10:
                                            a ? we(a) : He();
                                        case 11:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        disabled: oe("groupEditLayer")
                    }), r.a.createElement("label", {
                        htmlFor: "func_msg"
                    }, "toggle button")), r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, r.a.createElement("i", null, ae("org.restoreorgdata.subfunc.lbl")), ae("common.service.note"), "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(z)), " GB)", ke && !ke.note && r.a.createElement(Un.a, {
                        isUse: Ae
                    })), r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "func_note",
                        checked: Ae,
                        onChange: function(e) {
                            return Pn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!(a = e.target.checked) || (null == ke ? void 0 : ke.note)) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 4, We(ae("common.service.note"));
                                        case 4:
                                            if (a || !n) {
                                                t.next = 7;
                                                break
                                            }
                                            return t.next = 7, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: ae("grp.alert.noteoff.tit"),
                                                    checks: r.a.createElement("p", {
                                                        dangerouslySetInnerHTML: {
                                                            __html: ae("grp.alert.noteoff.desc")
                                                        }
                                                    }),
                                                    onCancel: t,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 7:
                                            Re(a), a && we(a);
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        disabled: oe("groupEditLayer")
                    }), r.a.createElement("label", {
                        htmlFor: "func_note"
                    }, "toggle button")), r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, r.a.createElement("i", null, ae("org.restoreorgdata.subfunc.lbl")), ae("org.orginfo.opn.cal"), "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(K)), " GB)", ke && !ke.calendar && r.a.createElement(Un.a, {
                        isUse: Me
                    })), r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "func_calendar",
                        checked: Me,
                        onChange: function(e) {
                            return Pn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!(a = e.target.checked) || (null == ke ? void 0 : ke.calendar)) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 4, We(ae("org.orginfo.opn.cal"));
                                        case 4:
                                            if (a || !n) {
                                                t.next = 7;
                                                break
                                            }
                                            return t.next = 7, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: ae("grp.alert.caloff.tit"),
                                                    checks: r.a.createElement("p", null, r.a.createElement(E.a, {
                                                        i18nKey: "grp.alert.caloff.desc"
                                                    })),
                                                    onCancel: t,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 7:
                                            De(a), a && we(a);
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        disabled: oe("groupEditLayer")
                    }), r.a.createElement("label", {
                        htmlFor: "func_calendar"
                    }, "toggle button")), !x && r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, r.a.createElement("i", null, ae("org.restoreorgdata.subfunc.lbl")), r.a.createElement(E.a, {
                        i18nKey: "org.restoreorgdata.subfunc.todo.lbl"
                    }), "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(B)), " GB)", ke && !ke.task && r.a.createElement(Un.a, {
                        isUse: Le
                    })), r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "func_task",
                        checked: Le,
                        onChange: function(e) {
                            var t = e.currentTarget;
                            return Pn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!(n = t.checked) || (null == ke ? void 0 : ke.task)) {
                                                e.next = 4;
                                                break
                                            }
                                            return e.next = 4, We(ae("org.restoreorgdata.subfunc.todo.lbl"));
                                        case 4:
                                            Pe(n), n && we(n);
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        disabled: oe("groupEditLayer")
                    }), r.a.createElement("label", {
                        htmlFor: "func_task"
                    }, "toggle button")), u.c && r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, r.a.createElement("i", null, ae("org.restoreorgdata.subfunc.lbl")), ae("org.orginfo.opn.drive"), "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(H)), " GB)", ke && !ke.folder && r.a.createElement(Un.a, {
                        isUse: qe
                    })), r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "func_folder",
                        checked: qe,
                        onChange: function(e) {
                            return Pn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!(a = e.target.checked) || (null == ke ? void 0 : ke.folder)) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 4, We(ae("org.orginfo.opn.drive"));
                                        case 4:
                                            if (a || !n) {
                                                t.next = 7;
                                                break
                                            }
                                            return t.next = 7, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: ae("grp.alert.driveoff.tit"),
                                                    checks: r.a.createElement("p", null, r.a.createElement(E.a, {
                                                        i18nKey: "grp.alert.driveoff.desc"
                                                    })),
                                                    onCancel: t,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 7:
                                            Ke(a), a && we(a);
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        disabled: oe("groupEditLayer")
                    }), r.a.createElement("label", {
                        htmlFor: "func_folder"
                    }, "toggle button"))), r.a.createElement("div", {
                        className: "subtotal"
                    }, r.a.createElement("span", {
                        className: "total",
                        dangerouslySetInnerHTML: {
                            __html: "".concat(ae("org.lbl.storage.inuse.total", {
                                N: '<em class="cnt">'.concat(Object(Tn.e)(X), "</em>")
                            })).concat(void 0 !== Z ? ' <span class="red">('.concat(ae("common.delete.after.days", {
                                N: Z
                            }), ")</span>") : "")
                        }
                    }), r.a.createElement("span", {
                        className: "action"
                    }, r.a.createElement("button", {
                        type: "button",
                        disabled: !G,
                        onClick: function() {
                            Rn.a.open({
                                note: {
                                    usage: z,
                                    isCollaboSpace: J.includes("NOTE"),
                                    deletable: ee.includes("NOTE")
                                },
                                folder: {
                                    usage: H,
                                    isCollaboSpace: J.includes("FOLDER"),
                                    deletable: ee.includes("FOLDER")
                                },
                                calendar: {
                                    usage: K,
                                    isCollaboSpace: J.includes("CALENDAR"),
                                    deletable: ee.includes("CALENDAR")
                                },
                                onClickDelete: function(e) {
                                    o.f.deleteGroupCollaboSapces({
                                        id: G,
                                        service: [e]
                                    })
                                },
                                onClickClose: function() {
                                    Rn.a.close(), ne()
                                }
                            })
                        }
                    }, r.a.createElement(E.a, {
                        i18nKey: "common.deldata.btn"
                    })))), !x && ce.has("mail") && r.a.createElement("div", {
                        className: v()("box", "fm_func", {
                            ui_freeplus: oe("groupEditLayer")
                        })
                    }, r.a.createElement("div", {
                        className: v()("func", {
                            disabled: oe("groupEditLayer") || D
                        })
                    }, r.a.createElement("span", {
                        className: "label"
                    }, ae("org.mailinglist.lbl")), r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "func_mail",
                        checked: Be,
                        onChange: function(e) {
                            return Pn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if ((a = e.target.checked) || !n) {
                                                t.next = 9;
                                                break
                                            }
                                            return t.next = 4, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: ae("grp.alert.mailinglistoff.tit"),
                                                    checks: r.a.createElement("p", null, r.a.createElement(E.a, {
                                                        i18nKey: "grp.alert.mailinglistoff.desc"
                                                    })),
                                                    onCancel: t,
                                                    onConfirm: e
                                                }
                                            }));
                                        case 4:
                                            Ve(!1), ze(), T(!1), t.next = 12;
                                            break;
                                        case 9:
                                            Ve(a), a || ze(), T(a);
                                        case 12:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        disabled: oe("groupEditLayer") || D
                    }), r.a.createElement("label", {
                        htmlFor: "func_mail"
                    }, "toggle button")), Be && r.a.createElement("div", {
                        className: "func has_depth"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, r.a.createElement("i", null, ae("org.restoreorgdata.subfunc.lbl"))), r.a.createElement("input", {
                        type: "text",
                        className: "lw_input w_limit",
                        placeholder: "ID",
                        value: Ee,
                        onBlur: Ye,
                        onChange: function(e) {
                            var t, n, a = null === (n = null === (t = null == e ? void 0 : e.target) || void 0 === t ? void 0 : t.value) || void 0 === n ? void 0 : n.trim(),
                                r = Ne.length;
                            a = r <= 26 ? a.substring(0, 64) : a.substring(0, 89 - r), he(a)
                        },
                        disabled: D,
                        ref: $e
                    }), r.a.createElement("strong", {
                        className: "domain"
                    }, "@", Ne), ge && r.a.createElement("p", {
                        className: "msg_alert"
                    }, r.a.createElement("em", null, ge))))) : null
                },
                Kn = n(1949),
                Qn = n(1700);

            function Bn(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Vn(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Vn(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Vn(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Hn = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Wn = function(e) {
                    var t, n = e.groupId,
                        c = e.data,
                        i = e.isDataChanged,
                        u = e.onChangeUseDynamicMembership,
                        m = e.onClickOpenDynamicMembershipLayer,
                        d = e.disabled,
                        f = Object(l.a)().t,
                        p = Bn(Object(a.useState)(!1), 2),
                        b = p[0],
                        g = p[1],
                        v = !!n,
                        y = Object(Me.c)((function() {
                            return Hn(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, a, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (t = {
                                                    totalCount: 0,
                                                    limitExceededMember: void 0,
                                                    limitExceededMemberCount: 0
                                                }, c && 0 !== Object.keys(c).length) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.abrupt("return", t);
                                        case 3:
                                            if (i || n) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.abrupt("return", t);
                                        case 5:
                                            return e.prev = 5, a = i ? function(e, t) {
                                                return o.f.getMembersByQuery(e, t)
                                            } : function(e, t) {
                                                return o.f.getDynamicMembershipMembers(t)
                                            }, e.next = 9, a(c, {
                                                count: 1,
                                                groupId: n
                                            });
                                        case 9:
                                            return r = e.sent, e.abrupt("return", {
                                                totalCount: r.totalCount,
                                                limitExceededMember: r.limitExceededMember,
                                                limitExceededMemberCount: r.limitExceededMemberCount
                                            });
                                        case 13:
                                            return e.prev = 13, e.t0 = e.catch(5), e.abrupt("return", t);
                                        case 16:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [5, 13]
                                ])
                            })))
                        }), [c, i]);
                    return r.a.createElement("div", {
                        className: "box fm_func"
                    }, r.a.createElement("div", {
                        className: "func"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, f(v ? "dynamic.membershiprule.using" : "dynamic.membershiprule.setting")), !v && r.a.createElement(r.a.Fragment, null, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "use_dynamic_membership",
                        checked: !!c,
                        onChange: function(e) {
                            return Hn(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e.target.checked) {
                                                t.next = 14;
                                                break
                                            }
                                            return t.next = 4, o.f.getDynamicMembershipGroupCount();
                                        case 4:
                                            if (n = t.sent, !n.exceeded) {
                                                t.next = 10;
                                                break
                                            }
                                            return t.next = 9, Object(s.a)((function(e) {
                                                return {
                                                    title: f("dynamic.membershiprule.cntuse.title"),
                                                    description: f("dynamic.membershiprule.setting.alert.max.std.plus.desc"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 9:
                                            return t.abrupt("return");
                                        case 10:
                                            return t.next = 12, Object(s.a)((function(e, t) {
                                                return {
                                                    title: f("dynamic.membershiprule.setting.off.alert.title"),
                                                    checks: [f("dynamic.membershiprule.setting.off.alert.desc1"), f("dynamic.membershiprule.setting.off.alert.desc2")],
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 12:
                                            return u(!0), t.abrupt("return");
                                        case 14:
                                            return t.next = 16, Object(s.a)((function(e, t) {
                                                return {
                                                    title: f("dynamic.membershiprule.setting.on.alert.title"),
                                                    checks: f("dynamic.membershiprule.setting.on.alert.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 16:
                                            u(!1);
                                        case 17:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "use_dynamic_membership"
                    }, "toggle button")), r.a.createElement("p", {
                        className: "desc"
                    }, f("dynamic.membershiprule.using.desc"))), !!c && r.a.createElement("div", {
                        className: "func has_depth"
                    }, r.a.createElement("span", {
                        className: "label"
                    }, r.a.createElement("i", null, f("org.restoreorgdata.subfunc.lbl")), r.a.createElement(E.a, {
                        i18nKey: "dynamic.membershiprule.count.member",
                        components: [r.a.createElement("span", {
                            key: "0",
                            className: "point"
                        })],
                        values: {
                            N: null !== (t = null == y ? void 0 : y.totalCount) && void 0 !== t ? t : "-"
                        }
                    }), " ", !(!(null == y ? void 0 : y.totalCount) && !(null == y ? void 0 : y.limitExceededMemberCount)) && r.a.createElement("a", {
                        href: "#",
                        className: "link",
                        onClick: function(e) {
                            e.preventDefault(), g(!0)
                        }
                    }, f("dynamic.membershiprule.view.member")), 0 === (null == y ? void 0 : y.totalCount) && r.a.createElement("span", {
                        className: "desc"
                    }, f("dynamic.membershiprule.no.member"))), r.a.createElement("button", {
                        type: "button",
                        className: "lwds_button",
                        disabled: d,
                        onClick: m
                    }, f("common.modify"))), b && r.a.createElement(hn, {
                        groupId: n,
                        data: un(c),
                        isQueryUpdated: i || !n,
                        onClose: function() {
                            return g(!1)
                        }
                    }))
                };

            function zn(e) {
                return (zn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function $n() {
                return ($n = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Xn(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function Yn(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Xn(Object(n), !0).forEach((function(t) {
                        Jn(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Xn(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Jn(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != zn(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != zn(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == zn(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Zn(e, t, n, a, r, l, c) {
                try {
                    var o = e[l](c),
                        i = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function ea(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var l = e.apply(t, n);

                        function c(e) {
                            Zn(l, a, r, c, o, "next", e)
                        }

                        function o(e) {
                            Zn(l, a, r, c, o, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function ta(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return na(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? na(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function na(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var aa = {
                    worksAtType: "worksat",
                    searchInTenant: !0,
                    excludeAdditionalUser: !0,
                    kinds: ["DOMAIN_USER"]
                },
                ra = {
                    searchInTenant: !0,
                    kinds: ["DOMAIN_USER"],
                    excludeStatues: ["RESIGN", "AWAITING"],
                    excludeDynamicGroup: !0
                },
                la = {
                    searchInTenant: !0,
                    kinds: ["DOMAIN_USER", "DOMAIN_ORGUNIT", "DOMAIN_GROUPS"],
                    excludeStatues: ["RESIGN", "AWAITING"],
                    excludeDynamicGroup: !0
                };

            function ca(e, t) {
                var n = t.id,
                    a = t.domainId;
                e.set("".concat(n, "-").concat(a), !0)
            }

            function oa(e, t) {
                var n = t.id,
                    a = t.domainId;
                e.set("".concat(n, "-").concat(a), !1)
            }

            function ia(e, t) {
                return (Array.isArray(t) ? t : [t]).filter((function(t) {
                    return ! function(e, t) {
                        var n = t.id,
                            a = t.domainId;
                        return e.get("".concat(n, "-").concat(a))
                    }(e, t)
                }))
            }

            function sa(e, t) {
                return t ? e.concat(t) : e
            }

            function ua(e) {
                var t = e.id,
                    n = e.domainId;
                return function(e) {
                    return e.filter((function(e) {
                        return !(e.id === t && e.domainId === n)
                    }))
                }
            }
            var ma = function() {
                return r.a.createElement("p", {
                    dangerouslySetInnerHTML: {
                        __html: G.a.t("grp.edit.external.tooltip")
                    }
                })
            };

            function da(e) {
                var t = e.masters,
                    n = e.users,
                    c = e.onChange,
                    i = e.onChangeGroupData,
                    d = e.useMessageHistory,
                    f = e.disabled,
                    p = e.isExternal,
                    b = e.groupId,
                    g = e.onChangeUseDynamicMembership,
                    v = e.onClickOpenDynamicMembershipLayer,
                    y = e.dynamicMembership,
                    E = e.dynamicMembershipChanged,
                    h = Object(l.a)().t,
                    O = ta(Object(a.useState)(n), 2),
                    N = O[0],
                    j = O[1],
                    _ = ta(Object(a.useState)(t), 2),
                    k = _[0],
                    C = _[1],
                    x = Object(m.e)().data,
                    S = x.region,
                    w = x.gsaasProducts,
                    I = bt().data,
                    A = !!b,
                    R = (u.e || u.g || "kr" === S && w.isPaid) && !(null != I && I.groupSync),
                    U = !p && (!A && R || !!y),
                    T = (null == y ? void 0 : y.query) || (null == y ? void 0 : y.simpleQuery),
                    M = Object(a.useRef)(new Map),
                    D = Object(a.useRef)(new Map);
                Object(a.useEffect)((function() {
                    n.forEach((function(e) {
                        return ca(D.current, e)
                    })), t.forEach((function(e) {
                        return ca(M.current, e)
                    }))
                }), [t, n]);
                var G = p ? aa : {},
                    L = Object(a.useCallback)((function(e) {
                        return ia(D.current, e)
                    }), []),
                    P = Object(a.useCallback)((function(e) {
                        e.forEach((function(e) {
                            ca(D.current, e)
                        }))
                    }), []),
                    F = Object(a.useCallback)((function(e) {
                        j(sa(N, e)), P(e)
                    }), [N, P]),
                    q = Object(a.useCallback)((function(e) {
                        var t = L(e);
                        t.length && F(t)
                    }), [L, F]),
                    K = Object(a.useCallback)((function(e) {
                        return ia(M.current, e)
                    }), []),
                    Q = Object(a.useCallback)((function(e) {
                        e.forEach((function(e) {
                            ca(M.current, e)
                        }))
                    }), []),
                    B = Object(a.useCallback)((function(e) {
                        C(sa(k, e)), Q(e)
                    }), [k, Q]),
                    V = Object(a.useCallback)((function(e) {
                        M.current.clear(), Q(e), C(e), q(e)
                    }), [Q, q]),
                    H = Object(a.useCallback)(function() {
                        var e = ea(regeneratorRuntime.mark((function e(t) {
                            var n, a, r;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return Array.isArray(t) || (t = [t]), e.next = 3, o.f.getPrimaryMemberInfo(t.map((function(e) {
                                            return e.id
                                        })));
                                    case 3:
                                        if (n = e.sent, t = t.map((function(e, t) {
                                                return Yn(Yn({}, e), n[t])
                                            })), a = K(t), r = L(t), a.length || r.length) {
                                            e.next = 10;
                                            break
                                        }
                                        return Object(s.c)({
                                            title: h("grp.mmbr.master.alreadyExist"),
                                            onConfirm: s.c.close
                                        }), e.abrupt("return");
                                    case 10:
                                        a.length && B(a), r.length && F(r);
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(), [k, N]),
                    W = Object(a.useCallback)((function(e) {
                        var t = ua(e);
                        C(t), oa(M.current, e)
                    }), []),
                    z = Object(a.useCallback)((function(e) {
                        D.current.clear(), P(e), j(e)
                    }), [P]),
                    $ = Object(a.useCallback)(function() {
                        var e = ea(regeneratorRuntime.mark((function e(t) {
                            var n, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return Array.isArray(t) || (t = [t]), e.next = 3, o.f.getPrimaryMemberInfo(t.map((function(e) {
                                            return e.id
                                        })));
                                    case 3:
                                        return n = e.sent, t = t.map((function(e, t) {
                                            return Yn(Yn({}, e), n[t])
                                        })), e.next = 7, L(t);
                                    case 7:
                                        (a = e.sent).length ? F(a) : Object(s.c)({
                                            title: h("grp.mmbr.member.alreadyExist"),
                                            onConfirm: s.c.close
                                        });
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }(), [F, L]),
                    X = Object(a.useCallback)((function(e) {
                        j(ua(e)), oa(D.current, e)
                    }), []),
                    Y = Object(a.useCallback)((function(e) {
                        i({
                            total: e
                        })
                    }), []);
                Object(a.useEffect)((function() {
                    c({
                        masters: k,
                        users: N
                    })
                }), [k, N]), Object(a.useEffect)((function() {
                    C(t), j(n)
                }), [n, t]);
                var J = Object(Qn.e)(),
                    Z = Object(Qn.e)();
                return Object(Kn.a)({
                    excludeStatues: ["RESIGN", "AWAITING"],
                    excludeDynamicGroup: !0
                }), r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement(xt, {
                    label: r.a.createElement(r.a.Fragment, null, h("grp.edit.lbl.master"), p && r.a.createElement(Qn.c, $n({}, J, {
                        desc: ma()
                    }))),
                    domId: "master_user_input",
                    isExternal: p,
                    addList: H,
                    deleteList: W,
                    modifyList: V,
                    list: k,
                    title: h("grp.selectmaster.lyrtit"),
                    disabled: f,
                    params: Object.assign({}, ra, G),
                    renderTotal: function(e) {
                        var t, n;
                        return e > 1 ? r.a.createElement("p", {
                            className: "acption ft",
                            dangerouslySetInnerHTML: {
                                __html: h("org.restoreorgdata.step2.grp.master.total", {
                                    masterName: "<strong>".concat(null === (n = k[0]) || void 0 === n ? void 0 : n.name, "</strong>"),
                                    N: "<strong>".concat(e - 1, "</strong>"),
                                    interpolation: {
                                        escapeValue: !1
                                    }
                                })
                            }
                        }) : r.a.createElement("strong", null, null === (t = k[0]) || void 0 === t ? void 0 : t.name)
                    }
                })), r.a.createElement("div", {
                    className: "field"
                }, r.a.createElement("i", {
                    className: "hd"
                }, h("grp.edit.lbl.mmbr"), p && r.a.createElement(Qn.c, $n({}, Z, {
                    desc: ma()
                }))), U && r.a.createElement(Wn, {
                    groupId: b,
                    data: y,
                    isDataChanged: E,
                    onChangeUseDynamicMembership: g,
                    onClickOpenDynamicMembershipLayer: v,
                    disabled: !R
                }), !T && r.a.createElement(xt, {
                    disabled: f,
                    isExternal: p,
                    domId: "user_input",
                    addList: $,
                    deleteList: X,
                    modifyList: z,
                    list: N,
                    title: h("grp.selectmmbr.lyrtit"),
                    onChangeTotal: Y,
                    params: Object.assign({}, p ? ra : la, G)
                }, d && !p && r.a.createElement("em", {
                    className: "msg_alert"
                }, "* ", h("grp.mmbr.message.history")))))
            }

            function fa(e, t) {
                return function() {
                    return Object(k.a)().then(t)
                }
            }

            function pa(e) {
                return (pa = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function ba(e, t, n, a, r, l, c) {
                try {
                    var o = e[l](c),
                        i = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(i) : Promise.resolve(i).then(a, r)
            }

            function ga(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(a, r) {
                        var l = e.apply(t, n);

                        function c(e) {
                            ba(l, a, r, c, o, "next", e)
                        }

                        function o(e) {
                            ba(l, a, r, c, o, "throw", e)
                        }
                        c(void 0)
                    }))
                }
            }

            function va(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function ya(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? va(Object(n), !0).forEach((function(t) {
                        Ea(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : va(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Ea(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != pa(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != pa(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == pa(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function ha(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Oa(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Oa(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Oa(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function Na(e, t, n) {
                var a = e.externalEmails ? n.concat(e.externalEmails) : n;
                return e.total = void 0, e.externalEmails = void 0, {
                    group: e,
                    managers: t,
                    members: a
                }
            }
            da.propTypes = {
                masters: J.a.array,
                users: J.a.array,
                onChange: J.a.func.isRequired,
                onChangeGroupData: J.a.func,
                useMessageHistory: J.a.bool,
                disabled: J.a.bool,
                isExternal: J.a.bool,
                groupId: J.a.number,
                onChangeUseDynamicMembership: J.a.func,
                onClickOpenDynamicMembershipLayer: J.a.func,
                dynamicMembership: J.a.any,
                dynamicMembershipChanged: J.a.bool
            }, da.defaultProps = {
                masters: [],
                users: [],
                onChangeGroupData: function() {}
            };
            var ja = [],
                _a = {
                    exclude: {
                        userIds: []
                    }
                };

            function ka(e) {
                var t = e.modifyOnlyFunc,
                    n = void 0 !== t && t,
                    c = e.groupId,
                    i = e.groupType,
                    d = e.name,
                    f = e.description,
                    p = e.photoExistence,
                    b = e.photoUrl,
                    g = e.useDynamicMembership,
                    y = e.dynamicMembership,
                    E = e.messageUse,
                    h = e.calendarUse,
                    O = e.taskUse,
                    N = e.folderUse,
                    j = e.mailUse,
                    k = void 0 === j || j,
                    C = e.noteUse,
                    x = e.email,
                    S = e.serviceManageEnable,
                    w = void 0 === S || S,
                    I = e.serviceAlarm,
                    A = void 0 === I || I,
                    R = e.display,
                    U = void 0 === R || R,
                    T = e.membersToReceiveFrom,
                    M = void 0 === T ? [] : T,
                    D = e.membersToSendout,
                    G = void 0 === D ? [] : D,
                    L = e.receiveExternalMail,
                    F = e.externalEmails,
                    q = void 0 === F ? [] : F,
                    K = e.useMessageHistory,
                    Q = e.createContinue,
                    B = e.onClose,
                    V = e.onSave,
                    H = Object(l.a)().t,
                    W = Object(m.e)().data.product,
                    z = Object(_.d)(),
                    $ = Object(te.c)(),
                    X = i === it[0],
                    Y = c,
                    J = !Y || L,
                    Z = ha(Object(a.useState)(E), 2),
                    ee = Z[0],
                    ne = Z[1],
                    ae = Object(a.useRef)({
                        groupType: i,
                        name: d,
                        description: f,
                        photoExistence: p,
                        photoUrl: b,
                        useDynamicMembership: g,
                        dynamicMembership: y,
                        messageUse: E,
                        calendarUse: h,
                        folderUse: N,
                        mailUse: k,
                        noteUse: C,
                        email: x,
                        serviceManageEnable: w,
                        serviceAlarm: A,
                        display: U,
                        membersToReceiveFrom: M,
                        membersToSendout: G,
                        receiveExternalMail: J,
                        externalEmails: q,
                        total: 0
                    }),
                    oe = function(e) {
                        ae.current = ya(ya({}, ae.current), e)
                    },
                    ie = Object(a.useRef)(null),
                    se = ha(Object(a.useState)(k), 2),
                    ue = se[0],
                    me = se[1],
                    de = ha(Object(a.useState)(0), 2),
                    fe = de[0],
                    pe = de[1],
                    be = function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                            n = {
                                managers: [],
                                members: []
                            },
                            a = Object(Me.c)((function() {
                                return e ? o.f.getGroupDetailInfoForModify(e).then((function(e) {
                                    return {
                                        group: e.group,
                                        managers: e.managers || [],
                                        members: e.members || []
                                    }
                                })) : {
                                    managers: [],
                                    members: []
                                }
                            }), [e, t], {
                                default: n
                            });
                        return {
                            data: a
                        }
                    }(c, fe).data || {},
                    ge = be.group,
                    ve = void 0 === ge ? {} : ge,
                    ye = be.managers,
                    Ee = void 0 === ye ? ja : ye,
                    he = be.members,
                    Oe = void 0 === he ? ja : he,
                    Ne = ha(Object(a.useState)(Ee), 2),
                    je = Ne[0],
                    _e = Ne[1],
                    ke = ha(Object(a.useState)(Oe), 2),
                    Ce = ke[0],
                    xe = ke[1],
                    Se = Object(a.useRef)(),
                    we = ha(Object(a.useState)(y), 2),
                    Ie = we[0],
                    Ae = we[1],
                    Ue = ha(Object(re.a)(Ie), 1)[0],
                    Te = !(!Ue.added && !Ue.removed),
                    De = ha(Object(a.useState)(!1), 2),
                    Ge = De[0],
                    Le = De[1];
                Object(a.useEffect)((function() {
                    _e(Ee), xe(Oe)
                }), [Oe, Oe]);
                var Pe = function(e) {
                        oe({
                            dynamicMembership: e,
                            useDynamicMembership: !!e
                        }), Ae(e)
                    },
                    Fe = fa(0, B),
                    qe = "".concat(ft, "/photo-upload"),
                    Ke = Y ? "".concat(ft, "/").concat(c) : ft,
                    Qe = Y ? "put" : "post",
                    Be = Dn(c),
                    Ve = Object(a.useCallback)((function(e) {
                        return e.mailUse ? Be(e.email) : Promise.resolve("")
                    }), []),
                    He = function() {
                        var e = ga(regeneratorRuntime.mark((function e() {
                            var t, n, a, l, c, i, m, d, f, p, b, g, v, y, E, h, O;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (e.prev = 0, le.a.show(), u.c || (ae.current.folderUse = !1), X && (ae.current.mailUse = !1, ae.current.externalEmails = void 0, ae.current.membersToReceiveFrom = void 0, ae.current.membersToSendout = void 0, ae.current.receiveExternalMail = !1), W.isFree && (ae.current.serviceManageEnable = !1), !(n = ae.current).messageUse) {
                                            e.next = 30;
                                            break
                                        }
                                        if (!n.dynamicMembership) {
                                            e.next = 21;
                                            break
                                        }
                                        return e.next = 10, o.f.getMembersByQuery(n.dynamicMembership, {
                                            count: 1
                                        });
                                    case 10:
                                        if (a = e.sent, !((l = a.totalCount) > 500)) {
                                            e.next = 21;
                                            break
                                        }
                                        return e.prev = 13, e.next = 16, Object(s.c)((function(e, t) {
                                            return {
                                                type: "alert",
                                                title: H("dynamic.membershiprule.over.500.members.alert.title"),
                                                description: H("dynamic.membershiprule.over.500.members.alert.desc", {
                                                    N: l
                                                }),
                                                onConfirm: e,
                                                onCancel: t,
                                                confirmLabel: H("common.yes"),
                                                cancelLabel: H("common.no")
                                            }
                                        }));
                                    case 16:
                                        e.next = 21;
                                        break;
                                    case 18:
                                        return e.prev = 18, e.t0 = e.catch(13), e.abrupt("return");
                                    case 21:
                                        if (n.dynamicMembership || !(n.total > 500)) {
                                            e.next = 30;
                                            break
                                        }
                                        return e.prev = 22, e.next = 25, Object(s.c)((function(e, t) {
                                            return {
                                                title: r.a.createElement("p", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: H("mmbr.org.msglimit.alert", {
                                                            memberCount: n.total
                                                        })
                                                    }
                                                }),
                                                description: H("grp.selectmmbr.alert.over500.desc3"),
                                                onConfirm: e,
                                                onCancel: t
                                            }
                                        }));
                                    case 25:
                                        e.next = 30;
                                        break;
                                    case 27:
                                        return e.prev = 27, e.t1 = e.catch(22), e.abrupt("return");
                                    case 30:
                                        return c = Na(n, je, Ce), e.next = 33, $({
                                            url: Ke,
                                            method: Qe,
                                            data: c
                                        });
                                    case 33:
                                        if (!X || Y) {
                                            e.next = 36;
                                            break
                                        }
                                        return e.next = 36, Object(s.c)((function(e) {
                                            return {
                                                title: H("grp.external.alert.added.tit"),
                                                description: r.a.createElement("p", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: H("grp.external.alert.added.desc")
                                                    }
                                                }),
                                                onConfirm: e
                                            }
                                        }));
                                    case 36:
                                        if (!n.dynamicMembership || Y) {
                                            e.next = 39;
                                            break
                                        }
                                        return e.next = 39, Object(s.c)((function(e) {
                                            return {
                                                type: "confirm",
                                                title: H("dynamic.membershiprule.setting.fin.alert.title"),
                                                description: H("dynamic.membershiprule.setting.fin.alert.desc"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 39:
                                        if (!(n.dynamicMembership && Y && Te)) {
                                            e.next = 42;
                                            break
                                        }
                                        return e.next = 42, Object(s.c)((function(e) {
                                            return {
                                                type: "confirm",
                                                title: H("dynamic.membershiprule.setting.editfin.alert.title"),
                                                description: H("dynamic.membershiprule.setting.fin.alert.desc"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 42:
                                        if (null === (t = ie.current) || void 0 === t || !t.files[0]) {
                                            e.next = 50;
                                            break
                                        }
                                        return e.next = 45, Object(ce.b)(ie.current.files[0]);
                                    case 45:
                                        i = e.sent, m = i.localUrl, V({
                                            localPhotoUrl: m
                                        }), e.next = 51;
                                        break;
                                    case 50:
                                        V({
                                            localPhotoUrl: null
                                        });
                                    case 51:
                                        B(), e.next = 80;
                                        break;
                                    case 54:
                                        e.prev = 54, e.t2 = e.catch(0), g = null === (d = e.t2.response) || void 0 === d || null === (f = d.data) || void 0 === f ? void 0 : f.code, v = (null === (p = e.t2.response) || void 0 === p || null === (b = p.data) || void 0 === b ? void 0 : b.message) || "", e.t3 = g, e.next = "ALREADY_RUNNING" === e.t3 ? 61 : "EXCEEDED" === e.t3 ? 63 : "INVALID" === e.t3 ? 76 : 79;
                                        break;
                                    case 61:
                                        return Object(s.c)({
                                            title: H("grp.alert.quickrequest"),
                                            onConfirm: function() {
                                                s.c.close(), B()
                                            }
                                        }), e.abrupt("break", 80);
                                    case 63:
                                        if ("group" !== v) {
                                            e.next = 66;
                                            break
                                        }
                                        return z.open(), e.abrupt("break", 80);
                                    case 66:
                                        if ("dynamic group" !== v) {
                                            e.next = 70;
                                            break
                                        }
                                        return Pe(), Object(s.c)({
                                            type: "alert",
                                            title: H("dynamic.membershiprule.cntuse.title"),
                                            description: H("dynamic.membershiprule.setting.alert.max.std.plus.desc"),
                                            onConfirm: s.c.close
                                        }), e.abrupt("break", 80);
                                    case 70:
                                        return y = (v || "").split(","), E = y.pop(), h = parseInt(E, 10), O = y.join(""), Object(s.c)({
                                            type: "alert",
                                            title: H("grp.alert.mmbr_grp_limit.tit"),
                                            description: h ? H("grp.alert.mmbr_grp_limit.desc", {
                                                member: O,
                                                n: h
                                            }) : H("grp.alert.mmbr_grp_limit.desc_1", {
                                                member: O
                                            }),
                                            onConfirm: s.c.close
                                        }), e.abrupt("break", 80);
                                    case 76:
                                        return "managers" === v && Object(s.c)({
                                            type: "alert",
                                            title: H("grp.alert.max.manager.tit"),
                                            onConfirm: s.c.close
                                        }), "query" === v && (Ae((function(e) {
                                            return ya(ya({}, e), {}, {
                                                needsValidtation: !0
                                            })
                                        })), Object(s.c)({
                                            type: "alert",
                                            title: H("dynamic.membershiprule.setting.alert.change.admin.setting"),
                                            onConfirm: function() {
                                                Le(!0), s.c.close()
                                            }
                                        })), e.abrupt("break", 80);
                                    case 79:
                                        Object(s.c)({
                                            type: "alert",
                                            title: H("default.error.msg"),
                                            onConfirm: s.c.close
                                        });
                                    case 80:
                                        return e.prev = 80, le.a.hide(), e.finish(80);
                                    case 83:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 54, 80, 83],
                                [13, 18],
                                [22, 27]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    We = function() {
                        var e = ga(regeneratorRuntime.mark((function e() {
                            var t, n, a, r, l, c, o;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (e.prev = 0, !Se.current) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 3:
                                        if (Se.current = !0, ae.current.name) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.next = 7, Object(s.c)((function(e) {
                                            return {
                                                title: H("grp.edit.alert.groupname.none"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 7:
                                        return e.abrupt("return");
                                    case 8:
                                        if (je.length) {
                                            e.next = 12;
                                            break
                                        }
                                        return e.next = 11, Object(s.c)((function(e) {
                                            return {
                                                title: H("grp.edit.alert.master.required"),
                                                onConfirm: e
                                            }
                                        }));
                                    case 11:
                                        return e.abrupt("return");
                                    case 12:
                                        return e.next = 14, Ve(ae.current);
                                    case 14:
                                        if (!(n = e.sent)) {
                                            e.next = 19;
                                            break
                                        }
                                        return e.next = 18, Object(s.c)((function(e) {
                                            return {
                                                title: n,
                                                onConfirm: e
                                            }
                                        }));
                                    case 18:
                                        return e.abrupt("return");
                                    case 19:
                                        if (a = ae.current.photoExistence, ae.current.photoUrl = void 0, !a || null === (t = ie.current) || void 0 === t || !t.value) {
                                            e.next = 34;
                                            break
                                        }
                                        return l = Object(ce.a)(null === (r = ie.current) || void 0 === r ? void 0 : r.files[0]), e.prev = 23, e.next = 26, $.post(qe, l, {
                                            headers: {
                                                "Content-Type": "multipart/form-data"
                                            }
                                        });
                                    case 26:
                                        c = e.sent, o = c.data, ae.current.photoUrl = o, e.next = 34;
                                        break;
                                    case 31:
                                        e.prev = 31, e.t0 = e.catch(23), console.log(e.t0);
                                    case 34:
                                        if (ae.current.name === d) {
                                            e.next = 38;
                                            break
                                        }
                                        return e.abrupt("return", $({
                                            url: "/contact/adminapi/v1/groups/validations/name",
                                            method: "post",
                                            data: {
                                                value: ae.current.name
                                            }
                                        }).then(He).catch((function(e) {
                                            var t;
                                            409 === (null === (t = e.response) || void 0 === t ? void 0 : t.status) && Object(s.c)({
                                                title: H("grp.add.error.name_exist"),
                                                onConfirm: s.c.close
                                            })
                                        })));
                                    case 38:
                                        return e.abrupt("return", He());
                                    case 39:
                                        e.next = 45;
                                        break;
                                    case 41:
                                        e.prev = 41, e.t1 = e.catch(0), Object(s.c)({
                                            type: "alert",
                                            title: H("default.error.msg"),
                                            onConfirm: s.c.close
                                        }), console.log(e.t1);
                                    case 45:
                                        return e.prev = 45, Se.current = !1, e.finish(45);
                                    case 48:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 41, 45, 48],
                                [23, 31]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    ze = function() {
                        var e = ga(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, e.next = 3, We();
                                    case 3:
                                        e.next = 8;
                                        break;
                                    case 5:
                                        e.prev = 5, e.t0 = e.catch(0), console.log(e.t0);
                                    case 8:
                                        return e.prev = 8, setTimeout((function() {
                                            Q()
                                        }), 100), e.finish(8);
                                    case 11:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, 5, 8, 11]
                            ])
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(),
                    $e = ha(Object(a.useState)(!1), 2),
                    Xe = $e[0],
                    Ye = $e[1],
                    Je = Object(a.useCallback)((function() {
                        Ye((function(e) {
                            return !e
                        }))
                    }), []);
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: "tit_box"
                }, r.a.createElement("h3", {
                    className: "tit"
                }, X && Y && H("grp.modify.external"), X && !Y && H("grp.add.external"), !X && Y && H("grp.modify.internal"), !X && !Y && H("grp.btn.add.opn.tit"))), r.a.createElement("div", {
                    className: "btn_box"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: Fe
                }, H("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: We
                }, Y && H("common.save"), !Y && H("common.add")), !Y && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_text",
                    onClick: ze
                }, H("grp.edit.btn.continueadd"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("p", {
                    className: "noti"
                }, r.a.createElement("em", {
                    className: "emp"
                }, H("mmbr.mmbrinfo.required"))), r.a.createElement("div", {
                    className: "fm_members group_box"
                }, r.a.createElement(In, {
                    name: d,
                    description: f,
                    photoUrl: b,
                    photoExistence: p,
                    onChange: oe,
                    fileRef: ie
                }), r.a.createElement("div", {
                    className: "body"
                }, r.a.createElement(da, {
                    masters: Ee,
                    users: Oe,
                    onChange: function(e) {
                        var t = e.masters,
                            n = e.users;
                        _e(t), xe(n)
                    },
                    onChangeGroupData: oe,
                    isExternal: X,
                    disabled: n,
                    useMessageHistory: K && ee,
                    groupId: c,
                    onChangeUseDynamicMembership: function(e) {
                        e ? (Pe(_a), Le(!0)) : Pe()
                    },
                    onClickOpenDynamicMembershipLayer: function() {
                        return Le(!0)
                    },
                    dynamicMembership: Ie,
                    dynamicMembershipChanged: Te
                }), r.a.createElement(qn, {
                    isModify: !!Y,
                    messageUse: E,
                    calendarUse: h,
                    taskUse: O,
                    folderUse: N,
                    mailUse: k,
                    noteUse: C,
                    email: x,
                    onChange: oe,
                    onChangeMessageUse: ne,
                    onChangeValid: P.a.noop,
                    onChangeMailUse: me,
                    isExternal: X,
                    disabledMailing: n,
                    groupId: c,
                    messageUsage: null == ve ? void 0 : ve.messageUsage,
                    calendarUsage: null == ve ? void 0 : ve.calendarUsage,
                    taskUsage: null == ve ? void 0 : ve.taskUsage,
                    folderUsage: null == ve ? void 0 : ve.folderUsage,
                    noteUsage: null == ve ? void 0 : ve.noteUsage,
                    totalUsage: null == ve ? void 0 : ve.totalUsage,
                    onServices: null == ve ? void 0 : ve.onServices,
                    daysToCollaboSpaceExpiration: null == ve ? void 0 : ve.daysToCollaboSpaceExpiration,
                    deletableServices: null == ve ? void 0 : ve.deletableServices,
                    refetchUsage: function() {
                        pe((function(e) {
                            return e + 1
                        }))
                    }
                }), r.a.createElement("button", {
                    type: "button",
                    className: v()("opt_toggle", {
                        fold: !Xe
                    }),
                    onClick: Je
                }, H("org.advanced.btn")), r.a.createElement(Re, {
                    shouldShowAdv: Xe,
                    masters: je,
                    users: Ce,
                    mailUse: ue,
                    serviceManageEnable: w,
                    serviceAlarm: A,
                    display: !X && U,
                    membersToReceiveFrom: M,
                    membersToSendout: G,
                    receiveExternalMail: J,
                    externalEmails: q,
                    isExternal: X,
                    onChange: oe,
                    disabledMailing: n
                })))), Ge && r.a.createElement(_n, {
                    initialData: Ie,
                    onClose: function(e) {
                        Pe(e), Le(!1)
                    }
                }))
            }
            ka.propTypes = {
                modifyOnlyFunc: J.a.bool,
                groupId: J.a.number,
                members: J.a.array,
                groupType: J.a.oneOf(it),
                name: J.a.string,
                description: J.a.string,
                photoExistence: J.a.bool,
                photoUrl: J.a.string,
                messageUse: J.a.bool,
                calendarUse: J.a.bool,
                taskUse: J.a.bool,
                folderUse: J.a.bool,
                mailUse: J.a.bool,
                noteUse: J.a.bool,
                email: J.a.string,
                serviceManageEnable: J.a.bool,
                serviceAlarm: J.a.bool,
                display: J.a.bool,
                membersToReceiveFrom: J.a.array,
                membersToSendout: J.a.array,
                receiveExternalMail: J.a.bool,
                externalEmails: J.a.array,
                useMessageHistory: J.a.bool,
                createContinue: J.a.func,
                useDynamicMembership: J.a.bool,
                dynamicMembership: J.a.any,
                onClose: J.a.func,
                onSave: J.a.func
            }, ka.defaultProps = {
                onClose: P.a.noop,
                onSave: P.a.noop
            };
            var Ca = ["data", "modifyOnlyFunc", "createContinue"];

            function xa() {
                return (xa = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Sa(e) {
                var t = e.data,
                    n = e.modifyOnlyFunc,
                    a = e.createContinue,
                    l = function(e, t) {
                        if (null == e) return {};
                        var n, a, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== t.indexOf(a)) continue;
                                    n[a] = e[a]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var l = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < l.length; a++) n = l[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, Ca),
                    c = fa(t.groupId, l.onClose),
                    o = l.onModify || l.onSave,
                    i = Object(y.a)().isFreePlan,
                    s = Object(ae.a)();
                return r.a.createElement(Z, xa({
                    className: v()("ly_member_add", {
                        freeplan: i("groupEditLayer")
                    })
                }, l, {
                    onClose: c
                }), r.a.createElement(ka, xa({
                    onClose: l.onClose,
                    onSave: o,
                    createContinue: a,
                    modifyOnlyFunc: n
                }, s, t)))
            }
            Sa.propTypes = {
                data: J.a.object,
                modifyOnlyFunc: J.a.bool,
                onClose: J.a.func,
                createContinue: J.a.func,
                onModify: J.a.func,
                onSave: J.a.func
            }, Sa.defaultProps = {
                data: {},
                createContinue: P.a.noop,
                onClose: P.a.noop,
                onSave: P.a.noop
            };
            var wa = n(2255),
                Ia = n(2254),
                Aa = u.a.MAIL_URL,
                Ra = function(e) {
                    var t = e.name,
                        n = e.description,
                        c = e.email,
                        i = e.totalUsage,
                        s = e.calendarUse,
                        d = e.calendarUsage,
                        f = e.taskUse,
                        p = e.taskUsage,
                        b = e.messageUse,
                        g = e.messageUsage,
                        v = e.noteUse,
                        y = e.noteUsage,
                        h = e.folderUse,
                        O = e.folderUsage,
                        N = e.serviceManageEnable,
                        _ = e.serviceAlarm,
                        k = e.display,
                        x = e.useLink,
                        S = e.useMessageHistory,
                        w = e.groupType,
                        I = e.recentMessageUpdateDate,
                        A = e.daysToCollaboSpaceExpiration,
                        R = e.useDynamicMembership,
                        U = Object(l.a)().t,
                        T = Object(Te.b)(),
                        M = Object(m.e)().data,
                        D = M.services,
                        G = M.region,
                        L = M.gsaasProducts,
                        P = u.e || u.g || "kr" === G && L.isPaid,
                        F = "EXTERNAL" === w,
                        q = D.has("mail") && !F && c,
                        K = Object(Me.c)((function() {
                            return o.f.getCollaboSpaceUsing()
                        }), []),
                        Q = Object(a.useCallback)((function() {
                            C.isMobile || T.open("".concat(Aa, "/write/popup?to=").concat(encodeURIComponent(c), "&orderType=new"), "mail", "width=913,height=650,resizable=yes,status=no,menubar=no")
                        }), [c]);
                    return r.a.createElement("div", {
                        className: "tab_cont"
                    }, r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, U("grp.edit.plhd.groupname")), r.a.createElement("p", null, r.a.createElement("strong", null, t))), n && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, U("common.desc")), r.a.createElement("p", null, n)), "INTERNAL" === w && P && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, U("dynamic.membershiprule")), r.a.createElement("p", null, U(R ? "dynamic.membershiprule.use" : "dynamic.membershiprule.not.use"))), D.has("message") && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, U("message.general.msgfunction.lbl"), " ", r.a.createElement(E.a, {
                        i18nKey: "grp.info.lbl.functiontotal",
                        values: {
                            n: Object(Tn.e)(i)
                        },
                        components: [r.a.createElement("em", {
                            className: "point",
                            key: "totalCountKey"
                        })]
                    }), " ", void 0 !== A && r.a.createElement("span", {
                        className: "red"
                    }, "(", U("common.delete.after.days", {
                        N: A
                    }), ")")), r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, U("org.orginfo.opn.msg")), r.a.createElement("span", {
                        className: "txt"
                    }, U(b ? "common.use" : "grp.info.function.status.off"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(g)), " GB)"), b && K && !(null == K ? void 0 : K.message) && r.a.createElement(wa.a, null)), r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, U("org.orginfo.opn.note")), r.a.createElement("span", {
                        className: "txt"
                    }, U(v ? "common.use" : "grp.info.function.status.off"), " (", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(y)), " GB)"), v && K && !(null == K ? void 0 : K.note) && r.a.createElement(wa.a, null)), r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, U("org.orginfo.opn.cal")), r.a.createElement("span", {
                        className: "txt"
                    }, U(s ? "common.use" : "grp.info.function.status.off"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(d)), " GB)"), s && K && !(null == K ? void 0 : K.calendar) && r.a.createElement(wa.a, null)), !F && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, U("org.restoreorgdata.subfunc.todo.lbl")), r.a.createElement("span", {
                        className: "txt"
                    }, U(f ? "common.use" : "grp.info.function.status.off"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(p)), " GB)"), f && K && !(null == K ? void 0 : K.task) && r.a.createElement(wa.a, null)), u.c && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, U("org.orginfo.opn.drive")), r.a.createElement("span", {
                        className: "txt"
                    }, U(h ? "common.use" : "grp.info.function.status.off"), " ", "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(O)), " GB)"), h && K && !(null == K ? void 0 : K.folder) && r.a.createElement(wa.a, null))), D.has("mail") && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, U("grp.info.lbl.mailinglist")), r.a.createElement("p", null, q ? r.a.createElement(r.a.Fragment, null, r.a.createElement("i", {
                        className: "ico_email"
                    }, "email"), r.a.createElement(j.b, {
                        href: Object(Ia.a)("mail/write?version=8&to=".concat(c)),
                        onClick: Q
                    }, c)) : r.a.createElement(r.a.Fragment, null, U("grp.info.mail.status.off")))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, r.a.createElement(E.a, {
                        i18nKey: "grp.lbl.lastusedate"
                    }), r.a.createElement(Qn.d, {
                        direction: "left_top"
                    }, U("grp.tooltip.lastusedate"))), r.a.createElement("p", null, I ? Object(Tn.f)(I, "yyyy.MM.dd") : U("common.notuse"))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, U("grp.info.lbl.set")), r.a.createElement("div", {
                        className: "txt"
                    }, D.has("message") && r.a.createElement("p", null, U(N ? "grp.info.master.status.on" : "grp.info.master.status.off")), r.a.createElement("p", null, U(_ ? "grp.info.mmbrnotify.status.on" : "grp.info.mmbrnotify.status.off")), r.a.createElement("p", null, U(k ? "grp.info.public.status.on" : "grp.info.public.status.off")), D.has("message") && !F && r.a.createElement("p", {
                        className: "point"
                    }, U(S ? "grp.info.prevmsg.status.on" : "grp.info.prevmsg.status.off")), D.has("message") && u.c && !F && r.a.createElement("p", {
                        className: "point"
                    }, U(x ? "grp.info.linkshare.status.on" : "grp.info.linkshare.status.off")))))
                };

            function Ua() {
                return (Ua = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Ta(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Ma(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ma(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Ma(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function Da(e) {
                var t = e.id,
                    n = e.email,
                    c = e.manager,
                    o = e.photoUrl,
                    i = e.name,
                    s = e.domainId,
                    u = e.onChangeData,
                    m = e.type,
                    d = e.isExternal,
                    f = e.worksAtType,
                    p = Object(l.a)().t,
                    b = Ta(Object(a.useState)(c), 2),
                    g = b[0],
                    v = b[1],
                    y = d && "WORKSAT" !== m || ["ORGUNIT", "GROUP", "SHARED"].includes(m),
                    E = Object(a.useCallback)((function(e) {
                        var n = e.target.checked;
                        v(n), u({
                            id: t,
                            domainId: s,
                            type: m,
                            manager: n
                        })
                    }), []),
                    h = "slct_member_modify_".concat(t, "_").concat(s);
                return r.a.createElement("li", {
                    className: "has_thmb"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: o,
                    loading: "lazy",
                    alt: "",
                    onError: function(e) {
                        var t = ["USER", "WORKSAT"].includes(m) ? ee.d : ee.c;
                        e.target.src = t
                    }
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, !!f && r.a.createElement("i", {
                    className: "ico_works"
                }, "LINE WORKS"), r.a.createElement("strong", {
                    className: "name"
                }, i)), r.a.createElement("div", {
                    className: "txt"
                }, r.a.createElement("span", {
                    className: "email"
                }, n))), r.a.createElement("span", {
                    className: "slct"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: h,
                    name: "slct_leader",
                    disabled: y,
                    checked: g,
                    onChange: E
                }), r.a.createElement("label", {
                    htmlFor: h
                }, p("mmbr.bulkresetpw.header.selectmmbr"))))
            }

            function Ga(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = "".concat(t.id, "_").concat(t.domainId);
                t.manager ? e.set(n, {
                    id: t.id,
                    domainId: t.domainId,
                    type: t.type
                }) : e.set(n, !1)
            }
            Da.propTypes = {
                id: J.a.number,
                email: J.a.string,
                manager: J.a.bool,
                photoUrl: J.a.string,
                name: J.a.string,
                absence: J.a.bool,
                domainId: J.a.number,
                orgUnitName: J.a.string,
                organizationName: J.a.string,
                onChangeData: J.a.func,
                type: J.a.oneOf(ot),
                isExternal: J.a.bool,
                worksAtType: J.a.string
            };
            var La = function(e) {
                var t = Object(l.a)().t;
                return Object(a.useCallback)((function() {
                    Object(s.c)((function(e, n) {
                        return {
                            title: t("grp.alert.changemaster.confirmcancel"),
                            onConfirm: e,
                            onCancel: n
                        }
                    })).then(e)
                }), [e])
            };

            function Pa(e) {
                var t = e.groupId,
                    n = e.list,
                    c = e.external,
                    i = e.onModify,
                    u = e.onClose,
                    m = Object(l.a)().t,
                    d = Object(a.useRef)(new Map);
                Object(a.useEffect)((function() {
                    ! function(e, t) {
                        e.clear(), t.forEach((function(t) {
                            Ga(e, t)
                        }))
                    }(d.current, n)
                }), [n]);
                var f = Object(a.useCallback)((function(e) {
                        Ga(d.current, e)
                    }), []),
                    p = La(u),
                    g = Object(a.useCallback)((function() {
                        var e, n, a = (e = d.current, n = [], e.forEach((function(e) {
                            e && n.push(e)
                        })), n);
                        a.length ? o.f.modifyGroupMaster(t, a).then((function() {
                            i(), u(), Object(b.a)(m("grp.toast.changemaster"))
                        })) : Object(s.c)({
                            title: m("grp.edit.alert.master.required"),
                            onConfirm: s.c.close
                        })
                    }));
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("h3", {
                    className: "tit"
                }, m("grp.edit.changemaster.lyrtit")), r.a.createElement("div", {
                    className: "btn_box full"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: p
                }, m("common.cancel")), r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: g
                }, m("common.save"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "list_hd"
                }, r.a.createElement("span", null, m("grp.edit.lbl.mmbr")), r.a.createElement("span", null, m("grp.edit.lbl.master"))), r.a.createElement("div", {
                    className: "list_cont"
                }, r.a.createElement("ul", {
                    className: "member_list"
                }, n.map((function(e) {
                    return r.a.createElement(Da, Ua({
                        key: "".concat(e.id, "_").concat(e.domainId)
                    }, e, {
                        isExternal: c,
                        onChangeData: f
                    }))
                }))))))
            }
            Pa.propTypes = {
                groupId: J.a.number,
                list: J.a.array,
                external: J.a.bool,
                onClose: J.a.func.isRequired,
                onModify: J.a.func.isRequired
            }, Pa.defaultProps = {
                list: []
            };
            var Fa = ["groupId", "memberList", "external", "onModify", "onClose"];

            function qa() {
                return (qa = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Ka(e) {
                var t = e.groupId,
                    n = e.memberList,
                    a = e.external,
                    l = e.onModify,
                    c = e.onClose,
                    o = function(e, t) {
                        if (null == e) return {};
                        var n, a, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== t.indexOf(a)) continue;
                                    n[a] = e[a]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var l = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < l.length; a++) n = l[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, Fa),
                    i = La(c);
                return r.a.createElement(Z, qa({
                    className: "ly_member_select"
                }, o, {
                    onClose: i
                }), r.a.createElement(Pa, {
                    groupId: t,
                    external: a,
                    list: n,
                    onModify: l,
                    onClose: c
                }))
            }
            Ka.propTypes = {
                groupId: J.a.number,
                memberList: J.a.array,
                external: J.a.bool,
                onClose: J.a.func,
                onModify: J.a.func
            };
            var Qa = function(e) {
                    var t = e.data;
                    return r.a.createElement("li", {
                        className: "has_thmb"
                    }, r.a.createElement("div", {
                        className: "thumb"
                    }, r.a.createElement("span", {
                        className: "thmb_area"
                    }, r.a.createElement("img", {
                        src: "https://static.worksmobile.net/static/pwe/wm/common/img_profile2.png",
                        alt: ""
                    }))), r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("span", {
                        className: "email"
                    }, t.name))))
                },
                Ba = n(1703);

            function Va(e) {
                var t = Object(m.e)().data,
                    n = parseInt((null == t ? void 0 : t.domainId) || 0, 10);
                return {
                    isOtherDomain: parseInt(n, 10) !== parseInt(e, 10)
                }
            }
            var Ha = function(e) {
                    var t = e.id,
                        n = e.mappingId,
                        a = e.type,
                        c = e.email,
                        o = e.manager,
                        i = e.photoUrl,
                        s = e.name,
                        u = e.domainId,
                        m = e.worksAtType,
                        d = Object(l.a)().t,
                        f = Va(u).isOtherDomain,
                        p = Object(Ba.e)((function() {
                            return r.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return b()
                                }
                            }, d("common.close"))
                        })),
                        b = function() {
                            p.close()
                        },
                        g = f || "USER" !== a && !n ? {} : {
                            cursor: "pointer"
                        };
                    return r.a.createElement("li", {
                        className: "has_thmb"
                    }, r.a.createElement("div", {
                        className: "thumb"
                    }, r.a.createElement("span", {
                        className: "thmb_area"
                    }, r.a.createElement("img", {
                        src: i,
                        alt: "",
                        onError: function(e) {
                            var t = ["USER", "WORKSAT"].includes(a) ? ee.d : ee.c;
                            e.target.src = t
                        }
                    }))), r.a.createElement("div", {
                        className: "infor",
                        onClick: function() {
                            f || ("USER" === a && p.open({
                                id: t
                            }), n && "WORKSAT" === a && p.open({
                                id: n
                            }))
                        },
                        style: g
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, !!m && r.a.createElement("i", {
                        className: "ico_works"
                    }, "LINE WORKS"), r.a.createElement("strong", {
                        className: "name"
                    }, s)), r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("span", {
                        className: "email"
                    }, c))), o && r.a.createElement("span", {
                        className: "master"
                    }, d("grp.edit.lbl.master")))
                },
                Wa = function(e) {
                    var t = e.list,
                        n = void 0 === t ? [] : t,
                        a = e.externalEmails,
                        c = void 0 === a ? [] : a,
                        o = Object(l.a)().t,
                        i = !(null == n ? void 0 : n.length);
                    return r.a.createElement("div", {
                        className: v()("tab_cont", {
                            empty: i
                        })
                    }, i && r.a.createElement("p", {
                        className: "txt"
                    }, o("grp.info.mmbr.emptytxt")), r.a.createElement("ul", {
                        className: "member_list"
                    }, n.map((function(e) {
                        var t;
                        return r.a.createElement(Ha, {
                            key: "".concat(e.id, "_").concat(e.domainId),
                            id: e.id,
                            mappingId: e.mappingId,
                            email: e.email,
                            manager: e.manager,
                            photoUrl: e.photoUrl,
                            name: e.name,
                            domainId: e.domainId,
                            type: e.type,
                            worksAtType: null !== (t = e.worksAtType) && void 0 !== t ? t : ""
                        })
                    }))), (null == c ? void 0 : c.length) > 0 && r.a.createElement(r.a.Fragment, null, r.a.createElement("strong", {
                        className: "member_list_title"
                    }, o("grp.info.externalmail.title")), r.a.createElement("ul", {
                        className: "member_list"
                    }, c.map((function(e) {
                        return r.a.createElement(Qa, {
                            key: e.id,
                            data: e
                        })
                    }))), r.a.createElement("p", {
                        className: "alert"
                    }, o("grp.info.externalmail.desc"))))
                };

            function za(e) {
                return (za = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function $a(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function Xa(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? $a(Object(n), !0).forEach((function(t) {
                        Ya(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $a(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Ya(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != za(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != za(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == za(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function Ja() {
                return (Ja = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function Za(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return er(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? er(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function er(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function tr(e) {
                var t = e.isExternal,
                    n = Object(l.a)().t;
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("h3", {
                    className: "tit"
                }, n(t ? "grp.info.tabtit.externalgroupinfo" : "grp.info.tabtit.groupinfo")), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "member main"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                })), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }), r.a.createElement("h4", {
                    className: "name"
                }, " "), r.a.createElement("p", {
                    className: "caption"
                })))))
            }

            function nr(e) {
                var t = e.groupId,
                    n = e.isExternal,
                    c = e.onClose,
                    i = function(e, t) {
                        var n = mt(Object(a.useState)(), 2),
                            r = n[0],
                            l = n[1],
                            c = mt(Object(a.useState)(), 2),
                            i = c[0],
                            s = c[1],
                            m = mt(Object(a.useState)(), 2),
                            d = m[0],
                            f = m[1],
                            p = mt(Object(a.useState)(), 2),
                            b = p[0],
                            g = p[1],
                            v = function() {
                                o.f.getGroupDetailInfo(e).then((function(e) {
                                    s(e)
                                })).catch((function(e) {
                                    var t, n, a, r = e.response || {};
                                    (null === (n = null === (t = null == r ? void 0 : r.config) || void 0 === t ? void 0 : t.url) || void 0 === n ? void 0 : n.includes(ft)) ? l(null === (a = null == r ? void 0 : r.data) || void 0 === a ? void 0 : a.code): l(void 0)
                                })), u.c && st.a.getTeamGroupResource(e, t ? "EXTERNAL_GROUP" : "GROUP").then((function(e) {
                                    return g(e)
                                })), t || ut.a.getGroupMessageInfo(e).then((function(e) {
                                    return f(e)
                                }))
                            };
                        return Object(a.useEffect)((function() {
                            v()
                        }), []), {
                            data: Object.assign(Object.assign(Object.assign({}, b || {}), i || {}), d || {}),
                            reloadData: v,
                            errorData: r
                        }
                    }(t, n),
                    d = i.data,
                    f = i.errorData,
                    g = i.reloadData,
                    y = function(e) {
                        var t = mt(Object(a.useState)(), 2),
                            n = t[0],
                            r = t[1],
                            l = mt(Object(a.useState)(), 2),
                            c = l[0],
                            i = l[1],
                            s = function(e) {
                                return o.f.getGroupMembers(e).then((function(e) {
                                    r(e)
                                })).catch((function(e) {
                                    i(e.response)
                                }))
                            };
                        return Object(a.useEffect)((function() {
                            s(e)
                        }), []), {
                            data: n,
                            reloadData: function() {
                                return s(e)
                            },
                            errorData: c
                        }
                    }(t),
                    E = y.data,
                    h = y.errorData,
                    O = y.reloadData,
                    N = Object(m.e)().data.gsaasProducts,
                    j = Object(a.useRef)(null),
                    _ = function() {
                        return j.current || (j.current = O().finally((function() {
                            j.current = null
                        }))), j.current
                    },
                    k = Object(te.c)(),
                    C = d || {},
                    x = C.name,
                    S = C.photoUrl,
                    w = C.description,
                    I = C.display,
                    A = C.serviceAlarm,
                    R = C.useMessageHistory,
                    U = C.useLink,
                    T = C.memberCount;
                Object(a.useEffect)((function() {
                    (h || "NOT_FOUND" === f) && c(t)
                }), [h, f]);
                var M = Object(l.a)().t,
                    D = Za(Object(a.useState)(!1), 2),
                    G = D[0],
                    L = D[1],
                    P = Za(Object(a.useState)(!1), 2),
                    F = P[0],
                    q = P[1],
                    K = bt().data,
                    Q = Object(a.useRef)(),
                    B = Object(a.useCallback)((function() {
                        Q.current || Object(ne.a)().then((function() {
                            Q.current = !0, k({
                                url: ft,
                                method: "delete",
                                data: [t]
                            }).then((function() {
                                c(t), Object(b.a)(M("grp.toast.deleted"))
                            })).catch((function() {
                                Object(s.c)((function(e) {
                                    return {
                                        title: M("grp.alert.alreadydeleted"),
                                        description: M("mmbr.alert.position.refresh"),
                                        onConfirm: e
                                    }
                                })).then((function() {
                                    s.c.close(), c(t)
                                }))
                            })).finally((function() {
                                Q.current = !1
                            }))
                        }))
                    }), []),
                    V = Za(Object(a.useState)(!1), 2),
                    H = V[0],
                    W = V[1],
                    z = Object(a.useCallback)((function() {
                        _().then((function() {
                            W(!0)
                        }))
                    }), []),
                    $ = Object(a.useCallback)((function() {
                        W(!1)
                    }), []),
                    X = Object(a.useCallback)((function() {
                        q(!0)
                    }), []),
                    Y = Object(a.useCallback)((function() {
                        q(!1), g()
                    }), []),
                    J = Object(a.useCallback)((function(e) {
                        e.preventDefault(), L(!1)
                    }), []),
                    Z = Object(a.useCallback)((function(e) {
                        e.preventDefault(), _().then((function() {
                            L(!0)
                        }))
                    }), []),
                    ae = Za(Object(a.useState)(null), 2),
                    re = ae[0],
                    le = ae[1],
                    ce = Object(a.useCallback)((function(e) {
                        le(e.localPhotoUrl), _(), g(), Object(b.a)(M("grp.modify.done"))
                    }), []);
                return Object(p.c)(), d ? r.a.createElement(r.a.Fragment, null, r.a.createElement("h3", {
                    className: "tit"
                }, M(n ? "grp.info.tabtit.externalgroupinfo" : "grp.info.tabtit.groupinfo")), r.a.createElement("div", {
                    className: "btn_box full"
                }, function(e, t) {
                    return !!e || (!(null == t ? void 0 : t.groupSync) || t.internalModify)
                }(n, K) && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: X,
                    disabled: d.useDynamicMembership && !(u.e || N.isPaid)
                }, M("audit.log.admin.actionType.modify")), gt(n, K) && r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_text",
                    onClick: z,
                    disabled: !(null != E && E.length)
                }, M("grp.edit.changemaster.lyrtit"))), r.a.createElement("div", {
                    className: "scroller"
                }, r.a.createElement("div", {
                    className: "member main"
                }, r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: null != re ? re : S || ee.c,
                    alt: "thumbnail",
                    onError: !0
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("h4", {
                    className: "name"
                }, x), I || r.a.createElement("i", {
                    className: "ico_private"
                }, M("org.noauth.opn")), A || r.a.createElement("i", {
                    className: "ico_pushoff"
                }, M("org.noalert.opn"))), r.a.createElement("p", {
                    className: "caption"
                }, w), gt(n, K) && r.a.createElement("button", {
                    type: "button",
                    onClick: B
                }, r.a.createElement("em", null, M("grp.detail.delete"))))), r.a.createElement("div", {
                    className: "tab_menu"
                }, r.a.createElement("span", {
                    className: v()("menu", {
                        selected: !G
                    }),
                    onClick: J
                }, r.a.createElement("a", {
                    href: "#",
                    className: "txt"
                }, M("grp.info.lyrtit"))), r.a.createElement("span", {
                    className: v()("menu", {
                        selected: G
                    }),
                    onClick: Z
                }, r.a.createElement("a", {
                    href: E ? "#" : void 0,
                    className: "txt"
                }, M("grp.info.tabtit.mmbr", {
                    n: E ? T : "-"
                })))), G ? r.a.createElement(Wa, {
                    list: E,
                    externalEmails: d.externalEmails
                }) : r.a.createElement(Ra, Ja({}, d, {
                    useLink: U,
                    useMessageHistory: R
                }))), H && r.a.createElement(Ka, {
                    groupId: t,
                    memberList: E,
                    external: n,
                    onClose: $,
                    onModify: _
                }), F && r.a.createElement(Sa, {
                    data: Xa(Xa({}, d), {}, {
                        groupId: t,
                        useMessageHistory: !!R,
                        members: E
                    }),
                    modifyOnlyFunc: vt(n, K),
                    onClose: Y,
                    onModify: ce
                })) : r.a.createElement(tr, {
                    isExternal: n
                })
            }
            tr.propTypes = {
                isExternal: J.a.bool
            }, nr.propTypes = {
                groupId: J.a.number,
                onClose: J.a.func,
                isExternal: J.a.bool
            };
            var ar = ["id", "isExternal"];

            function rr() {
                return (rr = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function lr(e) {
                var t = e.id,
                    n = e.isExternal,
                    a = function(e, t) {
                        if (null == e) return {};
                        var n, a, r = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var a in e)
                                if ({}.hasOwnProperty.call(e, a)) {
                                    if (-1 !== t.indexOf(a)) continue;
                                    n[a] = e[a]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var l = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < l.length; a++) n = l[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, ar),
                    l = a.onClose;
                return r.a.createElement(Z, rr({
                    className: "ly_member_detail"
                }, a), r.a.createElement(nr, {
                    groupId: t,
                    isExternal: n,
                    onClose: l
                }))
            }
            lr.propTypes = {
                id: J.a.number,
                isExternal: J.a.bool,
                onClose: J.a.func
            };
            var cr = n(1727),
                or = n(2084),
                ir = n(2085),
                sr = n(1761),
                ur = ["value"];

            function mr(e) {
                var t = e.id,
                    n = e.name,
                    a = e.onChange,
                    l = e.selectOptions,
                    c = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                            t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                        return e.find((function(e) {
                            return e.value === t
                        })) || {}
                    }(l, e.selectedValue),
                    o = Object(sr.a)(c);
                return r.a.createElement("div", {
                    className: "lw_selectbox"
                }, r.a.createElement("label", {
                    htmlFor: t,
                    className: "lw_selectbox_label"
                }, o), r.a.createElement("select", {
                    id: t,
                    name: n || t,
                    className: "lw_selectbox_source",
                    value: c.value,
                    onChange: a
                }, l.map((function(e) {
                    var t = e.value,
                        n = function(e, t) {
                            if (null == e) return {};
                            var n, a, r = function(e, t) {
                                if (null == e) return {};
                                var n = {};
                                for (var a in e)
                                    if ({}.hasOwnProperty.call(e, a)) {
                                        if (-1 !== t.indexOf(a)) continue;
                                        n[a] = e[a]
                                    } return n
                            }(e, t);
                            if (Object.getOwnPropertySymbols) {
                                var l = Object.getOwnPropertySymbols(e);
                                for (a = 0; a < l.length; a++) n = l[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                            }
                            return r
                        }(e, ur);
                    return r.a.createElement("option", {
                        key: t,
                        value: t
                    }, Object(sr.a)(n))
                }))))
            }

            function dr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return fr(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function fr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            mr.propTypes = {
                id: J.a.string.isRequired,
                name: J.a.string,
                selectOptions: J.a.arrayOf(J.a.shape({
                    value: J.a.any,
                    label: J.a.string,
                    labelKey: J.a.string,
                    labelInterpolation: J.a.object,
                    createLabel: J.a.func
                })),
                onChange: J.a.func,
                selectedValue: J.a.any
            }, mr.defaultProp = {
                selectOptions: [],
                selectedValue: ""
            };
            var pr = [{
                    value: "",
                    label: "전체",
                    labelKey: "mmbr.lbl.total"
                }, {
                    value: "internal",
                    label: "내부",
                    labelKey: "grp.filter.internal"
                }, {
                    value: "external",
                    label: "외부",
                    labelKey: "grp.filter.external"
                }],
                br = function(e) {
                    var t = e.onChangKeyword,
                        n = void 0 === t ? P.a.noop : t,
                        c = e.onBack,
                        o = void 0 === c ? P.a.noop : c,
                        i = e.onChangeDetail,
                        d = void 0 === i ? P.a.noop : i,
                        f = e.keyword,
                        p = void 0 === f ? "" : f,
                        b = e.enableDetailSearch,
                        g = void 0 !== b && b,
                        y = Object(l.a)().t,
                        E = Object(m.e)(),
                        h = E.data.services,
                        O = E.ui,
                        N = h.has("mail"),
                        j = dr(Object(a.useState)(p), 2),
                        _ = j[0],
                        k = j[1],
                        C = Object(a.useRef)(null),
                        x = Object(a.useRef)(!1),
                        S = Object(a.useRef)(null),
                        w = Object(a.useRef)(null),
                        I = Object(a.useCallback)((function(e) {
                            var t, n = w.current;
                            (null === (t = S.current) || void 0 === t ? void 0 : t.contains(e.target)) || n && n.contains(e.target) || o()
                        }), []),
                        A = Object(a.useCallback)((function(e) {
                            x.current || k(e.target.value)
                        }), []),
                        R = dr(Object(a.useState)(!1), 2),
                        U = R[0],
                        T = R[1],
                        M = dr(Object(a.useState)(!1), 2),
                        D = M[0],
                        G = M[1],
                        L = Object(a.useCallback)((function() {
                            G((function(e) {
                                return !e
                            }))
                        }), []),
                        F = dr(Object(a.useState)(""), 2),
                        q = F[0],
                        K = F[1],
                        Q = Object(a.useCallback)((function(e) {
                            K(e.target.value)
                        }), []),
                        B = dr(Object(a.useState)(void 0), 2),
                        V = B[0],
                        H = B[1],
                        W = dr(Object(a.useState)(""), 2),
                        z = W[0],
                        $ = W[1],
                        X = Object(a.useCallback)((function(e) {
                            var t = "string" === e.target.value;
                            H(e.target.value.id), $(t ? e.target.value : e.target.value.name)
                        }), []),
                        Y = dr(Object(a.useState)(""), 2),
                        J = Y[0],
                        Z = Y[1],
                        ee = Object(a.useCallback)((function(e) {
                            var t, n = null === (t = null == e ? void 0 : e.target) || void 0 === t ? void 0 : t.value;
                            Z(n)
                        }), []),
                        te = dr(Object(a.useState)(""), 2),
                        ne = te[0],
                        ae = te[1],
                        re = Object(a.useCallback)((function(e) {
                            var t, n = null === (t = null == e ? void 0 : e.target) || void 0 === t ? void 0 : t.value;
                            ae(n)
                        }), []),
                        le = dr(Object(a.useState)(0), 2),
                        ce = le[0],
                        ie = le[1],
                        se = Object(a.useCallback)((function() {
                            V || ie((function(e) {
                                return e + 1
                            }))
                        }), [V]),
                        ue = Object(a.useCallback)((function() {
                            se()
                        }), [V]),
                        me = Object(a.useRef)(null),
                        de = Object(a.useCallback)((function(e) {
                            m.d.SMALL !== (null == O ? void 0 : O.view) && (me.current && me.current.contains(e.target) || se())
                        }), [se, O]),
                        fe = Object(a.useCallback)((function() {
                            K(""), H(void 0), Z(""), ae(""), $("")
                        }), []),
                        pe = Object(a.useCallback)((function() {
                            G(!1)
                        }), []);
                    return Object(a.useEffect)((function() {
                        k(p)
                    }), [p]), Object(a.useEffect)((function() {
                        var e;
                        null === (e = C.current) || void 0 === e || e.focus()
                    }), []), Object(a.useEffect)((function() {
                        return document.body.addEventListener("click", I),
                            function() {
                                document.body.removeEventListener("click", I)
                            }
                    }), []), r.a.createElement("div", {
                        className: "search_cover",
                        onClick: de
                    }, r.a.createElement("span", {
                        className: v()("lw_search", {
                            focus: U
                        }),
                        ref: S
                    }, r.a.createElement("label", {
                        htmlFor: "group_search_input",
                        className: "blind"
                    }, y("grp.search.plhd")), r.a.createElement("input", {
                        ref: C,
                        id: "group_search_input",
                        type: "text",
                        className: "lw_input",
                        placeholder: y("grp.search.plhd"),
                        value: _,
                        onChange: A,
                        onKeyDown: function(e) {
                            13 === e.keyCode && (_.trim() ? (o(), n(_.trim())) : (document.body.removeEventListener("click", I), x.current = !0, Object(s.c)((function(e) {
                                return {
                                    title: y("common.alert.nosearchword"),
                                    onConfirm: e
                                }
                            })).finally((function() {
                                var e;
                                x.current = !1, s.c.close(), k(""), null === (e = C.current) || void 0 === e || e.focus(), document.body.addEventListener("click", I)
                            }))))
                        },
                        onBlur: function() {
                            T(!1)
                        },
                        onFocus: function() {
                            T(!0)
                        }
                    }), g && r.a.createElement("button", {
                        type: "button",
                        className: "btn_more_option",
                        onClick: L
                    }, y("common.detail")), r.a.createElement("button", {
                        onClick: function() {
                            o(), n("")
                        },
                        type: "button",
                        className: "btn_back"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, y("service.extmsg.back.btn")))), D && r.a.createElement("div", {
                        className: "search_option column_2",
                        style: {
                            display: "block"
                        },
                        ref: w
                    }, r.a.createElement("ul", null, !u.e && r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, y("grp.search.lbl.grouptype")), r.a.createElement(mr, {
                        id: "select_group_Type",
                        selectOptions: pr,
                        selectedValue: q,
                        onChange: Q
                    })), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, y("grp.search.lbl.groupname")), r.a.createElement("div", null, r.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        value: J,
                        onChange: ee,
                        placeholder: y("grp.search.lbl.groupname")
                    }))), N && r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, y("grp.info.lbl.mailinglist")), r.a.createElement("div", null, r.a.createElement("input", {
                        type: "text",
                        className: "lw_input",
                        value: ne,
                        onChange: re,
                        placeholder: y("grp.info.lbl.mailinglist")
                    }))), r.a.createElement("li", null, r.a.createElement("span", {
                        className: "item_label"
                    }, y("grp.search.lbl.mmbr")), r.a.createElement(oe.f, {
                        inputRef: me,
                        placeholder: y("grp.search.lbl.mmbr"),
                        usePhoto: !0,
                        name: "user_input",
                        value: z || "",
                        onChange: X,
                        getValueFromItem: function(e) {
                            return {
                                id: e.id,
                                name: e.name
                            }
                        },
                        onBlur: ue,
                        removeLabelFlag: ce
                    }))), r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: pe
                    }, y("common.close")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            d({
                                userId: V,
                                email: ne.trim(),
                                userName: V ? (z || "").trim() : "",
                                groupType: q.toUpperCase(),
                                name: J.trim()
                            }), fe(), pe(), o()
                        }
                    }, y("common.search")))))
                },
                gr = function(e) {
                    var t = e.label,
                        n = void 0 === t ? "" : t,
                        a = e.value;
                    return r.a.createElement("span", {
                        className: "keyword_cover"
                    }, " ", r.a.createElement("span", {
                        className: "keyword"
                    }, a), " ", n && r.a.createElement("span", {
                        className: "option"
                    }, "(", n, ")"))
                },
                vr = function(e) {
                    var t = e.keyword,
                        n = e.name,
                        c = e.userName,
                        o = e.email,
                        i = e.groupType,
                        s = e.totalCount,
                        u = void 0 === s ? 0 : s,
                        d = e.onClose,
                        f = e.onReset,
                        p = Object(l.a)().t,
                        b = Object(m.e)().ui,
                        g = m.d.SMALL === b.view,
                        v = Object(a.useCallback)((function() {
                            d()
                        }), []),
                        y = Object(a.useCallback)((function() {
                            d(), g && f()
                        }), [g]);
                    return r.a.createElement("div", {
                        className: "search_result_head"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: v
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, p("audit.lbl.pageBack"))), t && r.a.createElement(gr, {
                        value: t
                    }), n && r.a.createElement(gr, {
                        label: p("grp.search.cover.name"),
                        value: n
                    }), i && r.a.createElement(gr, {
                        label: p("grp.search.lbl.grouptype"),
                        value: p("EXTERNAL" === i ? "grp.filter.external" : "grp.filter.internal")
                    }), o && r.a.createElement(gr, {
                        label: "Email",
                        value: o
                    }), c && r.a.createElement(gr, {
                        label: p("grp.search.lbl.mmbr"),
                        value: c
                    }), r.a.createElement("em", {
                        className: "cnt"
                    }, u), r.a.createElement("div", {
                        className: "task_area",
                        onClick: y
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search_reset"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, p("org.blind.cancelsearch.btn")))))
                },
                yr = function(e) {
                    var t = e.handleGroupType,
                        n = e.onClickSearch,
                        a = e.data,
                        c = e.showsFilters,
                        o = Object(l.a)().t;
                    return r.a.createElement("div", {
                        className: "task_area"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search",
                        onClick: n
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, o("common.search"))), c && r.a.createElement(Ke.a, {
                        className: "btn_filter",
                        selectedClassName: "selected",
                        hiddenLabel: o("grp.search.plhd")
                    }, a.map((function(e) {
                        return r.a.createElement(Ke.a.Item, {
                            key: e.value,
                            onClick: function() {
                                return t(e.value)
                            }
                        }, o(e.label))
                    }))))
                },
                Er = ["DESC", "ASC"],
                hr = ["NAME", "DELETE_DATE", "USE_GB"],
                Or = {
                    ASC: "asc",
                    DESC: "desc"
                },
                Nr = function(e) {
                    var t = e.type,
                        n = e.currentOrder,
                        a = void 0 === n ? "ASC" : n,
                        l = e.label,
                        c = void 0 === l ? "" : l,
                        o = e.currentType,
                        i = void 0 === o ? "DELETE_DATE" : o,
                        s = e.onClickSortType,
                        u = void 0 === s ? P.a.noop : s,
                        m = e.canOrder,
                        d = t === i,
                        f = d ? Or[a] : Or.ASC;
                    return void 0 === m || m ? r.a.createElement(j.b, {
                        className: v()(f, {
                            on: d
                        }),
                        onClick: function() {
                            u(t, a)
                        }
                    }, c) : r.a.createElement(r.a.Fragment, null, c)
                },
                jr = function(e) {
                    var t = e.sortOrder,
                        n = void 0 === t ? "ASC" : t,
                        a = e.sortType,
                        c = void 0 === a ? "DELETE_DATE" : a,
                        o = e.handleSort,
                        i = e.onCheckAll,
                        s = e.checked,
                        u = e.canOrderUsage,
                        m = void 0 === u || u,
                        d = Object(l.a)().t;
                    return r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist_head"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th check"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "ALL",
                        onChange: i,
                        checked: s
                    }), r.a.createElement("label", {
                        htmlFor: "ALL"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, d("org.blind.selectall.lbl")))), r.a.createElement("div", {
                        className: "lw_th profile"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, d("org.blind.orgprofile.lbl"))), r.a.createElement("div", {
                        className: "lw_th group"
                    }, r.a.createElement(Nr, {
                        label: d("grp.info.lbl.groupname"),
                        type: hr[0],
                        currentType: c,
                        currentOrder: n,
                        onClickSortType: o
                    })), r.a.createElement("div", {
                        className: "lw_th leader"
                    }, d("grp.lbl.master")), r.a.createElement("div", {
                        className: "lw_th reg_date"
                    }, r.a.createElement(Nr, {
                        label: d("org.restoreorgdata.lbl.expiry"),
                        type: hr[1],
                        currentType: c,
                        currentOrder: n,
                        onClickSortType: o
                    })), r.a.createElement("div", {
                        className: "lw_th user_storage"
                    }, r.a.createElement(Nr, {
                        label: d("grp.lbl.usedstorage"),
                        type: hr[2],
                        currentType: c,
                        currentOrder: n,
                        onClickSortType: o,
                        canOrder: m
                    })), r.a.createElement("div", {
                        className: "lw_th function"
                    }, d("message.general.function.header")), r.a.createElement("div", {
                        className: "lw_th restore"
                    }, d("org.data.recovery.link"))))
                },
                _r = function(e) {
                    var t = e.data,
                        n = e.keyword,
                        c = void 0 === n ? "" : n,
                        o = e.external,
                        i = void 0 !== o && o,
                        s = e.checked,
                        d = void 0 !== s && s,
                        f = e.onClickItem,
                        p = void 0 === f ? function() {} : f,
                        b = e.onCheckItem,
                        g = void 0 === b ? function() {} : b,
                        y = e.onClickMasterName,
                        h = void 0 === y ? function() {} : y,
                        O = e.onClickRestoreResult,
                        N = void 0 === O ? function() {} : O,
                        _ = e.onClickRestoreButton,
                        k = e.checkDisabled,
                        C = void 0 !== k && k,
                        x = e.groupSync,
                        S = void 0 !== x && x,
                        w = t.groupName,
                        I = t.manager,
                        A = t.expiredDateTime,
                        R = t.totalUsage,
                        U = t.display,
                        T = t.remainingDay,
                        M = t.messageUse,
                        D = t.noteUse,
                        G = t.calendarUse,
                        L = t.taskUse,
                        P = t.folderUse,
                        F = t.mailUse,
                        q = t.restoreId,
                        K = t.restoreStatus,
                        Q = Object(l.a)().t,
                        B = Object(a.useRef)(null),
                        V = Object(a.useRef)(null),
                        H = Va(I.userDomainId).isOtherDomain,
                        W = Object(m.e)().data.product,
                        z = W.isBasic || W.isPremium || W.isAdvanced;
                    return r.a.createElement("div", {
                        className: v()("lw_tr", {
                            selected: d
                        })
                    }, " ", r.a.createElement("div", {
                        className: "lw_td check"
                    }, r.a.createElement("input", {
                        ref: B,
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: q.toString(),
                        checked: d,
                        disabled: C,
                        onChange: function() {
                            g({
                                groupName: w,
                                id: q,
                                external: i
                            }, !d)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: q.toString(),
                        ref: V
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, Q("archive.search.select")))), r.a.createElement("div", {
                        className: "lw_td profile"
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: ee.c,
                        alt: ""
                    }))), r.a.createElement("div", {
                        className: "lw_td group",
                        onClick: function(e) {
                            var t = e.target;
                            t !== V.current && t !== B.current && p(q)
                        }
                    }, r.a.createElement("span", {
                        className: "ellipsis_cover"
                    }, i && r.a.createElement("span", {
                        className: "ico_lineworks"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, Q("grp.btn.add.opn.extgrp"))), r.a.createElement("strong", {
                        className: "ellipsis_element",
                        title: w
                    }, c ? r.a.createElement(Lt.a, {
                        keyword: c
                    }, w) : w), U || r.a.createElement("span", {
                        className: "ico_lock"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, Q("org.blind.lock.lbl"))))), r.a.createElement("div", {
                        className: "lw_td leader"
                    }, r.a.createElement(r.a.Fragment, null, H || i ? r.a.createElement("span", null, I.name) : r.a.createElement(j.b, {
                        onClick: function() {
                            h(I.userId)
                        }
                    }, I.name), I.totalCount > 0 && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement(E.a, {
                        i18nKey: "org.restoreorgdata.extrammbr.lbl",
                        values: {
                            N: I.totalCount
                        }
                    })))), r.a.createElement("div", {
                        className: "lw_td expire"
                    }, r.a.createElement("span", {
                        className: "date"
                    }, Object(Tn.f)(A, "yyyy.MM.dd")), r.a.createElement("span", {
                        className: "remain",
                        dangerouslySetInnerHTML: {
                            __html: Q("org.restoreorgdata.status.life", {
                                N: "".concat(T)
                            })
                        }
                    })), r.a.createElement("div", {
                        className: "lw_td user_storage"
                    }, r.a.createElement("span", null, Object(Tn.e)(R), "GB")), r.a.createElement("div", {
                        className: "lw_td function"
                    }, r.a.createElement("span", {
                        className: v()({
                            disabled: !M
                        })
                    }, Q("org.orginfo.opn.msg")), r.a.createElement("span", {
                        className: v()({
                            disabled: !D
                        })
                    }, Q("org.orginfo.opn.note")), r.a.createElement("span", {
                        className: v()({
                            disabled: !G
                        })
                    }, Q("org.orginfo.opn.cal")), !i && r.a.createElement("span", {
                        className: v()({
                            disabled: !L
                        })
                    }, Q("org.orginfo.opn.task")), u.c && r.a.createElement("span", {
                        className: v()({
                            disabled: !P
                        })
                    }, Q("org.orginfo.opn.drive")), !i && z && r.a.createElement("span", {
                        className: v()({
                            disabled: !F
                        })
                    }, Q("org.mailinglist.lbl"))), r.a.createElement("div", {
                        className: "lw_td restore"
                    }, "AVAILABLE" === K ? r.a.createElement("button", {
                        type: "button",
                        className: "btn_restore",
                        onClick: function() {
                            _({
                                restoreId: q,
                                isExternal: i,
                                hasMailingList: z,
                                mailUse: F
                            })
                        },
                        disabled: S
                    }, Q("audit.log.note.action.note_retrieve")) : r.a.createElement(j.b, {
                        className: "view_detail",
                        onClick: function() {
                            return N(q)
                        }
                    }, r.a.createElement("span", {
                        className: "msg"
                    }, Q("org.restoreorgdata.status.complete")), r.a.createElement("span", {
                        className: "link_label"
                    }, Q("stat.sharedstorage.detail.view")))))
                },
                kr = n(109);

            function Cr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return xr(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function xr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Sr = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                wr = function(e) {
                    var t = e.title,
                        n = e.usage,
                        a = e.isUsed;
                    return r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, t), r.a.createElement("span", {
                        className: v()("txt", {
                            unused: !a
                        })
                    }, a ? r.a.createElement(E.a, {
                        i18nKey: "common.use"
                    }) : r.a.createElement(E.a, {
                        i18nKey: "common.notuse"
                    }), " ", a && r.a.createElement(r.a.Fragment, null, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(n)), " GB)")))
                };

            function Ir(e) {
                return !(!e.endsWith(".") && !e.match(/\.{2,}/))
            }
            var Ar = function(e) {
                    var t = e.onClose,
                        n = e.isExternal,
                        c = e.hasMailingList,
                        i = e.mailUse,
                        d = e.restoreId,
                        f = Object(l.a)().t,
                        p = Object(m.e)().data,
                        b = p.region,
                        g = p.gsaasProducts,
                        y = Object(_.d)(),
                        h = Cr(Object(a.useState)(), 2),
                        O = h[0],
                        N = h[1],
                        k = Object(a.useRef)(),
                        C = Cr(Object(a.useState)({
                            name: {
                                value: "",
                                isValided: !1
                            },
                            email: {
                                value: "",
                                isValided: !1
                            }
                        }), 2),
                        x = C[0],
                        w = C[1],
                        I = !n && c,
                        A = u.e || u.g || "kr" === b && g.isPaid;
                    if (Object(a.useEffect)((function() {
                            o.f.getRestoreGroupDetial(d).then((function(e) {
                                N(e), k.current = e, w({
                                    name: {
                                        value: e.groupName,
                                        isValided: !0
                                    },
                                    email: {
                                        value: (e.email || "").split("@")[0],
                                        isValided: !0
                                    }
                                })
                            })).catch((function() {
                                t()
                            }))
                        }), [d]), !O) return null;
                    var R = Cr(O.email ? O.email.split("@") : ["", ""], 2),
                        U = (R[0], R[1]),
                        T = i ? "".concat(x.email.value, "@").concat(U) : null,
                        M = function() {
                            return Sr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, Object(s.c)({
                                                title: r.a.createElement(E.a, {
                                                    i18nKey: "grp.restore.alert.confirmexit.tit"
                                                }),
                                                description: r.a.createElement(E.a, {
                                                    i18nKey: "org.restoreorgdata.alert.confirmexit.desc"
                                                }),
                                                onConfirm: function() {
                                                    s.c.close(), t()
                                                },
                                                onCancel: function() {
                                                    s.c.close()
                                                }
                                            });
                                        case 2:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    return r.a.createElement(kr.a, null, r.a.createElement(S.a, {
                        className: v()("ly_common ly_page ly_member_detail")
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, r.a.createElement(E.a, {
                        i18nKey: "grp.restore.pgtit"
                    })), r.a.createElement("div", {
                        className: "btn_box full"
                    }, r.a.createElement(j.d, {
                        label: r.a.createElement(E.a, {
                            i18nKey: "common.cancel"
                        }),
                        onClick: M
                    }), r.a.createElement(j.d, {
                        className: "lwds_button_contain",
                        label: r.a.createElement(E.a, {
                            i18nKey: "org.restoreorgdata.step3.header"
                        }),
                        onClick: function() {
                            return Sr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, a, l, c, u, m;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, x.name.value) {
                                                e.next = 5;
                                                break
                                            }
                                            throw Error("BLANK_NAME");
                                        case 5:
                                            if (!I || !i || x.email.value) {
                                                e.next = 9;
                                                break
                                            }
                                            throw Error("BLANK_EMAIL");
                                        case 9:
                                            if (!O.useDynamicMembership || !O.messageUse) {
                                                e.next = 14;
                                                break
                                            }
                                            if (!(O.member.totalCount > 500)) {
                                                e.next = 14;
                                                break
                                            }
                                            return e.next = 14, Object(s.a)((function(e, t) {
                                                return {
                                                    title: f("dynamic.membershiprule.over.500.members.alert.title"),
                                                    description: f("dynamic.membershiprule.over.500.members.alert.desc"),
                                                    onConfirm: e,
                                                    onCancel: t,
                                                    confirmLabel: f("common.yes"),
                                                    cancelLabel: f("common.no")
                                                }
                                            }));
                                        case 14:
                                            return e.next = 16, o.f.setRestoreGroup({
                                                restoreId: d,
                                                email: T,
                                                groupName: x.name.value
                                            });
                                        case 16:
                                            O.useDynamicMembership ? Object(s.c)({
                                                type: "confirm",
                                                title: f("dynamic.membershiprule.restore.group"),
                                                description: f("dynamic.membershiprule.setting.fin.alert.desc"),
                                                onConfirm: s.c.close
                                            }) : Object(s.c)({
                                                title: r.a.createElement(E.a, {
                                                    i18nKey: "grp.restore.alert.success.grp.tit"
                                                }),
                                                description: r.a.createElement(E.a, {
                                                    i18nKey: "org.restoreorgdata.alert.success.grp.desc"
                                                }),
                                                onConfirm: s.c.close
                                            });
                                        case 17:
                                            t(!0), e.next = 39;
                                            break;
                                        case 20:
                                            e.prev = 20, e.t0 = e.catch(0), u = (null === (a = null === (n = e.t0.response) || void 0 === n ? void 0 : n.data) || void 0 === a ? void 0 : a.code) || e.t0.message, m = (null === (c = null === (l = e.t0.response) || void 0 === l ? void 0 : l.data) || void 0 === c ? void 0 : c.message) || "", e.t1 = u, e.next = "BLANK_NAME" === e.t1 ? 27 : "BLANK_EMAIL" === e.t1 ? 29 : "CONFLICT" === e.t1 ? 31 : "INVALID" === e.t1 ? 33 : "EXCEEDED" === e.t1 ? 35 : 37;
                                            break;
                                        case 27:
                                            return Object(s.c)({
                                                title: r.a.createElement(E.a, {
                                                    i18nKey: "grp.edit.alert.groupname.none"
                                                }),
                                                onConfirm: function() {
                                                    s.c.close()
                                                }
                                            }), e.abrupt("break", 39);
                                        case 29:
                                            return Object(s.c)({
                                                title: r.a.createElement(E.a, {
                                                    i18nKey: "grp.edit.alert.mailinglist.required"
                                                }),
                                                onConfirm: function() {
                                                    s.c.close()
                                                }
                                            }), e.abrupt("break", 39);
                                        case 31:
                                            return "name" === m ? Object(s.c)({
                                                title: r.a.createElement(E.a, {
                                                    i18nKey: "grp.edit.alert.groupname.inuse"
                                                }),
                                                onConfirm: function() {
                                                    s.c.close()
                                                }
                                            }) : "email" === m && Object(s.c)({
                                                title: r.a.createElement(E.a, {
                                                    i18nKey: "grp.edit.alert.mailinglist.idinuse"
                                                }),
                                                onConfirm: function() {
                                                    s.c.close()
                                                }
                                            }), e.abrupt("break", 39);
                                        case 33:
                                            return "restoreStatus" === m && Object(s.c)({
                                                title: r.a.createElement(E.a, {
                                                    i18nKey: "grp.restore.restored.tit"
                                                }),
                                                onConfirm: function() {
                                                    s.c.close(), t(!0)
                                                }
                                            }), e.abrupt("break", 39);
                                        case 35:
                                            return "dynamic group" === m ? Object(s.c)({
                                                title: f("dynamic.membershiprule.cntuse.title"),
                                                description: f("dynamic.membershiprule.setting.alert.max.std.plus.desc"),
                                                onConfirm: function() {
                                                    s.c.close()
                                                }
                                            }) : y.open(), e.abrupt("break", 39);
                                        case 37:
                                            return Object(s.c)({
                                                title: r.a.createElement(E.a, {
                                                    i18nKey: "org.restoreorgdata.alert.fail.org.tit"
                                                }),
                                                description: r.a.createElement(E.a, {
                                                    i18nKey: "org.restoreorgdata.alert.fail.org.desc"
                                                }),
                                                onConfirm: s.c.close
                                            }), e.abrupt("break", 39);
                                        case 39:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 20]
                                ])
                            })))
                        }
                    })), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "spot"
                    }, r.a.createElement("strong", {
                        className: "tit"
                    }, r.a.createElement(E.a, {
                        i18nKey: "grp.restore.step1.opn.grp.desc"
                    })), r.a.createElement("p", {
                        className: "desc"
                    }, r.a.createElement(E.a, {
                        i18nKey: "grp.restore.step1.opn.grp.desc2"
                    }))), r.a.createElement("div", {
                        className: "detail_box"
                    }, r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, r.a.createElement(E.a, {
                        i18nKey: "grp.search.lbl.groupname"
                    })), r.a.createElement(j.j, {
                        value: x.name.value,
                        status: x.name.errorMessage ? "invalid" : "none",
                        message: x.name.errorMessage,
                        maxLength: 100,
                        onChange: function(e) {
                            var t, n = e.target.value,
                                a = !1;
                            n || (t = G.a.t("grp.edit.alert.groupname.none"), a = !0), w((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    name: {
                                        isValided: a,
                                        errorMessage: t,
                                        value: n
                                    }
                                })
                            }))
                        },
                        onBlur: function() {
                            return Sr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!x.name.isValided) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            o.f.isValidGroupName(x.name.value).then((function() {
                                                w((function(e) {
                                                    return Object.assign(Object.assign({}, e), {
                                                        name: {
                                                            isValided: !0,
                                                            errorMessage: void 0,
                                                            value: e.name.value
                                                        }
                                                    })
                                                }))
                                            })).catch((function(e) {
                                                var t, n, a, r = (null === (n = null === (t = e.response) || void 0 === t ? void 0 : t.data) || void 0 === n ? void 0 : n.code) || e.message;
                                                switch (r) {
                                                    case "DUPLICATED":
                                                        a = G.a.t("grp.add.error.name_exist")
                                                }
                                                throw w((function(e) {
                                                    return Object.assign(Object.assign({}, e), {
                                                        name: {
                                                            isValided: !0,
                                                            errorMessage: a,
                                                            value: e.name.value
                                                        }
                                                    })
                                                })), r
                                            }));
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    })), A && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, f("dynamic.membershiprule")), r.a.createElement("p", null, O.useDynamicMembership ? f("dynamic.membershiprule.use") : f("dynamic.membershiprule.not.use"))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, r.a.createElement(E.a, {
                        i18nKey: "contact.master"
                    })), r.a.createElement("p", null, 0 === O.manager.totalCount ? O.manager.name : r.a.createElement(E.a, {
                        i18nKey: "org.restoreorgdata.step2.grp.master.total",
                        values: {
                            masterName: O.manager.name,
                            N: O.manager.totalCount
                        }
                    }))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, r.a.createElement(E.a, {
                        i18nKey: "grp.edit.lbl.mmbr"
                    })), r.a.createElement("p", null, 0 === O.member.totalCount ? O.member.name : r.a.createElement(E.a, {
                        i18nKey: "org.restoreorgdata.step2.grp.master.total",
                        values: {
                            masterName: O.member.name,
                            N: O.member.totalCount
                        }
                    }))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, r.a.createElement(E.a, {
                        i18nKey: "grp.edit.lbl.function"
                    })), r.a.createElement(wr, {
                        title: r.a.createElement(E.a, {
                            i18nKey: "org.orginfo.opn.msg"
                        }),
                        usage: O.messageUsage,
                        isUsed: O.messageUse
                    }), r.a.createElement(wr, {
                        title: r.a.createElement(E.a, {
                            i18nKey: "org.orginfo.opn.note"
                        }),
                        usage: O.noteUsage,
                        isUsed: O.noteUse
                    }), r.a.createElement(wr, {
                        title: r.a.createElement(E.a, {
                            i18nKey: "org.orginfo.opn.cal"
                        }),
                        usage: O.calendarUsage,
                        isUsed: O.calendarUse
                    }), !n && r.a.createElement(wr, {
                        title: r.a.createElement(E.a, {
                            i18nKey: "org.restoreorgdata.subfunc.todo.lbl"
                        }),
                        usage: O.taskUsage,
                        isUsed: O.taskUse
                    }), u.c && r.a.createElement(wr, {
                        title: r.a.createElement(E.a, {
                            i18nKey: "org.orginfo.opn.drive"
                        }),
                        usage: O.folderUsage,
                        isUsed: O.folderUse
                    }), I && (i ? r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, r.a.createElement(E.a, {
                        i18nKey: "grp.info.lbl.mailinglist"
                    })), r.a.createElement(j.j, {
                        value: x.email.value,
                        message: x.email.errorMessage,
                        status: x.email.errorMessage ? "invalid" : "none",
                        onChange: function(e) {
                            var t, n = e.target.value,
                                a = !1;
                            n || (t = G.a.t("grp.edit.alert.mailinglist.required"), a = !0), Ir(n) && (t = G.a.t("grp.edit.alert.mailinglist.iddot")), w((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    email: {
                                        isValided: a,
                                        errorMessage: t,
                                        value: n
                                    }
                                })
                            }))
                        },
                        onBlur: function() {
                            return Sr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!x.email.isValided && T) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            o.f.isValidGroupEmail(T, O.groupId).then((function() {
                                                w((function(e) {
                                                    return Object.assign(Object.assign({}, e), {
                                                        email: {
                                                            isValided: !0,
                                                            errorMessage: void 0,
                                                            value: e.email.value
                                                        }
                                                    })
                                                }))
                                            })).catch((function(e) {
                                                var t, n, a, r, l = x.email.value,
                                                    c = (null === (n = null === (t = e.response) || void 0 === t ? void 0 : t.data) || void 0 === n ? void 0 : n.code) || e.message;
                                                if (409 === (null === (a = e.response) || void 0 === a ? void 0 : a.status)) r = G.a.t("grp.edit.alert.mailinglist.idinuse");
                                                else switch (c) {
                                                    case "START_CHAR":
                                                        r = l ? G.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule1") : G.a.t("grp.edit.alert.mailinglist.required");
                                                        break;
                                                    case "SIZE":
                                                    case "INVALID":
                                                        r = Ir(l) ? G.a.t("grp.edit.alert.mailinglist.iddot") : G.a.t("grp.edit.alert.mailinglist.idrule");
                                                        break;
                                                    case "LOWERCASE":
                                                        r = l.match(/^[a-z0-9!]/) ? G.a.t("grp.edit.alert.mailinglist.idcase") : G.a.t("org.restoreorgdata.step2.grp.mailinglist.ertxt.rule1");
                                                        break;
                                                    case "BLANK":
                                                        r = G.a.t("grp.edit.alert.mailinglist.required")
                                                }
                                                throw w((function(e) {
                                                    return Object.assign(Object.assign({}, e), {
                                                        email: {
                                                            isValided: !0,
                                                            errorMessage: r,
                                                            value: e.email.value
                                                        }
                                                    })
                                                })), c
                                            }));
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, r.a.createElement("span", {
                        className: "text_cover"
                    }, "@", U))) : r.a.createElement(wr, {
                        title: r.a.createElement(E.a, {
                            i18nKey: "grp.info.lbl.mailinglist"
                        }),
                        usage: 0,
                        isUsed: !1
                    }))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: M
                    }, r.a.createElement(E.a, {
                        i18nKey: "common.close"
                    }))))
                },
                Rr = n(178),
                Ur = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Tr = function(e) {
                    var t = e.onClose,
                        n = e.data,
                        a = Object(l.a)().t,
                        c = n.calendarUsage,
                        o = n.calendarUse,
                        i = n.description,
                        s = n.display,
                        d = n.email,
                        f = n.folderUsage,
                        p = n.folderUse,
                        b = n.groupId,
                        g = n.groupName,
                        v = n.groupType,
                        y = n.manager,
                        h = n.messageUsage,
                        O = n.messageUse,
                        N = n.noteUsage,
                        _ = n.noteUse,
                        k = n.restoreStatus,
                        C = n.serviceAlarm,
                        x = n.serviceManageEnable,
                        I = n.taskUsage,
                        A = n.taskUse,
                        R = n.totalUsage,
                        U = n.useDynamicMembership,
                        T = "EXTERNAL" === v,
                        M = "SUCCESS" === k,
                        D = Object(m.e)().data,
                        G = D.product,
                        L = D.region,
                        P = D.gsaasProducts,
                        F = Rr.b || u.g || "kr" === L && P.isPaid,
                        q = G.isBasic || G.isPremium || G.isAdvanced,
                        K = Object(Me.c)((function() {
                            return ut.a.getGroupMessageInfo(b)
                        })),
                        Q = Object(Me.c)((function() {
                            return Ur(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!u.c) {
                                                e.next = 5;
                                                break
                                            }
                                            return e.next = 3, st.a.getTeamGroupResource(b, T ? "EXTERNAL_GROUP" : "GROUP", !1);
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
                        B = Va(y.userDomainId).isOtherDomain,
                        V = Object(Ba.e)((function() {
                            return r.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return V.close()
                                }
                            }, a("common.close"))
                        }));
                    return r.a.createElement(w.a, null, r.a.createElement(S.a, {
                        className: "ly_common ly_page ly_member_detail"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, a(T ? "grp.info.tabtit.externalgroupinfo" : "grp.info.lyrtit")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "spot"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("h4", {
                        className: "name"
                    }, g), !s && r.a.createElement("i", {
                        className: "ico_private"
                    }), !C && r.a.createElement("i", {
                        className: "ico_pushoff"
                    })), r.a.createElement("p", {
                        className: "alert"
                    }, r.a.createElement("em", null, a(M ? "grp.restore.restored.tit" : "grp.restore.alreadydeleted.tit")))), r.a.createElement("div", {
                        className: "detail_box"
                    }, r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("grp.info.lbl.groupname")), r.a.createElement("p", null, g || r.a.createElement("br", null))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("grp.info.lbl.groupdesc")), r.a.createElement("p", null, i || r.a.createElement("br", null))), "INTERNAL" === v && F && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("dynamic.membershiprule")), r.a.createElement("p", null, a(U ? "dynamic.membershiprule.use" : "dynamic.membershiprule.not.use"))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("grp.lbl.master")), r.a.createElement("p", null, y.name ? r.a.createElement(r.a.Fragment, null, B || T ? r.a.createElement("span", null, y.name) : r.a.createElement(j.b, {
                        onClick: function() {
                            V.open({
                                id: y.userId
                            })
                        }
                    }, y.name), y.totalCount > 0 && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement(E.a, {
                        i18nKey: "org.restoreorgdata.extrammbr.lbl",
                        values: {
                            N: y.totalCount
                        }
                    }))) : r.a.createElement("br", null))), !T && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a(q ? "org.mailinglist.lbl" : "common.id")), r.a.createElement("p", null, q ? d || r.a.createElement("br", null) : (null == d ? void 0 : d.split("@")[0]) || r.a.createElement("br", null))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("org.orginfo.lbl.function.tit"), " (", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(R)), " GB)"), O && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("common.service.message")), r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(h)), " GB)")), _ && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("common.service.note")), r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(N)), " GB)")), o && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("org.orginfo.opn.cal")), r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(c)), " GB)")), !T && A && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("org.orginfo.opn.task")), r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(I)), " GB)")), u.c && p && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("teamgroup.folder.header")), r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(f)), " GB)"))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("grp.info.lbl.set")), r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("p", null, a(x ? "grp.info.master.status.on" : "grp.info.master.status.off")), r.a.createElement("p", null, a(C ? "grp.info.mmbrnotify.status.on" : "grp.info.mmbrnotify.status.off")), r.a.createElement("p", null, a(s ? "grp.info.public.status.on" : "grp.info.public.status.off")), !T && r.a.createElement(r.a.Fragment, null, r.a.createElement("p", {
                        className: "point"
                    }, a(K ? "grp.info.prevmsg.status.on" : "grp.info.prevmsg.status.off")), !Rr.b && r.a.createElement("p", {
                        className: "point"
                    }, a(Q ? "grp.info.linkshare.status.on" : "grp.info.linkshare.status.off"))))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    })))
                },
                Mr = function(e) {
                    var t = e.onClose,
                        n = e.data,
                        a = Object(l.a)().t,
                        c = n.calendarUsage,
                        o = n.calendarUse,
                        i = n.folderUsage,
                        s = n.folderUse,
                        d = n.messageUsage,
                        f = n.messageUse,
                        p = n.noteUsage,
                        b = n.noteUse,
                        g = n.restoreDateTime,
                        v = n.restoreEmail,
                        y = n.restoreGroupName,
                        E = n.restoreGroupType,
                        h = n.taskUsage,
                        O = n.taskUse,
                        N = n.totalUsage,
                        j = n.mailUse,
                        _ = "EXTERNAL" === E,
                        k = Object(m.e)().data.product,
                        C = k.isBasic || k.isPremium || k.isAdvanced,
                        x = Object(Ba.e)((function() {
                            return r.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return x.close()
                                }
                            }, a("common.close"))
                        }));
                    return r.a.createElement(w.a, null, r.a.createElement(S.a, {
                        className: "ly_common ly_page ly_member_detail"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, a("org.restoreorgdata.history.lyrtit")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "spot"
                    }, r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("strong", {
                        className: "point"
                    }, y), a("grp.restore.restored.history.tit"))), r.a.createElement("div", {
                        className: "detail_box"
                    }, r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("org.restoreorgdata.history.lbl.time")), r.a.createElement("p", null, Object(Tn.f)(g, "yyyy.MM.dd HH:mm"))), !_ && C && r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("grp.restore.history.lbl.mailinglist")), r.a.createElement("p", null, j ? v : a("common.notuse"))), r.a.createElement("div", {
                        className: "detail_item"
                    }, r.a.createElement("i", {
                        className: "hd"
                    }, a("org.restoreorgdata.history.lbl.data"), " (", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(N)), " GB)"), r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("common.service.message")), f ? r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(d)), " GB)") : r.a.createElement("span", {
                        className: "txt"
                    }, a("common.notuse"))), r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("common.service.note")), b ? r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(p)), " GB)") : r.a.createElement("span", {
                        className: "txt"
                    }, a("common.notuse"))), r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("org.orginfo.opn.cal")), o ? r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(c)), " GB)") : r.a.createElement("span", {
                        className: "txt"
                    }, a("common.notuse"))), !_ && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("org.orginfo.opn.task")), O ? r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(h)), " GB)") : r.a.createElement("span", {
                        className: "txt"
                    }, a("common.notuse"))), u.c && r.a.createElement("div", {
                        className: "has_tit"
                    }, r.a.createElement("span", {
                        className: "s_tit"
                    }, a("teamgroup.folder.header")), s ? r.a.createElement("span", {
                        className: "txt"
                    }, "(", r.a.createElement("em", {
                        className: "point"
                    }, Object(Tn.e)(i)), " GB)") : r.a.createElement("span", {
                        className: "txt"
                    }, a("common.notuse")))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: t
                    })))
                };

            function Dr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Gr(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Gr(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Gr(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Lr = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Pr = [{
                    label: "mmbr.lbl.total",
                    value: "NONE"
                }, {
                    label: "org.restoreorgdata.filter.opn.possible",
                    value: "AVAILABLE"
                }, {
                    label: "org.restoreorgdata.filter.opn.complete",
                    value: "SUCCESS"
                }],
                Fr = function() {
                    var e = Object(l.a)().t,
                        t = Object(ir.a)(),
                        n = t.keyword,
                        c = t.openSearch,
                        i = t.shouldSearch,
                        u = t.setKeyword,
                        m = t.closeSearch,
                        f = Dr(Object(a.useState)(1), 2),
                        p = f[0],
                        g = f[1],
                        y = Dr(Object(a.useState)("ASC"), 2),
                        E = y[0],
                        h = y[1],
                        O = Dr(Object(a.useState)("DELETE_DATE"), 2),
                        N = O[0],
                        _ = O[1],
                        k = Dr(Object(a.useState)("NONE"), 2),
                        C = k[0],
                        x = k[1],
                        S = function(e) {
                            g(1), x(e)
                        },
                        w = Object(a.useRef)(!1),
                        I = Object(a.useRef)(null),
                        A = "NONE" !== C,
                        R = n,
                        U = Dr(Object(a.useState)(0), 2),
                        T = U[0],
                        M = U[1],
                        D = Dr(Object(a.useState)([]), 2),
                        G = D[0],
                        L = D[1],
                        P = Dr(Object(a.useState)(), 2),
                        F = P[0],
                        q = P[1],
                        K = Dr(Object(a.useState)(), 2),
                        Q = K[0],
                        B = K[1],
                        V = Dr(Object(a.useState)(), 2),
                        H = V[0],
                        W = V[1],
                        z = Object(or.a)(G),
                        $ = z.onCheckItem,
                        X = z.checkedAll,
                        Y = z.checkedItems,
                        J = z.onChangeAll,
                        Z = z.hasChecked,
                        ee = z.removeCheckedItem,
                        te = z.getIsChecked,
                        ne = Object(Me.c)((function() {
                            return o.f.getDomainSyncConfigs()
                        })),
                        ae = Object(Ba.e)((function() {
                            return r.a.createElement("button", {
                                type: "button",
                                className: "btn_close",
                                onClick: function() {
                                    return ae.close()
                                }
                            }, e("common.close"))
                        })),
                        re = function() {
                            o.f.getGroupRemoved({
                                filterType: C,
                                keyword: n,
                                maxResults: 15,
                                page: p,
                                sortDirection: E,
                                sortField: N
                            }).then((function(e) {
                                var t = e.data.results;
                                if (0 === t.length && p > 1) {
                                    var n = Math.ceil(e.data.totalCount / 15);
                                    g(Math.max(n, 1))
                                } else L(t.map((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        id: e.restoreId
                                    })
                                }))), M(e.data.totalCount)
                            }))
                        };
                    Object(a.useEffect)((function() {
                        re()
                    }), [C, N, E, n, p]), Object(a.useEffect)((function() {
                        var e = I.current;
                        e && (e.scrollTop = 0);
                        var t = document.querySelector(".contents.sub.member");
                        t && (t.scrollTop = 0)
                    }), [G]);
                    var le = function(e) {
                            return Lr(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, o.f.getDetailsGroupRemoved(e);
                                        case 2:
                                            n = t.sent, a = n.data, q(a);
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        ce = function(e) {
                            ae.open({
                                id: e
                            })
                        },
                        oe = Object(a.useCallback)((function(e) {
                            u(e), g(1)
                        }), []),
                        ie = Object(a.useCallback)((function(e) {
                            g(e)
                        }), []),
                        se = Object(a.useCallback)((function(e, t) {
                            e !== N ? (h("ASC"), _(e)) : h("ASC" === t ? Er[0] : "ASC")
                        }), [E, N]);
                    return r.a.createElement(d.d, {
                        className: "member fix_layout",
                        title: e("grp.restore.pgtit"),
                        guide: "/adm-mbr-grp-data-qm"
                    }, r.a.createElement("section", {
                        className: "fix_contents"
                    }, !!Z && r.a.createElement("div", {
                        className: "editing_bar",
                        style: {
                            display: "block"
                        }
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return Lr(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!w.current) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 2:
                                            return t.prev = 2, t.next = 5, Object(s.c)((function(t, n) {
                                                return {
                                                    type: "alert",
                                                    title: e("grp.restore.alert.confirmdel.tit"),
                                                    description: e("grp.restore.alert.confirmdel.desc"),
                                                    onCancel: n,
                                                    onDelete: t
                                                }
                                            }));
                                        case 5:
                                            return t.next = 7, o.f.deleteGroupRemoved(Y.map((function(e) {
                                                return e.id
                                            })));
                                        case 7:
                                            ee("ALL"), re(), Object(b.a)(e("grp.restore.toast.deleted")), w.current = !1, t.next = 16;
                                            break;
                                        case 13:
                                            t.prev = 13, t.t0 = t.catch(2), (null === t.t0 || void 0 === t.t0 ? void 0 : t.t0.message) ? Object(s.c)({
                                                title: r.a.createElement("p", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: e("mmbr.dash.device.error")
                                                    }
                                                }),
                                                onConfirm: s.c.close
                                            }) : s.c.close();
                                        case 16:
                                            return t.prev = 16, w.current = !1, t.finish(16);
                                        case 19:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [2, 13, 16, 19]
                                ])
                            })))
                        }
                    }, e("audit.log.note.action.note_delete")), r.a.createElement("button", {
                        type: "button",
                        onClick: function() {
                            return ee("ALL")
                        }
                    }, e("common.cancel"))), i && r.a.createElement(br, {
                        keyword: n,
                        onChangKeyword: oe,
                        onBack: m
                    }), F && r.a.createElement(Tr, {
                        onClose: function() {
                            return q(void 0)
                        },
                        data: F
                    }), Q && r.a.createElement(Mr, {
                        onClose: function() {
                            return B(void 0)
                        },
                        data: Q
                    }), H && r.a.createElement(Ar, Object.assign({}, H, {
                        onClose: function(e) {
                            W(void 0), e && re()
                        }
                    })), r.a.createElement("div", {
                        className: "fix_head"
                    }, !R && r.a.createElement("div", {
                        className: "list_head"
                    }, r.a.createElement("h1", null, r.a.createElement("span", {
                        className: "group_name"
                    }, C && "NONE" !== C ? r.a.createElement(r.a.Fragment, null, e("SUCCESS" === C ? "org.restoreorgdata.filter.opn.complete" : "org.restoreorgdata.filter.opn.possible")) : r.a.createElement(r.a.Fragment, null, e("mmbr.lbl.total")), r.a.createElement("em", {
                        className: "cnt"
                    }, T))), r.a.createElement(yr, {
                        handleGroupType: S,
                        onClickSearch: c,
                        data: Pr
                    })), R && r.a.createElement(vr, {
                        keyword: n,
                        totalCount: T,
                        onClose: function() {
                            u(""), S("NONE")
                        },
                        onReset: c
                    })), r.a.createElement("div", {
                        className: "fix_body"
                    }, r.a.createElement(jr, {
                        sortOrder: E,
                        sortType: N,
                        handleSort: se,
                        onCheckAll: J,
                        checked: !!X,
                        canOrderUsage: !R
                    }), r.a.createElement("div", {
                        className: "lw_table_scroll",
                        ref: I
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, G.map((function(e) {
                        return r.a.createElement(_r, Object.assign({
                            key: e.id,
                            data: e,
                            keyword: n,
                            checked: te(e.id)
                        }, e, {
                            external: "EXTERNAL" === e.groupType,
                            onCheckItem: $,
                            onClickItem: le,
                            onClickMasterName: ce,
                            onClickRestoreResult: (t = e.mailUse, function(e) {
                                return Lr(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                    var a, r;
                                    return regeneratorRuntime.wrap((function(n) {
                                        for (;;) switch (n.prev = n.next) {
                                            case 0:
                                                return n.next = 2, o.f.getRestoreResult(e);
                                            case 2:
                                                a = n.sent, r = a.data, B(Object.assign(Object.assign({}, r), {
                                                    mailUse: t
                                                }));
                                            case 5:
                                            case "end":
                                                return n.stop()
                                        }
                                    }), n)
                                })))
                            }),
                            onClickRestoreButton: function(e) {
                                W(e)
                            },
                            groupSync: null == ne ? void 0 : ne.groupSync
                        }));
                        var t
                    })), !T && !A && (R ? r.a.createElement(j.h, {
                        icon: "search",
                        title: e("org.noresult.desc")
                    }) : r.a.createElement(j.h, {
                        icon: "data",
                        title: e("grp.restore.emptytxt")
                    })), !T && A && r.a.createElement("div", {
                        className: "lw_tr empty"
                    }, r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "msg"
                    }, r.a.createElement("p", null, e("mmbr.list.emptytxt.filter")))))))), Z && r.a.createElement("div", {
                        className: "selected_list_box"
                    }, r.a.createElement("div", {
                        className: "count"
                    }, r.a.createElement("span", null, e("mmbr.selected.status", {
                        N: Y.length
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove_all",
                        onClick: function() {
                            return ee("ALL")
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, e("groupcompany.blind.cancelselectall.btn")))), r.a.createElement("ul", {
                        className: "selected_list"
                    }, Y.map((function(t) {
                        return r.a.createElement("li", {
                            key: t.id
                        }, r.a.createElement(j.b, {
                            className: v()("item groups", {
                                external: "EXTERNAL" === t.groupType
                            })
                        }, t.groupName), r.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: function() {
                                return ee(t.id)
                            }
                        }, e("common.delete")))
                    }))))), !!T && r.a.createElement(cr.c, {
                        onChangePage: ie,
                        page: p,
                        itemTotal: T,
                        itemMaxCountPerPage: 15
                    }))
                },
                qr = n(47),
                Kr = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                Qr = function(e) {
                    var t = e.groups,
                        n = e.onClose,
                        a = e.onDownload,
                        c = Object(l.a)().t,
                        o = W(t),
                        i = o.data,
                        s = o.updateData,
                        u = o.onClickDownload;
                    return r.a.createElement(w.a, null, r.a.createElement(S.a, {
                        className: "ly_common ly_page ly_download_list"
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, c("mmbr.group.download")), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: n
                    }, c("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return Kr(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, u();
                                        case 2:
                                            a();
                                        case 3:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, c("common.download"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "desc"
                    }, r.a.createElement(E.a, {
                        i18nKey: "mmbr.group.download.selected.group.desc",
                        values: {
                            n: t.length
                        },
                        components: [r.a.createElement("span", {
                            key: "0",
                            className: "count"
                        })]
                    })), r.a.createElement("div", {
                        className: "download_option_box"
                    }, r.a.createElement("dl", null, r.a.createElement("dt", null, c("common.download.format.lbl")), r.a.createElement("dd", null, r.a.createElement(N, {
                        data: i,
                        updateData: s
                    })), r.a.createElement("dt", null, c("common.download.data.lbl")), r.a.createElement("dd", null, r.a.createElement(O, {
                        data: i,
                        updateData: s
                    }))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: n
                    }, c("common.close"))))
                },
                Br = n(29),
                Vr = ["DESC", "ASC"],
                Hr = ["NAME", "REGISTER_DATE", "USE_GB", "MESSAGE_LAST_USED"],
                Wr = {
                    ASC: "asc",
                    DESC: "desc"
                },
                zr = function(e) {
                    var t = e.type,
                        n = e.currentOrder,
                        a = void 0 === n ? "DESC" : n,
                        l = e.label,
                        c = void 0 === l ? "" : l,
                        o = e.currentType,
                        i = void 0 === o ? "REGISTER_DATE" : o,
                        s = e.onClickSortType,
                        u = void 0 === s ? P.a.noop : s,
                        m = e.canOrder,
                        d = t === i,
                        f = d ? Wr[a] : Wr.DESC;
                    return void 0 === m || m ? r.a.createElement(j.b, {
                        className: v()(f, {
                            on: d
                        }),
                        onClick: function() {
                            u(t, a)
                        }
                    }, c) : r.a.createElement(r.a.Fragment, null, c)
                },
                $r = function(e) {
                    var t = e.sortOrder,
                        n = void 0 === t ? "DESC" : t,
                        a = e.sortType,
                        c = void 0 === a ? "REGISTER_DATE" : a,
                        o = e.handleSort,
                        i = e.onCheckAll,
                        s = e.checked,
                        u = e.showsUsage,
                        d = void 0 === u || u,
                        f = e.canOrderUsage,
                        p = void 0 === f || f,
                        b = e.canOrderRecentMessageUsage,
                        g = void 0 === b || b,
                        v = Object(l.a)().t,
                        y = Object(m.e)().data,
                        E = y.region,
                        h = y.gsaasProducts,
                        O = Br.a.GOV || "kr" === E && h.isPaid;
                    return r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist_head"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th check"
                    }, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "check_all_group",
                        onChange: i,
                        checked: s
                    }), r.a.createElement("label", {
                        htmlFor: "check_all_group"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, v("org.blind.selectall.lbl")))), r.a.createElement("div", {
                        className: "lw_th profile"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, v("org.blind.orgprofile.lbl"))), r.a.createElement("div", {
                        className: "lw_th group"
                    }, r.a.createElement(zr, {
                        label: v("grp.info.lbl.groupname"),
                        type: Hr[0],
                        currentType: c,
                        currentOrder: n,
                        onClickSortType: o
                    })), r.a.createElement("div", {
                        className: "lw_th leader"
                    }, v("grp.lbl.master")), O && r.a.createElement("div", {
                        className: "lw_th membership"
                    }, v("dynamic.membershiprule")), d && r.a.createElement("div", {
                        className: "lw_th user_storage"
                    }, r.a.createElement(zr, {
                        label: v("grp.lbl.usedstorage"),
                        type: Hr[2],
                        currentType: c,
                        currentOrder: n,
                        onClickSortType: o,
                        canOrder: p
                    })), r.a.createElement("div", {
                        className: "lw_th last_date"
                    }, v("grp.lbl.lastusedate"), r.a.createElement(zr, {
                        label: r.a.createElement(Qn.d, {
                            direction: "right_top"
                        }, v("grp.tooltip.lastusedate")),
                        type: Hr[3],
                        currentType: c,
                        currentOrder: n,
                        onClickSortType: o,
                        canOrder: g
                    })), r.a.createElement("div", {
                        className: "lw_th reg_date"
                    }, r.a.createElement(zr, {
                        label: v("grp.lbl.createdate"),
                        type: Hr[1],
                        currentType: c,
                        currentOrder: n,
                        onClickSortType: o
                    }))))
                },
                Xr = function(e) {
                    var t = e.keyword,
                        n = void 0 === t ? "" : t,
                        c = e.id,
                        o = e.name,
                        i = void 0 === o ? "" : o,
                        s = e.photoUrl,
                        d = void 0 === s ? "" : s,
                        f = e.managerCount,
                        p = void 0 === f ? 0 : f,
                        b = e.memberCount,
                        g = void 0 === b ? 0 : b,
                        y = e.managerName,
                        E = void 0 === y ? "" : y,
                        h = e.registerDate,
                        O = void 0 === h ? "" : h,
                        N = e.recentMessageUpdateDate,
                        j = void 0 === N ? "" : N,
                        _ = e.usage,
                        k = void 0 === _ ? 0 : _,
                        C = e.useDynamicMembership,
                        x = void 0 !== C && C,
                        S = e.display,
                        w = void 0 === S || S,
                        I = e.external,
                        A = void 0 !== I && I,
                        R = e.checked,
                        U = void 0 !== R && R,
                        T = e.onCheckItem,
                        M = void 0 === T ? function() {} : T,
                        D = e.onClickItem,
                        G = void 0 === D ? function() {} : D,
                        L = e.checkDisabled,
                        P = e.showsUsage,
                        F = void 0 === P || P,
                        q = Object(l.a)().t,
                        K = Object(m.e)().data,
                        Q = K.region,
                        B = K.gsaasProducts,
                        V = u.e || u.g || "kr" === Q && B.isPaid,
                        H = Object(a.useRef)(null),
                        W = Object(a.useRef)(null),
                        z = p <= 1 ? E : q("org.restoreorgdata.step2.grp.master.total", {
                            masterName: E,
                            N: p - 1
                        });
                    return r.a.createElement("div", {
                        className: v()("lw_tr", {
                            selected: U
                        }),
                        onClick: function(e) {
                            var t = e.target;
                            t !== W.current && t !== H.current && G({
                                id: c,
                                isExternal: A
                            })
                        }
                    }, " ", r.a.createElement("div", {
                        className: "lw_td check"
                    }, r.a.createElement("input", {
                        ref: H,
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: c.toString(),
                        checked: U,
                        disabled: L,
                        onChange: function() {
                            M({
                                name: i,
                                id: c,
                                external: A
                            }, !U)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: c.toString(),
                        ref: W
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, q("archive.search.select")))), r.a.createElement("div", {
                        className: "lw_td profile"
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: d,
                        alt: ""
                    }))), r.a.createElement("div", {
                        className: "lw_td group"
                    }, r.a.createElement("span", {
                        className: "ellipsis_cover"
                    }, A && r.a.createElement("span", {
                        className: "ico_lineworks"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, q("grp.btn.add.opn.extgrp"))), r.a.createElement("strong", {
                        className: "ellipsis_element",
                        title: i
                    }, n ? r.a.createElement(Lt.a, {
                        keyword: n
                    }, i) : i), r.a.createElement("span", {
                        className: "cnt"
                    }, g), w || r.a.createElement("span", {
                        className: "ico_lock"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, q("org.blind.lock.lbl"))))), r.a.createElement("div", {
                        className: "lw_td leader"
                    }, r.a.createElement("span", {
                        className: "ellipsis_element",
                        title: z
                    }, r.a.createElement("span", null, z))), V && r.a.createElement("div", {
                        className: "lw_td membership"
                    }, r.a.createElement("span", null, q(x ? "dynamic.membershiprule.use" : "dynamic.membershiprule.not.use"))), F && r.a.createElement("div", {
                        className: "lw_td user_storage"
                    }, r.a.createElement("span", null, Object(Tn.e)(k), "GB")), r.a.createElement("div", {
                        className: "lw_td last_date"
                    }, r.a.createElement("span", null, j ? Object(Tn.f)(j, "yyyy.MM.dd") : q("common.notuse"))), r.a.createElement("div", {
                        className: "lw_td reg_date"
                    }, r.a.createElement("span", null, Object(Tn.f)(O, "yyyy.MM.dd"))))
                },
                Yr = function(e) {
                    var t = e.items,
                        n = e.onClickDelete,
                        a = Object(l.a)().t;
                    return r.a.createElement("div", {
                        className: "selected_list_box"
                    }, r.a.createElement("div", {
                        className: "count"
                    }, r.a.createElement("span", null, a("mmbr.selected.status", {
                        N: null == t ? void 0 : t.length
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove_all",
                        onClick: function() {
                            n("ALL")
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, a("groupcompany.blind.cancelselectall.btn")))), r.a.createElement("ul", {
                        className: "selected_list"
                    }, null == t ? void 0 : t.map((function(e) {
                        return r.a.createElement("li", {
                            key: e.id
                        }, r.a.createElement("a", {
                            className: v()("item groups", {
                                external: e.external
                            })
                        }, e.name), r.a.createElement("button", {
                            type: "button",
                            className: "btn_delete",
                            onClick: (t = e.id, function() {
                                n(t)
                            })
                        }, a("common.delete")));
                        var t
                    }))))
                },
                Jr = function(e) {
                    var t = e.quotaSize,
                        n = void 0 === t ? 0 : t,
                        a = e.toUnit,
                        c = void 0 === a ? "GB" : a,
                        o = e.baseUnit,
                        i = void 0 === o ? "GB" : o,
                        s = Object(l.a)().t,
                        u = Object(Tn.g)(n, c, i, 2);
                    return r.a.createElement("span", {
                        className: "group_name",
                        dangerouslySetInnerHTML: {
                            __html: s("org.lbl.storage.inuse.total", {
                                N: '<em class="cnt">'.concat(u, "</em>")
                            })
                        }
                    })
                };

            function Zr(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return el(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? el(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function el(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var tl = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, l) {
                        function c(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                l(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                nl = [{
                    label: "mmbr.device.tabtit.all",
                    value: ""
                }, {
                    label: "grp.btn.add.opn.grp",
                    value: "INTERNAL"
                }, {
                    label: "grp.btn.add.opn.extgrp",
                    value: "EXTERNAL"
                }],
                al = function(e) {
                    var t = e.forceRemoveCheckedItem,
                        n = e.forceUpdate,
                        c = void 0 === n ? 0 : n,
                        i = e.initPage,
                        s = void 0 === i ? 0 : i,
                        d = e.isInternalGroupCreatable,
                        p = e.handleGroup,
                        g = e.onSearchMode,
                        v = void 0 === g ? P.a.noop : g,
                        E = Object(l.a)().t,
                        h = Object(y.a)().isFreePlan,
                        O = Zr(Object(a.useState)("DESC"), 2),
                        N = O[0],
                        k = O[1],
                        C = Zr(Object(a.useState)("REGISTER_DATE"), 2),
                        x = C[0],
                        S = C[1],
                        w = Zr(Object(a.useState)(1), 2),
                        I = w[0],
                        A = w[1],
                        R = Object(ir.a)(),
                        U = R.keyword,
                        T = R.openSearch,
                        M = R.shouldSearch,
                        D = R.setKeyword,
                        G = R.closeSearch,
                        F = Zr(Object(a.useState)({}), 2),
                        K = F[0],
                        Q = F[1],
                        B = function(e) {
                            A(1), Q(Object.assign(Object.assign({}, K), {
                                groupType: e
                            }))
                        },
                        V = Zr(Object(a.useState)(0), 2),
                        H = V[0],
                        W = V[1],
                        z = Zr(Object(a.useState)([]), 2),
                        $ = z[0],
                        X = z[1],
                        Y = Zr(Object(a.useState)(0), 2),
                        J = Y[0],
                        Z = Y[1],
                        ee = Zr(Object(a.useState)(!1), 2),
                        te = ee[0],
                        ae = ee[1],
                        re = Object(a.useRef)(null),
                        ce = Object(a.useRef)(!1),
                        oe = Object(or.a)($, (function(e) {
                            return !!e.external || d
                        })),
                        ie = oe.onCheckItem,
                        se = oe.checkedAll,
                        ue = oe.checkedItems,
                        me = oe.onChangeAll,
                        de = oe.hasChecked,
                        fe = oe.removeCheckedItem,
                        pe = oe.getIsChecked,
                        be = Object.values(K),
                        ge = !!K.groupType,
                        ve = U || K.groupType || !!be.length && be.some((function(e) {
                            return !!e
                        })),
                        ye = Object(m.e)(),
                        Ee = ye.ui,
                        he = ye.data,
                        Oe = he.domainSyncConfig,
                        Ne = he.gsaasProducts,
                        je = Ee.view === m.d.SMALL,
                        _e = (null == Oe ? void 0 : Oe.groupSync) || {},
                        ke = Object(a.useRef)(!1),
                        Ce = u.e || Ne.has([f.e.CORE, f.e.WORKS]),
                        xe = Object(a.useCallback)((function(e) {
                            D(e), A(1)
                        }), []),
                        Se = Object(a.useCallback)((function(e) {
                            Q(e), A(1)
                        }), []),
                        we = Object(a.useCallback)((function(e) {
                            A(e)
                        }), []),
                        Ie = Object(a.useCallback)((function(e, t) {
                            e !== x ? (k("DESC"), S(e)) : k("DESC" === t ? Vr[1] : "DESC")
                        }), [N, x]),
                        Ae = function(e) {
                            le.a.show();
                            var t = Boolean(U),
                                n = !Object(L.isEmpty)(K),
                                a = !t && !n || "USE_GB" !== x && "MESSAGE_LAST_USED" !== x ? x : "REGISTER_DATE";
                            o.f.getGroups(Object.assign(Object.assign(Object.assign({}, qr.a), {
                                maxResults: 10,
                                direction: N,
                                sortField: a,
                                page: I,
                                keyword: U
                            }), K)).then((function(t) {
                                var n = t.data;
                                X(n.results), Z(n.totalCount), S(a), (null == e ? void 0 : e.onResponse) && e.onResponse()
                            })).finally((function() {
                                le.a.hide()
                            }))
                        };
                    return Object(a.useLayoutEffect)((function() {
                        Ae(), o.f.getGroupsTotalUsage().then((function(e) {
                            var t = e.data;
                            t && W(t)
                        }))
                    }), []), Object(a.useEffect)((function() {
                        ce.current ? Ae({
                            onResponse: function() {
                                je ? window.scrollTo(0, 0) : re.current && (re.current.scrollTop = 0)
                            }
                        }) : ce.current = !0
                    }), [N, x, I, U, K, c, je]), Object(a.useEffect)((function() {
                        1 === I ? Ae() : A(1)
                    }), [s]), Object(a.useEffect)((function() {
                        fe(t)
                    }), [t]), Object(a.useEffect)((function() {
                        v(M)
                    }), [M]), r.a.createElement(r.a.Fragment, null, r.a.createElement("section", {
                        className: "fix_contents"
                    }, !!de && r.a.createElement("div", {
                        className: "editing_bar",
                        style: {
                            display: "block"
                        }
                    }, !je && r.a.createElement(Qn.a, {
                        type: "freeplan",
                        isHoverEnabled: h("member"),
                        direction: "right_bottom"
                    }, r.a.createElement("button", {
                        type: "button",
                        disabled: h("member"),
                        onClick: function() {
                            return tl(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, o.f.checkGroupDownloadInProgress();
                                        case 2:
                                            if (t = e.sent, !t.data) {
                                                e.next = 7;
                                                break
                                            }
                                            return Object(q.c)(), e.abrupt("return");
                                        case 7:
                                            if (!(ue.length > 1e3)) {
                                                e.next = 10;
                                                break
                                            }
                                            return Object(_.a)(), e.abrupt("return");
                                        case 10:
                                            ae(!0);
                                        case 11:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, E("mmbr.group.download"))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_reject",
                        disabled: !_e,
                        onClick: function() {
                            ke.current || Object(ne.a)({}).then((function() {
                                ke.current = !0, o.f.deleteGroups(ue.map((function(e) {
                                    return e.id
                                }))).finally((function() {
                                    Object(b.a)(E("grp.toast.deleted")), fe("ALL"), setTimeout((function() {
                                        Ae(), ke.current = !1
                                    }), 700)
                                }))
                            }))
                        }
                    }, E("common.delete"))), M && r.a.createElement(br, {
                        keyword: U,
                        onChangeDetail: Se,
                        onChangKeyword: xe,
                        onBack: G,
                        enableDetailSearch: !0
                    }), r.a.createElement("div", {
                        className: "fix_head"
                    }, !ve && r.a.createElement("div", {
                        className: "list_head"
                    }, r.a.createElement("h1", null, r.a.createElement("span", {
                        className: "group_name",
                        dangerouslySetInnerHTML: {
                            __html: E("archive.down.result_desc", {
                                n: '<em class="cnt">'.concat(J, "</em>"),
                                interpolation: {
                                    escapeValue: !1
                                }
                            })
                        }
                    }), Ce && r.a.createElement(Jr, {
                        quotaSize: H
                    })), r.a.createElement(yr, {
                        handleGroupType: B,
                        onClickSearch: T,
                        data: nl,
                        showsFilters: Ce && !u.e
                    })), ve && r.a.createElement(vr, {
                        keyword: U,
                        totalCount: J,
                        name: K.name,
                        email: K.email,
                        groupType: K.groupType,
                        userName: K.userName,
                        onClose: function() {
                            D(""), B(""), Q({})
                        },
                        onReset: T
                    })), r.a.createElement("div", {
                        className: "fix_body",
                        ref: re
                    }, r.a.createElement($r, {
                        sortOrder: N,
                        sortType: x,
                        handleSort: Ie,
                        onCheckAll: me,
                        checked: !!se,
                        showsUsage: Ce,
                        canOrderUsage: !ve,
                        canOrderRecentMessageUsage: !ve
                    }), r.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols_memberlist"
                    }, $.map((function(e) {
                        return r.a.createElement(Xr, Object.assign({
                            key: e.id,
                            keyword: K.name || U,
                            checked: pe(e.id)
                        }, e, {
                            onCheckItem: ie,
                            onClickItem: p,
                            checkDisabled: !e.external && !d,
                            showsUsage: Ce
                        }))
                    })), !J && !ge && (ve ? r.a.createElement(j.h, {
                        icon: "search",
                        desc: E("mmbr.list.emptytxt.search")
                    }) : r.a.createElement(j.h, {
                        icon: "data",
                        title: E("grp.emptytxttitle"),
                        desc: E("grp.emptytxtdesc")
                    })), !J && ge && r.a.createElement("div", {
                        className: "lw_tr empty"
                    }, r.a.createElement("div", {
                        className: "lw_td"
                    }, r.a.createElement("div", {
                        className: "msg"
                    }, r.a.createElement("p", null, E("mmbr.list.emptytxt.filter")))))))), de && r.a.createElement(Yr, {
                        items: ue,
                        onClickDelete: fe
                    })), !!J && r.a.createElement(cr.c, {
                        onChangePage: we,
                        page: I,
                        itemTotal: J,
                        itemMaxCountPerPage: 10
                    }), te && r.a.createElement(Qr, {
                        groups: ue.map((function(e) {
                            return {
                                id: e.id,
                                name: e.name,
                                isExternal: e.external
                            }
                        })),
                        onClose: function() {
                            return ae(!1)
                        },
                        onDownload: function() {
                            fe("ALL"), ae(!1)
                        }
                    }))
                },
                rl = function(e) {
                    var t = e.createInternalGroup,
                        n = e.createExternalGroup,
                        a = Object(l.a)().t,
                        c = void 0 !== t,
                        o = void 0 !== n;
                    return c && o ? r.a.createElement(Ke.a, {
                        className: "lw_btn_drop",
                        label: a("grp.btn.add.opn.tit")
                    }, c && r.a.createElement(Ke.a.Item, {
                        onClick: t
                    }, a("grp.btn.add.opn.grp")), o && r.a.createElement(Ke.a.Item, {
                        onClick: n
                    }, a("grp.btn.add.opn.extgrp"))) : c ? r.a.createElement("button", {
                        className: v()({
                            lw_btn: !u.e,
                            lw_btn_point: u.e
                        }),
                        type: "button",
                        onClick: t
                    }, a("grp.add.lyrtit"), r.a.createElement("i", {
                        className: "blind"
                    }, a("grp.add.lyrtit"))) : o ? r.a.createElement("button", {
                        className: "lw_btn",
                        type: "button",
                        onClick: n
                    }, a("grp.add.lyrtit"), r.a.createElement("i", {
                        className: "blind"
                    }, a("grp.add.lyrtit"))) : r.a.createElement(r.a.Fragment, null)
                },
                ll = function(e) {
                    var t = e.isRestoreAvailable,
                        n = e.createInternalGroup,
                        a = e.createExternalGroup,
                        o = Object(l.a)().t,
                        i = Object(c.h)();
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement(Ke.a, {
                        className: "lw_btn_drop btn_more",
                        label: o("customize.mobileapp.more")
                    }, t && r.a.createElement(Ke.a.Item, {
                        onClick: function() {
                            return i.push("#restore")
                        }
                    }, o("grp.restore.pgtit")), r.a.createElement(Ke.a.Item, {
                        onClick: function() {
                            return i.push("#download")
                        }
                    }, o("mmbr.group.download"))), r.a.createElement(rl, {
                        createInternalGroup: n,
                        createExternalGroup: a
                    }))
                };

            function cl(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, l, c, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (l = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = l.call(n)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ol(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ol(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ol(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var il = function(e, t, n, a) {
                return new(n || (n = Promise))((function(r, l) {
                    function c(e) {
                        try {
                            i(a.next(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function o(e) {
                        try {
                            i(a.throw(e))
                        } catch (e) {
                            l(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, o)
                    }
                    i((a = a.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e = Object(l.a)().t,
                    t = Object(m.e)().data,
                    n = t.isGsaas,
                    g = t.gsaasProducts,
                    v = bt().data,
                    y = Object(c.h)(),
                    E = cl(Object(a.useState)({}), 2),
                    h = E[0],
                    O = E[1],
                    N = cl(Object(a.useState)(void 0), 2),
                    j = N[0],
                    _ = N[1],
                    k = !v || !v.groupSync,
                    C = !u.e && (!v || (!n || g.hasCore) && v.externalCreate),
                    x = u.e || g.has([f.e.CORE, f.e.WORKS]),
                    S = Object(a.useCallback)((function() {
                        _(void 0)
                    }), []),
                    w = Object(a.useCallback)((function() {
                        _({
                            groupType: "INTERNAL"
                        })
                    }), []),
                    I = Object(a.useCallback)((function() {
                        return il(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var n;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, o.f.getExternalMessageConfig();
                                    case 2:
                                        n = t.sent, n.worksAtEnable ? _({
                                            groupType: "EXTERNAL"
                                        }) : Object(s.c)({
                                            title: e("grp.external.alert.disabled.tit"),
                                            onConfirm: function() {
                                                s.c.close(), y.push("/service/message/external")
                                            },
                                            onCancel: s.c.close
                                        });
                                    case 5:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }), []),
                    A = cl(Object(a.useState)(0), 2),
                    R = A[0],
                    U = A[1],
                    T = cl(Object(a.useState)(0), 2),
                    M = T[0],
                    D = T[1],
                    G = cl(Object(a.useState)(0), 2),
                    L = G[0],
                    P = G[1],
                    F = Object(a.useCallback)((function(e) {
                        O({}), "number" == typeof e ? (P(e), setTimeout((function() {
                            U((function(e) {
                                return e + 1
                            }))
                        }), 700)) : U((function(e) {
                            return e + 1
                        }))
                    }), []),
                    q = Object(a.useCallback)((function() {
                        setTimeout((function() {
                            U((function(e) {
                                return e + 1
                            })), Object(b.a)(e("grp.internal.alert.added.tit"))
                        }), 500)
                    }), []),
                    K = Object(a.useCallback)((function() {
                        D((function(e) {
                            return e + 1
                        }))
                    }), []),
                    Q = null == h ? void 0 : h.id,
                    B = cl(Object(a.useState)(!1), 2),
                    V = B[0],
                    H = B[1];
                Object(p.c)((function() {
                    return V
                }));
                return r.a.createElement(d.c, {
                    breadcrumbs: [{
                        label: e("mmbr.pgtit")
                    }],
                    banners: (null == v ? void 0 : v.groupSync) ? [i.b.ORGUNIT_SYNC_STRICT] : void 0
                }, r.a.createElement(d.b, {
                    title: e("grp.btn.add.opn.grp"),
                    guide: "/adm-mbrgrp-qm",
                    className: "member fix_layout",
                    headless: V,
                    task: r.a.createElement(ll, {
                        isRestoreAvailable: x,
                        createInternalGroup: k ? w : void 0,
                        createExternalGroup: C ? I : void 0
                    })
                }, r.a.createElement(al, {
                    forceRemoveCheckedItem: L,
                    forceUpdate: R,
                    initPage: M,
                    isInternalGroupCreatable: k,
                    handleGroup: function(e) {
                        O(e)
                    },
                    onSearchMode: function(e) {
                        H(e)
                    }
                })), r.a.createElement(d.e, {
                    hash: "#download"
                }, r.a.createElement(X, null)), x && r.a.createElement(d.e, {
                    hash: "#restore",
                    onClose: K
                }, r.a.createElement(Fr, null)), Q && r.a.createElement(lr, Object.assign({}, h, {
                    onClose: F
                })), j && r.a.createElement(Sa, {
                    onClose: S,
                    onSave: q,
                    createContinue: "EXTERNAL" === j.groupType ? I : w,
                    data: j
                }))
            }
        }
    }
]);
//# sourceMappingURL=1265.3a2a92104d0e9f29a423.js.map