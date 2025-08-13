(window.webpackJsonp = window.webpackJsonp || []).push([
    [1338], {
        2344: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, "default", (function() {
                return d
            }));
            var n = r(0),
                a = r.n(n),
                l = r(21),
                o = r.n(l),
                c = r(139),
                i = r(1692),
                u = r(6),
                m = r(25),
                s = r(1735);

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, a, l, o, c = [],
                            i = !0,
                            u = !1;
                        try {
                            if (l = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (n = l.call(r)).done) && (c.push(n.value), c.length !== t); i = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!i && null != r.return && (o = r.return(), Object(o) !== o)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return c
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? p(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function d() {
                var e = Object(c.a)().t,
                    t = f(Object(s.b)(), 1)[0];
                return a.a.createElement("div", {
                    className: o()("ly_wrap dimmed", m.a)
                }, a.a.createElement("div", {
                    className: "ly_common ly_upgraded"
                }, a.a.createElement("h3", {
                    className: "tit"
                }, t.trial ? a.a.createElement(i.a, {
                    i18nKey: "pay.upgrade.trialtopaid.alert.complete",
                    components: [a.a.createElement("br", {
                        key: "0"
                    })]
                }) : e("pay.upgrade.freetopaid.alert.complete_lt")), t.trial ? a.a.createElement("span", {
                    className: "img_paid"
                }) : a.a.createElement("span", {
                    className: "img_upgrade"
                }), a.a.createElement("div", {
                    className: "btn_box"
                }, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_point",
                    onClick: function() {
                        window.location.href = "".concat(u.a.ADMIN_URL)
                    }
                }, e("common.confirm")))))
            }
        }
    }
]);
//# sourceMappingURL=1338.c0aca471d69228bf4395.js.map