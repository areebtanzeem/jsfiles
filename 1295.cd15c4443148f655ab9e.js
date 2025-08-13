(window.webpackJsonp = window.webpackJsonp || []).push([
    [1295], {
        2052: function(t, e, r) {
            "use strict";
            r.d(e, "a", (function() {
                return l
            })), r.d(e, "b", (function() {
                return u
            }));
            var n = r(1737),
                a = r(145),
                o = r(216),
                i = function(t, e, r, n) {
                    return new(r || (r = Promise))((function(a, o) {
                        function i(t) {
                            try {
                                u(n.next(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function l(t) {
                            try {
                                u(n.throw(t))
                            } catch (t) {
                                o(t)
                            }
                        }

                        function u(t) {
                            var e;
                            t.done ? a(t.value) : (e = t.value, e instanceof r ? e : new r((function(t) {
                                t(e)
                            }))).then(i, l)
                        }
                        u((n = n.apply(t, e || [])).next())
                    }))
                },
                l = [{
                    label: Object(a.b)("stat.drive.updownload.tabtitle"),
                    link: "/statistics/drive/updownload"
                }, {
                    label: Object(a.b)("stat.sharedstorage.usage.header"),
                    link: "/statistics/drive/usage"
                }, {
                    label: Object(a.b)("stat.drive.personalstat.lbl"),
                    link: "/statistics/drive/personal-folder-status"
                }];

            function u() {
                var t = this;
                return Object(o.c)((function() {
                    return i(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                        var e, r;
                        return regeneratorRuntime.wrap((function(t) {
                            for (;;) switch (t.prev = t.next) {
                                case 0:
                                    return t.prev = 0, t.next = 3, n.a.getPersonalFolderConfig();
                                case 3:
                                    return e = t.sent, r = e.data, t.abrupt("return", r.usePersonalFolder);
                                case 8:
                                    return t.prev = 8, t.t0 = t.catch(0), console.log(t.t0), t.abrupt("return", !1);
                                case 12:
                                case "end":
                                    return t.stop()
                            }
                        }), t, null, [
                            [0, 8]
                        ])
                    })))
                })) ? l : l.slice(0, 2)
            }
        },
        2501: function(t, e, r) {
            "use strict";
            r.r(e), r.d(e, "default", (function() {
                return h
            }));
            var n = r(0),
                a = r.n(n),
                o = r(139),
                i = r(46),
                l = r(1693),
                u = r(1748),
                c = r(2052);

            function s(t) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function d(t, e) {
                var r = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(t);
                    e && (n = n.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), r.push.apply(r, n)
                }
                return r
            }

            function f(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var r = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? d(Object(r), !0).forEach((function(e) {
                        b(t, e, r[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : d(Object(r)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e))
                    }))
                }
                return t
            }

            function b(t, e, r) {
                return (e = function(t) {
                    var e = function(t, e) {
                        if ("object" != s(t) || !t) return t;
                        var r = t[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(t, e || "default");
                            if ("object" != s(n)) return n;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === e ? String : Number)(t)
                    }(t, "string");
                    return "symbol" == s(e) ? e : e + ""
                }(e)) in t ? Object.defineProperty(t, e, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : t[e] = r, t
            }

            function p(t, e) {
                return function(t) {
                    if (Array.isArray(t)) return t
                }(t) || function(t, e) {
                    var r = null == t ? null : "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (null != r) {
                        var n, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (r = r.call(t)).next, 0 === e) {
                                if (Object(r) !== r) return;
                                u = !1
                            } else
                                for (; !(u = (n = o.call(r)).done) && (l.push(n.value), l.length !== e); u = !0);
                        } catch (t) {
                            c = !0, a = t
                        } finally {
                            try {
                                if (!u && null != r.return && (i = r.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(t, e) || function(t, e) {
                    if (t) {
                        if ("string" == typeof t) return v(t, e);
                        var r = {}.toString.call(t).slice(8, -1);
                        return "Object" === r && t.constructor && (r = t.constructor.name), "Map" === r || "Set" === r ? Array.from(t) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? v(t, e) : void 0
                    }
                }(t, e) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function v(t, e) {
                (null == e || e > t.length) && (e = t.length);
                for (var r = 0, n = Array(e); r < e; r++) n[r] = t[r];
                return n
            }
            var m = ["downloadCount", "uploadCount"],
                y = ["downloadSize", "uploadSize"];

            function h() {
                var t = Object(c.b)(),
                    e = Object(o.a)().t,
                    r = Object(u.j)().download,
                    s = p(Object(n.useState)({
                        fileCount: {
                            startEpochMs: u.c.toMillis(),
                            endEpochMs: u.b.toMillis()
                        },
                        fileSize: {
                            startEpochMs: u.c.toMillis(),
                            endEpochMs: u.b.toMillis()
                        }
                    }), 2),
                    d = s[0],
                    v = s[1],
                    h = function(t, e) {
                        v((function(r) {
                            return f(f({}, r), {}, b({}, t, e))
                        }))
                    };
                return Object(n.useEffect)((function() {
                    i.h.sendStatisticsAuditLog("drive")
                }), []), a.a.createElement(l.c, {
                    breadcrumbs: [{
                        label: e("gnb.stat")
                    }]
                }, a.a.createElement(l.b, {
                    tabs: t,
                    className: "statistics",
                    title: e("lnb.stat.drive"),
                    guide: "/adm-sttsdr-qm",
                    task: a.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return r("drive", d)
                        }
                    }, e("stat.btn.download"))
                }, a.a.createElement("div", {
                    className: "statistics_cover"
                }, a.a.createElement(u.d, {
                    id: "fileCount",
                    title: e("stat.drive.updownload.filecount.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "drive-file",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(u.h)(e, {
                            datasetFields: m,
                            maxSizeFields: m
                        })
                    },
                    getChartData: function(t) {
                        return {
                            labels: t.labels,
                            datasets: [{
                                label: e("stat.drive.updownload.filecount.upload.lbl"),
                                data: t.datasets.uploadCount,
                                fill: !1,
                                borderColor: "#00c73c"
                            }, {
                                label: e("stat.drive.updownload.filecount.download.lbl"),
                                data: t.datasets.downloadCount,
                                fill: !1,
                                borderColor: "#ff514e"
                            }]
                        }
                    },
                    getChartOption: u.g,
                    onSubmitCallback: h
                }), a.a.createElement(u.d, {
                    id: "fileSize",
                    title: e("stat.drive.updownload.filesize.header"),
                    isVisibleTotalBtn: !1,
                    graphType: "drive-capacity",
                    onCallBackDataMapper: function(t) {
                        var e = t.data.graphData;
                        return Object(u.h)(e, {
                            datasetFields: y,
                            maxSizeFields: y
                        })
                    },
                    getChartData: function(t) {
                        return {
                            labels: t.labels,
                            datasets: [{
                                label: e("stat.drive.updownload.filesize.upload.lbl"),
                                data: t.datasets.uploadSize,
                                fill: !1,
                                borderColor: "#00c73c",
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return Object(u.f)(t || 0, 1, u.i)
                                }
                            }, {
                                label: e("stat.drive.updownload.filesize.download.lbl"),
                                data: t.datasets.downloadSize,
                                fill: !1,
                                borderColor: "#ff514e",
                                needNotFormat: !0,
                                formatPattern: function(t) {
                                    return Object(u.f)(t || 0, 1, u.i)
                                }
                            }]
                        }
                    },
                    getChartOption: function(t, e, r, n) {
                        return Object(u.g)(t, e, r, n, null, {
                            yAxesCallBack: function(t) {
                                return Object(u.f)(t || 0, 1, u.i)
                            }
                        })
                    },
                    onSubmitCallback: h
                }))))
            }
        }
    }
]);
//# sourceMappingURL=1295.cd15c4443148f655ab9e.js.map