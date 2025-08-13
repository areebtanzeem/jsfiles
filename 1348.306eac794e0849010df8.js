(window.webpackJsonp = window.webpackJsonp || []).push([
    [1348], {
        2498: function(t, e, r) {
            "use strict";
            r.r(e), r.d(e, "default", (function() {
                return j
            }));
            var a = r(0),
                o = r.n(a),
                n = r(139),
                l = r(46),
                s = r(53),
                i = r(1699),
                u = r(1711),
                c = r(1693),
                b = r(1748);

            function d(t) {
                return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function f(t) {
                return function(t) {
                    if (Array.isArray(t)) return v(t)
                }(t) || function(t) {
                    if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                }(t) || C(t) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(t);
                    e && (a = a.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, a)
                }
                return r
            }

            function g(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? m(Object(r), !0).forEach((function(e) {
                        p(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : m(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }

            function p(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != d(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var a = r.call(t, e || "default");
                            if ("object" != d(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == d(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }

            function y(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var a, o, n, l, s = [],
                            i = !0,
                            u = !1;
                        try {
                            if (n = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (a = n.call(r)).done) && (s.push(a.value), s.length !== e); i = !0);
                        } catch (t) {
                            u = !0, o = t
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (u) throw o
                            }
                        }
                        return s
                    }
                }(t, e) || C(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(t, e) {
                if (t) {
                    if ("string" == typeof t) return v(t, e);
                    var r = {}.toString.call(t).slice(8, -1);
                    return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? v(t, e) : void 0
                }
            }

            function v(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, a = Array(e); r < e; r++) a[r] = t[r];
                return a
            }
            var h = ["botCount", "fileCount", "groupCount", "shareVideoCount", "stampCount", "talkCount", "videoChatCount", "voIpCount", "rogerVoiceCount"],
                O = ["useUserCount", "stopUserCount", "readyUserCount", "leaveUserCount"];

            function j() {
                var t, e, r = Object(n.a)().t,
                    d = Object(b.j)().download,
                    m = Object(b.k)().isFreePlan,
                    C = null !== (t = null === (e = Object(u.f)().find((function(t) {
                        return t.id === u.a.STATISTICS_MESSAGE
                    }))) || void 0 === e ? void 0 : e.name) && void 0 !== t ? t : "",
                    v = y(Object(a.useState)({
                        message: {
                            startEpochMs: b.c.toMillis(),
                            endEpochMs: b.b.toMillis()
                        }
                    }), 2),
                    j = v[0],
                    S = v[1];
                return Object(a.useEffect)((function() {
                    l.h.sendStatisticsAuditLog("message")
                }), []), o.a.createElement(c.c, {
                    breadcrumbs: [{
                        label: r("gnb.stat")
                    }],
                    banners: f(m("message") ? [i.b.BLOCK_FREE_PLAN] : [])
                }, o.a.createElement(c.b, {
                    className: "statistics",
                    title: C,
                    guide: "/adm-sttsms-qm",
                    task: o.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return d("message", j)
                        },
                        disabled: m("message")
                    }, r("stat.btn.download"))
                }, o.a.createElement("div", {
                    className: "statistics_cover"
                }, o.a.createElement(b.d, {
                    service: "message",
                    id: "message",
                    title: r("stat.msg.count.header"),
                    isVisibleTotalBtn: !0,
                    graphType: "message",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(b.h)(e, {
                            datasetFields: h,
                            maxSizeFields: O
                        })
                    },
                    getChartData: function(t) {
                        var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                        return {
                            labels: t.labels,
                            datasets: [{
                                label: r("stat.message.lbl.text"),
                                data: t.datasets.talkCount,
                                fill: e,
                                borderColor: "#ead621",
                                backgroundColor: e && ["rgba(234, 214, 33, 0.2)"]
                            }, {
                                label: r("stat.message.lbl.sticker"),
                                data: t.datasets.stampCount,
                                fill: e,
                                borderColor: "#ff514e",
                                backgroundColor: e && ["rgba(255, 81, 78, 0.2)"]
                            }, {
                                label: r("stat.message.lbl.bot"),
                                data: t.datasets.botCount,
                                fill: e,
                                borderColor: "#aa67d1",
                                backgroundColor: e && ["rgba(170, 103, 209, 0.2)"]
                            }, {
                                label: r("stat.message.lbl.file"),
                                data: t.datasets.fileCount,
                                fill: e,
                                borderColor: "#515265",
                                backgroundColor: e && ["rgba(81, 82, 101, 0.2)"]
                            }].concat(f("gov" !== s.a.TARGET ? [{
                                label: r("stat.message.lbl.voicecall"),
                                data: t.datasets.voIpCount,
                                fill: e,
                                borderColor: "#00bdce",
                                backgroundColor: e && ["rgba(0, 189, 206, 0.2)"]
                            }, {
                                label: r("stat.message.lbl.videocall"),
                                data: t.datasets.videoChatCount,
                                fill: e,
                                borderColor: "#ead621",
                                backgroundColor: e && ["rgba(234, 214, 33, 0.2)"]
                            }, {
                                label: r("stat.message.lbl.groupcall"),
                                data: t.datasets.groupCount,
                                fill: e,
                                borderColor: "#3e78f2",
                                backgroundColor: e && ["rgba(62, 120, 242, 0.2)"]
                            }, {
                                label: r("stat.message.lbl.screenshare"),
                                data: t.datasets.shareVideoCount,
                                fill: e,
                                borderColor: "#a4a4a4",
                                backgroundColor: e && ["rgba(164, 164, 164, 0.2)"]
                            }] : []), f("line" === s.a.TARGET ? [{
                                label: r("stat.message.lbl.rogervoice"),
                                data: t.datasets.rogerVoiceCount,
                                fill: e,
                                borderColor: "#4757ff",
                                backgroundColor: e && ["rgba(71, 87, 255, 0.2)"]
                            }] : []))
                        }
                    },
                    getChartOption: b.g,
                    onSubmitCallback: function(t, e) {
                        S((function(r) {
                            return g(g({}, r), {}, p({}, t, e))
                        }))
                    }
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1348.306eac794e0849010df8.js.map