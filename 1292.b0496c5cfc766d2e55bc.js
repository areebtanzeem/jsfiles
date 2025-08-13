(window.webpackJsonp = window.webpackJsonp || []).push([
    [1292], {
        2105: function(e, t, r) {
            ! function(e, t) {
                "use strict";

                function r(e) {
                    if (e && e.__esModule) return e;
                    var t = Object.create(null);
                    return e && Object.keys(e).forEach((function(r) {
                        if ("default" !== r) {
                            var n = Object.getOwnPropertyDescriptor(e, r);
                            Object.defineProperty(t, r, n.get ? n : {
                                enumerable: !0,
                                get: function() {
                                    return e[r]
                                }
                            })
                        }
                    })), t.default = e, Object.freeze(t)
                }
                var n = r(t);

                function a(e, t) {
                    return (a = Object.setPrototypeOf || function(e, t) {
                        return e.__proto__ = t, e
                    })(e, t)
                }
                var l = {
                        error: null
                    },
                    o = function(e) {
                        var t, r;

                        function o() {
                            for (var t, r = arguments.length, n = new Array(r), a = 0; a < r; a++) n[a] = arguments[a];
                            return (t = e.call.apply(e, [this].concat(n)) || this).state = l, t.updatedWithError = !1, t.resetErrorBoundary = function() {
                                for (var e, r = arguments.length, n = new Array(r), a = 0; a < r; a++) n[a] = arguments[a];
                                null == t.props.onReset || (e = t.props).onReset.apply(e, n), t.reset()
                            }, t
                        }
                        r = e, (t = o).prototype = Object.create(r.prototype), t.prototype.constructor = t, a(t, r), o.getDerivedStateFromError = function(e) {
                            return {
                                error: e
                            }
                        };
                        var u = o.prototype;
                        return u.reset = function() {
                            this.updatedWithError = !1, this.setState(l)
                        }, u.componentDidCatch = function(e, t) {
                            var r, n;
                            null == (r = (n = this.props).onError) || r.call(n, e, t)
                        }, u.componentDidMount = function() {
                            null !== this.state.error && (this.updatedWithError = !0)
                        }, u.componentDidUpdate = function(e) {
                            var t, r, n, a, l = this.state.error,
                                o = this.props.resetKeys;
                            null === l || this.updatedWithError ? null !== l && (void 0 === (n = e.resetKeys) && (n = []), void 0 === (a = o) && (a = []), n.length !== a.length || n.some((function(e, t) {
                                return !Object.is(e, a[t])
                            }))) && (null == (t = (r = this.props).onResetKeysChange) || t.call(r, e.resetKeys, o), this.reset()) : this.updatedWithError = !0
                        }, u.render = function() {
                            var e = this.state.error,
                                t = this.props,
                                r = t.fallbackRender,
                                a = t.FallbackComponent,
                                l = t.fallback;
                            if (null !== e) {
                                var o = {
                                    error: e,
                                    resetErrorBoundary: this.resetErrorBoundary
                                };
                                if (n.isValidElement(l)) return l;
                                if ("function" == typeof r) return r(o);
                                if (a) return n.createElement(a, o);
                                throw new Error("react-error-boundary requires either a fallback, fallbackRender, or FallbackComponent prop")
                            }
                            return this.props.children
                        }, o
                    }(n.Component);
                e.ErrorBoundary = o, e.useErrorHandler = function(e) {
                    var t = n.useState(null),
                        r = t[0],
                        a = t[1];
                    if (null != e) throw e;
                    if (null != r) throw r;
                    return a
                }, e.withErrorBoundary = function(e, t) {
                    var r = function(r) {
                            return n.createElement(o, t, n.createElement(e, r))
                        },
                        a = e.displayName || e.name || "Unknown";
                    return r.displayName = "withErrorBoundary(" + a + ")", r
                }, Object.defineProperty(e, "__esModule", {
                    value: !0
                })
            }(t, r(0))
        },
        2671: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, "default", (function() {
                return y
            }));
            var n = r(0),
                a = r.n(n),
                l = r(2105),
                o = r(31),
                u = r(1696),
                c = r(2189),
                i = r(15),
                p = r(1711),
                s = r(108),
                d = a.a.lazy((function() {
                    return Promise.all([r.e(11), r.e(1262)]).then(r.bind(null, 2650))
                })),
                f = a.a.lazy((function() {
                    return r.e(1339).then(r.bind(null, 2343))
                })),
                h = a.a.lazy((function() {
                    return r.e(1338).then(r.bind(null, 2344))
                })),
                m = a.a.lazy((function() {
                    return r.e(1271).then(r.bind(null, 2345))
                })),
                E = a.a.lazy((function() {
                    return r.e(1248).then(r.bind(null, 2651))
                })),
                b = a.a.lazy((function() {
                    return r.e(1274).then(r.bind(null, 2346))
                }));

            function y() {
                return a.a.createElement(o.e, null, a.a.createElement(l.ErrorBoundary, {
                    FallbackComponent: s.a
                }, a.a.createElement(n.Suspense, {
                    fallback: null
                }, a.a.createElement(o.c, {
                    path: "/public/manager-delegate"
                }, a.a.createElement(i.b, null, a.a.createElement(i.a, null, a.a.createElement(i.c, null, a.a.createElement(c.a, null), a.a.createElement(p.b, null, a.a.createElement(u.a, null, a.a.createElement(d, null))))))), a.a.createElement(o.c, {
                    path: "/public/withdraw-completed"
                }, a.a.createElement(f, null)), a.a.createElement(o.c, {
                    path: "/public/upgrade-completed"
                }, a.a.createElement(h, null)), a.a.createElement(o.c, {
                    path: "/public/sending-formdata"
                }, a.a.createElement(m, null)), a.a.createElement(o.c, {
                    path: "/public/download"
                }, a.a.createElement(E, null)), a.a.createElement(o.c, {
                    path: "/public/form-template/new"
                }, a.a.createElement(b, null)))))
            }
        }
    }
]);
//# sourceMappingURL=1292.b0496c5cfc766d2e55bc.js.map