(window.webpackJsonp = window.webpackJsonp || []).push([
    [33], {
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
        1937: function(e, t, n) {
            "use strict";
            var r = n(15),
                a = n(4),
                o = n(218),
                i = {
                    "message-folder": {
                        visibleProducts: [a.e.CORE, a.e.WORKS]
                    }
                },
                u = {
                    "file-request": {
                        productIds: [a.f.COR_STD, a.f.COR_STD_P, a.f.COR_T, a.f.DRV_STD, a.f.DRV_STD_P, a.f.DRV_T, a.f.WORKS_ADVANCED, a.f.WORKS_ADVANCED_TRIAL],
                        optionProductIds: [a.d.DRIVE]
                    }
                };
            t.a = function() {
                var e = Object(r.e)().data,
                    t = e.gsaasProducts,
                    n = e.optionProducts,
                    a = Object(o.c)({
                        visibleInfo: i
                    }).isVisible;
                return {
                    isVisible: function(e) {
                        if ("file-request" === e) {
                            var r = u[e],
                                o = r.productIds,
                                i = r.optionProductIds;
                            return t.has(o) || n.some((function(e) {
                                var t = e.optionProductId;
                                return i.includes(t)
                            }))
                        }
                        return a(e)
                    }
                }
            }
        },
        2181: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return K
            })), n.d(t, "c", (function() {
                return ae
            })), n.d(t, "a", (function() {
                return A
            }));
            var r = n(0),
                a = n.n(r),
                o = n(12),
                i = n.n(o),
                u = n(139),
                c = n(44),
                l = n(1693),
                s = n(1698),
                f = n(1716),
                d = n(1952),
                m = n(21),
                p = n.n(m),
                v = n(15),
                b = n(1704),
                y = n(1937),
                E = n(10);

            function g(e) {
                return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function h() {
                return (h = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != g(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != g(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function j(e) {
                var t = e.ext,
                    n = e.use,
                    r = e.index,
                    o = e.onChange;
                return a.a.createElement("span", {
                    className: p()("item", {
                        selected: n
                    }),
                    onClick: function() {
                        o(t, !n, r)
                    }
                }, t)
            }

            function C(e) {
                var t = e.ext;
                return e.use ? a.a.createElement("span", {
                    className: "item"
                }, t) : ""
            }

            function S(e) {
                var t = e.type,
                    n = e.list,
                    r = e.includeCount,
                    o = e.onChange,
                    i = function(e, a, i) {
                        var u = r,
                            c = n.slice();
                        c[i] = {
                            ext: e,
                            use: a
                        }, a ? u++ : u--, o(O({}, t, {
                            includeCount: u,
                            list: c
                        }), a)
                    };
                return a.a.createElement("div", {
                    className: "file_list"
                }, function(e) {
                    switch (e) {
                        case "DOC":
                            return "".concat(E.a.t("drive.versionhistory.documentfile.lbl"), " ");
                        case "IMAGE":
                            return "".concat(E.a.t("drive.versionhistory.imagefile.lbl"), " ");
                        default:
                            return " "
                    }
                }(t), a.a.createElement("span", {
                    className: "point"
                }, r), "/", n.length, a.a.createElement("div", {
                    className: "file_item"
                }, n.map((function(e) {
                    var t = e.ext,
                        n = e.use;
                    return a.a.createElement(C, {
                        ext: t,
                        use: n,
                        key: t
                    })
                }))), a.a.createElement("div", {
                    className: "file_item edit_type"
                }, n.map((function(e, t) {
                    var n = e.ext,
                        r = e.use;
                    return a.a.createElement(j, {
                        ext: n,
                        use: r,
                        key: n,
                        index: t,
                        onChange: i
                    })
                }))))
            }

            function D(e) {
                var t = e.data,
                    n = e.onChangeData,
                    r = function(e, t) {
                        return n(e, t)
                    };
                return a.a.createElement(a.a.Fragment, null, a.a.createElement(S, h({}, t.DOC, {
                    onChange: r
                })), a.a.createElement(S, h({}, t.IMAGE, {
                    onChange: r
                })))
            }
            j.propTypes = {
                ext: i.a.string,
                use: i.a.bool,
                index: i.a.number,
                onChange: i.a.func.isRequired
            }, C.propTypes = {
                ext: i.a.string,
                use: i.a.bool
            }, S.propTypes = {
                type: i.a.oneOf(["DOC", "IMAGE"]),
                list: i.a.arrayOf(i.a.shape({
                    ext: i.a.string,
                    use: i.a.bool
                })),
                includeCount: i.a.number,
                onChange: i.a.func
            }, D.propTypes = {
                data: i.a.object,
                onChangeData: i.a.func
            };
            var x = n(1739),
                w = n(214),
                P = n(1692),
                _ = n(145);

            function N(e) {
                return e > 0 ? Object(_.b)("drive.versionhistory.period.opn.mo", {
                    N: e
                }) : Object(_.b)("drive.versionhistory.period.opn.nolimit")
            }
            var A = function(e) {
                var t = e.data,
                    n = e.onClickSubPage,
                    r = Object(u.a)().t,
                    o = Object(f.a)().isFreePlan;
                return t ? a.a.createElement(w.q.Items, {
                    title: a.a.createElement("div", {
                        className: p()({
                            ui_freeplus: o("drive")
                        })
                    }, a.a.createElement("strong", null, r("drive.general.versionhistory.header")), a.a.createElement(w.c, null, a.a.createElement(w.c.Message, null, a.a.createElement(P.a, {
                        i18nKey: "drive.general.versionhistory.tooltip"
                    }))))
                }, a.a.createElement("div", {
                    className: p()({
                        ui_freeplus: o("drive")
                    })
                }, a.a.createElement(w.q.StaticItem, {
                    header: a.a.createElement("em", {
                        className: p()({
                            ui_freeplus: o("drive")
                        })
                    }, r("teamgroup.versionhistory.period.lbl")),
                    renderView: function() {
                        return a.a.createElement("div", {
                            className: p()({
                                ui_freeplus: o("drive")
                            })
                        }, a.a.createElement(w.q.ItemView, null, a.a.createElement(w.q.Paragraph, null, N(t.duration))))
                    }
                }), a.a.createElement(w.q.StaticItem, {
                    title: r("teamgroup.versionhistory.filetype.lbl"),
                    header: a.a.createElement("button", {
                        type: "button",
                        className: "lwds_button btn_outlink",
                        onClick: n
                    }, r("drive.shareddrive.manage.label")),
                    renderView: function() {
                        return a.a.createElement(w.q.ItemView, null, a.a.createElement(w.q.Paragraph, null, a.a.createElement(P.a, {
                            i18nKey: "teamgroup.versionhistory.filetype.total",
                            values: {
                                N: t.totalCount
                            },
                            components: [a.a.createElement("span", {
                                className: "positive"
                            })]
                        })))
                    }
                }))) : null
            };

            function R(e) {
                return (R = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function I(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != R(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != R(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == R(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var k = [0, 1, 3, 6, 12].map((function(e) {
                return {
                    value: e,
                    label: N(e),
                    createLabel: function() {
                        return e > 0 ? E.a.t("drive.versionhistory.period.opn.mo", {
                            N: e
                        }) : E.a.t("drive.versionhistory.period.opn.nolimit")
                    }
                }
            }));

            function T(e) {
                var t = e.value,
                    n = e.name,
                    o = e.onChangeData,
                    i = Object(u.a)().t,
                    c = Object(r.useCallback)((function(e) {
                        var t = parseInt(e.target.value);
                        o(I({}, n, t))
                    }), []);
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "option"
                }, a.a.createElement("div", {
                    className: "hd"
                }, a.a.createElement("em", null, i("teamgroup.versionhistory.period.lbl"))), a.a.createElement("div", {
                    className: "set result"
                }, N(t)), a.a.createElement("div", {
                    className: "setting"
                }, a.a.createElement(x.a, {
                    id: "selectbox_id01",
                    name: n,
                    selectOptions: k,
                    selectedValue: t,
                    onChange: c
                }))))
            }

            function M(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return L(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? L(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function V(e) {
                var t = e.ext,
                    n = e.onRemove;
                return a.a.createElement("span", {
                    className: "item"
                }, t, a.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        return n(t)
                    }
                }, E.a.t("drive.common.lbl.remove")))
            }
            T.propTypes = {
                value: i.a.number,
                editMode: i.a.bool,
                name: i.a.string,
                onChangeData: i.a.func
            }, T.defaultProps = {
                editMode: 0,
                name: "duration"
            }, V.propTypes = {
                ext: i.a.string,
                onRemove: i.a.func
            }, F.propTypes = {
                data: i.a.array
            };

            function F(e) {
                var t = e.data,
                    n = e.validate,
                    o = e.onChangeData,
                    i = Object(u.a)().t,
                    l = function(e) {
                        var n = t.slice(),
                            r = t.indexOf(e);
                        n.splice(r, 1), o(n, !1)
                    },
                    s = M(Object(r.useState)(""), 2),
                    f = s[0],
                    d = s[1],
                    m = Object(r.useRef)(),
                    p = Object(r.useCallback)((function(e) {
                        var t = e.target.value.toLowerCase().trim();
                        d(t)
                    }), []),
                    v = function(e) {
                        var r = e.target.value || f;
                        if (m.current && m.current.blur(), r)
                            if (!n(r) || t.includes(r)) Object(c.c)({
                                type: "alert",
                                title: i("drive.alert.versionhistory.filetype.tit"),
                                onConfirm: function() {
                                    d(""), c.c.close(), m.current && m.current.focus()
                                }
                            });
                            else {
                                var a = t.slice();
                                a.push(r), d(""), m.current && m.current.focus(), o(a, !0)
                            }
                        else m.current && m.current.focus()
                    };
                return a.a.createElement("div", {
                    className: "file_list"
                }, "".concat(i("drive.versionhistory.addedfile.lbl"), " "), a.a.createElement("span", {
                    className: "point"
                }, t.length), a.a.createElement("div", {
                    className: "file_item"
                }, t.map((function(e) {
                    return a.a.createElement("span", {
                        className: "item",
                        key: e
                    }, e)
                }))), a.a.createElement("div", {
                    className: "file_item custom_type"
                }, t.map((function(e) {
                    return a.a.createElement(V, {
                        key: e,
                        ext: e,
                        onRemove: l
                    })
                })), a.a.createElement("div", {
                    className: "fm"
                }, a.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: i("teamgroup.versionhistory.addedfile.plhd"),
                    onChange: p,
                    onKeyDown: function(e) {
                        13 === e.keyCode && v(e)
                    },
                    value: f,
                    ref: m
                }), a.a.createElement("button", {
                    type: "button",
                    onClick: v
                }, i("common.add")))))
            }

            function q(e) {
                var t = e.data,
                    n = e.dataChanged,
                    o = e.mergeData,
                    i = e.editMode,
                    c = Object(u.a)().t,
                    l = Object(v.e)().data,
                    s = l.isGsaas,
                    f = l.product,
                    d = Object(y.a)().isVisible,
                    m = Object(r.useRef)(null),
                    E = t && t.defaultExt,
                    g = t && t.totalCount;
                Object(r.useEffect)((function() {
                    m.current || !i || n || (m.current = function(e) {
                        return Object.values(e).reduce((function(e, t) {
                            return t.list.reduce((function(e, t) {
                                var n = t.ext;
                                return e.set(n, !0)
                            }), e)
                        }), new Map)
                    }(t.defaultExt))
                }), [E, i, n]);
                var h = Object(r.useCallback)((function(e, t) {
                        o({
                            defaultExt: e,
                            totalCount: g + (t ? 1 : -1)
                        })
                    }), [g]),
                    O = Object(r.useCallback)((function(e, t) {
                        o({
                            include: e,
                            totalCount: g + (t ? 1 : -1)
                        })
                    }), [g]),
                    j = Object(r.useCallback)((function(e) {
                        return !m.current.get(e)
                    }), [m]),
                    C = Object(r.useCallback)((function(e) {
                        o(e)
                    }), []);
                return a.a.createElement("div", {
                    className: p()("svc_option groups", {
                        being_setup: i
                    })
                }, t && a.a.createElement(a.a.Fragment, null, a.a.createElement(T, {
                    value: t.duration,
                    editMode: i,
                    onChangeData: C
                }), a.a.createElement("div", {
                    className: "option"
                }, a.a.createElement("div", {
                    className: "hd"
                }, a.a.createElement("em", null, c("drive.versionhistory.filetype.header"))), a.a.createElement("div", {
                    className: "set"
                }, "".concat(c("drive.versionhistory.filetype.total"), " "), a.a.createElement("span", {
                    className: "point"
                }, Object(b.a)(t.totalCount)), a.a.createElement("div", {
                    className: "list_box"
                }, a.a.createElement(D, {
                    data: t.defaultExt,
                    onChangeData: h
                }), a.a.createElement(F, {
                    data: t.include,
                    validate: j,
                    onChangeData: O
                })))), i && a.a.createElement("ul", {
                    className: "lw_note_list"
                }, a.a.createElement("li", null, c("teamgroup.versionhistory.addedfile.desc1")), !s && !f.isLite && a.a.createElement("li", null, c("teamgroup.versionhistory.addedfile.desc2")), s && a.a.createElement("li", null, d("message-folder") ? c("teamgroup.versionhistory.addedfile.desc2") : c("teamgroup.versionhistory.addedfile.desc3")))))
            }

            function U(e, t, n, r, a, o, i) {
                try {
                    var u = e[o](i),
                        c = u.value
                } catch (e) {
                    return void n(e)
                }
                u.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function K(e) {
                var t = e.fileVersion,
                    n = Object(u.a)().t,
                    o = Object(f.a)().isFreePlan,
                    i = Object(r.useRef)(null),
                    m = o("drive") || !t.dataChanged;
                return a.a.createElement(l.d, {
                    className: "service",
                    title: n("drive.general.versionhistory.header"),
                    task: t.editMode ? a.a.createElement(d.a, {
                        onCancel: t.onCancel,
                        onSave: function() {
                            Object(c.c)((function(e, t) {
                                return {
                                    type: "alert",
                                    title: n("drive.versionhistory.alert.confirmsave1"),
                                    description: n("common.alert.confirmsave.adapted.desc"),
                                    onCancel: t,
                                    onConfirm: e
                                }
                            })).then((function() {
                                i.current || (i.current = t.onSave().then((function() {
                                    i.current = null
                                })))
                            }))
                        },
                        cancelDisabled: m,
                        saveDisabled: m
                    }) : !o("drive") && a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: t.setEditModeTrue,
                        disabled: o("drive")
                    }, n("common.modify")),
                    onLeave: function() {
                        var e, n = (e = regeneratorRuntime.mark((function e(n) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (m) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(s.a)();
                                    case 3:
                                        t.onLeave(n);
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var o = e.apply(t, n);

                                function i(e) {
                                    U(o, r, a, i, u, "next", e)
                                }

                                function u(e) {
                                    U(o, r, a, i, u, "throw", e)
                                }
                                i(void 0)
                            }))
                        });
                        return function(e) {
                            return n.apply(this, arguments)
                        }
                    }()
                }, a.a.createElement(q, {
                    data: t.data,
                    editMode: t.editMode,
                    mergeData: t.mergeData
                }))
            }
            F.propTypes = {
                data: i.a.array,
                validate: i.a.func,
                onChangeData: i.a.func
            }, F.defaultProps = {
                validate: function() {
                    return !0
                }
            }, q.propTypes = {
                data: i.a.any,
                mergeData: i.a.func,
                editMode: i.a.bool,
                dataChanged: i.a.bool
            }, K.propTypes = {
                fileVersion: i.a.any.isRequired,
                page: i.a.string
            }, K.defaultProps = {
                page: "drive"
            };
            var G = n(1696),
                X = n(1712);

            function W(e) {
                return (W = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function $(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function J(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? $(Object(n), !0).forEach((function(t) {
                        z(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function z(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != W(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != W(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == W(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function B(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return H(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? H(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function H(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Q = "/drive/r/v1/config/file-version";

            function Y(e) {
                return {
                    excludeExtensions: Object.values(e.defaultExt).reduce((function(e, t) {
                        return e = t.list.reduce((function(e, t) {
                            var n = t.ext;
                            return t.use || e.push(n), e
                        }), e)
                    }), []),
                    includeExtensions: e.include,
                    versionDuration: e.duration
                }
            }

            function Z(e) {
                var t = e.data,
                    n = function(e) {
                        return e.defaultExtension.reduce((function(e, t) {
                            return e + t.extensionList.length
                        }), 0) + e.includeExtensions.length - e.excludeExtensions.length
                    }(t),
                    r = t.excludeExtensions.sort(),
                    a = B(t.defaultExtension.map((function(e) {
                        var t = e.fileType,
                            n = e.extensionList,
                            a = 0,
                            o = n.map((function(e) {
                                var t = !r.includes(e, a);
                                return t || a++, {
                                    ext: e,
                                    use: t
                                }
                            }));
                        return z({}, t, {
                            type: t,
                            list: o,
                            includeCount: o.length - a
                        })
                    })), 2),
                    o = a[0],
                    i = a[1];
                return {
                    totalCount: n,
                    exclude: r,
                    include: t.includeExtensions,
                    duration: t.versionDuration,
                    defaultExt: J(J({}, o), i)
                }
            }

            function ee(e, t, n, r, a, o, i) {
                try {
                    var u = e[o](i),
                        c = u.value
                } catch (e) {
                    return void n(e)
                }
                u.done ? t(c) : Promise.resolve(c).then(r, a)
            }

            function te(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var o = e.apply(t, n);

                        function i(e) {
                            ee(o, r, a, i, u, "next", e)
                        }

                        function u(e) {
                            ee(o, r, a, i, u, "throw", e)
                        }
                        i(void 0)
                    }))
                }
            }

            function ne(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, u = [],
                            c = !0,
                            l = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                c = !1
                            } else
                                for (; !(c = (r = o.call(n)).done) && (u.push(r.value), u.length !== t); c = !0);
                        } catch (e) {
                            l = !0, a = e
                        } finally {
                            try {
                                if (!c && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (l) throw a
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return re(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? re(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function re(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function ae(e) {
                var t, n = J(J({}, t = Object(X.a)({
                        url: Q,
                        method: "get"
                    }, Z)), {}, {
                        reloadData: function() {
                            t.reloadData(Q)
                        }
                    }),
                    a = n.data,
                    o = n.mergeData,
                    i = n.resetData,
                    u = n.reloadData,
                    c = n.commitData,
                    l = n.dataChanged,
                    f = ne(Object(r.useState)(!1), 2),
                    d = f[0],
                    m = f[1],
                    p = Object(G.c)(),
                    v = Object(r.useCallback)((function(e) {
                        i(), m(!1), e()
                    }), []),
                    b = Object(r.useCallback)((function() {
                        c(), m(!0)
                    }), []),
                    y = Object(r.useCallback)(te(regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2, Object(s.a)();
                                case 2:
                                    i(), m(!1);
                                case 4:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    }))), []),
                    E = Object(r.useCallback)((function() {
                        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        return p(Object.assign({
                            url: Q,
                            method: "patch",
                            params: e,
                            data: Y(a)
                        }, t)).then((function() {
                            return u()
                        })).then((function() {
                            return c()
                        })).then((function() {
                            return m(!1)
                        }))
                    }), [a]);
                return {
                    data: a,
                    dataChanged: l,
                    mergeData: o,
                    resetData: i,
                    reloadData: u,
                    commitData: c,
                    editMode: d,
                    setEditModeTrue: b,
                    onLeave: v,
                    onCancel: y,
                    onSave: E
                }
            }
        }
    }
]);
//# sourceMappingURL=33.8ec75a0ff93017470506.js.map