(window.webpackJsonp = window.webpackJsonp || []).push([
    [1250], {
        1954: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(214),
                s = n(1706);
            t.a = function(e) {
                var t = e.id,
                    n = e.item,
                    l = Object(a.useContext)(s.a),
                    i = l.initialized,
                    o = l.selectedIds,
                    u = l.enable,
                    m = l.disable,
                    d = l.select,
                    f = l.unselect,
                    p = l.setItem,
                    b = o.includes(t);
                return Object(a.useEffect)((function() {
                    if (void 0 !== i) return u(t), p(t, n),
                        function() {
                            return m(t)
                        }
                }), [i]), r.a.createElement(c.s.CheckboxCell, {
                    checked: o.includes(t),
                    onChange: function() {
                        b ? f(t) : d(t)
                    }
                })
            }
        },
        1955: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(214),
                s = n(1706);
            t.a = function(e) {
                var t = e.type,
                    n = Object(a.useContext)(s.a),
                    l = n.isAllSelected,
                    i = n.selectEnabledAll,
                    o = n.unselectEnabledAll;
                return r.a.createElement(c.s.CheckboxCell, {
                    type: t,
                    checked: l,
                    onChange: function() {
                        l ? o() : i()
                    }
                })
            }
        },
        2139: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(214),
                s = n(139),
                l = n(31),
                i = n(15);
            t.a = function() {
                var e = Object(s.a)().t,
                    t = Object(l.h)(),
                    n = Object(i.e)().data.partnership;
                return r.a.createElement("div", {
                    className: "lwds_empty"
                }, r.a.createElement("i", {
                    className: "lwds_icon_data"
                }), r.a.createElement("strong", {
                    className: "lwds_empty_title"
                }, e("licenseManage.product.zero.title")), r.a.createElement("p", {
                    className: "lwds_empty_desc"
                }, e("licenseManage.product.zero.desc")), !n && r.a.createElement(c.d, {
                    label: e("usagestatus.product.zero.btn"),
                    onClick: function() {
                        return t.push("/billing/apply-product")
                    }
                }))
            }
        },
        2590: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "HASH_LICENSE_DETAIL", (function() {
                return ve
            })), n.d(t, "default", (function() {
                return Ee
            }));
            var a = n(0),
                r = n.n(a),
                c = n(139),
                s = n(46),
                l = n(141),
                i = n(69),
                o = n(15),
                u = n(175),
                m = n(1693),
                d = n(4),
                f = n(108),
                p = n(1944),
                b = n(1735),
                v = n(1707),
                E = n(214),
                g = n(1703),
                y = n(44),
                h = n(1706),
                N = n(1955),
                O = function(e) {
                    var t = e.onRemove,
                        n = Object(c.a)().t;
                    return r.a.createElement("div", {
                        className: "lwds_table_edit_action"
                    }, r.a.createElement("div", {
                        className: "lwds_button_cover"
                    }, r.a.createElement(E.d, {
                        label: n("licenseManage.remove"),
                        color: "red",
                        onClick: t
                    })))
                },
                _ = function(e) {
                    var t = e.onClickAssign,
                        n = Object(c.a)().t;
                    return r.a.createElement("div", {
                        className: "lwds_empty"
                    }, r.a.createElement("i", {
                        className: "lwds_icon_data"
                    }), r.a.createElement("strong", {
                        className: "lwds_empty_title"
                    }, n("licenseManage.licenseAssign.noAssign")), r.a.createElement("p", {
                        className: "lwds_empty_desc"
                    }, n("licenseManage.licenseAssign.noAssign.desc")), r.a.createElement(E.d, {
                        label: n("licenseManage.licenseAssign"),
                        onClick: t
                    }))
                },
                j = n(1692),
                w = n(1704),
                x = function(e) {
                    var t = e.licenseUserCount,
                        n = e.onClickSearch,
                        a = Object(c.a)().t;
                    return r.a.createElement(E.s.Toolbar, null, r.a.createElement("div", {
                        className: "lwds_title_cover"
                    }, r.a.createElement("div", {
                        className: "text_cover"
                    }, r.a.createElement(j.a, {
                        i18nKey: "licenseManage.licenseAssign.member",
                        values: {
                            assignedMemberNum: Object(w.a)(t)
                        },
                        components: [r.a.createElement("em", {
                            className: "point"
                        })]
                    }))), r.a.createElement("div", {
                        className: "lwds_function_cover other_side"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lwds_btn_search",
                        onClick: n
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, a("common.search")))))
                },
                C = n(21),
                A = n.n(C),
                S = n(7),
                M = n.n(S),
                k = n(47);

            function I(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, s, l = [],
                            i = !0,
                            o = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (s = n.return(), Object(s) !== s)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return R(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function R(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var L = function(e) {
                    var t = e.onSearch,
                        n = e.onCancelSearch,
                        s = e.onClose,
                        i = Object(c.a)().t,
                        o = Object(a.useRef)(null),
                        u = Object(a.useRef)(null);
                    Object(a.useEffect)((function() {
                        var e = document.body,
                            t = function(e) {
                                var t, n, a = e.target;
                                (null === (t = o.current) || void 0 === t ? void 0 : t.contains(a)) || (null === (n = u.current) || void 0 === n ? void 0 : n.contains(a)) || s()
                            };
                        return e.addEventListener("click", t, !1),
                            function() {
                                return e.removeEventListener("click", t, !1)
                            }
                    }), []);
                    var m = Object(a.useRef)(null);
                    Object(a.useEffect)((function() {
                        var e;
                        null === (e = m.current) || void 0 === e || e.focus()
                    }), []), Object(a.useEffect)((function() {
                        var e = document.querySelector("#root .wrap");
                        if (e) return e.classList.add("noscroll"),
                            function() {
                                return e.classList.remove("noscroll")
                            }
                    }), []);
                    var d = I(Object(a.useState)(""), 2),
                        f = d[0],
                        p = d[1],
                        b = I(Object(a.useState)([]), 2),
                        v = b[0],
                        E = b[1],
                        g = Object(a.useCallback)(M.a.debounce((function(e) {
                            if ("" === e.trim()) return E([]);
                            l.f.search(Object.assign({
                                keyword: e,
                                kinds: ["DOMAIN_USER"]
                            }, k.a)).then((function(e) {
                                var t = e.data.results;
                                return E(t)
                            }))
                        }), 300), []),
                        y = Object(a.useRef)(null),
                        h = I(Object(a.useState)(0), 2),
                        N = h[0],
                        O = h[1];
                    Object(a.useEffect)((function() {
                        if (!M.a.isEmpty(v)) {
                            var e = y.current;
                            e && (e.scrollTop = 0), O(0);
                            var n = v.length,
                                a = m.current,
                                r = function(r) {
                                    var c;
                                    switch (r.key) {
                                        case "ArrowDown":
                                            return null == a || a.blur(), O((function(t) {
                                                var a = Math.min(t + 1, n - 1),
                                                    r = null == e ? void 0 : e.querySelector("li:nth-child(".concat(a + 1, ")"));
                                                return null == r || r.scrollIntoView(!1), a
                                            }));
                                        case "ArrowUp":
                                            return null == a || a.blur(), O((function(t) {
                                                var n = Math.max(t - 1, 0),
                                                    a = null == e ? void 0 : e.querySelector("li:nth-child(".concat(n + 1, ")"));
                                                return (null == a ? void 0 : a.offsetTop) && e && a.offsetTop < e.scrollTop && (null == a || a.scrollIntoView(!0)), n
                                            }));
                                        case "Enter":
                                            var s = null === (c = null == e ? void 0 : e.querySelector("li.focus")) || void 0 === c ? void 0 : c.getAttribute("data-index");
                                            if (s) {
                                                var l = v[s],
                                                    i = l.accountId,
                                                    o = l.name;
                                                t({
                                                    id: i,
                                                    name: o
                                                })
                                            }
                                    }
                                };
                            return document.addEventListener("keydown", r),
                                function() {
                                    document.removeEventListener("keydown", r)
                                }
                        }
                    }), [v]);
                    var _ = I(Object(a.useState)(!1), 2),
                        j = _[0],
                        w = _[1];
                    return r.a.createElement("div", {
                        className: "lwds_table_search"
                    }, r.a.createElement("div", {
                        className: "lwds_search_cover"
                    }, r.a.createElement("span", {
                        ref: o,
                        className: A()("lwds_search_input_cover", {
                            focus: j
                        })
                    }, r.a.createElement("input", {
                        ref: m,
                        id: "search_input",
                        type: "text",
                        className: "lwds_search_input",
                        placeholder: i("mmbr.search.plhd"),
                        value: f,
                        onChange: function(e) {
                            var t = e.target.value;
                            p(t), g(t)
                        },
                        onFocus: function() {
                            return w(!0)
                        },
                        onBlur: function() {
                            return w(!1)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "search_input"
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, i("mmbr.search.plhd"))), r.a.createElement("button", {
                        type: "button",
                        className: "lwds_search_back",
                        onClick: function() {
                            return n()
                        }
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, i("org.blind.goback.btn")))), r.a.createElement("div", {
                        ref: u,
                        className: "ly_autocomplete",
                        style: {
                            display: M.a.isEmpty(v) ? "none" : "block"
                        }
                    }, r.a.createElement("ul", {
                        ref: y,
                        className: "member_list"
                    }, v.map((function(e, n) {
                        return r.a.createElement("li", {
                            key: e.id,
                            className: A()("has_thmb", {
                                focus: n === N
                            }),
                            "data-index": n,
                            onClick: (a = e, c = a.id, s = a.name, function() {
                                t({
                                    id: c,
                                    name: s
                                })
                            })
                        }, r.a.createElement("div", {
                            className: "thumb"
                        }, r.a.createElement("span", {
                            className: "thmb_area"
                        }, r.a.createElement("img", {
                            src: e.photoUrl,
                            alt: ""
                        }))), r.a.createElement("div", {
                            className: "infor"
                        }, r.a.createElement("div", {
                            className: "name_box"
                        }, r.a.createElement("strong", {
                            className: "name"
                        }, e.name), e.i18nName && r.a.createElement("span", {
                            lang: "en",
                            className: "lang"
                        }, e.i18nName), e.nickName && r.a.createElement("span", {
                            className: "nick"
                        }, "[", e.nickName, "]")), r.a.createElement("div", {
                            className: "txt"
                        }, function(e) {
                            var t = e.executive,
                                n = e.positionName,
                                a = e.levelName;
                            if (!n && !a) return null;
                            var c = n && a ? "".concat(n, "/").concat(a) : n || a;
                            return r.a.createElement("strong", {
                                className: "position"
                            }, t ? r.a.createElement("em", null, c) : c)
                        }(e), e.orgUnitName && r.a.createElement("span", {
                            className: "team"
                        }, e.orgUnitName), e.organizationName && r.a.createElement("span", {
                            className: "corp"
                        }, e.organizationName), e.accountId && r.a.createElement("span", {
                            className: "email"
                        }, e.accountId))));
                        var a, c, s
                    }))))))
                },
                U = function(e) {
                    var t = e.keyword,
                        n = e.count,
                        a = e.onReset,
                        s = Object(c.a)().t;
                    return r.a.createElement(E.s.Toolbar, null, r.a.createElement("div", {
                        className: "lwds_search_keyword_cover"
                    }, r.a.createElement("div", {
                        className: "text_cover"
                    }, r.a.createElement("em", {
                        className: "keyword"
                    }, t)), r.a.createElement("div", {
                        className: "count"
                    }, r.a.createElement("em", {
                        className: "point"
                    }, Object(w.a)(n)))), r.a.createElement("div", {
                        className: "lwds_function_cover other_side"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_search_reset",
                        onClick: a
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, s("org.blind.cancelsearch.btn")))))
                },
                D = n(1954),
                P = function(e) {
                    var t = e.user,
                        n = e.onRemove,
                        s = Object(c.a)().t,
                        l = Object(a.useContext)(h.a).selectedIds;
                    return r.a.createElement(E.s.Row, {
                        key: t.id,
                        checked: l.includes(t.id)
                    }, r.a.createElement(D.a, {
                        id: String(t.id),
                        item: t
                    }), r.a.createElement("div", {
                        className: "lwds_table_td thumbnail"
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: t.photoUrl,
                        alt: s("common.profile")
                    }))), r.a.createElement(E.s.Cell, null, r.a.createElement("span", {
                        className: "name_cover"
                    }, r.a.createElement("span", {
                        className: "name"
                    }, t.name), r.a.createElement("span", {
                        className: "name_en"
                    }, t.i18nName)), r.a.createElement("span", {
                        className: "email"
                    }, t.accountId)), r.a.createElement(E.s.Cell, {
                        size: "xlarge"
                    }, r.a.createElement("span", null, t.orgUnitName)), r.a.createElement(E.s.Cell, {
                        size: "large"
                    }, r.a.createElement("span", null, r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: n
                    }, s("licenseManage.remove")))))
                };

            function T(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, s, l = [],
                            i = !0,
                            o = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (s = n.return(), Object(s) !== s)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return l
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var z = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function s(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(s, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                K = function(e) {
                    var t = e.subscription,
                        n = e.licenseUserCount,
                        i = e.onNeedReload,
                        o = Object(c.a)().t,
                        u = T(Object(a.useState)(!0), 2),
                        m = u[0],
                        d = u[1],
                        f = T(Object(a.useState)([]), 2),
                        p = f[0],
                        b = f[1],
                        v = T(Object(a.useState)(1), 2),
                        j = v[0],
                        w = v[1],
                        C = Object(h.d)({
                            multiple: !0,
                            namespace: "license_assign_list"
                        }),
                        A = C.hasSelected,
                        S = C.unselectAll,
                        M = C.selectedIds,
                        k = T(Object(a.useState)(!1), 2),
                        I = k[0],
                        R = k[1],
                        D = T(Object(a.useState)(null), 2),
                        F = D[0],
                        K = D[1],
                        V = Object(g.g)((function(e) {
                            return r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: V.close
                            }, o("common.cancel")), r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                disabled: !e.hasSelected,
                                onClick: function() {
                                    return q(e)
                                }
                            }, o("common.confirm")))
                        }), {
                            title: o("licenseManage.licenseAssign")
                        }),
                        q = function(e) {
                            return z(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                var r, c;
                                return regeneratorRuntime.wrap((function(a) {
                                    for (;;) switch (a.prev = a.next) {
                                        case 0:
                                            return a.next = 2, Object(y.c)((function(e, t) {
                                                return {
                                                    title: o("licenseManage.licenseAssign.check"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 2:
                                            if (r = e.selectedItems.map((function(e) {
                                                    return e.id
                                                })), !((c = r.filter((function(e) {
                                                    return !p.map((function(e) {
                                                        return e.id
                                                    })).includes(e)
                                                }))).length > t.licenseCount - n)) {
                                                a.next = 7;
                                                break
                                            }
                                            return a.next = 7, Object(y.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: o("licenseManage.licenseAssign.fail"),
                                                    description: o("licenseManage.licenseAssign.fail.desc"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 7:
                                            if (a.prev = 7, !(c.length > 0)) {
                                                a.next = 11;
                                                break
                                            }
                                            return a.next = 11, s.h.addUserToLicense(t.productId, {
                                                userIdNos: c.map((function(e) {
                                                    return e.toString()
                                                }))
                                            });
                                        case 11:
                                            return a.next = 13, Object(y.c)({
                                                type: "confirm",
                                                title: o("licenseManage.licenseAssign.success"),
                                                description: o("licenseManage.licenseAssign.success.desc"),
                                                onConfirm: function() {
                                                    i(), V.close(), y.c.close()
                                                }
                                            });
                                        case 13:
                                            a.next = 19;
                                            break;
                                        case 15:
                                            return a.prev = 15, a.t0 = a.catch(7), a.next = 19, Object(y.a)({
                                                title: o("common.exception.tit"),
                                                description: o("common.exception.desc")
                                            });
                                        case 19:
                                        case "end":
                                            return a.stop()
                                    }
                                }), a, null, [
                                    [7, 15]
                                ])
                            })))
                        },
                        H = function(e) {
                            return z(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return n.next = 2, Object(y.c)((function(e, t) {
                                                return {
                                                    title: o("licenseManage.licenseRemove.check"),
                                                    description: o("licenseManage.licenseRemove.check.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 2:
                                            if (n.prev = 2, !("number" == typeof e || e.length > 0)) {
                                                n.next = 6;
                                                break
                                            }
                                            return n.next = 6, s.h.deleteUserFromLicense({
                                                productCode: t.productId,
                                                userIdNos: "number" == typeof e ? [e.toString()] : e.map((function(e) {
                                                    return e.toString()
                                                }))
                                            });
                                        case 6:
                                            return n.next = 8, Object(y.c)({
                                                type: "confirm",
                                                title: o("licenseManage.licenseRemove.success"),
                                                onConfirm: function() {
                                                    S(), i(), y.c.close()
                                                }
                                            });
                                        case 8:
                                            n.next = 14;
                                            break;
                                        case 10:
                                            return n.prev = 10, n.t0 = n.catch(2), n.next = 14, Object(y.a)({
                                                title: o("common.exception.tit"),
                                                description: o("common.exception.desc")
                                            });
                                        case 14:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n, null, [
                                    [2, 10]
                                ])
                            })))
                        },
                        Y = function(e) {
                            return z(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                var a, r;
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            return S(), w(1), n.next = 4, s.h.getAssignedLicenseList({
                                                productCode: t.productId,
                                                userIdNos: e ? [null == e ? void 0 : e.id] : void 0,
                                                page: 1,
                                                limit: 100
                                            });
                                        case 4:
                                            if (!((a = n.sent.map((function(e) {
                                                    return e.userIdNo
                                                }))).length > 0)) {
                                                n.next = 12;
                                                break
                                            }
                                            return n.next = 8, l.f.getUsersInfo({
                                                userIds: a
                                            });
                                        case 8:
                                            r = n.sent, b(r), n.next = 13;
                                            break;
                                        case 12:
                                            b([]);
                                        case 13:
                                            K((null == e ? void 0 : e.name) || null);
                                        case 14:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        };
                    return Object(a.useEffect)((function() {
                        z(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n, a;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, d(!0), e.next = 4, s.h.getAssignedLicenseList({
                                            productCode: t.productId,
                                            page: j,
                                            limit: 100
                                        });
                                    case 4:
                                        if (!((n = e.sent.map((function(e) {
                                                return e.userIdNo
                                            }))).length > 0)) {
                                            e.next = 12;
                                            break
                                        }
                                        return e.next = 8, l.f.getUsersInfo({
                                            userIds: n
                                        });
                                    case 8:
                                        a = e.sent, b(a), e.next = 13;
                                        break;
                                    case 12:
                                        b([]);
                                    case 13:
                                        return e.prev = 13, d(!1), e.finish(13);
                                    case 16:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 13, 16]
                            ])
                        })))
                    }), [j]), r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "title_bar"
                    }, r.a.createElement("div", {
                        className: "sub_title"
                    }, o("licenseManage.licenseAssign")), r.a.createElement("p", {
                        className: "description"
                    }, o("licenseManage.licenseAssign.desc")), r.a.createElement(E.d, {
                        label: o("licenseManage.card.assign.btn"),
                        onClick: function() {
                            return V.open()
                        }
                    })), r.a.createElement(h.a.Provider, {
                        value: C
                    }, r.a.createElement(E.s, null, !F && r.a.createElement(x, {
                        licenseUserCount: n,
                        onClickSearch: function() {
                            R(!0)
                        }
                    }), A && r.a.createElement(O, {
                        onRemove: function() {
                            H(M.map((function(e) {
                                return e
                            })))
                        }
                    }), !A && I && r.a.createElement(L, {
                        onSearch: function(e) {
                            R(!1), Y(e)
                        },
                        onCancelSearch: function() {
                            R(!1), Y()
                        },
                        onClose: function() {
                            return R(!1)
                        }
                    }), !A && !I && F && r.a.createElement(U, {
                        keyword: F,
                        count: p.length,
                        onReset: function() {
                            R(!0), Y()
                        }
                    }), r.a.createElement(E.s.Head, {
                        style: {
                            paddingRight: "17px"
                        }
                    }, r.a.createElement(E.s.Row, null, r.a.createElement(N.a, null), r.a.createElement("div", {
                        className: "lwds_table_th thumbnail"
                    }), r.a.createElement(E.s.Cell, null, o("licenseManage.licenseAssign.name")), r.a.createElement(E.s.Cell, {
                        size: "xlarge"
                    }, o("licenseManage.licenseAssign.position")), r.a.createElement(E.s.Cell, {
                        size: "large"
                    }, o("licenseManage.licenseAssign.manage")))), !m && r.a.createElement(E.s.Body, null, 0 === p.length ? r.a.createElement(r.a.Fragment, null, F ? r.a.createElement(E.h, {
                        icon: "search",
                        desc: o("mmbr.list.emptytxt.search")
                    }) : r.a.createElement(_, {
                        onClickAssign: function() {
                            return V.open()
                        }
                    })) : p.map((function(e) {
                        return r.a.createElement(P, {
                            key: e.id,
                            user: e,
                            onRemove: function() {
                                H(e.id)
                            }
                        })
                    }))))), r.a.createElement(E.k, {
                        current: j,
                        totalCount: Math.ceil(n / 100) || 1,
                        onSelect: function(e) {
                            w(e)
                        }
                    }))
                },
                V = n(140),
                q = n(2195),
                H = n(37),
                Y = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function s(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(s, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                $ = function(e) {
                    var t = e.subscription,
                        n = e.subscriptionOrders,
                        a = e.licenseUserCount,
                        s = e.licenseCount,
                        l = Object(c.a)().t,
                        u = Object(o.e)().data.partnership,
                        m = t.status === i.f.SUSPENDED_TRIALEND;
                    return r.a.createElement("div", {
                        className: "license_status"
                    }, r.a.createElement("p", {
                        className: "text_cover"
                    }, r.a.createElement("strong", null, l("licenseManage.card.assignedLicense")), " ", r.a.createElement(j.a, {
                        i18nKey: "licenseManage.card.licensenum",
                        values: {
                            assignedNumber: Object(w.a)(a),
                            buyNumber: Object(w.a)(s)
                        },
                        components: [r.a.createElement("strong", {
                            className: "cnt"
                        })]
                    })), r.a.createElement("div", {
                        className: "graph_cover"
                    }, r.a.createElement("span", {
                        className: "bar",
                        style: {
                            width: "".concat(a >= s ? 100 : a / s * 100, "%")
                        }
                    })), r.a.createElement("div", {
                        className: "side_cont"
                    }, !M.a.isEmpty(n) && r.a.createElement("span", {
                        className: "msg"
                    }, r.a.createElement(j.a, {
                        i18nKey: "licenseManage.licenseAddReserv",
                        values: {
                            n: Object(w.a)(n.licenseCount),
                            datetime: V.DateTime.fromFormat(n.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                        },
                        components: [r.a.createElement("em", null)]
                    })), r.a.createElement("a", {
                        href: "#",
                        className: A()("link", {
                            disabled: m || u
                        }),
                        onClick: Object(H.a)((function() {
                            return Y(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!m && !u) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            return e.next = 4, i.g.getCustomer();
                                        case 4:
                                            if ("SUSPENDED_OVERDUE" !== e.sent.data.status) {
                                                e.next = 7;
                                                break
                                            }
                                            return e.abrupt("return", Object(y.a)((function(e) {
                                                return {
                                                    title: l("licenseManage.licenseAdd.alert"),
                                                    description: l("licenseManage.licenseAdd.alert.desc"),
                                                    confirmLabel: l("common.confirm"),
                                                    onConfirm: e
                                                }
                                            })));
                                        case 7:
                                            q.a.open({
                                                subscription: t,
                                                subscriptionOrders: n,
                                                onClose: function(e) {
                                                    q.a.close(), e && window.location.reload()
                                                }
                                            });
                                        case 8:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }))
                    }, M.a.isEmpty(n) ? l("licenseAddReduce.btn") : l("purchase.products.btn.changeReservation"))))
                },
                G = n(31),
                B = function() {
                    var e = Object(G.h)();
                    return r.a.createElement("p", {
                        className: "tx_infor"
                    }, r.a.createElement(j.a, {
                        i18nKey: "licenseManage.partnerAsk",
                        components: [r.a.createElement(E.b, {
                            className: "link",
                            onClick: Object(H.a)((function() {
                                return e.push("/partners")
                            }))
                        })]
                    }))
                };

            function J(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, s, l = [],
                            i = !0,
                            o = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (s = n.return(), Object(s) !== s)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return W(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? W(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function W(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var Q = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function s(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(s, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                X = function(e) {
                    var t = e.onError,
                        n = J(Object(b.a)("detail/:id"), 1)[0].params.id,
                        c = Object(o.e)().data.partnership,
                        l = J(Object(a.useState)(!0), 2),
                        f = l[0],
                        p = l[1],
                        E = J(Object(a.useState)({}), 2),
                        g = E[0],
                        y = E[1],
                        h = J(Object(a.useState)({}), 2),
                        N = h[0],
                        O = h[1],
                        _ = function() {
                            return Q(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a, r, c;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.prev = 0, u.a.show(), p(!0), e.next = 5, i.g.getSubscriptions([i.f.ACTIVE, i.f.SUSPENDED_TRIALEND]);
                                        case 5:
                                            if (a = e.sent.data.subscriptions.find((function(e) {
                                                    var t = e.productId;
                                                    return Object(d.i)(t) === n
                                                })), Object(d.o)(n) && a) {
                                                e.next = 9;
                                                break
                                            }
                                            return t(), e.abrupt("return");
                                        case 9:
                                            return e.next = 11, i.g.getSubscriptionOrder(a.subscriptionId).catch((function() {
                                                return {
                                                    data: {}
                                                }
                                            }));
                                        case 11:
                                            return r = e.sent.data, e.next = 14, s.h.getLicenseUserCount(a.productId);
                                        case 14:
                                            c = e.sent.totalCount, y({
                                                subscription: a,
                                                subscriptionOrders: r,
                                                licenseUserCount: c,
                                                licenseCount: a.licenseCount
                                            }), O({
                                                subscription: a,
                                                licenseUserCount: c
                                            });
                                        case 17:
                                            return e.prev = 17, u.a.hide(), p(!1), e.finish(17);
                                        case 21:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, , 17, 21]
                                ])
                            })))
                        };
                    return Object(a.useEffect)((function() {
                        _()
                    }), []), r.a.createElement(m.d, {
                        title: v.c[n],
                        className: "upgrade fix_layout"
                    }, !f && r.a.createElement(r.a.Fragment, null, c && r.a.createElement(B, null), r.a.createElement($, Object.assign({}, g)), r.a.createElement(K, Object.assign({}, N, {
                        onNeedReload: function() {
                            return _()
                        }
                    }))))
                },
                Z = n(2139),
                ee = n(10),
                te = n(28),
                ne = n(1979),
                ae = n(1945),
                re = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function s(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(s, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                ce = {
                    TRIAL: ee.a.t("usagestatus.product.trial.jp"),
                    TRIAL_LICENSE: ee.a.t("usagestatus.product.trial.jp"),
                    MONTHLY: ee.a.t("monthly.table.contract.monthly"),
                    MONTHLY_LICENSE: ee.a.t("monthly.table.contract.monthly"),
                    ANNUAL: ee.a.t("monthly.table.contract.annual"),
                    ANNUAL_LICENSE: ee.a.t("monthly.table.contract.annual"),
                    ANNUAL_PREPAY: ee.a.t("pay.word.contract.annualprepaid"),
                    ANNUAL_PREPAY_LICENSE: ee.a.t("pay.word.contract.annualprepaid")
                },
                se = function(e) {
                    var t = e.subscription,
                        n = e.subscriptionOrders,
                        a = e.licenseUserCount,
                        s = e.status,
                        l = Object(c.a)().t,
                        u = Object(G.h)(),
                        m = Object(d.i)(t.productId),
                        f = Object(d.o)(m),
                        p = Object(ae.c)(),
                        b = Object(o.e)().data.partnership,
                        g = t.status === i.f.SUSPENDED_TRIALEND;
                    return r.a.createElement("div", {
                        className: "product_box"
                    }, r.a.createElement("div", {
                        className: "title_cover"
                    }, r.a.createElement("span", {
                        className: A()("title", ne.b[t.productId])
                    }, v.c[t.productId])), r.a.createElement("div", {
                        className: "license_status"
                    }, r.a.createElement("div", {
                        className: "text_cover"
                    }, l("licenseManage.card.assignedLicense"), f && 0 === a && r.a.createElement(E.c, {
                        icon: r.a.createElement(E.b, {
                            className: "ico_warn_tip"
                        })
                    }, r.a.createElement(E.c.Message, null, r.a.createElement(j.a, {
                        i18nKey: "licenseManage.card.assignedLicense.tooltip",
                        components: [r.a.createElement("a", {
                            href: "#",
                            onClick: Object(H.a)((function() {
                                u.push("#detail/".concat(m))
                            }))
                        })]
                    })))), r.a.createElement("span", {
                        className: "count"
                    }, r.a.createElement(j.a, {
                        i18nKey: "licenseManage.card.licensenum",
                        values: {
                            assignedNumber: Object(w.a)(a),
                            buyNumber: Object(w.a)(t.licenseCount)
                        },
                        components: [r.a.createElement("strong", {
                            className: "cnt"
                        })]
                    })), r.a.createElement("div", {
                        className: "graph_cover"
                    }, r.a.createElement("span", {
                        className: "bar",
                        style: {
                            width: "".concat(a >= t.licenseCount ? 100 : a / t.licenseCount * 100, "%")
                        }
                    }))), r.a.createElement("div", {
                        className: "information"
                    }, r.a.createElement("dl", null, r.a.createElement("dt", null, l("licenseManage.card.contractPeriod")), r.a.createElement("dd", {
                        className: "period"
                    }, r.a.createElement("strong", null, "".concat(V.DateTime.fromFormat(t.planStartDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"), " ~"), t.planEndDate && " ".concat(V.DateTime.fromFormat(t.planEndDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd"))), !Object(d.m)(t.productId) && r.a.createElement("span", {
                        className: "text_cover"
                    }, ce[t.plan])), r.a.createElement("dt", null, l("licenseManage.card.purchaseLicense")), r.a.createElement("dd", null, r.a.createElement("strong", {
                        className: "number"
                    }, l("licenseManage.card.purchaseLicense.num", {
                        licenseNumber: Object(w.a)(t.licenseCount)
                    })), r.a.createElement("span", {
                        className: "text_cover"
                    }, r.a.createElement("a", {
                        href: "#",
                        className: A()("link", {
                            disabled: g || b
                        }),
                        onClick: Object(H.a)((function() {
                            return re(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!g && !b) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            return e.next = 4, p();
                                        case 4:
                                            q.a.open({
                                                subscription: t,
                                                subscriptionOrders: n,
                                                onClose: function(e) {
                                                    q.a.close(), e && window.location.reload()
                                                }
                                            });
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        })),
                        "aria-disabled": g || b
                    }, M.a.isEmpty(n) ? l("licenseAddReduce.btn") : l("purchase.products.btn.changeReservation")))), r.a.createElement("dt", null, l("licenseManage.card.type"), !f && r.a.createElement(E.c, null, r.a.createElement(E.c.Message, null, r.a.createElement(j.a, {
                        i18nKey: "licenseManage.card.type.tooltip"
                    })))), r.a.createElement("dd", null, r.a.createElement("span", {
                        className: "text_cover"
                    }, l(f ? "licenseManage.card.type.selectAssign" : "licenseManage.card.type.autoAssign"))), r.a.createElement("dt", null, l("licenseManage.card.status")), r.a.createElement("dd", null, r.a.createElement("span", {
                        className: A()("text_cover", {
                            point_red: g || s !== te.e.NORMAL
                        })
                    }, g && l("licenseManage.card.type.status.trialExpired"), s === te.e.NORMAL && !g && l("licenseManage.card.status.normal"), "SUSPENDED_OVERDUE" === s && l("licenseManage.card.type.status.overdue"), "SUSPENDED_ADMIN" === s && l("licenseManage.card.type.status.suspend"), s === te.e.WAIT && l("licenseManage.card.type.status.domain")))), r.a.createElement("div", {
                        className: "btn_cover"
                    }, !M.a.isEmpty(n) && r.a.createElement("span", {
                        className: "text_cover"
                    }, r.a.createElement(j.a, {
                        i18nKey: "licenseManage.card.resv",
                        values: {
                            datetime: V.DateTime.fromFormat(n.applyDate, "yyyy-MM-dd").toFormat("yyyy.MM.dd")
                        }
                    })), f && r.a.createElement(E.d, {
                        label: l("licenseManage.card.assign.btn"),
                        onClick: function() {
                            u.push("#detail/".concat(m))
                        }
                    }))))
                },
                le = function(e) {
                    var t = e.usingProducts;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "sub_header with_line"
                    }, r.a.createElement("h4", {
                        className: "sub_title"
                    }, r.a.createElement(j.a, {
                        i18nKey: "licenseManage.product.num",
                        values: {
                            N: Object(w.a)(t.length)
                        },
                        components: [r.a.createElement("span", {
                            className: "cnt"
                        })]
                    }))), r.a.createElement("div", {
                        className: "licensed_product_cover"
                    }, 0 === t.length ? r.a.createElement(Z.a, null) : t.map((function(e) {
                        return r.a.createElement(se, Object.assign({}, e))
                    }))))
                },
                ie = n(2173);

            function oe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, s, l = [],
                            i = !0,
                            o = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (s = n.return(), Object(s) !== s)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return l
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var me = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function s(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(s, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                de = function() {
                    var e = Object(c.a)().t,
                        t = oe(Object(a.useState)([]), 2),
                        n = t[0],
                        s = t[1];
                    return Object(a.useEffect)((function() {
                        me(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, a, r, c, l;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.t0 = Promise, e.next = 3, i.g.getProductGroups();
                                    case 3:
                                        return e.t1 = e.sent, e.next = 6, i.g.getCustomerOrders();
                                    case 6:
                                        return e.t2 = e.sent.data.customerOrders, e.t3 = [e.t1, e.t2], e.next = 10, e.t0.all.call(e.t0, e.t3);
                                    case 10:
                                        t = e.sent, n = oe(t, 2), a = n[0], r = n[1], c = r.filter((function(e) {
                                            return e.type === i.a.APPLY
                                        })).map((function(e) {
                                            return Object(d.i)(e.productId)
                                        })), l = a.filter((function(e) {
                                            return "DELETED" === e.productStatus && !c.includes(e.productGroupId) && e.productGroupId !== d.e.NOTE_AI
                                        })).map((function(e) {
                                            return e.productGroupId
                                        })), s(l);
                                    case 17:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), []), 0 === n.length ? null : r.a.createElement(ie.a, {
                        title: e("purchase.products.finish.recProduct.title"),
                        data: n
                    })
                };

            function fe(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, s, l = [],
                            i = !0,
                            o = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(n)).done) && (l.push(a.value), l.length !== t); i = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!i && null != n.return && (s = n.return(), Object(s) !== s)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return pe(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? pe(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function pe(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var be = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function s(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(s, l)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                ve = "#detail/:product?";

            function Ee() {
                var e = this,
                    t = Object(c.a)().t,
                    n = Object(o.e)().data,
                    b = n.domainStatusCode,
                    v = n.partnership,
                    E = fe(Object(a.useState)([]), 2),
                    g = E[0],
                    y = E[1],
                    h = fe(Object(a.useState)(!0), 2),
                    N = h[0],
                    O = h[1],
                    _ = fe(Object(a.useState)(!1), 2),
                    j = _[0],
                    w = _[1],
                    x = function() {
                        return be(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, a, r, c, o, m, f, p = this;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, u.a.show(), O(!0), e.next = 5, Promise.all([i.g.getSubscriptions([i.f.ACTIVE, i.f.SUSPENDED_TRIALEND]), i.g.getCustomer(), l.f.getUserCount()]);
                                    case 5:
                                        return t = e.sent, n = fe(t, 3), a = n[0].data.subscriptions, r = n[1].data.status, c = n[2].data, o = c.totalCount, m = c.deletedCount, e.next = 14, Promise.all(a.filter((function(e) {
                                            var t = e.productId,
                                                n = e.plan;
                                            return Object(d.o)(t) || i.e.ANNUAL_LICENSE === n
                                        })).map((function(e) {
                                            return be(p, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                var n;
                                                return regeneratorRuntime.wrap((function(t) {
                                                    for (;;) switch (t.prev = t.next) {
                                                        case 0:
                                                            return t.next = 2, i.g.getSubscriptionOrder(e.subscriptionId).catch((function() {
                                                                return {
                                                                    data: {}
                                                                }
                                                            }));
                                                        case 2:
                                                            if (n = t.sent.data, t.t0 = e, t.t1 = "ADD_LICENSE" === n.type ? n : {}, !Object(d.o)(e.productId)) {
                                                                t.next = 11;
                                                                break
                                                            }
                                                            return t.next = 8, s.h.getLicenseUserCount(e.productId);
                                                        case 8:
                                                            t.t2 = t.sent.totalCount, t.next = 12;
                                                            break;
                                                        case 11:
                                                            t.t2 = o - m;
                                                        case 12:
                                                            return t.t3 = t.t2, t.t4 = ["SUSPENDED_ADMIN", "SUSPENDED_OVERDUE"].includes(r) ? r : b, t.abrupt("return", {
                                                                subscription: t.t0,
                                                                subscriptionOrders: t.t1,
                                                                licenseUserCount: t.t3,
                                                                status: t.t4
                                                            });
                                                        case 15:
                                                        case "end":
                                                            return t.stop()
                                                    }
                                                }), t)
                                            })))
                                        })));
                                    case 14:
                                        f = e.sent, y(f);
                                    case 16:
                                        return e.prev = 16, u.a.hide(), O(!1), e.finish(16);
                                    case 20:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 16, 20]
                            ])
                        })))
                    };
                return Object(a.useEffect)((function() {
                    x()
                }), []), j ? r.a.createElement(f.b, null) : r.a.createElement(m.c, {
                    breadcrumbs: [{
                        label: t("gnb.purchase_billing")
                    }]
                }, r.a.createElement(p.b, null, !N && r.a.createElement(m.b, {
                    className: "billing",
                    title: t("lnb.purchase.licenseManage"),
                    guide: "/bill-sys-lic-fq"
                }, r.a.createElement(le, {
                    usingProducts: g
                }), !v && r.a.createElement(de, null)), r.a.createElement(m.e, {
                    hash: ve,
                    onClose: function() {
                        x()
                    }
                }, r.a.createElement(X, {
                    onError: function() {
                        w(!0)
                    }
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1250.aa69b68f985a8c87df5a.js.map