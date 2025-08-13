(window.webpackJsonp = window.webpackJsonp || []).push([
    [1318], {
        2601: function(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(0),
                a = n.n(r),
                o = n(21),
                c = n.n(o),
                l = n(139),
                i = n(46),
                u = n(1699),
                s = n(44),
                m = n(1702),
                p = n(1693),
                f = n(216),
                b = n(1698),
                d = n(2035),
                C = n(1931),
                v = n(7),
                h = n.n(v),
                E = n(45),
                y = n(2281),
                g = n(12),
                A = n.n(g);

            function O(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return j(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? j(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function w(e) {
                var t = e.children,
                    n = e.tag,
                    r = void 0 === n ? "div" : n,
                    o = e.className,
                    c = e.gap,
                    l = e.index,
                    i = e.onChange,
                    u = e.swipeable;
                return void 0 !== u && u ? a.a.createElement(N, {
                    tag: r,
                    className: o,
                    gap: c,
                    index: l,
                    onChange: i
                }, t) : a.a.createElement(I, {
                    tag: r,
                    className: o,
                    gap: c,
                    index: l,
                    onChange: i
                }, t)
            }

            function N(e) {
                var t = e.children,
                    n = e.tag,
                    o = void 0 === n ? "div" : n,
                    c = e.className,
                    l = e.gap,
                    i = e.index,
                    u = e.onChange,
                    s = Object(r.useRef)(null);
                return Object(r.useEffect)((function() {
                    s.current.moveTo(i)
                }), [i]), a.a.createElement(y.a, {
                    tag: o,
                    viewportTag: o,
                    cameraTag: o,
                    className: c,
                    inputType: ["touch", "mouse"],
                    gap: l,
                    autoResize: !0,
                    collectStatistics: !1,
                    ref: s,
                    onChange: u
                }, t)
            }

            function I(e) {
                var t = e.children,
                    n = e.tag,
                    o = void 0 === n ? "div" : n,
                    c = e.className,
                    l = e.index;
                Object(r.useEffect)((function() {
                    s(m(l))
                }), [l]);
                var i = O(Object(r.useState)(), 2),
                    u = i[0],
                    s = i[1],
                    m = function(e) {
                        return {
                            transform: "translateX(".concat(0 - 100 * e, "%)"),
                            transition: "transform 0.2s ease"
                        }
                    };
                return a.a.createElement(o, {
                    className: c,
                    style: u
                }, t)
            }
            w.propTypes = {
                children: A.a.node.isRequired,
                tag: A.a.string,
                className: A.a.string,
                gap: A.a.number,
                index: A.a.number.isRequired,
                onChange: A.a.func.isRequired,
                swipeable: A.a.bool
            }, N.propTypes = {
                children: A.a.node.isRequired,
                tag: A.a.string,
                className: A.a.string,
                gap: A.a.number,
                index: A.a.number.isRequired,
                onChange: A.a.func.isRequired
            }, I.propTypes = {
                children: A.a.node.isRequired,
                tag: A.a.string,
                className: A.a.string,
                index: A.a.number.isRequired
            };
            var _ = n(1700),
                k = n(2001),
                x = function(e) {
                    var t = e.colorChips,
                        n = e.selectedColorChip,
                        r = e.onSelect,
                        o = function(e) {
                            return function(t) {
                                t.currentTarget.checked && r(e)
                            }
                        };
                    return a.a.createElement("ul", {
                        className: "color_list"
                    }, t.map((function(e, t) {
                        var r = e.name,
                            c = "mainColor-".concat(r);
                        return a.a.createElement("li", {
                            key: r,
                            className: "color_".concat(r)
                        }, a.a.createElement("input", {
                            type: "radio",
                            id: c,
                            name: "mainColor",
                            checked: t === n,
                            onChange: o(t)
                        }), a.a.createElement("label", {
                            htmlFor: c
                        }, k.c[r]))
                    })))
                },
                T = n(2220),
                S = n(144),
                M = n(1976),
                P = n(2569),
                F = n(2457),
                W = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                },
                B = function() {
                    return a.a.createElement("div", {
                        style: {
                            background: "#ffffff",
                            border: "1px solid #444444",
                            borderRadius: "2px",
                            width: "3px",
                            height: "3px",
                            cursor: "crosshair",
                            transform: "translate(-2.5px, -2.5px)"
                        }
                    })
                },
                R = function() {
                    return a.a.createElement("div", {
                        style: {
                            background: "#ffffff",
                            border: "0.5px solid #aaaaaa",
                            width: "2px",
                            height: "11px",
                            cursor: "crosshair",
                            transform: "translate(-1.5px, 0)"
                        }
                    })
                },
                L = Object(P.a)((function(e) {
                    var t = e.color,
                        n = e.onChange,
                        r = W(e, ["color", "onChange"]);
                    return a.a.createElement("div", {
                        className: "cp-panel"
                    }, a.a.createElement("div", {
                        className: "cp-panel-color"
                    }, a.a.createElement(F.Saturation, Object.assign({}, r, {
                        color: t,
                        pointer: B,
                        onChange: n
                    }))), a.a.createElement("div", {
                        className: "cp-panel-hue"
                    }, a.a.createElement(F.Hue, Object.assign({}, r, {
                        color: t,
                        pointer: R,
                        onChange: n
                    }))))
                }));

            function z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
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

            function K(e) {
                var t = Object(T.toState)(e).rgb;
                return (299 * t.r + 587 * t.g + 114 * t.b) / 1e3 > 125
            }

            function D(e) {
                return e.replace(/#/g, "")
            }
            var q = function(e) {
                    var t = e.color,
                        n = e.checked,
                        o = e.disabled,
                        i = e.setIsEditingMainColorInput,
                        u = e.validateMainColor,
                        s = e.onChange,
                        m = e.onEnable,
                        p = Object(l.a)().t,
                        f = Object(S.b)(),
                        b = z(Object(r.useState)(t), 2),
                        d = b[0],
                        C = b[1],
                        v = z(Object(r.useState)((function() {
                            return D(t)
                        })), 2),
                        h = v[0],
                        E = v[1],
                        y = z(Object(r.useState)(t), 2),
                        g = y[0],
                        A = y[1],
                        O = function(e) {
                            s(e), C(e), E(D(e))
                        };
                    return Object(r.useLayoutEffect)((function() {
                        Object(M.d)(t) && A(t)
                    }), [t]), Object(r.useEffect)((function() {
                        n && C(t)
                    }), [n]), a.a.createElement("div", {
                        className: "color_picker_wrap"
                    }, a.a.createElement(L, {
                        color: d,
                        onChange: function(e) {
                            var t = e.hex;
                            O(t), i(!1)
                        }
                    }), a.a.createElement("div", {
                        className: "cp-manual"
                    }, a.a.createElement("span", {
                        className: c()("cp-preview", {
                            selected: n,
                            light_color: K(t)
                        })
                    }, a.a.createElement("span", {
                        className: "cp-preview-inner",
                        style: {
                            backgroundColor: o ? "" : g
                        },
                        onClick: m
                    })), a.a.createElement("label", {
                        htmlFor: "cpcode".concat(f),
                        className: "blind"
                    }, p("customize.color.blind.inputrgb.lbl")), a.a.createElement("input", {
                        type: "text",
                        id: "cpcode".concat(f),
                        className: c()("cp-code", {
                            disabled: o
                        }),
                        value: o ? "" : "#".concat(h),
                        onFocus: m,
                        onChange: function(e) {
                            O(e.currentTarget.value), i(!0)
                        },
                        onBlur: function() {
                            u()
                        }
                    })))
                },
                U = n(15),
                $ = n(1936),
                J = function(e) {
                    var t = e.mainColor,
                        n = e.fontColor,
                        r = Object(C.b)().pcWebBlocked,
                        o = Object(U.e)().data;
                    return a.a.createElement("div", {
                        className: c()("swipe_item", "lite", {
                            ui_freeplus: r,
                            font_white: n === i.e.WHITE,
                            font_black: n === i.e.PCWEB_BLACK,
                            drive: Object($.b)("drive", o),
                            mail: Object($.b)("mail", o)
                        })
                    }, a.a.createElement("div", {
                        className: "preview pc"
                    }, a.a.createElement("div", {
                        className: "main_color",
                        style: {
                            backgroundColor: t
                        }
                    })))
                },
                X = function(e) {
                    var t = e.mainColor,
                        n = e.fontColor,
                        r = e.fabColor,
                        o = e.fabFontColor,
                        l = Object(C.b)().mobileAppBlocked,
                        u = Object(U.e)().data;
                    return a.a.createElement("div", {
                        className: c()("swipe_item", {
                            ui_freeplus: l,
                            font_white: n === i.e.WHITE,
                            font_black: n === i.e.BLACK,
                            lite: !Object($.b)("mail", u)
                        })
                    }, a.a.createElement("div", {
                        className: "preview app_m"
                    }, a.a.createElement("div", {
                        className: "main_color",
                        style: {
                            backgroundColor: t
                        }
                    }, a.a.createElement("span", {
                        className: "btn_fab",
                        style: {
                            backgroundColor: r,
                            color: o
                        }
                    }))), a.a.createElement("div", {
                        className: "preview app_m_sub"
                    }, a.a.createElement("div", {
                        className: "main_color",
                        style: {
                            backgroundColor: t
                        }
                    })))
                },
                G = function(e) {
                    var t = e.mainColor,
                        n = e.fontColor,
                        r = e.fabColor,
                        o = e.fabFontColor,
                        l = Object(C.b)().pcAppBlocked,
                        u = Object(U.e)().data,
                        s = ["mail", "home", "calendar", "task", "form", "drive"].filter((function(e) {
                            return Object($.b)(e, u)
                        })),
                        m = function(e) {
                            return "home" === e ? "board" : e
                        };
                    return a.a.createElement("div", {
                        className: c()("swipe_item", {
                            ui_freeplus: l,
                            font_white: n === i.e.WHITE,
                            font_black: n === i.e.PCAPP_BLACK
                        })
                    }, a.a.createElement("div", {
                        className: "preview app_pc"
                    }, a.a.createElement("div", {
                        className: "main_color",
                        style: {
                            backgroundColor: t
                        }
                    }, a.a.createElement("ul", {
                        className: "custom_menu_list"
                    }, s.map((function(e) {
                        return a.a.createElement("li", {
                            key: e,
                            className: m(e)
                        }, a.a.createElement("i", {
                            className: "blind"
                        }))
                    }))), a.a.createElement("ul", {
                        className: "menu_list"
                    }, a.a.createElement("li", {
                        className: "contact"
                    }, a.a.createElement("i", {
                        className: "blind"
                    })), a.a.createElement("li", {
                        className: "chat"
                    }, a.a.createElement("i", {
                        className: "blind"
                    })), a.a.createElement("li", {
                        className: "noti"
                    }, a.a.createElement("i", {
                        className: "blind"
                    }))), a.a.createElement("span", {
                        className: "btn_fab",
                        style: {
                            backgroundColor: r,
                            color: o
                        }
                    }))))
                };

            function Q(e) {
                return function(e) {
                    if (Array.isArray(e)) return Z(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Y(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function V(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || Y(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                if (e) {
                    if ("string" == typeof e) return Z(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Z(e, t) : void 0
                }
            }

            function Z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ee = function(e) {
                var t = e.data,
                    n = e.isEditingMainColorInput,
                    o = e.previewPage,
                    u = e.setIsEditingMainColorInput,
                    s = e.setPreviewPage,
                    m = e.validateMainColor,
                    p = e.onChangeColor,
                    f = Object(l.a)().t,
                    b = Object(C.b)(),
                    d = b.commonColorBlocked,
                    v = b.mobileAppPreview,
                    y = b.pcAppPreview,
                    g = V(Object(r.useState)(t), 2),
                    A = g[0],
                    O = g[1],
                    j = [0].concat(Q(v ? [1] : []), Q(y ? [2] : [])),
                    N = 0 === j.indexOf(o),
                    I = j.indexOf(o) === j.length - 1,
                    T = function(e) {
                        var n = e.color;
                        return (h.a.isString(n) ? n : n.mobileAppMainColor).toUpperCase() === t.mobileAppMainColor.toUpperCase()
                    },
                    S = Object(r.useMemo)((function() {
                        if (t.mainColorChoiceType === i.b.DIRECT) return null;
                        var e = k.e.findIndex(T);
                        return e > -1 ? e : null
                    }), [t]),
                    P = function(e) {
                        if (e && h.a.isString(e.color)) {
                            var t = e.color,
                                n = Object(M.b)(t) ? i.e.WHITE : i.e.PCAPP_BLACK,
                                r = Object(M.b)(t) ? i.e.WHITE : i.e.PCWEB_BLACK;
                            p({
                                mainColorChoiceType: i.b.SIMPLE,
                                mobileAppFabColor: t,
                                mobileAppFontColor: i.e.WHITE,
                                mobileAppMainColor: t,
                                pcAppFontColor: n,
                                pcAppMainColor: t,
                                pcWebFontColor: r,
                                pcWebMainColor: t
                            })
                        } else p(k.f)
                    },
                    F = function(e) {
                        var t = K(e) ? i.e.BLACK : i.e.WHITE,
                            n = K(e) ? i.e.PCAPP_BLACK : i.e.WHITE,
                            r = K(e) ? i.e.PCWEB_BLACK : i.e.WHITE;
                        p({
                            mainColorChoiceType: i.b.DIRECT,
                            mobileAppFabColor: e,
                            mobileAppFontColor: t,
                            mobileAppMainColor: e,
                            pcAppFontColor: n,
                            pcAppMainColor: e,
                            pcWebFontColor: r,
                            pcWebMainColor: e
                        })
                    },
                    W = function(e) {
                        return function() {
                            t.mainColorChoiceType === i.b.SIMPLE && F(t.mobileAppMainColor), p({
                                mobileAppFontColor: e,
                                pcAppFontColor: e === i.e.WHITE ? e : i.e.PCAPP_BLACK,
                                pcWebFontColor: e === i.e.WHITE ? e : i.e.PCWEB_BLACK
                            })
                        }
                    },
                    B = function(e) {
                        t.mainColorChoiceType !== i.b.DIRECT && (e.stopPropagation(), e.preventDefault(), F(t.mobileAppMainColor))
                    };
                return Object(r.useEffect)((function() {
                    Object(M.d)(t.mobileAppMainColor) && O(t)
                }), [t]), a.a.createElement("div", {
                    className: c()("custom_cover ", {
                        ui_freeplus: d
                    })
                }, a.a.createElement("div", {
                    className: "preview_area"
                }, a.a.createElement("div", {
                    className: "preview_head"
                }, !N && a.a.createElement("button", {
                    type: "button",
                    className: "btn_prev",
                    onClick: function() {
                        s((function(e) {
                            return Math.max(e - 1, 0)
                        }))
                    }
                }, f("cm_prev_btn")), a.a.createElement("h4", {
                    className: "tit"
                }, k.d[o]), !I && a.a.createElement("button", {
                    type: "button",
                    className: "btn_next",
                    onClick: function() {
                        s((function(e) {
                            return Math.min(e + 1, 2)
                        }))
                    }
                }, f("common.next"))), a.a.createElement(w, {
                    className: "swipe",
                    gap: 50,
                    index: o,
                    onChange: function(e) {
                        var t = e.index;
                        s(Math.max(t, 0))
                    },
                    swipeable: !E.isIE
                }, a.a.createElement(J, {
                    mainColor: A.pcWebMainColor,
                    fontColor: Object(M.c)(A) ? void 0 : A.pcWebFontColor
                }), v && a.a.createElement(X, {
                    mainColor: A.mobileAppMainColor,
                    fontColor: A.mobileAppFontColor,
                    fabColor: A.mobileAppFabColor,
                    fabFontColor: Object(M.c)(A) ? i.e.WHITE : A.mobileAppFontColor
                }), y && a.a.createElement(G, {
                    mainColor: A.pcAppMainColor,
                    fontColor: Object(M.c)(A) ? void 0 : A.pcAppFontColor,
                    fabColor: A.mobileAppFabColor,
                    fabFontColor: Object(M.c)(A) ? i.e.WHITE : A.pcAppFontColor
                })), a.a.createElement("div", {
                    className: "step"
                }, a.a.createElement("span", {
                    className: c()({
                        current: 0 === o
                    })
                }, f("customize.color.preview.lblpcweb")), v && a.a.createElement("span", {
                    className: c()({
                        current: 1 === o
                    })
                }, f("customize.color.preview.lbl.mobileapp")), y && a.a.createElement("span", {
                    className: c()({
                        current: 2 === o
                    })
                }, f("customize.color.preview.lbl.pcapp")))), a.a.createElement("div", {
                    className: "custom_area"
                }, a.a.createElement("div", {
                    className: c()("box", {
                        unselected: t.mainColorChoiceType !== i.b.SIMPLE
                    })
                }, a.a.createElement("h5", {
                    onClickCapture: function(e) {
                        if (t.mainColorChoiceType !== i.b.SIMPLE) {
                            e.stopPropagation(), e.preventDefault();
                            var n = k.e.find(T);
                            P(n)
                        }
                    }
                }, f("customize.color.header.choicetype.simple"), a.a.createElement(_.d, {
                    useCloseButton: !0
                }, a.a.createElement("p", {
                    className: "msg"
                }, f("customize.color.tooltip1")))), a.a.createElement(x, {
                    colorChips: k.e,
                    selectedColorChip: S,
                    onSelect: function(e) {
                        var t = k.e[e];
                        P(t), u(!1)
                    }
                })), a.a.createElement("div", {
                    className: c()("box", {
                        unselected: t.mainColorChoiceType !== i.b.DIRECT
                    })
                }, a.a.createElement("h5", {
                    onClickCapture: B
                }, f("customize.color.btn.directinput"), " ", a.a.createElement(_.d, {
                    useCloseButton: !0
                }, a.a.createElement("p", {
                    className: "msg"
                }, f("customize.color.tooltip2")))), a.a.createElement(q, {
                    color: t.mobileAppMainColor,
                    checked: t.mainColorChoiceType === i.b.DIRECT && !n,
                    disabled: t.mainColorChoiceType !== i.b.DIRECT,
                    setIsEditingMainColorInput: u,
                    validateMainColor: m,
                    onChange: F,
                    onEnable: B
                }), a.a.createElement("h5", {
                    onClickCapture: B
                }, f("customize.color.header.fonticon"), a.a.createElement(_.d, {
                    useCloseButton: !0
                }, a.a.createElement("p", {
                    className: "msg"
                }, f("customize.color.tooltip3")))), a.a.createElement("ul", {
                    className: "color_list"
                }, a.a.createElement("li", {
                    className: "color_white"
                }, a.a.createElement("input", {
                    type: "radio",
                    id: "colorWhite",
                    name: "fontColor",
                    checked: t.mobileAppFontColor === i.e.WHITE && t.mainColorChoiceType === i.b.DIRECT,
                    onClick: W(i.e.WHITE),
                    readOnly: !0
                }), a.a.createElement("label", {
                    htmlFor: "colorWhite"
                }, f("customize.color.white"))), a.a.createElement("li", {
                    className: "color_black"
                }, a.a.createElement("input", {
                    type: "radio",
                    id: "colorBlack",
                    name: "fontColor",
                    checked: t.mobileAppFontColor === i.e.BLACK && t.mainColorChoiceType === i.b.DIRECT,
                    onClick: W(i.e.BLACK),
                    readOnly: !0
                }), a.a.createElement("label", {
                    htmlFor: "colorBlack"
                }, f("customize.color.black")))))))
            };

            function te(e) {
                return function(e) {
                    if (Array.isArray(e)) return ae(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || re(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ne(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, l = [],
                            i = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || re(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function re(e, t) {
                if (e) {
                    if ("string" == typeof e) return ae(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ae(e, t) : void 0
                }
            }

            function ae(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var oe = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, o) {
                    function c(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function l(e) {
                        try {
                            i(r.throw(e))
                        } catch (e) {
                            o(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(c, l)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };
            t.default = function() {
                var e = Object(l.a)().t,
                    t = Object(C.b)(),
                    n = t.commonColorBlocked,
                    o = t.mobileAppPreview,
                    v = Object(d.a)(),
                    h = ne(Object(f.d)(void 0), 2),
                    E = h[0],
                    y = h[1],
                    g = ne(Object(m.a)(E), 2),
                    A = g[0],
                    O = g[1],
                    j = Object(r.useMemo)((function() {
                        return !(!A.added && !A.removed)
                    }), [A]),
                    w = ne(Object(r.useState)(!1), 2),
                    N = w[0],
                    I = w[1],
                    _ = o ? 1 : 0,
                    x = ne(Object(r.useState)(_), 2),
                    T = x[0],
                    S = x[1],
                    P = function() {
                        return oe(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (E) {
                                            t.next = 2;
                                            break
                                        }
                                        return t.abrupt("return");
                                    case 2:
                                        if (Object(M.d)(E.mobileAppMainColor)) {
                                            t.next = 5;
                                            break
                                        }
                                        return t.next = 5, Object(s.c)((function(t, n) {
                                            return {
                                                type: "alert",
                                                title: e("customize.color.alert.falsecolor.tit"),
                                                onConfirm: n
                                            }
                                        }));
                                    case 5:
                                        I(!1);
                                    case 6:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    };
                return Object(r.useEffect)((function() {
                    i.h.getCustomColors({
                        sendAudit: !0
                    }).then((function(e) {
                        var t = e.data;
                        y(t), O(t)
                    }))
                }), []), a.a.createElement(p.c, {
                    breadcrumbs: [{
                        label: e("gnb.settings")
                    }],
                    banners: te(n ? [u.b.BLOCK_FREE_PLAN] : [])
                }, a.a.createElement(p.b, {
                    className: "general",
                    taskClassName: c()({
                        ui_freeplus: n
                    }),
                    title: e("customize.pgtit"),
                    guide: "/adm-setcustom-color-qm",
                    tabs: v,
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                        type: "button",
                        className: "btn_cancel",
                        onClick: function() {
                            S(_), y(k.f)
                        }
                    }, e("common.init")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_save",
                        disabled: !j,
                        onClick: function() {
                            return oe(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (E) {
                                                t.next = 2;
                                                break
                                            }
                                            return t.abrupt("return");
                                        case 2:
                                            return t.prev = 2, t.next = 5, P();
                                        case 5:
                                            return t.next = 7, Object(s.c)((function(t, n) {
                                                return {
                                                    title: e("common.alert.confirmsave.tit"),
                                                    description: e("common.alert.confirmsave.desc.later"),
                                                    onConfirm: t,
                                                    onCancel: n
                                                }
                                            }));
                                        case 7:
                                            return t.next = 9, i.h.postCustomColors(Object(M.a)(E));
                                        case 9:
                                            O(), Object(s.c)({
                                                type: "confirm",
                                                title: e("customize.mobileapp.alert.savecomplete.tit"),
                                                onConfirm: s.c.close
                                            }), t.next = 17;
                                            break;
                                        case 13:
                                            t.prev = 13, t.t0 = t.catch(2), (n = t.t0.message) && Object(s.c)({
                                                title: e("default.error.msg2"),
                                                description: n,
                                                onConfirm: s.c.close
                                            });
                                        case 17:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [2, 13]
                                ])
                            })))
                        }
                    }, e("common.save"))),
                    onLeave: function(e) {
                        return oe(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!j) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(b.a)();
                                    case 3:
                                        return t.abrupt("return", e());
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, E && a.a.createElement(ee, {
                    data: E,
                    isEditingMainColorInput: N,
                    previewPage: T,
                    setIsEditingMainColorInput: I,
                    setPreviewPage: S,
                    validateMainColor: P,
                    onChangeColor: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : k.f;
                        return y(e)
                    }
                })))
            }
        }
    }
]);
//# sourceMappingURL=1318.7f18bfab1fd58feab923.js.map