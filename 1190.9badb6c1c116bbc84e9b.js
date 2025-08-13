(window.webpackJsonp = window.webpackJsonp || []).push([
    [1190], {
        1722: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return y
            })), n.d(t, "a", (function() {
                return E
            })), n.d(t, "b", (function() {
                return _
            })), n.d(t, "d", (function() {
                return g
            })), n.d(t, "e", (function() {
                return O
            }));
            var a = n(0),
                r = n.n(a),
                c = n(12),
                l = n.n(c),
                i = n(139),
                o = ["id"];

            function s() {
                return (s = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var a in n)({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
                    }
                    return e
                }).apply(null, arguments)
            }

            function u(e) {
                return function(e) {
                    if (Array.isArray(e)) return f(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || d(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || d(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                if (e) {
                    if ("string" == typeof e) return f(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                }
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var b = Object(a.createContext)({});

            function v(e, t, n) {
                var a = t[n];
                return e.some((function(e) {
                    return a === e[n]
                }))
            }

            function p(e, t) {
                return e.filter((function(e) {
                    return !t.current.has(e)
                }))
            }

            function y(e) {
                var t = e.list,
                    n = void 0 === t ? {} : t,
                    c = e.idName,
                    l = e.labelName,
                    i = e.children,
                    o = e.maxCount,
                    s = e.onChange,
                    d = e.onLimit,
                    f = m(Object(a.useState)([]), 2),
                    y = f[0],
                    h = f[1],
                    E = m(Object(a.useState)(null), 2),
                    _ = E[0],
                    g = E[1],
                    O = Object(a.useRef)(new Set),
                    N = function(e) {
                        o < e.length ? d() : h(e)
                    };
                if (O.current) {
                    var j = O.current;
                    j.has(n) || (j.clear(), j.add(n))
                }
                return Object(a.useEffect)((function() {
                    var e = p(n, O);
                    e.length ? g(!!y.length && !e.some((function(e) {
                        return !v(y, e, c)
                    }))) : g(null)
                }), [n, y]), Object(a.useEffect)((function() {
                    s(y)
                }), [y]), r.a.createElement(b.Provider, {
                    value: {
                        selection: y,
                        idName: c,
                        labelName: l,
                        checkedAll: _,
                        toggleAll: function() {
                            var e = p(n, O),
                                t = y.filter((function(t) {
                                    var n = t[c];
                                    return !e.some((function(e) {
                                        return n === e[c]
                                    }))
                                }));
                            if (!_) {
                                var a = t.concat.apply(t, u(e)).length;
                                if (o < a) {
                                    var r = a - o;
                                    return d(), e.splice(e.length - r), t.unshift.apply(t, u(e)), void h(t)
                                }
                                t.unshift.apply(t, u(e)), N(t)
                            } else N(t)
                        },
                        toggle: function(e) {
                            var t = e[c],
                                n = y.findIndex((function(e) {
                                    return t === e[c]
                                })),
                                a = y.concat(); - 1 < n ? a.splice(n, 1) : O.current.has(e) || a.unshift(e), N(a)
                        },
                        isCheck: function(e) {
                            return v(y, e, c)
                        },
                        clearSelection: function() {
                            return h([])
                        },
                        enableItem: function(e) {
                            return O.current.delete(e)
                        },
                        disableItem: function(e) {
                            return O.current.add(e)
                        }
                    }
                }, i)
            }

            function h(e) {
                var t = e.id,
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
                            var c = Object.getOwnPropertySymbols(e);
                            for (a = 0; a < c.length; a++) n = c[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                        }
                        return r
                    }(e, o),
                    a = Object(i.a)().t;
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("input", s({
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: t
                }, n)), r.a.createElement("label", {
                    htmlFor: t
                }, r.a.createElement("span", {
                    className: "blind"
                }, a("common.select"))))
            }

            function E(e) {
                var t = e.id,
                    n = e.item,
                    c = e.disabled,
                    l = Object(a.useContext)(b),
                    i = l.selection,
                    o = l.idName,
                    s = l.toggle,
                    u = l.enableItem,
                    m = l.disableItem;
                return Object(a.useEffect)((function() {
                    c ? m(n) : u(n)
                }), [n, c]), r.a.createElement(h, {
                    id: t || "selection_check_".concat(n[o]),
                    checked: !c && v(i, n, o),
                    disabled: c,
                    onChange: function() {
                        return s(n)
                    }
                })
            }

            function _(e) {
                var t = e.id,
                    n = Object(a.useContext)(b),
                    c = n.checkedAll,
                    l = n.toggleAll;
                return r.a.createElement(h, {
                    id: t,
                    checked: !!c,
                    disabled: null === c,
                    onChange: function() {
                        return l()
                    }
                })
            }

            function g() {
                var e = Object(i.a)().t,
                    t = Object(a.useContext)(b),
                    n = t.selection,
                    c = t.idName,
                    l = t.labelName,
                    o = t.toggle,
                    s = t.clearSelection,
                    u = n.length;
                return u ? r.a.createElement("div", {
                    className: "selected_list_box",
                    style: {
                        display: "block"
                    }
                }, r.a.createElement("div", {
                    className: "count"
                }, r.a.createElement("span", null, e("mmbr.selected.status", {
                    N: u
                })), r.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: s
                }, r.a.createElement("i", {
                    className: "blind"
                }, e("common.delete")))), r.a.createElement("ul", {
                    className: "selected_list"
                }, n.map((function(e) {
                    return r.a.createElement("li", {
                        key: e[c]
                    }, r.a.createElement("span", {
                        className: "item"
                    }, e[l]), r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return o(e)
                        }
                    }, "삭제"))
                })))) : null
            }

            function O() {
                var e = Object(a.useContext)(b),
                    t = e.selection,
                    n = e.toggle,
                    r = e.isCheck,
                    c = e.clearSelection,
                    l = e.idName,
                    i = e.labelName;
                return {
                    selection: t,
                    clearSelection: c,
                    toggle: n,
                    isCheck: r,
                    selectionCount: t.length || 0,
                    idName: l,
                    labelName: i
                }
            }
            y.propTypes = {
                list: l.a.array.isRequired,
                idName: l.a.string.isRequired,
                labelName: l.a.string.isRequired,
                children: l.a.node,
                maxCount: l.a.number,
                onChange: l.a.func,
                onLimit: l.a.func
            }, y.defaultProps = {
                maxCount: 100,
                onChange: function() {},
                onLimit: function() {}
            }, h.propTypes = {
                id: l.a.string.isRequired
            }, E.propTypes = {
                id: l.a.string,
                item: l.a.object,
                disabled: l.a.bool
            }, E.defaultProps = {
                disabled: !1
            }, _.propTypes = {
                id: l.a.string
            }, _.defaultProps = {
                id: "selection_check_all"
            }
        },
        1739: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return u
            })), n.d(t, "a", (function() {
                return m
            }));
            var a = n(0),
                r = n.n(a),
                c = n(12),
                l = n.n(c),
                i = n(1761),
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
                    a = e.onChange,
                    c = e.selectOptions,
                    l = u(c, e.selectedValue),
                    m = Object(i.a)(l);
                return r.a.createElement("div", {
                    className: "lw_selectbox",
                    title: m
                }, r.a.createElement("label", {
                    htmlFor: t,
                    className: "lw_selectbox_label"
                }, m), r.a.createElement("select", {
                    id: t,
                    name: n || t,
                    className: "lw_selectbox_source",
                    value: l.value,
                    onClick: Object(o.b)(),
                    onChange: a
                }, c.filter((function(e) {
                    return !e.disabled
                })).map((function(e) {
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
                                var c = Object.getOwnPropertySymbols(e);
                                for (a = 0; a < c.length; a++) n = c[a], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
                            }
                            return r
                        }(e, s);
                    return r.a.createElement("option", {
                        key: t,
                        value: t
                    }, Object(i.a)(n))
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
        1760: function(e, t, n) {
            "use strict";
            n.d(t, "l", (function() {
                return a.e
            })), n.d(t, "e", (function() {
                return a.c
            })), n.d(t, "a", (function() {
                return a.a
            })), n.d(t, "b", (function() {
                return a.b
            })), n.d(t, "d", (function() {
                return a.d
            })), n.d(t, "c", (function() {
                return r.a
            })), n.d(t, "h", (function() {
                return o
            })), n.d(t, "g", (function() {
                return s
            })), n.d(t, "f", (function() {
                return u
            })), n.d(t, "j", (function() {
                return m
            })), n.d(t, "i", (function() {
                return d
            })), n.d(t, "k", (function() {
                return f
            }));
            var a = n(1722),
                r = n(1739),
                c = n(10),
                l = n(46),
                i = n(6);

            function o(e) {
                switch ("".concat(e)) {
                    case "30":
                        return c.a.t("devicestatus.search.access.opn.30d");
                    case "180":
                        return c.a.t("devicestatus.search.access.opn.d180");
                    case "365":
                        return c.a.t("devicestatus.search.access.opn.yr1");
                    default:
                        return c.a.t("devicestatus.search.access.opn.yr3")
                }
            }

            function s(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        shortExplorerName: !1
                    },
                    n = t.shortExplorerName;
                switch (e) {
                    case l.a.PC_APP:
                        return c.a.t("devicestatus.search.app.opn.pcapp");
                    case l.a.DRIVE:
                        return n ? c.a.t("mmbr.device.status.explorer") : c.a.t("devicestatus.search.app.opn.explorer");
                    case l.a.DRIVE_MOBILE_APP:
                        return c.a.t("devicestatus.search.app.opn.driveapp");
                    case l.a.CLOVA_MOBILE_APP:
                        return c.a.t("devicestatus.search.app.opn.clovaapp");
                    case l.a.ROGER_MOBILE_APP:
                        return c.a.t("mmbr.device.status.rogerapp");
                    default:
                        return c.a.t("devicestatus.search.app.opn.mobileapp")
                }
            }

            function u(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        large: !1
                    },
                    n = t.large,
                    a = function() {
                        return e === l.a.CLOVA_MOBILE_APP ? "clovanote" : e === l.a.ROGER_MOBILE_APP ? "roger" : d(e) ? "drive" : i.e ? "gov" : i.g ? "ncs" : "works"
                    };
                return "ico_".concat(a()).concat(n ? "_large" : "")
            }

            function m(e) {
                return [l.a.MOBILE_APP].includes(e) || e.startsWith("mobile_")
            }

            function d(e) {
                return [l.a.DRIVE, l.a.DRIVE_MOBILE_APP].includes(e)
            }

            function f(e) {
                return ![l.a.CLOVA_MOBILE_APP, l.a.ROGER_MOBILE_APP].includes(e)
            }
        },
        1980: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return o
            })), n.d(t, "b", (function() {
                return s
            }));
            var a = n(10),
                r = n(15),
                c = n(1711);

            function l(e) {
                return function(e) {
                    if (Array.isArray(e)) return i(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var o = function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                            shouldShowAll: !0
                        },
                        t = e.shouldShowAll,
                        n = Object(r.e)().data,
                        a = n.isGsaas,
                        i = n.gsaasProducts,
                        o = n.services;
                    return [].concat(l(t ? ["ALL"] : []), l(Object(c.d)("/security/devices/mobile")({
                        isGsaas: a,
                        gsaasProducts: i
                    }) ? ["MOBILE"] : []), l(Object(c.d)("/security/devices/pc")({
                        isGsaas: a,
                        gsaasProducts: i
                    }) ? ["PC"] : []), l(Object(c.d)("/security/devices/drive-mobile")({
                        services: o
                    }) ? ["MOBILE_DRV"] : []))
                },
                s = function() {
                    var e = o({
                            shouldShowAll: !1
                        }),
                        t = {
                            MOBILE: {
                                label: a.a.t("devicestatus.mobile.tabtit"),
                                link: "/security/devices/mobile"
                            },
                            PC: {
                                label: a.a.t("devicestatus.pc.tabtit"),
                                link: "/security/devices/pc"
                            },
                            MOBILE_DRV: {
                                label: a.a.t("devicestatus.driveapp.tabtit"),
                                link: "/security/devices/drive-mobile"
                            }
                        };
                    return e.map((function(e) {
                        return Object.assign(Object.assign({}, t[e]), {
                            deviceType: e
                        })
                    }))
                }
        },
        1981: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            }));
            var a = n(140);

            function r(e) {
                return a.DateTime.fromMillis(e).toFormat("yyyy-MM-dd HH:mm:ss")
            }
        },
        1982: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return c
            })), n.d(t, "a", (function() {
                return i
            })), n.d(t, "c", (function() {
                return o
            }));
            var a = n(0),
                r = n.n(a),
                c = {
                    fidoDevices: [],
                    showFidoDevices: !1,
                    refetch: function() {},
                    setSubLayer: function() {}
                },
                l = Object(a.createContext)(c);

            function i(e) {
                var t = e.value,
                    n = e.children;
                return r.a.createElement(l.Provider, {
                    value: t
                }, n)
            }

            function o() {
                return Object(a.useContext)(l)
            }
        },
        2066: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(139),
                l = n(46),
                i = n(215),
                o = n(1694),
                s = n(6),
                u = n(15),
                m = n(1697),
                d = n(1760),
                f = n(10),
                b = n(44),
                v = function(e) {
                    return Object(b.c)((function(t, n) {
                        return {
                            title: Object(d.i)(e) ? f.a.t("mmbr.deviceinfo.alert.deletedata.tit.drive") : f.a.t("mmbr.deviceinfo.alert.deletedata.tit"),
                            children: r.a.createElement("ul", {
                                className: "lw_note_list"
                            }, r.a.createElement("li", null, Object(d.i)(e) ? f.a.t("mmbr.deviceinfo.alert.deletedata.desc1.drive") : f.a.t("mmbr.deviceinfo.alert.deletedata.desc1")), r.a.createElement("li", null, f.a.t("mmbr.deviceinfo.alert.deletedata.desc2"))),
                            onCancel: n,
                            onDelete: t
                        }
                    }))
                },
                p = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function l(e) {
                            try {
                                o(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            try {
                                o(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, i)
                        }
                        o((a = a.apply(e, t || [])).next())
                    }))
                },
                y = function(e) {
                    var t = e.app,
                        n = e.deviceId,
                        a = e.firstAccessTime,
                        y = e.lastAccessTime,
                        h = e.modelName,
                        E = e.os,
                        _ = e.osVersion,
                        g = e.userIdNo,
                        O = e.userName,
                        N = e.venderId,
                        j = e.authority,
                        w = e.onClose,
                        C = Object(c.a)().t,
                        I = Object(u.e)().data.domainId;
                    return r.a.createElement(o.a, null, r.a.createElement(i.a, {
                        className: "ly_common ly_page ly_device",
                        onBlur: w
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, C("mmbr.dash.lbl.device")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "infor_box"
                    }, r.a.createElement("strong", {
                        className: "name"
                    }, h), r.a.createElement("span", {
                        className: "txt"
                    }, O)), r.a.createElement("ul", {
                        className: "detail_box"
                    }, r.a.createElement("li", null, r.a.createElement("i", {
                        className: "hd"
                    }, C("mmbr.device.lbl.os")), r.a.createElement("p", null, E, " ", _)), r.a.createElement("li", null, r.a.createElement("i", {
                        className: "hd"
                    }, C("mmbr.device.lbl.app")), r.a.createElement("p", null, r.a.createElement("i", {
                        className: Object(d.f)(t.code, {
                            large: !0
                        })
                    }, "LINE WORKS"), Object(d.g)(t.code, {
                        shortExplorerName: !0
                    }), " ", t.version)), r.a.createElement("li", null, r.a.createElement("i", {
                        className: "hd"
                    }, C("mmbr.deviceinfo.lbl.firstaccess")), r.a.createElement("p", null, a)), r.a.createElement("li", null, r.a.createElement("i", {
                        className: "hd"
                    }, C("mmbr.deviceinfo.lbl.lastaccess")), r.a.createElement("p", null, y)), r.a.createElement("li", null, r.a.createElement("i", {
                        className: "hd"
                    }, Object(d.j)(t.code) ? C("mmbr.deviceinfo.lbl.vendorid") : C("audit.log.admin.detail.member_security_info.macAddress")), r.a.createElement("p", null, N))), !s.e && [l.a.MOBILE_APP, l.a.DRIVE_MOBILE_APP].includes(t.code) && r.a.createElement("div", {
                        className: "btns"
                    }, r.a.createElement("h4", {
                        className: "tit"
                    }, C("mmbr.dash.device.unreg_lbl")), r.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: function() {
                            return p(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, v(t.code);
                                        case 2:
                                            return e.prev = 2, a = {
                                                appCode: t.code === l.a.DRIVE_MOBILE_APP ? 3 : 1,
                                                authority: j,
                                                command: "1003",
                                                deviceId: n,
                                                domainId: Number(I),
                                                userIdNo: g,
                                                venderId: N
                                            }, e.next = 6, l.h.deleteAppData(a);
                                        case 6:
                                            Object(m.a)(C("mmbr.toast.devicedata.deleted")), e.next = 12;
                                            break;
                                        case 9:
                                            e.prev = 9, e.t0 = e.catch(2), r = e.t0, c = void 0, i = void 0, o = void 0, s = void 0, u = void 0, d = void 0, p = void 0, s = (null !== (c = r.response) && void 0 !== c ? c : {}).status, u = null !== (o = null === (i = r.response) || void 0 === i ? void 0 : i.data) && void 0 !== o ? o : {}, d = u.code, p = u.message, "INVALID_DEVICE_INFO" === d ? Object(b.c)({
                                                type: "alert",
                                                title: f.a.t("mmbr.alert.device.manage.invalidDevice.tit"),
                                                description: f.a.t("mmbr.alert.device.manage.invalidDevice.desc"),
                                                onConfirm: b.c.close
                                            }) : "NOT_HAVE_FUNCTION_AUTH" === d ? Object(b.c)({
                                                type: "alert",
                                                title: f.a.t("mmbr.alert.device.manage.notUseMdm.tit"),
                                                onConfirm: b.c.close
                                            }) : 500 === s ? Object(b.c)({
                                                type: "alert",
                                                title: f.a.t("common_device_info_delete_data_error_tit"),
                                                description: "".concat(f.a.t("common_device_info_delete_data_error_desc1"), "<br />").concat(f.a.t("common_device_info_delete_data_error_desc2")),
                                                onConfirm: b.c.close
                                            }) : Object(b.c)({
                                                type: "alert",
                                                title: f.a.t("default.error.msg"),
                                                description: "code: ".concat(d, ", message: ").concat(p),
                                                onConfirm: b.c.close
                                            });
                                        case 12:
                                        case "end":
                                            return e.stop()
                                    }
                                    var r, c, i, o, s, u, d, p
                                }), e, null, [
                                    [2, 9]
                                ])
                            })))
                        }
                    }, C("mmbr.deviceinfo.btn.deletedata")))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: w
                    }, C("common.close"))))
                };
            t.a = r.a.memo(y)
        },
        2082: function(e, t, n) {
            "use strict";
            var a = n(4),
                r = n(218),
                c = {
                    device: {
                        visibleProducts: [a.e.CORE, a.e.WORKS, a.e.APPROVAL, a.e.DRIVE]
                    },
                    fidoDevices: {
                        visibleProducts: [a.e.CORE, a.e.WORKS, a.e.APPROVAL]
                    }
                };
            t.a = function() {
                return Object(r.c)({
                    visibleInfo: c
                })
            }
        },
        2103: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(21),
                l = n.n(c),
                i = n(139),
                o = n(1731),
                s = n(44),
                u = n(1981),
                m = n(1733),
                d = n(142);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var v = function(e) {
                    var t = e.onClickUnregister,
                        n = e.onClickAuthHistory,
                        c = Object(i.a)().t,
                        l = f(Object(a.useState)(!1), 2),
                        o = l[0],
                        s = l[1],
                        u = Object(a.useRef)(null),
                        b = Object(a.useRef)(null);
                    return Object(d.e)([u, b], (function() {
                        return s(!1)
                    })), r.a.createElement("div", {
                        className: "btn_manage_cover"
                    }, r.a.createElement("button", {
                        ref: u,
                        type: "button",
                        className: "btn_manage",
                        onClick: function() {
                            return s(!o)
                        }
                    }, r.a.createElement("span", {
                        className: "blind"
                    })), o && r.a.createElement("div", {
                        ref: b,
                        className: "ly_context",
                        style: {
                            display: "block"
                        }
                    }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement(m.a, {
                        onClick: t
                    }, r.a.createElement("span", {
                        className: "text"
                    }, c("mmbr.device.fido.remove.btn")))), r.a.createElement("li", null, r.a.createElement(m.a, {
                        onClick: n
                    }, r.a.createElement("span", {
                        className: "text"
                    }, c("mmbr.device.fido.history.btn")))))))
                },
                p = n(1982);

            function y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return h(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var E = function(e, t, n, a) {
                return new(n || (n = Promise))((function(r, c) {
                    function l(e) {
                        try {
                            o(a.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        try {
                            o(a.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function o(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, i)
                    }
                    o((a = a.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = e.devices,
                    n = e.refetch,
                    c = e.manageable,
                    m = e.countToShowPreview,
                    d = void 0 === m ? 2 : m,
                    f = Object(i.a)().t,
                    b = y(Object(a.useState)(!1), 2),
                    h = b[0],
                    _ = b[1],
                    g = Object(p.c)().setSubLayer;
                if (!t) return null;
                return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                    className: l()("device_list_cover", {
                        expanded: h
                    })
                }, 0 === t.length ? r.a.createElement("div", {
                    className: "empty"
                }, r.a.createElement("strong", null, f("mmbr.device.fido.emptytxt"))) : r.a.createElement("ul", {
                    className: "device_list"
                }, t.map((function(e) {
                    return r.a.createElement("li", {
                        className: "device_item",
                        key: e.credentialId
                    }, r.a.createElement("div", {
                        className: "device"
                    }, r.a.createElement("strong", {
                        className: "name"
                    }, e.masterDevice && r.a.createElement("em", {
                        className: "ico_star"
                    }, r.a.createElement("span", {
                        className: "blind"
                    })), e.deviceName), r.a.createElement("span", {
                        className: "os"
                    }, e.os), r.a.createElement("span", {
                        className: "date"
                    }, Object(u.a)(e.lastAuthDate)), c && r.a.createElement(v, {
                        onClickUnregister: function() {
                            var t, a;
                            t = e.credentialId, a = e.masterDevice, E(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r, c;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return r = f(a ? "mmbr.device.fido.alert.removeP.tit" : "mmbr.device.fido.alert.remove.tit"), c = a ? [f("mmbr.device.fido.alert.remove.desc01"), f("mmbr.device.fido.alert.removeP.desc02"), f("mmbr.device.fido.alert.remove.desc03")] : [f("mmbr.device.fido.alert.remove.desc01"), f("mmbr.device.fido.alert.remove.desc02")], e.next = 4, Object(s.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: r,
                                                    description: c,
                                                    onCancel: t,
                                                    onDelete: e
                                                }
                                            }));
                                        case 4:
                                            return e.next = 6, o.b.unregisterFidoUserDevice([t]);
                                        case 6:
                                            n();
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        onClickAuthHistory: function() {
                            g({
                                type: "auth",
                                credentialId: e.credentialId,
                                deviceName: e.deviceName
                            })
                        }
                    })))
                }))), t.length > d && r.a.createElement("button", {
                    type: "button",
                    className: "btn_more",
                    onClick: function() {
                        return _(!h)
                    }
                }, f("mmbr.btn.more.dropdown"))))
            }
        },
        2188: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(139),
                l = n(46),
                i = n(1731),
                o = n(1694),
                s = n(44),
                u = n(15),
                m = n(216),
                d = n(1697),
                f = n(1980),
                b = n(214),
                v = n(10),
                p = n(1692),
                y = n(215),
                h = n(146),
                E = n(1981);

            function _(e) {
                switch (e) {
                    case "login_web":
                        return v.a.t("common_device_fido_history_typ_web");
                    case "one_app":
                        return v.a.t("common_device_fido_history_typ_mobile");
                    case "one_pc":
                        return v.a.t("common_device_fido_history_typ_pc");
                    case "drive_client":
                        return v.a.t("common_device_fido_history_typ_explorer");
                    default:
                        return e
                }
            }
            var g = function(e) {
                    var t = e.title,
                        n = e.value;
                    return r.a.createElement("li", {
                        className: "item"
                    }, r.a.createElement("strong", {
                        className: "title"
                    }, t), r.a.createElement("span", {
                        className: "text"
                    }, n))
                },
                O = function(e) {
                    var t = e.deviceName,
                        n = e.credentialId,
                        l = e.userId,
                        s = e.onClickClose,
                        u = Object(c.a)().t,
                        m = Object(a.useRef)(1),
                        d = Object(h.e)((function() {
                            var e = {
                                credentialId: n,
                                userIdNo: "".concat(l),
                                cursor: m.current
                            };
                            return m.current ? i.b.getFidoLoginHistories(e).then((function(e) {
                                return e.responseMetaData.nextCursor ? m.current = e.responseMetaData.nextCursor : m.current = void 0, e.histories
                            })) : Promise.resolve([])
                        }), 1),
                        f = d.values,
                        v = d.handleScroll;
                    return r.a.createElement(o.a, null, r.a.createElement(y.a, {
                        className: "ly_common ly_page ly_device_history",
                        onScroll: v
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, u("mmbr.device.fido.history.tit")), r.a.createElement("p", {
                        className: "desc"
                    }, r.a.createElement(p.a, {
                        i18nKey: "mmbr.device.fido.history.subtit",
                        components: [r.a.createElement("em", null), r.a.createElement("em", null)],
                        values: {
                            deviceName: t
                        }
                    })), r.a.createElement("div", {
                        className: "layer_contents"
                    }, f.map((function(e, t) {
                        return r.a.createElement("ul", {
                            className: "device_history",
                            key: t
                        }, r.a.createElement(g, {
                            title: u("mmbr.device.fido.history.type.lbl"),
                            value: _(e.accessType)
                        }), r.a.createElement(g, {
                            title: u("mmbr.device.fido.history.time.lbl"),
                            value: Object(E.a)(e.accessDate)
                        }), r.a.createElement(g, {
                            title: u("mmbr.device.fido.history.os.lbl"),
                            value: e.os
                        }), r.a.createElement(g, {
                            title: u("mmbr.device.fido.history.browser.lbl"),
                            value: e.accessEnvironment
                        }), r.a.createElement(g, {
                            title: u("mmbr.device.fido.history.ip.lbl"),
                            value: e.clientIp
                        }), r.a.createElement(g, {
                            title: u("mmbr.device.fido.history.loc.lbl"),
                            value: e.location
                        }))
                    })), 0 === f.length && r.a.createElement(b.h, {
                        desc: u("mmbr.device.fido.history.emptytxt")
                    })), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: s
                    }, u("common.close"))))
                },
                N = n(2066),
                j = n(21),
                w = n.n(j),
                C = n(12),
                I = n.n(C),
                S = n(1760),
                A = n(37),
                k = r.a.memo(P);

            function P(e) {
                var t = e.modelName,
                    n = e.os,
                    a = e.osVersion,
                    i = e.venderId,
                    o = e.app,
                    s = e.lastAccessTime,
                    u = e.onClick,
                    m = e.onClickNotifyUpdate,
                    d = Object(c.a)().t;
                return r.a.createElement("div", {
                    className: "lw_tr",
                    onClick: u
                }, r.a.createElement("div", {
                    className: "lw_td col_device",
                    title: d("mmbr.dash.lbl.device")
                }, r.a.createElement("div", {
                    className: "name"
                }, r.a.createElement("strong", null, t)), r.a.createElement("p", {
                    className: "nickname"
                }, i)), r.a.createElement("div", {
                    className: "lw_td col_os",
                    title: d("mmbr.device.lbl.os")
                }, n, " ", a), r.a.createElement("div", {
                    className: "lw_td col_app",
                    title: d("mmbr.device.lbl.app")
                }, r.a.createElement("p", {
                    className: "app"
                }, r.a.createElement("i", {
                    className: Object(S.f)(o.code, {
                        large: !0
                    })
                }, "Works"), r.a.createElement("span", null, Object(S.g)(o.code, {
                    shortExplorerName: !0
                }), " ", o.version)), Object(S.k)(o.code) && r.a.createElement("p", {
                    className: "update"
                }, o.latest ? r.a.createElement(r.a.Fragment, null, d("mmbr.device.status.latest")) : r.a.createElement("a", {
                    href: "#",
                    onClick: Object(A.a)(Object(A.b)((function() {
                        var e = o.code === l.a.DRIVE_MOBILE_APP ? "MOBILE_DRV" : Object(S.j)(o.code) ? "MOBILE" : "PC";
                        m(e)
                    })))
                }, d("mmbr.device.status.needupdate")))), r.a.createElement("div", {
                    className: "lw_td",
                    title: d("mmbr.device.lbl.lastaccess")
                }, s))
            }
            P.propTypes = {
                modelName: I.a.string.isRequired,
                os: I.a.string.isRequired,
                osVersion: I.a.string.isRequired,
                venderId: I.a.string.isRequired,
                app: I.a.object.isRequired,
                lastAccessTime: I.a.string.isRequired,
                onClick: I.a.func.isRequired,
                onClickNotifyUpdate: I.a.func.isRequired
            };
            var R = n(2103),
                M = n(1982),
                x = n(2082),
                D = function(e) {
                    var t = e.counts,
                        n = e.deviceType,
                        a = e.userId,
                        i = e.onClose,
                        o = e.onClickTab,
                        s = e.onClickDevice,
                        u = e.onClickNotifyUpdate,
                        m = Object(c.a)().t,
                        d = Object(M.c)(),
                        p = d.fidoDevices,
                        E = d.showFidoDevices,
                        _ = d.refetch,
                        g = Object(x.a)().isVisible,
                        O = Object(f.a)(),
                        N = Object(h.e)((function(e) {
                            var t = {
                                userId: a,
                                page: e,
                                count: 30,
                                type: n,
                                sendAudit: 1 === e
                            };
                            return l.h.getAccessedDevices(t).then((function(e) {
                                return e.userDevices
                            }))
                        }), 1),
                        j = N.values,
                        C = N.handleScroll;
                    return r.a.createElement(y.a, {
                        className: "ly_common ly_page ly_device",
                        onScroll: C
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, m("mmbr.dash.lbl.device")), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("div", {
                        className: "tap_cover"
                    }, r.a.createElement("ul", {
                        className: "tab_list",
                        role: "tablist"
                    }, O.map((function(e) {
                        return r.a.createElement("li", {
                            key: e,
                            className: w()({
                                selected: e === n
                            })
                        }, r.a.createElement(b.b, {
                            role: "tab",
                            onClick: function() {
                                return o(e)
                            }
                        }, function(e) {
                            switch (e) {
                                case "ALL":
                                    return v.a.t("mmbr.device.tabtit.all");
                                case "MOBILE":
                                    return v.a.t("mmbr.device.tabtit.mobile");
                                case "PC":
                                    return v.a.t("mmbr.device.tabtit.pc");
                                case "MOBILE_DRV":
                                    return v.a.t("mmbr.device.tabtit.driveapp");
                                default:
                                    return ""
                            }
                        }(e)))
                    })))), E && g("fidoDevices") && r.a.createElement(r.a.Fragment, null, r.a.createElement("h4", {
                        className: "tit"
                    }, m("mmbr.device.fido.header")), r.a.createElement(R.a, {
                        devices: p,
                        refetch: _,
                        manageable: !0,
                        countToShowPreview: 3
                    })), r.a.createElement("h4", {
                        className: "tit"
                    }, m("mmbr.device.access.header"), " ", r.a.createElement("em", null, t[n])), r.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, r.a.createElement("div", {
                        className: "lw_tr thead"
                    }, r.a.createElement("div", {
                        className: "lw_th col_device"
                    }, m("mmbr.dash.lbl.device")), r.a.createElement("div", {
                        className: "lw_th col_os"
                    }, m("mmbr.device.lbl.os")), r.a.createElement("div", {
                        className: "lw_th col_app"
                    }, m("devicestatus.deviceinfo.app.lbl")), r.a.createElement("div", {
                        className: "lw_th"
                    }, m("mmbr.dash.device.lbl.lastaccess")))), r.a.createElement("div", {
                        className: "scrl_table",
                        onScroll: C
                    }, r.a.createElement("div", {
                        className: "lw_table tb_cols_multihead"
                    }, j.map((function(e, t) {
                        return r.a.createElement(k, Object.assign({
                            key: t,
                            onClick: function() {
                                return s(e)
                            },
                            onClickNotifyUpdate: u
                        }, e))
                    }))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: i
                    }, m("common.close")))
                };

            function T(e) {
                return (T = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function L(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != T(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != T(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == T(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function U(e) {
                return function(e) {
                    if (Array.isArray(e)) return V(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || q(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function B(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || q(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                if (e) {
                    if ("string" == typeof e) return V(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? V(e, t) : void 0
                }
            }

            function V(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var F = function(e, t, n, a) {
                return new(n || (n = Promise))((function(r, c) {
                    function l(e) {
                        try {
                            o(a.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        try {
                            o(a.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function o(e) {
                        var t;
                        e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, i)
                    }
                    o((a = a.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = e.fidoDevices,
                    n = e.userId,
                    b = e.onClose,
                    v = e.refetch,
                    p = void 0 === v ? function() {} : v,
                    y = Object(c.a)().t,
                    h = Object(u.e)().data.domainSyncConfig.ssoUse,
                    E = Object(f.a)(),
                    _ = B(Object(a.useState)(), 2),
                    g = _[0],
                    j = _[1],
                    w = B(Object(a.useState)(), 2),
                    C = w[0],
                    I = w[1],
                    S = B(Object(a.useState)("ALL"), 2),
                    A = S[0],
                    k = S[1],
                    P = B(Object(a.useState)({
                        ALL: 0,
                        MOBILE: 0,
                        PC: 0,
                        MOBILE_DRV: 0
                    }), 2),
                    R = P[0],
                    x = P[1],
                    T = Object(m.c)((function() {
                        return F(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, !["PC", "MOBILE_DRV"].includes(A) && !h && !!Array.isArray(t) && i.b.getLoginTypePolicy(!1).then((function(e) {
                                            return "Y" === e.data.fidoYn
                                        }));
                                    case 2:
                                        return n = e.sent, e.abrupt("return", {
                                            showFidoDevices: n,
                                            fidoDevices: t,
                                            refetch: p,
                                            setSubLayer: I
                                        });
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [A, t, h], {
                        default: M.b
                    }),
                    q = function(e) {
                        return F(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, Object(s.c)((function(t, n) {
                                            return Object.assign(Object.assign({}, "PC" === e ? {
                                                title: y("mmbr.alert.device.manage.notifyPCUpdate.tit"),
                                                description: y("mmbr.alert.device.manage.notifyPCUpdate.desc")
                                            } : {
                                                title: y("mmbr.alert.device.manage.notifyMobileUpdate.tit"),
                                                description: y("mmbr.alert.device.manage.notifyMobileUpdate.desc")
                                            }), {
                                                onCancel: n,
                                                onConfirm: t
                                            })
                                        }));
                                    case 2:
                                        return t.next = 4, l.h.notifyAppUpdate({
                                            deviceType: e,
                                            userIdNos: ["".concat(n)]
                                        });
                                    case 4:
                                        Object(d.a)(y("mmbr.toast.notifyupdate.complete"));
                                    case 5:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    };
                return Object(a.useEffect)((function() {
                    Promise.all(U(E.map((function(e) {
                        return F(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                            var a;
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return t.next = 2, l.h.getAccessedDevices({
                                            userId: n,
                                            page: 0,
                                            count: 0,
                                            type: e
                                        });
                                    case 2:
                                        return a = t.sent, t.abrupt("return", a.deviceCount);
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    })))).then((function(e) {
                        var t = E.reduce((function(t, n) {
                            return Object.assign(Object.assign({}, t), L({}, n, e[E.indexOf(n)]))
                        }), {});
                        x(t)
                    }))
                }), []), r.a.createElement(r.a.Fragment, null, "auth" === (null == C ? void 0 : C.type) && r.a.createElement(O, {
                    deviceName: C.deviceName,
                    credentialId: C.credentialId,
                    onClickClose: function() {
                        return I(void 0)
                    },
                    userId: n
                }), g && r.a.createElement(N.a, Object.assign({
                    onClose: function() {
                        return j(void 0)
                    },
                    authority: "MEMBER"
                }, g)), r.a.createElement(o.a, null, r.a.createElement(M.a, {
                    value: T
                }, E.map((function(e) {
                    return e === A ? r.a.createElement(D, {
                        key: e,
                        deviceType: e,
                        userId: n,
                        counts: R,
                        onClose: b,
                        onClickTab: k,
                        onClickDevice: j,
                        onClickNotifyUpdate: q
                    }) : null
                })))))
            }
        },
        2629: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return X
            }));
            var a = n(0),
                r = n.n(a),
                c = n(21),
                l = n.n(c),
                i = n(45),
                o = n(139),
                s = n(1696),
                u = n(2115),
                m = n(2113),
                d = n(44),
                f = n(1708),
                b = n(15),
                v = n(1693),
                p = n(1727),
                y = n(1706),
                h = n(1697),
                E = n(1748),
                _ = n(12),
                g = n.n(_),
                O = n(1694),
                N = n(1738);

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? w(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function C(e) {
                var t = e.onClose,
                    n = Object(o.a)().t,
                    c = j(Object(a.useState)([]), 2),
                    l = c[0],
                    i = c[1],
                    u = j(Object(a.useState)(!0), 2),
                    m = u[0],
                    d = u[1],
                    f = Object(s.c)(),
                    b = function() {
                        ! function(e, t) {
                            var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                                a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : function() {},
                                r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : function() {};
                            f[e](t, n).then((function(e) {
                                a(e)
                            }), (function(e) {
                                console && console.error && console.error(e), r(e)
                            }))
                        }("get", "/admin/statistics/install/history", {}, (function(e) {
                            if (200 === e.status) {
                                var t = e.data;
                                i(t)
                            }
                        }), (function(e) {
                            console.log(e)
                        }))
                    };
                return Object(a.useEffect)((function() {
                    b()
                }), []), r.a.createElement(O.a, null, r.a.createElement("div", {
                    className: "ly_common ly_page ly_statistics_installation_history " + (m ? "ly_fadein" : "ly_fadeout")
                }, r.a.createElement("h3", {
                    className: "tit"
                }, n("stat.installstatus.notifyhistory.lyrtit")), r.a.createElement("p", {
                    className: "desc",
                    dangerouslySetInnerHTML: {
                        __html: n("stat.installstatus.notifyhistory.desc", {
                            20: "<strong>20</strong>"
                        })
                    }
                }), r.a.createElement("div", {
                    className: "tb_wrap"
                }, r.a.createElement("div", {
                    className: "lw_table tb_statistics_rows_drop_head"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th date"
                }, n("stat.installstatus.notifyhistory.date")), r.a.createElement("div", {
                    className: "lw_th user"
                }, n("stat.installstatus.notifyhistory.sender")), r.a.createElement("div", {
                    className: "lw_th recipient"
                }, n("stat.installstatus.notifyhistory.receiver")), r.a.createElement("div", {
                    className: "lw_th download"
                }, r.a.createElement("i", {
                    className: "blind"
                }, n("devicestatus.btn.download"))))), r.a.createElement("div", {
                    className: "lw_table_scroll"
                }, r.a.createElement("div", {
                    className: "lw_table tb_statistics_rows_drop"
                }, 0 === l.length ? r.a.createElement("div", {
                    className: "lw_tr empty"
                }, r.a.createElement("div", {
                    className: "lw_td"
                }, r.a.createElement("p", {
                    className: "msg no_request"
                }, n("stat.installstatus.notifyhistory.empty")))) : l.map((function(e, t) {
                    return r.a.createElement(I, {
                        key: t,
                        item: e
                    })
                }))))), r.a.createElement("button", {
                    type: "button",
                    className: "btn_close",
                    onClick: function() {
                        d(!1), setTimeout((function() {
                            t()
                        }), 300)
                    }
                }, n("common.close"))))
            }

            function I(e) {
                var t = e.item,
                    n = Object(o.a)().t,
                    c = Object(a.useContext)(N.a),
                    l = (null == c ? void 0 : c.menuCode) || "public";
                return r.a.createElement("div", {
                    className: "lw_tr"
                }, r.a.createElement("div", {
                    className: "lw_td date"
                }, t.registDate), r.a.createElement("div", {
                    className: "lw_td user",
                    title: n("stat.installstatus.notifyhistory.receiver")
                }, r.a.createElement("span", {
                    className: "name"
                }, t.userName), r.a.createElement("span", {
                    className: "email"
                }, t.userEmail)), r.a.createElement("div", {
                    className: "lw_td recipient",
                    title: n("stat.installstatus.notifyhistory.sender")
                }, t.receiverCount, n("audit.monitoring.drive.rule.designateUserCount")), r.a.createElement("div", {
                    className: "lw_td download"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_download",
                    onClick: function() {
                        var e = "/api/".concat(l, "/admin/statistics/install/history/download/").concat(t.fileName, "#w_download");
                        window.location.href = e
                    }
                }, n("devicestatus.btn.download"))))
            }
            C.propTypes = {
                onClose: g.a.func.isRequired
            }, I.propTypes = {
                item: g.a.object.isRequired
            };
            var S = n(7),
                A = n.n(S),
                k = n(1692),
                P = n(28),
                R = n(1741),
                M = n(1703),
                x = n(2188);

            function D(e) {
                return (D = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function T(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function L(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? T(Object(n), !0).forEach((function(t) {
                        U(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : T(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function U(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != D(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != D(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == D(t) ? t : t + ""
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
                        var a, r, c, l, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return q(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? q(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function V(e) {
                var t = e.onSelect,
                    n = e.onClose,
                    c = Object(o.a)().t,
                    i = function(e, t) {
                        return function(n, a) {
                            var r = L(L({
                                maxResults: 100
                            }, t), n);
                            return e.get("/admin/statistics/install/list/".concat(r.page, "/").concat(r.limit, "/").concat(r.keyword), {
                                params: a
                            }).then((function(e) {
                                var t = e.data;
                                return {
                                    items: t.installMembers,
                                    total: t.totalCount,
                                    companyName: t.companyName
                                }
                            }))
                        }
                    }(Object(s.c)(), {
                        limit: 100,
                        page: 1
                    }),
                    u = Object(a.useRef)(),
                    m = Object(a.useRef)(),
                    d = Object(a.useRef)();
                Object(a.useEffect)((function() {
                    var e = document.body,
                        t = function(e) {
                            var t = e.target;
                            m.current.contains(t) || d.current.contains(t) || n()
                        };
                    return e.addEventListener("click", t, !1),
                        function() {
                            return e.removeEventListener("click", t, !1)
                        }
                }), []);
                var f = Object(a.useRef)();
                Object(a.useEffect)((function() {
                    f.current.focus()
                }), []);
                var b = B(Object(a.useState)(""), 2),
                    v = b[0],
                    p = b[1],
                    y = B(Object(a.useState)([]), 2),
                    h = y[0],
                    E = y[1],
                    _ = B(Object(a.useState)(""), 2),
                    g = _[0],
                    O = _[1],
                    N = Object(a.useCallback)(A.a.debounce((function(e, t) {
                        i({
                            keyword: e
                        }).then((function(e) {
                            var n = e.items,
                                a = e.companyName;
                            u.current === t && (O(a), E(n))
                        }))
                    }), 300, !1), []),
                    j = function(e, a) {
                        return function() {
                            t(e, a), n()
                        }
                    },
                    w = B(Object(a.useState)(!1), 2),
                    C = w[0],
                    I = w[1],
                    S = function() {
                        return I(!1)
                    },
                    k = c("cal_member_search");
                return r.a.createElement("div", {
                    className: "search_cover"
                }, r.a.createElement("span", {
                    ref: m,
                    className: l()("lw_search", {
                        focus: C
                    })
                }, r.a.createElement("label", {
                    htmlFor: "search_input",
                    className: "blind"
                }, k), r.a.createElement("input", {
                    ref: f,
                    id: "search_input",
                    type: "text",
                    className: "lw_input",
                    placeholder: k,
                    value: v,
                    onChange: function(e) {
                        var t = e.target.value;
                        if (p(t), "" === A.a.trim(t)) E([]);
                        else if (A.a.trim(t).length > 1) {
                            var n = (new Date).getTime();
                            u.current = n, N(t, n)
                        }
                    },
                    onFocus: function() {
                        return I(!0)
                    },
                    onBlur: S
                }), r.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        S(), n()
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, c("org.blind.goback.btn")))), r.a.createElement("div", {
                    ref: d,
                    className: "ly_autocomplete",
                    style: {
                        display: A.a.isEmpty(h) ? "none" : "block"
                    }
                }, r.a.createElement("ul", {
                    className: "member_list"
                }, h.map((function(e) {
                    var t = e.userIdNo;
                    return r.a.createElement("li", {
                        className: "has_txt",
                        key: t,
                        onClick: j(t, e)
                    }, r.a.createElement("div", {
                        className: "infor"
                    }, r.a.createElement("div", {
                        className: "name_box"
                    }, r.a.createElement("strong", {
                        className: "name"
                    }, e.name), r.a.createElement("span", {
                        className: "nick"
                    })), r.a.createElement("div", {
                        className: "txt"
                    }, r.a.createElement("span", {
                        className: "team"
                    }, e.department), r.a.createElement("span", {
                        className: "corp"
                    }, g), r.a.createElement("span", {
                        className: "email"
                    }, e.accountId))))
                })))))
            }

            function F(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return G(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? G(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function G(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function H(e) {
                var t, n = e.selection,
                    c = e.orgUnit,
                    u = e.searchKinds,
                    m = e.withOrgUnit,
                    b = void 0 !== m && m,
                    v = e.worksAtType,
                    p = e.currentPage,
                    _ = e.setItemTotal,
                    g = e.setCurrentPage,
                    O = Object(o.a)().t,
                    N = Object(E.k)().isFreePlan,
                    j = Object(s.c)(),
                    w = F(Object(a.useState)(b ? ["DOMAIN_USER", "DOMAIN_ORGUNIT"] : ["DOMAIN_USER"]), 2),
                    C = w[0],
                    I = w[1],
                    S = function(e, t) {
                        return function(n, a) {
                            var r = L(L({
                                maxResults: 100
                            }, t), n);
                            return e.get("/admin/statistics/install/list/".concat(r.page, "/").concat(r.limit), {
                                params: a
                            }).then((function(e) {
                                var t = e.data;
                                return {
                                    items: t.installMembers,
                                    total: t.totalCount
                                }
                            }))
                        }
                    }(j, {
                        kinds: C,
                        worksAtType: v,
                        limit: 20
                    }, null == c || c.id),
                    A = F(Object(a.useState)(!1), 2)[1],
                    k = F(Object(a.useState)(null), 2),
                    P = k[0],
                    M = k[1],
                    D = F(Object(a.useState)(!1), 2),
                    T = D[0],
                    U = D[1],
                    B = F(Object(a.useState)({}), 2),
                    q = B[0],
                    G = B[1],
                    H = Object(a.useRef)(),
                    $ = Object(a.useRef)(1),
                    W = function() {
                        return n.unselectAll()
                    },
                    J = F(Object(a.useState)(!1), 2),
                    Y = J[0],
                    z = J[1];
                Object(a.useEffect)((function() {
                    Y || (H.current.scrollTop = 0, $.current = p, A(!0), S({
                        page: p
                    }, {
                        groupNo: null == c ? void 0 : c.id
                    }).then((function(e) {
                        _(e.total), G(e), window.scrollTo(0, 0), A(!1)
                    })))
                }), [c, C, p]), Object(a.useEffect)((function() {
                    Y && z(!1)
                }), [Y]);
                var Q = F(Object(a.useState)(!1), 2),
                    X = Q[0],
                    Z = Q[1],
                    ee = function(e) {
                        return function() {
                            return I(e)
                        }
                    },
                    te = function(e) {
                        Object(d.c)({
                            type: "alert",
                            title: O("stat.installstatus.notify.desc1.title"),
                            description: r.a.createElement("div", {
                                dangerouslySetInnerHTML: {
                                    __html: O("stat.installstatus.notify.desc2.title")
                                }
                            }),
                            onCancel: d.c.close,
                            onConfirm: function() {
                                d.c.close(), ne(e)
                            }
                        })
                    },
                    ne = function(e) {
                        j.post("/admin/statistics/install/mail", e).then((function() {
                            Object(h.a)(O("stat.installstatus.toast.sent")), W()
                        }), (function(e) {
                            console && console.error && console.error(e), Object(d.c)({
                                type: "alert",
                                title: O("appdirectory.setting.erroralert.description"),
                                onConfirm: d.c.close
                            })
                        }))
                    },
                    ae = F(Object(a.useState)({
                        display: "none"
                    }), 2),
                    re = ae[0],
                    ce = ae[1],
                    le = null,
                    ie = function(e) {
                        M(Number(e)), U(!0)
                    },
                    oe = function() {
                        return {
                            display: (null == n ? void 0 : n.selectedIds.length) > 0 ? "block" : "none"
                        }
                    },
                    se = function(e) {
                        e.preventDefault();
                        for (var t = e.target; t.parentElement;)
                            if ((t = t.parentElement).classList.contains("ly_tooltip_free_plan")) return;
                        ce({
                            display: "none"
                        })
                    };
                return Object(a.useEffect)((function() {
                    return i.isMobile && N("installation") && document.body.addEventListener("touchstart", se),
                        function() {
                            i.isMobile && N("installation") && document.body.removeEventListener("touchstart", se)
                        }
                }), []), r.a.createElement(y.a.Provider, {
                    value: n
                }, r.a.createElement("section", {
                    className: "fix_contents member_list"
                }, X && r.a.createElement(V, {
                    kinds: u,
                    worksAtType: v,
                    onSelect: function(e, t) {
                        z(!0), g(1), _(1), G({
                            items: [t],
                            total: 1
                        }), window.scrollTo(0, 0), A(!1)
                    },
                    onClose: function() {
                        return Z(!1)
                    }
                }), r.a.createElement("div", {
                    className: "editing_bar",
                    style: oe()
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_change_group",
                    onClick: function() {
                        return te(n.selectedIds)
                    }
                }, O("stat.installstatus.tableaction.notify"))), r.a.createElement("div", {
                    className: "fix_head memlist_head edit_mode"
                }, r.a.createElement("div", {
                    className: "list_head"
                }, r.a.createElement("h1", null, r.a.createElement("span", {
                    className: "chk",
                    style: oe()
                }, r.a.createElement(y.c, null)), r.a.createElement("span", {
                    className: "group_name"
                }, c.name), r.a.createElement("em", {
                    className: "cnt"
                }, q.total)), r.a.createElement("div", {
                    className: "task_area"
                }, r.a.createElement("div", {
                    className: "tooltip_cover",
                    onClick: function(e) {
                        e.preventDefault(), ce({
                            display: "block"
                        })
                    },
                    onMouseEnter: function() {
                        clearTimeout(le), ce({
                            display: "block"
                        })
                    },
                    onMouseLeave: function() {
                        le = setTimeout((function() {
                            ce({
                                display: "none"
                            })
                        }), 100)
                    }
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_search",
                    disabled: N("installation"),
                    onClick: function() {
                        return Z(!0)
                    }
                }, r.a.createElement("i", {
                    className: "blind"
                }, O("archive.policy.search_mmbr"))), N("installation") && "none" !== re.display && r.a.createElement(f.c, {
                    align: "right",
                    direction: "top"
                }))), b && r.a.createElement(R.a, {
                    className: "btn_filter",
                    hiddenLabel: "구성원 검색"
                }, r.a.createElement(R.a.Item, {
                    onClick: ee(["DOMAIN_USER", "DOMAIN_ORGUNIT"])
                }, O("common.all.lbl")), r.a.createElement(R.a.Item, {
                    onClick: ee(["DOMAIN_ORGUNIT"])
                }, O("userselection.filter.org")), r.a.createElement(R.a.Item, {
                    onClick: ee(["DOMAIN_USER"])
                }, O("userselection.filter.mmbr"))))), r.a.createElement("div", {
                    className: "fix_body"
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_head"
                }, r.a.createElement("div", {
                    className: "lw_tr thead"
                }, r.a.createElement("div", {
                    className: "lw_th check"
                }, r.a.createElement(y.c, null)), r.a.createElement("div", {
                    className: "lw_th profile"
                }, r.a.createElement("i", {
                    className: "blind"
                }, "profile image")), r.a.createElement("div", {
                    className: "lw_th user_name"
                }, O("archive.register.mmbr")), r.a.createElement("div", {
                    className: "lw_th team"
                }, O("audit.log.admin.detail.mmbr.position")), r.a.createElement("div", {
                    className: "lw_th mobile_app"
                }, O("common.mobileapp")), r.a.createElement("div", {
                    className: "lw_th pc_app"
                }, O("common.pcapp")))), r.a.createElement("div", {
                    ref: H,
                    className: "lw_table_scoll"
                }, r.a.createElement("div", {
                    className: "lw_table tb_cols_memberlist_drop"
                }, (null !== (t = q.items) && void 0 !== t ? t : []).map((function(e) {
                    var t = e.userIdNo;
                    return r.a.createElement(K, {
                        key: t,
                        id: t,
                        item: e,
                        handleClickSendBtn: te,
                        handleClickDeviceBtn: ie
                    })
                })))), n.hasSelected && r.a.createElement("div", {
                    className: "selected_list_box"
                }, r.a.createElement("div", {
                    className: "count"
                }, r.a.createElement("span", null, O("common.selected.count", {
                    N: n.selectedIds.length
                })), r.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: W
                }, r.a.createElement("i", {
                    className: "blind"
                }, O("common.cancelselectall")))), r.a.createElement("ul", {
                    className: "selected_list"
                }, n.selectedItems.map((function(e, t) {
                    var a, c = n.selectedIds[t];
                    return r.a.createElement("li", {
                        key: c
                    }, r.a.createElement("span", {
                        className: l()("item", {
                            groups: ["DOMAIN_GROUPS", "DOMAIN_ORGUNIT"].includes(e.kind)
                        })
                    }, e.name), r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: (a = c, function() {
                            return n.unselect(a)
                        })
                    }, O("common.delete")))
                })))))), T && r.a.createElement(x.a, {
                    userId: P,
                    onClose: function() {
                        return U(!1)
                    }
                }))
            }

            function K(e) {
                var t = e.id,
                    n = e.item,
                    c = e.handleClickSendBtn,
                    i = e.handleClickDeviceBtn,
                    s = Object(o.a)().t,
                    u = Object(a.useContext)(y.a),
                    m = u.selectedIds,
                    d = u.select,
                    f = u.unselect,
                    b = m.includes(t),
                    v = function() {
                        h() || c([n.userIdNo])
                    },
                    p = Object(M.e)((function() {
                        return r.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return p.close()
                            }
                        }, s("common.close"))
                    })),
                    h = function() {
                        return 500 === n.status || (!!A.a.isEmpty(n.privateEmail) || (!A.a.isEmpty(n.latestPcModelName) && !A.a.isEmpty(n.latestMobileModelName) || (!n.pcAuthority && !A.a.isEmpty(n.latestMobileModelName) || (!n.mobileAuthority && !A.a.isEmpty(n.latestPcModelName) || !n.pcAuthority && !n.mobileAuthority))))
                    },
                    E = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                                latestModelName: "",
                                authority: "",
                                otherDevices: 0,
                                latestAccessTime: "",
                                userIdNo: 0
                            },
                            t = arguments.length > 1 ? arguments[1] : void 0;
                        return A.a.isEmpty(e.latestModelName) ? r.a.createElement("div", {
                            className: l()("lw_td", t),
                            title: "",
                            onClick: v
                        }, e.authority ? r.a.createElement("em", {
                            className: "device_name not_installed"
                        }, s("stat.installstatus.status.notinstalled")) : r.a.createElement("em", {
                            className: "device_name"
                        }, s("stat.installstatus.status.noauth"))) : r.a.createElement("div", {
                            className: l()("lw_td", t),
                            title: "",
                            onClick: function() {
                                return i(e.userIdNo)
                            }
                        }, r.a.createElement("em", {
                            className: "device_name"
                        }, e.latestModelName, " ", e.otherDevices > 0 && r.a.createElement("span", {
                            className: "count"
                        }, s("stat.installstatus.status.other"), " ", r.a.createElement("em", null, e.otherDevices))), r.a.createElement("span", {
                            className: "date"
                        }, e.latestAccessTime.replace(/-/g, ".")))
                    },
                    _ = 500 === n.status;
                return r.a.createElement("div", {
                    className: l()("lw_tr", {
                        selected: b,
                        invalid: h(),
                        removed: _
                    })
                }, r.a.createElement("div", {
                    className: "lw_td check"
                }, r.a.createElement(y.b, {
                    id: t,
                    item: n,
                    disabled: h()
                })), r.a.createElement("div", {
                    className: "lw_td profile",
                    onClick: function() {
                        h() || (b ? f(t) : d(t))
                    }
                }, r.a.createElement("span", {
                    className: "thumb_cover"
                }, r.a.createElement("img", {
                    src: n.photoUrl || P.d
                }))), r.a.createElement("div", {
                    className: "lw_td user_name",
                    onClick: function(e) {
                        e.preventDefault(), p.open({
                            id: n.userIdNo
                        })
                    }
                }, r.a.createElement("div", {
                    className: "name_cover"
                }, r.a.createElement("span", {
                    className: "name"
                }, n.name), _ && r.a.createElement("span", {
                    className: "label_remove"
                }, "(", r.a.createElement(k.a, {
                    i18nKey: "common.mmbr.remove"
                }), ")")), r.a.createElement("span", {
                    className: "email"
                }, n.accountId)), r.a.createElement("div", {
                    className: "lw_td team"
                }, r.a.createElement("span", {
                    className: "position"
                }, n.level)), E({
                    latestModelName: n.latestMobileModelName,
                    authority: n.mobileAuthority,
                    otherDevices: n.otherMobileDevices,
                    latestAccessTime: n.latestMobileAccessTime,
                    userIdNo: n.userIdNo
                }, "mobile_app"), E({
                    latestModelName: n.latestPcModelName,
                    authority: n.pcAuthority,
                    otherDevices: n.otherPcDevices,
                    latestAccessTime: n.latestPcAccessTime,
                    userIdNo: n.userIdNo
                }, "pc_app"))
            }

            function $(e) {
                return ($ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function W(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, a)
                }
                return n
            }

            function J(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? W(Object(n), !0).forEach((function(t) {
                        Y(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : W(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function Y(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != $(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var a = n.call(e, t || "default");
                            if ("object" != $(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == $(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function z(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, l, i = [],
                            o = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                o = !1
                            } else
                                for (; !(o = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); o = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!o && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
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
            V.propTypes = {
                kinds: g.a.array.isRequired,
                onSelect: g.a.func.isRequired,
                onClose: g.a.func.isRequired
            }, H.propTypes = {
                selection: g.a.object.isRequired,
                orgUnit: g.a.object.isRequired,
                searchKinds: g.a.array.isRequired,
                withOrgUnit: g.a.bool,
                worksAtType: g.a.string,
                currentPage: g.a.number.isRequired,
                setItemTotal: g.a.func.isRequired,
                setCurrentPage: g.a.func.isRequired
            }, K.propTypes = {
                id: g.a.string.isRequired,
                item: g.a.object.isRequired,
                handleClickSendBtn: g.a.func.isRequired,
                handleClickDeviceBtn: g.a.func.isRequired
            };

            function X() {
                var e = Object(o.a)().t,
                    t = Object(E.k)().isFreePlan,
                    n = Object(s.c)(),
                    c = function(e) {
                        e.preventDefault(), F(!0)
                    },
                    _ = Object(y.d)(),
                    g = Object(b.e)(),
                    O = g.data,
                    N = O.companyI18nName,
                    j = O.domainId,
                    w = g.ui.view,
                    I = z(Object(a.useState)(w !== b.d.SMALL), 2),
                    S = I[0],
                    A = I[1];
                Object(a.useEffect)((function() {
                    A(w !== b.d.SMALL)
                }), [w]);
                var k = {
                        name: N,
                        domainId: j
                    },
                    P = z(Object(a.useState)(k), 2),
                    R = P[0],
                    M = P[1],
                    x = z(Object(a.useState)(0), 2),
                    D = x[0],
                    T = x[1],
                    L = z(Object(a.useState)(1), 2),
                    U = L[0],
                    B = L[1],
                    q = z(Object(a.useState)(!1), 2),
                    V = q[0],
                    F = q[1],
                    G = z(Object(a.useState)(!1), 2),
                    K = G[0],
                    $ = G[1],
                    W = z(Object(a.useState)(), 2),
                    Y = W[0],
                    Q = W[1];
                Object(a.useEffect)((function() {
                    n.get("/contact/adminapi/v1/orgunits/chart?domainId=".concat(j)).then((function(e) {
                        var t = e.data,
                            n = Object(m.a)(t.results, {
                                domainId: j,
                                name: N,
                                level: 0
                            });
                        Q(n)
                    }))
                }), []);
                var X = z(Object(a.useState)({
                        display: "none"
                    }), 2),
                    Z = X[0],
                    ee = X[1],
                    te = null,
                    ne = function(e) {
                        e.preventDefault();
                        for (var t = e.target; t.parentElement;)
                            if ((t = t.parentElement).classList.contains("ly_tooltip_free_plan")) return;
                        ee({
                            display: "none"
                        })
                    };
                return Object(a.useEffect)((function() {
                    return i.isMobile && t("installation") && document.body.addEventListener("touchstart", ne),
                        function() {
                            i.isMobile && t("installation") && document.body.removeEventListener("touchstart", ne)
                        }
                }), []), r.a.createElement(v.c, {
                    breadcrumbs: [{
                        label: e("gnb.stat")
                    }]
                }, r.a.createElement(v.b, {
                    className: "statistics fix_layout",
                    title: e("lnb.stat.installstatus"),
                    guide: "/adm-sttsinstall-qm",
                    headless: _.hasSelected,
                    task: r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn pc_only",
                        onClick: c
                    }, e("stat.installstatus.btn.notifyhistory")), r.a.createElement("div", {
                        className: "tooltip_cover",
                        onClick: function(e) {
                            e.preventDefault(), ee({
                                display: "block"
                            })
                        },
                        onMouseEnter: function() {
                            clearTimeout(te), ee({
                                display: "block"
                            })
                        },
                        onMouseLeave: function() {
                            te = setTimeout((function() {
                                ee({
                                    display: "none"
                                })
                            }), 100)
                        }
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            Object(d.c)({
                                type: "alert",
                                title: e("stat.installstatus.notify.desc1.bulk"),
                                description: r.a.createElement("p", {
                                    dangerouslySetInnerHTML: {
                                        __html: e("stat.installstatus.notify.desc2.bulk")
                                    }
                                }),
                                onCancel: d.c.close,
                                onConfirm: function() {
                                    d.c.close(), n.post("/admin/statistics/install/mail/all", null).then((function() {
                                        Object(h.a)(e("stat.installstatus.toast.sent"))
                                    }), (function(e) {
                                        console && console.error && console.error(e)
                                    }))
                                }
                            })
                        },
                        disabled: t("installation")
                    }, e("stat.installstatus.btn.bulknotify")), t("installation") && "none" !== Z.display && r.a.createElement(f.c, {
                        align: "right",
                        direction: "top"
                    })), r.a.createElement("div", {
                        className: "btn_combo"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_drop btn_more on",
                        onClick: function() {
                            return $(!K)
                        }
                    }, e("pay.description.option.tblaction.more")), r.a.createElement("div", {
                        className: "ly_context",
                        style: {
                            display: K ? "block" : "none"
                        }
                    }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("a", {
                        href: "#",
                        onClick: c
                    }, e("stat.installstatus.btn.notifyhistory")))))))
                }, V && r.a.createElement(C, {
                    onClose: function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0;
                        F(!1), e && e()
                    }
                }), r.a.createElement("div", {
                    className: l()("member_view", {
                        tree_hide: w !== b.d.SMALL && !S,
                        tree_view: w === b.d.SMALL && S
                    })
                }, r.a.createElement("button", {
                    type: "button",
                    className: l()("btn_fold_side", {
                        hide: _.hasSelected
                    }),
                    onClick: function() {
                        return A(!S)
                    }
                }, r.a.createElement("i", {
                    className: "tooltip"
                }, e(S ? "mmbr.org.hide" : "mmbr.org.open"))), r.a.createElement(u.a, {
                    tree: Y,
                    value: R,
                    onChange: function(e) {
                        var t = e.id !== e.domainId ? e : J(J({}, e), {
                            id: null
                        });
                        B(1), M(t)
                    }
                }), r.a.createElement(H, {
                    selection: _,
                    orgUnit: R,
                    searchKinds: [],
                    withOrgUnit: !1,
                    worksAtType: null,
                    currentPage: U,
                    setItemTotal: T,
                    setCurrentPage: B
                })), r.a.createElement(p.c, {
                    itemTotal: D,
                    itemMaxCountPerPage: 20,
                    page: U,
                    onChangePage: function(e) {
                        B(e)
                    }
                })))
            }
        }
    }
]);
//# sourceMappingURL=1190.9badb6c1c116bbc84e9b.js.map