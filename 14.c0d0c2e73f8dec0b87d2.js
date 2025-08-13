(window.webpackJsonp = window.webpackJsonp || []).push([
    [14], {
        1717: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return i
            })), n.d(t, "a", (function() {
                return s
            }));
            var r = n(0),
                a = n(45),
                c = n(28),
                l = n(1723),
                o = n(1738);

            function i() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = Object(r.useContext)(o.a),
                    n = (null == e ? void 0 : e.isPublic) ? "public" : (null == t ? void 0 : t.menuCode) || "public",
                    l = u(e) ? e.href : void 0;
                return function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return s(Object.assign(Object.assign(Object.assign({}, e), t), {
                        isMobile: c.a && a.isMobile,
                        url: l || "/api/".concat(n).concat(null == t ? void 0 : t.url)
                    }))
                }
            }

            function s(e) {
                var t = e.url;
                e.isMobile && !t.includes("#w_download") && (t += "#w_download");
                var n = e.method || "get",
                    r = function(e) {
                        return "post" === e.method || "POST" === e.method
                    }(e) ? e.data : e.params,
                    a = document.getElementById("downloadModuleIframe"),
                    c = document.getElementById("downloadModuleForm");
                a || (a = document.createElement("iframe")).setAttribute("id", "downloadModuleIframe"), c ? c.innerHTML = "" : (c = document.createElement("form")).setAttribute("id", "downloadModuleForm"), e.isMobile || (a.setAttribute("style", "display:none;"), a.setAttribute("name", "download_frame"), document.body.appendChild(a)), c.setAttribute("style", "display:none;"), e.isMobile || c.setAttribute("target", "download_frame"), c.setAttribute("action", t), c.setAttribute("method", n), e.contentType && c.setAttribute("enctype", e.contentType), c = Object(l.a)(c, r || {}), document.body.appendChild(c), c.submit()
            }

            function u(e) {
                return "string" == typeof e.href
            }
        },
        1718: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }));
            var r = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return ["http:", "https:"].includes(t.protocol)
                    } catch (e) {
                        return !1
                    }
                },
                a = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return Boolean(t)
                    } catch (e) {
                        return !1
                    }
                }
        },
        1722: function(e, t, n) {
            "use strict";
            n.d(t, "c", (function() {
                return y
            })), n.d(t, "a", (function() {
                return E
            })), n.d(t, "b", (function() {
                return g
            })), n.d(t, "d", (function() {
                return O
            })), n.d(t, "e", (function() {
                return _
            }));
            var r = n(0),
                a = n.n(r),
                c = n(12),
                l = n.n(c),
                o = n(139),
                i = ["id"];

            function s() {
                return (s = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function u(e) {
                return function(e) {
                    if (Array.isArray(e)) return f(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || m(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || m(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                if (e) {
                    if ("string" == typeof e) return f(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                }
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var b = Object(r.createContext)({});

            function v(e, t, n) {
                var r = t[n];
                return e.some((function(e) {
                    return r === e[n]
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
                    o = e.children,
                    i = e.maxCount,
                    s = e.onChange,
                    m = e.onLimit,
                    f = d(Object(r.useState)([]), 2),
                    y = f[0],
                    h = f[1],
                    E = d(Object(r.useState)(null), 2),
                    g = E[0],
                    O = E[1],
                    _ = Object(r.useRef)(new Set),
                    j = function(e) {
                        i < e.length ? m() : h(e)
                    };
                if (_.current) {
                    var N = _.current;
                    N.has(n) || (N.clear(), N.add(n))
                }
                return Object(r.useEffect)((function() {
                    var e = p(n, _);
                    e.length ? O(!!y.length && !e.some((function(e) {
                        return !v(y, e, c)
                    }))) : O(null)
                }), [n, y]), Object(r.useEffect)((function() {
                    s(y)
                }), [y]), a.a.createElement(b.Provider, {
                    value: {
                        selection: y,
                        idName: c,
                        labelName: l,
                        checkedAll: g,
                        toggleAll: function() {
                            var e = p(n, _),
                                t = y.filter((function(t) {
                                    var n = t[c];
                                    return !e.some((function(e) {
                                        return n === e[c]
                                    }))
                                }));
                            if (!g) {
                                var r = t.concat.apply(t, u(e)).length;
                                if (i < r) {
                                    var a = r - i;
                                    return m(), e.splice(e.length - a), t.unshift.apply(t, u(e)), void h(t)
                                }
                                t.unshift.apply(t, u(e)), j(t)
                            } else j(t)
                        },
                        toggle: function(e) {
                            var t = e[c],
                                n = y.findIndex((function(e) {
                                    return t === e[c]
                                })),
                                r = y.concat(); - 1 < n ? r.splice(n, 1) : _.current.has(e) || r.unshift(e), j(r)
                        },
                        isCheck: function(e) {
                            return v(y, e, c)
                        },
                        clearSelection: function() {
                            return h([])
                        },
                        enableItem: function(e) {
                            return _.current.delete(e)
                        },
                        disableItem: function(e) {
                            return _.current.add(e)
                        }
                    }
                }, o)
            }

            function h(e) {
                var t = e.id,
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
                            var c = Object.getOwnPropertySymbols(e);
                            for (r = 0; r < c.length; r++) n = c[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                        }
                        return a
                    }(e, i),
                    r = Object(o.a)().t;
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("input", s({
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: t
                }, n)), a.a.createElement("label", {
                    htmlFor: t
                }, a.a.createElement("span", {
                    className: "blind"
                }, r("common.select"))))
            }

            function E(e) {
                var t = e.id,
                    n = e.item,
                    c = e.disabled,
                    l = Object(r.useContext)(b),
                    o = l.selection,
                    i = l.idName,
                    s = l.toggle,
                    u = l.enableItem,
                    d = l.disableItem;
                return Object(r.useEffect)((function() {
                    c ? d(n) : u(n)
                }), [n, c]), a.a.createElement(h, {
                    id: t || "selection_check_".concat(n[i]),
                    checked: !c && v(o, n, i),
                    disabled: c,
                    onChange: function() {
                        return s(n)
                    }
                })
            }

            function g(e) {
                var t = e.id,
                    n = Object(r.useContext)(b),
                    c = n.checkedAll,
                    l = n.toggleAll;
                return a.a.createElement(h, {
                    id: t,
                    checked: !!c,
                    disabled: null === c,
                    onChange: function() {
                        return l()
                    }
                })
            }

            function O() {
                var e = Object(o.a)().t,
                    t = Object(r.useContext)(b),
                    n = t.selection,
                    c = t.idName,
                    l = t.labelName,
                    i = t.toggle,
                    s = t.clearSelection,
                    u = n.length;
                return u ? a.a.createElement("div", {
                    className: "selected_list_box",
                    style: {
                        display: "block"
                    }
                }, a.a.createElement("div", {
                    className: "count"
                }, a.a.createElement("span", null, e("mmbr.selected.status", {
                    N: u
                })), a.a.createElement("button", {
                    type: "button",
                    className: "btn_remove_all",
                    onClick: s
                }, a.a.createElement("i", {
                    className: "blind"
                }, e("common.delete")))), a.a.createElement("ul", {
                    className: "selected_list"
                }, n.map((function(e) {
                    return a.a.createElement("li", {
                        key: e[c]
                    }, a.a.createElement("span", {
                        className: "item"
                    }, e[l]), a.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return i(e)
                        }
                    }, "삭제"))
                })))) : null
            }

            function _() {
                var e = Object(r.useContext)(b),
                    t = e.selection,
                    n = e.toggle,
                    a = e.isCheck,
                    c = e.clearSelection,
                    l = e.idName,
                    o = e.labelName;
                return {
                    selection: t,
                    clearSelection: c,
                    toggle: n,
                    isCheck: a,
                    selectionCount: t.length || 0,
                    idName: l,
                    labelName: o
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
            }, g.propTypes = {
                id: l.a.string
            }, g.defaultProps = {
                id: "selection_check_all"
            }
        },
        1723: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return a
            })), n.d(t, "a", (function() {
                return l
            }));
            var r = n(1718);

            function a(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
                        iframe: null,
                        form: "formdataForm"
                    },
                    n = t.iframe,
                    a = t.form,
                    c = e.url,
                    o = e.method,
                    i = void 0 === o ? "get" : o,
                    s = e.target,
                    u = void 0 === s ? n : s,
                    d = e.contentType,
                    m = "GET" === i.toUpperCase() ? e.params : e.data;
                if (!Object(r.b)(c)) throw new Error("Invalid URL: ".concat(c));
                if (n) {
                    var f = document.getElementById(n);
                    f || ((f = document.createElement("iframe")).setAttribute("id", n), document.body.appendChild(f)), f.setAttribute("style", "display:none;"), f.setAttribute("name", "".concat(u))
                }
                var b = document.getElementById(a);
                b ? b.innerHTML = "" : ((b = document.createElement("form")).setAttribute("id", a), document.body.appendChild(b)), b.setAttribute("style", "display:none;"), b.setAttribute("action", c), b.setAttribute("method", i), b.setAttribute("target", null != u ? u : "_self"), d && b.setAttribute("enctype", d), (b = l(b, m || {})).submit()
            }

            function c(e, t) {
                var n = document.createElement("input");
                return n.setAttribute("name", e), n.setAttribute("value", t), n
            }

            function l(e, t) {
                return Object.keys(t).forEach((function(n) {
                    var r = t[n];
                    if (Array.isArray(r)) r.forEach((function(t) {
                        e.appendChild(c(n, t))
                    }));
                    else {
                        var a = c(n, r);
                        e.appendChild(a)
                    }
                })), e
            }
        },
        1739: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return u
            })), n.d(t, "a", (function() {
                return d
            }));
            var r = n(0),
                a = n.n(r),
                c = n(12),
                l = n.n(c),
                o = n(1761),
                i = n(37),
                s = ["value"];

            function u() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                    t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                return e.find((function(e) {
                    return e.value === t
                })) || {}
            }

            function d(e) {
                var t = e.id,
                    n = e.name,
                    r = e.onChange,
                    c = e.selectOptions,
                    l = u(c, e.selectedValue),
                    d = Object(o.a)(l);
                return a.a.createElement("div", {
                    className: "lw_selectbox",
                    title: d
                }, a.a.createElement("label", {
                    htmlFor: t,
                    className: "lw_selectbox_label"
                }, d), a.a.createElement("select", {
                    id: t,
                    name: n || t,
                    className: "lw_selectbox_source",
                    value: l.value,
                    onClick: Object(i.b)(),
                    onChange: r
                }, c.filter((function(e) {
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
                                var c = Object.getOwnPropertySymbols(e);
                                for (r = 0; r < c.length; r++) n = c[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                            }
                            return a
                        }(e, s);
                    return a.a.createElement("option", {
                        key: t,
                        value: t
                    }, Object(o.a)(n))
                }))))
            }
            d.propTypes = {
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
            }, d.defaultProp = {
                selectOptions: []
            }
        },
        1760: function(e, t, n) {
            "use strict";
            n.d(t, "l", (function() {
                return r.e
            })), n.d(t, "e", (function() {
                return r.c
            })), n.d(t, "a", (function() {
                return r.a
            })), n.d(t, "b", (function() {
                return r.b
            })), n.d(t, "d", (function() {
                return r.d
            })), n.d(t, "c", (function() {
                return a.a
            })), n.d(t, "h", (function() {
                return i
            })), n.d(t, "g", (function() {
                return s
            })), n.d(t, "f", (function() {
                return u
            })), n.d(t, "j", (function() {
                return d
            })), n.d(t, "i", (function() {
                return m
            })), n.d(t, "k", (function() {
                return f
            }));
            var r = n(1722),
                a = n(1739),
                c = n(10),
                l = n(46),
                o = n(6);

            function i(e) {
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
                    r = function() {
                        return e === l.a.CLOVA_MOBILE_APP ? "clovanote" : e === l.a.ROGER_MOBILE_APP ? "roger" : m(e) ? "drive" : o.e ? "gov" : o.g ? "ncs" : "works"
                    };
                return "ico_".concat(r()).concat(n ? "_large" : "")
            }

            function d(e) {
                return [l.a.MOBILE_APP].includes(e) || e.startsWith("mobile_")
            }

            function m(e) {
                return [l.a.DRIVE, l.a.DRIVE_MOBILE_APP].includes(e)
            }

            function f(e) {
                return ![l.a.CLOVA_MOBILE_APP, l.a.ROGER_MOBILE_APP].includes(e)
            }
        },
        1980: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return i
            })), n.d(t, "b", (function() {
                return s
            }));
            var r = n(10),
                a = n(15),
                c = n(1711);

            function l(e) {
                return function(e) {
                    if (Array.isArray(e)) return o(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var i = function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                            shouldShowAll: !0
                        },
                        t = e.shouldShowAll,
                        n = Object(a.e)().data,
                        r = n.isGsaas,
                        o = n.gsaasProducts,
                        i = n.services;
                    return [].concat(l(t ? ["ALL"] : []), l(Object(c.d)("/security/devices/mobile")({
                        isGsaas: r,
                        gsaasProducts: o
                    }) ? ["MOBILE"] : []), l(Object(c.d)("/security/devices/pc")({
                        isGsaas: r,
                        gsaasProducts: o
                    }) ? ["PC"] : []), l(Object(c.d)("/security/devices/drive-mobile")({
                        services: i
                    }) ? ["MOBILE_DRV"] : []))
                },
                s = function() {
                    var e = i({
                            shouldShowAll: !1
                        }),
                        t = {
                            MOBILE: {
                                label: r.a.t("devicestatus.mobile.tabtit"),
                                link: "/security/devices/mobile"
                            },
                            PC: {
                                label: r.a.t("devicestatus.pc.tabtit"),
                                link: "/security/devices/pc"
                            },
                            MOBILE_DRV: {
                                label: r.a.t("devicestatus.driveapp.tabtit"),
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
        2066: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                c = n(139),
                l = n(46),
                o = n(215),
                i = n(1694),
                s = n(6),
                u = n(15),
                d = n(1697),
                m = n(1760),
                f = n(10),
                b = n(44),
                v = function(e) {
                    return Object(b.c)((function(t, n) {
                        return {
                            title: Object(m.i)(e) ? f.a.t("mmbr.deviceinfo.alert.deletedata.tit.drive") : f.a.t("mmbr.deviceinfo.alert.deletedata.tit"),
                            children: a.a.createElement("ul", {
                                className: "lw_note_list"
                            }, a.a.createElement("li", null, Object(m.i)(e) ? f.a.t("mmbr.deviceinfo.alert.deletedata.desc1.drive") : f.a.t("mmbr.deviceinfo.alert.deletedata.desc1")), a.a.createElement("li", null, f.a.t("mmbr.deviceinfo.alert.deletedata.desc2"))),
                            onCancel: n,
                            onDelete: t
                        }
                    }))
                },
                p = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function l(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                y = function(e) {
                    var t = e.app,
                        n = e.deviceId,
                        r = e.firstAccessTime,
                        y = e.lastAccessTime,
                        h = e.modelName,
                        E = e.os,
                        g = e.osVersion,
                        O = e.userIdNo,
                        _ = e.userName,
                        j = e.venderId,
                        N = e.authority,
                        w = e.onClose,
                        A = Object(c.a)().t,
                        C = Object(u.e)().data.domainId;
                    return a.a.createElement(i.a, null, a.a.createElement(o.a, {
                        className: "ly_common ly_page ly_device",
                        onBlur: w
                    }, a.a.createElement("h3", {
                        className: "tit"
                    }, A("mmbr.dash.lbl.device")), a.a.createElement("div", {
                        className: "scroller"
                    }, a.a.createElement("div", {
                        className: "infor_box"
                    }, a.a.createElement("strong", {
                        className: "name"
                    }, h), a.a.createElement("span", {
                        className: "txt"
                    }, _)), a.a.createElement("ul", {
                        className: "detail_box"
                    }, a.a.createElement("li", null, a.a.createElement("i", {
                        className: "hd"
                    }, A("mmbr.device.lbl.os")), a.a.createElement("p", null, E, " ", g)), a.a.createElement("li", null, a.a.createElement("i", {
                        className: "hd"
                    }, A("mmbr.device.lbl.app")), a.a.createElement("p", null, a.a.createElement("i", {
                        className: Object(m.f)(t.code, {
                            large: !0
                        })
                    }, "LINE WORKS"), Object(m.g)(t.code, {
                        shortExplorerName: !0
                    }), " ", t.version)), a.a.createElement("li", null, a.a.createElement("i", {
                        className: "hd"
                    }, A("mmbr.deviceinfo.lbl.firstaccess")), a.a.createElement("p", null, r)), a.a.createElement("li", null, a.a.createElement("i", {
                        className: "hd"
                    }, A("mmbr.deviceinfo.lbl.lastaccess")), a.a.createElement("p", null, y)), a.a.createElement("li", null, a.a.createElement("i", {
                        className: "hd"
                    }, Object(m.j)(t.code) ? A("mmbr.deviceinfo.lbl.vendorid") : A("audit.log.admin.detail.member_security_info.macAddress")), a.a.createElement("p", null, j))), !s.e && [l.a.MOBILE_APP, l.a.DRIVE_MOBILE_APP].includes(t.code) && a.a.createElement("div", {
                        className: "btns"
                    }, a.a.createElement("h4", {
                        className: "tit"
                    }, A("mmbr.dash.device.unreg_lbl")), a.a.createElement("button", {
                        type: "button",
                        className: "btn_remove",
                        onClick: function() {
                            return p(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, v(t.code);
                                        case 2:
                                            return e.prev = 2, r = {
                                                appCode: t.code === l.a.DRIVE_MOBILE_APP ? 3 : 1,
                                                authority: N,
                                                command: "1003",
                                                deviceId: n,
                                                domainId: Number(C),
                                                userIdNo: O,
                                                venderId: j
                                            }, e.next = 6, l.h.deleteAppData(r);
                                        case 6:
                                            Object(d.a)(A("mmbr.toast.devicedata.deleted")), e.next = 12;
                                            break;
                                        case 9:
                                            e.prev = 9, e.t0 = e.catch(2), a = e.t0, c = void 0, o = void 0, i = void 0, s = void 0, u = void 0, m = void 0, p = void 0, s = (null !== (c = a.response) && void 0 !== c ? c : {}).status, u = null !== (i = null === (o = a.response) || void 0 === o ? void 0 : o.data) && void 0 !== i ? i : {}, m = u.code, p = u.message, "INVALID_DEVICE_INFO" === m ? Object(b.c)({
                                                type: "alert",
                                                title: f.a.t("mmbr.alert.device.manage.invalidDevice.tit"),
                                                description: f.a.t("mmbr.alert.device.manage.invalidDevice.desc"),
                                                onConfirm: b.c.close
                                            }) : "NOT_HAVE_FUNCTION_AUTH" === m ? Object(b.c)({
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
                                                description: "code: ".concat(m, ", message: ").concat(p),
                                                onConfirm: b.c.close
                                            });
                                        case 12:
                                        case "end":
                                            return e.stop()
                                    }
                                    var a, c, o, i, s, u, m, p
                                }), e, null, [
                                    [2, 9]
                                ])
                            })))
                        }
                    }, A("mmbr.deviceinfo.btn.deletedata")))), a.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: w
                    }, A("common.close"))))
                };
            t.a = a.a.memo(y)
        },
        2184: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                c = n(214),
                l = n(10),
                o = n(139),
                i = n(31),
                s = n(46),
                u = n(44),
                d = n(15),
                m = n(175),
                f = n(1693),
                b = n(1697),
                v = n(21),
                p = n.n(v),
                y = n(12),
                h = n.n(y),
                E = n(1727),
                g = n(1703),
                O = n(2066),
                _ = n(1760);

            function j() {
                return (j = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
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
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function A(e) {
                var t = e.item,
                    n = e.selected,
                    c = e.onClickSend,
                    l = Object(o.a)().t,
                    i = t.app,
                    s = t.modelName,
                    u = t.os,
                    d = t.osVersion,
                    m = t.userName,
                    f = t.userEmail,
                    b = t.lastAccessTime,
                    v = t.venderId,
                    y = (i || {
                        latest: !0
                    }).latest,
                    h = N(Object(r.useState)(!1), 2),
                    E = h[0],
                    w = h[1],
                    A = Object(g.e)((function() {
                        return a.a.createElement("button", {
                            type: "button",
                            className: "btn_close",
                            onClick: function() {
                                return A.close()
                            }
                        }, l("common.close"))
                    }));
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: p()("lw_tr", {
                        selected: n
                    })
                }, a.a.createElement("div", {
                    className: "lw_td chk"
                }, a.a.createElement(_.a, {
                    item: t,
                    disabled: y
                })), a.a.createElement("div", {
                    className: "lw_td device"
                }, a.a.createElement("a", {
                    href: "#",
                    className: "link_detail",
                    onClick: function(e) {
                        e.preventDefault(), w(!0)
                    }
                }, a.a.createElement("strong", {
                    className: "model"
                }, s), a.a.createElement("span", {
                    className: "number"
                }, v))), a.a.createElement("div", {
                    className: "lw_td os",
                    title: l("devicestatus.lbl.os")
                }, u, " ", d), a.a.createElement("div", {
                    className: "lw_td app",
                    title: l("devicestatus.lbl.app")
                }, a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("span", {
                    className: "version"
                }, a.a.createElement("i", {
                    className: Object(_.f)(i.code)
                }, "line works"), Object(_.g)(i.code, {
                    shortExplorerName: !0
                }), " ", i.version), Object(_.k)(i.code) && (y ? a.a.createElement("em", null, l("mmbr.device.status.latest")) : a.a.createElement("a", {
                    href: "#",
                    className: "link",
                    onClick: function(e) {
                        e.preventDefault(), c(t)
                    }
                }, l("mmbr.device.status.needupdate"))))), a.a.createElement("div", {
                    className: "lw_td user",
                    title: l("devicestatus.lbl.user")
                }, a.a.createElement("a", {
                    href: "#",
                    className: "box link_detail",
                    onClick: function(e) {
                        e.preventDefault(), A.open({
                            id: t.userIdNo
                        })
                    }
                }, a.a.createElement("span", {
                    className: "name"
                }, m), a.a.createElement("span", {
                    className: "email"
                }, f))), a.a.createElement("div", {
                    className: "lw_td access"
                }, b)), E && a.a.createElement(O.a, j({
                    authority: "MANAGER",
                    onClose: function() {
                        return w(!1)
                    }
                }, t)))
            }
            A.propTypes = {
                item: h.a.shape({
                    app: h.a.shape({
                        code: h.a.string,
                        latest: h.a.boolean,
                        version: h.a.string
                    }),
                    modelName: h.a.string.isRequired,
                    os: h.a.string.isRequired,
                    osVersion: h.a.string.isRequired,
                    userIdNo: h.a.string.isRequired,
                    userName: h.a.string.isRequired,
                    userEmail: h.a.string.isRequired,
                    lastAccessTime: h.a.string.isRequired,
                    venderId: h.a.string.isRequired
                }),
                selected: h.a.bool.isRequired,
                onClickSend: h.a.func.isRequired
            };
            var C = n(6),
                P = n(142);

            function S(e) {
                return (S = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function I(e) {
                return function(e) {
                    if (Array.isArray(e)) return T(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || R(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != S(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != S(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == S(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function k(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || R(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function R(e, t) {
                if (e) {
                    if ("string" == typeof e) return T(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? T(e, t) : void 0
                }
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var L = {
                    MOBILE: [{
                        value: s.a.MOBILE_APP,
                        label: Object(_.g)(s.a.MOBILE_APP)
                    }],
                    PC: [{
                        value: s.a.PC_APP,
                        label: Object(_.g)(s.a.PC_APP)
                    }, {
                        value: s.a.DRIVE,
                        label: Object(_.g)(s.a.DRIVE)
                    }],
                    MOBILE_DRV: [{
                        value: s.a.DRIVE_MOBILE_APP,
                        label: Object(_.g)(s.a.DRIVE_MOBILE_APP)
                    }]
                },
                M = function(e) {
                    var t = e.deviceType,
                        n = e.versions,
                        c = e.onChange,
                        l = e.onClose,
                        i = Object(o.a)().t,
                        u = k(Object(r.useState)(!1), 2),
                        d = u[0],
                        m = u[1],
                        f = k(Object(r.useState)(!1), 2),
                        b = f[0],
                        v = f[1],
                        y = k(Object(r.useState)([]), 2),
                        h = y[0],
                        E = y[1],
                        g = Object(r.useRef)(null),
                        O = Object(r.useRef)(null),
                        j = L[t],
                        N = k(Object(r.useState)({
                            os: "",
                            appCode: j[0].value,
                            maxVersion: "",
                            lastAccess: "30"
                        }), 2),
                        w = N[0],
                        A = N[1],
                        S = function(e) {
                            return function(t) {
                                var n = t.target.value;
                                A((function(t) {
                                    return Object.assign(Object.assign({}, t), x({}, e, n))
                                }))
                            }
                        };
                    return Object(r.useEffect)((function() {
                        var e;
                        e = w.appCode === s.a.PC_APP ? n.oneAppPcVersions : w.appCode === s.a.DRIVE ? n.nDriveVersions : "MOBILE" === t ? n.oneAppVersions : n.nDriveMobileVersion, E(e.map((function(e) {
                            return {
                                value: e.value,
                                version: e.version,
                                label: i("devicestatus.search.osver.opn", {
                                    version: e.version
                                })
                            }
                        }))), e.length && A((function(t) {
                            return Object.assign(Object.assign({}, t), {
                                maxVersion: e[0].value
                            })
                        }))
                    }), [w.appCode]), Object(r.useEffect)((function() {
                        var e;
                        null === (e = O.current) || void 0 === e || e.focus()
                    }), []), Object(P.e)(g, l), a.a.createElement("div", {
                        className: p()("tb_search_area", "search_member", {
                            detail_search: b
                        }),
                        style: {
                            display: "block"
                        },
                        ref: g
                    }, a.a.createElement("div", {
                        className: p()("search_bar", {
                            focus: d
                        })
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "btn_back",
                        onClick: function() {
                            return l()
                        }
                    }, i("bot.addbot.goback")), a.a.createElement("div", {
                        className: "input_wrap"
                    }, a.a.createElement("input", {
                        ref: O,
                        type: "text",
                        name: "userEmail",
                        maxLength: 50,
                        placeholder: i("devicestatus.search.tit"),
                        onKeyUp: function(e) {
                            var t = e.key;
                            "Enter" === t ? c({
                                userName: e.target.value.trim()
                            }) : ["Esc", "Escape"].includes(t) && l()
                        },
                        onFocus: function() {
                            return m(!0)
                        },
                        onBlur: function() {
                            return m(!1)
                        }
                    })), a.a.createElement("button", {
                        type: "button",
                        className: p()("btn_detail", {
                            fold: b
                        }),
                        onClick: function() {
                            return v(!b)
                        }
                    }, i("common.detail"))), b && a.a.createElement("form", {
                        onSubmit: function(e) {
                            var t;
                            e.preventDefault();
                            var n = e.currentTarget,
                                r = {
                                    userName: n.user_name.value.trim(),
                                    modelName: n.user_device.value.trim(),
                                    os: w.os,
                                    osVersion: n.user_os_version.value.trim(),
                                    appCode: w.appCode,
                                    appVersionFrom: "0",
                                    appVersionTo: w.maxVersion,
                                    accessTime: w.lastAccess
                                };
                            c(Object.keys(r).reduce((function(e, t) {
                                var n = r[t];
                                return n ? Object.assign(Object.assign({}, e), x({}, t, n)) : e
                            }), {}), {
                                lastAccess: Object(_.h)(w.lastAccess),
                                appCode: Object(_.g)(w.appCode),
                                appVersionTo: null === (t = h.find((function(e) {
                                    return e.value === w.maxVersion
                                }))) || void 0 === t ? void 0 : t.version
                            })
                        }
                    }, a.a.createElement("div", {
                        className: "detail_area"
                    }, a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("label", {
                        htmlFor: "search_user_name",
                        className: "field_label"
                    }, i("devicestatus.lbl.user")), a.a.createElement("div", {
                        className: "input_wrap"
                    }, a.a.createElement("input", {
                        type: "text",
                        id: "search_user_name",
                        name: "user_name",
                        className: "lw_input",
                        maxLength: 50,
                        placeholder: i("devicestatus.label.user.placeholder")
                    }))), a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("label", {
                        htmlFor: "search_user_device",
                        className: "field_label"
                    }, i("devicestatus.search.device.lbl")), a.a.createElement("div", {
                        className: "input_wrap"
                    }, a.a.createElement("input", {
                        type: "text",
                        id: "search_user_device",
                        name: "user_device",
                        className: "lw_input",
                        maxLength: 50,
                        placeholder: i("devicestatus.search.device.placeholder")
                    }))), a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("strong", {
                        className: "field_label"
                    }, i("devicestatus.search.os.lbl")), a.a.createElement(_.c, {
                        id: "search_user_os",
                        selectedValue: w.os,
                        selectOptions: [{
                            value: "",
                            label: i("mmbr.device.tabtit.all")
                        }].concat(I(t.startsWith("MOBILE") ? [{
                            value: "iOS",
                            label: "iOS"
                        }, {
                            value: "Android",
                            label: "Android"
                        }] : [{
                            value: "Windows",
                            label: "Windows"
                        }, {
                            value: "mac",
                            label: "macOS"
                        }])),
                        onChange: S("os")
                    })), a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("label", {
                        htmlFor: "search_user_os_version",
                        className: "field_label"
                    }, i("devicestatus.search.osver.lbl")), a.a.createElement("div", {
                        className: "input_wrap"
                    }, a.a.createElement("input", {
                        type: "text",
                        id: "search_user_os_version",
                        name: "user_os_version",
                        className: "lw_input",
                        maxLength: 50,
                        placeholder: i("devicestatus.search.osver.lbl")
                    }))), !C.e && a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("strong", {
                        className: "field_label"
                    }, i("devicestatus.lbl.app")), a.a.createElement("div", {
                        className: "lw_selectbox"
                    }, a.a.createElement("label", {
                        htmlFor: "search_user_app",
                        className: "lw_selectbox_label"
                    }, a.a.createElement("i", {
                        className: Object(_.f)(w.appCode, {
                            large: !0
                        })
                    }, "line works"), j.find((function(e) {
                        return e.value === w.appCode
                    })).label), a.a.createElement("select", {
                        id: "search_user_app",
                        className: "lw_selectbox_source",
                        value: w.appCode,
                        onChange: S("appCode")
                    }, j.map((function(e) {
                        return a.a.createElement("option", {
                            key: e.value,
                            value: e.value
                        }, e.label)
                    }))))), a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("strong", {
                        className: "field_label"
                    }, i("devicestatus.search.appver.label")), a.a.createElement(_.c, {
                        id: "search_version_max",
                        selectedValue: w.maxVersion,
                        selectOptions: h,
                        onChange: S("maxVersion")
                    })), a.a.createElement("div", {
                        className: "field"
                    }, a.a.createElement("strong", {
                        className: "field_label"
                    }, i("devicestatus.search.access.lbl")), a.a.createElement(_.c, {
                        id: "search_user_access",
                        selectedValue: w.lastAccess,
                        selectOptions: [{
                            value: "30",
                            label: Object(_.h)("30")
                        }, {
                            value: "180",
                            label: Object(_.h)("180")
                        }, {
                            value: "365",
                            label: Object(_.h)("365")
                        }, {
                            value: "1095",
                            label: Object(_.h)("")
                        }],
                        onChange: S("lastAccess")
                    })), a.a.createElement("div", {
                        className: "task"
                    }, a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return v(!1)
                        }
                    }, i("common.close")), a.a.createElement("button", {
                        type: "submit",
                        className: "lw_btn_point"
                    }, i("archive.issue.search"))))))
                },
                V = n(45),
                D = n(1708),
                B = n(4);

            function q(e) {
                return (q = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function U(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function F(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != q(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != q(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == q(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function G(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return $(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function $(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var W = "",
                H = "right_top",
                K = Object(r.createContext)({}),
                X = {
                    MOBILE: {
                        type: D.d.EXCLUDE_PAID,
                        products: [B.e.DRIVE, B.e.APPROVAL]
                    },
                    PC: {
                        type: D.d.EXCLUDE_PAID,
                        products: [B.e.DRIVE, B.e.APPROVAL]
                    },
                    MOBILE_DRV: {
                        type: D.d.EXCLUDE_PAID,
                        products: [B.e.DRIVE, B.e.APPROVAL]
                    }
                };

            function J(e) {
                return e.children
            }

            function Q(e) {
                var t = e.children,
                    n = Object(r.useContext)(K),
                    c = n.showTooltip,
                    l = G(n.arrow.split("_"), 2),
                    o = l[0],
                    i = l[1];
                return a.a.createElement(a.a.Fragment, null, t, c && a.a.createElement(D.c, {
                    align: o || "left",
                    direction: i || "top"
                }))
            }
            J.propTypes = {
                children: h.a.node.isRequired
            }, Q.propTypes = function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? U(Object(n), !0).forEach((function(t) {
                        F(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : U(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }({}, J.propTypes);
            var z = function(e) {
                var t = e.arrow,
                    n = void 0 === t ? W : t,
                    c = e.deviceType,
                    l = Object(D.e)({
                        freePlanInfo: X
                    }).isFreePlan,
                    o = G(Object(r.useState)(!1), 2),
                    i = o[0],
                    s = o[1],
                    u = Object(r.useRef)(!1),
                    d = function() {
                        u.current = !0, s(!0)
                    },
                    m = function() {
                        u.current = !1, window.setTimeout((function() {
                            u.current || s(!1)
                        }), 100)
                    },
                    f = Object(r.useRef)(null),
                    b = l(c);
                return Object(r.useEffect)((function() {
                    if (i) {
                        var e = function(e) {
                            f.current && f.current.contains(e.target) || s(!1)
                        };
                        return document.body.addEventListener("click", e), document.addEventListener("touchstart", e),
                            function() {
                                document.body.removeEventListener("click", e), document.removeEventListener("touchstart", e)
                            }
                    }
                }), [i]), [b, function(e) {
                    var t = e.children;
                    return b ? a.a.createElement(K.Provider, {
                        value: {
                            ref: f,
                            showTooltip: i,
                            arrow: n,
                            show: d
                        }
                    }, a.a.createElement("div", {
                        ref: f,
                        className: "tooltip_cover",
                        onClick: d,
                        onMouseEnter: V.isMobile ? void 0 : d,
                        onMouseLeave: V.isMobile ? void 0 : m
                    }, a.a.createElement(Q, null, t))) : a.a.createElement(J, null, t)
                }, i]
            };

            function Y(e) {
                return (Y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function Z(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function ee(e, t, n) {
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

            function te(e, t, n, r, a, c, l) {
                try {
                    var o = e[c](l),
                        i = o.value
                } catch (e) {
                    return void n(e)
                }
                o.done ? t(i) : Promise.resolve(i).then(r, a)
            }

            function ne(e) {
                return function() {
                    var t = this,
                        n = arguments;
                    return new Promise((function(r, a) {
                        var c = e.apply(t, n);

                        function l(e) {
                            te(c, r, a, l, o, "next", e)
                        }

                        function o(e) {
                            te(c, r, a, l, o, "throw", e)
                        }
                        l(void 0)
                    }))
                }
            }

            function re(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return ae(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ae(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function ae(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var ce = {
                display: "block"
            };

            function le() {
                Object(u.c)((function(e) {
                    return {
                        type: "alert",
                        title: l.a.t("bot.add.alert.maxselect.tit"),
                        description: l.a.t("bot.add.alert.maxselect.desc"),
                        onConfirm: e
                    }
                }))
            }

            function oe(e) {
                var t = e.deviceType,
                    n = e.versions,
                    l = e.countPerPage,
                    i = e.totalCount,
                    s = e.list,
                    u = e.empty,
                    m = e.onChange,
                    f = e.onSend,
                    b = e.onChangeSelection,
                    v = Object(o.a)().t,
                    y = Object(d.e)().ui.view,
                    h = re(Object(r.useState)(1), 2),
                    g = h[0],
                    O = h[1],
                    j = re(Object(r.useState)(!1), 2),
                    N = j[0],
                    w = j[1],
                    C = re(Object(r.useState)(null), 2),
                    P = C[0],
                    S = C[1],
                    I = re(Object(r.useState)(null), 2),
                    x = I[0],
                    k = I[1],
                    R = Object(_.l)(),
                    T = R.selectionCount,
                    L = R.selection,
                    V = R.isCheck,
                    D = R.clearSelection,
                    B = Object(r.useRef)(null),
                    q = s ? s.length : 0,
                    U = re(z({
                        deviceType: t
                    }), 2),
                    F = U[0],
                    G = U[1],
                    $ = re(z({
                        arrow: H,
                        deviceType: t
                    }), 2),
                    W = $[0],
                    K = $[1],
                    X = function(e) {
                        O(e), m(e, P)
                    },
                    J = function(e, t) {
                        O(1), S(e), k(t), w(!1), m(1, e, t)
                    };
                return Object(r.useEffect)((function() {
                    if (d.d.SMALL === y) window.scrollTo(0, 0);
                    else {
                        var e = B.current;
                        e && (e.scrollTop = 0)
                    }
                }), [s]), Object(r.useEffect)((function() {
                    b(T)
                }), [T]), a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "security_view"
                }, a.a.createElement("div", {
                    className: p()("tb_wrap", {
                        edit_mode: !!T,
                        search_result_mode: !!P,
                        search_mode: !!N
                    })
                }, N && a.a.createElement(M, {
                    deviceType: t,
                    versions: n,
                    onChange: J,
                    onClose: function() {
                        d.d.SMALL === y ? J() : w(!1)
                    }
                }), !!T && a.a.createElement("div", {
                    className: "tb_edit_area",
                    style: ce
                }, a.a.createElement(G, null, a.a.createElement("button", {
                    type: "button",
                    className: p()("lw_btn", {
                        disabled: F
                    }),
                    onClick: ne(regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (F) {
                                        e.next = 5;
                                        break
                                    }
                                    return e.next = 3, f(L);
                                case 3:
                                    D(), X(g);
                                case 5:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                }, v("devicestatus.tableaction.notifyupdate")))), a.a.createElement("div", {
                    className: "tb_info_area"
                }, P ? a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                    type: "button",
                    className: "btn_back",
                    onClick: function() {
                        return J()
                    }
                }, v("bot.addbot.goback")), a.a.createElement("span", {
                    className: "text"
                }, P.userName && a.a.createElement("span", {
                    className: "option"
                }, a.a.createElement("em", {
                    className: "keyword"
                }, P.userName), " (", v("devicestatus.lbl.user"), ")"), P.modelName && a.a.createElement("span", {
                    className: "option"
                }, a.a.createElement("em", {
                    className: "keyword"
                }, P.modelName), " (", v("devicestatus.search.device.lbl"), ")"), P.os && a.a.createElement("span", {
                    className: "option"
                }, a.a.createElement("em", {
                    className: "keyword"
                }, P.os), " (", v("devicestatus.search.os.lbl"), ")"), P.osVersion && a.a.createElement("span", {
                    className: "option"
                }, a.a.createElement("em", {
                    className: "keyword"
                }, P.osVersion), " (", v("devicestatus.search.osver.lbl"), ")"), P.appVersionTo && a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                    className: "option"
                }, a.a.createElement("em", {
                    className: "keyword"
                }, x.appCode), " (", v("devicestatus.lbl.app"), ")"), a.a.createElement("span", {
                    className: "option"
                }, a.a.createElement("em", {
                    className: "keyword"
                }, v("devicestatus.search.osver.opn", {
                    version: x.appVersionTo
                })), " ", "(", v("devicestatus.search.appver.label"), ")")), P.accessTime && a.a.createElement("span", {
                    className: "option"
                }, a.a.createElement("em", {
                    className: "keyword"
                }, x.lastAccess), " (", v("devicestatus.search.access.lbl"), ")"), a.a.createElement("em", {
                    className: "count"
                }, i)), a.a.createElement("div", {
                    className: "task"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "btn_clear",
                    onClick: y === d.d.SMALL ? function() {
                        return w(!0)
                    } : function() {
                        return J()
                    }
                }, a.a.createElement("i", null, v("common.delete"))))) : a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                    className: "chk"
                }, a.a.createElement(_.b, null)), a.a.createElement("span", {
                    className: "text"
                }, v("MOBILE" === t ? "devicestatus.lbl.recent.mobile" : "PC" === t ? "devicestatus.lbl.recent.pc" : "devicestatus.lbl.recent.driveapp", {
                    n: 30
                }), a.a.createElement("em", {
                    className: "count"
                }, i)), a.a.createElement("div", {
                    className: "task"
                }, a.a.createElement(K, null, a.a.createElement("button", {
                    type: "button",
                    className: p()("btn_search", {
                        disabled: W
                    }),
                    onClick: function() {
                        W || (D(), w(!N))
                    }
                }, a.a.createElement("i", null, v("common.search"))))))), a.a.createElement("div", {
                    className: "lw_table tb_security_cols_multi_head tb_security_device"
                }, a.a.createElement("div", {
                    className: "lw_tr thead"
                }, a.a.createElement("div", {
                    className: "lw_th chk"
                }, a.a.createElement(_.b, null)), a.a.createElement("div", {
                    className: "lw_th device"
                }, v("PC" === t ? "devicestatus.lbl.devicemacaddr" : "devicestatus.lbl.devicevendorid")), a.a.createElement("div", {
                    className: "lw_th os"
                }, v("devicestatus.lbl.os")), a.a.createElement("div", {
                    className: "lw_th app"
                }, v("devicestatus.lbl.app")), a.a.createElement("div", {
                    className: "lw_th user"
                }, v("devicestatus.lbl.user")), a.a.createElement("div", {
                    className: "lw_th access"
                }, a.a.createElement(c.b, {
                    className: "desc on"
                }, v("devicestatus.lbl.access"))))), a.a.createElement("div", {
                    className: "lw_table_scroll",
                    ref: B
                }, (!s || !!q) && a.a.createElement("div", {
                    className: "lw_table tb_security_cols_multi tb_security_device"
                }, s && s.map((function(e) {
                    return a.a.createElement(A, {
                        key: e.key,
                        item: e,
                        selected: V(e),
                        onClickSend: function(e) {
                            return f([e])
                        }
                    })
                }))), s && !q && (P ? a.a.createElement("div", {
                    className: "no_result search",
                    style: ce
                }, a.a.createElement("p", null, v("mmbr.list.emptytxt.search"))) : u)), !!T && a.a.createElement(_.d, null))), !!i && a.a.createElement(E.c, {
                    itemTotal: i,
                    itemMaxCountPerPage: l,
                    page: g,
                    onChangePage: X
                }))
            }

            function ie(e) {
                var t = e.list;
                return Array.isArray(t) && t.length && !t[0].key && t.forEach((function(e) {
                    e.key = "".concat(e.userIdNo, "_").concat(e.venderId)
                })), a.a.createElement(_.e, {
                    list: t || [],
                    idName: "key",
                    labelName: "modelName",
                    onLimit: le
                }, a.a.createElement(oe, e))
            }
            oe.propTypes = {
                deviceType: h.a.oneOf(["MOBILE", "PC", "MOBILE_DRV"]).isRequired,
                countPerPage: h.a.number.isRequired,
                totalCount: h.a.number,
                list: h.a.array,
                versions: h.a.object,
                emptyString: h.a.string,
                onChange: h.a.func.isRequired,
                onSend: h.a.func.isRequired,
                onChangeSelection: h.a.func
            }, ie.propTypes = function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? Z(Object(n), !0).forEach((function(t) {
                        ee(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Z(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }({}, oe.propTypes);
            var se = ie,
                ue = n(1717);

            function de(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return me(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? me(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function me(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var fe = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, c) {
                        function l(e) {
                            try {
                                i(r.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(r.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((r = r.apply(e, t || [])).next())
                    }))
                },
                be = function(e) {
                    var t = e.query,
                        n = e.queryLabel,
                        r = Object(o.a)().t;
                    return a.a.createElement("div", {
                        className: "msg_box"
                    }, a.a.createElement("strong", null, r("devicestatus.download.layer.detail")), a.a.createElement("ul", null, t.userName && a.a.createElement("li", null, "- ", r("devicestatus.lbl.user"), ": ".concat(t.userName)), t.modelName && a.a.createElement("li", null, "- ", r("devicestatus.search.device.lbl"), ": ".concat(t.modelName)), t.os && a.a.createElement("li", null, "- ", r("devicestatus.search.os.lbl"), ": ".concat(t.os)), t.osVersion && a.a.createElement("li", null, "- ", r("devicestatus.search.osver.lbl"), ": ".concat(t.osVersion)), "MOBILE" === t.deviceType ? a.a.createElement("li", null, "- ", r("devicestatus.lbl.app"), ": ", Object(_.g)(t.deviceType)) : t.appCode && a.a.createElement("li", null, "- ", r("devicestatus.lbl.app"), ": ", Object(_.g)(t.appCode)), a.a.createElement("li", null, "- ", r("devicestatus.search.access.lbl"), ": ".concat(Object(_.h)(t.accessTime))), n.appVersionTo && a.a.createElement("li", null, "- ", r("devicestatus.search.appver.label"), ": ".concat(r("devicestatus.search.osver.opn", {
                        version: n.appVersionTo
                    })))))
                };
            var ve = function(e) {
                    var t = e.deviceType,
                        n = e.query,
                        r = e.queryLabel,
                        c = e.totalCount,
                        l = Object(o.a)().t,
                        i = Object(ue.b)(),
                        d = de(z({
                            arrow: H,
                            deviceType: t
                        }), 2),
                        f = d[0],
                        b = d[1],
                        v = function() {
                            var e = this,
                                t = Object(o.a)().t;
                            return function(n, r) {
                                return fe(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var c, l, o;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                return e.prev = 0, e.next = 3, Object(u.c)((function(e, c) {
                                                    return {
                                                        title: t("devicestatus.download.layer.notice"),
                                                        description: t("devicestatus.download.layer.desc"),
                                                        children: a.a.createElement(be, {
                                                            query: n,
                                                            queryLabel: r
                                                        }),
                                                        onConfirm: e,
                                                        onCancel: function() {
                                                            return c(new Error("NO_REQ"))
                                                        }
                                                    }
                                                }));
                                            case 3:
                                                return m.a.show(), e.next = 6, s.h.reqSecurityDeviceDownloadByAsync(n);
                                            case 6:
                                                m.a.hide(), Object(u.c)({
                                                    type: "confirm",
                                                    title: t("audit.layer.downloadRequested"),
                                                    onConfirm: u.c.close
                                                }), e.next = 17;
                                                break;
                                            case 10:
                                                if (e.prev = 10, e.t0 = e.catch(0), m.a.hide(), "NO_REQ" !== e.t0.message) {
                                                    e.next = 15;
                                                    break
                                                }
                                                return e.abrupt("return");
                                            case 15:
                                                "over max request count" === (o = (null === (l = null === (c = e.t0.response) || void 0 === c ? void 0 : c.data) || void 0 === l ? void 0 : l.message) || "") ? Object(u.c)({
                                                    type: "alert",
                                                    title: t("devicestatus.download.alert.fail1"),
                                                    description: t("devicestatus.download.alert.fail.desc1"),
                                                    onConfirm: u.c.close
                                                }): "already exist unprocessed request" === o ? Object(u.c)({
                                                    type: "alert",
                                                    title: t("devicestatus.download.alert.fail2"),
                                                    description: t("devicestatus.download.alert.fail.desc2"),
                                                    onConfirm: u.c.close
                                                }) : Object(u.c)({
                                                    type: "alert",
                                                    title: t("common.error.500.temp-error"),
                                                    onConfirm: u.c.close
                                                });
                                            case 17:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [0, 10]
                                    ])
                                })))
                            }
                        }();
                    return a.a.createElement(b, null, a.a.createElement("button", {
                        type: "button",
                        className: p()("btn_cancel", {
                            disabled: f
                        }),
                        onClick: function() {
                            return fe(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!f && "number" == typeof c) {
                                                e.next = 2;
                                                break
                                            }
                                            return e.abrupt("return");
                                        case 2:
                                            if (!(c >= 5e3)) {
                                                e.next = 6;
                                                break
                                            }
                                            return e.next = 5, v(n, r);
                                        case 5:
                                            return e.abrupt("return");
                                        case 6:
                                            i({
                                                url: "/admin/security/devices/download",
                                                method: "get",
                                                params: n
                                            });
                                        case 7:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, l("devicestatus.btn.download")))
                },
                pe = n(1980);

            function ye(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                i = !1
                            } else
                                for (; !(i = (r = c.call(n)).done) && (o.push(r.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, a = e
                        } finally {
                            try {
                                if (!i && null != n.return && (l = n.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw a
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return he(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? he(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function he(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var Ee = function(e, t, n, r) {
                return new(n || (n = Promise))((function(a, c) {
                    function l(e) {
                        try {
                            i(r.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function o(e) {
                        try {
                            i(r.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                            e(t)
                        }))).then(l, o)
                    }
                    i((r = r.apply(e, t || [])).next())
                }))
            };
            t.a = function(e) {
                var t = e.deviceType,
                    n = Object(o.a)().t,
                    v = Object(d.e)().data,
                    p = v.isGsaas,
                    y = v.gsaasProducts,
                    h = Object(i.h)(),
                    E = Object(pe.b)(),
                    g = ye(Object(r.useState)(), 2),
                    O = g[0],
                    _ = g[1],
                    j = ye(Object(r.useState)(0), 2),
                    N = j[0],
                    w = j[1],
                    A = ye(Object(r.useState)(), 2),
                    C = A[0],
                    P = A[1],
                    S = Object(r.useMemo)((function() {
                        return {
                            deviceType: t,
                            accessTime: 30
                        }
                    }), [t]),
                    I = Object(r.useRef)(S),
                    x = Object(r.useRef)({}),
                    k = (!p || y.hasCore) && "MOBILE_DRV" !== t,
                    R = function() {
                        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
                            n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                        return Ee(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                            var a;
                            return regeneratorRuntime.wrap((function(r) {
                                for (;;) switch (r.prev = r.next) {
                                    case 0:
                                        return r.next = 2, s.h.getSecurityDevices(Object.assign({
                                            page: e,
                                            type: t,
                                            countPerPage: 20
                                        }, n));
                                    case 2:
                                        return a = r.sent, r.abrupt("return", {
                                            totalCount: a.deviceCount,
                                            list: a.userDevices,
                                            versions: a.deviceVersions
                                        });
                                    case 4:
                                    case "end":
                                        return r.stop()
                                }
                            }), r)
                        })))
                    };
                return Object(r.useEffect)((function() {
                    var e, n;
                    if (!E.map((function(e) {
                            return e.deviceType
                        })).includes(t)) return h.push(null !== (n = null === (e = E[0]) || void 0 === e ? void 0 : e.link) && void 0 !== n ? n : "/");
                    R().then(_)
                }), []), Object(r.useEffect)((function() {
                    O ? m.a.hide() : m.a.show()
                }), [O]), a.a.createElement(f.c, {
                    breadcrumbs: [{
                        label: n("gnb.security")
                    }]
                }, a.a.createElement(f.b, {
                    className: "security fix_layout",
                    title: n("devicestatus.pgtit"),
                    guide: "/adm-secdevice-qm",
                    task: a.a.createElement(a.a.Fragment, null, a.a.createElement(ve, {
                        deviceType: t,
                        query: I.current,
                        totalCount: null == O ? void 0 : O.totalCount,
                        queryLabel: x.current
                    })),
                    tabs: E,
                    headless: !!N
                }, a.a.createElement(se, {
                    deviceType: t,
                    countPerPage: 20,
                    totalCount: O ? O.totalCount : 0,
                    list: O ? O.list : null,
                    versions: O ? O.versions : null,
                    onChange: function(e, n, r) {
                        P(n), n ? (I.current = Object.assign(Object.assign({}, S), n), I.current.deviceType = t) : I.current = S, x.current = r || {}, m.a.show(), R(e, n).then(_)
                    },
                    onSend: function(e) {
                        return Ee(void 0, void 0, void 0, regeneratorRuntime.mark((function r() {
                            return regeneratorRuntime.wrap((function(r) {
                                for (;;) switch (r.prev = r.next) {
                                    case 0:
                                        return r.next = 2, Object(u.c)((function(e, n) {
                                            return Object.assign(Object.assign({}, "PC" === t ? {
                                                title: l.a.t("mmbr.alert.device.manage.notifyPCUpdate.tit"),
                                                description: l.a.t("mmbr.alert.device.manage.notifyPCUpdate.desc")
                                            } : {
                                                title: l.a.t("mmbr.alert.device.manage.notifyMobileUpdate.tit"),
                                                description: l.a.t("mmbr.alert.device.manage.notifyMobileUpdate.desc")
                                            }), {
                                                onConfirm: e,
                                                onCancel: n
                                            })
                                        }));
                                    case 2:
                                        return m.a.show(), r.next = 5, s.h.notifyAppUpdate({
                                            deviceType: t,
                                            userIdNos: e.map((function(e) {
                                                return e.userIdNo
                                            }))
                                        }).finally(m.a.hide);
                                    case 5:
                                        Object(b.a)(n("devicestatus.notifyupdate.toast"));
                                    case 6:
                                    case "end":
                                        return r.stop()
                                }
                            }), r)
                        })))
                    },
                    onChangeSelection: function(e) {
                        return w(e)
                    },
                    empty: C ? a.a.createElement(c.h, {
                        icon: "search",
                        desc: n("mmbr.list.emptytxt.search")
                    }) : a.a.createElement(c.h, {
                        icon: "data",
                        title: n("PC" === t ? "devicestatus.emptytxt.pc" : "devicestatus.emptytxt.mobile"),
                        desc: k ? n("devicestatus.emptytxt.desc") : ""
                    }, k && a.a.createElement(c.b, {
                        className: "link",
                        onClick: function() {
                            return h.push("/statistics/installation")
                        }
                    }, n("devicestatus.emptytxt.link")))
                })))
            }
        }
    }
]);
//# sourceMappingURL=14.c0d0c2e73f8dec0b87d2.js.map