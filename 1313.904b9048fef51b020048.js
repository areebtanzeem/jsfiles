(window.webpackJsonp = window.webpackJsonp || []).push([
    [1313], {
        2514: function(e, a, l) {
            "use strict";
            l.r(a), l.d(a, "default", (function() {
                return f
            }));
            var t = l(0),
                i = l.n(t),
                n = l(214),
                r = l(139),
                d = l(1715),
                o = l(6),
                s = l(1713),
                u = l(15),
                c = l(1693),
                m = l(1725),
                g = l(1721),
                p = l(1729);

            function b(e) {
                return function(e) {
                    if (Array.isArray(e)) return h(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, a) {
                    if (e) {
                        if ("string" == typeof e) return h(e, a);
                        var l = {}.toString.call(e).slice(8, -1);
                        return "Object" === l && e.constructor && (l = e.constructor.name), "Map" === l || "Set" === l ? Array.from(e) : "Arguments" === l || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l) ? h(e, a) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, a) {
                (null == a || a > e.length) && (a = e.length);
                for (var l = 0, t = Array(a); l < a; l++) t[l] = e[l];
                return t
            }
            var E = o.a.REGION,
                _ = o.f && "kr" === E && !o.e,
                y = function(e) {
                    var a = e.descDetailList.length && e.descDetailList.reduce((function(e, a) {
                        return Object.assign(Object.assign({}, e), a)
                    }), {});
                    return {
                        id: e.id,
                        eventTarget: e.desc,
                        userName: e.name,
                        userEmail: e.email,
                        date: e.date,
                        ipAddress: e.clientip,
                        service: e.service,
                        detail: a,
                        loginType: e.loginType,
                        uuid: e.uuid
                    }
                };

            function v() {
                var e = Object(r.a)().t,
                    a = Object(u.e)().data.gsaasProducts,
                    l = Object(g.d)(),
                    t = l.ready,
                    d = l.openDownloadLayer,
                    h = l.data,
                    E = l.error,
                    y = l.handleSubmitSearchForm,
                    v = l.initialQueryParams,
                    f = l.handleClickListItemEventTarget,
                    I = l.validateSearchForm,
                    O = l.handleErrorSearchForm,
                    T = l.listRef,
                    N = l.isFreePlan,
                    H = h && 0 === h.logItems.length;
                return i.a.createElement(c.c, {
                    breadcrumbs: [{
                        label: e("gnb.audit")
                    }]
                }, i.a.createElement(c.b, {
                    className: "audit fix_layout",
                    title: e("audit.log.auth.contHeader.title"),
                    guide: "/adm-adlogin-qm",
                    warnningRibbon: e("audit.policy.guidemessage"),
                    task: i.a.createElement(n.d, {
                        label: e("audit.archive.down.contHeader.title"),
                        onClick: function() {
                            d()
                        },
                        disabled: H || N
                    })
                }, t && i.a.createElement(i.a.Fragment, null, i.a.createElement(n.s, null, i.a.createElement(s.b, {
                    initialValues: v,
                    validate: I,
                    onError: O,
                    onSubmit: y
                }, i.a.createElement(m.d, null, i.a.createElement(n.o.Item, {
                    label: e("audit.listHeader.ip")
                }, i.a.createElement(s.a, {
                    type: n.j,
                    name: "clientip",
                    initialValue: ""
                })), i.a.createElement(n.o.Item, {
                    label: e("audit.listHeader.user")
                }, i.a.createElement(s.a, {
                    type: m.f,
                    name: "email",
                    initialValue: ""
                })), i.a.createElement(n.o.Item, {
                    label: e("audit.listHeader.loginMethod")
                }, i.a.createElement(s.a, {
                    type: m.e,
                    name: "loginType",
                    initialValue: "",
                    options: [{
                        id: "",
                        label: e("audit.label.all")
                    }].concat(b(o.f ? [{
                        id: "ID_PW_LOGIN",
                        label: e("audit.log.auth.loginMethod_ID")
                    }] : []), b(!o.f || o.e || a.hasOnlyWhalespace ? [] : [{
                        id: "SNS_LINE_LOGIN",
                        label: e("audit.log.auth.loginMethod_LINE")
                    }]), b(_ ? [{
                        id: "SNS_NAVER_LOGIN",
                        label: e("audit.log.auth.loginMethod_NAVER")
                    }] : []), b(o.f ? [{
                        id: "PHONE_LOGIN",
                        label: e("audit.log.auth.loginMethod_phone")
                    }] : []), [{
                        id: "SSO_LOGIN",
                        label: e("audit.log.auth.loginMethod_sso")
                    }], b(o.e || a.hasOnlyWhalespace ? [] : [{
                        id: "MOBILE_QUICK_LOGIN",
                        label: e("audit.log.auth.loginMethod_quick")
                    }]), [{
                        id: "TWO_STEP_LOGIN",
                        label: e("audit.log.auth.loginMethod_2step")
                    }], b(o.f && !a.hasOnlyWhalespace ? [{
                        id: "FIDO_LOGIN",
                        label: e("audit.log.auth.loginMethod_fido")
                    }] : []), b(!o.f || o.e || a.hasOnlyWhalespace ? [] : [{
                        id: "APP_PASSWORD_LOGIN",
                        label: e("audit.log.auth.loginMethod_appPassword")
                    }]), b(o.e ? [] : [{
                        id: "APP_TO_APP_LOGIN",
                        label: e("audit.log.auth.loginMethod_accountshare")
                    }]))
                })), i.a.createElement(n.o.Item, {
                    label: e("audit.listHeader.svctype")
                }, i.a.createElement(s.a, {
                    type: m.e,
                    name: "service",
                    options: [{
                        id: "",
                        label: e("audit.label.all")
                    }, {
                        id: "login_web",
                        label: e("audit.log.auth.serviceType.login_web")
                    }, {
                        id: "login_one_client",
                        label: e("audit.log.auth.serviceType.login_one_client")
                    }, {
                        id: "login_mobile",
                        label: e("audit.log.auth.serviceType.login_mobile")
                    }].concat(b(o.e ? [] : [{
                        id: "login_drive_client",
                        label: e("audit.log.auth.serviceType.login_drive_client")
                    }, {
                        id: "login_imap",
                        label: e("audit.log.auth.serviceType.login_imap")
                    }, {
                        id: "login_smtp",
                        label: e("audit.log.auth.serviceType.login_smtp")
                    }, {
                        id: "login_pop3",
                        label: e("audit.log.auth.serviceType.login_pop3")
                    }, {
                        id: "login_caldav",
                        label: e("audit.log.auth.serviceType.login_caldav")
                    }]), [{
                        id: "login_service_api",
                        label: e("audit.log.auth.serviceType.login_service_api")
                    }, {
                        id: "login_etc",
                        label: e("audit.log.auth.serviceType.login_etc")
                    }]),
                    initialValue: ""
                })))), h && i.a.createElement(n.s.Head, {
                    style: {
                        paddingRight: "2px"
                    }
                }, i.a.createElement(n.s.Row, null, i.a.createElement(n.s.Cell, null, e("audit.listHeader.desc")), i.a.createElement(n.s.Cell, {
                    size: "xlarge"
                }, e("audit.listHeader.user")), i.a.createElement(n.s.Cell, {
                    size: "medium"
                }, e("audit.listHeader.date")), i.a.createElement(n.s.Cell, {
                    size: "medium"
                }, e("audit.listHeader.ip")), i.a.createElement(n.s.Cell, {
                    size: "medium"
                }, e("audit.listHeader.loginMethod")), i.a.createElement(n.s.Cell, {
                    size: "small"
                }, e("audit.listHeader.svctype")))), E && i.a.createElement(p.d, null), H && i.a.createElement(p.c, null), h && h.logItems.length > 0 && i.a.createElement(n.s.Body, {
                    ref: T
                }, h.logItems.map((function(a, l) {
                    return i.a.createElement(n.s.Row, {
                        key: a.id + l
                    }, i.a.createElement(n.s.Cell, {
                        cellTitle: e("audit.listHeader.desc")
                    }, a.detail ? i.a.createElement(n.b, {
                        className: "ellipsis bold",
                        onClick: function() {
                            f(a.id)
                        }
                    }, a.eventTarget) : i.a.createElement("span", {
                        className: "ellipsis bold"
                    }, a.eventTarget)), i.a.createElement(n.s.Cell, {
                        size: "xlarge",
                        cellTitle: e("audit.listHeader.user")
                    }, i.a.createElement(p.e, {
                        name: a.userName,
                        email: a.userEmail,
                        newLine: !0
                    })), i.a.createElement(n.s.Cell, {
                        size: "medium",
                        cellTitle: e("audit.listHeader.date")
                    }, i.a.createElement("span", null, i.a.createElement(p.a, {
                        date: a.date
                    }))), i.a.createElement(n.s.Cell, {
                        size: "medium",
                        cellTitle: e("audit.listHeader.ip")
                    }, i.a.createElement(p.b, {
                        email: a.ipAddress
                    })), i.a.createElement(n.s.Cell, {
                        size: "medium",
                        cellTitle: e("audit.listHeader.loginMethod")
                    }, i.a.createElement("span", null, a.loginType)), i.a.createElement(n.s.Cell, {
                        size: "small",
                        pcOnly: !0
                    }, i.a.createElement("span", null, a.service)))
                })))), i.a.createElement(g.a, null))))
            }

            function f() {
                return i.a.createElement(d.b, null, i.a.createElement(g.b, {
                    serviceCode: "auth",
                    logToItem: y
                }, i.a.createElement(v, null)))
            }
        }
    }
]);
//# sourceMappingURL=1313.904b9048fef51b020048.js.map