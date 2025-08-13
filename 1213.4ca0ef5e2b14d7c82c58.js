(window.webpackJsonp = window.webpackJsonp || []).push([
    [1213], {
        1754: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return r
            }));
            var r = "callbackOCRResponse"
        },
        1772: function(e, t, n) {
            "use strict";
            n.d(t, "d", (function() {
                return l
            })), n.d(t, "c", (function() {
                return u
            })), n.d(t, "b", (function() {
                return s
            })), n.d(t, "a", (function() {
                return m
            }));
            var r, a = n(10),
                o = n(46),
                c = n(1754),
                i = function(e, t, n, r) {
                    return new(n || (n = Promise))((function(a, o) {
                        function c(e) {
                            try {
                                l(r.next(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(r.throw(e))
                            } catch (e) {
                                o(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? a(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((r = r.apply(e, t || [])).next())
                    }))
                };

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c.a,
                    n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                window[t] && !n || (window[t] = function(t) {
                    try {
                        var n = t;
                        "string" == typeof t && (n = JSON.parse(t)), e(n)
                    } catch (t) {
                        e({}, t)
                    }
                })
            }

            function u() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : c.a;
                window[e] = void 0
            }

            function s() {
                return {
                    scan: a.a.t("cts_ocr_guide"),
                    confirm: a.a.t("member_Imageconfirm_ocr")
                }
            }
            var f, b = void 0 !== (null === (r = window.oneapp) || void 0 === r ? void 0 : r.openOCR),
                m = function() {
                    return i(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (b) {
                                        e.next = 2;
                                        break
                                    }
                                    return e.abrupt("return", !1);
                                case 2:
                                    if (e.prev = 2, void 0 !== f) {
                                        e.next = 7;
                                        break
                                    }
                                    return e.next = 6, o.h.getOCRAuth();
                                case 6:
                                    f = e.sent;
                                case 7:
                                    return e.abrupt("return", f);
                                case 10:
                                    return e.prev = 10, e.t0 = e.catch(2), e.abrupt("return", !1);
                                case 13:
                                case "end":
                                    return e.stop()
                            }
                        }), e, null, [
                            [2, 10]
                        ])
                    })))
                }
        },
        1786: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return o
            })), n.d(t, "b", (function() {
                return c
            }));
            var r = n(7),
                a = {
                    scan: {
                        description: "",
                        firebase: {
                            key: "category",
                            value: "add_member"
                        }
                    },
                    confirm: {
                        description: "",
                        firebase: {
                            key: "category",
                            value: "add_member"
                        }
                    },
                    type: "DOMAIN_USER_CREATION",
                    callback: n(1754).a
                };

            function o(e) {
                var t = Object(r.cloneDeep)(a);
                return t.scan.description = e.scan, t.confirm.description = e.confirm, e.callbackId && (t.callback = e.callbackId), t
            }

            function c(e) {
                return ["nameCard", JSON.stringify(o(e))]
            }
        },
        1973: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(1974),
                c = function(e, t) {
                    var n = {};
                    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var a = 0;
                        for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) t.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[a]) && (n[r[a]] = e[r[a]])
                    }
                    return n
                };
            t.a = function(e) {
                var t = e.ocrField,
                    n = e.callback,
                    r = e.onClickButton,
                    i = e.children,
                    l = c(e, ["ocrField", "callback", "onClickButton", "children"]),
                    u = Object(o.a)({
                        ocrField: t,
                        callback: n
                    }).callback;
                return a.a.createElement("button", Object.assign({}, l, {
                    type: "button",
                    onClick: function(e) {
                        r && r(e), u()
                    }
                }), i)
            }
        },
        1974: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return s
            }));
            var r = n(0),
                a = n(144),
                o = n(1786),
                c = n(1772),
                i = n(1754);

            function l(e) {
                return function(e) {
                    if (Array.isArray(e)) return u(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function s(e) {
                var t = e.ocrField,
                    n = void 0 === t ? {
                        scan: "",
                        confirm: ""
                    } : t,
                    u = e.callback,
                    s = Object(r.useMemo)((function() {
                        return Object(c.b)()
                    }), []),
                    f = Object(r.useMemo)((function() {
                        return n.callbackId || "".concat(i.a, "_").concat(Object(a.a)())
                    }), []);
                Object(r.useEffect)((function() {
                    return Object(c.d)(u, f),
                        function() {
                            return Object(c.c)(f)
                        }
                }), [u]);
                return {
                    callback: function() {
                        try {
                            var e;
                            (e = window.oneapp).openOCR.apply(e, l(Object(o.b)({
                                scan: n.scan || s.scan,
                                confirm: n.confirm || s.confirm,
                                callbackId: f
                            })))
                        } catch (e) {
                            u({
                                telephones: [{
                                    content: "821053684282",
                                    typeCode: "MOBILE"
                                }, {
                                    content: "827048374032",
                                    typeCode: "WORK"
                                }, {
                                    content: "82262961040",
                                    typeCode: "WORK_FAX"
                                }],
                                webSites: [{
                                    content: "www.nts-corp.com",
                                    typeCode: "WORK"
                                }],
                                locations: [{
                                    content: "14th Fl.,186,Gasan digital 1-ro,Geumcheon-gu,Seoul,153-803,Korea",
                                    typeCode: "WORK"
                                }],
                                emails: [{
                                    content: "songmiyeong@nhn.com",
                                    typeCode: "WORK"
                                }],
                                organizations: [{
                                    content: "NHN TECHNOLOGY SERVICES Corp.",
                                    title: "Assistant Manager･",
                                    department: "LINETest Team"
                                }],
                                name: {
                                    firstName: "Song",
                                    lastName: "Miyeong"
                                }
                            })
                        }
                    }
                }
            }
        },
        2056: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return j
            })), n.d(t, "a", (function() {
                return w
            }));
            var r = n(0),
                a = n(144),
                o = n(45),
                c = n(28),
                i = (o.isIOS && c.a, !!c.a && (o.isIOS || !!window.oneapp.getLocalStorageData));

            function l() {
                return window.__callbackLocalStorageResponse || (window.__callbackLocalStorageResponse = function(e) {
                    try {
                        var t = ("string" == typeof e ? JSON.parse(e) : e) || {},
                            n = t.callbackId,
                            r = t.result,
                            a = "string" == typeof r ? JSON.parse(r) : r;
                        a || (a = {
                            key: "",
                            value: ""
                        }), n && window[n] && window[n](a)
                    } catch (e) {
                        console.log(e)
                    }
                }), !0
            }

            function u(e, t) {
                ! function(e, t) {
                    window[e] = t
                }(e, (function(n) {
                    t(n), window[e] = void 0
                }))
            }

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function f(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function b(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, m(r.key), r)
                }
            }

            function m(e) {
                var t = function(e, t) {
                    if ("object" != s(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != s(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == s(t) ? t : t + ""
            }
            var y = function(e) {},
                v = function() {
                    function e() {
                        var t = this,
                            n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : y;
                        if (f(this, e), this.callbackId = "callbackId".concat(Object(a.a)()), !i) throw new Error("use WebLocalStorage!");
                        var r = this.callbackId;
                        this.getCb = n, l(), window[r] = function(e) {
                            t.sync(e.key, e.value)
                        }
                    }
                    var t, n, r;
                    return t = e, (n = [{
                        key: "sync",
                        value: function(e) {
                            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            this.syncLocalStorageMap(e, t), this.getCb({
                                key: e,
                                value: t
                            })
                        }
                    }, {
                        key: "syncLocalStorageMap",
                        value: function(t) {
                            var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            n ? e.Storage.set(t, n) : e.Storage.has(t) && e.Storage.delete(t)
                        }
                    }, {
                        key: "getDefaultParams",
                        value: function() {
                            var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.callbackId;
                            return Object.assign(Object.assign({}, e.defaultParams), {
                                callbackId: t
                            })
                        }
                    }, {
                        key: "syncLocalStorageItem",
                        value: function(e) {
                            var t, n, r, a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.callbackId,
                                o = Object.assign(Object.assign({}, this.getDefaultParams(a)), {
                                    key: e
                                });
                            try {
                                window.oneapp.getLocalStorageData(JSON.stringify(o))
                            } catch (e) {
                                console.log(e), null === (r = null === (n = null === (t = window.webkit) || void 0 === t ? void 0 : t.messageHandlers) || void 0 === n ? void 0 : n.getLocalStorageItem) || void 0 === r || r.postMessage(o)
                            }
                        }
                    }, {
                        key: "getItem",
                        value: function(t, n) {
                            var r = this;
                            if (!n) {
                                this.syncLocalStorageItem(t);
                                var o = e.Storage.get(t);
                                return "string" == typeof o ? o : null
                            }
                            var c = "tempCallbackId".concat(Object(a.a)());
                            u(c, (function(e) {
                                n(e), r.syncLocalStorageMap(t, e.value)
                            })), this.syncLocalStorageItem(t, c)
                        }
                    }, {
                        key: "setItem",
                        value: function(e, t) {
                            var n, r, a, o = Object.assign(Object.assign({}, this.getDefaultParams()), {
                                key: e,
                                value: t
                            });
                            try {
                                window.oneapp.saveLocalStorageData(JSON.stringify(o))
                            } catch (e) {
                                null === (a = null === (r = null === (n = window.webkit) || void 0 === n ? void 0 : n.messageHandlers) || void 0 === r ? void 0 : r.saveLocalStorageItem) || void 0 === a || a.postMessage(o)
                            } finally {
                                this.sync(e, t)
                            }
                        }
                    }, {
                        key: "removeItem",
                        value: function(e) {
                            var t, n, r, a = Object.assign(Object.assign({}, this.getDefaultParams()), {
                                key: e
                            });
                            try {
                                window.oneapp.removeLocalStorageData(JSON.stringify(a))
                            } catch (e) {
                                null === (r = null === (n = null === (t = window.webkit) || void 0 === t ? void 0 : t.messageHandlers) || void 0 === n ? void 0 : n.removeLocalStorageItem) || void 0 === r || r.postMessage(a)
                            } finally {
                                this.sync(e)
                            }
                        }
                    }]) && b(t.prototype, n), r && b(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), e
                }();

            function p(e) {
                return (p = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function d(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var r = t[n];
                    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, g(r.key), r)
                }
            }

            function g(e) {
                var t = function(e, t) {
                    if ("object" != p(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var r = n.call(e, t || "default");
                        if ("object" != p(r)) return r;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == p(t) ? t : t + ""
            }
            v.defaultParams = {
                service: "admin",
                callback: "__callbackLocalStorageResponse"
            }, v.Storage = new Map;
            var w = i ? v : function() {
                function e() {
                    if (function(e, t) {
                            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
                        }(this, e), i) throw new Error("use InWebLocalStorage")
                }
                var t, n, r;
                return t = e, (n = [{
                    key: "getItem",
                    value: function(e, t) {
                        var n = localStorage.getItem(e) || "";
                        if (!t) return n;
                        t({
                            key: e,
                            value: n
                        })
                    }
                }, {
                    key: "setItem",
                    value: function(e, t) {
                        localStorage.setItem(e, t)
                    }
                }, {
                    key: "removeItem",
                    value: function(e) {
                        localStorage.removeItem(e)
                    }
                }]) && d(t.prototype, n), r && d(t, r), Object.defineProperty(t, "prototype", {
                    writable: !1
                }), e
            }();

            function S(e) {
                return (S = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function O(e, t, n) {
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

            function h(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return k(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function j() {
                var e = h(Object(r.useState)({}), 2),
                    t = e[0],
                    n = e[1],
                    a = Object(r.useCallback)((function(e) {
                        var t = e.key,
                            r = e.value,
                            a = void 0 === r ? "" : r;
                        n((function(e) {
                            var n = e[t];
                            return a === n ? e : Object.assign(Object.assign({}, e), O({}, t, a))
                        }))
                    }), []),
                    o = Object(r.useRef)(new w(a)),
                    c = Object(r.useCallback)((function(e) {
                        o.current.getItem(e, a)
                    }), []),
                    i = Object(r.useCallback)((function(e, t) {
                        o.current.getItem(e, t)
                    }), []);
                return {
                    getItem: Object(r.useCallback)((function(e) {
                        try {
                            o.current.getItem(e) !== t[e] && c(e)
                        } catch (n) {
                            return "string" == typeof t[e] ? t[e] : null
                        }
                        return "string" == typeof t[e] ? t[e] : null
                    }), [t, c]),
                    getItemByCb: i,
                    setItem: Object(r.useCallback)((function(e, t) {
                        o.current && (o.current.setItem(e, t), c(e))
                    }), []),
                    removeItem: Object(r.useCallback)((function(e) {
                        o.current && (o.current.removeItem(e), c(e))
                    }), [])
                }
            }
        },
        2564: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return d
            }));
            var r = n(0),
                a = n.n(r),
                o = n(1688),
                c = n(2056),
                i = n(1786),
                l = n(1973),
                u = n(1772);

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function f(e) {
                return function(e) {
                    if (Array.isArray(e)) return y(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || m(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, c, i = [],
                            l = !0,
                            u = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (r = o.call(n)).done) && (i.push(r.value), i.length !== t); l = !0);
                        } catch (e) {
                            u = !0, a = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (u) throw a
                            }
                        }
                        return i
                    }
                }(e, t) || m(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                if (e) {
                    if ("string" == typeof e) return y(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                }
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var v = {
                    scan: "명함색과 대비되는 배경에서 명함을 사각형에 맞춰 주세요.",
                    confirm: "아래의 명함에 기재된 성/이름, 최사/단체명, 이메일 등을 활용하여 신규 구성원의 정보를 자동 입력합니다."
                },
                p = "TEST_LOCAL_STORAGE_KEY";

            function d() {
                var e, t, n = b(Object(o.a)(), 2),
                    m = n[0],
                    y = n[1],
                    d = b(Object(r.useState)(""), 2),
                    g = d[0],
                    w = d[1],
                    S = b(Object(r.useState)(""), 2),
                    O = S[0],
                    h = S[1];
                Object(r.useEffect)((function() {
                    try {
                        return Object(u.d)((function(e) {
                            try {
                                w(e)
                            } catch (e) {
                                h(e.message)
                            }
                        })), u.c
                    } catch (e) {
                        h(e.message)
                    }
                }), []);
                var k = Object(r.useMemo)((function() {
                        return Object(i.a)(v)
                    }), []),
                    j = Object(c.b)(),
                    I = b(Object(r.useState)(0), 2),
                    E = I[0],
                    C = I[1],
                    L = b(Object(r.useState)(""), 2),
                    N = L[0],
                    R = L[1];
                Object(r.useEffect)((function() {
                    j.getItemByCb(p, (function(e) {
                        var t = e.value;
                        R(t)
                    }))
                }), [E]);
                var _ = b(Object(r.useState)(""), 2),
                    A = _[0],
                    T = _[1],
                    P = b(Object(r.useState)([]), 2),
                    D = P[0],
                    M = P[1],
                    J = b(Object(r.useState)(), 2),
                    x = J[0],
                    K = J[1];
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        try {
                            window.oneapp.openOCR("nameCard", k)
                        } catch (e) {
                            console.dir(e.message), h(e.message)
                        }
                    }
                }, "OCR interface 확인버튼 1. 두번째 인자를 객체 타입으로 넘김"), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        try {
                            var e;
                            (e = window.oneapp).openOCR.apply(e, f(Object(i.b)(v)))
                        } catch (e) {
                            console.dir(e.message), h(e.message)
                        }
                    }
                }, "OCR interface 확인버튼 2. 두번째 인자를 stringfy 해서 넘김."), a.a.createElement(l.a, {
                    className: "lw_btn",
                    callback: function(e, t) {
                        try {
                            if (t) throw t;
                            w(e)
                        } catch (e) {
                            h(e.message)
                        }
                    }
                }, "OCRAddButton Component"), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        var e = new Date;
                        e.setTime(Date.now() + 864e5), y("TEST_COOKIE_KEY", "Y", {
                            expires: e
                        })
                    }
                }, "setCookie"), a.a.createElement("h1", null, "request mock paramter"), a.a.createElement("div", null, JSON.stringify(k)), a.a.createElement("h1", null, "after callbackOCRResponse"), a.a.createElement("div", null, JSON.stringify(g)), a.a.createElement("h1", null, "oneapp.openOCR"), a.a.createElement("div", null, "openOCR 제공 여부 : ", s(null === (e = window.oneapp) || void 0 === e ? void 0 : e.openOCR)), a.a.createElement("h1", null, "err"), a.a.createElement("div", null, O), a.a.createElement("h1", null, "cookie"), a.a.createElement("div", null, m.TEST_COOKIE_KEY), a.a.createElement("h1", null, "webkit Storage Value TEST"), a.a.createElement("div", null, "key: ", p), a.a.createElement("div", null, "oneapp.saveLocalStorageItem ", s(null === (t = window.oneapp) || void 0 === t ? void 0 : t.saveLocalStorageItem)), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        j.setItem(p, "Save Data at: ".concat(new Date)), C((function(e) {
                            return e + 1
                        }))
                    }
                }, "setLocalStorage Value"), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        j.removeItem(p), C((function(e) {
                            return e + 1
                        }))
                    }
                }, "remove LocalStorage Value"), a.a.createElement("div", null, "value: ", N), a.a.createElement("h1", null, "one app Storage Value TEST"), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        try {
                            window.oneapp.saveLocalStorageData(JSON.stringify({
                                service: "admin",
                                key: p,
                                value: "Save Data at: ".concat(new Date)
                            }))
                        } catch (e) {
                            T(e.message)
                        }
                    }
                }, "setLocalStorage Value2"), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        try {
                            window.oneapp.removeLocalStorageData(JSON.stringify({
                                service: "admin",
                                key: p
                            }))
                        } catch (e) {
                            T(e.message)
                        }
                    }
                }, "remove LocalStorage Value2"), a.a.createElement("button", {
                    type: "button",
                    className: "lw_btn",
                    onClick: function() {
                        var e = "localStorageResponseCallback",
                            t = "callbackLocalStorageResponse2";
                        window[e] = function(t) {
                            try {
                                K(t), M((function(t) {
                                    return [].concat(f(t), [e])
                                }))
                            } catch (e) {
                                T(e.message)
                            }
                        }, window[t] = function(e) {
                            try {
                                K(e), M((function(e) {
                                    return [].concat(f(e), [t])
                                }))
                            } catch (e) {
                                T(e.message)
                            }
                        };
                        try {
                            window.oneapp.getLocalStorageData(JSON.stringify({
                                service: "admin",
                                key: p,
                                callbackId: e,
                                callback: t
                            }))
                        } catch (e) {
                            T(e.message)
                        }
                    }
                }, "get LocalStorage Value2"), a.a.createElement("div", null, "callbackName: ", D), a.a.createElement("div", null, "type: ", s(x)), a.a.createElement("div", null, "data:", " ", "string" == typeof x ? x : JSON.stringify(x)), a.a.createElement("div", null, "storage error message: ", A))
            }
        }
    }
]);
//# sourceMappingURL=1213.4ca0ef5e2b14d7c82c58.js.map