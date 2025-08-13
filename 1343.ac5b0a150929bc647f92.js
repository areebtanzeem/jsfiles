(window.webpackJsonp = window.webpackJsonp || []).push([
    [1343], {
        2638: function(e, t, a) {
            "use strict";
            a.r(t), a.d(t, "default", (function() {
                return J
            }));
            var n = a(0),
                r = a.n(n),
                c = a(7),
                l = a.n(c),
                o = a(139),
                i = a(1712),
                s = a(44),
                m = a(15),
                u = a(1693),
                d = a(1697),
                b = a(108),
                f = a(1698),
                p = a(1768),
                y = a(1956),
                v = a(21),
                h = a.n(v),
                E = a(12),
                N = a.n(E),
                g = a(1691),
                O = a(215),
                _ = a(2144),
                w = a(1734),
                j = a(1941);

            function T(e) {
                var t = e.board,
                    a = e.onClick,
                    n = e.treeId,
                    c = void 0 === n ? 0 : n,
                    l = e.children,
                    i = e.isSelected,
                    s = e.inputNode,
                    m = e.isMoveCategory,
                    u = Object(o.a)().t;
                return r.a.createElement("li", {
                    key: t.boardNo,
                    className: h()({
                        indent: t.displayDepth > 1,
                        groups: t.bbsType === w.f.GROUP_TITLE,
                        selected: i
                    }),
                    onClick: function() {
                        a(t, c)
                    }
                }, r.a.createElement("div", {
                    className: h()("item", {
                        disabled: m && t.bbsType === w.f.BOARD
                    })
                }, s, t.bbsType === w.f.GROUP_TITLE && r.a.createElement("div", {
                    className: "category"
                }, r.a.createElement("strong", null, t.title)), t.bbsType === w.f.GROUP_TITLE || r.a.createElement("div", {
                    className: "name"
                }, t.displayDepth <= 1 && r.a.createElement("em", {
                    className: t.tenantBoard ? "ico_tenant" : "ico_board"
                }, t.tenantBoard ? u("home.board.blindbtn.groupcompany") : u("home.board.blindbtn.normal")), t.displayDepth > 1 && t.tenantBoard && r.a.createElement("em", {
                    className: "ico_tenant"
                }, u("home.board.blindbtn.groupcompany")), t.title)), l && r.a.createElement("ul", null, l))
            }

            function k(e) {
                return (k = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function R(e, t) {
                var a = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), a.push.apply(a, n)
                }
                return a
            }

            function S(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var a = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? R(Object(a), !0).forEach((function(t) {
                        A(e, t, a[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : R(Object(a)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(a, t))
                    }))
                }
                return e
            }

            function A(e, t, a) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != k(e) || !e) return e;
                        var a = e[Symbol.toPrimitive];
                        if (void 0 !== a) {
                            var n = a.call(e, t || "default");
                            if ("object" != k(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == k(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = a, e
            }

            function B(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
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
            T.propTypes = {
                board: j.a,
                onClick: N.a.func,
                treeId: N.a.number,
                children: N.a.node,
                isSelected: N.a.bool,
                inputNode: N.a.node,
                isMoveCategory: N.a.bool
            };
            var x = [{
                    value: w.e.LIST,
                    text: r.a.createElement(g.a, null, (function(e) {
                        return e("home.board.tableaction.boardtype")
                    }))
                }, {
                    value: w.e.PREVIEW,
                    text: r.a.createElement(g.a, null, (function(e) {
                        return e("home.board.tableaction.previewtype")
                    }))
                }, {
                    value: w.e.ALBUM,
                    text: r.a.createElement(g.a, null, (function(e) {
                        return e("home.board.tableaction.albumtype")
                    }))
                }],
                U = function(e) {
                    return e.data.boards
                };

            function P(e) {
                var t = e.mainBoards,
                    a = e.handleMergeMainBoards,
                    c = e.isShownBoardTrees,
                    i = e.handleShownBoardTrees,
                    s = e.isUsedRecentArticle,
                    m = e.setUsedRecentArticle,
                    u = Object(o.a)().t,
                    d = Object(_.a)("/home/bot-api/admin2/v2/boards", U),
                    b = d.boards,
                    f = d.firstBoard,
                    p = B(Object(n.useState)(0), 2),
                    y = p[0],
                    v = p[1];
                Object(n.useEffect)((function() {
                    v(null == t ? void 0 : t.length)
                }), [t]);
                var E = function(e, n) {
                        l.a.isEmpty(e) || e.bbsType === w.f.GROUP_TITLE || (a(t.map((function(t, a) {
                            return n !== a ? t : {
                                boardNo: e.boardNo,
                                title: e.title,
                                listType: e.listType
                            }
                        }))), j())
                    },
                    N = function(e, n) {
                        return function() {
                            a(t.map((function(t, a) {
                                return e !== a ? t : S(S({}, t), {}, {
                                    listType: n
                                })
                            })))
                        }
                    },
                    g = function(e) {
                        return function() {
                            i(c.map((function(t, a) {
                                return e === a && !t
                            })))
                        }
                    },
                    j = function() {
                        i([!1, !1, !1, !1])
                    };
                return r.a.createElement("div", {
                    className: "custom_area"
                }, r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("h5", null, u("home.main.new.lbl")), r.a.createElement("p", {
                    className: "desc"
                }, u("home.main.new.desc")), r.a.createElement("span", {
                    className: "check_cover"
                }, r.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_toggle",
                    id: "toggle2",
                    checked: s,
                    onChange: function() {}
                }), r.a.createElement("label", {
                    htmlFor: "toggle2",
                    onClick: function() {
                        return m(!s)
                    }
                }, "OFF"))), r.a.createElement("div", {
                    className: "box"
                }, r.a.createElement("h5", null, u("home.main.reveal.lbl")), r.a.createElement("div", {
                    className: "slt_group"
                }, l.a.range(1, 5).map((function(e) {
                    return r.a.createElement("span", {
                        key: e,
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        id: "boardNum_".concat(e),
                        className: "lw_radio",
                        name: "boardNum",
                        checked: y === e,
                        value: e,
                        onChange: function() {},
                        onClick: (n = e, function() {
                            if (n !== y)
                                if (y > n) a(t.slice(0, n));
                                else {
                                    for (var e = [], r = 1; r < n; r++) l.a.isEmpty(t[r]) && e.push({
                                        title: f.title,
                                        boardNo: f.boardNo,
                                        listType: f.listType
                                    });
                                    a(t.concat(e))
                                }
                        })
                    }), r.a.createElement("label", {
                        htmlFor: "boardNum_".concat(e)
                    }, e, " ", u("mail.general.attachment.common.count.lbl")));
                    var n
                })))), t.map((function(e, t) {
                    return r.a.createElement("div", {
                        className: "box",
                        key: t
                    }, r.a.createElement("h5", null, u("common.unit.board"), " ", t + 1), r.a.createElement("div", {
                        className: h()("lw_selectbox", {
                            on: c[t]
                        })
                    }, r.a.createElement("div", {
                        className: "lw_selectbox_label",
                        onClick: g(t)
                    }, r.a.createElement("em", {
                        className: e.tenantBoard ? "ico_tenant" : "ico_board"
                    }, u("home.board.blindbtn.normal")), e.title), r.a.createElement(O.a, {
                        className: "selectbox_layer"
                    }, r.a.createElement("ul", {
                        className: "home_board_list"
                    }, function e(a) {
                        return a && 0 !== a.length ? a.map((function(a) {
                            return r.a.createElement(T, {
                                board: a,
                                onClick: E,
                                treeId: t,
                                key: a.boardNo
                            }, e(a.subBoardList))
                        })) : null
                    }(b)))), r.a.createElement("div", {
                        className: "slt_group"
                    }, x.map((function(a) {
                        return r.a.createElement("span", {
                            key: a.value,
                            className: "radio_cover"
                        }, r.a.createElement("input", {
                            type: "radio",
                            className: "lw_radio",
                            name: "boardType".concat(t),
                            id: "boardType".concat(t, "_").concat(a.value),
                            value: a.value,
                            onChange: function() {},
                            onClick: N(t, a.value),
                            checked: e.listType === a.value ? "checked" : ""
                        }), r.a.createElement("label", {
                            htmlFor: "boardType".concat(t, "_").concat(a.value)
                        }, a.text))
                    }))))
                })))
            }
            P.propTypes = {
                mainBoards: N.a.arrayOf(N.a.shape({
                    title: N.a.string.isRequired,
                    boardNo: N.a.oneOfType([N.a.number, N.a.string]),
                    listType: N.a.oneOf(Object.values(w.e))
                })),
                handleMergeMainBoards: N.a.func.isRequired,
                isShownBoardTrees: N.a.arrayOf(N.a.bool.isRequired),
                handleShownBoardTrees: N.a.func.isRequired,
                isUsedRecentArticle: N.a.bool.isRequired,
                setUsedRecentArticle: N.a.func.isRequired
            };
            var I = a(32);

            function D(e) {
                var t = e.mainBoards,
                    a = e.isUsedRecentArticle,
                    n = Object(o.a)().t,
                    c = Object(m.e)().data,
                    l = c.optionProducts,
                    i = c.services,
                    s = i.has("mail"),
                    u = l.has(I.a.DRIVE) || i.has("drive");
                return r.a.createElement("div", {
                    className: "preview_area"
                }, r.a.createElement("div", {
                    className: h()("preview home lite", {
                        drive: u,
                        mail: s
                    })
                }, r.a.createElement("ul", {
                    className: "menu_list"
                }, r.a.createElement("li", {
                    className: "menu_list_board on"
                }, r.a.createElement("span", {
                    className: "thumb"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "board"))), r.a.createElement("li", {
                    className: "menu_list_message"
                }, r.a.createElement("span", {
                    className: "thumb"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "message"))), s && r.a.createElement("li", {
                    className: "menu_list_mail"
                }, r.a.createElement("span", {
                    className: "thumb"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "mail"))), r.a.createElement("li", {
                    className: "menu_list_calendar"
                }, r.a.createElement("span", {
                    className: "thumb"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "calendar"))), r.a.createElement("li", {
                    className: "menu_list_contact"
                }, r.a.createElement("span", {
                    className: "thumb"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "contact"))), u && r.a.createElement("li", {
                    className: "menu_list_drive"
                }, r.a.createElement("span", {
                    className: "thumb"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "drive"))), r.a.createElement("li", {
                    className: "menu_list_task"
                }, r.a.createElement("span", {
                    className: "thumb"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "task"))), r.a.createElement("li", {
                    className: "menu_list_form"
                }, r.a.createElement("span", {
                    className: "thumb"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "form")))), r.a.createElement("ol", null, a && r.a.createElement("li", {
                    className: "type_list"
                }, n("home.main.new.lbl")), t && t.map((function(e, t) {
                    return r.a.createElement("li", {
                        key: t,
                        className: "type_".concat(e.listType.toLowerCase())
                    }, e.listType)
                })))))
            }

            function M(e, t, a, n, r, c, l) {
                try {
                    var o = e[c](l),
                        i = o.value
                } catch (e) {
                    return void a(e)
                }
                o.done ? t(i) : Promise.resolve(i).then(n, r)
            }

            function q(e) {
                return function() {
                    var t = this,
                        a = arguments;
                    return new Promise((function(n, r) {
                        var c = e.apply(t, a);

                        function l(e) {
                            M(c, n, r, l, o, "next", e)
                        }

                        function o(e) {
                            M(c, n, r, l, o, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var a = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != a) {
                        var n, r, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (a = a.call(e)).next, 0 === t) {
                                if (Object(a) !== a) return;
                                i = !1
                            } else
                                for (; !(i = (n = c.call(a)).done) && (o.push(n.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!i && null != a.return && (l = a.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return F(e, t);
                        var a = {}.toString.call(e).slice(8, -1);
                        return "Object" === a && e.constructor && (a = e.constructor.name), "Map" === a || "Set" === a ? Array.from(e) : "Arguments" === a || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? F(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function F(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var a = 0, n = Array(t); a < t; a++) n[a] = e[a];
                return n
            }
            D.propTypes = {
                mainBoards: N.a.arrayOf(N.a.shape({
                    title: N.a.string.isRequired,
                    boardNo: N.a.oneOfType([N.a.number, N.a.string]),
                    listType: N.a.oneOf(Object.values(w.e))
                })),
                isUsedRecentArticle: N.a.bool.isRequired
            };
            var G = "/home/bot-api/admin2/v2/domain/main-view";

            function J() {
                var e = Object(o.a)().t,
                    t = Object(i.a)(G, (function(e) {
                        var t = e.data;
                        return {
                            isUsedRecentArticle: t.isUsedRecentArticle,
                            mainBoardsConfig: t.mainBoardsConfig.map((function(e) {
                                return {
                                    listType: e.listType,
                                    title: e.title,
                                    boardNo: e.boardNo
                                }
                            }))
                        }
                    }), null, {
                        axiosInstance: p.a
                    }),
                    a = t.data,
                    c = t.mergeData,
                    v = t.resetData,
                    h = t.commitData,
                    E = t.getOriginalData,
                    N = Object(m.e)().ui.view,
                    g = L(Object(n.useState)([!1, !1, !1, !1]), 2),
                    O = g[0],
                    _ = g[1],
                    w = Object(p.b)(),
                    j = L(Object(n.useState)(!1), 2),
                    T = j[0],
                    k = j[1],
                    R = Object(m.e)().data.services.has("home");
                Object(n.useEffect)((function() {
                    k(!l.a.isEqual(E(), a))
                }), [a]);
                var S = function() {
                        w.put(G, a).then((function() {
                            h(), k(!1), Object(d.a)(e("common.toast.saved"))
                        }))
                    },
                    A = function() {
                        var e = q(regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!T) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(f.a)();
                                    case 3:
                                        v(), _([!1, !1, !1, !1]);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }();
                return R ? r.a.createElement(u.c, {
                    breadcrumbs: [{
                        label: e("gnb.service")
                    }]
                }, r.a.createElement(u.b, {
                    className: "service",
                    title: e("home.pgtit"),
                    guide: "/adm-svchm-qm2",
                    task: r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: A,
                        disabled: !T
                    }, e("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        onClick: function() {
                            Object(s.c)({
                                type: "alert",
                                title: e("common.alert.confirmsave.tit"),
                                description: e("common.alert.confirmsave.desc.five"),
                                onConfirm: function() {
                                    s.c.close(), S()
                                },
                                onCancel: s.c.close
                            })
                        },
                        disabled: !T
                    }, e("common.save"))),
                    tabs: Object(y.a)(N),
                    sticky: !0,
                    onLeave: function() {
                        var e = q(regeneratorRuntime.mark((function e(t) {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!T) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(f.a)();
                                    case 3:
                                        return e.abrupt("return", t());
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })));
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    }()
                }, !l.a.isEmpty(a) && r.a.createElement("div", {
                    className: "custom_cover"
                }, r.a.createElement(D, {
                    mainBoards: a.mainBoardsConfig,
                    isUsedRecentArticle: a.isUsedRecentArticle
                }), r.a.createElement(P, {
                    mainBoards: a.mainBoardsConfig,
                    handleMergeMainBoards: function(e) {
                        c({
                            mainBoardsConfig: e
                        })
                    },
                    isShownBoardTrees: O,
                    handleShownBoardTrees: function(e) {
                        _(e)
                    },
                    isUsedRecentArticle: a.isUsedRecentArticle,
                    setUsedRecentArticle: function(e) {
                        c({
                            isUsedRecentArticle: e
                        })
                    }
                })))) : r.a.createElement(b.c, null)
            }
        }
    }
]);
//# sourceMappingURL=1343.ac5b0a150929bc647f92.js.map