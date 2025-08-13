(window.webpackJsonp = window.webpackJsonp || []).push([
    [1312], {
        2511: function(e, a, t) {
            "use strict";
            t.r(a);
            var l = t(0),
                i = t.n(l),
                r = t(214),
                n = t(10),
                c = t(139),
                o = t(1692),
                s = t(1733),
                d = t(1715),
                m = t(6),
                u = t(1713),
                p = t(1693),
                b = t(1725),
                f = t(1721),
                y = t(1729);

            function E(e) {
                return function(e) {
                    if (Array.isArray(e)) return g(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return g(e, a);
                        var t = {}.toString.call(e).slice(8, -1);
                        return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? g(e, a) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function g(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var t = 0, l = Array(a); t < a; t++) l[t] = e[t];
                return l
            }
            var v = function(e, a) {
                    var t = {};
                    for (var l in e) Object.prototype.hasOwnProperty.call(e, l) && a.indexOf(l) < 0 && (t[l] = e[l]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var i = 0;
                        for (l = Object.getOwnPropertySymbols(e); i < l.length; i++) a.indexOf(l[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, l[i]) && (t[l[i]] = e[l[i]])
                    }
                    return t
                },
                w = function() {
                    var e = Object(c.a)().t,
                        a = Object(f.d)(),
                        t = a.ready,
                        l = a.openDownloadLayer,
                        d = a.initialQueryParams,
                        g = a.validateSearchForm,
                        v = a.handleErrorSearchForm,
                        w = a.handleSubmitSearchForm,
                        h = a.data,
                        O = a.error,
                        C = a.listRef,
                        H = a.handleClickListItemEventTarget,
                        I = h && 0 === h.logItems.length;
                    return i.a.createElement(p.c, {
                        breadcrumbs: [{
                            label: e("gnb.audit")
                        }]
                    }, i.a.createElement(p.b, {
                        className: "audit fix_layout",
                        title: e("audit.file.auth.contHeader.title"),
                        warnningRibbon: e("audit.policy.guidemessage"),
                        guide: "/adm-adfile-qm",
                        task: i.a.createElement(r.d, {
                            label: e("audit.btn.downloadLogs"),
                            type: "outlined",
                            size: "large",
                            onClick: function() {
                                l()
                            },
                            disabled: I
                        })
                    }, t && i.a.createElement(i.a.Fragment, null, i.a.createElement(r.s, null, i.a.createElement(u.b, {
                        initialValues: d,
                        validate: g,
                        onError: v,
                        onSubmit: w
                    }, i.a.createElement(b.d, null, i.a.createElement(r.o.Item, {
                        label: e("audit.listHeader.svc")
                    }, i.a.createElement(u.a, {
                        type: b.e,
                        name: "service",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: n.a.t("audit.label.all")
                        }, {
                            id: "whome",
                            label: n.a.t("audit.log.file.service.board")
                        }, {
                            id: "oneapp",
                            label: n.a.t("audit.log.file.service.message")
                        }, {
                            id: "mail",
                            label: n.a.t("audit.log.file.service.mail")
                        }, {
                            id: "cldr",
                            label: n.a.t("audit.log.file.service.calendar")
                        }, {
                            id: "wform",
                            label: n.a.t("audit.log.file.service.form")
                        }, {
                            id: "wtemplate",
                            label: n.a.t("audit.log.file.service.template")
                        }, {
                            id: "bot",
                            label: n.a.t("audit.log.file.service.bot")
                        }, {
                            id: "wcontact",
                            label: n.a.t("audit.log.file.service.contacts")
                        }].concat(E(m.c ? [{
                            id: "drive",
                            label: n.a.t("audit.log.file.service.drive")
                        }] : []), [{
                            id: "wtask",
                            label: n.a.t("audit.log.file.service.tsak")
                        }], E(m.e ? [] : [{
                            id: "support",
                            label: e("audit.log.file.service.management")
                        }]))
                    })), i.a.createElement(r.o.Item, {
                        label: e("audit.label.filename")
                    }, i.a.createElement(u.a, {
                        type: r.j,
                        name: "fileName",
                        initialValue: ""
                    })), i.a.createElement(r.o.Item, {
                        label: e("audit.listHeader.user")
                    }, i.a.createElement(u.a, {
                        type: b.f,
                        name: "email",
                        initialValue: ""
                    })), i.a.createElement(r.o.Item, {
                        label: e("audit.listHeader.svctype")
                    }, i.a.createElement(u.a, {
                        type: b.e,
                        name: "serviceType",
                        initialValue: "",
                        options: [{
                            id: "",
                            label: n.a.t("audit.label.all")
                        }, {
                            id: "pcweb",
                            label: n.a.t("audit.log.file.servicetype.pcweb")
                        }, {
                            id: "pcapp",
                            label: n.a.t("audit.log.file.servicetype.pcapp")
                        }, {
                            id: "mobileapp",
                            label: n.a.t("audit.log.file.servicetype.mobileapp")
                        }, {
                            id: "openapi",
                            label: n.a.t("audit.log.file.servicetype.openapi")
                        }].concat(E(m.c ? [{
                            id: "explorer",
                            label: n.a.t("audit.log.file.servicetype.explorer")
                        }] : []), [{
                            id: "etc",
                            label: n.a.t("audit.log.file.servicetype.etc")
                        }])
                    })))), h && i.a.createElement(r.s.Head, {
                        style: {
                            paddingRight: "2px"
                        }
                    }, i.a.createElement(r.s.Row, null, i.a.createElement(r.s.Cell, null, e("audit.listHeader.fileName")), i.a.createElement(r.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.svc")), i.a.createElement(r.s.Cell, {
                        size: "xlarge"
                    }, e("audit.listHeader.user")), i.a.createElement(r.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.date")), i.a.createElement(r.s.Cell, {
                        size: "medium"
                    }, e("audit.listHeader.svctype")))), O && i.a.createElement(y.d, null), I && i.a.createElement(r.h, {
                        icon: "search",
                        title: i.a.createElement(o.a, {
                            i18nKey: "audit.list.noResult.file"
                        }),
                        desc: i.a.createElement(o.a, {
                            i18nKey: "audit.list.noResult.onfilelog",
                            components: [i.a.createElement("a", {
                                href: "/security/file"
                            })]
                        })
                    }), h && h.logItems.length > 0 && i.a.createElement(r.s.Body, {
                        ref: C
                    }, h.logItems.map((function(a) {
                        return i.a.createElement(r.s.Row, {
                            key: a.id
                        }, i.a.createElement(r.s.Cell, null, a.detail ? i.a.createElement(s.a, {
                            className: "ellipsis bold",
                            onClick: function() {
                                H(a.id)
                            }
                        }, a.fileName) : i.a.createElement("span", {
                            className: "ellipsis bold"
                        }, a.fileName)), i.a.createElement(r.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.listHeader.svc")
                        }, i.a.createElement("span", null, a.service)), i.a.createElement(r.s.Cell, {
                            size: "xlarge",
                            cellTitle: e("audit.listHeader.user")
                        }, i.a.createElement("span", {
                            className: "ellipsis",
                            title: a.name
                        }, a.name), i.a.createElement(y.b, {
                            email: a.email
                        })), i.a.createElement(r.s.Cell, {
                            size: "medium",
                            cellTitle: e("audit.listHeader.date")
                        }, i.a.createElement("span", null, i.a.createElement(y.a, {
                            date: a.date
                        }))), i.a.createElement(r.s.Cell, {
                            size: "medium",
                            pcOnly: !0
                        }, i.a.createElement("span", null, a.serviceType)))
                    })))), i.a.createElement(f.a, null))))
                },
                h = function(e) {
                    var a = Array.isArray(e.fileDetailList) ? e.fileDetailList : e.detail || [],
                        t = e.email,
                        l = e.name,
                        i = v(e, ["email", "name"]);
                    return Object.assign(Object.assign({}, i), {
                        id: e.id || e._id,
                        name: l || e.emailName || t,
                        email: l ? t : "",
                        fileName: e.fileName || e.filename,
                        detail: a.length ? Object(f.c)(a) : void 0
                    })
                };
            a.default = function() {
                return i.a.createElement(d.b, null, i.a.createElement(f.b, {
                    serviceCode: "file-download",
                    logToItem: h
                }, i.a.createElement(w, null)))
            }
        }
    }
]);
//# sourceMappingURL=1312.d1a5f892dc872a4101a6.js.map