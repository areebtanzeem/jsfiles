(window.webpackJsonp = window.webpackJsonp || []).push([
    [1208], {
        2209: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return l
            })), n.d(t, "b", (function() {
                return r
            }));
            var a = n(6),
                l = {
                    lineworks: {
                        alpha: "local-alpha-admin.worksmobile.com",
                        stage: "local-stage-admin.worksmobile.com",
                        real: "local-admin.worksmobile.com"
                    },
                    works: {
                        alpha: "local-alpha-works-admin.navercorp.com",
                        stage: "local-stage-works-admin.navercorp.com",
                        cb: "local-cb-works-admin.navercorp.com",
                        real: "local-works-admin.navercorp.com"
                    },
                    publicworks: {
                        alpha: "local-alpha-admin.gov-naverworks.com",
                        stage: "local-stage-admin.gov-naverworks.com",
                        real: "local-admin.gov-naverworks.com"
                    }
                };

            function r() {
                var e, t = window.location.hostname;
                if ("localhost" === t) return !0;
                var n = a.e ? "publicworks" : a.a.TARGET,
                    r = a.a.PHASE;
                return !((null === (e = l[n]) || void 0 === e ? void 0 : e[r]) !== t)
            }
        },
        2210: function(e, t, n) {
            "use strict";
            (function(e) {
                var a = n(0),
                    l = n.n(a);
                t.a = function(t) {
                    var n, a, r, o, c, u, i, s, m, f = t.isNewVersion,
                        d = void 0 !== f && f;
                    return null === (n = e.env.GITHUB_RUN_ID) || void 0 === n || n ? l.a.createElement("ul", null, l.a.createElement("li", null, "Build at", " ", l.a.createElement("strong", {
                        className: d ? "updated" : ""
                    }, null !== (a = e.env.RUN_TIMESTAMP) && void 0 !== a ? a : "2025-08-07 19:48:37 KST")), l.a.createElement("li", null, "Author name:", " ", null !== (r = e.env.GIT_COMMITTER_NAME) && void 0 !== r ? r : e.env.SW_GIT_COMMITTER_NAME), l.a.createElement("li", null, "Author e-mail:", " ", null !== (o = e.env.GIT_COMMITTER_EMAIL) && void 0 !== o ? o : e.env.SW_GIT_COMMITTER_EMAIL), l.a.createElement("li", null, "Commit message:", " ", l.a.createElement("strong", {
                        className: d ? "updated" : ""
                    }, null !== (c = e.env.GIT_COMMIT_MESSAGE) && void 0 !== c ? c : e.env.SW_GIT_COMMIT_MESSAGE)), l.a.createElement("li", null, "Branch name: ", null !== (u = e.env.GITHUB_REF) && void 0 !== u ? u : "origin/v25.7=v4.3"), l.a.createElement("li", null, "Commit hash: ", null !== (i = e.env.GITHUB_SHA) && void 0 !== i ? i : "417554a19bc41a00220e3f5dbb0862056a77c2c8"), l.a.createElement("li", null, "Build ID: ", null !== (s = e.env.GITHUB_RUN_ID) && void 0 !== s ? s : "14352"), l.a.createElement("li", null, "Workflow name: ", null !== (m = e.env.GITHUB_WORKFLOW) && void 0 !== m ? m : "admin-web"), l.a.createElement("li", null, "Build type: ", "production")) : l.a.createElement("ul", null, l.a.createElement("li", null, "Local Build"), l.a.createElement("li", null, "NODE_ENV=", "production"))
                }
            }).call(this, n(224))
        },
        2328: function(e, t, n) {},
        2329: function(e, t, n) {
            "use strict";
            var a = n(0),
                l = n.n(a);
            t.a = function(e) {
                var t = e.value,
                    n = e.onChange,
                    r = e.containerRef,
                    o = Object(a.useRef)(null);
                return Object(a.useEffect)((function() {
                    var e = o.current;
                    if (e && (null == r ? void 0 : r.current)) {
                        var t = r.current.scrollTop;
                        e.style.height = "0px", e.style.height = "".concat(e.scrollHeight, "px"), r.current.scrollTo(0, t)
                    }
                }), [t]), l.a.createElement("textarea", {
                    ref: o,
                    value: t,
                    onChange: n,
                    spellCheck: !1
                })
            }
        },
        2642: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return a.a
            })), n.d(t, "b", (function() {
                return f
            })), n.d(t, "c", (function() {
                return p
            }));
            var a = n(2210),
                l = n(0),
                r = n.n(l),
                o = n(21),
                c = n.n(o),
                u = n(12),
                i = n.n(u),
                s = n(6),
                m = n(2209);

            function f(e) {
                var t = e.isWrongHostname,
                    n = void 0 !== t && t,
                    a = s.e ? "publicworks" : s.a.TARGET,
                    l = s.a.PHASE;
                return r.a.createElement("ul", {
                    className: "env"
                }, n && r.a.createElement("p", {
                    className: "alert"
                }, r.a.createElement("h3", null, "[ WARNING ]"), "Environment variable and hostname do not match. Solve it in two ways below.", r.a.createElement("ul", null, r.a.createElement("li", null, "1. Check the ", r.a.createElement("code", null, "/.env"), " file is set up correctly."), r.a.createElement("li", null, "2. Change the hostname to", " ", r.a.createElement("a", {
                    onClick: function(e) {
                        e.preventDefault(), window.location.hostname = m.a[a][l]
                    }
                }, m.a[a][l])))), r.a.createElement("li", null, "TARGET=", r.a.createElement("strong", {
                    className: c()("target", a)
                }, a)), r.a.createElement("li", null, "PHASE=", r.a.createElement("strong", {
                    className: c()("phase", l)
                }, l)), r.a.createElement("li", null, "DOMAIN=", s.a.DOMAIN), r.a.createElement("li", null, "ADMIN_URL=", s.a.ADMIN_URL), r.a.createElement("li", null, "AUTH_URL=", s.a.AUTH_URL), r.a.createElement("li", null, "SERVICE_STATUS_URL=", s.a.SERVICE_STATUS_URL), r.a.createElement("li", null, "..."))
            }
            f.propTypes = {
                isWrongHostname: i.a.bool
            };
            var d = n(10);

            function v(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, l, r, o, c = [],
                            u = !0,
                            i = !1;
                        try {
                            if (r = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); u = !0);
                        } catch (e) {
                            i = !0, l = e
                        } finally {
                            try {
                                if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (i) throw l
                            }
                        }
                        return c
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
            var E = [{
                name: "Korean",
                code: "ko_KR"
            }, {
                name: "English",
                code: "en_US"
            }, {
                name: "Japanese",
                code: "ja_JP"
            }, {
                name: "Chinese(CHN)",
                code: "zh_CN"
            }, {
                name: "Chinese(TWN)",
                code: "zh_TW"
            }, {
                name: "No Language - check i18n Key!",
                code: "cimode"
            }];

            function p() {
                var e = v(Object(l.useState)(), 2),
                    t = e[0],
                    n = e[1];
                return Object(l.useEffect)((function() {
                    n(d.a.language), d.a.on("languageChanged", (function(e) {
                        window.document.documentElement.setAttribute("lang", e), n(e)
                    }))
                }), []), r.a.createElement("ul", {
                    className: "language_setting"
                }, r.a.createElement("li", null, r.a.createElement("h2", null, "Select a language"), "This is a temporary change for i18n testing."), r.a.createElement("ul", {
                    className: "languages"
                }, E.map((function(e) {
                    var n, a = e.name,
                        l = e.code;
                    return r.a.createElement("li", {
                        key: l
                    }, r.a.createElement("span", {
                        className: "radio_cover"
                    }, r.a.createElement("input", {
                        type: "radio",
                        id: "devtool_langauge_".concat(l),
                        className: "lw_radio",
                        name: "devToolLanguage",
                        checked: t === l,
                        onChange: (n = l, function() {
                            d.a.changeLanguage(n)
                        })
                    }), r.a.createElement("label", {
                        htmlFor: "devtool_langauge_".concat(l)
                    }, a)))
                }))))
            }
        },
        2673: function(e, t, n) {
            "use strict";
            n.r(t),
                function(e) {
                    var a = n(0),
                        l = n.n(a),
                        r = n(21),
                        o = n.n(r),
                        c = (n(2328), n(2329)),
                        u = n(2209),
                        i = n(2642);

                    function s(e, t) {
                        return function(e) {
                            if (Array.isArray(e)) return e
                        }(e) || function(e, t) {
                            var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                            if (null != n) {
                                var a, l, r, o, c = [],
                                    u = !0,
                                    i = !1;
                                try {
                                    if (r = (n = n.call(e)).next, 0 === t) {
                                        if (Object(n) !== n) return;
                                        u = !1
                                    } else
                                        for (; !(u = (a = r.call(n)).done) && (c.push(a.value), c.length !== t); u = !0);
                                } catch (e) {
                                    i = !0, l = e
                                } finally {
                                    try {
                                        if (!u && null != n.return && (o = n.return(), Object(o) !== o)) return
                                    } finally {
                                        if (i) throw l
                                    }
                                }
                                return c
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
                        for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                        return a
                    }
                    t.default = function() {
                        var t = s(Object(a.useState)(!1), 2),
                            n = t[0],
                            r = t[1],
                            m = s(Object(a.useState)(0), 2),
                            f = m[0],
                            d = m[1],
                            v = s(Object(a.useState)([]), 2),
                            b = v[0],
                            E = v[1],
                            p = s(Object(a.useState)(!1), 2),
                            g = p[0],
                            h = p[1],
                            y = s(Object(a.useState)(!1), 2),
                            T = y[0],
                            _ = y[1],
                            N = s(Object(a.useState)({}), 2)[1],
                            S = window.devTool.resources;
                        Object(a.useEffect)((function() {
                            f >= S.length && d(S.length - 1), window.devTool.update = function() {
                                return N({})
                            }, E(S.map((function(e) {
                                var t = e.id,
                                    n = e.label,
                                    a = e.value,
                                    l = JSON.stringify(a, null, 2);
                                return {
                                    id: t,
                                    label: n,
                                    value: l,
                                    last: l
                                }
                            })))
                        }), [S]), Object(a.useEffect)((function() {
                            try {
                                b.forEach((function(e) {
                                    var t = e.value;
                                    return JSON.parse(t)
                                })), h(!0)
                            } catch (e) {
                                h(!1)
                            }
                        }), [b]), Object(a.useEffect)((function() {
                            _(b.some((function(e) {
                                return e.value !== e.last
                            })))
                        }), [b]);
                        var A = s(Object(a.useState)("NONE"), 2),
                            O = A[0],
                            w = A[1],
                            I = s(Object(a.useState)({
                                top: "7px",
                                left: "400px"
                            }), 2),
                            R = I[0],
                            j = I[1],
                            k = function() {
                                "DRAGGING" !== O && r((function(e) {
                                    return !e
                                })), w("NONE"), J(void 0)
                            },
                            C = function(e) {
                                var t = e.clientX,
                                    n = e.clientY;
                                w("DRAGGING"), j({
                                    top: "".concat(n - 25, "px"),
                                    left: "".concat(t - 18, "px")
                                })
                            };
                        Object(a.useEffect)((function() {
                            if ("NONE" !== O) return document.body.addEventListener("mouseup", k), document.body.addEventListener("mousemove", C),
                                function() {
                                    document.body.removeEventListener("mouseup", k), document.body.removeEventListener("mousemove", C)
                                }
                        }), [O]);
                        var G, M = Object(a.useRef)(null),
                            U = s(Object(a.useState)(!1), 2),
                            H = U[0],
                            D = U[1],
                            B = s(Object(a.useState)(!1), 2),
                            L = B[0],
                            W = B[1],
                            x = s(Object(a.useState)(), 2),
                            P = x[0],
                            J = x[1];
                        return Object(a.useEffect)((function() {
                            var t, n, a, l, r;
                            if (null === (t = e.env.GITHUB_RUN_ID) || void 0 === t || t) {
                                var o = localStorage.getItem("GITHUB_SHA");
                                e.env.GITHUB_SHA === o && "417554a19bc41a00220e3f5dbb0862056a77c2c8" === o || (window.console.log("new commit - ".concat(null !== (n = e.env.GITHUB_SHA) && void 0 !== n ? n : "417554a19bc41a00220e3f5dbb0862056a77c2c8", "\nbuild at ").concat(null !== (a = e.env.RUN_TIMESTAMP) && void 0 !== a ? a : "2025-08-07 19:48:37 KST")), D(!0), J("UPDATED"), d(-1), localStorage.setItem("GITHUB_SHA", null !== (r = null !== (l = e.env.GITHUB_SHA) && void 0 !== l ? l : "417554a19bc41a00220e3f5dbb0862056a77c2c8") && void 0 !== r ? r : ""))
                            } else Object(u.b)() || (J("WRONG_HOSTNAME"), W(!0), d(-2))
                        }), []), l.a.createElement("div", {
                            className: "dev-tool",
                            style: R
                        }, l.a.createElement("button", {
                            type: "button",
                            className: o()("opener", "UPDATED" === P ? "updated" : "WRONG_HOSTNAME" === P ? "alert" : "normal"),
                            onMouseDown: function() {
                                return w("READY")
                            }
                        }, "DEV"), n && l.a.createElement("div", {
                            className: "layer"
                        }, l.a.createElement("div", {
                            className: "tab_box"
                        }, b.map((function(e, t) {
                            var n = e.label;
                            return l.a.createElement("button", {
                                type: "button",
                                key: t,
                                className: o()("tab", {
                                    selected: t === f
                                }),
                                onClick: function() {
                                    return d(t)
                                }
                            }, n)
                        })), l.a.createElement("button", {
                            type: "button",
                            className: o()("tab", {
                                selected: -1 === f
                            }),
                            onClick: function() {
                                return d(-1)
                            }
                        }, "Build Info"), l.a.createElement("button", {
                            type: "button",
                            className: o()("tab", {
                                selected: -2 === f
                            }),
                            onClick: function() {
                                return d(-2)
                            }
                        }, "Env."), l.a.createElement("button", {
                            type: "button",
                            className: o()("tab", {
                                selected: -3 === f
                            }),
                            onClick: function() {
                                return d(-3)
                            }
                        }, "language")), l.a.createElement("div", {
                            className: "panel",
                            ref: M
                        }, f >= 0 ? l.a.createElement(c.a, {
                            value: b[f].value,
                            onChange: (G = b[f].id, function(e) {
                                var t = e.currentTarget;
                                E((function(e) {
                                    return e.map((function(e) {
                                        return e.id !== G ? e : Object.assign(Object.assign({}, e), {
                                            value: t.value
                                        })
                                    }))
                                }))
                            }),
                            containerRef: M
                        }) : -1 === f ? l.a.createElement(i.a, {
                            isNewVersion: H
                        }) : -2 === f ? l.a.createElement(i.b, {
                            isWrongHostname: L
                        }) : -3 === f ? l.a.createElement(i.c, null) : null), l.a.createElement("div", {
                            className: "btn_box"
                        }, l.a.createElement("button", {
                            type: "button",
                            className: "btn_cancel",
                            onClick: function() {
                                return r(!1)
                            }
                        }, "Close"), l.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_alert",
                            onClick: function() {
                                E((function(e) {
                                    return e.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            value: e.last
                                        })
                                    }))
                                }))
                            },
                            disabled: !T
                        }, "Reset"), l.a.createElement("button", {
                            type: "button",
                            className: "btn_save",
                            onClick: function() {
                                S.forEach((function(e) {
                                    return (0, e.onReload)()
                                })), N({})
                            }
                        }, "Reload"), l.a.createElement("button", {
                            type: "button",
                            className: "btn_save",
                            onClick: function() {
                                S.forEach((function(e, t) {
                                    (0, e.onApply)(JSON.parse(b[t].value))
                                })), N({})
                            },
                            disabled: !g || !T
                        }, "Apply"))))
                    }
                }.call(this, n(224))
        }
    }
]);
//# sourceMappingURL=1208.fa93674be5e20c740d8a.js.map