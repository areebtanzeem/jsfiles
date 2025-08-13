(window.webpackJsonp = window.webpackJsonp || []).push([
    [9], {
        1712: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return m
            }));
            var n = r(0),
                i = r(7),
                a = r.n(i),
                o = r(1696),
                u = r(175);

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function c(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? l(Object(r), !0).forEach((function(t) {
                        p(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : l(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function p(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != s(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != s(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == s(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }

            function f(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var n, i, a, o, u = [],
                            s = !0,
                            l = !1;
                        try {
                            if (a = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                s = !1
                            } else
                                for (; !(s = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); s = !0);
                        } catch (e) {
                            l = !0, i = e
                        } finally {
                            try {
                                if (!s && null != r.return && (o = r.return(), Object(o) !== o)) return
                            } finally {
                                if (l) throw i
                            }
                        }
                        return u
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? d(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
                return n
            }

            function m(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(e) {
                        return e
                    },
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : function(e) {
                        return e
                    },
                    i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
                        disableInitialLoad: !1,
                        useLoading: !1
                    },
                    s = Object(o.c)(i),
                    l = Object(n.useState)(null),
                    p = f(l, 2),
                    d = p[0],
                    m = p[1],
                    v = Object(n.useState)(null),
                    y = f(v, 2),
                    b = y[0],
                    g = y[1],
                    h = Object(n.useRef)(d),
                    O = Object(n.useRef)(d),
                    w = Object(n.useRef)(e),
                    j = Object(n.useRef)(r),
                    I = Object(n.useRef)(t);
                Object(n.useLayoutEffect)((function() {
                    i.disableInitialLoad || k()
                }), []), Object(n.useEffect)((function() {
                    O.current = d
                }), [d]);
                var P = function(e) {
                        if (a.a.isString(e)) return s.get(e);
                        if (a.a.isPlainObject(e)) return s(e);
                        if (a.a.isFunction(e)) return Promise.resolve(e());
                        if (Array.isArray(e)) {
                            var t = e.map((function(e) {
                                if (a.a.isString(e)) return s.get(e);
                                if (a.a.isPlainObject(e)) return s(e);
                                if (a.a.isFunction(e)) return Promise.resolve(e());
                                throw new Error("useData: invalid dataSources")
                            }));
                            return Promise.all(t)
                        }
                        throw new Error("useData: invalid dataSources")
                    },
                    k = function(e, t, r) {
                        return e && (w.current = e), t && (I.current = t), r && (j.current = r), i.useLoading && u.a.show(), P(w.current).then((function(e) {
                            var t = I.current(e);
                            return h.current = t, O.current = t, m(t), g(null), t
                        })).catch((function(e) {
                            var t = j.current(e);
                            g(t)
                        })).finally((function() {
                            i.useLoading && u.a.hide()
                        }))
                    },
                    S = function(e, t) {
                        m((function(r) {
                            var n = function e(t, r) {
                                if (!a.a.isPlainObject(t) || !a.a.isPlainObject(r)) return t;
                                var n = c({}, t);
                                for (var i in r) n[i] = Object.prototype.hasOwnProperty.call(t, i) ? e(t[i], r[i]) : r[i];
                                return n
                            }(a.a.isFunction(e) ? e(r) : e, r);
                            return O.current = n, t && A(), n
                        }))
                    },
                    R = function() {
                        m(h.current)
                    },
                    A = function() {
                        h.current = O.current
                    },
                    N = !a.a.isEqual(h.current, O.current),
                    M = function() {
                        return !a.a.isEqual(h.current, O.current)
                    },
                    D = function() {
                        return h.current
                    };
                return {
                    data: d,
                    errorData: b,
                    setData: function(e, t) {
                        var r;
                        return m((function(n) {
                            return r = a.a.isFunction(e) ? e(n) : e, O.current = r, t && A(), r
                        })), r
                    },
                    mergeData: S,
                    reloadData: k,
                    resetData: R,
                    commitData: A,
                    dataChanged: N,
                    isDataChanged: M,
                    getOriginalData: D
                }
            }
        },
        2013: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return T
            }));
            var n, i, a, o, u = r(42),
                s = r(30);
            ! function(e) {
                e.ALL = "", e.SPAM = "spam", e.PHISHING = "phishing"
            }(n || (n = {})),
            function(e) {
                e.ALL = "", e.NONE = "none", e.NORMAL = "normal", e.SPAM = "spam", e.PHISHING = "phishing"
            }(i || (i = {})),
            function(e) {
                e.DATE_PICKER = "yyyy. MM. dd", e.API_PARAMETER = "yyyyMMdd"
            }(a || (a = {})),
            function(e) {
                e[e.GOVWORKS = 364] = "GOVWORKS"
            }(o || (o = {}));

            function l(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function c(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, p(n.key), n)
                }
            }

            function p(e) {
                var t = function(e, t) {
                    if ("object" != y(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != y(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == y(t) ? t : t + ""
            }

            function f(e, t) {
                return (f = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function d(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var r, n = v(e);
                    if (t) {
                        var i = v(this).constructor;
                        r = Reflect.construct(n, arguments, i)
                    } else r = n.apply(this, arguments);
                    return m(this, r)
                }
            }

            function m(e, t) {
                if (t && ("object" == y(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function v(e) {
                return (v = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function y(e) {
                return (y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var b = function(e, t, r, n) {
                    var i, a = arguments.length,
                        o = a < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, r) : n;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : y(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, r, n);
                    else
                        for (var u = e.length - 1; u >= 0; u--)(i = e[u]) && (o = (a < 3 ? i(o) : a > 3 ? i(t, r, o) : i(t, r)) || o);
                    return a > 3 && o && Object.defineProperty(t, r, o), o
                },
                g = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(i, a) {
                        function o(e) {
                            try {
                                s(n.next(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function u(e) {
                            try {
                                s(n.throw(e))
                            } catch (e) {
                                a(e)
                            }
                        }

                        function s(e) {
                            var t;
                            e.done ? i(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(o, u)
                        }
                        s((n = n.apply(e, t || [])).next())
                    }))
                },
                h = function(e, t) {
                    var r = {};
                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var i = 0;
                        for (n = Object.getOwnPropertySymbols(e); i < n.length; i++) t.indexOf(n[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, n[i]) && (r[n[i]] = e[n[i]])
                    }
                    return r
                },
                O = function(e) {
                    ! function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(e, "prototype", {
                            writable: !1
                        }), t && f(e, t)
                    }(o, e);
                    var t, r, n, i = d(o);

                    function o() {
                        return l(this, o), i.apply(this, arguments)
                    }
                    return t = o, (r = [{
                        key: "getUsage",
                        value: function(e) {
                            return this.get("/mail/api/v2/common/getMailBoxUsage", {
                                params: {
                                    userId: e
                                }
                            })
                        }
                    }, {
                        key: "getTlsRuleList",
                        value: function(e) {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r, n;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.next = 2, this.get("/mail/api/v2/tls/rules", {
                                                params: {
                                                    domainName: e
                                                }
                                            });
                                        case 2:
                                            return r = t.sent, n = r.data, t.abrupt("return", n.ruleList);
                                        case 5:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, this)
                            })))
                        }
                    }, {
                        key: "getTlsRule",
                        value: function(e, t) {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                                var n, i;
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.next = 2, this.get("/mail/api/v2/tls/rule", {
                                                params: {
                                                    domainName: e,
                                                    ruleId: t
                                                }
                                            });
                                        case 2:
                                            return n = r.sent, i = n.data, r.abrupt("return", Object.assign({
                                                ruleId: t
                                            }, i));
                                        case 5:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, this)
                            })))
                        }
                    }, {
                        key: "addTlsRule",
                        value: function(e, t) {
                            return this.post("/mail/api/v2/tls/rule", Object.assign({
                                domainName: e
                            }, t))
                        }
                    }, {
                        key: "editTlsRule",
                        value: function(e, t, r) {
                            return this.put("/mail/api/v2/tls/rule", Object.assign({
                                domainName: e,
                                ruleId: t
                            }, r))
                        }
                    }, {
                        key: "deleteTlsRule",
                        value: function(e, t) {
                            return this.delete("/mail/api/v2/tls/rule", {
                                data: {
                                    domainName: e,
                                    ruleIdList: t
                                }
                            })
                        }
                    }, {
                        key: "getMailSecurityOptions",
                        value: function() {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var t, r, n;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, this.get("/mail/api/v2/security");
                                        case 2:
                                            return t = e.sent, r = t.data, n = h(t, ["data"]), e.abrupt("return", Object.assign(Object.assign({}, n), {
                                                data: Object.assign(Object.assign({}, r), {
                                                    allowBackup: "Y" === r.allowBackup,
                                                    bigFileUse: "Y" === r.bigFileUse,
                                                    externalPop3Use: "Y" === r.externalPop3Use,
                                                    hideImageUse: "Y" === r.hideImageUse,
                                                    outboundMailBannerUse: "Y" === r.outboundMailBannerUse,
                                                    outboundMailAlertUse: "Y" === r.outboundMailAlertUse,
                                                    senderCountryMarkUse: "Y" === r.senderCountryMarkUse,
                                                    outboundMailAlertInitFlag: "Y" === r.outboundMailAlertInitFlag,
                                                    driveLinkAvailable: r.useDriveLinkShow,
                                                    usesDriveLink: r.useDriveLink,
                                                    driveLinkCount: r.driveLinkCount,
                                                    isDriveLinkRequired: r.requiredDriveLink
                                                })
                                            }));
                                        case 6:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, this)
                            })))
                        }
                    }, {
                        key: "saveMailSecurityOptions",
                        value: function(e) {
                            return this.put("/mail/api/v2/security", Object.assign(Object.assign({
                                allowBackup: e.allowBackup ? "Y" : "N",
                                bigFileUse: e.bigFileUse ? "Y" : "N",
                                externalPop3Use: e.externalPop3Use ? "Y" : "N",
                                hideImageUse: e.hideImageUse ? "Y" : "N",
                                outboundMailBannerUse: e.outboundMailBannerUse ? "Y" : "N",
                                outboundMailAlertConf: {
                                    outboundMailAlertUse: e.outboundMailAlertUse ? "Y" : "N",
                                    outboundMailAlertApplyType: e.outboundMailAlertApplyType
                                }
                            }, "senderCountryMarkUse" in e && {
                                senderCountryMarkUse: e.senderCountryMarkUse ? "Y" : "N",
                                senderCountryMarkType: e.senderCountryMarkType
                            }), "usesDriveLink" in e && {
                                useDriveLink: e.usesDriveLink,
                                driveLinkCount: e.driveLinkCount,
                                requiredDriveLink: e.isDriveLinkRequired
                            }))
                        }
                    }, {
                        key: "saveOutboundMailAlert",
                        value: function(e) {
                            return this.put("/mail/api/v2/outboundMailAlert", e)
                        }
                    }, {
                        key: "postImapTemplate",
                        value: function(e) {
                            return this.post("/mail/api/v2/general/imapMigConf", {
                                name: e.name,
                                server: e.server,
                                port: parseInt(e.port, 10),
                                useSsl: parseInt(e.ssl, 10)
                            })
                        }
                    }, {
                        key: "putImapTemplate",
                        value: function(e) {
                            var t = e.id,
                                r = h(e, ["id"]);
                            return this.put("/mail/api/v2/general/imapMigConf/".concat(t), {
                                name: r.name,
                                server: r.server,
                                port: parseInt(r.port, 10),
                                useSsl: parseInt(r.ssl, 10)
                            })
                        }
                    }, {
                        key: "deleteImapTemplate",
                        value: function(e) {
                            return this.delete("/mail/api/v2/general/imapMigConf/".concat(e))
                        }
                    }, {
                        key: "getSpamReportGraphData",
                        value: function(e) {
                            var t = e.startDate,
                                r = e.endDate;
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, i;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, this.get("/mail/api/v2/security/spam-report/graph", {
                                                params: {
                                                    startDate: t.toFormat(a.API_PARAMETER),
                                                    endDate: r.toFormat(a.API_PARAMETER)
                                                }
                                            });
                                        case 2:
                                            return n = e.sent, i = n.data.graphData, e.abrupt("return", i);
                                        case 5:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, this)
                            })))
                        }
                    }, {
                        key: "getSpamReportLogs",
                        value: function(e) {
                            var t, r, n, i;
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function o() {
                                var u, s;
                                return regeneratorRuntime.wrap((function(o) {
                                    for (;;) switch (o.prev = o.next) {
                                        case 0:
                                            return o.next = 2, this.get("/mail/api/v2/security/spam-report/logs", {
                                                params: Object.assign(Object.assign({
                                                    convert: "Y",
                                                    fromEmail: e.fromEmail,
                                                    reporterEmail: e.reporterEmail,
                                                    sentServerIp: e.sentServerIp,
                                                    action: e.action,
                                                    startDate: e.period.startDate.toFormat(a.API_PARAMETER),
                                                    endDate: e.period.endDate.toFormat(a.API_PARAMETER),
                                                    timezone: e.timezone,
                                                    tenantId: e.tenantId,
                                                    domainId: e.domainId,
                                                    rangeName: e.domainRange,
                                                    reviewResult: e.reviewResult
                                                }, null !== (t = e.pageKey) && void 0 !== t ? t : {}), {
                                                    backward: null !== (r = e.isPrev) && void 0 !== r && r
                                                })
                                            });
                                        case 2:
                                            return u = o.sent, s = u.data, o.abrupt("return", {
                                                logs: null !== (i = null === (n = s.data) || void 0 === n ? void 0 : n.map((function(e) {
                                                    return {
                                                        id: e.id,
                                                        reportedDate: e.reportedDate,
                                                        receivedDate: e.receivedDate,
                                                        subject: e.subject,
                                                        action: e.action,
                                                        from: {
                                                            email: e.headfrom,
                                                            name: e.headfromName,
                                                            ip: e.sentServerIp,
                                                            country: e.senderCountry
                                                        },
                                                        envFrom: {
                                                            email: e.envfrom
                                                        },
                                                        reporter: {
                                                            id: e.reporterId,
                                                            email: e.reporterEmail,
                                                            name: e.reporterName
                                                        },
                                                        attachCount: "-1" === e.attachCount ? void 0 : parseInt(e.attachCount, 10),
                                                        mailSN: e.mailSN,
                                                        messageId: e.messageId,
                                                        flowPath: e.flowPath,
                                                        reviewResult: e.reviewResult
                                                    }
                                                }))) && void 0 !== i ? i : [],
                                                prevPageKey: {
                                                    key: s.firstKey,
                                                    timestamp: s.firstTimestamp
                                                },
                                                nextPageKey: {
                                                    key: s.lastKey,
                                                    timestamp: s.lastTimestamp
                                                },
                                                isLastPage: s.isLastPage
                                            });
                                        case 5:
                                        case "end":
                                            return o.stop()
                                    }
                                }), o, this)
                            })))
                        }
                    }, {
                        key: "updateSpamReportReview",
                        value: function(e, t) {
                            return g(this, void 0, void 0, regeneratorRuntime.mark((function r() {
                                return regeneratorRuntime.wrap((function(r) {
                                    for (;;) switch (r.prev = r.next) {
                                        case 0:
                                            return r.abrupt("return", this.put("/mail/api/v2/security/spam-report/review", {
                                                idList: e,
                                                reviewResult: t
                                            }));
                                        case 1:
                                        case "end":
                                            return r.stop()
                                    }
                                }), r, this)
                            })))
                        }
                    }, {
                        key: "getDriveSecurityLinkSetting",
                        value: function() {
                            return this.get("/mail/api/v2/driveLink")
                        }
                    }, {
                        key: "updateDriveSecurityLinkSetting",
                        value: function(e) {
                            return this.put("/mail/api/v2/driveLink", e)
                        }
                    }]) && c(t.prototype, r), n && c(t, n), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), o
                }(u.a);
            O.servicePath = "/audit", b([Object(s.c)()], O.prototype, "getTlsRuleList", null), b([Object(s.c)()], O.prototype, "addTlsRule", null), b([Object(s.c)()], O.prototype, "editTlsRule", null);
            var w = O,
                j = r(10),
                I = r(34);

            function P(e) {
                return (P = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function k(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function S(e, t) {
                for (var r = 0; r < t.length; r++) {
                    var n = t[r];
                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, R(n.key), n)
                }
            }

            function R(e) {
                var t = function(e, t) {
                    if ("object" != P(e) || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != P(n)) return n;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == P(t) ? t : t + ""
            }

            function A(e, t) {
                return (A = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function N(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var r, n = D(e);
                    if (t) {
                        var i = D(this).constructor;
                        r = Reflect.construct(n, arguments, i)
                    } else r = n.apply(this, arguments);
                    return M(this, r)
                }
            }

            function M(e, t) {
                if (t && ("object" == P(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function D(e) {
                return (D = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            var E = function(e) {
                    return Object.assign({
                        name: e.name,
                        style: e.style,
                        useDepartment: e.disuseDepartment ? "N" : "Y",
                        useTitle: e.disuseTitle ? "N" : "Y",
                        companyAddressNumber: e.companyAddressNumber,
                        usePhoneNumber: e.disusePhoneNumber ? "N" : "Y",
                        useMobilePhoneNumber: e.disuseMobilePhoneNumber ? "N" : "Y",
                        useMailAddress: e.disuseMailAddress ? "N" : "Y",
                        useMessenger: e.disuseMessenger ? "N" : "Y",
                        useAdditionalInfo: e.disuseAdditionalInfo ? "N" : "Y",
                        additionalInfo: e.additionalInfo,
                        additionalInfoColor: e.additionalInfoColor,
                        useLogoImage: e.disuseLogoImage ? "N" : "Y",
                        logoImageOrder: e.logoImages.map((function(e) {
                            return e.sn
                        })).join(","),
                        useTemplate: e.useTemplate ? "Y" : "N",
                        useInviteQRCode: e.disuseInviteQRCode ? "N" : "Y",
                        htmlText: e.htmlText
                    }, e.sn ? {
                        sn: e.sn
                    } : null)
                },
                L = function(e) {
                    ! function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(e, "prototype", {
                            writable: !1
                        }), t && A(e, t)
                    }(a, e);
                    var t, r, n, i = N(a);

                    function a() {
                        return k(this, a), i.apply(this, arguments)
                    }
                    return t = a, (r = [{
                        key: "getInitialData",
                        value: function() {
                            return this.get("/mail/api/v2/signature/template/init").then((function(e) {
                                var t = e.data;
                                return {
                                    user: {
                                        mobileNo: t.mobileNo,
                                        telephoneNo: t.telephoneNo,
                                        messenger: t.messenger,
                                        qrImageUrl: t.qrImageUrl,
                                        name: t.name,
                                        globalName: t.globalNameList[0],
                                        position: t.position,
                                        department: t.department,
                                        email: t.email
                                    },
                                    domain: {
                                        hasWorksAt: t.hasDomainWorksAt,
                                        imageList: t.imageList,
                                        companyAddressList: t.companyAddressList
                                    }
                                }
                            }))
                        }
                    }, {
                        key: "addTemplate",
                        value: function(e) {
                            return this.post("/mail/api/v2/signature/template/each", E(e)).catch(Object(I.b)({
                                LIMIT_EXCEEDED: j.a.t("mail.signature.alert.templateCount")
                            }))
                        }
                    }, {
                        key: "modifyTemplate",
                        value: function(e) {
                            return this.put("/mail/api/v2/signature/template/each", E(e))
                        }
                    }, {
                        key: "getPreview",
                        value: function(e) {
                            return this.post("/mail/api/v2/signature/template/preview", {
                                signData: e
                            }).then((function(e) {
                                return {
                                    contents: e.data.contents
                                }
                            }))
                        }
                    }, {
                        key: "postImage",
                        value: function(e) {
                            var t = new FormData;
                            return t.append("imageFile", e), this.post("/mail/api/v2/signature/image/upload", t).then((function(e) {
                                return {
                                    sn: e.data.sn,
                                    imagePath: e.data.imagePath
                                }
                            })).catch(Object(I.b)({
                                WORKS_SIGN_IMAGE_INVALID_EXTENSION: j.a.t("mail.signature.imglyr.alert.ext"),
                                WORKS_SIGN_IMAGE_SIZE_LIMIT: j.a.t("mail.signature.imglyr.alert.size"),
                                WORKS_SIGN_IMAGE_COUNT_LIMIT: j.a.t("mail.signature.imglyr.alert.count")
                            }))
                        }
                    }, {
                        key: "deleteImage",
                        value: function(e, t) {
                            return this.delete("/mail/api/v2/signature/image/upload", {
                                data: {
                                    sn: e,
                                    imagePath: t
                                }
                            }).catch(Object(I.b)({
                                WORKS_SIGN_IMAGE_HAS_NO_AUTH: j.a.t("mail.signature.imglyr.alert.noauth")
                            }))
                        }
                    }, {
                        key: "postImageUrl",
                        value: function(e) {
                            return this.post("/mail/api/v2/signature/image/url", {
                                imagePath: e
                            }).then((function(e) {
                                return {
                                    sn: e.data.sn
                                }
                            }))
                        }
                    }, {
                        key: "deleteImageUrl",
                        value: function(e) {
                            return this.delete("/mail/api/v2/signature/image/url", {
                                data: {
                                    sn: e
                                }
                            })
                        }
                    }, {
                        key: "getCompanyAddress",
                        value: function() {
                            return this.get("/mail/api/v2/signature/address").then((function(e) {
                                return e.data
                            }))
                        }
                    }, {
                        key: "postCompanyAddress",
                        value: function(e) {
                            return this.post("/mail/api/v2/signature/address", {
                                address: e
                            })
                        }
                    }, {
                        key: "putCompanyAddress",
                        value: function(e, t) {
                            return this.put("/mail/api/v2/signature/address", {
                                sn: e,
                                address: t
                            })
                        }
                    }, {
                        key: "deleteCompanyAddress",
                        value: function(e) {
                            return this.delete("/mail/api/v2/signature/address", {
                                data: {
                                    sn: e
                                }
                            })
                        }
                    }]) && S(t.prototype, r), n && S(t, n), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), a
                }(u.a);
            L.servicePath = "/audit";
            new L;
            var T = new w
        }
    }
]);
//# sourceMappingURL=9.60d1b07260841a4a3071.js.map