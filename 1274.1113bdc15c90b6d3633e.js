(window.webpackJsonp = window.webpackJsonp || []).push([
    [1274], {
        1961: function(t, e, n) {
            "use strict";
            n.d(e, "a", (function() {
                return h
            }));
            var r = n(85),
                o = n.n(r),
                i = n(42);

            function a(t) {
                return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function u(t, e) {
                if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
            }

            function c(t, e) {
                for (var n = 0; n < e.length; n++) {
                    var r = e[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, f(r.key), r)
                }
            }

            function f(t) {
                var e = function(t, e) {
                    if ("object" != a(t) || !t) return t;
                    var n = t[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(t, e || "default");
                        if ("object" != a(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === e ? String : Number)(t)
                }(t, "string");
                return "symbol" == a(e) ? e : e + ""
            }

            function s(t, e) {
                return (s = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
                    return t.__proto__ = e, t
                })(t, e)
            }

            function p(t) {
                var e = function() {
                    try {
                        var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (t) {}
                    return function() {
                        return !!t
                    }()
                }();
                return function() {
                    var n, r = y(t);
                    if (e) {
                        var o = y(this).constructor;
                        n = Reflect.construct(r, arguments, o)
                    } else n = r.apply(this, arguments);
                    return l(this, n)
                }
            }

            function l(t, e) {
                if (e && ("object" == a(e) || "function" == typeof e)) return e;
                if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
                return function(t) {
                    if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return t
                }(t)
            }

            function y(t) {
                return (y = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
                    return t.__proto__ || Object.getPrototypeOf(t)
                })(t)
            }
            var b = function(t, e, n, r) {
                    return new(n || (n = Promise))((function(o, i) {
                        function a(t) {
                            try {
                                c(r.next(t))
                            } catch (t) {
                                i(t)
                            }
                        }

                        function u(t) {
                            try {
                                c(r.throw(t))
                            } catch (t) {
                                i(t)
                            }
                        }

                        function c(t) {
                            var e;
                            t.done ? o(t.value) : (e = t.value, e instanceof n ? e : new n((function(t) {
                                t(e)
                            }))).then(a, u)
                        }
                        c((r = r.apply(t, e || [])).next())
                    }))
                },
                v = function(t, e) {
                    var n = {};
                    for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
                    if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
                        var o = 0;
                        for (r = Object.getOwnPropertySymbols(t); o < r.length; o++) e.indexOf(r[o]) < 0 && Object.prototype.propertyIsEnumerable.call(t, r[o]) && (n[r[o]] = t[r[o]])
                    }
                    return n
                },
                m = function(t) {
                    ! function(t, e) {
                        if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
                        t.prototype = Object.create(e && e.prototype, {
                            constructor: {
                                value: t,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(t, "prototype", {
                            writable: !1
                        }), e && s(t, e)
                    }(a, t);
                    var e, n, r, i = p(a);

                    function a() {
                        return u(this, a), i.apply(this, arguments)
                    }
                    return e = a, (n = [{
                        key: "fetchFormList",
                        value: function(t) {
                            return b(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, this.get("/v2/managerapi/forms", {
                                                params: Object.assign(Object.assign({}, t), {
                                                    excludeNotProgressed: !1
                                                }),
                                                paramsSerializer: function(t) {
                                                    return o.a.stringify(t)
                                                }
                                            });
                                        case 2:
                                            return n = e.sent, r = n.data, e.abrupt("return", r);
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, this)
                            })))
                        }
                    }, {
                        key: "delegateForm",
                        value: function(t) {
                            return this.post("/v2/managerapi/entrust", t)
                        }
                    }, {
                        key: "getDelegationHistory",
                        value: function(t) {
                            return this.get("/v2/managerapi/entrust/history", {
                                params: t
                            }).then((function(t) {
                                return t.data
                            }))
                        }
                    }, {
                        key: "searchContact",
                        value: function(t) {
                            var e = t.query,
                                n = v(t, ["query"]);
                            return this.get("/v2/managerapi/contact/search?query=".concat(encodeURIComponent(e)), {
                                params: n
                            }).then((function(t) {
                                return t.data
                            }))
                        }
                    }, {
                        key: "createTemplate",
                        value: function() {
                            return this.post("/v2/managerapi/template")
                        }
                    }]) && c(e.prototype, n), r && c(e, r), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), a
                }(i.a);
            m.servicePath = "/form";
            var h, d = m;
            ! function(t) {
                t.NONE = "none", t.PARENT = "parent", t.CHILD = "child"
            }(h || (h = {}));
            var w = new d;
            e.b = w
        },
        2346: function(t, e, n) {
            "use strict";
            n.r(e), n.d(e, "default", (function() {
                return u
            }));
            var r = n(0),
                o = n.n(r),
                i = n(1961),
                a = n(6);

            function u() {
                return Object(r.useEffect)((function() {
                    i.b.createTemplate().then((function(t) {
                        var e = t.data.formId;
                        window.location.href = "".concat(a.a.FORM_URL, "/admin/templates/").concat(e, "/new")
                    }))
                }), []), o.a.createElement(o.a.Fragment, null)
            }
        }
    }
]);
//# sourceMappingURL=1274.1113bdc15c90b6d3633e.js.map