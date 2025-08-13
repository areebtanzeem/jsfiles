(window.webpackJsonp = window.webpackJsonp || []).push([
    [35], {
        2281: function(t, e, n) {
            "use strict";
            /*! *****************************************************************************
            Copyright (c) Microsoft Corporation.

            Permission to use, copy, modify, and/or distribute this software for any
            purpose with or without fee is hereby granted.

            THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
            REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
            AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
            INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
            LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
            OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
            PERFORMANCE OF THIS SOFTWARE.
            ***************************************************************************** */
            function i(t) {
                return void 0 === t
            }
            var r = function() {
                    function t() {
                        this.options = {}, this._eventHandler = {}
                    }
                    var e = t.prototype;
                    return e.trigger = function(t) {
                        for (var e = this, n = [], i = 1; i < arguments.length; i++) n[i - 1] = arguments[i];
                        var r = this._eventHandler[t] || [],
                            o = r.length > 0;
                        if (!o) return !0;
                        var s = n[0] || {},
                            a = n.slice(1);
                        r = r.concat();
                        var u = !1;
                        s.eventType = t, s.stop = function() {
                            u = !0
                        }, s.currentTarget = this;
                        var l = [s];
                        return a.length >= 1 && (l = l.concat(a)), r.forEach((function(t) {
                            t.apply(e, l)
                        })), !u
                    }, e.once = function(t, e) {
                        var n = this;
                        if ("object" == typeof t && i(e)) {
                            var r = t;
                            for (var o in r) this.once(o, r[o]);
                            return this
                        }
                        if ("string" == typeof t && "function" == typeof e) {
                            var s = function() {
                                for (var i = [], r = 0; r < arguments.length; r++) i[r] = arguments[r];
                                e.apply(n, i), n.off(t, s)
                            };
                            this.on(t, s)
                        }
                        return this
                    }, e.hasOn = function(t) {
                        return !!this._eventHandler[t]
                    }, e.on = function(t, e) {
                        if ("object" == typeof t && i(e)) {
                            var n = t;
                            for (var r in n) this.on(r, n[r]);
                            return this
                        }
                        if ("string" == typeof t && "function" == typeof e) {
                            var o = this._eventHandler[t];
                            i(o) && (this._eventHandler[t] = [], o = this._eventHandler[t]), o.push(e)
                        }
                        return this
                    }, e.off = function(t, e) {
                        var n, r;
                        if (i(t)) return this._eventHandler = {}, this;
                        if (i(e)) {
                            if ("string" == typeof t) return delete this._eventHandler[t], this;
                            var o = t;
                            for (var s in o) this.off(s, o[s]);
                            return this
                        }
                        var a = this._eventHandler[t];
                        if (a) {
                            var u = 0;
                            try {
                                for (var l = function(t) {
                                        var e = "function" == typeof Symbol && Symbol.iterator,
                                            n = e && t[e],
                                            i = 0;
                                        if (n) return n.call(t);
                                        if (t && "number" == typeof t.length) return {
                                            next: function() {
                                                return t && i >= t.length && (t = void 0), {
                                                    value: t && t[i++],
                                                    done: !t
                                                }
                                            }
                                        };
                                        throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.")
                                    }(a), h = l.next(); !h.done; h = l.next()) {
                                    if (h.value === e) {
                                        a.splice(u, 1);
                                        break
                                    }
                                    u++
                                }
                            } catch (t) {
                                n = {
                                    error: t
                                }
                            } finally {
                                try {
                                    h && !h.done && (r = l.return) && r.call(l)
                                } finally {
                                    if (n) throw n.error
                                }
                            }
                        }
                        return this
                    }, t.VERSION = "2.2.2", t
                }(),
                o = function(t, e) {
                    return (o = Object.setPrototypeOf || {
                            __proto__: []
                        }
                        instanceof Array && function(t, e) {
                            t.__proto__ = e
                        } || function(t, e) {
                            for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n])
                        })(t, e)
                };

            function s(t, e) {
                function n() {
                    this.constructor = t
                }
                o(t, e), t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype, new n)
            }
            var a = function() {
                return (a = Object.assign || function(t) {
                    for (var e, n = 1, i = arguments.length; n < i; n++)
                        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                    return t
                }).apply(this, arguments)
            };
            var u = "undefined" != typeof window,
                l = u ? window.navigator.userAgent : "",
                h = !!u && !!("getComputedStyle" in window),
                c = /MSIE|Trident|Windows Phone|Edge/.test(l),
                f = !!u && !!("addEventListener" in document);

            function p(t, e) {
                return t.getAttribute(e) || ""
            }

            function d(t) {
                return [].slice.call(t)
            }

            function v(t) {
                return "loading" in t && "lazy" === t.getAttribute("loading")
            }

            function g(t, e, n) {
                f ? t.addEventListener(e, n, !1) : t.attachEvent ? t.attachEvent("on" + e, n) : t["on" + e] = n
            }

            function m(t, e, n) {
                t.removeEventListener ? t.removeEventListener(e, n, !1) : t.detachEvent ? t.detachEvent("on" + e, n) : t["on" + e] = null
            }

            function P(t, e) {
                var n = t["client" + e] || t["offset" + e];
                return parseFloat(n || function(t) {
                    return (h ? window.getComputedStyle(t) : t.currentStyle) || {}
                }(t)[e.toLowerCase()]) || 0
            }

            function y(t, e, n) {
                var i = d(t.querySelectorAll(function() {
                    for (var t = 0, e = 0, n = arguments.length; e < n; e++) t += arguments[e].length;
                    var i = Array(t),
                        r = 0;
                    for (e = 0; e < n; e++)
                        for (var o = arguments[e], s = 0, a = o.length; s < a; s++, r++) i[r] = o[s];
                    return i
                }(["[" + n + "skip] [" + n + "width]"], e.map((function(t) {
                    return ["[" + n + "skip] " + t, t + "[" + n + "skip]", "[" + n + "width] " + t].join(", ")
                }))).join(", ")));
                return d(t.querySelectorAll("[" + n + "width], " + e.join(", "))).filter((function(t) {
                    return -1 === i.indexOf(t)
                }))
            }
            var E = [];

            function x(t, e) {
                !E.length && g(window, "resize", b), t.__PREFIX__ = e, E.push(t), C(t)
            }

            function C(t, e) {
                void 0 === e && (e = "data-");
                var n = t.__PREFIX__ || e,
                    i = parseInt(p(t, n + "width"), 10) || 0,
                    r = parseInt(p(t, n + "height"), 10) || 0;
                if ("height" === p(t, n + "fixed")) {
                    var o = P(t, "Height") || r;
                    t.style.width = i / r * o + "px"
                } else {
                    o = function(t) {
                        return P(t, "Width")
                    }(t) || i;
                    t.style.height = r / i * o + "px"
                }
            }

            function b() {
                E.forEach((function(t) {
                    C(t)
                }))
            }
            var w = function(t) {
                    function e(e, n) {
                        void 0 === n && (n = {});
                        var i = t.call(this) || this;
                        i.isReady = !1, i.isPreReady = !1, i.hasDataSize = !1, i.hasLoading = !1, i.isSkip = !1, i.onCheck = function(t) {
                            i.clear(), t && "error" === t.type && i.onError(i.element);
                            var e = !i.hasDataSize && !i.hasLoading;
                            i.onReady(e)
                        }, i.options = a({
                            prefix: "data-"
                        }, n), i.element = e;
                        var r = i.options.prefix;
                        return i.hasDataSize = function(t, e) {
                            return void 0 === e && (e = "data-"), !!t.getAttribute(e + "width")
                        }(e, r), i.isSkip = function(t, e) {
                            return void 0 === e && (e = "data-"), !!t.getAttribute(e + "skip")
                        }(e, r), i.hasLoading = v(e), i
                    }
                    s(e, t);
                    var n = e.prototype;
                    return n.check = function() {
                        return this.isSkip || !this.checkElement() ? (this.onAlreadyReady(!0), !1) : (this.hasDataSize && x(this.element, this.options.prefix), (this.hasDataSize || this.hasLoading) && this.onAlreadyPreReady(), !0)
                    }, n.addEvents = function() {
                        var t = this,
                            e = this.element;
                        this.constructor.EVENTS.forEach((function(n) {
                            g(e, n, t.onCheck)
                        }))
                    }, n.clear = function() {
                        var t = this,
                            e = this.element;
                        this.constructor.EVENTS.forEach((function(n) {
                            m(e, n, t.onCheck)
                        })), this.removeAutoSizer()
                    }, n.destroy = function() {
                        this.clear(), this.off()
                    }, n.removeAutoSizer = function() {
                        if (this.hasDataSize) {
                            var t = this.options.prefix;
                            ! function(t, e) {
                                var n = E.indexOf(t);
                                if (!(n < 0)) {
                                    var i = p(t, e + "fixed");
                                    delete t.__PREFIX__, t.style["height" === i ? "width" : "height"] = "", E.splice(n, 1), !E.length && m(window, "resize", b)
                                }
                            }(this.element, t)
                        }
                    }, n.onError = function(t) {
                        this.trigger("error", {
                            element: this.element,
                            target: t
                        })
                    }, n.onPreReady = function() {
                        this.isPreReady || (this.isPreReady = !0, this.trigger("preReady", {
                            element: this.element,
                            hasLoading: this.hasLoading,
                            isSkip: this.isSkip
                        }))
                    }, n.onReady = function(t) {
                        this.isReady || ((t = !this.isPreReady && t) && (this.isPreReady = !0), this.removeAutoSizer(), this.isReady = !0, this.trigger("ready", {
                            element: this.element,
                            withPreReady: t,
                            hasLoading: this.hasLoading,
                            isSkip: this.isSkip
                        }))
                    }, n.onAlreadyError = function(t) {
                        var e = this;
                        setTimeout((function() {
                            e.onError(t)
                        }))
                    }, n.onAlreadyPreReady = function() {
                        var t = this;
                        setTimeout((function() {
                            t.onPreReady()
                        }))
                    }, n.onAlreadyReady = function(t) {
                        var e = this;
                        setTimeout((function() {
                            e.onReady(t)
                        }))
                    }, e.EVENTS = [], e
                }(r),
                T = function(t) {
                    function e() {
                        return null !== t && t.apply(this, arguments) || this
                    }
                    s(e, t);
                    var n = e.prototype;
                    return n.setHasLoading = function(t) {
                        this.hasLoading = t
                    }, n.check = function() {
                        return this.isSkip ? (this.onAlreadyReady(!0), !1) : (this.hasDataSize ? (x(this.element, this.options.prefix), this.onAlreadyPreReady()) : this.trigger("requestChildren"), !0)
                    }, n.checkElement = function() {
                        return !0
                    }, n.destroy = function() {
                        this.clear(), this.trigger("requestDestroy"), this.off()
                    }, n.onAlreadyPreReady = function() {
                        t.prototype.onAlreadyPreReady.call(this), this.trigger("reqeustReadyChildren")
                    }, e.EVENTS = [], e
                }(w),
                S = function(t) {
                    function e(e) {
                        void 0 === e && (e = {});
                        var n = t.call(this) || this;
                        return n.readyCount = 0, n.preReadyCount = 0, n.totalCount = 0, n.totalErrorCount = 0, n.isPreReadyOver = !0, n.elementInfos = [], n.options = a({
                            loaders: {},
                            prefix: "data-"
                        }, e), n
                    }
                    s(e, t);
                    var n = e.prototype;
                    return n.check = function(t) {
                        var e = this,
                            n = this.options.prefix;
                        this.clear(), this.elementInfos = d(t).map((function(t, i) {
                            var r = e.getLoader(t, {
                                prefix: n
                            });
                            return r.check(), r.on("error", (function(t) {
                                e.onError(i, t.target)
                            })).on("preReady", (function(t) {
                                var n = e.elementInfos[i];
                                n.hasLoading = t.hasLoading, n.isSkip = t.isSkip;
                                var r = e.checkPreReady(i);
                                e.onPreReadyElement(i), r && e.onPreReady()
                            })).on("ready", (function(t) {
                                var n = t.withPreReady,
                                    r = t.hasLoading,
                                    o = t.isSkip,
                                    s = e.elementInfos[i];
                                s.hasLoading = r, s.isSkip = o;
                                var a = n && e.checkPreReady(i),
                                    u = e.checkReady(i);
                                n && e.onPreReadyElement(i), e.onReadyElement(i), a && e.onPreReady(), u && e.onReady()
                            })), {
                                loader: r,
                                element: t,
                                hasLoading: !1,
                                hasError: !1,
                                isPreReady: !1,
                                isReady: !1,
                                isSkip: !1
                            }
                        }));
                        var i = this.elementInfos.length;
                        return this.totalCount = i, i || setTimeout((function() {
                            e.onPreReady(), e.onReady()
                        })), this
                    }, n.getTotalCount = function() {
                        return this.totalCount
                    }, n.isPreReady = function() {
                        return this.elementInfos.every((function(t) {
                            return t.isPreReady
                        }))
                    }, n.isReady = function() {
                        return this.elementInfos.every((function(t) {
                            return t.isReady
                        }))
                    }, n.hasError = function() {
                        return this.totalErrorCount > 0
                    }, n.clear = function() {
                        this.isPreReadyOver = !1, this.totalCount = 0, this.preReadyCount = 0, this.readyCount = 0, this.totalErrorCount = 0, this.elementInfos.forEach((function(t) {
                            !t.isReady && t.loader && t.loader.destroy()
                        })), this.elementInfos = []
                    }, n.destroy = function() {
                        this.clear(), this.off()
                    }, n.getLoader = function(t, e) {
                        var n = this,
                            i = t.tagName.toLowerCase(),
                            r = this.options.loaders,
                            o = Object.keys(r);
                        if (r[i]) return new r[i](t, e);
                        var s = new T(t, e),
                            a = d(t.querySelectorAll(o.join(", ")));
                        s.setHasLoading(a.some((function(t) {
                            return v(t)
                        })));
                        var u = !1,
                            l = this.clone().on("error", (function(t) {
                                s.onError(t.target)
                            })).on("ready", (function() {
                                s.onReady(u)
                            }));
                        return s.on("requestChildren", (function() {
                            var e = y(t, o, n.options.prefix);
                            l.check(e).on("preReady", (function(t) {
                                (u = t.isReady) || s.onPreReady()
                            }))
                        })).on("reqeustReadyChildren", (function() {
                            l.check(a)
                        })).on("requestDestroy", (function() {
                            l.destroy()
                        })), s
                    }, n.clone = function() {
                        return new e(a({}, this.options))
                    }, n.checkPreReady = function(t) {
                        return this.elementInfos[t].isPreReady = !0, ++this.preReadyCount, !(this.preReadyCount < this.totalCount)
                    }, n.checkReady = function(t) {
                        return this.elementInfos[t].isReady = !0, ++this.readyCount, !(this.readyCount < this.totalCount)
                    }, n.onError = function(t, e) {
                        var n = this.elementInfos[t];
                        n.hasError = !0, this.trigger("error", {
                            element: n.element,
                            index: t,
                            target: e,
                            errorCount: this.getErrorCount(),
                            totalErrorCount: ++this.totalErrorCount
                        })
                    }, n.onPreReadyElement = function(t) {
                        var e = this.elementInfos[t];
                        this.trigger("preReadyElement", {
                            element: e.element,
                            index: t,
                            preReadyCount: this.preReadyCount,
                            readyCount: this.readyCount,
                            totalCount: this.totalCount,
                            isPreReady: this.isPreReady(),
                            isReady: this.isReady(),
                            hasLoading: e.hasLoading,
                            isSkip: e.isSkip
                        })
                    }, n.onPreReady = function() {
                        this.isPreReadyOver = !0, this.trigger("preReady", {
                            readyCount: this.readyCount,
                            totalCount: this.totalCount,
                            isReady: this.isReady(),
                            hasLoading: this.hasLoading()
                        })
                    }, n.onReadyElement = function(t) {
                        var e = this.elementInfos[t];
                        this.trigger("readyElement", {
                            index: t,
                            element: e.element,
                            hasError: e.hasError,
                            errorCount: this.getErrorCount(),
                            totalErrorCount: this.totalErrorCount,
                            preReadyCount: this.preReadyCount,
                            readyCount: this.readyCount,
                            totalCount: this.totalCount,
                            isPreReady: this.isPreReady(),
                            isReady: this.isReady(),
                            hasLoading: e.hasLoading,
                            isPreReadyOver: this.isPreReadyOver,
                            isSkip: e.isSkip
                        })
                    }, n.onReady = function() {
                        this.trigger("ready", {
                            errorCount: this.getErrorCount(),
                            totalErrorCount: this.totalErrorCount,
                            totalCount: this.totalCount
                        })
                    }, n.getErrorCount = function() {
                        return this.elementInfos.filter((function(t) {
                            return t.hasError
                        })).length
                    }, n.hasLoading = function() {
                        return this.elementInfos.some((function(t) {
                            return t.hasLoading
                        }))
                    }, e
                }(r),
                I = function(t) {
                    function e() {
                        return null !== t && t.apply(this, arguments) || this
                    }
                    return s(e, t), e.prototype.checkElement = function() {
                        var t = this.element,
                            e = t.getAttribute("src");
                        if (t.complete) {
                            if (e) return t.naturalWidth || this.onAlreadyError(t), !1;
                            this.onAlreadyPreReady()
                        }
                        return this.addEvents(), c && t.setAttribute("src", e), !0
                    }, e.EVENTS = ["load", "error"], e
                }(w),
                A = function(t) {
                    function e() {
                        return null !== t && t.apply(this, arguments) || this
                    }
                    return s(e, t), e.prototype.checkElement = function() {
                        var t = this.element;
                        return !(t.readyState >= 1) && (t.error ? (this.onAlreadyError(t), !1) : (this.addEvents(), !0))
                    }, e.EVENTS = ["loadedmetadata", "error"], e
                }(w),
                R = function(t) {
                    function e(e) {
                        return void 0 === e && (e = {}), t.call(this, a({
                            loaders: {
                                img: I,
                                video: A
                            }
                        }, e)) || this
                    }
                    return s(e, t), e
                }(S);
            /*! Hammer.JS - v2.0.17-rc - 2019-12-16
             * http://naver.github.io/egjs
             *
             * Forked By Naver egjs
             * Copyright (c) hammerjs
             * Licensed under the MIT license */
            function O() {
                return (O = Object.assign || function(t) {
                    for (var e = 1; e < arguments.length; e++) {
                        var n = arguments[e];
                        for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i])
                    }
                    return t
                }).apply(this, arguments)
            }

            function M(t, e) {
                t.prototype = Object.create(e.prototype), t.prototype.constructor = t, t.__proto__ = e
            }

            function k(t) {
                if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return t
            }
            var _, z = "function" != typeof Object.assign ? function(t) {
                    if (null == t) throw new TypeError("Cannot convert undefined or null to object");
                    for (var e = Object(t), n = 1; n < arguments.length; n++) {
                        var i = arguments[n];
                        if (null != i)
                            for (var r in i) i.hasOwnProperty(r) && (e[r] = i[r])
                    }
                    return e
                } : Object.assign,
                N = ["", "webkit", "Moz", "MS", "ms", "o"],
                D = "undefined" == typeof document ? {
                    style: {}
                } : document.createElement("div"),
                V = Math.round,
                H = Math.abs,
                L = Date.now;

            function B(t, e) {
                for (var n, i, r = e[0].toUpperCase() + e.slice(1), o = 0; o < N.length;) {
                    if ((i = (n = N[o]) ? n + r : e) in t) return i;
                    o++
                }
            }
            _ = "undefined" == typeof window ? {} : window;
            var j = B(D.style, "touchAction"),
                F = void 0 !== j;
            var X = function() {
                    if (!F) return !1;
                    var t = {},
                        e = _.CSS && _.CSS.supports;
                    return ["auto", "manipulation", "pan-y", "pan-x", "pan-x pan-y", "none"].forEach((function(n) {
                        return t[n] = !e || _.CSS.supports("touch-action", n)
                    })), t
                }(),
                Y = "ontouchstart" in _,
                q = void 0 !== B(_, "PointerEvent"),
                U = Y && /mobile|tablet|ip(ad|hone|od)|android/i.test(navigator.userAgent),
                W = ["x", "y"],
                G = ["clientX", "clientY"];

            function K(t, e, n) {
                var i;
                if (t)
                    if (t.forEach) t.forEach(e, n);
                    else if (void 0 !== t.length)
                    for (i = 0; i < t.length;) e.call(n, t[i], i, t), i++;
                else
                    for (i in t) t.hasOwnProperty(i) && e.call(n, t[i], i, t)
            }

            function Z(t, e) {
                return "function" == typeof t ? t.apply(e && e[0] || void 0, e) : t
            }

            function J(t, e) {
                return t.indexOf(e) > -1
            }
            var Q = function() {
                function t(t, e) {
                    this.manager = t, this.set(e)
                }
                var e = t.prototype;
                return e.set = function(t) {
                    "compute" === t && (t = this.compute()), F && this.manager.element.style && X[t] && (this.manager.element.style[j] = t), this.actions = t.toLowerCase().trim()
                }, e.update = function() {
                    this.set(this.manager.options.touchAction)
                }, e.compute = function() {
                    var t = [];
                    return K(this.manager.recognizers, (function(e) {
                            Z(e.options.enable, [e]) && (t = t.concat(e.getTouchAction()))
                        })),
                        function(t) {
                            if (J(t, "none")) return "none";
                            var e = J(t, "pan-x"),
                                n = J(t, "pan-y");
                            return e && n ? "none" : e || n ? e ? "pan-x" : "pan-y" : J(t, "manipulation") ? "manipulation" : "auto"
                        }(t.join(" "))
                }, e.preventDefaults = function(t) {
                    var e = t.srcEvent,
                        n = t.offsetDirection;
                    if (this.manager.session.prevented) e.preventDefault();
                    else {
                        var i = this.actions,
                            r = J(i, "none") && !X.none,
                            o = J(i, "pan-y") && !X["pan-y"],
                            s = J(i, "pan-x") && !X["pan-x"];
                        if (r) {
                            var a = 1 === t.pointers.length,
                                u = t.distance < 2,
                                l = t.deltaTime < 250;
                            if (a && u && l) return
                        }
                        if (!s || !o) return r || o && 6 & n || s && 24 & n ? this.preventSrc(e) : void 0
                    }
                }, e.preventSrc = function(t) {
                    this.manager.session.prevented = !0, t.preventDefault()
                }, t
            }();

            function $(t, e) {
                for (; t;) {
                    if (t === e) return !0;
                    t = t.parentNode
                }
                return !1
            }

            function tt(t) {
                var e = t.length;
                if (1 === e) return {
                    x: V(t[0].clientX),
                    y: V(t[0].clientY)
                };
                for (var n = 0, i = 0, r = 0; r < e;) n += t[r].clientX, i += t[r].clientY, r++;
                return {
                    x: V(n / e),
                    y: V(i / e)
                }
            }

            function et(t) {
                for (var e = [], n = 0; n < t.pointers.length;) e[n] = {
                    clientX: V(t.pointers[n].clientX),
                    clientY: V(t.pointers[n].clientY)
                }, n++;
                return {
                    timeStamp: L(),
                    pointers: e,
                    center: tt(e),
                    deltaX: t.deltaX,
                    deltaY: t.deltaY
                }
            }

            function nt(t, e, n) {
                n || (n = W);
                var i = e[n[0]] - t[n[0]],
                    r = e[n[1]] - t[n[1]];
                return Math.sqrt(i * i + r * r)
            }

            function it(t, e, n) {
                n || (n = W);
                var i = e[n[0]] - t[n[0]],
                    r = e[n[1]] - t[n[1]];
                return 180 * Math.atan2(r, i) / Math.PI
            }

            function rt(t, e) {
                return t === e ? 1 : H(t) >= H(e) ? t < 0 ? 2 : 4 : e < 0 ? 8 : 16
            }

            function ot(t, e, n) {
                return {
                    x: e / t || 0,
                    y: n / t || 0
                }
            }

            function st(t, e) {
                var n = t.session,
                    i = e.pointers,
                    r = i.length;
                n.firstInput || (n.firstInput = et(e)), r > 1 && !n.firstMultiple ? n.firstMultiple = et(e) : 1 === r && (n.firstMultiple = !1);
                var o = n.firstInput,
                    s = n.firstMultiple,
                    a = s ? s.center : o.center,
                    u = e.center = tt(i);
                e.timeStamp = L(), e.deltaTime = e.timeStamp - o.timeStamp, e.angle = it(a, u), e.distance = nt(a, u),
                    function(t, e) {
                        var n = e.center,
                            i = t.offsetDelta || {},
                            r = t.prevDelta || {},
                            o = t.prevInput || {};
                        1 !== e.eventType && 4 !== o.eventType || (r = t.prevDelta = {
                            x: o.deltaX || 0,
                            y: o.deltaY || 0
                        }, i = t.offsetDelta = {
                            x: n.x,
                            y: n.y
                        }), e.deltaX = r.x + (n.x - i.x), e.deltaY = r.y + (n.y - i.y)
                    }(n, e), e.offsetDirection = rt(e.deltaX, e.deltaY);
                var l, h, c = ot(e.deltaTime, e.deltaX, e.deltaY);
                e.overallVelocityX = c.x, e.overallVelocityY = c.y, e.overallVelocity = H(c.x) > H(c.y) ? c.x : c.y, e.scale = s ? (l = s.pointers, nt((h = i)[0], h[1], G) / nt(l[0], l[1], G)) : 1, e.rotation = s ? function(t, e) {
                        return it(e[1], e[0], G) + it(t[1], t[0], G)
                    }(s.pointers, i) : 0, e.maxPointers = n.prevInput ? e.pointers.length > n.prevInput.maxPointers ? e.pointers.length : n.prevInput.maxPointers : e.pointers.length,
                    function(t, e) {
                        var n, i, r, o, s = t.lastInterval || e,
                            a = e.timeStamp - s.timeStamp;
                        if (8 !== e.eventType && (a > 25 || void 0 === s.velocity)) {
                            var u = e.deltaX - s.deltaX,
                                l = e.deltaY - s.deltaY,
                                h = ot(a, u, l);
                            i = h.x, r = h.y, n = H(h.x) > H(h.y) ? h.x : h.y, o = rt(u, l), t.lastInterval = e
                        } else n = s.velocity, i = s.velocityX, r = s.velocityY, o = s.direction;
                        e.velocity = n, e.velocityX = i, e.velocityY = r, e.direction = o
                    }(n, e);
                var f, p = t.element,
                    d = e.srcEvent;
                $(f = d.composedPath ? d.composedPath()[0] : d.path ? d.path[0] : d.target, p) && (p = f), e.target = p
            }

            function at(t, e, n) {
                var i = n.pointers.length,
                    r = n.changedPointers.length,
                    o = 1 & e && i - r == 0,
                    s = 12 & e && i - r == 0;
                n.isFirst = !!o, n.isFinal = !!s, o && (t.session = {}), n.eventType = e, st(t, n), t.emit("hammer.input", n), t.recognize(n), t.session.prevInput = n
            }

            function ut(t) {
                return t.trim().split(/\s+/g)
            }

            function lt(t, e, n) {
                K(ut(e), (function(e) {
                    t.addEventListener(e, n, !1)
                }))
            }

            function ht(t, e, n) {
                K(ut(e), (function(e) {
                    t.removeEventListener(e, n, !1)
                }))
            }

            function ct(t) {
                var e = t.ownerDocument || t;
                return e.defaultView || e.parentWindow || window
            }
            var ft = function() {
                function t(t, e) {
                    var n = this;
                    this.manager = t, this.callback = e, this.element = t.element, this.target = t.options.inputTarget, this.domHandler = function(e) {
                        Z(t.options.enable, [t]) && n.handler(e)
                    }, this.init()
                }
                var e = t.prototype;
                return e.handler = function() {}, e.init = function() {
                    this.evEl && lt(this.element, this.evEl, this.domHandler), this.evTarget && lt(this.target, this.evTarget, this.domHandler), this.evWin && lt(ct(this.element), this.evWin, this.domHandler)
                }, e.destroy = function() {
                    this.evEl && ht(this.element, this.evEl, this.domHandler), this.evTarget && ht(this.target, this.evTarget, this.domHandler), this.evWin && ht(ct(this.element), this.evWin, this.domHandler)
                }, t
            }();

            function pt(t, e, n) {
                if (t.indexOf && !n) return t.indexOf(e);
                for (var i = 0; i < t.length;) {
                    if (n && t[i][n] == e || !n && t[i] === e) return i;
                    i++
                }
                return -1
            }
            var dt = {
                    pointerdown: 1,
                    pointermove: 2,
                    pointerup: 4,
                    pointercancel: 8,
                    pointerout: 8
                },
                vt = {
                    2: "touch",
                    3: "pen",
                    4: "mouse",
                    5: "kinect"
                },
                gt = "pointerdown",
                mt = "pointermove pointerup pointercancel";
            _.MSPointerEvent && !_.PointerEvent && (gt = "MSPointerDown", mt = "MSPointerMove MSPointerUp MSPointerCancel");
            var Pt = function(t) {
                function e() {
                    var n, i = e.prototype;
                    return i.evEl = gt, i.evWin = mt, (n = t.apply(this, arguments) || this).store = n.manager.session.pointerEvents = [], n
                }
                return M(e, t), e.prototype.handler = function(t) {
                    var e = this.store,
                        n = !1,
                        i = t.type.toLowerCase().replace("ms", ""),
                        r = dt[i],
                        o = vt[t.pointerType] || t.pointerType,
                        s = "touch" === o,
                        a = pt(e, t.pointerId, "pointerId");
                    1 & r && (0 === t.button || s) ? a < 0 && (e.push(t), a = e.length - 1) : 12 & r && (n = !0), a < 0 || (e[a] = t, this.callback(this.manager, r, {
                        pointers: e,
                        changedPointers: [t],
                        pointerType: o,
                        srcEvent: t
                    }), n && e.splice(a, 1))
                }, e
            }(ft);

            function yt(t) {
                return Array.prototype.slice.call(t, 0)
            }

            function Et(t, e, n) {
                for (var i = [], r = [], o = 0; o < t.length;) {
                    var s = e ? t[o][e] : t[o];
                    pt(r, s) < 0 && i.push(t[o]), r[o] = s, o++
                }
                return n && (i = e ? i.sort((function(t, n) {
                    return t[e] > n[e]
                })) : i.sort()), i
            }
            var xt = {
                    touchstart: 1,
                    touchmove: 2,
                    touchend: 4,
                    touchcancel: 8
                },
                Ct = function(t) {
                    function e() {
                        var n;
                        return e.prototype.evTarget = "touchstart touchmove touchend touchcancel", (n = t.apply(this, arguments) || this).targetIds = {}, n
                    }
                    return M(e, t), e.prototype.handler = function(t) {
                        var e = xt[t.type],
                            n = bt.call(this, t, e);
                        n && this.callback(this.manager, e, {
                            pointers: n[0],
                            changedPointers: n[1],
                            pointerType: "touch",
                            srcEvent: t
                        })
                    }, e
                }(ft);

            function bt(t, e) {
                var n, i, r = yt(t.touches),
                    o = this.targetIds;
                if (3 & e && 1 === r.length) return o[r[0].identifier] = !0, [r, r];
                var s = yt(t.changedTouches),
                    a = [],
                    u = this.target;
                if (i = r.filter((function(t) {
                        return $(t.target, u)
                    })), 1 === e)
                    for (n = 0; n < i.length;) o[i[n].identifier] = !0, n++;
                for (n = 0; n < s.length;) o[s[n].identifier] && a.push(s[n]), 12 & e && delete o[s[n].identifier], n++;
                return a.length ? [Et(i.concat(a), "identifier", !0), a] : void 0
            }
            var wt = {
                    mousedown: 1,
                    mousemove: 2,
                    mouseup: 4
                },
                Tt = function(t) {
                    function e() {
                        var n, i = e.prototype;
                        return i.evEl = "mousedown", i.evWin = "mousemove mouseup", (n = t.apply(this, arguments) || this).pressed = !1, n
                    }
                    return M(e, t), e.prototype.handler = function(t) {
                        var e = wt[t.type];
                        1 & e && 0 === t.button && (this.pressed = !0), 2 & e && 1 !== t.which && (e = 4), this.pressed && (4 & e && (this.pressed = !1), this.callback(this.manager, e, {
                            pointers: [t],
                            changedPointers: [t],
                            pointerType: "mouse",
                            srcEvent: t
                        }))
                    }, e
                }(ft);

            function St(t) {
                var e = t.changedPointers[0];
                if (e.identifier === this.primaryTouch) {
                    var n = {
                            x: e.clientX,
                            y: e.clientY
                        },
                        i = this.lastTouches;
                    this.lastTouches.push(n);
                    setTimeout((function() {
                        var t = i.indexOf(n);
                        t > -1 && i.splice(t, 1)
                    }), 2500)
                }
            }

            function It(t, e) {
                1 & t ? (this.primaryTouch = e.changedPointers[0].identifier, St.call(this, e)) : 12 & t && St.call(this, e)
            }

            function At(t) {
                for (var e = t.srcEvent.clientX, n = t.srcEvent.clientY, i = 0; i < this.lastTouches.length; i++) {
                    var r = this.lastTouches[i],
                        o = Math.abs(e - r.x),
                        s = Math.abs(n - r.y);
                    if (o <= 25 && s <= 25) return !0
                }
                return !1
            }
            var Rt = function() {
                return function(t) {
                    function e(e, n) {
                        var i;
                        return (i = t.call(this, e, n) || this).handler = function(t, e, n) {
                            var r = "touch" === n.pointerType,
                                o = "mouse" === n.pointerType;
                            if (!(o && n.sourceCapabilities && n.sourceCapabilities.firesTouchEvents)) {
                                if (r) It.call(k(k(i)), e, n);
                                else if (o && At.call(k(k(i)), n)) return;
                                i.callback(t, e, n)
                            }
                        }, i.touch = new Ct(i.manager, i.handler), i.mouse = new Tt(i.manager, i.handler), i.primaryTouch = null, i.lastTouches = [], i
                    }
                    return M(e, t), e.prototype.destroy = function() {
                        this.touch.destroy(), this.mouse.destroy()
                    }, e
                }(ft)
            }();

            function Ot(t, e, n) {
                return !!Array.isArray(t) && (K(t, n[e], n), !0)
            }
            var Mt = 1;

            function kt(t, e) {
                var n = e.manager;
                return n ? n.get(t) : t
            }

            function _t(t) {
                return 16 & t ? "cancel" : 8 & t ? "end" : 4 & t ? "move" : 2 & t ? "start" : ""
            }
            var zt = function() {
                    function t(t) {
                        void 0 === t && (t = {}), this.options = O({
                            enable: !0
                        }, t), this.id = Mt++, this.manager = null, this.state = 1, this.simultaneous = {}, this.requireFail = []
                    }
                    var e = t.prototype;
                    return e.set = function(t) {
                        return z(this.options, t), this.manager && this.manager.touchAction.update(), this
                    }, e.recognizeWith = function(t) {
                        if (Ot(t, "recognizeWith", this)) return this;
                        var e = this.simultaneous;
                        return e[(t = kt(t, this)).id] || (e[t.id] = t, t.recognizeWith(this)), this
                    }, e.dropRecognizeWith = function(t) {
                        return Ot(t, "dropRecognizeWith", this) || (t = kt(t, this), delete this.simultaneous[t.id]), this
                    }, e.requireFailure = function(t) {
                        if (Ot(t, "requireFailure", this)) return this;
                        var e = this.requireFail;
                        return -1 === pt(e, t = kt(t, this)) && (e.push(t), t.requireFailure(this)), this
                    }, e.dropRequireFailure = function(t) {
                        if (Ot(t, "dropRequireFailure", this)) return this;
                        t = kt(t, this);
                        var e = pt(this.requireFail, t);
                        return e > -1 && this.requireFail.splice(e, 1), this
                    }, e.hasRequireFailures = function() {
                        return this.requireFail.length > 0
                    }, e.canRecognizeWith = function(t) {
                        return !!this.simultaneous[t.id]
                    }, e.emit = function(t) {
                        var e = this,
                            n = this.state;

                        function i(n) {
                            e.manager.emit(n, t)
                        }
                        n < 8 && i(e.options.event + _t(n)), i(e.options.event), t.additionalEvent && i(t.additionalEvent), n >= 8 && i(e.options.event + _t(n))
                    }, e.tryEmit = function(t) {
                        if (this.canEmit()) return this.emit(t);
                        this.state = 32
                    }, e.canEmit = function() {
                        for (var t = 0; t < this.requireFail.length;) {
                            if (!(33 & this.requireFail[t].state)) return !1;
                            t++
                        }
                        return !0
                    }, e.recognize = function(t) {
                        var e = z({}, t);
                        if (!Z(this.options.enable, [this, e])) return this.reset(), void(this.state = 32);
                        56 & this.state && (this.state = 1), this.state = this.process(e), 30 & this.state && this.tryEmit(e)
                    }, e.process = function(t) {}, e.getTouchAction = function() {}, e.reset = function() {}, t
                }(),
                Nt = function(t) {
                    function e(e) {
                        var n;
                        return void 0 === e && (e = {}), (n = t.call(this, O({
                            event: "tap",
                            pointers: 1,
                            taps: 1,
                            interval: 300,
                            time: 250,
                            threshold: 9,
                            posThreshold: 10
                        }, e)) || this).pTime = !1, n.pCenter = !1, n._timer = null, n._input = null, n.count = 0, n
                    }
                    M(e, t);
                    var n = e.prototype;
                    return n.getTouchAction = function() {
                        return ["manipulation"]
                    }, n.process = function(t) {
                        var e = this,
                            n = this.options,
                            i = t.pointers.length === n.pointers,
                            r = t.distance < n.threshold,
                            o = t.deltaTime < n.time;
                        if (this.reset(), 1 & t.eventType && 0 === this.count) return this.failTimeout();
                        if (r && o && i) {
                            if (4 !== t.eventType) return this.failTimeout();
                            var s = !this.pTime || t.timeStamp - this.pTime < n.interval,
                                a = !this.pCenter || nt(this.pCenter, t.center) < n.posThreshold;
                            if (this.pTime = t.timeStamp, this.pCenter = t.center, a && s ? this.count += 1 : this.count = 1, this._input = t, 0 === this.count % n.taps) return this.hasRequireFailures() ? (this._timer = setTimeout((function() {
                                e.state = 8, e.tryEmit()
                            }), n.interval), 2) : 8
                        }
                        return 32
                    }, n.failTimeout = function() {
                        var t = this;
                        return this._timer = setTimeout((function() {
                            t.state = 32
                        }), this.options.interval), 32
                    }, n.reset = function() {
                        clearTimeout(this._timer)
                    }, n.emit = function() {
                        8 === this.state && (this._input.tapCount = this.count, this.manager.emit(this.options.event, this._input))
                    }, e
                }(zt),
                Dt = function(t) {
                    function e(e) {
                        return void 0 === e && (e = {}), t.call(this, O({
                            pointers: 1
                        }, e)) || this
                    }
                    M(e, t);
                    var n = e.prototype;
                    return n.attrTest = function(t) {
                        var e = this.options.pointers;
                        return 0 === e || t.pointers.length === e
                    }, n.process = function(t) {
                        var e = this.state,
                            n = t.eventType,
                            i = 6 & e,
                            r = this.attrTest(t);
                        return i && (8 & n || !r) ? 16 | e : i || r ? 4 & n ? 8 | e : 2 & e ? 4 | e : 2 : 32
                    }, e
                }(zt);

            function Vt(t) {
                return 16 === t ? "down" : 8 === t ? "up" : 2 === t ? "left" : 4 === t ? "right" : ""
            }
            var Ht = function(t) {
                    function e(e) {
                        var n;
                        return void 0 === e && (e = {}), (n = t.call(this, O({
                            event: "pan",
                            threshold: 10,
                            pointers: 1,
                            direction: 30
                        }, e)) || this).pX = null, n.pY = null, n
                    }
                    M(e, t);
                    var n = e.prototype;
                    return n.getTouchAction = function() {
                        var t = this.options.direction,
                            e = [];
                        return 6 & t && e.push("pan-y"), 24 & t && e.push("pan-x"), e
                    }, n.directionTest = function(t) {
                        var e = this.options,
                            n = !0,
                            i = t.distance,
                            r = t.direction,
                            o = t.deltaX,
                            s = t.deltaY;
                        return r & e.direction || (6 & e.direction ? (r = 0 === o ? 1 : o < 0 ? 2 : 4, n = o !== this.pX, i = Math.abs(t.deltaX)) : (r = 0 === s ? 1 : s < 0 ? 8 : 16, n = s !== this.pY, i = Math.abs(t.deltaY))), t.direction = r, n && i > e.threshold && r & e.direction
                    }, n.attrTest = function(t) {
                        return Dt.prototype.attrTest.call(this, t) && (2 & this.state || !(2 & this.state) && this.directionTest(t))
                    }, n.emit = function(e) {
                        this.pX = e.deltaX, this.pY = e.deltaY;
                        var n = Vt(e.direction);
                        n && (e.additionalEvent = this.options.event + n), t.prototype.emit.call(this, e)
                    }, e
                }(Dt),
                Lt = function(t) {
                    function e(e) {
                        return void 0 === e && (e = {}), t.call(this, O({
                            event: "swipe",
                            threshold: 10,
                            velocity: .3,
                            direction: 30,
                            pointers: 1
                        }, e)) || this
                    }
                    M(e, t);
                    var n = e.prototype;
                    return n.getTouchAction = function() {
                        return Ht.prototype.getTouchAction.call(this)
                    }, n.attrTest = function(e) {
                        var n, i = this.options.direction;
                        return 30 & i ? n = e.overallVelocity : 6 & i ? n = e.overallVelocityX : 24 & i && (n = e.overallVelocityY), t.prototype.attrTest.call(this, e) && i & e.offsetDirection && e.distance > this.options.threshold && e.maxPointers === this.options.pointers && H(n) > this.options.velocity && 4 & e.eventType
                    }, n.emit = function(t) {
                        var e = Vt(t.offsetDirection);
                        e && this.manager.emit(this.options.event + e, t), this.manager.emit(this.options.event, t)
                    }, e
                }(Dt),
                Bt = function(t) {
                    function e(e) {
                        return void 0 === e && (e = {}), t.call(this, O({
                            event: "pinch",
                            threshold: 0,
                            pointers: 2
                        }, e)) || this
                    }
                    M(e, t);
                    var n = e.prototype;
                    return n.getTouchAction = function() {
                        return ["none"]
                    }, n.attrTest = function(e) {
                        return t.prototype.attrTest.call(this, e) && (Math.abs(e.scale - 1) > this.options.threshold || 2 & this.state)
                    }, n.emit = function(e) {
                        if (1 !== e.scale) {
                            var n = e.scale < 1 ? "in" : "out";
                            e.additionalEvent = this.options.event + n
                        }
                        t.prototype.emit.call(this, e)
                    }, e
                }(Dt),
                jt = function(t) {
                    function e(e) {
                        return void 0 === e && (e = {}), t.call(this, O({
                            event: "rotate",
                            threshold: 0,
                            pointers: 2
                        }, e)) || this
                    }
                    M(e, t);
                    var n = e.prototype;
                    return n.getTouchAction = function() {
                        return ["none"]
                    }, n.attrTest = function(e) {
                        return t.prototype.attrTest.call(this, e) && (Math.abs(e.rotation) > this.options.threshold || 2 & this.state)
                    }, e
                }(Dt),
                Ft = function(t) {
                    function e(e) {
                        var n;
                        return void 0 === e && (e = {}), (n = t.call(this, O({
                            event: "press",
                            pointers: 1,
                            time: 251,
                            threshold: 9
                        }, e)) || this)._timer = null, n._input = null, n
                    }
                    M(e, t);
                    var n = e.prototype;
                    return n.getTouchAction = function() {
                        return ["auto"]
                    }, n.process = function(t) {
                        var e = this,
                            n = this.options,
                            i = t.pointers.length === n.pointers,
                            r = t.distance < n.threshold,
                            o = t.deltaTime > n.time;
                        if (this._input = t, !r || !i || 12 & t.eventType && !o) this.reset();
                        else if (1 & t.eventType) this.reset(), this._timer = setTimeout((function() {
                            e.state = 8, e.tryEmit()
                        }), n.time);
                        else if (4 & t.eventType) return 8;
                        return 32
                    }, n.reset = function() {
                        clearTimeout(this._timer)
                    }, n.emit = function(t) {
                        8 === this.state && (t && 4 & t.eventType ? this.manager.emit(this.options.event + "up", t) : (this._input.timeStamp = L(), this.manager.emit(this.options.event, this._input)))
                    }, e
                }(zt),
                Xt = {
                    domEvents: !1,
                    touchAction: "compute",
                    enable: !0,
                    inputTarget: null,
                    inputClass: null,
                    cssProps: {
                        userSelect: "none",
                        touchSelect: "none",
                        touchCallout: "none",
                        contentZooming: "none",
                        userDrag: "none",
                        tapHighlightColor: "rgba(0,0,0,0)"
                    }
                },
                Yt = [
                    [jt, {
                        enable: !1
                    }],
                    [Bt, {
                            enable: !1
                        },
                        ["rotate"]
                    ],
                    [Lt, {
                        direction: 6
                    }],
                    [Ht, {
                            direction: 6
                        },
                        ["swipe"]
                    ],
                    [Nt],
                    [Nt, {
                            event: "doubletap",
                            taps: 2
                        },
                        ["tap"]
                    ],
                    [Ft]
                ];

            function qt(t, e) {
                var n, i = t.element;
                i.style && (K(t.options.cssProps, (function(r, o) {
                    n = B(i.style, o), e ? (t.oldCssProps[n] = i.style[n], i.style[n] = r) : i.style[n] = t.oldCssProps[n] || ""
                })), e || (t.oldCssProps = {}))
            }
            var Ut = function() {
                    function t(t, e) {
                        var n, i = this;
                        this.options = z({}, Xt, e || {}), this.options.inputTarget = this.options.inputTarget || t, this.handlers = {}, this.session = {}, this.recognizers = [], this.oldCssProps = {}, this.element = t, this.input = new((n = this).options.inputClass || (q ? Pt : U ? Ct : Y ? Rt : Tt))(n, at), this.touchAction = new Q(this, this.options.touchAction), qt(this, !0), K(this.options.recognizers, (function(t) {
                            var e = i.add(new t[0](t[1]));
                            t[2] && e.recognizeWith(t[2]), t[3] && e.requireFailure(t[3])
                        }), this)
                    }
                    var e = t.prototype;
                    return e.set = function(t) {
                        return z(this.options, t), t.touchAction && this.touchAction.update(), t.inputTarget && (this.input.destroy(), this.input.target = t.inputTarget, this.input.init()), this
                    }, e.stop = function(t) {
                        this.session.stopped = t ? 2 : 1
                    }, e.recognize = function(t) {
                        var e = this.session;
                        if (!e.stopped) {
                            var n;
                            this.touchAction.preventDefaults(t);
                            var i = this.recognizers,
                                r = e.curRecognizer;
                            (!r || r && 8 & r.state) && (e.curRecognizer = null, r = null);
                            for (var o = 0; o < i.length;) n = i[o], 2 === e.stopped || r && n !== r && !n.canRecognizeWith(r) ? n.reset() : n.recognize(t), !r && 14 & n.state && (e.curRecognizer = n, r = n), o++
                        }
                    }, e.get = function(t) {
                        if (t instanceof zt) return t;
                        for (var e = this.recognizers, n = 0; n < e.length; n++)
                            if (e[n].options.event === t) return e[n];
                        return null
                    }, e.add = function(t) {
                        if (Ot(t, "add", this)) return this;
                        var e = this.get(t.options.event);
                        return e && this.remove(e), this.recognizers.push(t), t.manager = this, this.touchAction.update(), t
                    }, e.remove = function(t) {
                        if (Ot(t, "remove", this)) return this;
                        var e = this.get(t);
                        if (t) {
                            var n = this.recognizers,
                                i = pt(n, e); - 1 !== i && (n.splice(i, 1), this.touchAction.update())
                        }
                        return this
                    }, e.on = function(t, e) {
                        if (void 0 === t || void 0 === e) return this;
                        var n = this.handlers;
                        return K(ut(t), (function(t) {
                            n[t] = n[t] || [], n[t].push(e)
                        })), this
                    }, e.off = function(t, e) {
                        if (void 0 === t) return this;
                        var n = this.handlers;
                        return K(ut(t), (function(t) {
                            e ? n[t] && n[t].splice(pt(n[t], e), 1) : delete n[t]
                        })), this
                    }, e.emit = function(t, e) {
                        this.options.domEvents && function(t, e) {
                            var n = document.createEvent("Event");
                            n.initEvent(t, !0, !0), n.gesture = e, e.target.dispatchEvent(n)
                        }(t, e);
                        var n = this.handlers[t] && this.handlers[t].slice();
                        if (n && n.length) {
                            e.type = t, e.preventDefault = function() {
                                e.srcEvent.preventDefault()
                            };
                            for (var i = 0; i < n.length;) n[i](e), i++
                        }
                    }, e.destroy = function() {
                        this.element && qt(this, !1), this.handlers = {}, this.session = {}, this.input.destroy(), this.element = null
                    }, t
                }(),
                Wt = {
                    touchstart: 1,
                    touchmove: 2,
                    touchend: 4,
                    touchcancel: 8
                },
                Gt = function(t) {
                    function e() {
                        var n, i = e.prototype;
                        return i.evTarget = "touchstart", i.evWin = "touchstart touchmove touchend touchcancel", (n = t.apply(this, arguments) || this).started = !1, n
                    }
                    return M(e, t), e.prototype.handler = function(t) {
                        var e = Wt[t.type];
                        if (1 === e && (this.started = !0), this.started) {
                            var n = Kt.call(this, t, e);
                            12 & e && n[0].length - n[1].length == 0 && (this.started = !1), this.callback(this.manager, e, {
                                pointers: n[0],
                                changedPointers: n[1],
                                pointerType: "touch",
                                srcEvent: t
                            })
                        }
                    }, e
                }(ft);

            function Kt(t, e) {
                var n = yt(t.touches),
                    i = yt(t.changedTouches);
                return 12 & e && (n = Et(n.concat(i), "identifier", !0)), [n, i]
            }

            function Zt(t, e, n) {
                var i = "DEPRECATED METHOD: " + e + "\n" + n + " AT \n";
                return function() {
                    var e = new Error("get-stack-trace"),
                        n = e && e.stack ? e.stack.replace(/^[^\(]+?[\n$]/gm, "").replace(/^\s+at\s+/gm, "").replace(/^Object.<anonymous>\s*\(/gm, "{anonymous}()@") : "Unknown Stack Trace",
                        r = window.console && (window.console.warn || window.console.log);
                    return r && r.call(window.console, i, n), t.apply(this, arguments)
                }
            }
            var Jt = Zt((function(t, e, n) {
                    for (var i = Object.keys(e), r = 0; r < i.length;)(!n || n && void 0 === t[i[r]]) && (t[i[r]] = e[i[r]]), r++;
                    return t
                }), "extend", "Use `assign`."),
                Qt = Zt((function(t, e) {
                    return Jt(t, e, !0)
                }), "merge", "Use `assign`.");

            function $t(t, e, n) {
                var i, r = e.prototype;
                (i = t.prototype = Object.create(r)).constructor = t, i._super = r, n && z(i, n)
            }

            function te(t, e) {
                return function() {
                    return t.apply(e, arguments)
                }
            }
            var ee = function() {
                var t = function(t, e) {
                    return void 0 === e && (e = {}), new Ut(t, O({
                        recognizers: Yt.concat()
                    }, e))
                };
                return t.VERSION = "2.0.17-rc", t.DIRECTION_ALL = 30, t.DIRECTION_DOWN = 16, t.DIRECTION_LEFT = 2, t.DIRECTION_RIGHT = 4, t.DIRECTION_UP = 8, t.DIRECTION_HORIZONTAL = 6, t.DIRECTION_VERTICAL = 24, t.DIRECTION_NONE = 1, t.DIRECTION_DOWN = 16, t.INPUT_START = 1, t.INPUT_MOVE = 2, t.INPUT_END = 4, t.INPUT_CANCEL = 8, t.STATE_POSSIBLE = 1, t.STATE_BEGAN = 2, t.STATE_CHANGED = 4, t.STATE_ENDED = 8, t.STATE_RECOGNIZED = 8, t.STATE_CANCELLED = 16, t.STATE_FAILED = 32, t.Manager = Ut, t.Input = ft, t.TouchAction = Q, t.TouchInput = Ct, t.MouseInput = Tt, t.PointerEventInput = Pt, t.TouchMouseInput = Rt, t.SingleTouchInput = Gt, t.Recognizer = zt, t.AttrRecognizer = Dt, t.Tap = Nt, t.Pan = Ht, t.Swipe = Lt, t.Pinch = Bt, t.Rotate = jt, t.Press = Ft, t.on = lt, t.off = ht, t.each = K, t.merge = Qt, t.extend = Jt, t.bindFn = te, t.assign = z, t.inherit = $t, t.bindFn = te, t.prefixed = B, t.toArray = yt, t.inArray = pt, t.uniqueArray = Et, t.splitStr = ut, t.boolOrFn = Z, t.hasParent = $, t.addEventListeners = lt, t.removeEventListeners = ht, t.defaults = z({}, Xt, {
                    preset: Yt
                }), t
            }();
            ee.defaults;

            function ne(t, e) {
                for (var n = t.length, i = 0; i < n; ++i)
                    if (e(t[i], i)) return !0;
                return !1
            }

            function ie(t, e) {
                for (var n = t.length, i = 0; i < n; ++i)
                    if (e(t[i], i)) return t[i];
                return null
            }

            function re(t, e) {
                try {
                    return new RegExp(t, "g").exec(e)
                } catch (t) {
                    return null
                }
            }

            function oe() {
                if ("undefined" == typeof navigator || !navigator || !navigator.userAgentData) return !1;
                var t = navigator.userAgentData,
                    e = t.brands || t.uaList;
                return !(!e || !e.length)
            }

            function se(t) {
                return t.replace(/_/g, ".")
            }

            function ae(t, e) {
                var n = null,
                    i = "-1";
                return ne(t, (function(t) {
                    var r = re("(" + t.test + ")((?:\\/|\\s|:)([0-9|\\.|_]+))?", e);
                    return !(!r || t.brand) && (n = t, i = r[3] || "-1", t.versionAlias ? i = t.versionAlias : t.versionTest && (i = function(t, e) {
                        var n = re("(" + t + ")((?:\\/|\\s|:)([0-9|\\.|_]+))", e);
                        return n ? n[3] : ""
                    }(t.versionTest.toLowerCase(), e) || i), i = se(i), !0)
                })), {
                    preset: n,
                    version: i
                }
            }

            function ue(t, e) {
                var n = {
                    brand: "",
                    version: "-1"
                };
                return ne(t, (function(t) {
                    var i = le(e, t);
                    return !!i && (n.brand = t.id, n.version = t.versionAlias || i.version, "-1" !== n.version)
                })), n
            }

            function le(t, e) {
                return ie(t, (function(t) {
                    var n = t.brand;
                    return re("" + e.test, n.toLowerCase())
                }))
            }
            var he = [{
                    test: "phantomjs",
                    id: "phantomjs"
                }, {
                    test: "whale",
                    id: "whale"
                }, {
                    test: "edgios|edge|edg",
                    id: "edge"
                }, {
                    test: "msie|trident|windows phone",
                    id: "ie",
                    versionTest: "iemobile|msie|rv"
                }, {
                    test: "miuibrowser",
                    id: "miui browser"
                }, {
                    test: "samsungbrowser",
                    id: "samsung internet"
                }, {
                    test: "samsung",
                    id: "samsung internet",
                    versionTest: "version"
                }, {
                    test: "chrome|crios",
                    id: "chrome"
                }, {
                    test: "firefox|fxios",
                    id: "firefox"
                }, {
                    test: "android",
                    id: "android browser",
                    versionTest: "version"
                }, {
                    test: "safari|iphone|ipad|ipod",
                    id: "safari",
                    versionTest: "version"
                }],
                ce = [{
                    test: "(?=.*applewebkit/(53[0-7]|5[0-2]|[0-4]))(?=.*\\schrome)",
                    id: "chrome",
                    versionTest: "chrome"
                }, {
                    test: "chromium",
                    id: "chrome"
                }, {
                    test: "whale",
                    id: "chrome",
                    versionAlias: "-1",
                    brand: !0
                }],
                fe = [{
                    test: "applewebkit",
                    id: "webkit",
                    versionTest: "applewebkit|safari"
                }],
                pe = [{
                    test: "(?=(iphone|ipad))(?!(.*version))",
                    id: "webview"
                }, {
                    test: "(?=(android|iphone|ipad))(?=.*(naver|daum|; wv))",
                    id: "webview"
                }, {
                    test: "webview",
                    id: "webview"
                }],
                de = [{
                    test: "windows phone",
                    id: "windows phone"
                }, {
                    test: "windows 2000",
                    id: "window",
                    versionAlias: "5.0"
                }, {
                    test: "windows nt",
                    id: "window"
                }, {
                    test: "iphone|ipad|ipod",
                    id: "ios",
                    versionTest: "iphone os|cpu os"
                }, {
                    test: "mac os x",
                    id: "mac"
                }, {
                    test: "android",
                    id: "android"
                }, {
                    test: "tizen",
                    id: "tizen"
                }, {
                    test: "webos|web0s",
                    id: "webos"
                }];

            function ve(t) {
                var e = navigator.userAgentData,
                    n = (e.uaList || e.brands).slice(),
                    i = e.mobile || !1,
                    r = n[0],
                    o = {
                        name: r.brand,
                        version: r.version,
                        majorVersion: -1,
                        webkit: !1,
                        webkitVersion: "-1",
                        chromium: !1,
                        chromiumVersion: "-1",
                        webview: !!ue(pe, n).brand
                    },
                    s = {
                        name: "unknown",
                        version: "-1",
                        majorVersion: -1
                    };
                o.webkit = !o.chromium && ne(fe, (function(t) {
                    return le(n, t)
                }));
                var a = ue(ce, n);
                if (o.chromium = !!a.brand, o.chromiumVersion = a.version, !o.chromium) {
                    var u = ue(fe, n);
                    o.webkit = !!u.brand, o.webkitVersion = u.version
                }
                if (t) {
                    var l = t.platform.toLowerCase(),
                        h = ie(de, (function(t) {
                            return new RegExp("" + t.test, "g").exec(l)
                        }));
                    s.name = h ? h.id : l, s.version = t.platformVersion
                }
                var c = ue(he, n);
                return c.brand && (o.name = c.brand, o.version = t ? t.uaFullVersion : c.version), "Linux armv8l" === navigator.platform ? s.name = "android" : o.webkit && (s.name = i ? "ios" : "mac"), "ios" === s.name && o.webview && (o.version = "-1"), s.version = se(s.version), o.version = se(o.version), s.majorVersion = parseInt(s.version, 10), o.majorVersion = parseInt(o.version, 10), {
                    browser: o,
                    os: s,
                    isMobile: i,
                    isHints: !0
                }
            }

            function ge(t) {
                var e = function(t) {
                        var e = t;
                        if (void 0 === e) {
                            if ("undefined" == typeof navigator || !navigator) return "";
                            e = navigator.userAgent || ""
                        }
                        return e.toLowerCase()
                    }(t),
                    n = !!/mobi/g.exec(e),
                    i = {
                        name: "unknown",
                        version: "-1",
                        majorVersion: -1,
                        webview: !!ae(pe, e).preset,
                        chromium: !1,
                        chromiumVersion: "-1",
                        webkit: !1,
                        webkitVersion: "-1"
                    },
                    r = {
                        name: "unknown",
                        version: "-1",
                        majorVersion: -1
                    },
                    o = ae(he, e),
                    s = o.preset,
                    a = o.version,
                    u = ae(de, e),
                    l = u.preset,
                    h = u.version,
                    c = ae(ce, e);
                if (i.chromium = !!c.preset, i.chromiumVersion = c.version, !i.chromium) {
                    var f = ae(fe, e);
                    i.webkit = !!f.preset, i.webkitVersion = f.version
                }
                return l && (r.name = l.id, r.version = h, r.majorVersion = parseInt(h, 10)), s && (i.name = s.id, i.version = a, i.webview && "ios" === r.name && "safari" !== i.name && (i.webview = !1)), i.majorVersion = parseInt(i.version, 10), {
                    browser: i,
                    os: r,
                    isMobile: n,
                    isHints: !1
                }
            }

            function me(t) {
                return void 0 === t && oe() ? ve() : ge(t)
            }
            var Pe = me,
                ye = function(t, e) {
                    return (ye = Object.setPrototypeOf || {
                            __proto__: []
                        }
                        instanceof Array && function(t, e) {
                            t.__proto__ = e
                        } || function(t, e) {
                            for (var n in e) e.hasOwnProperty(n) && (t[n] = e[n])
                        })(t, e)
                };
            /*! *****************************************************************************
            Copyright (c) Microsoft Corporation. All rights reserved.
            Licensed under the Apache License, Version 2.0 (the "License"); you may not use
            this file except in compliance with the License. You may obtain a copy of the
            License at http://www.apache.org/licenses/LICENSE-2.0

            THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
            KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
            WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
            MERCHANTABLITY OR NON-INFRINGEMENT.

            See the Apache Version 2.0 License for specific language governing permissions
            and limitations under the License.
            ***************************************************************************** */
            function Ee(t, e) {
                function n() {
                    this.constructor = t
                }
                ye(t, e), t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype, new n)
            }
            var xe, Ce = function() {
                return (Ce = Object.assign || function(t) {
                    for (var e, n = 1, i = arguments.length; n < i; n++)
                        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                    return t
                }).apply(this, arguments)
            };

            function be(t, e, n, i) {
                var r = t,
                    o = [n[0] ? e[0] : i ? e[0] - i[0] : e[0], n[1] ? e[1] : i ? e[1] + i[1] : e[1]];
                return r = Math.max(o[0], r), r = Math.min(o[1], r)
            }

            function we(t, e) {
                return t < e[0] || t > e[1]
            }

            function Te(t, e, n) {
                return n[1] && t > e[1] || n[0] && t < e[0]
            }

            function Se(t, e, n) {
                var i = t,
                    r = e[0],
                    o = e[1],
                    s = o - r;
                return n[1] && t > o && (i = (i - o) % s + r), n[0] && t < r && (i = (i - r) % s + o), i
            }

            function Ie(t) {
                for (var e = [], n = 0, i = t.length; n < i; n++) e.push(t[n]);
                return e
            }

            function Ae(t, e) {
                var n;
                if (void 0 === e && (e = !1), "string" == typeof t) {
                    if (t.match(/^<([a-z]+)\s*([^>]*)>/)) {
                        var i = document.createElement("div");
                        i.innerHTML = t, n = Ie(i.childNodes)
                    } else n = Ie(document.querySelectorAll(t));
                    e || (n = n.length >= 1 ? n[0] : void 0)
                } else t === xe ? n = t : !t.nodeName || 1 !== t.nodeType && 9 !== t.nodeType ? "jQuery" in xe && t instanceof jQuery || t.constructor.prototype.jquery ? n = e ? t.toArray() : t.get(0) : Array.isArray(t) && (n = t.map((function(t) {
                    return Ae(t)
                })), e || (n = n.length >= 1 ? n[0] : void 0)) : n = t;
                return n
            }
            var Re = (xe = "undefined" == typeof window ? {
                    navigator: {
                        userAgent: ""
                    }
                } : window).requestAnimationFrame || xe.webkitRequestAnimationFrame,
                Oe = xe.cancelAnimationFrame || xe.webkitCancelAnimationFrame;
            if (Re && !Oe) {
                var Me = {},
                    ke = Re;
                Re = function(t) {
                    var e = ke((function(n) {
                        Me[e] && t(n)
                    }));
                    return Me[e] = !0, e
                }, Oe = function(t) {
                    delete Me[t]
                }
            } else Re && Oe || (Re = function(t) {
                return xe.setTimeout((function() {
                    t(xe.performance && xe.performance.now && xe.performance.now() || (new Date).getTime())
                }), 16)
            }, Oe = xe.clearTimeout);

            function _e(t, e) {
                var n = {};
                for (var i in t) i && (n[i] = e(t[i], i));
                return n
            }

            function ze(t, e) {
                var n = {};
                for (var i in t) i && e(t[i], i) && (n[i] = t[i]);
                return n
            }

            function Ne(t, e) {
                for (var n in t)
                    if (n && !e(t[n], n)) return !1;
                return !0
            }

            function De(t, e) {
                return Ne(t, (function(t, n) {
                    return t === e[n]
                }))
            }
            var Ve = {};

            function He(t, e) {
                var n, i;
                return Ve[e] || (Ve[e] = (i = (n = e) < 1 ? Math.pow(10, Be(n)) : 1, function(t) {
                    return 0 === n ? 0 : Math.round(Math.round(t / n) * n * i) / i
                })), Ve[e](t)
            }

            function Le(t, e) {
                if (!t || !e) return t;
                var n = "number" == typeof e;
                return _e(t, (function(t, i) {
                    return He(t, n ? e : e[i])
                }))
            }

            function Be(t) {
                if (!isFinite(t)) return 0;
                var e = t + "";
                if (e.indexOf("e") >= 0) {
                    for (var n = 0, i = 1; Math.round(t * i) / i !== t;) i *= 10, n++;
                    return n
                }
                return e.indexOf(".") >= 0 ? e.length - e.indexOf(".") - 1 : 0
            }

            function je(t, e, n) {
                return Math.max(Math.min(t, n), e)
            }
            var Fe = function() {
                    function t(t) {
                        var e = t.options,
                            n = t.itm,
                            i = t.em,
                            r = t.axm;
                        this.options = e, this.itm = n, this.em = i, this.axm = r, this.animationEnd = this.animationEnd.bind(this)
                    }
                    var e = t.prototype;
                    return e.getDuration = function(t, e, n) {
                        var i, r = this;
                        if (void 0 !== n) i = n;
                        else {
                            var o = _e(e, (function(e, n) {
                                return function(t, e) {
                                    var n = Math.sqrt(t / e * 2);
                                    return n < 100 ? 0 : n
                                }(Math.abs(e - t[n]), r.options.deceleration)
                            }));
                            i = Object.keys(o).reduce((function(t, e) {
                                return Math.max(t, o[e])
                            }), -1 / 0)
                        }
                        return je(i, this.options.minimumDuration, this.options.maximumDuration)
                    }, e.createAnimationParam = function(t, e, n) {
                        var i = this.axm.get(),
                            r = t,
                            o = n && n.event || null;
                        return {
                            depaPos: i,
                            destPos: r,
                            duration: je(e, this.options.minimumDuration, this.options.maximumDuration),
                            delta: this.axm.getDelta(i, r),
                            inputEvent: o,
                            input: n && n.input || null,
                            isTrusted: !!o,
                            done: this.animationEnd
                        }
                    }, e.grab = function(t, e) {
                        if (this._animateParam && t.length) {
                            var n = this.axm.get(t),
                                i = this.axm.map(n, (function(t, e) {
                                    return Se(t, e.range, e.circular)
                                }));
                            Ne(i, (function(t, e) {
                                return n[e] === t
                            })) || this.em.triggerChange(i, !1, n, e, !!e), this._animateParam = null, this._raf && (r = this._raf, Oe(r)), this._raf = null, this.em.triggerAnimationEnd(!(!e || !e.event))
                        }
                        var r
                    }, e.getEventInfo = function() {
                        return this._animateParam && this._animateParam.input && this._animateParam.inputEvent ? {
                            input: this._animateParam.input,
                            event: this._animateParam.inputEvent
                        } : null
                    }, e.restore = function(t) {
                        var e = this.axm.get(),
                            n = this.axm.map(e, (function(t, e) {
                                return Math.min(e.range[1], Math.max(e.range[0], t))
                            }));
                        this.animateTo(n, this.getDuration(e, n), t)
                    }, e.animationEnd = function() {
                        var t = this.getEventInfo();
                        this._animateParam = null;
                        var e = this.axm.filter(this.axm.get(), (function(t, e) {
                            return Te(t, e.range, e.circular)
                        }));
                        Object.keys(e).length > 0 && this.setTo(this.axm.map(e, (function(t, e) {
                            return Se(t, e.range, e.circular)
                        }))), this.itm.setInterrupt(!1), this.em.triggerAnimationEnd(!!t), this.axm.isOutside() ? this.restore(t) : this.finish(!!t)
                    }, e.finish = function(t) {
                        this._animateParam = null, this.itm.setInterrupt(!1), this.em.triggerFinish(t)
                    }, e.animateLoop = function(t, e) {
                        if (t.duration) {
                            this._animateParam = Ce({}, t);
                            var n = this._animateParam,
                                i = this,
                                r = n.destPos,
                                o = n.depaPos,
                                s = 0,
                                a = _e(o, (function(t, e) {
                                    return t <= r[e] ? 1 : -1
                                })),
                                u = _e(r, (function(t) {
                                    return t
                                })),
                                l = (new Date).getTime();
                            n.startTime = l,
                                function h() {
                                    i._raf = null;
                                    var c = (new Date).getTime(),
                                        f = (c - n.startTime) / t.duration,
                                        p = i.easing(f),
                                        d = i.axm.map(o, (function(t, e, i) {
                                            var u = f >= 1 ? r[i] : t + n.delta[i] * (p - s),
                                                l = Se(u, e.range, e.circular);
                                            if (u !== l) {
                                                var h = a[i] * (e.range[1] - e.range[0]);
                                                r[i] -= h, o[i] -= h
                                            }
                                            return l
                                        })),
                                        v = !i.em.triggerChange(d, !1, o);
                                    if (o = d, l = c, s = p, p >= 1) return De(r = i.getFinalPos(r, u), i.axm.get(Object.keys(r))) || i.em.triggerChange(r, !0, o), void e();
                                    v ? i.finish(!1) : i._raf = Re(h)
                                }()
                        } else this.em.triggerChange(t.destPos, !0), e()
                    }, e.getFinalPos = function(t, e) {
                        var n = this;
                        return _e(t, (function(t, i) {
                            return t >= e[i] - 1e-6 && t <= e[i] + 1e-6 ? e[i] : He(t, n.getRoundUnit(t, i))
                        }))
                    }, e.getRoundUnit = function(t, e) {
                        var n, i = this.options.round,
                            r = null;
                        if (!i) {
                            var o = this.axm.getAxisOptions(e);
                            n = Math.max(Be(o.range[0]), Be(o.range[1]), Be(t)), r = 1 / Math.pow(10, n)
                        }
                        return r || i
                    }, e.getUserControll = function(t) {
                        var e = t.setTo();
                        return e.destPos = this.axm.get(e.destPos), e.duration = je(e.duration, this.options.minimumDuration, this.options.maximumDuration), e
                    }, e.animateTo = function(t, e, n) {
                        var i = this,
                            r = this.createAnimationParam(t, e, n),
                            o = Ce({}, r.depaPos),
                            s = this.em.triggerAnimationStart(r),
                            a = this.getUserControll(r);
                        if (!s && this.axm.every(a.destPos, (function(t, e) {
                                return Te(t, e.range, e.circular)
                            })) && console.warn("You can't stop the 'animation' event when 'circular' is true."), s && !De(a.destPos, o)) {
                            var u = n && n.event || null;
                            this.animateLoop({
                                depaPos: o,
                                destPos: a.destPos,
                                duration: a.duration,
                                delta: this.axm.getDelta(o, a.destPos),
                                isTrusted: !!u,
                                inputEvent: u,
                                input: n && n.input || null
                            }, (function() {
                                return i.animationEnd()
                            }))
                        }
                    }, e.easing = function(t) {
                        return t > 1 ? 1 : this.options.easing(t)
                    }, e.setTo = function(t, e) {
                        void 0 === e && (e = 0);
                        var n = Object.keys(t);
                        this.grab(n);
                        var i = this.axm.get(n);
                        if (De(t, i)) return this;
                        this.itm.setInterrupt(!0);
                        var r = ze(t, (function(t, e) {
                            return i[e] !== t
                        }));
                        return Object.keys(r).length ? (De(r = this.axm.map(r, (function(t, e) {
                            var n = e.range,
                                i = e.circular;
                            return i && (i[0] || i[1]) ? t : be(t, n, i)
                        })), i) || (e > 0 ? this.animateTo(r, e) : (this.em.triggerChange(r), this.finish(!1))), this) : this
                    }, e.setBy = function(t, e) {
                        return void 0 === e && (e = 0), this.setTo(_e(this.axm.get(Object.keys(t)), (function(e, n) {
                            return e + t[n]
                        })), e)
                    }, t
                }(),
                Xe = function() {
                    function t(t) {
                        this.axes = t
                    }
                    var e = t.prototype;
                    return e.triggerHold = function(t, e) {
                        var n = this.getRoundPos(t).roundPos;
                        this.axes.trigger("hold", {
                            pos: n,
                            input: e.input || null,
                            inputEvent: e.event || null,
                            isTrusted: !0
                        })
                    }, e.triggerRelease = function(t) {
                        var e = this.getRoundPos(t.destPos, t.depaPos),
                            n = e.roundPos,
                            i = e.roundDepa;
                        t.destPos = n, t.depaPos = i, t.setTo = this.createUserControll(t.destPos, t.duration), this.axes.trigger("release", t)
                    }, e.triggerChange = function(t, e, n, i, r) {
                        void 0 === r && (r = !1);
                        var o = this.am,
                            s = o.axm,
                            a = o.getEventInfo(),
                            u = this.getRoundPos(t, n),
                            l = u.roundPos,
                            h = u.roundDepa,
                            c = s.moveTo(l, h),
                            f = i && i.event || a && a.event || null,
                            p = {
                                pos: c.pos,
                                delta: c.delta,
                                holding: r,
                                inputEvent: f,
                                isTrusted: !!f,
                                input: i && i.input || a && a.input || null,
                                set: f ? this.createUserControll(c.pos) : function() {}
                            },
                            d = this.axes.trigger("change", p);
                        return f && s.set(p.set().destPos), d
                    }, e.triggerAnimationStart = function(t) {
                        var e = this.getRoundPos(t.destPos, t.depaPos),
                            n = e.roundPos,
                            i = e.roundDepa;
                        return t.destPos = n, t.depaPos = i, t.setTo = this.createUserControll(t.destPos, t.duration), this.axes.trigger("animationStart", t)
                    }, e.triggerAnimationEnd = function(t) {
                        void 0 === t && (t = !1), this.axes.trigger("animationEnd", {
                            isTrusted: t
                        })
                    }, e.triggerFinish = function(t) {
                        void 0 === t && (t = !1), this.axes.trigger("finish", {
                            isTrusted: t
                        })
                    }, e.createUserControll = function(t, e) {
                        void 0 === e && (e = 0);
                        var n = {
                            destPos: Ce({}, t),
                            duration: e
                        };
                        return function(t, e) {
                            return t && (n.destPos = Ce({}, t)), void 0 !== e && (n.duration = e), n
                        }
                    }, e.setAnimationManager = function(t) {
                        this.am = t
                    }, e.destroy = function() {
                        this.axes.off()
                    }, e.getRoundPos = function(t, e) {
                        var n = this.axes.options.round;
                        return {
                            roundPos: Le(t, n),
                            roundDepa: Le(e, n)
                        }
                    }, t
                }(),
                Ye = function() {
                    function t(t) {
                        this.options = t, this._prevented = !1
                    }
                    var e = t.prototype;
                    return e.isInterrupting = function() {
                        return this.options.interruptable || this._prevented
                    }, e.isInterrupted = function() {
                        return !this.options.interruptable && this._prevented
                    }, e.setInterrupt = function(t) {
                        !this.options.interruptable && (this._prevented = t)
                    }, t
                }(),
                qe = function() {
                    function t(t, e) {
                        var n = this;
                        this.axis = t, this.options = e, this._complementOptions(), this._pos = Object.keys(this.axis).reduce((function(t, e) {
                            return t[e] = n.axis[e].range[0], t
                        }), {})
                    }
                    var e = t.prototype;
                    return e._complementOptions = function() {
                        var t = this;
                        Object.keys(this.axis).forEach((function(e) {
                            t.axis[e] = Ce({
                                range: [0, 100],
                                bounce: [0, 0],
                                circular: [!1, !1]
                            }, t.axis[e]), ["bounce", "circular"].forEach((function(n) {
                                var i = t.axis,
                                    r = i[e][n];
                                /string|number|boolean/.test(typeof r) && (i[e][n] = [r, r])
                            }))
                        }))
                    }, e.getDelta = function(t, e) {
                        var n = this.get(t);
                        return _e(this.get(e), (function(t, e) {
                            return t - n[e]
                        }))
                    }, e.get = function(t) {
                        var e = this;
                        return t && Array.isArray(t) ? t.reduce((function(t, n) {
                            return n && n in e._pos && (t[n] = e._pos[n]), t
                        }), {}) : Ce(Ce({}, this._pos), t || {})
                    }, e.moveTo = function(t, e) {
                        void 0 === e && (e = this._pos);
                        var n = _e(this._pos, (function(n, i) {
                            return i in t && i in e ? t[i] - e[i] : 0
                        }));
                        return this.set(this.map(t, (function(t, e) {
                            return e ? Se(t, e.range, e.circular) : 0
                        }))), {
                            pos: Ce({}, this._pos),
                            delta: n
                        }
                    }, e.set = function(t) {
                        for (var e in t) e && e in this._pos && (this._pos[e] = t[e])
                    }, e.every = function(t, e) {
                        var n = this.axis;
                        return Ne(t, (function(t, i) {
                            return e(t, n[i], i)
                        }))
                    }, e.filter = function(t, e) {
                        var n = this.axis;
                        return ze(t, (function(t, i) {
                            return e(t, n[i], i)
                        }))
                    }, e.map = function(t, e) {
                        var n = this.axis;
                        return _e(t, (function(t, i) {
                            return e(t, n[i], i)
                        }))
                    }, e.isOutside = function(t) {
                        return !this.every(t ? this.get(t) : this._pos, (function(t, e) {
                            return !we(t, e.range)
                        }))
                    }, e.getAxisOptions = function(t) {
                        return this.axis[t]
                    }, t
                }(),
                Ue = function() {
                    function t(t) {
                        var e = t.options,
                            n = t.itm,
                            i = t.em,
                            r = t.axm,
                            o = t.am;
                        this.isOutside = !1, this.moveDistance = null, this.isStopped = !1, this.options = e, this.itm = n, this.em = i, this.axm = r, this.am = o
                    }
                    var e = t.prototype;
                    return e.atOutside = function(t) {
                        var e = this;
                        if (this.isOutside) return this.axm.map(t, (function(t, e) {
                            var n = e.range[0] - e.bounce[0],
                                i = e.range[1] + e.bounce[1];
                            return t > i ? i : t < n ? n : t
                        }));
                        var n = this.am.easing(1e-5) / 1e-5;
                        return this.axm.map(t, (function(t, i) {
                            var r = i.range[0],
                                o = i.range[1],
                                s = i.bounce,
                                a = i.circular;
                            return a && (a[0] || a[1]) ? t : t < r ? r - e.am.easing((r - t) / (s[0] * n)) * s[0] : t > o ? o + e.am.easing((t - o) / (s[1] * n)) * s[1] : t
                        }))
                    }, e.get = function(t) {
                        return this.axm.get(t.axes)
                    }, e.hold = function(t, e) {
                        if (!this.itm.isInterrupted() && t.axes.length) {
                            var n = {
                                input: t,
                                event: e
                            };
                            this.isStopped = !1, this.itm.setInterrupt(!0), this.am.grab(t.axes, n), !this.moveDistance && this.em.triggerHold(this.axm.get(), n), this.isOutside = this.axm.isOutside(t.axes), this.moveDistance = this.axm.get(t.axes)
                        }
                    }, e.change = function(t, e, n) {
                        if (!this.isStopped && this.itm.isInterrupting() && !this.axm.every(n, (function(t) {
                                return 0 === t
                            }))) {
                            var i, r = this.moveDistance || this.axm.get(t.axes);
                            i = _e(r, (function(t, e) {
                                return t + (n[e] || 0)
                            })), this.moveDistance && (this.moveDistance = i), this.isOutside && this.axm.every(r, (function(t, e) {
                                return !we(t, e.range)
                            })) && (this.isOutside = !1), r = this.atOutside(r), i = this.atOutside(i), !this.em.triggerChange(i, !1, r, {
                                input: t,
                                event: e
                            }, !0) && (this.isStopped = !0, this.moveDistance = null, this.am.finish(!1))
                        }
                    }, e.release = function(t, e, n, i) {
                        if (!this.isStopped && this.itm.isInterrupting() && this.moveDistance) {
                            var r = this.axm.get(t.axes),
                                o = this.axm.get(),
                                s = this.axm.get(this.axm.map(n, (function(t, e, n) {
                                    return e.circular && (e.circular[0] || e.circular[1]) ? r[n] + t : be(r[n] + t, e.range, e.circular, e.bounce)
                                }))),
                                a = this.am.getDuration(s, r, i);
                            0 === a && (s = Ce({}, o));
                            var u = {
                                depaPos: o,
                                destPos: s,
                                duration: a,
                                delta: this.axm.getDelta(o, s),
                                inputEvent: e,
                                input: t,
                                isTrusted: !0
                            };
                            this.em.triggerRelease(u), this.moveDistance = null;
                            var l = this.am.getUserControll(u),
                                h = De(l.destPos, o),
                                c = {
                                    input: t,
                                    event: e
                                };
                            h || 0 === l.duration ? (!h && this.em.triggerChange(l.destPos, !1, o, c, !0), this.itm.setInterrupt(!1), this.axm.isOutside() ? this.am.restore(c) : this.em.triggerFinish(!0)) : this.am.animateTo(l.destPos, l.duration, c)
                        }
                    }, t
                }(),
                We = "ontouchstart" in xe && "safari" === Pe().browser.name,
                Ge = function() {
                    if ("undefined" == typeof document) return "";
                    for (var t = (document.head || document.getElementsByTagName("head")[0]).style, e = ["transform", "webkitTransform", "msTransform", "mozTransform"], n = 0, i = e.length; n < i; n++)
                        if (e[n] in t) return e[n];
                    return ""
                }(),
                Ke = function(t) {
                    function e(e, n, i) {
                        void 0 === e && (e = {}), void 0 === n && (n = {});
                        var r = t.call(this) || this;
                        return r.axis = e, r._inputs = [], r.options = Ce({
                            easing: function(t) {
                                return 1 - Math.pow(1 - t, 3)
                            },
                            interruptable: !0,
                            maximumDuration: 1 / 0,
                            minimumDuration: 0,
                            deceleration: 6e-4,
                            round: null
                        }, n), r.itm = new Ye(r.options), r.axm = new qe(r.axis, r.options), r.em = new Xe(r), r.am = new Fe(r), r.io = new Ue(r), r.em.setAnimationManager(r.am), i && r.em.triggerChange(i), r
                    }
                    Ee(e, t);
                    var n = e.prototype;
                    return n.connect = function(t, e) {
                        var n;
                        if (n = "string" == typeof t ? t.split(" ") : t.concat(), ~this._inputs.indexOf(e) && this.disconnect(e), "hammer" in e) {
                            var i = this._inputs.filter((function(t) {
                                return t.hammer && t.element === e.element
                            }));
                            i.length && (e.hammer = i[0].hammer)
                        }
                        return e.mapAxes(n), e.connect(this.io), this._inputs.push(e), this
                    }, n.disconnect = function(t) {
                        if (t) {
                            var e = this._inputs.indexOf(t);
                            e >= 0 && (this._inputs[e].disconnect(), this._inputs.splice(e, 1))
                        } else this._inputs.forEach((function(t) {
                            return t.disconnect()
                        })), this._inputs = [];
                        return this
                    }, n.get = function(t) {
                        return this.axm.get(t)
                    }, n.setTo = function(t, e) {
                        return void 0 === e && (e = 0), this.am.setTo(t, e), this
                    }, n.setBy = function(t, e) {
                        return void 0 === e && (e = 0), this.am.setBy(t, e), this
                    }, n.isBounceArea = function(t) {
                        return this.axm.isOutside(t)
                    }, n.destroy = function() {
                        this.disconnect(), this.em.destroy()
                    }, e.VERSION = "2.8.0", e.TRANSFORM = Ge, e.DIRECTION_NONE = 1, e.DIRECTION_LEFT = 2, e.DIRECTION_RIGHT = 4, e.DIRECTION_UP = 8, e.DIRECTION_DOWN = 16, e.DIRECTION_HORIZONTAL = 6, e.DIRECTION_VERTICAL = 24, e.DIRECTION_ALL = 30, e
                }(r),
                Ze = "PointerEvent" in xe || "MSPointerEvent" in xe,
                Je = "ontouchstart" in xe,
                Qe = "_EGJS_AXES_INPUTTYPE_";

            function $e(t, e) {
                return e.reduce((function(e, n, i) {
                    return t[i] && (e[t[i]] = n), e
                }), {})
            }

            function tn(t, e) {
                try {
                    return new Ut(t, Ce({}, e))
                } catch (t) {
                    return null
                }
            }

            function en(t) {
                void 0 === t && (t = []);
                var e = !1,
                    n = !1,
                    i = !1;
                return t.forEach((function(t) {
                    switch (t) {
                        case "mouse":
                            n = !0;
                            break;
                        case "touch":
                            e = Je;
                            break;
                        case "pointer":
                            i = Ze
                    }
                })), i ? Pt : e && n ? Rt : e ? Ct : n ? Tt : null
            }

            function nn(t, e, n) {
                return n ? !!(30 === e || e & t && n & t) : !!(e & t)
            }
            var rn = function() {
                    function t(t, e) {
                        if (this.axes = [], this.hammer = null, this.element = null, this.panRecognizer = null, this.isRightEdge = !1, this.rightEdgeTimer = 0, this.panFlag = !1, void 0 === Ut) throw new Error("The Hammerjs must be loaded before eg.Axes.PanInput.\nhttp://hammerjs.github.io/");
                        this.element = Ae(t), this.options = Ce({
                            inputType: ["touch", "mouse", "pointer"],
                            scale: [1, 1],
                            thresholdAngle: 45,
                            threshold: 0,
                            iOSEdgeSwipeThreshold: 30,
                            releaseOnScroll: !1,
                            hammerManagerOptions: {
                                cssProps: {
                                    userSelect: "none",
                                    touchSelect: "none",
                                    touchCallout: "none",
                                    userDrag: "none"
                                }
                            }
                        }, e), this.onHammerInput = this.onHammerInput.bind(this), this.onPanmove = this.onPanmove.bind(this), this.onPanend = this.onPanend.bind(this)
                    }
                    var e = t.prototype;
                    return e.mapAxes = function(t) {
                        var e = !!t[0],
                            n = !!t[1];
                        this._direction = e && n ? 30 : e ? 6 : n ? 24 : 1, this.axes = t
                    }, e.connect = function(t) {
                        var e = {
                            direction: this._direction,
                            threshold: this.options.threshold
                        };
                        if (this.hammer) this.removeRecognizer(), this.dettachEvent();
                        else {
                            var n = this.element[Qe];
                            n || (n = String(Math.round(Math.random() * (new Date).getTime())));
                            var i = en(this.options.inputType);
                            if (!i) throw new Error("Wrong inputType parameter!");
                            this.hammer = tn(this.element, Ce({
                                inputClass: i
                            }, this.options.hammerManagerOptions)), this.element[Qe] = n
                        }
                        return this.panRecognizer = new Ht(e), this.hammer.add(this.panRecognizer), this.attachEvent(t), this
                    }, e.disconnect = function() {
                        return this.removeRecognizer(), this.hammer && this.dettachEvent(), this._direction = 1, this
                    }, e.destroy = function() {
                        this.disconnect(), this.hammer && 0 === this.hammer.recognizers.length && this.hammer.destroy(), delete this.element[Qe], this.element = null, this.hammer = null
                    }, e.enable = function() {
                        return this.hammer && (this.hammer.get("pan").options.enable = !0), this
                    }, e.disable = function() {
                        return this.hammer && (this.hammer.get("pan").options.enable = !1), this
                    }, e.isEnable = function() {
                        return !(!this.hammer || !this.hammer.get("pan").options.enable)
                    }, e.removeRecognizer = function() {
                        this.hammer && this.panRecognizer && (this.hammer.remove(this.panRecognizer), this.panRecognizer = null)
                    }, e.onHammerInput = function(t) {
                        if (this.isEnable())
                            if (t.isFirst) {
                                if (this.panFlag = !1, !1 !== t.srcEvent.cancelable) {
                                    var e = this.options.iOSEdgeSwipeThreshold;
                                    this.observer.hold(this, t), this.isRightEdge = We && t.center.x > window.innerWidth - e, this.panFlag = !0
                                }
                            } else t.isFinal && this.onPanend(t)
                    }, e.onPanmove = function(t) {
                        var e = this;
                        if (this.panFlag) {
                            var n = this.options,
                                i = n.iOSEdgeSwipeThreshold,
                                r = n.releaseOnScroll,
                                o = function(t, e) {
                                    if (e < 0 || e > 90) return 1;
                                    var n = Math.abs(t);
                                    return n > e && n < 180 - e ? 24 : 6
                                }(t.angle, this.options.thresholdAngle),
                                s = this.hammer.session.prevInput;
                            if (!r || t.srcEvent.cancelable) {
                                if (s && We) {
                                    if (t.center.x < 0) return void this.onPanend(Ce(Ce({}, s), {
                                        velocityX: 0,
                                        velocityY: 0,
                                        offsetX: 0,
                                        offsetY: 0
                                    }));
                                    this.isRightEdge && (clearTimeout(this.rightEdgeTimer), t.deltaX < -i ? this.isRightEdge = !1 : this.rightEdgeTimer = window.setTimeout((function() {
                                        e.onPanend(Ce(Ce({}, s), {
                                            velocityX: 0,
                                            velocityY: 0,
                                            offsetX: 0,
                                            offsetY: 0
                                        }))
                                    }), 100))
                                }
                                s ? (t.offsetX = t.deltaX - s.deltaX, t.offsetY = t.deltaY - s.deltaY) : (t.offsetX = 0, t.offsetY = 0);
                                var a = this.getOffset([t.offsetX, t.offsetY], [nn(6, this._direction, o), nn(24, this._direction, o)]),
                                    u = a.some((function(t) {
                                        return 0 !== t
                                    }));
                                if (u) {
                                    var l = t.srcEvent;
                                    !1 !== l.cancelable && l.preventDefault(), l.stopPropagation()
                                }
                                t.preventSystemEvent = u, u && this.observer.change(this, t, $e(this.axes, a))
                            } else this.onPanend(Ce(Ce({}, t), {
                                velocityX: 0,
                                velocityY: 0,
                                offsetX: 0,
                                offsetY: 0
                            }))
                        }
                    }, e.onPanend = function(t) {
                        if (this.panFlag) {
                            clearTimeout(this.rightEdgeTimer), this.panFlag = !1;
                            var e, n, i, r, o = this.getOffset([Math.abs(t.velocityX) * (t.deltaX < 0 ? -1 : 1), Math.abs(t.velocityY) * (t.deltaY < 0 ? -1 : 1)], [nn(6, this._direction), nn(24, this._direction)]);
                            e = o, n = this.observer.options.deceleration, i = Math.sqrt(e[0] * e[0] + e[1] * e[1]), r = Math.abs(i / -n), o = [e[0] / 2 * r, e[1] / 2 * r], this.observer.release(this, t, $e(this.axes, o))
                        }
                    }, e.attachEvent = function(t) {
                        this.observer = t, this.hammer.on("hammer.input", this.onHammerInput).on("panstart panmove", this.onPanmove)
                    }, e.dettachEvent = function() {
                        this.hammer.off("hammer.input", this.onHammerInput).off("panstart panmove", this.onPanmove), this.observer = null
                    }, e.getOffset = function(t, e) {
                        var n = [0, 0],
                            i = this.options.scale;
                        return e[0] && (n[0] = t[0] * i[0]), e[1] && (n[1] = t[1] * i[1]), n
                    }, t
                }(),
                on = Ke,
                sn = function(t, e) {
                    return (sn = Object.setPrototypeOf || {
                            __proto__: []
                        }
                        instanceof Array && function(t, e) {
                            t.__proto__ = e
                        } || function(t, e) {
                            for (var n in e) e.hasOwnProperty(n) && (t[n] = e[n])
                        })(t, e)
                };

            function an(t, e) {
                function n() {
                    this.constructor = t
                }
                sn(t, e), t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype, new n)
            }

            function un() {
                for (var t = 0, e = 0, n = arguments.length; e < n; e++) t += arguments[e].length;
                var i = Array(t),
                    r = 0;
                for (e = 0; e < n; e++)
                    for (var o = arguments[e], s = 0, a = o.length; s < a; s++, r++) i[r] = o[s];
                return i
            }
            var ln = "snap",
                hn = "freeScroll",
                cn = {
                    snap: {
                        type: "snap",
                        count: 1
                    },
                    freeScroll: {
                        type: "freeScroll"
                    }
                },
                fn = "undefined" != typeof document,
                pn = {
                    classPrefix: "eg-flick",
                    deceleration: .0075,
                    horizontal: !0,
                    circular: !1,
                    infinite: !1,
                    infiniteThreshold: 0,
                    lastIndex: 1 / 0,
                    threshold: 40,
                    duration: 100,
                    panelEffect: function(t) {
                        return 1 - Math.pow(1 - t, 3)
                    },
                    defaultIndex: 0,
                    inputType: ["touch", "mouse"],
                    thresholdAngle: 45,
                    bounce: 10,
                    autoResize: !1,
                    adaptive: !1,
                    zIndex: 2e3,
                    bound: !1,
                    overflow: !1,
                    hanger: "50%",
                    anchor: "50%",
                    gap: 0,
                    moveType: cn.snap,
                    useOffset: !1,
                    isEqualSize: !1,
                    isConstantSize: !1,
                    renderOnlyVisible: !1,
                    renderExternal: !1,
                    resizeOnContentsReady: !1,
                    iOSEdgeSwipeThreshold: 30,
                    collectStatistics: !0
                },
                dn = {
                    position: "relative",
                    zIndex: pn.zIndex,
                    overflow: "hidden"
                },
                vn = {
                    width: "100%",
                    height: "100%",
                    willChange: "transform"
                },
                gn = {
                    position: "absolute"
                },
                mn = {
                    HOLD_START: "holdStart",
                    HOLD_END: "holdEnd",
                    MOVE_START: "moveStart",
                    MOVE: "move",
                    MOVE_END: "moveEnd",
                    CHANGE: "change",
                    RESTORE: "restore",
                    SELECT: "select",
                    NEED_PANEL: "needPanel",
                    VISIBLE_CHANGE: "visibleChange",
                    CONTENT_ERROR: "contentError"
                },
                Pn = {
                    HOLD: "hold",
                    CHANGE: "change",
                    RELEASE: "release",
                    ANIMATION_END: "animationEnd",
                    FINISH: "finish"
                },
                yn = 0,
                En = 1,
                xn = 2,
                Cn = 3,
                bn = 4,
                wn = {
                    PREV: "PREV",
                    NEXT: "NEXT"
                },
                Tn = {
                    prev: !0,
                    next: !0,
                    moveTo: !0,
                    getIndex: !0,
                    getAllPanels: !0,
                    getCurrentPanel: !0,
                    getElement: !0,
                    getSize: !0,
                    getPanel: !0,
                    getPanelCount: !0,
                    getStatus: !0,
                    getVisiblePanels: !0,
                    enableInput: !0,
                    disableInput: !0,
                    destroy: !0,
                    resize: !0,
                    setStatus: !0,
                    isPlaying: !0
                },
                Sn = function() {
                    var t = {
                        webkitTransform: "-webkit-transform",
                        msTransform: "-ms-transform",
                        MozTransform: "-moz-transform",
                        OTransform: "-o-transform",
                        transform: "transform"
                    };
                    if (!fn) return {
                        name: t.transform,
                        has3d: !0
                    };
                    var e = document.documentElement.style,
                        n = "";
                    for (var i in t) i in e && (n = i);
                    if (!n) throw new Error("Browser doesn't support CSS3 2D Transforms.");
                    var r = document.createElement("div");
                    document.documentElement.insertBefore(r, null), r.style[n] = "translate3d(1px, 1px, 1px)";
                    var o = window.getComputedStyle(r).getPropertyValue(t[n]);
                    r.parentElement.removeChild(r);
                    var s = {
                        name: n,
                        has3d: o.length > 0 && "none" !== o
                    };
                    return Sn = function() {
                        return s
                    }, s
                },
                In = Sn();

            function An(t) {
                for (var e = [], n = 1; n < arguments.length; n++) e[n - 1] = arguments[n];
                return e.forEach((function(e) {
                    Object.keys(e).forEach((function(n) {
                        var i = e[n];
                        t[n] = i
                    }))
                })), t
            }

            function Rn(t) {
                Array.isArray(t) || (t = [t]);
                var e = [];
                return t.forEach((function(t) {
                    if (On(t)) {
                        var n = document.createElement("div");
                        for (n.innerHTML = t, e.push.apply(e, Nn(n.children)); n.firstChild;) n.removeChild(n.firstChild)
                    } else e.push(t)
                })), e
            }

            function On(t) {
                return "string" == typeof t
            }

            function Mn(t, e) {
                return t.classList ? t.classList.contains(e) : t.className.split(" ").indexOf(e) >= 0
            }

            function kn(t, e) {
                Object.keys(e).forEach((function(n) {
                    t.style[n] = e[n]
                }))
            }

            function _n(t, e, n) {
                return Math.max(Math.min(t, n), e)
            }

            function zn(t, e, n) {
                return t >= e && t <= n
            }

            function Nn(t) {
                return [].slice.call(t)
            }

            function Dn(t, e, n) {
                var i = null != n ? n : e / 2,
                    r = /(?:(\+|\-)\s*)?(\d+(?:\.\d+)?(%|px)?)/g;
                if ("number" == typeof t) return _n(t, 0, e);
                for (var o = 0, s = 0, a = r.exec(t); null != a;) {
                    var u = a[1],
                        l = a[2],
                        h = a[3],
                        c = parseFloat(l);
                    if (o <= 0 && (u = u || "+"), !u) return i;
                    "%" === h && (c = c / 100 * e), s += "+" === u ? c : -c, ++o, a = r.exec(t)
                }
                return 0 === o ? i : _n(s, 0, e)
            }

            function Vn(t, e) {
                var n = e[0],
                    i = e[1],
                    r = e[2];
                return t > i && r - i ? (t - i) / (r - i) : t < i && i - n ? (t - i) / (i - n) : t !== i && r - n ? (t - n) / (r - n) : 0
            }

            function Hn(t, e) {
                for (var n = 0; n < t.length; n += 1) {
                    var i = t[n];
                    if (null != i && e(i)) return n
                }
                return -1
            }

            function Ln(t) {
                for (var e = [], n = 0; n < t; n += 1) e[n] = n;
                return e
            }

            function Bn(t, e, n, i) {
                var r = i ? n - e + 1 : n - e;
                if (t < e) t = n - (i ? (e - t - 1) % r : (e - t) % r);
                else if (t > n) {
                    t = e + (i ? (t - n - 1) % r : (t - n) % r)
                }
                return t
            }

            function jn(t, e) {
                e.className ? t.setAttribute("class", e.className) : t.removeAttribute("class"), e.style ? t.setAttribute("style", e.style) : t.removeAttribute("style")
            }

            function Fn(t, e) {
                Object.keys(Tn).forEach((function(n) {
                    t[n] || (t[n] = function() {
                        for (var t, i = [], r = 0; r < arguments.length; r++) i[r] = arguments[r];
                        var o = (t = this[e])[n].apply(t, i);
                        return o === this[e] ? this : o
                    })
                }))
            }

            function Xn(t, e) {
                var n;
                if (e) n = {
                    x: 0,
                    y: 0,
                    width: t.offsetWidth,
                    height: t.offsetHeight
                };
                else {
                    var i = t.getBoundingClientRect();
                    n = {
                        x: i.left,
                        y: i.top,
                        width: i.width,
                        height: i.height
                    }
                }
                return n
            }
            var Yn = function() {
                    function t(t, e, n) {
                        this.viewport = n, this.prevSibling = null, this.nextSibling = null, this.clonedPanels = [], this.state = {
                            index: e,
                            position: 0,
                            relativeAnchorPosition: 0,
                            size: 0,
                            isClone: !1,
                            isVirtual: !1,
                            cloneIndex: -1,
                            originalStyle: {
                                className: "",
                                style: ""
                            },
                            cachedBbox: null
                        }, this.setElement(t)
                    }
                    var e = t.prototype;
                    return e.resize = function(t) {
                        var e = this.state,
                            n = this.viewport.options,
                            i = t || this.getBbox();
                        this.state.cachedBbox = i;
                        var r = e.size;
                        e.size = n.horizontal ? i.width : i.height, r !== e.size && (e.relativeAnchorPosition = Dn(n.anchor, e.size)), e.isClone || this.clonedPanels.forEach((function(t) {
                            var n = t.state;
                            n.size = e.size, n.cachedBbox = e.cachedBbox, n.relativeAnchorPosition = e.relativeAnchorPosition
                        }))
                    }, e.unCacheBbox = function() {
                        this.state.cachedBbox = null
                    }, e.getProgress = function() {
                        var t = this.viewport,
                            e = t.options,
                            n = t.panelManager.getPanelCount(),
                            i = t.getScrollAreaSize();
                        return (e.circular ? Math.floor(this.getPosition() / i) * n : 0) + this.getIndex() - t.getCurrentProgress()
                    }, e.getOutsetProgress = function() {
                        var t = this.viewport,
                            e = [-this.getSize(), t.getRelativeHangerPosition() - this.getRelativeAnchorPosition(), t.getSize()];
                        return Vn(this.getPosition() - t.getCameraPosition(), e)
                    }, e.getVisibleRatio = function() {
                        var t = this.viewport,
                            e = this.getSize(),
                            n = this.getPosition() - t.getCameraPosition(),
                            i = n + e,
                            r = Math.min(t.getSize(), i) - Math.max(n, 0);
                        return r >= 0 ? r / e : 0
                    }, e.focus = function(t) {
                        var e = this.viewport,
                            n = e.getCurrentPanel();
                        if (e.getHangerPosition() !== this.getAnchorPosition() && n) {
                            var i = n.getPosition() === this.getPosition() ? "" : mn.CHANGE;
                            e.moveTo(this, e.findEstimatedPosition(this), i, null, t)
                        }
                    }, e.update = function(t, e) {
                        void 0 === t && (t = null), void 0 === e && (e = !0);
                        var n = this.getIdenticalPanels();
                        t && n.forEach((function(e) {
                            t(e.getElement())
                        })), e && (n.forEach((function(t) {
                            t.unCacheBbox()
                        })), this.viewport.addVisiblePanel(this), this.viewport.resize())
                    }, e.prev = function() {
                        var t = this.viewport.options,
                            e = this.prevSibling;
                        if (!e) return null;
                        var n = this.getIndex(),
                            i = this.getPosition(),
                            r = e.getIndex(),
                            o = e.getPosition(),
                            s = e.getSize(),
                            a = n - r > 1,
                            u = t.infinite && n > 0 && r > n;
                        if (a || u) return null;
                        var l = i - s - t.gap,
                            h = e;
                        return o !== l && (h = e.clone(e.getCloneIndex(), !0)).setPosition(l), h
                    }, e.next = function() {
                        var t = this.viewport,
                            e = t.options,
                            n = this.nextSibling,
                            i = t.panelManager.getLastIndex();
                        if (!n) return null;
                        var r = this.getIndex(),
                            o = this.getPosition(),
                            s = n.getIndex(),
                            a = n.getPosition(),
                            u = s - r > 1,
                            l = e.infinite && r < i && s < r;
                        if (u || l) return null;
                        var h = o + this.getSize() + e.gap,
                            c = n;
                        return a !== h && (c = n.clone(n.getCloneIndex(), !0)).setPosition(h), c
                    }, e.insertBefore = function(t) {
                        var e = this.viewport,
                            n = Rn(t),
                            i = e.panelManager.firstPanel(),
                            r = this.prevSibling,
                            o = r && i.getIndex() !== this.getIndex() ? Math.max(r.getIndex() + 1, this.getIndex() - n.length) : Math.max(this.getIndex() - n.length, 0);
                        return e.insert(o, n)
                    }, e.insertAfter = function(t) {
                        return this.viewport.insert(this.getIndex() + 1, t)
                    }, e.remove = function() {
                        return this.viewport.remove(this.getIndex()), this
                    }, e.destroy = function(t) {
                        if (!t.preserveUI) {
                            var e = this.state.originalStyle;
                            jn(this.element, e)
                        }
                        for (var n in this) this[n] = null
                    }, e.getElement = function() {
                        return this.element
                    }, e.getAnchorPosition = function() {
                        return this.state.position + this.state.relativeAnchorPosition
                    }, e.getRelativeAnchorPosition = function() {
                        return this.state.relativeAnchorPosition
                    }, e.getIndex = function() {
                        return this.state.index
                    }, e.getPosition = function() {
                        return this.state.position
                    }, e.getSize = function() {
                        return this.state.size
                    }, e.getBbox = function() {
                        var t = this.state,
                            e = this.viewport,
                            n = this.element,
                            i = e.options;
                        if (n) {
                            if (!t.cachedBbox) {
                                var r = Boolean(n.parentNode),
                                    o = e.getCameraElement();
                                r || (o.appendChild(n), e.addVisiblePanel(this)), t.cachedBbox = Xn(n, i.useOffset), !r && e.options.renderExternal && o.removeChild(n)
                            }
                        } else t.cachedBbox = {
                            x: 0,
                            y: 0,
                            width: 0,
                            height: 0
                        };
                        return t.cachedBbox
                    }, e.isClone = function() {
                        return this.state.isClone
                    }, e.getOverlappedClass = function(t) {
                        for (var e = this.element, n = 0, i = t; n < i.length; n++) {
                            var r = i[n];
                            if (Mn(e, r)) return r
                        }
                    }, e.getCloneIndex = function() {
                        return this.state.cloneIndex
                    }, e.getClonedPanels = function() {
                        return this.state.isClone ? this.original.getClonedPanels() : this.clonedPanels
                    }, e.getIdenticalPanels = function() {
                        return this.state.isClone ? this.original.getIdenticalPanels() : un([this], this.clonedPanels)
                    }, e.getOriginalPanel = function() {
                        return this.state.isClone ? this.original : this
                    }, e.setIndex = function(t) {
                        this.state.index = t, this.clonedPanels.forEach((function(e) {
                            return e.state.index = t
                        }))
                    }, e.setPosition = function(t) {
                        return this.state.position = t, this
                    }, e.setPositionCSS = function(t) {
                        if (void 0 === t && (t = 0), this.element) {
                            var e = this.state,
                                n = e.position,
                                i = this.viewport.options,
                                r = this.element.style,
                                o = i.horizontal ? r.left : r.top,
                                s = n - t + "px";
                            e.isVirtual || o === s || (i.horizontal ? r.left = s : r.top = s)
                        }
                    }, e.clone = function(e, n, i) {
                        void 0 === n && (n = !1);
                        var r = this.state,
                            o = this.viewport,
                            s = i;
                        !s && this.element && (s = n ? this.element : this.element.cloneNode(!0));
                        var a = new t(s, r.index, o),
                            u = a.state;
                        return a.original = r.isClone ? this.original : this, u.isClone = !0, u.isVirtual = n, u.cloneIndex = e, u.size = r.size, u.relativeAnchorPosition = r.relativeAnchorPosition, u.originalStyle = r.originalStyle, u.cachedBbox = r.cachedBbox, n ? (a.prevSibling = this.prevSibling, a.nextSibling = this.nextSibling) : this.clonedPanels.push(a), a
                    }, e.removeElement = function() {
                        if (!this.viewport.options.renderExternal) {
                            var t = this.element;
                            t.parentNode && t.parentNode.removeChild(t)
                        }
                        this.state.isClone || this.removeClonedPanelsAfter(0)
                    }, e.removeClonedPanelsAfter = function(t) {
                        var e = this.viewport.options,
                            n = this.clonedPanels.splice(t);
                        e.renderExternal || n.forEach((function(t) {
                            t.removeElement()
                        }))
                    }, e.setElement = function(t) {
                        if (t) {
                            var e = this.element;
                            if (t !== e) {
                                var n = this.viewport.options;
                                if (e) n.horizontal ? t.style.left = e.style.left : t.style.top = e.style.top;
                                else {
                                    var i = this.state.originalStyle;
                                    i.className = t.getAttribute("class"), i.style = t.getAttribute("style")
                                }
                                this.element = t, n.classPrefix && function(t, e) {
                                    t.classList ? t.classList.add(e) : Mn(t, e) || (t.className = (t.className + " " + e).replace(/\s{2,}/g, " "))
                                }(t, n.classPrefix + "-panel"), kn(this.element, gn)
                            }
                        }
                    }, t
                }(),
                qn = function() {
                    function t(t, e) {
                        this.cameraElement = t, this.panels = [], this.clones = [], this.range = {
                            min: -1,
                            max: -1
                        }, this.length = 0, this.cloneCount = 0, this.options = e, this.lastIndex = e.lastIndex
                    }
                    var e = t.prototype;
                    return e.firstPanel = function() {
                        return this.panels[this.range.min]
                    }, e.lastPanel = function() {
                        return this.panels[this.range.max]
                    }, e.allPanels = function() {
                        return un(this.panels, this.clones.reduce((function(t, e) {
                            return un(t, e)
                        }), []))
                    }, e.originalPanels = function() {
                        return this.panels
                    }, e.clonedPanels = function() {
                        return this.clones
                    }, e.replacePanels = function(t, e) {
                        this.panels = t, this.clones = e, this.range = {
                            min: Hn(t, (function(t) {
                                return Boolean(t)
                            })),
                            max: t.length - 1
                        }, this.length = t.filter((function(t) {
                            return Boolean(t)
                        })).length
                    }, e.has = function(t) {
                        return !!this.panels[t]
                    }, e.get = function(t) {
                        return this.panels[t]
                    }, e.getPanelCount = function() {
                        return this.length
                    }, e.getLastIndex = function() {
                        return this.lastIndex
                    }, e.getRange = function() {
                        return this.range
                    }, e.getCloneCount = function() {
                        return this.cloneCount
                    }, e.setLastIndex = function(t) {
                        this.lastIndex = t;
                        var e = this.firstPanel(),
                            n = this.lastPanel();
                        if (e && n) {
                            var i = this.range;
                            if (n.getIndex() > t) {
                                var r = this.panels.splice(t + 1);
                                this.length -= r.length;
                                var o = r.filter((function(t) {
                                    return !!t
                                }))[0].prevSibling;
                                o ? i.max = o.getIndex() : (i.min = -1, i.max = -1), this.shouldRender() && r.forEach((function(t) {
                                    return t.removeElement()
                                }))
                            }
                        }
                    }, e.setCloneCount = function(t) {
                        this.cloneCount = t
                    }, e.insert = function(t, e) {
                        var n = this.panels,
                            i = this.range,
                            r = this.options.circular,
                            o = this.lastIndex,
                            s = this.findFirstPanelFrom(t),
                            a = this.firstPanel(),
                            u = s ? s.getElement() : r && a ? a.getClonedPanels()[0].getElement() : null;
                        this.insertNewPanels(e, u);
                        var l = e.length;
                        if (t > i.max) e.forEach((function(e, i) {
                            n[t + i] = e
                        }));
                        else {
                            var h = n.slice(t, t + e.length),
                                c = Hn(h, (function(t) {
                                    return !!t
                                }));
                            if (c < 0 && (c = h.length), l = e.length - c, n.splice.apply(n, un([t, c], e)), n.length > o + 1) {
                                var f = n.splice(o + 1).filter((function(t) {
                                    return Boolean(t)
                                }));
                                this.length -= f.length;
                                var p = o - Hn(this.panels.concat().reverse(), (function(t) {
                                    return !!t
                                }));
                                this.panels.splice(p + 1), this.range.max = p, this.shouldRender() && f.forEach((function(t) {
                                    return t.removeElement()
                                }))
                            }
                        }
                        if (l > 0 && n.slice(t + e.length).forEach((function(t) {
                                t.setIndex(t.getIndex() + l)
                            })), this.length += e.length, this.updateIndex(t), r) {
                            this.addNewClones(t, e, e.length - l, s);
                            var d = this.clones,
                                v = this.panels.length;
                            d[0] && d[0].length > o + 1 && d.forEach((function(t) {
                                t.splice(v)
                            }))
                        }
                        return l
                    }, e.replace = function(t, e) {
                        var n = this.panels,
                            i = this.range,
                            r = this.options.circular,
                            o = this.findFirstPanelFrom(t + e.length),
                            s = this.firstPanel(),
                            a = o ? o.getElement() : r && s ? s.getClonedPanels()[0].getElement() : null;
                        this.insertNewPanels(e, a), t > i.max && (n[t] = null);
                        var u = n.splice.apply(n, un([t, e.length], e)),
                            l = u.filter((function(t) {
                                return Boolean(t)
                            })).length;
                        return this.length += e.length - l, this.updateIndex(t), r && this.addNewClones(t, e, e.length, o), this.shouldRender() && u.forEach((function(t) {
                            return t && t.removeElement()
                        })), u
                    }, e.remove = function(t, e) {
                        void 0 === e && (e = 1);
                        var n = this.options.circular,
                            i = this.panels,
                            r = this.clones;
                        e = Math.max(e, 0);
                        var o = i.splice(t, e).filter((function(t) {
                            return !!t
                        }));
                        this.shouldRender() && o.forEach((function(t) {
                            return t.removeElement()
                        })), n && r.forEach((function(n) {
                            n.splice(t, e)
                        })), i.slice(t).forEach((function(t) {
                            t.setIndex(t.getIndex() - e)
                        }));
                        var s = i.length - 1;
                        if (!i[s]) {
                            var a = Hn(i.concat().reverse(), (function(t) {
                                return !!t
                            }));
                            s = a < 0 ? -1 : s - a, i.splice(s + 1), n && r.forEach((function(t) {
                                t.splice(s + 1)
                            }))
                        }
                        return this.range = {
                            min: Hn(i, (function(t) {
                                return !!t
                            })),
                            max: s
                        }, this.length -= o.length, this.length <= 0 && (this.clones = [], this.cloneCount = 0), o
                    }, e.chainAllPanels = function() {
                        var t = this.allPanels().filter((function(t) {
                                return !!t
                            })),
                            e = t.length;
                        if (!(e <= 1)) {
                            t.slice(1, t.length - 1).forEach((function(e, n) {
                                var i = t[n],
                                    r = t[n + 2];
                                e.prevSibling = i, e.nextSibling = r
                            }));
                            var n = t[0],
                                i = t[e - 1];
                            n.prevSibling = null, n.nextSibling = t[1], i.prevSibling = t[e - 2], i.nextSibling = null, this.options.circular && (n.prevSibling = i, i.nextSibling = n)
                        }
                    }, e.insertClones = function(t, e, n, i) {
                        void 0 === i && (i = 0);
                        var r = this.clones,
                            o = this.lastIndex;
                        if (r[t]) {
                            var s = r[t];
                            e >= s.length ? n.forEach((function(t, n) {
                                s[e + n] = t
                            })) : (s.splice.apply(s, un([e, i], n)), n.length > o + 1 && n.splice(o + 1))
                        } else {
                            var a = [];
                            n.forEach((function(t, n) {
                                a[e + n] = t
                            })), r[t] = a
                        }
                    }, e.removeClonesAfter = function(t) {
                        this.panels.forEach((function(e) {
                            e.removeClonedPanelsAfter(t)
                        })), this.clones.splice(t)
                    }, e.findPanelOf = function(t) {
                        for (var e = 0, n = this.allPanels(); e < n.length; e++) {
                            var i = n[e];
                            if (i)
                                if (i.getElement().contains(t)) return i
                        }
                    }, e.findFirstPanelFrom = function(t) {
                        for (var e = 0, n = this.panels.slice(t); e < n.length; e++) {
                            var i = n[e];
                            if (i && i.getIndex() >= t && i.getElement().parentNode) return i
                        }
                    }, e.addNewClones = function(t, e, n, i) {
                        for (var r = this, o = this.cameraElement, s = this.getCloneCount(), a = this.lastPanel(), u = a ? a.getClonedPanels() : [], l = i ? i.getClonedPanels() : [], h = function(i) {
                                var s = l[i],
                                    a = u[i],
                                    h = s ? s.getElement() : a ? a.getElement().nextElementSibling : null,
                                    f = e.map((function(t) {
                                        var e = t.clone(i);
                                        return r.shouldRender() && o.insertBefore(e.getElement(), h), e
                                    }));
                                c.insertClones(i, t, f, n)
                            }, c = this, f = 0, p = Ln(s); f < p.length; f++) {
                            h(p[f])
                        }
                    }, e.updateIndex = function(t) {
                        var e = this.panels,
                            n = this.range,
                            i = e.length - 1;
                        i > n.max && (n.max = i), (t < n.min || n.min < 0) && (n.min = t)
                    }, e.insertNewPanels = function(t, e) {
                        if (this.shouldRender()) {
                            var n = document.createDocumentFragment();
                            t.forEach((function(t) {
                                return n.appendChild(t.getElement())
                            })), this.cameraElement.insertBefore(n, e)
                        }
                    }, e.shouldRender = function() {
                        var t = this.options;
                        return !t.renderExternal && !t.renderOnlyVisible
                    }, t
                }(),
                Un = function() {
                    function t() {
                        this.delta = 0, this.direction = null, this.targetPanel = null, this.lastPosition = 0
                    }
                    var e = t.prototype;
                    return e.onEnter = function(t) {
                        this.delta = t.delta, this.direction = t.direction, this.targetPanel = t.targetPanel, this.lastPosition = t.lastPosition
                    }, e.onExit = function(t) {}, e.onHold = function(t, e) {}, e.onChange = function(t, e) {}, e.onRelease = function(t, e) {}, e.onAnimationEnd = function(t, e) {}, e.onFinish = function(t, e) {}, t
                }(),
                Wn = function(t) {
                    function e() {
                        var e = null !== t && t.apply(this, arguments) || this;
                        return e.type = yn, e.holding = !1, e.playing = !1, e
                    }
                    an(e, t);
                    var n = e.prototype;
                    return n.onEnter = function() {
                        this.direction = null, this.targetPanel = null, this.delta = 0, this.lastPosition = 0
                    }, n.onHold = function(t, e) {
                        var n = e.flicking,
                            i = e.viewport,
                            r = e.triggerEvent,
                            o = e.transitTo;
                        if (n.getPanelCount() <= 0) return i.options.infinite && i.moveCamera(i.getCameraPosition(), t), void o(bn);
                        this.lastPosition = i.getCameraPosition(), r(mn.HOLD_START, t, !0).onSuccess((function() {
                            o(En)
                        })).onStopped((function() {
                            o(bn)
                        }))
                    }, n.onChange = function(t, e) {
                        var n = e.triggerEvent,
                            i = e.transitTo;
                        n(mn.MOVE_START, t, !1).onSuccess((function() {
                            i(Cn).onChange(t, e)
                        })).onStopped((function() {
                            i(bn)
                        }))
                    }, e
                }(Un),
                Gn = function(t) {
                    function e() {
                        var e = null !== t && t.apply(this, arguments) || this;
                        return e.type = En, e.holding = !0, e.playing = !0, e.releaseEvent = null, e
                    }
                    an(e, t);
                    var n = e.prototype;
                    return n.onChange = function(t, e) {
                        var n = e.flicking,
                            i = e.triggerEvent,
                            r = e.transitTo,
                            o = n.options.horizontal ? t.inputEvent.offsetX : t.inputEvent.offsetY;
                        this.direction = o < 0 ? wn.NEXT : wn.PREV, i(mn.MOVE_START, t, !0).onSuccess((function() {
                            r(xn).onChange(t, e)
                        })).onStopped((function() {
                            r(bn)
                        }))
                    }, n.onRelease = function(t, e) {
                        var n = e.viewport,
                            i = e.triggerEvent,
                            r = e.transitTo;
                        if (i(mn.HOLD_END, t, !0), 0 !== t.delta.flick) return t.setTo({
                            flick: n.getCameraPosition()
                        }, 0), void r(yn);
                        t.inputEvent.srcEvent.cancelable && (this.releaseEvent = t)
                    }, n.onFinish = function(t, e) {
                        var n = e.viewport,
                            i = e.triggerEvent;
                        if ((0, e.transitTo)(yn), this.releaseEvent) {
                            var r, o = this.releaseEvent,
                                s = o.inputEvent.srcEvent;
                            if ("touchend" === s.type) {
                                var a = s.changedTouches[0];
                                r = document.elementFromPoint(a.clientX, a.clientY)
                            } else r = s.target;
                            var u = n.panelManager.findPanelOf(r),
                                l = n.getCameraPosition();
                            if (u) {
                                var h = u.getPosition();
                                i(mn.SELECT, o, !0, {
                                    direction: h > l ? wn.NEXT : h < l ? wn.PREV : null,
                                    index: u.getIndex(),
                                    panel: u,
                                    element: r
                                })
                            }
                        }
                    }, e
                }(Un),
                Kn = function(t) {
                    function e() {
                        var e = null !== t && t.apply(this, arguments) || this;
                        return e.type = xn, e.holding = !0, e.playing = !0, e
                    }
                    an(e, t);
                    var n = e.prototype;
                    return n.onChange = function(t, e) {
                        var n = e.moveCamera,
                            i = e.transitTo;
                        t.delta.flick && n(t).onStopped((function() {
                            i(bn)
                        }))
                    }, n.onRelease = function(t, e) {
                        var n = e.flicking,
                            i = e.viewport,
                            r = e.triggerEvent,
                            o = e.transitTo,
                            s = e.stopCamera,
                            a = this.delta,
                            u = Math.abs(a),
                            l = n.options,
                            h = l.horizontal,
                            c = i.moveType,
                            f = t.inputEvent,
                            p = h ? f.velocityX : f.velocityY,
                            d = h ? f.deltaX : f.deltaY,
                            v = Math.abs(p) > 1 ? p < 0 : u > 0 ? a > 0 : d < 0,
                            g = i.options.bound ? Math.max(u, Math.abs(d)) : u,
                            m = f.deltaX ? Math.abs(180 * Math.atan(f.deltaY / f.deltaX) / Math.PI) : 90,
                            P = h ? m <= l.thresholdAngle : m > l.thresholdAngle,
                            y = g >= l.threshold && P,
                            E = {
                                viewport: i,
                                axesEvent: t,
                                state: this,
                                swipeDistance: g,
                                isNextDirection: v
                            };
                        r(mn.HOLD_END, t, !0);
                        var x = this.targetPanel;
                        if (!y && x) {
                            var C = c.findPanelWhenInterrupted(E);
                            return i.moveTo(C.panel, C.destPos, C.eventType, t, C.duration), void o(Cn)
                        }
                        var b = i.getCurrentPanel(),
                            w = i.getNearestPanel();
                        if (!b || !w) return t.stop(), void o(yn);
                        var T = y ? c.findTargetPanel(E) : c.findRestorePanel(E);
                        i.moveTo(T.panel, T.destPos, T.eventType, t, T.duration).onSuccess((function() {
                            o(Cn)
                        })).onStopped((function() {
                            o(bn), s(t)
                        }))
                    }, e
                }(Un),
                Zn = function(t) {
                    function e() {
                        var e = null !== t && t.apply(this, arguments) || this;
                        return e.type = Cn, e.holding = !1, e.playing = !0, e
                    }
                    an(e, t);
                    var n = e.prototype;
                    return n.onHold = function(t, e) {
                        var n = e.viewport,
                            i = e.triggerEvent,
                            r = e.transitTo,
                            o = n.options,
                            s = n.getScrollArea(),
                            a = n.getScrollAreaSize(),
                            u = Math.floor((this.lastPosition + this.delta - s.prev) / a),
                            l = this.targetPanel;
                        if (o.circular && 0 !== u && l) {
                            var h = n.panelManager.getCloneCount(),
                                c = l.getPosition(),
                                f = Bn(l.getCloneIndex() - u, -1, h - 1, !0),
                                p = c - u * a,
                                d = l.getIdenticalPanels()[f + 1].clone(f, !0);
                            d.setPosition(p), this.targetPanel = d
                        }
                        this.delta = 0, this.lastPosition = n.getCameraPosition(), n.setCurrentPanel(n.getNearestPanel()), i(mn.HOLD_START, t, !0).onSuccess((function() {
                            r(xn)
                        })).onStopped((function() {
                            r(bn)
                        }))
                    }, n.onChange = function(t, e) {
                        var n = e.moveCamera,
                            i = e.transitTo;
                        t.delta.flick && n(t).onStopped((function() {
                            i(bn)
                        }))
                    }, n.onFinish = function(t, e) {
                        var n = e.flicking,
                            i = e.viewport,
                            r = e.triggerEvent,
                            o = e.transitTo,
                            s = t && t.isTrusted;
                        i.options.bound ? i.setCurrentPanel(this.targetPanel) : i.setCurrentPanel(i.getNearestPanel()), n.options.adaptive && i.updateAdaptiveSize(), o(yn), i.updateCameraPosition(), r(mn.MOVE_END, t, s, {
                            direction: this.direction
                        })
                    }, e
                }(Un),
                Jn = function(t) {
                    function e() {
                        var e = null !== t && t.apply(this, arguments) || this;
                        return e.type = bn, e.holding = !1, e.playing = !0, e
                    }
                    an(e, t);
                    var n = e.prototype;
                    return n.onAnimationEnd = function(t, e) {
                        (0, e.transitTo)(yn)
                    }, n.onChange = function(t, e) {
                        var n = e.viewport,
                            i = e.transitTo;
                        t.stop(), n.updateAxesPosition(n.getCameraPosition()), i(yn)
                    }, n.onRelease = function(t, e) {
                        var n = e.transitTo;
                        0 === t.delta.flick && n(yn)
                    }, e
                }(Un),
                Qn = function() {
                    function t() {
                        var t = this;
                        this.state = new Wn, this.transitTo = function(e) {
                            var n = t.state;
                            if (n.type !== e) {
                                var i = void 0;
                                switch (e) {
                                    case yn:
                                        i = new Wn;
                                        break;
                                    case En:
                                        i = new Gn;
                                        break;
                                    case xn:
                                        i = new Kn;
                                        break;
                                    case Cn:
                                        i = new Zn;
                                        break;
                                    case bn:
                                        i = new Jn
                                }
                                n.onExit(i), i.onEnter(n), t.state = i
                            }
                            return t.state
                        }
                    }
                    var e = t.prototype;
                    return e.fire = function(t, e, n) {
                        var i = this.state;
                        switch (t) {
                            case Pn.HOLD:
                                i.onHold(e, n);
                                break;
                            case Pn.CHANGE:
                                i.onChange(e, n);
                                break;
                            case Pn.RELEASE:
                                i.onRelease(e, n);
                                break;
                            case Pn.ANIMATION_END:
                                i.onAnimationEnd(e, n);
                                break;
                            case Pn.FINISH:
                                i.onFinish(e, n)
                        }
                    }, e.getState = function() {
                        return this.state
                    }, t
                }(),
                $n = function(t) {
                    function e(e) {
                        var n = t.call(this) || this;
                        return n.type = ln, n.count = e, n
                    }
                    an(e, t);
                    var n = e.prototype;
                    return n.findTargetPanel = function(t) {
                        var e = t.viewport,
                            n = t.axesEvent,
                            i = t.swipeDistance,
                            r = this.count,
                            o = Math.abs(n.delta.flick),
                            s = e.getCurrentPanel(),
                            a = e.getNearestPanel(),
                            u = this.calcBrinkOfChange(t),
                            l = a.getIndex() === s.getIndex(),
                            h = e.canSetBoundMode() && l,
                            c = !e.isOutOfBound() && (i <= u || h);
                        return r > 1 && o > u ? this.findSnappedPanel(t) : c ? this.findAdjacentPanel(t) : {
                            panel: a,
                            duration: e.options.duration,
                            destPos: e.findEstimatedPosition(a),
                            eventType: i <= u || e.isOutOfBound() && l ? mn.RESTORE : mn.CHANGE
                        }
                    }, n.findSnappedPanel = function(t) {
                        for (var e = t.axesEvent, n = t.viewport, i = t.state, r = t.isNextDirection, o = Math.abs(e.delta.flick), s = this.calcBrinkOfChange(t), a = this.count, u = n.options, l = n.getScrollAreaSize(), h = u.gap / 2, c = e.destPos.flick + n.getRelativeHangerPosition(), f = n.getNearestPanel(), p = f.getCloneIndex() + 1, d = 0; d < a;) {
                            var v = f.getOriginalPanel(),
                                g = v.getPosition() + p * l,
                                m = v.getSize();
                            if (r && g + m + h > c || !r && g - h < c) break;
                            var P = r ? f.nextSibling : f.prevSibling;
                            if (!P) break;
                            var y = f.getIndex(),
                                E = P.getIndex();
                            (r && E <= y || !r && E >= y) && (p = r ? p + 1 : p - 1), f = P, d += 1
                        }
                        var x = f.getOriginalPanel().getPosition();
                        0 !== p && (f = f.clone(f.getCloneIndex(), !0)).setPosition(x + p * l);
                        var C = n.options.duration,
                            b = _n(e.duration, C, C * d);
                        return {
                            panel: f,
                            destPos: n.findEstimatedPosition(f),
                            duration: b,
                            eventType: Math.max(o, i.delta) > s ? mn.CHANGE : mn.RESTORE
                        }
                    }, n.findAdjacentPanel = function(t) {
                        var e = t.viewport,
                            n = t.isNextDirection,
                            i = e.options,
                            r = e.getCurrentIndex(),
                            o = e.panelManager.get(r),
                            s = e.getHangerPosition(),
                            a = e.getScrollArea(),
                            u = o.getIdenticalPanels()[1],
                            l = i.circular && Math.abs(o.getAnchorPosition() - s) > Math.abs(u.getAnchorPosition() - s) ? u : o,
                            h = l.getPosition(),
                            c = n ? l.nextSibling : l.prevSibling,
                            f = c ? mn.CHANGE : mn.RESTORE,
                            p = c || l,
                            d = p.getRelativeAnchorPosition(),
                            v = (i.circular ? n ? h + l.getSize() + d + i.gap : h - (p.getSize() - d) - i.gap : p.getAnchorPosition()) - e.getRelativeHangerPosition();
                        return {
                            panel: p,
                            destPos: e.canSetBoundMode() ? _n(v, a.prev, a.next) : v,
                            duration: i.duration,
                            eventType: f
                        }
                    }, e
                }(function() {
                    function t() {}
                    var e = t.prototype;
                    return e.is = function(t) {
                        return t === this.type
                    }, e.findRestorePanel = function(t) {
                        var e = t.viewport,
                            n = e.options,
                            i = n.circular ? this.findRestorePanelInCircularMode(t) : e.getCurrentPanel();
                        return {
                            panel: i,
                            destPos: e.findEstimatedPosition(i),
                            duration: n.duration,
                            eventType: mn.RESTORE
                        }
                    }, e.findPanelWhenInterrupted = function(t) {
                        var e = t.state,
                            n = t.viewport,
                            i = e.targetPanel;
                        return {
                            panel: i,
                            destPos: n.findEstimatedPosition(i),
                            duration: n.options.duration,
                            eventType: ""
                        }
                    }, e.calcBrinkOfChange = function(t) {
                        var e = t.viewport,
                            n = t.isNextDirection,
                            i = e.options,
                            r = e.getCurrentPanel(),
                            o = i.gap / 2,
                            s = r.getRelativeAnchorPosition(),
                            a = n ? r.getSize() - s + o : s + o;
                        return a = Math.max(a, i.threshold)
                    }, e.findRestorePanelInCircularMode = function(t) {
                        var e = t.viewport,
                            n = e.getCurrentPanel().getOriginalPanel(),
                            i = e.getHangerPosition(),
                            r = n.getIdenticalPanels()[1],
                            o = Math.abs(n.getAnchorPosition() - i) > Math.abs(r.getAnchorPosition() - i);
                        return !t.isNextDirection && o ? r : n
                    }, t
                }()),
                ti = function(t) {
                    function e() {
                        var e = t.call(this, 1 / 0) || this;
                        return e.type = hn, e
                    }
                    an(e, t);
                    var n = e.prototype;
                    return n.findTargetPanel = function(e) {
                        var n = e.axesEvent,
                            i = e.state,
                            r = e.viewport,
                            o = n.destPos.flick,
                            s = this.calcBrinkOfChange(e),
                            a = r.getScrollArea(),
                            u = r.getCurrentPanel(),
                            l = r.options;
                        if (Math.abs(n.delta.flick + i.delta) > s) {
                            var h = t.prototype.findSnappedPanel.call(this, e);
                            return h.duration = n.duration, h.destPos = o, h.eventType = l.circular || h.panel !== u ? mn.CHANGE : "", h
                        }
                        var c = l.circular ? Bn(o, a.prev, a.next, !1) : o;
                        return c = _n(c, a.prev, a.next), c += r.getRelativeHangerPosition(), {
                            panel: r.findNearestPanelAt(c),
                            destPos: o,
                            duration: n.duration,
                            eventType: ""
                        }
                    }, n.findRestorePanel = function(t) {
                        return this.findTargetPanel(t)
                    }, n.findPanelWhenInterrupted = function(t) {
                        var e = t.viewport;
                        return {
                            panel: e.getNearestPanel(),
                            destPos: e.getCameraPosition(),
                            duration: 0,
                            eventType: ""
                        }
                    }, n.calcBrinkOfChange = function(t) {
                        var e = t.viewport,
                            n = t.isNextDirection,
                            i = e.options,
                            r = e.getCurrentPanel(),
                            o = i.gap / 2,
                            s = e.stateMachine.getState().lastPosition,
                            a = r.getPosition(),
                            u = s + e.getRelativeHangerPosition(),
                            l = e.getScrollAreaSize(),
                            h = n ? a + r.getSize() - u + o : u - a + o;
                        return h = Math.abs(h % l), Math.min(h, l - h)
                    }, e
                }($n),
                ei = function() {
                    function t(t, e, n) {
                        var i = this;
                        this.plugins = [], this.stopCamera = function(t) {
                            t && t.setTo && t.setTo({
                                flick: i.state.position
                            }, 0), i.stateMachine.transitTo(yn)
                        }, this.flicking = t, this.triggerEvent = n, this.state = {
                            size: 0,
                            position: 0,
                            panelMaintainRatio: 0,
                            relativeHangerPosition: 0,
                            positionOffset: 0,
                            scrollArea: {
                                prev: 0,
                                next: 0
                            },
                            translate: In,
                            infiniteThreshold: 0,
                            checkedIndexes: [],
                            isAdaptiveCached: !1,
                            isViewportGiven: !1,
                            isCameraGiven: !1,
                            originalViewportStyle: {
                                className: null,
                                style: null
                            },
                            originalCameraStyle: {
                                className: null,
                                style: null
                            },
                            cachedBbox: null
                        }, this.options = e, this.stateMachine = new Qn, this.visiblePanels = [], this.panelBboxes = {}, this.build()
                    }
                    var e = t.prototype;
                    return e.moveTo = function(t, e, n, i, r) {
                        var o = this;
                        void 0 === r && (r = this.options.duration);
                        var s, a = this.state,
                            u = this.stateMachine.getState(),
                            l = a.position,
                            h = !!i && i.isTrusted,
                            c = e === l ? null : e > l ? wn.NEXT : wn.PREV;
                        return (s = n === mn.CHANGE ? this.triggerEvent(mn.CHANGE, i, h, {
                            index: t.getIndex(),
                            panel: t,
                            direction: c
                        }) : n === mn.RESTORE ? this.triggerEvent(mn.RESTORE, i, h) : {
                            onSuccess: function(t) {
                                return t(), this
                            },
                            onStopped: function() {
                                return this
                            }
                        }).onSuccess((function() {
                            u.delta = 0, u.lastPosition = o.getCameraPosition(), u.targetPanel = t, u.direction = e === l ? null : e > l ? wn.NEXT : wn.PREV, e === l && (o.nearestPanel = t, o.currentPanel = t), i && i.setTo ? i.setTo({
                                flick: e
                            }, r) : o.axes.setTo({
                                flick: e
                            }, r)
                        })), s
                    }, e.moveCamera = function(t, e) {
                        var n = this.state,
                            i = this.options,
                            r = n.translate.name,
                            o = n.scrollArea;
                        i.circular && !zn(t, o.prev, o.next) && (t = Bn(t, o.prev, o.next, !1)), n.position = t, this.nearestPanel = this.findNearestPanel();
                        var s = this.nearestPanel,
                            a = s ? s.getPosition() : 0;
                        if (s) {
                            var u = this.getHangerPosition(),
                                l = s.getPosition(),
                                h = s.getSize(),
                                c = i.gap / 2;
                            n.panelMaintainRatio = (u - l + c) / (h + 2 * c)
                        } else n.panelMaintainRatio = 0;
                        this.checkNeedPanel(e), t += (s ? s.getPosition() : 0) - a, n.position = t, this.updateVisiblePanels();
                        var f = i.renderOnlyVisible ? n.positionOffset : 0,
                            p = (i.horizontal ? [-(t - f), 0] : [0, -(t - f)]).map((function(t) {
                                return Math.round(t) + "px"
                            })).join(", ");
                        this.cameraElement.style[r] = n.translate.has3d ? "translate3d(" + p + ", 0px)" : "translate(" + p + ")"
                    }, e.unCacheBbox = function() {
                        var t = this.state,
                            e = this.options;
                        t.cachedBbox = null, this.visiblePanels = [];
                        var n = this.viewportElement;
                        e.horizontal ? n.style.height = "" : n.style.width = "", t.isAdaptiveCached = !1, this.panelBboxes = {}
                    }, e.resize = function() {
                        this.updateSize(), this.updateOriginalPanelPositions(), this.updateAdaptiveSize(), this.updateScrollArea(), this.updateClonePanels(), this.updateVisiblePanelPositions(), this.updateCameraPosition(), this.updatePlugins()
                    }, e.findNearestPanel = function() {
                        var t = this.state,
                            e = this.panelManager,
                            n = this.getHangerPosition();
                        return this.isOutOfBound() ? t.position <= t.scrollArea.prev ? e.firstPanel() : e.lastPanel() : this.findNearestPanelAt(n)
                    }, e.findNearestPanelAt = function(t) {
                        for (var e, n = 1 / 0, i = 0, r = this.panelManager.allPanels(); i < r.length; i++) {
                            var o = r[i];
                            if (o) {
                                var s = o.getPosition(),
                                    a = s + o.getSize(),
                                    u = zn(t, s, a) ? 0 : Math.min(Math.abs(s - t), Math.abs(a - t));
                                if (u > n) break;
                                if (u === n) {
                                    var l = Math.abs(t - e.getAnchorPosition());
                                    if (Math.abs(t - o.getAnchorPosition()) > l) break
                                }
                                n = u, e = o
                            }
                        }
                        return e
                    }, e.findNearestIdenticalPanel = function(t) {
                        var e = t,
                            n = 1 / 0,
                            i = this.getHangerPosition();
                        return t.getIdenticalPanels().forEach((function(t) {
                            var r = t.getAnchorPosition(),
                                o = Math.abs(r - i);
                            o < n && (e = t, n = o)
                        })), e
                    }, e.findShortestPositionToPanel = function(t) {
                        var e = this.state,
                            n = this.options,
                            i = t.getAnchorPosition(),
                            r = this.getHangerPosition(),
                            o = Math.abs(r - i),
                            s = e.scrollArea.next - e.scrollArea.prev;
                        if (n.circular) return o <= s - o ? i - e.relativeHangerPosition : i > r ? i - e.relativeHangerPosition - s : i - e.relativeHangerPosition + s;
                        var a = i - e.relativeHangerPosition;
                        return this.canSetBoundMode() ? _n(a, e.scrollArea.prev, e.scrollArea.next) : a
                    }, e.findEstimatedPosition = function(t) {
                        var e = this.getScrollArea(),
                            n = t.getAnchorPosition() - this.getRelativeHangerPosition();
                        return n = this.canSetBoundMode() ? _n(n, e.prev, e.next) : n
                    }, e.addVisiblePanel = function(t) {
                        this.getVisibleIndexOf(t) < 0 && this.visiblePanels.push(t)
                    }, e.enable = function() {
                        this.panInput || this.createPanInput()
                    }, e.disable = function() {
                        this.panInput && (this.panInput.destroy(), this.panInput = null, this.stateMachine.transitTo(yn))
                    }, e.insert = function(t, e) {
                        var n = this,
                            i = this.panelManager.getLastIndex();
                        if (t < 0 || t > i) return [];
                        var r = this.state,
                            o = this.options,
                            s = Rn(e).map((function(e, i) {
                                return new Yn(e, t + i, n)
                            })).slice(0, i - t + 1);
                        if (s.length <= 0) return [];
                        var a = this.panelManager.insert(t, s);
                        if (this.resizePanels(s), !this.currentPanel) {
                            this.currentPanel = s[0], this.nearestPanel = s[0];
                            var u = s[0],
                                l = this.findEstimatedPosition(u);
                            r.position = l, this.updateAxesPosition(l), r.panelMaintainRatio = (u.getRelativeAnchorPosition() + o.gap / 2) / (u.getSize() + o.gap)
                        }
                        return this.updateCheckedIndexes({
                            min: t,
                            max: t
                        }), r.checkedIndexes.forEach((function(e, n) {
                            var i = e[0],
                                o = e[1];
                            t < i && r.checkedIndexes.splice(n, 1, [i + a, o + a])
                        })), this.resize(), s
                    }, e.replace = function(t, e) {
                        var n = this,
                            i = this.state,
                            r = this.options,
                            o = this.panelManager,
                            s = o.getLastIndex();
                        if (t < 0 || t > s) return [];
                        var a = Rn(e).map((function(e, i) {
                            return new Yn(e, t + i, n)
                        })).slice(0, s - t + 1);
                        if (a.length <= 0) return [];
                        o.replace(t, a).forEach((function(t) {
                            var e = n.getVisibleIndexOf(t);
                            e > -1 && n.visiblePanels.splice(e, 1)
                        })), this.resizePanels(a);
                        var u = this.currentPanel;
                        if (!u) {
                            this.currentPanel = a[0], this.nearestPanel = a[0];
                            var l = a[0],
                                h = this.findEstimatedPosition(l);
                            i.position = h, this.updateAxesPosition(h), i.panelMaintainRatio = (l.getRelativeAnchorPosition() + r.gap / 2) / (l.getSize() + r.gap)
                        } else zn(u.getIndex(), t, t + a.length - 1) && (this.currentPanel = o.get(u.getIndex()));
                        return this.updateCheckedIndexes({
                            min: t,
                            max: t + a.length - 1
                        }), this.resize(), a
                    }, e.remove = function(t, e) {
                        void 0 === e && (e = 1);
                        var n = this.state;
                        t = Math.max(t, 0);
                        var i = this.panelManager,
                            r = this.getCurrentIndex(),
                            o = i.remove(t, e);
                        if (zn(r, t, t + e - 1)) {
                            var s = Math.max(t - 1, i.getRange().min);
                            this.currentPanel = i.get(s)
                        }
                        e > 0 && (this.updateCheckedIndexes({
                            min: t - 1,
                            max: t + e
                        }), this.visiblePanels = []), i.getPanelCount() <= 0 && (this.currentPanel = void 0, this.nearestPanel = void 0), this.resize();
                        var a = n.scrollArea;
                        if (n.position < a.prev || n.position > a.next) {
                            var u = Bn(n.position, a.prev, a.next, !1);
                            this.moveCamera(u), this.updateAxesPosition(u)
                        }
                        return o
                    }, e.updateAdaptiveSize = function() {
                        var t = this.state,
                            e = this.options,
                            n = e.horizontal,
                            i = this.getCurrentPanel();
                        if (i) {
                            var r = e.adaptive || !t.isAdaptiveCached,
                                o = this.viewportElement.style;
                            if (r) {
                                var s = void 0;
                                if (e.adaptive) {
                                    var a = i.getBbox();
                                    s = n ? a.height : a.width
                                } else {
                                    s = this.panelManager.originalPanels().reduce((function(t, e) {
                                        var i = e.getBbox();
                                        return Math.max(t, n ? i.height : i.width)
                                    }), 0)
                                }
                                if (!t.isAdaptiveCached) {
                                    var u = this.updateBbox();
                                    s = Math.max(s, n ? u.height : u.width), t.isAdaptiveCached = !0
                                }
                                var l = s + "px";
                                n ? (o.height = l, t.cachedBbox.height = s) : (o.width = l, t.cachedBbox.width = s)
                            }
                        }
                    }, e.updateCameraPosition = function() {
                        var t = this.state,
                            e = this.getCurrentPanel(),
                            n = this.getCameraPosition(),
                            i = this.stateMachine.getState(),
                            r = this.moveType.is(hn),
                            o = this.getRelativeHangerPosition(),
                            s = this.options.gap / 2;
                        if (i.holding || i.playing) this.updateVisiblePanels();
                        else {
                            var a;
                            if (r) {
                                var u = this.canSetBoundMode() && (n === t.scrollArea.prev || n === t.scrollArea.next),
                                    l = this.getNearestPanel();
                                a = u || !l ? n : l.getPosition() - s + (l.getSize() + 2 * s) * t.panelMaintainRatio - o
                            } else a = e ? e.getAnchorPosition() - o : n;
                            this.canSetBoundMode() && (a = _n(a, t.scrollArea.prev, t.scrollArea.next)), this.updateAxesPosition(a), this.moveCamera(a)
                        }
                    }, e.updateBbox = function() {
                        var t = this.state,
                            e = this.options,
                            n = this.viewportElement;
                        return t.cachedBbox || (t.cachedBbox = Xn(n, e.useOffset)), t.cachedBbox
                    }, e.updatePlugins = function() {
                        var t = this;
                        this.plugins.forEach((function(e) {
                            e.update && e.update(t.flicking)
                        }))
                    }, e.destroy = function(t) {
                        var e, n = this.state,
                            i = this.flicking.getElement(),
                            r = this.viewportElement,
                            o = this.cameraElement,
                            s = this.panelManager.originalPanels();
                        if (this.removePlugins(this.plugins), !t.preserveUI && (jn(r, n.originalViewportStyle), jn(o, n.originalCameraStyle), !n.isCameraGiven && !this.options.renderExternal)) {
                            var a = n.isViewportGiven ? r : i,
                                u = n.isViewportGiven ? o : r;
                            s.forEach((function(t) {
                                a.appendChild(t.getElement())
                            })), a.removeChild(u)
                        }
                        for (var l in this.axes.destroy(), null === (e = this.panInput) || void 0 === e || e.destroy(), s.forEach((function(e) {
                                e.destroy(t)
                            })), this) this[l] = null
                    }, e.restore = function(t) {
                        var e = t.panels,
                            n = this.options.defaultIndex,
                            i = this.cameraElement,
                            r = this.panelManager;
                        i.innerHTML = e.map((function(t) {
                            return t.html
                        })).join(""), this.refreshPanels();
                        var o = r.originalPanels(),
                            s = [];
                        e.forEach((function(t, e) {
                            var n = o[e];
                            n.setIndex(t.index), n.setPosition(t.position), s[t.index] = n
                        })), r.replacePanels(s, []), r.setCloneCount(0);
                        var a = r.getPanelCount();
                        this.currentPanel = a > 0 ? r.get(t.index) || r.get(n) || r.firstPanel() : void 0, this.visiblePanels = s.filter((function(t) {
                            return Boolean(t)
                        })), this.resize(), this.axes.setTo({
                            flick: t.position
                        }, 0), this.moveCamera(t.position)
                    }, e.calcVisiblePanels = function() {
                        var t = this.panelManager.allPanels();
                        if (this.options.renderOnlyVisible) {
                            var e = this.getCameraPosition(),
                                n = this.getSize(),
                                i = this.nearestPanel,
                                r = function(t, e, n) {
                                    for (var i = [], r = t;;) {
                                        var o = e(r);
                                        if (!o || n(o)) break;
                                        i.push(o), r = o
                                    }
                                    return i
                                },
                                o = this.panelManager.getPanelCount(),
                                s = function(t) {
                                    return t.getIndex() + (t.getCloneIndex() + 1) * o
                                };
                            return un([i], r(i, (function(t) {
                                var e = t.nextSibling;
                                return e && e.getPosition() >= t.getPosition() ? e : null
                            }), (function(t) {
                                return t.getPosition() >= e + n
                            })), r(i, (function(t) {
                                var e = t.prevSibling;
                                return e && e.getPosition() <= t.getPosition() ? e : null
                            }), (function(t) {
                                return t.getPosition() + t.getSize() <= e
                            }))).sort((function(t, e) {
                                return s(t) - s(e)
                            }))
                        }
                        return t.filter((function(t) {
                            var e = t.getOutsetProgress();
                            return e > -1 && e < 1
                        }))
                    }, e.getCurrentPanel = function() {
                        return this.currentPanel
                    }, e.getCurrentIndex = function() {
                        var t = this.currentPanel;
                        return t ? t.getIndex() : -1
                    }, e.getNearestPanel = function() {
                        return this.nearestPanel
                    }, e.getCurrentProgress = function() {
                        var t = this.stateMachine.getState(),
                            e = t.playing || t.holding ? this.nearestPanel : this.currentPanel,
                            n = this.panelManager;
                        if (!e) return NaN;
                        var i = this.getScrollArea(),
                            r = i.prev,
                            o = i.next,
                            s = this.getCameraPosition(),
                            a = this.isOutOfBound(),
                            u = e.prevSibling,
                            l = e.nextSibling,
                            h = this.getHangerPosition(),
                            c = e.getAnchorPosition();
                        a && u && l && s < o && h - u.getAnchorPosition() < c - h && (l = (e = u).nextSibling, u = e.prevSibling, c = e.getAnchorPosition());
                        var f = e.getIndex() + (e.getCloneIndex() + 1) * n.getPanelCount(),
                            p = e.getSize();
                        if (a) {
                            var d = this.getRelativeHangerPosition();
                            c > o + d ? h = c + h - d - o : c < r + d && (h = c + h - d - r)
                        }
                        var v = h >= c,
                            g = this.options.gap,
                            m = c,
                            P = c;
                        v ? P = l ? l.getAnchorPosition() : c + p + g : m = u ? u.getAnchorPosition() : c - p - g;
                        var y = (h - m) / (P - m);
                        return (v ? f : u ? u.getIndex() : f - 1) + y
                    }, e.updateAxesPosition = function(t) {
                        var e = this.axes;
                        e.off(), e.setTo({
                            flick: t
                        }, 0), e.on(this.axesHandlers)
                    }, e.getSize = function() {
                        return this.state.size
                    }, e.getScrollArea = function() {
                        return this.state.scrollArea
                    }, e.isOutOfBound = function() {
                        var t = this.state,
                            e = this.options,
                            n = t.scrollArea;
                        return !e.circular && e.bound && (t.position <= n.prev || t.position >= n.next)
                    }, e.canSetBoundMode = function() {
                        var t = this.options;
                        return t.bound && !t.circular
                    }, e.getViewportElement = function() {
                        return this.viewportElement
                    }, e.getCameraElement = function() {
                        return this.cameraElement
                    }, e.getScrollAreaSize = function() {
                        var t = this.state.scrollArea;
                        return t.next - t.prev
                    }, e.getRelativeHangerPosition = function() {
                        return this.state.relativeHangerPosition
                    }, e.getHangerPosition = function() {
                        return this.state.position + this.state.relativeHangerPosition
                    }, e.getCameraPosition = function() {
                        return this.state.position
                    }, e.getPositionOffset = function() {
                        return this.state.positionOffset
                    }, e.getCheckedIndexes = function() {
                        return this.state.checkedIndexes
                    }, e.getVisiblePanels = function() {
                        return this.visiblePanels
                    }, e.setCurrentPanel = function(t) {
                        this.currentPanel = t
                    }, e.setLastIndex = function(t) {
                        var e = this.currentPanel,
                            n = this.panelManager;
                        n.setLastIndex(t), e && e.getIndex() > t && (this.currentPanel = n.lastPanel()), this.resize()
                    }, e.setVisiblePanels = function(t) {
                        this.visiblePanels = t
                    }, e.connectAxesHandler = function(t) {
                        var e = this.axes;
                        this.axesHandlers = t, e.on(t)
                    }, e.addPlugins = function(t) {
                        var e = this,
                            n = [].concat(t);
                        return n.forEach((function(t) {
                            t.init(e.flicking)
                        })), this.plugins = this.plugins.concat(n), this
                    }, e.removePlugins = function(t) {
                        var e = this,
                            n = this.plugins;
                        return [].concat(t).forEach((function(t) {
                            var i = n.indexOf(t);
                            i > -1 && n.splice(i, 1), t.destroy(e.flicking)
                        })), this
                    }, e.updateCheckedIndexes = function(t) {
                        var e = this.state,
                            n = 0;
                        e.checkedIndexes.concat().forEach((function(i, r) {
                            var o = i[0],
                                s = i[1];
                            t.min <= s && t.max >= o && (e.checkedIndexes.splice(r - n, 1), n++)
                        }))
                    }, e.appendUncachedPanelElements = function(t) {
                        var e = this,
                            n = this.options,
                            i = document.createDocumentFragment();
                        if (n.isEqualSize) {
                            var r = this.visiblePanels,
                                o = n.isEqualSize,
                                s = {};
                            this.visiblePanels = [], Object.keys(this.panelBboxes).forEach((function(t) {
                                s[t] = !0
                            })), t.forEach((function(t) {
                                var r = t.getOverlappedClass(o);
                                r && !s[r] ? (n.renderExternal || i.appendChild(t.getElement()), e.visiblePanels.push(t), s[r] = !0) : r || (n.renderExternal || i.appendChild(t.getElement()), e.visiblePanels.push(t))
                            })), r.forEach((function(t) {
                                e.addVisiblePanel(t)
                            }))
                        } else n.renderExternal || t.forEach((function(t) {
                            return i.appendChild(t.getElement())
                        })), this.visiblePanels = t.filter((function(t) {
                            return Boolean(t)
                        }));
                        n.renderExternal || this.cameraElement.appendChild(i)
                    }, e.updateClonePanels = function() {
                        var t = this.panelManager;
                        this.options.circular && t.getPanelCount() > 0 && (this.clonePanels(), this.updateClonedPanelPositions()), t.chainAllPanels()
                    }, e.getVisibleIndexOf = function(t) {
                        return Hn(this.visiblePanels, (function(e) {
                            return e === t
                        }))
                    }, e.build = function() {
                        this.setElements(), this.applyCSSValue(), this.setMoveType(), this.setAxesInstance(), this.refreshPanels(), this.setDefaultPanel(), this.resize(), this.moveToDefaultPanel()
                    }, e.setElements = function() {
                        var t = this.state,
                            e = this.options,
                            n = this.flicking.getElement(),
                            i = e.classPrefix,
                            r = n.children[0],
                            o = r && Mn(r, i + "-viewport"),
                            s = o ? r : document.createElement("div"),
                            a = o ? s.children[0] : n.children[0],
                            u = a && Mn(a, i + "-camera"),
                            l = u ? a : document.createElement("div");
                        u ? t.originalCameraStyle = {
                            className: l.getAttribute("class"),
                            style: l.getAttribute("style")
                        } : (l.className = i + "-camera", Nn(o ? s.children : n.children).forEach((function(t) {
                            l.appendChild(t)
                        })));
                        o ? t.originalViewportStyle = {
                            className: s.getAttribute("class"),
                            style: s.getAttribute("style")
                        } : (s.className = i + "-viewport", n.appendChild(s)), u && o || s.appendChild(l), this.viewportElement = s, this.cameraElement = l, t.isViewportGiven = o, t.isCameraGiven = u
                    }, e.applyCSSValue = function() {
                        var t = this.options,
                            e = this.viewportElement,
                            n = this.cameraElement,
                            i = this.viewportElement.style;
                        kn(e, dn), kn(n, vn), e.style.zIndex = "" + t.zIndex, t.horizontal ? (i.minHeight = "100%", i.width = "100%") : (i.minWidth = "100%", i.height = "100%"), t.overflow && (i.overflow = "visible"), this.panelManager = new qn(this.cameraElement, t)
                    }, e.setMoveType = function() {
                        var t = this.options.moveType;
                        switch (t.type) {
                            case ln:
                                this.moveType = new $n(t.count);
                                break;
                            case hn:
                                this.moveType = new ti;
                                break;
                            default:
                                throw new Error("moveType is not correct!")
                        }
                    }, e.setAxesInstance = function() {
                        var t = this.state,
                            e = this.options,
                            n = t.scrollArea;
                        this.axes = new on({
                            flick: {
                                range: [n.prev, n.next],
                                circular: e.circular,
                                bounce: [0, 0]
                            }
                        }, {
                            easing: e.panelEffect,
                            deceleration: e.deceleration,
                            interruptable: !0
                        }), this.createPanInput()
                    }, e.refreshPanels = function() {
                        var t = this,
                            e = this.panelManager,
                            n = Nn(this.cameraElement.children).map((function(e, n) {
                                return new Yn(e, n, t)
                            }));
                        e.replacePanels(n, []), this.visiblePanels = n.filter((function(t) {
                            return Boolean(t)
                        }))
                    }, e.setDefaultPanel = function() {
                        var t = this.options,
                            e = this.panelManager,
                            n = this.panelManager.getRange(),
                            i = _n(t.defaultIndex, n.min, n.max);
                        this.currentPanel = e.get(i)
                    }, e.clonePanels = function() {
                        var t = this.state,
                            e = this.options,
                            n = this.panelManager,
                            i = e.gap,
                            r = t.size,
                            o = n.firstPanel(),
                            s = n.lastPanel();
                        if (o) {
                            for (var a, u = n.originalPanels(), l = u.concat().reverse(), h = s.getPosition() + s.getSize() - o.getPosition() + i, c = o.getRelativeAnchorPosition(), f = this.getRelativeHangerPosition(), p = (f - c) % h, d = 0, v = 0, g = l; v < g.length; v++) {
                                if ((x = g[v]) && (d += x.getSize() + i) >= p) {
                                    a = x;
                                    break
                                }
                            }
                            var m, P = (r - f + c) % h;
                            d = 0;
                            for (var y = 0, E = u; y < E.length; y++) {
                                var x;
                                if ((x = E[y]) && (d += x.getSize() + i) >= P) {
                                    m = x;
                                    break
                                }
                            }
                            var C = 0 !== a.getIndex() && a.getIndex() <= m.getIndex(),
                                b = Math.ceil((f + o.getSize() - c) / h) + Math.ceil((r - f + c) / h) - 1 + (C ? 1 : 0),
                                w = n.getCloneCount();
                            if (n.setCloneCount(b), !e.renderExternal)
                                if (b > w)
                                    for (var T = function(t) {
                                            var e, i = u.map((function(e) {
                                                    return e.clone(t)
                                                })),
                                                r = document.createDocumentFragment();
                                            i.forEach((function(t) {
                                                return r.appendChild(t.getElement())
                                            })), S.cameraElement.appendChild(r), (e = S.visiblePanels).push.apply(e, i.filter((function(t) {
                                                return Boolean(t)
                                            }))), n.insertClones(t, 0, i)
                                        }, S = this, I = w; I < b; I++) T(I);
                                else b < w && n.removeClonesAfter(b)
                        }
                    }, e.moveToDefaultPanel = function() {
                        var t = this.state,
                            e = this.panelManager,
                            n = this.options,
                            i = this.panelManager.getRange(),
                            r = _n(n.defaultIndex, i.min, i.max),
                            o = e.get(r),
                            s = 0;
                        o && (s = o.getAnchorPosition() - t.relativeHangerPosition, s = this.canSetBoundMode() ? _n(s, t.scrollArea.prev, t.scrollArea.next) : s), this.moveCamera(s), this.axes.setTo({
                            flick: s
                        }, 0)
                    }, e.updateSize = function() {
                        var t = this.state,
                            e = this.options,
                            n = this.panelManager.originalPanels().filter((function(t) {
                                return Boolean(t)
                            })),
                            i = this.updateBbox(),
                            r = t.size;
                        t.size = e.horizontal ? i.width : i.height, r !== t.size && (t.relativeHangerPosition = Dn(e.hanger, t.size), t.infiniteThreshold = Dn(e.infiniteThreshold, t.size)), n.length <= 0 || this.resizePanels(n)
                    }, e.updateOriginalPanelPositions = function() {
                        var t = this.options.gap,
                            e = this.panelManager,
                            n = e.firstPanel(),
                            i = e.originalPanels();
                        if (n) {
                            var r = this.currentPanel,
                                o = this.nearestPanel,
                                s = this.stateMachine.getState(),
                                a = this.state.scrollArea,
                                u = n.getPosition(),
                                l = n;
                            if (o) l = !zn(s.lastPosition + s.delta, a.prev, a.next) ? r : o;
                            else n.getIndex() > 0 && (l = r);
                            var h = i.slice(0, l.getIndex() + (l.getCloneIndex() + 1) * i.length).reduce((function(e, n) {
                                return e + n.getSize() + t
                            }), 0);
                            u = l.getPosition() - h, i.forEach((function(e) {
                                var n = u,
                                    i = e.getSize();
                                e.setPosition(n), u += i + t
                            })), this.options.renderOnlyVisible || i.forEach((function(t) {
                                return t.setPositionCSS()
                            }))
                        }
                    }, e.updateClonedPanelPositions = function() {
                        var t = this.state,
                            e = this.options,
                            n = this.panelManager,
                            i = n.clonedPanels().reduce((function(t, e) {
                                return un(t, e)
                            }), []).filter((function(t) {
                                return Boolean(t)
                            })),
                            r = t.scrollArea,
                            o = n.firstPanel(),
                            s = n.lastPanel();
                        if (o) {
                            for (var a = s.getPosition() + s.getSize() - o.getPosition() + e.gap, u = 0, l = i; u < l.length; u++) {
                                var h = (v = l[u]).getOriginalPanel(),
                                    c = a * (v.getCloneIndex() + 1) + h.getPosition();
                                v.setPosition(c)
                            }
                            for (var f = o.getPosition(), p = 0, d = i.concat().reverse(); p < d.length; p++) {
                                var v, g = (v = d[p]).getSize(),
                                    m = f - g - e.gap;
                                if (m + g <= r.prev) break;
                                v.setPosition(m), f = m
                            }
                            this.options.renderOnlyVisible || i.forEach((function(t) {
                                t.setPositionCSS()
                            }))
                        }
                    }, e.updateVisiblePanelPositions = function() {
                        var t = this;
                        this.options.renderOnlyVisible && this.visiblePanels.forEach((function(e) {
                            e.setPositionCSS(t.state.positionOffset)
                        }))
                    }, e.updateScrollArea = function() {
                        var t = this.state,
                            e = this.panelManager,
                            n = this.options,
                            i = this.axes,
                            r = e.firstPanel(),
                            o = e.lastPanel(),
                            s = t.relativeHangerPosition;
                        if (r)
                            if (this.canSetBoundMode()) {
                                if ((l = o.getPosition() + o.getSize() - r.getPosition()) >= t.size) t.scrollArea = {
                                    prev: r.getPosition(),
                                    next: o.getPosition() + o.getSize() - t.size
                                };
                                else {
                                    var a = Dn(n.anchor, l),
                                        u = r.getPosition() + _n(a, l - (t.size - s), s);
                                    t.scrollArea = {
                                        prev: u - s,
                                        next: u - s
                                    }
                                }
                            } else if (n.circular) {
                            var l = o.getPosition() + o.getSize() - r.getPosition() + n.gap;
                            t.scrollArea = {
                                prev: r.getAnchorPosition() - s,
                                next: l + r.getAnchorPosition() - s
                            }
                        } else t.scrollArea = {
                            prev: r.getAnchorPosition() - s,
                            next: o.getAnchorPosition() - s
                        };
                        else t.scrollArea = {
                            prev: 0,
                            next: 0
                        };
                        var h, c, f = t.size,
                            p = n.bounce;
                        if ((c = p) && c.constructor === Array) h = p.map((function(t) {
                            return Dn(t, f, pn.bounce)
                        }));
                        else {
                            var d = Dn(p, f, pn.bounce);
                            h = [d, d]
                        }
                        var v = i.axis.flick;
                        v.range = [t.scrollArea.prev, t.scrollArea.next], v.bounce = h
                    }, e.checkNeedPanel = function(t) {
                        var e = this.state,
                            n = this.options,
                            i = this.panelManager,
                            r = this.currentPanel,
                            o = this.nearestPanel,
                            s = this.stateMachine.getState();
                        if (n.infinite) {
                            var a = n.gap,
                                u = e.infiniteThreshold,
                                l = i.getLastIndex();
                            if (!(l < 0))
                                if (r && o) {
                                    for (var h = o.getPosition(), c = s.holding || s.playing ? o : r; c;) {
                                        var f = c.getIndex(),
                                            p = c.nextSibling,
                                            d = !(f === (E = i.lastPanel()).getIndex()) && p ? p.getIndex() : l + 1,
                                            v = o.getPosition(),
                                            g = c.getPosition() + c.getSize() - (v - h) + a - u <= e.position + e.size;
                                        if (d - f > 1 && g && this.triggerNeedPanel({
                                                axesEvent: t,
                                                siblingPanel: c,
                                                direction: wn.NEXT,
                                                indexRange: {
                                                    min: f + 1,
                                                    max: d - 1,
                                                    length: d - f - 1
                                                }
                                            }), n.circular && f === l && g) {
                                            var m = (y = i.firstPanel()) ? y.getIndex() : -1;
                                            m > 0 && this.triggerNeedPanel({
                                                axesEvent: t,
                                                siblingPanel: c,
                                                direction: wn.NEXT,
                                                indexRange: {
                                                    min: 0,
                                                    max: m - 1,
                                                    length: m
                                                }
                                            })
                                        }
                                        var P = i.lastPanel();
                                        if (P && f === P.getIndex() || !g) break;
                                        c = c.nextSibling
                                    }
                                    for (c = o; c;) {
                                        var y, E, x = e.position,
                                            C = c.getIndex(),
                                            b = c.prevSibling,
                                            w = !(C === (y = i.firstPanel()).getIndex()) && b ? b.getIndex() : -1;
                                        v = o.getPosition(), g = c.getPosition() - (v - h) - a + u >= x;
                                        if (C - w > 1 && g && this.triggerNeedPanel({
                                                axesEvent: t,
                                                siblingPanel: c,
                                                direction: wn.PREV,
                                                indexRange: {
                                                    min: w + 1,
                                                    max: C - 1,
                                                    length: C - w - 1
                                                }
                                            }), n.circular && 0 === C && g)
                                            if ((E = i.lastPanel()) && E.getIndex() < l) {
                                                var T = E.getIndex();
                                                this.triggerNeedPanel({
                                                    axesEvent: t,
                                                    siblingPanel: c,
                                                    direction: wn.PREV,
                                                    indexRange: {
                                                        min: T + 1,
                                                        max: l,
                                                        length: l - T
                                                    }
                                                })
                                            } var S = i.firstPanel();
                                        if (S && C === S.getIndex() || !g) break;
                                        c = c.prevSibling
                                    }
                                } else this.triggerNeedPanel({
                                    axesEvent: t,
                                    siblingPanel: null,
                                    direction: null,
                                    indexRange: {
                                        min: 0,
                                        max: l,
                                        length: l + 1
                                    }
                                })
                        }
                    }, e.triggerNeedPanel = function(t) {
                        var e = this,
                            n = t.axesEvent,
                            i = t.siblingPanel,
                            r = t.direction,
                            o = t.indexRange,
                            s = this.options,
                            a = this.state.checkedIndexes,
                            u = a.some((function(t) {
                                var e = t[0],
                                    n = t[1];
                                return e === o.min || n === o.max
                            })),
                            l = this.flicking.hasOn(mn.NEED_PANEL);
                        if (!u && l) {
                            a.push([o.min, o.max]);
                            var h = i ? i.getIndex() : 0,
                                c = !!n && n.isTrusted;
                            this.triggerEvent(mn.NEED_PANEL, n, c, {
                                index: h,
                                panel: i,
                                direction: r,
                                range: o,
                                fill: function(t) {
                                    var n = e.panelManager;
                                    if (!i) return e.insert(n.getRange().max + 1, t);
                                    var a = Rn(t),
                                        u = r === wn.NEXT ? a.slice(0, o.length) : a.slice(-o.length);
                                    return r === wn.NEXT ? s.circular && h === n.getLastIndex() ? e.insert(0, u) : i.insertAfter(u) : r === wn.PREV ? s.circular && 0 === h ? e.insert(o.max - u.length + 1, u) : i.insertBefore(u) : e.insert(0, u)
                                }
                            })
                        }
                    }, e.updateVisiblePanels = function() {
                        var t = this.state,
                            e = this.options,
                            n = this.panelManager,
                            i = this.stateMachine.getState(),
                            r = this.cameraElement,
                            o = e.renderExternal;
                        if (e.renderOnlyVisible)
                            if (this.nearestPanel) {
                                var s = this.visiblePanels,
                                    a = this.calcVisiblePanels(),
                                    u = this.checkVisiblePanelChange(s, a),
                                    l = u.addedPanels,
                                    h = u.removedPanels;
                                if (!(l.length <= 0 && h.length <= 0)) {
                                    if (i.holding) a.push.apply(a, h);
                                    else {
                                        var c = a[0].getPosition();
                                        t.positionOffset = c
                                    }
                                    if (a.forEach((function(e) {
                                            e.setPositionCSS(t.positionOffset)
                                        })), !o) {
                                        i.holding || h.forEach((function(t) {
                                            var e = t.getElement();
                                            e.parentNode && r.removeChild(e)
                                        }));
                                        var f = document.createDocumentFragment();
                                        l.forEach((function(t) {
                                            f.appendChild(t.getElement())
                                        })), r.appendChild(f)
                                    }
                                    var p = a[0],
                                        d = a[a.length - 1],
                                        v = function(t) {
                                            return t.getIndex() + (t.getCloneIndex() + 1) * n.getPanelCount()
                                        },
                                        g = {
                                            min: v(p),
                                            max: v(d)
                                        };
                                    this.visiblePanels = a, this.flicking.trigger(mn.VISIBLE_CHANGE, {
                                        type: mn.VISIBLE_CHANGE,
                                        range: g
                                    })
                                }
                            } else
                                for (this.visiblePanels = []; r.firstChild;) r.removeChild(r.firstChild)
                    }, e.checkVisiblePanelChange = function(t, e) {
                        var n = t.map((function() {
                                return 0
                            })),
                            i = e.map((function() {
                                return 0
                            }));
                        return t.forEach((function(t, r) {
                            e.forEach((function(e, o) {
                                t === e && (n[r]++, i[o]++)
                            }))
                        })), {
                            removedPanels: n.reduce((function(e, n, i) {
                                return 0 === n ? un(e, [t[i]]) : e
                            }), []),
                            addedPanels: i.reduce((function(t, n, i) {
                                return 0 === n ? un(t, [e[i]]) : t
                            }), [])
                        }
                    }, e.resizePanels = function(t) {
                        var e = this.options,
                            n = this.panelBboxes;
                        if (!0 !== e.isEqualSize)
                            if (e.isEqualSize) {
                                var i = e.isEqualSize;
                                t.forEach((function(t) {
                                    var e = t.getOverlappedClass(i);
                                    e ? (t.resize(n[e]), n[e] = t.getBbox()) : t.resize()
                                }))
                            } else t.forEach((function(t) {
                                t.resize()
                            }));
                        else {
                            if (!n.default) {
                                var r = t[0];
                                n.default = r.getBbox()
                            }
                            var o = n.default;
                            t.forEach((function(t) {
                                t.resize(o)
                            }))
                        }
                    }, e.createPanInput = function() {
                        var t = this.options;
                        this.panInput = new rn(this.viewportElement, {
                            inputType: t.inputType,
                            thresholdAngle: t.thresholdAngle,
                            iOSEdgeSwipeThreshold: t.iOSEdgeSwipeThreshold,
                            scale: t.horizontal ? [-1, 0] : [0, -1],
                            releaseOnScroll: !0
                        }), this.axes.connect(t.horizontal ? ["flick", ""] : ["", "flick"], this.panInput)
                    }, t
                }(),
                ni = function(t) {
                    function e(e, n) {
                        void 0 === n && (n = {});
                        var i, r = t.call(this) || this;
                        if (r.contentsReadyChecker = null, r.isPanelChangedAtBeforeSync = !1, r.resize = function() {
                                var t = r.viewport,
                                    e = r.options,
                                    n = r.getElement(),
                                    i = t.panelManager.allPanels();
                                e.isConstantSize || i.filter((function(t) {
                                    return !!t
                                })).forEach((function(t) {
                                    return t.unCacheBbox()
                                }));
                                var o = e.renderOnlyVisible && !e.isConstantSize && !0 !== e.isEqualSize,
                                    s = n.parentElement,
                                    a = s.style.height;
                                return s.style.height = s.offsetHeight + "px", t.unCacheBbox(), t.updateBbox(), o && t.appendUncachedPanelElements(i), t.resize(), s.style.height = a, r
                            }, r.triggerEvent = function(e, n, i, o) {
                                void 0 === o && (o = {});
                                var s = r.viewport,
                                    a = !0;
                                if (s) {
                                    var u = s.stateMachine.getState(),
                                        l = s.getScrollArea(),
                                        h = l.prev,
                                        c = l.next,
                                        f = Vn(s.getCameraPosition(), [h, h, c]);
                                    r.options.circular && (f %= 1), a = !t.prototype.trigger.call(r, e, An({
                                        type: e,
                                        index: r.getIndex(),
                                        panel: r.getCurrentPanel(),
                                        direction: u.direction,
                                        holding: u.holding,
                                        progress: f,
                                        axesEvent: n,
                                        isTrusted: i
                                    }, o))
                                }
                                return {
                                    onSuccess: function(t) {
                                        return a || t(), this
                                    },
                                    onStopped: function(t) {
                                        return a && t(), this
                                    }
                                }
                            }, r.moveCamera = function(t) {
                                var e = r.viewport,
                                    n = e.stateMachine.getState(),
                                    i = r.options,
                                    o = t.pos.flick,
                                    s = e.getCameraPosition();
                                if (t.isTrusted && n.holding) {
                                    var a = i.horizontal ? t.inputEvent.offsetX : t.inputEvent.offsetY,
                                        u = o - s,
                                        l = a < 0 === o < s;
                                    if (i.circular && l) u = (u > 0 ? -1 : 1) * (e.getScrollAreaSize() - Math.abs(u));
                                    var h = 0 === u ? n.direction : u > 0 ? wn.NEXT : wn.PREV;
                                    n.direction = h
                                }
                                return n.delta += t.delta.flick, e.moveCamera(o, t), r.triggerEvent(mn.MOVE, t, t.isTrusted).onStopped((function() {
                                    e.moveCamera(s, t)
                                }))
                            }, On(e)) {
                            if (!(i = document.querySelector(e))) throw new Error("Base element doesn't exist.")
                        } else {
                            if (!e.nodeName || 1 !== e.nodeType) throw new Error("Element should be provided in string or HTMLElement.");
                            i = e
                        }
                        r.wrapper = i, r.options = An({}, pn, n);
                        var o = r.options,
                            s = o.moveType;
                        return s in cn && (o.moveType = cn[s]), r.viewport = new ei(r, r.options, r.triggerEvent), r.listenInput(), r.listenResize(), r
                    }
                    an(e, t);
                    var n = e.prototype;
                    return n.prev = function(t) {
                        var e = this.getCurrentPanel(),
                            n = this.viewport.stateMachine.getState();
                        if (e && n.type === yn) {
                            var i = e.prev();
                            i && i.focus(t)
                        }
                        return this
                    }, n.next = function(t) {
                        var e = this.getCurrentPanel(),
                            n = this.viewport.stateMachine.getState();
                        if (e && n.type === yn) {
                            var i = e.next();
                            i && i.focus(t)
                        }
                        return this
                    }, n.moveTo = function(t, e) {
                        var n = this.viewport,
                            i = n.panelManager.get(t),
                            r = n.stateMachine.getState();
                        if (!i || r.type !== yn) return this;
                        var o = i.getAnchorPosition(),
                            s = n.getHangerPosition(),
                            a = i;
                        if (this.options.circular) {
                            var u = n.getScrollAreaSize(),
                                l = [o - u, o, o + u].reduce((function(t, e) {
                                    return Math.abs(e - s) < Math.abs(t - s) ? e : t
                                }), 1 / 0) - i.getRelativeAnchorPosition(),
                                h = i.getIdenticalPanels(),
                                c = l - o;
                            c > 0 ? a = h[1] : c < 0 && (a = h[h.length - 1]), (a = a.clone(a.getCloneIndex(), !0)).setPosition(l)
                        }
                        var f = this.getIndex();
                        if (s === a.getAnchorPosition() && f === t) return this;
                        var p = i.getIndex() === n.getCurrentIndex() ? "" : mn.CHANGE;
                        return n.moveTo(a, n.findEstimatedPosition(a), p, null, e), this
                    }, n.getIndex = function() {
                        return this.viewport.getCurrentIndex()
                    }, n.getElement = function() {
                        return this.wrapper
                    }, n.getSize = function() {
                        return this.viewport.getSize()
                    }, n.getCurrentPanel = function() {
                        var t = this.viewport.getCurrentPanel();
                        return t || null
                    }, n.getPanel = function(t) {
                        var e = this.viewport.panelManager.get(t);
                        return e || null
                    }, n.getAllPanels = function(t) {
                        var e = this.viewport.panelManager;
                        return (t ? e.allPanels() : e.originalPanels()).filter((function(t) {
                            return !!t
                        }))
                    }, n.getVisiblePanels = function() {
                        return this.viewport.calcVisiblePanels()
                    }, n.getPanelCount = function() {
                        return this.viewport.panelManager.getPanelCount()
                    }, n.getCloneCount = function() {
                        return this.viewport.panelManager.getCloneCount()
                    }, n.getLastIndex = function() {
                        return this.viewport.panelManager.getLastIndex()
                    }, n.setLastIndex = function(t) {
                        return this.viewport.setLastIndex(t), this
                    }, n.isPlaying = function() {
                        return this.viewport.stateMachine.getState().playing
                    }, n.enableInput = function() {
                        return this.viewport.enable(), this
                    }, n.disableInput = function() {
                        return this.viewport.disable(), this
                    }, n.getStatus = function() {
                        var t = this.viewport,
                            e = t.panelManager.originalPanels().filter((function(t) {
                                return !!t
                            })).map((function(t) {
                                return {
                                    html: t.getElement().outerHTML,
                                    index: t.getIndex(),
                                    position: t.getPosition()
                                }
                            }));
                        return {
                            index: t.getCurrentIndex(),
                            panels: e,
                            position: t.getCameraPosition()
                        }
                    }, n.setStatus = function(t) {
                        this.viewport.restore(t)
                    }, n.addPlugins = function(t) {
                        return this.viewport.addPlugins(t), this
                    }, n.removePlugins = function(t) {
                        return this.viewport.removePlugins(t), this
                    }, n.destroy = function(t) {
                        var e;
                        for (var n in void 0 === t && (t = {}), this.off(), this.options.autoResize && window.removeEventListener("resize", this.resize), this.viewport.destroy(t), null === (e = this.contentsReadyChecker) || void 0 === e || e.destroy(), this) this[n] = null
                    }, n.prepend = function(t) {
                        var e = this.viewport,
                            n = Rn(t),
                            i = Math.max(e.panelManager.getRange().min - n.length, 0),
                            r = e.insert(i, n);
                        return this.checkContentsReady(r), r
                    }, n.append = function(t) {
                        var e = this.viewport,
                            n = e.insert(e.panelManager.getRange().max + 1, t);
                        return this.checkContentsReady(n), n
                    }, n.replace = function(t, e) {
                        var n = this.viewport.replace(t, e);
                        return this.checkContentsReady(n), n
                    }, n.remove = function(t, e) {
                        return void 0 === e && (e = 1), this.viewport.remove(t, e)
                    }, n.getRenderingIndexes = function(t) {
                        var e = this.viewport,
                            n = e.getVisiblePanels(),
                            i = t.maintained.reduce((function(t, e) {
                                var n = e[0];
                                return t[e[1]] = n, t
                            }), {}),
                            r = t.list.length,
                            o = t.added,
                            s = un(n.map((function(t) {
                                return function(t) {
                                    return t.getIndex() + (t.getCloneIndex() + 1) * r
                                }(t)
                            })).filter((function(t) {
                                return null != i[t % r]
                            })), o),
                            a = e.panelManager.allPanels();
                        return e.setVisiblePanels(s.map((function(t) {
                            return a[t]
                        }))), s
                    }, n.beforeSync = function(t) {
                        var e, n = this,
                            i = t.maintained,
                            r = t.added,
                            o = t.changed,
                            s = t.removed,
                            a = this.viewport,
                            u = a.panelManager,
                            l = this.options.circular,
                            h = a.getCurrentPanel(),
                            c = u.getCloneCount(),
                            f = u.clonedPanels(),
                            p = a.getVisiblePanels().filter((function(t) {
                                return Hn(s, (function(e) {
                                    return e === t.getIndex()
                                })) < 0
                            }));
                        if (a.setVisiblePanels(p), r.length <= 0 && s.length <= 0 && o.length <= 0 && c === f.length) return this;
                        var d = u.originalPanels(),
                            v = [],
                            g = Ln(c).map((function() {
                                return []
                            }));
                        i.forEach((function(t) {
                            var e = t[0],
                                n = t[1];
                            v[n] = d[e], v[n].setIndex(n)
                        })), r.forEach((function(t) {
                            v[t] = new Yn(null, t, n.viewport)
                        })), l && Ln(c).forEach((function(t) {
                            var e = f[t],
                                n = g[t];
                            i.forEach((function(i) {
                                var r = i[0],
                                    o = i[1];
                                n[o] = e ? e[r] : v[o].clone(t, !1), n[o].setIndex(o)
                            })), r.forEach((function(e) {
                                var i = v[e];
                                n[e] = i.clone(t, !1)
                            }))
                        })), r.forEach((function(t) {
                            a.updateCheckedIndexes({
                                min: t,
                                max: t
                            })
                        })), s.forEach((function(t) {
                            a.updateCheckedIndexes({
                                min: t - 1,
                                max: t + 1
                            })
                        }));
                        var m = a.getCheckedIndexes();
                        m.forEach((function(t, e) {
                            var n = t[0],
                                i = t[1],
                                o = r.filter((function(t) {
                                    return t < n && u.has(t)
                                })).length - s.filter((function(t) {
                                    return t < n
                                })).length;
                            m.splice(e, 1, [n + o, i + o])
                        })), o.length > 0 && i.forEach((function(t) {
                            var e = t[1];
                            a.updateCheckedIndexes({
                                min: e,
                                max: e
                            })
                        })), u.replacePanels(v, g);
                        var P = null !== (e = null == h ? void 0 : h.getIndex()) && void 0 !== e ? e : -1,
                            y = Hn(s, (function(t) {
                                return t === P
                            })) >= 0;
                        (!h || y) && v.length > 0 ? a.setCurrentPanel(v[0]) : v.length <= 0 && a.setCurrentPanel(void 0), this.isPanelChangedAtBeforeSync = !0
                    }, n.sync = function(t) {
                        var e = t.list,
                            n = t.maintained,
                            i = t.added,
                            r = t.changed,
                            o = t.removed;
                        if (i.length <= 0 && o.length <= 0 && r.length <= 0) return this;
                        var s = this.viewport,
                            a = this.options,
                            u = a.renderOnlyVisible,
                            l = a.circular,
                            h = s.panelManager;
                        if (!u) {
                            var c = h.getRange(),
                                f = t;
                            if (l) {
                                var p = c.max,
                                    d = e.length / (h.getCloneCount() + 1) >> 0,
                                    v = i.filter((function(t) {
                                        return t < d
                                    })),
                                    g = o.filter((function(t) {
                                        return t <= p
                                    }));
                                f = {
                                    added: v,
                                    maintained: n.filter((function(t) {
                                        return t[0] <= p
                                    })),
                                    removed: g,
                                    changed: r.filter((function(t) {
                                        return t[0] <= p
                                    }))
                                }
                            }
                            this.beforeSync(f)
                        }
                        var m = u ? s.getVisiblePanels() : this.getAllPanels(!0);
                        return i.forEach((function(t) {
                            var n = e[t],
                                i = m[t];
                            i.setElement(n), i.unCacheBbox()
                        })), this.isPanelChangedAtBeforeSync && (s.setVisiblePanels([]), this.isPanelChangedAtBeforeSync = !1), s.resize(), this
                    }, n.listenInput = function() {
                        var t = this,
                            e = t.viewport,
                            n = e.stateMachine;
                        t.eventContext = {
                            flicking: t,
                            viewport: t.viewport,
                            transitTo: n.transitTo,
                            triggerEvent: t.triggerEvent,
                            moveCamera: t.moveCamera,
                            stopCamera: e.stopCamera
                        };
                        var i = {},
                            r = function(e) {
                                var r = Pn[e];
                                i[r] = function(e) {
                                    return n.fire(r, e, t.eventContext)
                                }
                            };
                        for (var o in Pn) r(o);
                        t.viewport.connectAxesHandler(i)
                    }, n.listenResize = function() {
                        var t = this,
                            e = this.options;
                        if (e.autoResize && window.addEventListener("resize", this.resize), e.resizeOnContentsReady) {
                            var n = new R;
                            n.on("preReady", (function() {
                                t.resize()
                            })), n.on("readyElement", (function(e) {
                                e.hasLoading && e.isPreReadyOver && t.resize()
                            })), n.on("error", (function(e) {
                                t.trigger(mn.CONTENT_ERROR, {
                                    type: mn.CONTENT_ERROR,
                                    element: e.element
                                })
                            })), n.check([this.wrapper]), this.contentsReadyChecker = n
                        }
                    }, n.checkContentsReady = function(t) {
                        var e;
                        null === (e = this.contentsReadyChecker) || void 0 === e || e.check(t.map((function(t) {
                            return t.getElement()
                        })))
                    }, e.VERSION = "3.8.4", e.DIRECTION = wn, e.EVENTS = mn, e
                }(r),
                ii = n(0),
                ri = function() {
                    function t() {
                        this.keys = [], this.values = []
                    }
                    var e = t.prototype;
                    return e.get = function(t) {
                        return this.values[this.keys.indexOf(t)]
                    }, e.set = function(t, e) {
                        var n = this.keys,
                            i = this.values,
                            r = n.indexOf(t),
                            o = -1 === r ? n.length : r;
                        n[o] = t, i[o] = e
                    }, t
                }(),
                oi = function() {
                    function t() {
                        this.object = {}
                    }
                    var e = t.prototype;
                    return e.get = function(t) {
                        return this.object[t]
                    }, e.set = function(t, e) {
                        this.object[t] = e
                    }, t
                }(),
                si = "function" == typeof Map,
                ai = function() {
                    function t() {}
                    var e = t.prototype;
                    return e.connect = function(t, e) {
                        this.prev = t, this.next = e, t && (t.next = this), e && (e.prev = this)
                    }, e.disconnect = function() {
                        var t = this.prev,
                            e = this.next;
                        t && (t.next = e), e && (e.prev = t)
                    }, e.getIndex = function() {
                        for (var t = this, e = -1; t;) t = t.prev, ++e;
                        return e
                    }, t
                }();
            var ui = function() {
                function t(t, e, n, i, r, o, s, a) {
                    this.prevList = t, this.list = e, this.added = n, this.removed = i, this.changed = r, this.maintained = o, this.changedBeforeAdded = s, this.fixed = a
                }
                var e = t.prototype;
                return Object.defineProperty(e, "ordered", {
                    get: function() {
                        return this.cacheOrdered || this.caculateOrdered(), this.cacheOrdered
                    },
                    enumerable: !0,
                    configurable: !0
                }), Object.defineProperty(e, "pureChanged", {
                    get: function() {
                        return this.cachePureChanged || this.caculateOrdered(), this.cachePureChanged
                    },
                    enumerable: !0,
                    configurable: !0
                }), e.caculateOrdered = function() {
                    var t = function(t, e) {
                            var n = [],
                                i = [];
                            return t.forEach((function(t) {
                                var e = t[0],
                                    r = t[1],
                                    o = new ai;
                                n[e] = o, i[r] = o
                            })), n.forEach((function(t, e) {
                                t.connect(n[e - 1])
                            })), t.filter((function(t, n) {
                                return !e[n]
                            })).map((function(t, e) {
                                var r = t[0],
                                    o = t[1];
                                if (r === o) return [0, 0];
                                var s = n[r],
                                    a = i[o - 1],
                                    u = s.getIndex();
                                return s.disconnect(), a ? s.connect(a, a.next) : s.connect(void 0, n[0]), [u, s.getIndex()]
                            }))
                        }(this.changedBeforeAdded, this.fixed),
                        e = this.changed,
                        n = [];
                    this.cacheOrdered = t.filter((function(t, i) {
                        var r = t[0],
                            o = t[1],
                            s = e[i],
                            a = s[0],
                            u = s[1];
                        if (r !== o) return n.push([a, u]), !0
                    })), this.cachePureChanged = n
                }, t
            }();

            function li(t, e, n) {
                var i = si ? Map : n ? oi : ri,
                    r = n || function(t) {
                        return t
                    },
                    o = [],
                    s = [],
                    a = [],
                    u = t.map(r),
                    l = e.map(r),
                    h = new i,
                    c = new i,
                    f = [],
                    p = [],
                    d = {},
                    v = [],
                    g = 0,
                    m = 0;
                return u.forEach((function(t, e) {
                    h.set(t, e)
                })), l.forEach((function(t, e) {
                    c.set(t, e)
                })), u.forEach((function(t, e) {
                    var n = c.get(t);
                    void 0 === n ? (++m, s.push(e)) : d[n] = m
                })), l.forEach((function(t, e) {
                    var n = h.get(t);
                    void 0 === n ? (o.push(e), ++g) : (a.push([n, e]), m = d[e] || 0, f.push([n - m, e - g]), p.push(e === n), n !== e && v.push([n, e]))
                })), s.reverse(), new ui(t, e, o, s, v, a, f, p)
            }
            var hi = function() {
                    function t(t, e) {
                        void 0 === t && (t = []), this.findKeyCallback = e, this.list = [].slice.call(t)
                    }
                    return t.prototype.update = function(t) {
                        var e = [].slice.call(t),
                            n = li(this.list, e, this.findKeyCallback);
                        return this.list = e, n
                    }, t
                }(),
                ci = function(t, e) {
                    return (ci = Object.setPrototypeOf || {
                            __proto__: []
                        }
                        instanceof Array && function(t, e) {
                            t.__proto__ = e
                        } || function(t, e) {
                            for (var n in e) e.hasOwnProperty(n) && (t[n] = e[n])
                        })(t, e)
                };
            var fi, pi = "function" == typeof Map ? void 0 : (fi = 0, function(t) {
                return t.__DIFF_KEY__ || (t.__DIFF_KEY__ = ++fi)
            });
            var di = function(t) {
                    function e(e) {
                        return void 0 === e && (e = []), t.call(this, e, pi) || this
                    }
                    return function(t, e) {
                        function n() {
                            this.constructor = t
                        }
                        ci(t, e), t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype, new n)
                    }(e, t), e
                }(hi),
                vi = function(t, e) {
                    return (vi = Object.setPrototypeOf || {
                            __proto__: []
                        }
                        instanceof Array && function(t, e) {
                            t.__proto__ = e
                        } || function(t, e) {
                            for (var n in e) e.hasOwnProperty(n) && (t[n] = e[n])
                        })(t, e)
                };
            /*! *****************************************************************************
            Copyright (c) Microsoft Corporation.

            Permission to use, copy, modify, and/or distribute this software for any
            purpose with or without fee is hereby granted.

            THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
            REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
            AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
            INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
            LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
            OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
            PERFORMANCE OF THIS SOFTWARE.
            ***************************************************************************** */
            function gi(t, e) {
                function n() {
                    this.constructor = t
                }
                vi(t, e), t.prototype = null === e ? Object.create(e) : (n.prototype = e.prototype, new n)
            }
            var mi = function() {
                return (mi = Object.assign || function(t) {
                    for (var e, n = 1, i = arguments.length; n < i; n++)
                        for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r) && (t[r] = e[r]);
                    return t
                }).apply(this, arguments)
            };
            var Pi = function(t) {
                    function e() {
                        return null !== t && t.apply(this, arguments) || this
                    }
                    return gi(e, t), e.prototype.render = function() {
                        return this.props.children
                    }, e
                }(ii.Component),
                yi = {
                    tag: "div",
                    viewportTag: "div",
                    cameraTag: "div",
                    classPrefix: "eg-flick",
                    plugins: [],
                    onNeedPanel: function(t) {},
                    onMoveStart: function(t) {},
                    onMove: function(t) {},
                    onMoveEnd: function(t) {},
                    onHoldStart: function(t) {},
                    onHoldEnd: function(t) {},
                    onRestore: function(t) {},
                    onSelect: function(t) {},
                    onChange: function(t) {},
                    onVisibleChange: function(t) {}
                },
                Ei = function(t) {
                    function e(e) {
                        var n = t.call(this, e) || this;
                        n.state = {
                            cloneCount: 0
                        }, n.options = mi(mi({}, pn), {
                            renderExternal: !0
                        }), n.pluginsDiffer = new hi;
                        var i = n.options;
                        for (var r in e) r in pn && (i[r] = e[r]);
                        return n
                    }
                    gi(e, t);
                    var n = e.prototype;
                    return n.render = function() {
                            var t = this,
                                e = this.props,
                                n = e.tag,
                                i = e.viewportTag,
                                r = e.cameraTag,
                                o = e.classPrefix,
                                s = {};
                            for (var a in e) a in yi || a in pn || (s[a] = e[a]);
                            return Object(ii.createElement)(n, mi({}, s, {
                                ref: function(e) {
                                    e && (t.containerElement = e)
                                }
                            }), Object(ii.createElement)(i, {
                                className: o + "-viewport"
                            }, Object(ii.createElement)(r, {
                                className: o + "-camera",
                                ref: function(e) {
                                    e && (t.cameraElement = e)
                                }
                            }, this.renderPanels())))
                        }, n.componentDidUpdate = function() {
                            var t = this.childrenDiffer.update(this.getElements());
                            this.flicking.sync(t), this.checkPlugins(), this.checkCloneCount()
                        }, n.componentDidMount = function() {
                            var t = this;
                            this.childrenDiffer = new di(this.getElements()), this.flicking = new ni(this.containerElement, mi(mi({}, this.options), {
                                framework: "react",
                                frameworkVersion: ii.version
                            })).on({
                                moveStart: function(e) {
                                    return t.props.onMoveStart(e)
                                },
                                move: function(e) {
                                    return t.props.onMove(e)
                                },
                                moveEnd: function(e) {
                                    return t.props.onMoveEnd(e)
                                },
                                holdStart: function(e) {
                                    return t.props.onHoldStart(e)
                                },
                                holdEnd: function(e) {
                                    return t.props.onHoldEnd(e)
                                },
                                select: function(e) {
                                    return t.props.onSelect(e)
                                },
                                needPanel: function(e) {
                                    return t.props.onNeedPanel(e)
                                },
                                change: function(e) {
                                    return t.props.onChange(e)
                                },
                                restore: function(e) {
                                    return t.props.onRestore(e)
                                },
                                visibleChange: function(e) {
                                    t.props.onVisibleChange(e), t.forceUpdate()
                                }
                            });
                            var e = this.getChildren();
                            this.jsxDiffer = new hi(e.map((function(t) {
                                return "" + t.key
                            }))), this.props.status && this.setStatus(this.props.status), this.checkPlugins(), this.checkCloneCount(), this.props.renderOnlyVisible && this.forceUpdate()
                        }, n.componentWillUnmount = function() {
                            this.destroy({
                                preserveUI: !0
                            })
                        }, n.checkPlugins = function() {
                            var t = this.pluginsDiffer.update(this.props.plugins),
                                e = t.list,
                                n = t.added,
                                i = t.removed,
                                r = t.prevList;
                            this.flicking.addPlugins(n.map((function(t) {
                                return e[t]
                            }))), this.flicking.removePlugins(i.map((function(t) {
                                return r[t]
                            })))
                        }, n.checkCloneCount = function() {
                            var t = this.flicking.getCloneCount();
                            this.state.cloneCount !== t && this.setState({
                                cloneCount: t
                            })
                        }, n.renderPanels = function() {
                            var t, e = this.props.renderOnlyVisible,
                                n = this.flicking,
                                i = this.getChildren();
                            if (n && e) {
                                var r = this.jsxDiffer.update(i.map((function(t) {
                                        return "" + t.key
                                    }))),
                                    o = i.length;
                                n.beforeSync(r);
                                var s = n.getRenderingIndexes(r);
                                t = s.map((function(t) {
                                    if (t >= o) {
                                        var e = t % o,
                                            n = Math.floor(t / o) - 1,
                                            r = i[e];
                                        return Object(ii.createElement)(Pi, {
                                            key: "clone" + n + r.key
                                        }, r)
                                    }
                                    return i[t]
                                }))
                            } else {
                                var a = this.state.cloneCount;
                                t = function() {
                                    for (var t = 0, e = 0, n = arguments.length; e < n; e++) t += arguments[e].length;
                                    var i = Array(t),
                                        r = 0;
                                    for (e = 0; e < n; e++)
                                        for (var o = arguments[e], s = 0, a = o.length; s < a; s++, r++) i[r] = o[s];
                                    return i
                                }(i);
                                for (var u = function(e) {
                                        t = t.concat(i.map((function(t) {
                                            return Object(ii.createElement)(Pi, {
                                                key: "clone" + e + t.key
                                            }, t)
                                        })))
                                    }, l = 0; l < a; ++l) u(l)
                            }
                            return t
                        }, n.getChildren = function() {
                            var t = ii.Children.toArray(this.props.children).slice();
                            return "number" == typeof this.props.lastIndex ? t.slice(0, this.props.lastIndex + 1) : t
                        }, n.getElements = function() {
                            return this.cameraElement.children
                        }, e.defaultProps = yi,
                        function(t, e, n, i) {
                            var r, o = arguments.length,
                                s = o < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, n) : i;
                            if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, n, i);
                            else
                                for (var a = t.length - 1; a >= 0; a--)(r = t[a]) && (s = (o < 3 ? r(s) : o > 3 ? r(e, n, s) : r(e, n)) || s);
                            o > 3 && s && Object.defineProperty(e, n, s)
                        }([Fn], e.prototype, "flicking", void 0), e
                }(ii.Component);
            e.a = Ei
        }
    }
]);
//# sourceMappingURL=35.659e06c144de4df7ecce.js.map