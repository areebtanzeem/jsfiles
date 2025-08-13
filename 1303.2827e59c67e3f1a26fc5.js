(window.webpackJsonp = window.webpackJsonp || []).push([
    [1303], {
        2640: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return _
            }));
            var a = n(0),
                r = n.n(a),
                s = n(139),
                c = n(107),
                i = n(1724),
                l = n(15),
                o = n(1693),
                u = n(216),
                m = n(84),
                p = function(e) {
                    var t = e.banners,
                        n = Object(a.useMemo)((function() {
                            if (!(null == t ? void 0 : t.length)) return null;
                            var e = Math.floor(t.length * Math.random());
                            return t[e]
                        }), [t]);
                    return r.a.createElement("div", {
                        className: "banner",
                        style: {
                            backgroundColor: null == n ? void 0 : n.backgroundColor
                        }
                    }, r.a.createElement(m.a, {
                        className: "banner_inner",
                        href: null == n ? void 0 : n.linkUrl
                    }, n && r.a.createElement("img", {
                        src: n.imgSrc,
                        alt: n.alt
                    })))
                },
                d = n(28),
                f = {
                    imgSrc: "",
                    title: "",
                    description: "",
                    linkText: "",
                    linkUrl: ""
                },
                v = function(e) {
                    var t = e.banners,
                        n = Object(a.useMemo)((function() {
                            if (!(null == t ? void 0 : t.length)) return [Object.assign(Object.assign({}, f), {
                                key: "1"
                            }), Object.assign(Object.assign({}, f), {
                                key: "2"
                            })];
                            var e = Math.floor(t.length * Math.random());
                            return [t[e], t[(e + 1) % t.length]]
                        }), [t]);
                    return t && 0 === t.length ? null : r.a.createElement("div", {
                        className: "use_case_banner"
                    }, r.a.createElement("div", {
                        className: "user_case_inner"
                    }, r.a.createElement("div", {
                        className: "use_case_list"
                    }, null == n ? void 0 : n.map((function(e) {
                        var t;
                        return r.a.createElement("div", {
                            className: "use_case_item",
                            key: null !== (t = e.key) && void 0 !== t ? t : e.title
                        }, r.a.createElement("div", {
                            className: "use_case_item_inner"
                        }, r.a.createElement("div", {
                            className: "use_case_thumbnail"
                        }, r.a.createElement("img", {
                            src: e.imgSrc,
                            alt: e.alt
                        })), r.a.createElement("div", {
                            className: "use_case_box"
                        }, r.a.createElement("strong", {
                            className: "use_case_title"
                        }, e.title), r.a.createElement("p", {
                            className: "use_case_desc"
                        }, e.description), r.a.createElement("a", {
                            href: "".concat(e.linkUrl).concat(d.a ? "#w_inlink" : ""),
                            target: "_blank",
                            className: "use_case_link",
                            rel: "noreferrer"
                        }, e.linkText))))
                    })))))
                };

            function b(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, s, c, i = [],
                            l = !0,
                            o = !1;
                        try {
                            if (s = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = s.call(n)).done) && (i.push(a.value), i.length !== t); l = !0);
                        } catch (e) {
                            o = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (c = n.return(), Object(c) !== c)) return
                            } finally {
                                if (o) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return g(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var h = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, s) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                s(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                s(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                E = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, s) {
                        function c(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                s(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                s(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(c, i)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                };

            function _() {
                var e = this,
                    t = Object(s.a)().t,
                    n = Object(l.e)().ui.view,
                    a = Object(u.c)((function() {
                        return E(e, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, n, a = this;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, i.c.getApps();
                                    case 2:
                                        return t = e.sent, n = t.data, e.abrupt("return", Promise.all(n.apps.map((function(e) {
                                            return E(a, void 0, void 0, regeneratorRuntime.mark((function t() {
                                                var n, a, r, s;
                                                return regeneratorRuntime.wrap((function(t) {
                                                    for (;;) switch (t.prev = t.next) {
                                                        case 0:
                                                            return t.next = 2, i.c.getAppVersion(e.appId);
                                                        case 2:
                                                            return n = t.sent, a = n.hasServiceAppInstalled, r = n.hasTestAppInstalled, s = e.isTestApp ? r : a, t.abrupt("return", Object.assign(Object.assign({}, e), {
                                                                installed: s
                                                            }));
                                                        case 6:
                                                        case "end":
                                                            return t.stop()
                                                    }
                                                }), t)
                                            })))
                                        }))));
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }), [], {
                        default: []
                    }),
                    m = Object(u.c)((function() {
                        return function(e) {
                            return h(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var n, a, r, s, c;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return n = e === l.d.SMALL ? "SMALL" : "LARGE", t.next = 3, Promise.all([i.c.getPromotionBanners(n).then((function(e) {
                                                var t = e.data;
                                                return t.banners.map((function(e) {
                                                    return {
                                                        imgSrc: e.imageUrl,
                                                        linkUrl: e.link,
                                                        backgroundColor: e.backgroundColor
                                                    }
                                                }))
                                            })), i.c.getUsecaseBanners(n).then((function(e) {
                                                var t = e.data;
                                                return t.banners.map((function(e) {
                                                    return {
                                                        imgSrc: e.imageUrl,
                                                        description: e.description,
                                                        title: e.title,
                                                        linkText: e.seeMoreText,
                                                        linkUrl: e.link
                                                    }
                                                }))
                                            }))]);
                                        case 3:
                                            return a = t.sent, r = b(a, 2), s = r[0], c = r[1], t.abrupt("return", {
                                                promotionBanners: s,
                                                usecaseBanners: c
                                            });
                                        case 8:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        }(n)
                    }), [n]);
                return r.a.createElement(o.c, {
                    breadcrumbs: [{
                        label: t("gnb.appdirectory")
                    }]
                }, r.a.createElement(o.b, {
                    className: "app_market",
                    title: null
                }, r.a.createElement(p, {
                    banners: null == m ? void 0 : m.promotionBanners
                }), r.a.createElement(v, {
                    banners: null == m ? void 0 : m.usecaseBanners
                }), r.a.createElement("div", {
                    className: "apps_contents"
                }, r.a.createElement("div", {
                    className: "apps_list"
                }, a.map((function(e) {
                    return r.a.createElement("li", {
                        key: e.appId,
                        className: "item",
                        style: {
                            cursor: "pointer"
                        }
                    }, r.a.createElement("span", {
                        className: "thumb_cover"
                    }, r.a.createElement("img", {
                        src: e.profileImageUrl,
                        alt: "Salesforce",
                        className: "thumb"
                    })), r.a.createElement("div", {
                        className: "title_cover"
                    }, r.a.createElement("h3", {
                        className: "title"
                    }, r.a.createElement("span", {
                        className: "txt"
                    }, e.name)), r.a.createElement("span", {
                        className: "category"
                    }, e.categories.join(", "))), r.a.createElement("p", {
                        className: "desc"
                    }, e.shortDescription), r.a.createElement("div", {
                        className: "status_cover"
                    }, e.isTestApp && r.a.createElement("span", {
                        className: "badge_test"
                    }, t("appdirectory.list.tag.test")), e.isSuspension && r.a.createElement("span", {
                        className: "suspended"
                    }, t("AD_status_Suspend_status")), e.installed && r.a.createElement("span", {
                        className: "installed"
                    }, t("appdirectory.list.tag.isinstalled"))), r.a.createElement("div", {
                        className: "version_cover"
                    }, r.a.createElement("strong", {
                        className: "version"
                    }, "Ver ", e.version.toFixed(1))), r.a.createElement(c.b, {
                        to: "/appdirectory/detail/".concat(e.appId, "/").concat(e.version),
                        className: "item_link"
                    }, r.a.createElement("span", {
                        className: "blind"
                    }, t("appdirectory.detail.title"))))
                }))))))
            }
        }
    }
]);
//# sourceMappingURL=1303.2827e59c67e3f1a26fc5.js.map