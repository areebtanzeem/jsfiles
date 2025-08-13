(window.webpackJsonp = window.webpackJsonp || []).push([
    [1211], {
        1702: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return v
            }));
            var a = r(0),
                n = r(7),
                c = r.n(n);

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var a, n, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(r)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, n = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return o(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? o(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function o(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function s(e, t, r) {
                var a = null;
                return "object" !== i(t) || null === t || Object.entries(t).forEach((function(n) {
                    var c = l(n, 2),
                        o = c[0],
                        u = c[1];
                    r(e[o], u) || (a = null != a ? a : {}, "object" === i(e[o]) && "object" === i(u) ? a[o] = s(e[o], t[o], r) : a[o] = u)
                })), a
            }

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var a, n, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(r)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, n = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return o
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
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }
            var f = {
                added: null,
                removed: null
            };
            var v = function(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c.a.isEqual,
                    r = Object(a.useState)(e),
                    n = m(r, 2),
                    l = n[0],
                    o = n[1],
                    i = Object(a.useState)(f),
                    d = m(i, 2),
                    v = d[0],
                    p = d[1];
                Object(a.useEffect)((function() {
                    if (null != e) {
                        if (null != l) return "object" !== u(e) || "object" !== u(l) ? e === l ? void p(f) : void p({
                            added: e,
                            removed: l
                        }) : void p({
                            added: s(l, e, t),
                            removed: s(e, l, t)
                        });
                        o(e)
                    }
                }), [e]);
                var b = function() {
                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : e;
                    o(t), p(f)
                };
                return [v, b, l]
            }
        },
        1743: function(e, t, r) {
            "use strict";
            r.d(t, "p", (function() {
                return u
            })), r.d(t, "o", (function() {
                return m
            })), r.d(t, "l", (function() {
                return d
            })), r.d(t, "i", (function() {
                return f
            })), r.d(t, "m", (function() {
                return v
            })), r.d(t, "n", (function() {
                return p
            })), r.d(t, "c", (function() {
                return b
            })), r.d(t, "d", (function() {
                return y
            })), r.d(t, "k", (function() {
                return h
            })), r.d(t, "j", (function() {
                return E
            })), r.d(t, "f", (function() {
                return _
            })), r.d(t, "g", (function() {
                return O
            })), r.d(t, "h", (function() {
                return A
            })), r.d(t, "b", (function() {
                return w
            })), r.d(t, "e", (function() {
                return N
            })), r.d(t, "a", (function() {
                return g
            }));
            var a = r(0),
                n = r.n(a),
                c = r(10),
                l = r(1691),
                o = r(120),
                i = r(6),
                s = r(4),
                u = {
                    contact: c.a.t("common.service.contact"),
                    home: c.a.t("common.service.board"),
                    message: c.a.t("common.service.message"),
                    mail: c.a.t("common.service.mail"),
                    calendar: c.a.t("common.service.calendar"),
                    task: c.a.t("common.service.task"),
                    form: c.a.t("common.service.form"),
                    drive: c.a.t("common.service.drive"),
                    cnote: c.a.t("serviceauth.template.clovanote.lbl"),
                    worksai: c.a.t("common.service.aistudio"),
                    approval: c.a.t("common.service.approval"),
                    reservation: c.a.t("serviceauth.template.reservation.lbl"),
                    mywork: c.a.t("common.service.mywork"),
                    support: c.a.t("serviceauth.template.supporthome.lbl"),
                    whale: c.a.t("serviceauth.template.whale.lbl"),
                    wclass: c.a.t("serviceauth.template.whaleclass.lbl"),
                    teamboard: c.a.t("serviceauth.template.teamboard.lbl"),
                    classroom: c.a.t("serviceauth.template.classroom.lbl")
                },
                m = {
                    MOBILE_APP: c.a.t("serviceauth.template.opn.mobileapp"),
                    PC_APP: c.a.t("serviceauth.template.opn.pcapp"),
                    PC_WEB: c.a.t("serviceauth.template.opn.pcweb"),
                    OS: c.a.t("serviceauth.template.opn.os")
                },
                d = {
                    HOME: {
                        key: "home",
                        name: "home",
                        nameLabel: "serviceauth.template.home.lbl"
                    },
                    MESSAGE: {
                        key: "message",
                        name: "message",
                        nameLabel: "serviceauth.template.message.lbl"
                    },
                    MAIL: {
                        key: "mail",
                        name: "mail",
                        nameLabel: "serviceauth.template.mail.lbl"
                    },
                    CALENDAR: {
                        key: "calendar",
                        name: "calendar",
                        nameLabel: "serviceauth.template.calendar.lbl"
                    },
                    CONTACT: {
                        key: "contact",
                        name: "contact",
                        nameLabel: ""
                    },
                    DRIVE: {
                        key: "drive",
                        name: "drive",
                        nameLabel: "serviceauth.template.drive.lbl"
                    },
                    TASK: {
                        key: "task",
                        name: "task",
                        nameLabel: "serviceauth.template.task.lbl"
                    },
                    FORM: {
                        key: "form",
                        name: "form",
                        nameLabel: "serviceauth.template.form.lbl"
                    }
                },
                f = {
                    CNOTE: {
                        key: "cnote",
                        name: "cnote",
                        nameLabel: "serviceauth.template.clovanote.lbl"
                    },
                    AISTUDIO: {
                        key: "worksai",
                        name: "worksai",
                        nameLabel: "serviceauth.template.worksai.lbl"
                    }
                },
                v = {
                    APPROVAL: {
                        key: "approval",
                        name: "approval",
                        nameLabel: "serviceauth.template.approval.lbl"
                    },
                    RESERVE: {
                        key: "reservation",
                        name: "reservation",
                        nameLabel: "serviceauth.template.reservation.lbl"
                    },
                    MYSPACE: {
                        key: "mywork",
                        name: "mywork",
                        nameLabel: "serviceauth.template.myspace.lbl"
                    },
                    SUPPORTHOME: {
                        key: "support",
                        name: "support",
                        nameLabel: "serviceauth.template.supporthome.lbl"
                    }
                },
                p = {
                    WHALE: {
                        key: "whale",
                        name: "whale",
                        nameLabel: "serviceauth.template.whale.lbl"
                    },
                    WCLASS: {
                        key: "wclass",
                        name: "wclass",
                        nameLabel: "serviceauth.template.whaleclass.lbl"
                    },
                    TEAMBOARD: {
                        key: "teamboard",
                        name: "teamboard",
                        nameLabel: "serviceauth.template.teamboard.lbl"
                    },
                    CLASSROOM: {
                        key: "classroom",
                        name: "classroom",
                        nameLabel: "serviceauth.template.classroom.lbl"
                    }
                },
                b = {
                    MAIL: {
                        key: "MA",
                        serviceKey: d.MAIL.key,
                        name: "mail",
                        nameLabel: "serviceauth.template.mail.lbl"
                    },
                    MESSAGE: {
                        key: "ME",
                        serviceKey: d.MESSAGE.key,
                        name: "message",
                        nameLabel: "serviceauth.template.message.lbl"
                    },
                    HOME: {
                        key: "HO",
                        serviceKey: d.HOME.key,
                        name: "home",
                        nameLabel: "serviceauth.template.home.lbl"
                    },
                    CALENDAR: {
                        key: "CA",
                        serviceKey: d.CALENDAR.key,
                        name: "calendar",
                        nameLabel: "serviceauth.template.calendar.lbl"
                    },
                    DRIVE: {
                        key: "DR",
                        serviceKey: d.DRIVE.key,
                        name: "drive",
                        nameLabel: "common.service.drivefree"
                    },
                    CONTACT: {
                        key: "CO",
                        serviceKey: d.CONTACT.key,
                        name: "contact",
                        nameLabel: "common.service.contact"
                    },
                    TASK: {
                        key: "TA",
                        serviceKey: d.TASK.key,
                        name: "task",
                        nameLabel: "serviceauth.template.task.lbl"
                    },
                    FORM: {
                        key: "FO",
                        serviceKey: d.FORM.key,
                        name: "form",
                        nameLabel: "serviceauth.template.form.lbl"
                    },
                    APPROVAL: {
                        key: "AP",
                        serviceKey: v.APPROVAL.key,
                        name: "approval",
                        nameLabel: "serviceauth.template.approval.lbl"
                    },
                    MYWORK: {
                        key: "MY",
                        serviceKey: v.MYSPACE.key,
                        name: "mywork",
                        nameLabel: "serviceauth.template.myspace.lbl"
                    }
                },
                y = [b.HOME, b.MESSAGE, b.MAIL, b.CALENDAR, b.CONTACT, b.DRIVE, b.TASK, b.FORM, b.APPROVAL, b.MYWORK],
                h = [d.HOME, d.MESSAGE, d.MAIL, d.CALENDAR, d.CONTACT, d.DRIVE, d.TASK, d.FORM],
                E = {
                    CONTACT_WEB: "contact_web",
                    ONE_CONTACT: "one_contact",
                    HOME_WEB: "home_web",
                    ONE_HOME: "one_home",
                    MESSAGE_WEB: "message_web",
                    ONE_MESSAGE: "one_message",
                    ONE_PC: "one_pc",
                    MAIL_WEB: "mail_web",
                    ONE_MAIL: "one_mail",
                    CALENDAR_WEB: "calendar_web",
                    ONE_CALENDAR: "one_calendar",
                    TASK_WEB: "task_web",
                    ONE_TASK: "one_task",
                    FORM_WEB: "form_web",
                    ONE_FORM: "one_form",
                    DRIVE_WEB: "drive_web",
                    ONE_DRIVE: "one_drive",
                    DRIVE_CLIENT: "drive_client",
                    ONE_APP: "one_app",
                    HELP_WEB: "help_web",
                    ONE_NOTICE: "one_notice",
                    ADMIN_WEB: "admin_web",
                    CNOTE_MOBILE: "cnote_mobile",
                    CNOTE_WEB: "cnote_web",
                    ONE_AISTUDIO: "one_worksai",
                    AISTUDIO_WEB: "worksai_web",
                    APPROVAL_WEB: "approval_web",
                    APPROVAL_MOBILE: "approval_mobile",
                    RESERVATION_WEB: "reservation_web",
                    RESERVATION_MOBILE: "reservation_mobile",
                    MYWORK_WEB: "mywork_web",
                    MYWORK_MOBILE: "mywork_mobile",
                    SUPPORT_WEB: "support_web",
                    WHALE_PC: "whale_pc",
                    WHALE_MOBILE: "whale_mobile",
                    WHALE_OS: "whale_os",
                    WCLASS_WEB: "wclass_web",
                    WCLASS_MOBILE: "wclass_mobile",
                    TEAMBOARD_WEB: "teamboard_web",
                    CLASSROOM_WEB: "classroom_web"
                },
                _ = {
                    GSUITE: {
                        VALUE: "gsuite",
                        NAME: "G-Suite"
                    },
                    OFFICE: {
                        VALUE: "office365",
                        NAME: "Office 365"
                    },
                    MANUAL: {
                        VALUE: "manual",
                        NAME: "수동 설정",
                        NAMELABEL: "serviceauth.3rdmailsetting.opn.other"
                    }
                },
                O = {
                    SSL: {
                        VALUE: "SSL",
                        NAME: "SSL"
                    },
                    TLS: {
                        VALUE: "TLS",
                        NAME: "TLS"
                    },
                    STARTTLS: {
                        VALUE: "STARTTLS",
                        NAME: "STARTTLS"
                    },
                    NONE: {
                        VALUE: "NONE",
                        NAME: n.a.createElement(l.a, null, (function(e) {
                            return e("mmbr.mmbrinfo.emptp.opn.none")
                        })),
                        NAMELABEL: "mmbr.mmbrinfo.emptp.opn.none"
                    }
                },
                A = {
                    IMAP: {
                        key: o.a.USE_IMAP,
                        name: "IMAP/SMTP",
                        tooltipLabel: c.a.t("serviceauth.template.3rdmail.imap.tooltip")
                    },
                    POP: {
                        key: o.a.USE_POP3,
                        name: "POP/SMTP",
                        tooltipLabel: c.a.t("serviceauth.template.3rdmail.pop.tooltip")
                    },
                    AUTO_FORWARD: {
                        key: o.a.USE_AUTO_FORWARD_MAIL,
                        name: "자동 전달",
                        tooltipLabel: c.a.t("serviceauth.template.fwd.tooltip"),
                        nameLabel: "serviceauth.template.fwd.lbl"
                    },
                    EXTERNAL_FORWARD: {
                        key: o.a.USE_AUTO_FORWARD_MAIL,
                        name: "외부 전달",
                        nameLabel: "serviceauth.template.3rdfwd.lbl",
                        sub: !0
                    }
                },
                w = {
                    CAL_DEV: {
                        key: o.a.USE_CALDAV_SYNC,
                        name: "CalDAV",
                        tooltipLabel: c.a.t("serviceauth.template.caldav.tooltip", {
                            url: i.e ? "caldav.gov-naverworks.com" : i.g ? "caldav.calendar.navercorp.com" : "caldav.worksmobile.com"
                        })
                    }
                },
                N = {
                    key: o.a.USE_EXTERNAL_IMAP
                },
                g = [s.f.COR_STD, s.f.COR_STD_P, s.f.COR_T, s.f.WORKS_ADVANCED, s.f.WORKS_ADVANCED_TRIAL]
        },
        1779: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return a
            })), r.d(t, "a", (function() {
                return n
            }));
            var a = {
                    ZONE_NAME: 100,
                    ZONE_DESC: 300,
                    AUTHORITY_NAME: 100,
                    AUTHORITY_DESC: 300,
                    POLICY_NAME: 100,
                    POLICY_DESC: 300,
                    POLICY_SELECT_LABEL: 15
                },
                n = {
                    ZONE: 50,
                    AUTHORITY: 50,
                    POLICY: 50,
                    POLICY_MEMBER: 100
                }
        },
        1924: function(e, t, r) {
            "use strict";
            r.d(t, "c", (function() {
                return l
            })), r.d(t, "d", (function() {
                return o
            })), r.d(t, "a", (function() {
                return i
            })), r.d(t, "b", (function() {
                return s
            })), r.d(t, "e", (function() {
                return u
            })), r.d(t, "f", (function() {
                return m
            })), r.d(t, "g", (function() {
                return d
            })), r.d(t, "i", (function() {
                return f
            })), r.d(t, "h", (function() {
                return v
            }));
            var a = r(10),
                n = r(44),
                c = function(e, t, r, a) {
                    return new(r || (r = Promise))((function(n, c) {
                        function l(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? n(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                l = function() {
                    return Object(n.a)({
                        type: "alert",
                        title: a.a.t("networkzone.alert.error.addzone.max.tit"),
                        description: a.a.t("networkzone.alert.error.addzone.max.desc")
                    })
                },
                o = function() {
                    return Object(n.a)({
                        type: "alert",
                        title: a.a.t("networkzone.alert.error.deletezone.inuse.tit"),
                        description: a.a.t("networkzone.alert.error.deletezone.inuse.desc")
                    })
                },
                i = function() {
                    return Object(n.a)({
                        type: "alert",
                        title: a.a.t("acessauthority.alert.error.add.max.tit"),
                        description: a.a.t("acessauthority.alert.error.add.max.desc")
                    })
                },
                s = function() {
                    return Object(n.a)({
                        type: "alert",
                        title: a.a.t("acessauthority.alert.error.delete.inuse.tit"),
                        description: a.a.t("acessauthority.alert.error.delete.inuse.desc")
                    })
                },
                u = function() {
                    return Object(n.a)({
                        type: "alert",
                        title: a.a.t("policy.alert.error.add.max.tit"),
                        description: a.a.t("policy.alert.error.add.max.desc")
                    })
                },
                m = function() {
                    Object(n.a)({
                        type: "alert",
                        title: a.a.t("mmbr.alert.maxselect.tit")
                    })
                },
                d = function() {
                    return p({
                        type: "alert",
                        title: a.a.t("policy.alert.edit.confirm.allmember.tit"),
                        description: a.a.t("policy.alert.edit.confirm.allmember.desc")
                    })
                },
                f = function() {
                    return p({
                        type: "alert",
                        title: a.a.t("policy.alert.edit.confirm.member.tit"),
                        description: a.a.t("policy.alert.edit.confirm.member.desc")
                    })
                },
                v = function() {
                    return p({
                        type: "alert",
                        title: a.a.t("policy.alert.deletemember.tit"),
                        description: a.a.t("policy.alert.deletemember.desc")
                    })
                };

            function p(e) {
                return c(this, void 0, void 0, regeneratorRuntime.mark((function t() {
                    return regeneratorRuntime.wrap((function(t) {
                        for (;;) switch (t.prev = t.next) {
                            case 0:
                                return t.prev = 0, t.next = 3, Object(n.c)((function(t, r) {
                                    return Object.assign({
                                        onConfirm: t,
                                        onCancel: r
                                    }, e)
                                }));
                            case 3:
                                return t.abrupt("return", !0);
                            case 6:
                                return t.prev = 6, t.t0 = t.catch(0), t.abrupt("return", !1);
                            case 9:
                            case "end":
                                return t.stop()
                        }
                    }), t, null, [
                        [0, 6]
                    ])
                })))
            }
        },
        1927: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return o
            })), r.d(t, "f", (function() {
                return i
            })), r.d(t, "b", (function() {
                return v
            })), r.d(t, "e", (function() {
                return h
            })), r.d(t, "c", (function() {
                return _
            })), r.d(t, "d", (function() {
                return O
            }));
            var a = r(10),
                n = r(7),
                c = r.n(n),
                l = r(1743);

            function o(e) {
                var t;
                if (["contact_web", "form_web", "task_web"].includes(e)) {
                    var r = a.a.t("serviceauth.template.opn.pcweb"),
                        n = a.a.t("serviceauth.template.opn.pcapp");
                    return "".concat(r, "/").concat(n)
                }
                if (["whale_pc"].includes(e)) return a.a.t("serviceauth.template.opn.pcweb");
                if (["one_notice", "one_pc"].includes(e)) return a.a.t("serviceauth.template.opn.pcapp");
                var c = function(e) {
                    return e.startsWith("one_") || e.endsWith("_mobile") ? "MOBILE_APP" : e.endsWith("_client") || e.endsWith("_pc") ? "PC_APP" : e.endsWith("_web") ? "PC_WEB" : e.endsWith("_os") ? "OS" : void 0
                }(e);
                return null !== (t = l.o[null != c ? c : ""]) && void 0 !== t ? t : ""
            }

            function i(e) {
                var t = ["one", "mobile", "web", "client", "pc", "os"];
                return c.a.sortBy(e, (function(e) {
                    return "one_pc" === e.serviceCode ? t.length + 1 : t.findIndex((function(t) {
                        return e.serviceCode.includes(t)
                    }))
                }))
            }
            var s = r(6);

            function u(e) {
                return (u = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function m(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var a = Object.getOwnPropertySymbols(e);
                    t && (a = a.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), r.push.apply(r, a)
                }
                return r
            }

            function d(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var r = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? m(Object(r), !0).forEach((function(t) {
                        f(e, t, r[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : m(Object(r)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    }))
                }
                return e
            }

            function f(e, t, r) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != u(e) || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var a = r.call(e, t || "default");
                            if ("object" != u(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == u(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            var v = function(e, t) {
                var r = t.hasMail,
                    n = t.hasDrive,
                    c = {
                        mail: a.a.t("serviceauth.mixed.mail.alert.chgtemplate"),
                        drive: a.a.t("serviceauth.mixed.drive.alert.chgtemplate"),
                        calendar: a.a.t("serviceauth.mixed.cal.alert.chgtemplate")
                    };
                return r || delete c.mail, n && s.c || delete c.drive, e.services.filter((function(e) {
                    return "N" === e.authYn
                })).filter((function(e) {
                    var t = e.service;
                    return !!c[t]
                })).map((function(e) {
                    return d(d({}, e), {}, {
                        description: c[e.service]
                    })
                }))
            };

            function p(e) {
                return function(e) {
                    if (Array.isArray(e)) return b(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? b(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }
            var y = function(e, t) {
                    var r;
                    return null === (r = e.serviceAuthList.find((function(e) {
                        return e.serviceCode === t
                    }))) || void 0 === r ? void 0 : r.authYn
                },
                h = function(e, t) {
                    return [l.j.ONE_APP, l.j.ONE_PC].concat(p(s.c ? [l.j.DRIVE_CLIENT] : [])).some((function(r) {
                        return t ? "N" === y(e, r) && "Y" === y(t, r) : "N" === y(e, r)
                    }))
                },
                E = r(212);

            function _(e) {
                var t = Object(E.b)(e);
                return {
                    serviceCode: t,
                    label: l.p[t]
                }
            }

            function O(e, t) {
                return i(t.filter((function(t) {
                    return _(t.serviceCode).serviceCode === e
                })))
            }
        },
        2051: function(e, t, r) {
            "use strict";
            var a = r(10);
            t.a = [{
                label: a.a.t("accesspolicy.networkzone.tabtit"),
                link: "/security/conditional-access-policy/network-zone"
            }, {
                label: a.a.t("accesspolicy.serviceauth.tabtit"),
                link: "/security/conditional-access-policy/authority"
            }, {
                label: a.a.t("accesspolicy.policysetting.tabtit"),
                link: "/security/conditional-access-policy/policy"
            }]
        },
        2610: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, "default", (function() {
                return z
            }));
            var a = r(0),
                n = r.n(a),
                c = r(214),
                l = r(21),
                o = r.n(l),
                i = r(139),
                s = r(46),
                u = r(44),
                m = r(15),
                d = r(175),
                f = r(1693),
                v = r(216),
                p = r(1697),
                b = r(1698),
                y = r(1779),
                h = r(1924),
                E = r(2051),
                _ = r(215),
                O = r(1694);

            function A(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var a, n, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(r)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, n = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? w(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }
            var N = function(e, t, r, a) {
                    return new(r || (r = Promise))((function(n, c) {
                        function l(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? n(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                g = function(e) {
                    var t = e.onClose,
                        r = Object(i.a)().t,
                        l = A(Object(a.useState)(""), 2),
                        u = l[0],
                        m = l[1],
                        d = A(Object(a.useState)(), 2),
                        f = d[0],
                        v = d[1];
                    return n.a.createElement(O.a, null, n.a.createElement(_.a, {
                        className: "ly_common ly_prompt"
                    }, n.a.createElement("h3", {
                        className: "tit"
                    }, r("acessauthority.layer.add.tit")), n.a.createElement("div", {
                        className: "scroller"
                    }, n.a.createElement(c.j, {
                        value: u,
                        onChange: function(e) {
                            var t = e.target.value.slice(0, y.b.AUTHORITY_NAME);
                            m(t), v(void 0)
                        },
                        className: o()("lwds_input", {
                            invalid: f
                        }),
                        placeholder: r("acessauthority.layer.add.placeholder")
                    }, n.a.createElement(n.a.Fragment, null, f && n.a.createElement("p", {
                        className: "msg"
                    }, f)))), n.a.createElement("div", {
                        className: "btn_box"
                    }, n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return t()
                        }
                    }, r("common.cancel")), n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return N(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var a, n, c, l, o, i;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (e.prev = 0, 0 !== (c = u.trim()).length) {
                                                e.next = 5;
                                                break
                                            }
                                            return v(r("acessauthority.layer.add.helpertxt.noname")), e.abrupt("return");
                                        case 5:
                                            return e.next = 7, s.h.addAccessAuthorityTemplates({
                                                templateName: c
                                            });
                                        case 7:
                                            l = e.sent, o = l.templateId, Object(p.a)(r("acessauthority.layer.add.toast.save")), t(o), e.next = 20;
                                            break;
                                        case 13:
                                            if (e.prev = 13, e.t0 = e.catch(0), i = null !== (n = null === (a = e.t0.response) || void 0 === a ? void 0 : a.data) && void 0 !== n ? n : {}, "OVER_MAX_REQUEST_COUNT_ACCESS_POLICY_AUTH_TEMPLATE" !== i.code) {
                                                e.next = 19;
                                                break
                                            }
                                            return Object(h.a)(), e.abrupt("return");
                                        case 19:
                                            v(r("acessauthority.layer.add.helpertxt.overlap"));
                                        case 20:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e, null, [
                                    [0, 13]
                                ])
                            })))
                        }
                    }, r("common.save"))), n.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: function() {
                            return t()
                        }
                    }, r("common.close"))))
                },
                S = r(1702),
                k = r(1927);

            function L(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var a, n, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(r)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, n = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return C(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? C(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }
            var j = function(e) {
                    var t, r, l, s = e.item,
                        u = e.updateDataChanged,
                        m = e.onSave,
                        d = e.onCancel,
                        f = Object(i.a)().t,
                        p = L(Object(v.d)(s), 3),
                        b = p[0],
                        h = p[1],
                        E = p[2],
                        _ = L(Object(S.a)(b), 3),
                        O = _[0],
                        A = _[1],
                        w = _[2],
                        N = L(Object(v.d)(null), 2),
                        g = N[0],
                        C = N[1],
                        j = b.serviceAuthList.some((function(e) {
                            return "Y" === e.authYn
                        }));
                    return Object(a.useEffect)((function() {
                        E(s), A(s)
                    }), [s]), Object(a.useEffect)((function() {
                        u(!(!O.added && !O.removed))
                    }), [O]), n.a.createElement("div", {
                        className: "settings_cover"
                    }, n.a.createElement("div", {
                        className: "settings_header"
                    }, n.a.createElement("em", {
                        className: "title"
                    }, w.templateName), n.a.createElement("div", {
                        className: "task_area side_btn"
                    }, n.a.createElement(c.d, {
                        label: f("common.cancel"),
                        size: "medium",
                        onClick: d
                    }), n.a.createElement(c.d, {
                        label: f("common.save"),
                        type: "contained",
                        size: "medium",
                        onClick: function() {
                            0 !== b.templateName.trim().length ? m(b) : C({
                                templateName: f("acessauthority.layer.add.helpertxt.noname")
                            })
                        }
                    }))), n.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, n.a.createElement("div", {
                        className: "security_service_cover"
                    }, n.a.createElement("h4", {
                        className: "sub_title"
                    }, f("acessauthority.detail.header.overview")), n.a.createElement("div", {
                        className: "legend"
                    }, n.a.createElement("span", {
                        className: "required"
                    }, f("mmbr.mmbrinfo.required"))), n.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, n.a.createElement("div", {
                        className: "lw_tr"
                    }, n.a.createElement("div", {
                        className: "lw_th required"
                    }, f("acessauthority.detail.lbl.name")), n.a.createElement("div", {
                        className: "lw_td"
                    }, n.a.createElement("div", {
                        className: "box"
                    }, n.a.createElement("div", {
                        className: "tf_cover"
                    }, n.a.createElement("input", {
                        type: "text",
                        className: o()({
                            invalid: null == g ? void 0 : g.templateName
                        }),
                        placeholder: f("acessauthority.detail.name.placeholder"),
                        value: b.templateName,
                        onChange: function(e) {
                            var t = e.target.value;
                            h({
                                templateName: t.slice(0, y.b.AUTHORITY_NAME)
                            }), C({
                                templateName: void 0
                            })
                        }
                    }), n.a.createElement("span", {
                        className: "limit"
                    }, n.a.createElement("em", {
                        className: "cnt"
                    }, null !== (r = null === (t = b.templateName) || void 0 === t ? void 0 : t.length) && void 0 !== r ? r : 0), "/", y.b.AUTHORITY_NAME)), (null == g ? void 0 : g.templateName) && n.a.createElement("p", {
                        className: "msg"
                    }, null == g ? void 0 : g.templateName)))), n.a.createElement("div", {
                        className: "lw_tr"
                    }, n.a.createElement("div", {
                        className: "lw_th"
                    }, f("acessauthority.detail.lbl.desc")), n.a.createElement("div", {
                        className: "lw_td"
                    }, n.a.createElement("div", {
                        className: "box"
                    }, n.a.createElement("div", {
                        className: "tf_cover"
                    }, n.a.createElement("textarea", {
                        className: o()({
                            invalid: null == g ? void 0 : g.templateDesc
                        }),
                        placeholder: f("acessauthority.detail.desc.placeholder"),
                        cols: 60,
                        rows: 2,
                        value: b.templateDesc,
                        onChange: function(e) {
                            var t = e.target.value;
                            h({
                                templateDesc: t.slice(0, y.b.AUTHORITY_DESC)
                            }), C({
                                templateDesc: void 0
                            })
                        }
                    }), n.a.createElement("span", {
                        className: "limit"
                    }, n.a.createElement("em", {
                        className: "cnt"
                    }, null !== (l = b.templateDesc.length) && void 0 !== l ? l : 0), "/", y.b.AUTHORITY_DESC)))))), n.a.createElement("h4", {
                        className: "sub_title"
                    }, f("acessauthority.detail.header.service")), n.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, n.a.createElement("div", {
                        className: "lw_tr"
                    }, n.a.createElement("div", {
                        className: "lw_th"
                    }, f("acessauthority.detail.all")), n.a.createElement("div", {
                        className: "lw_td"
                    }, n.a.createElement("div", {
                        className: "box has_toggle"
                    }, n.a.createElement("div", {
                        className: "staus_toggle disabled"
                    }, n.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_toggle",
                        id: "toggle_07",
                        checked: j,
                        onChange: function(e) {
                            var t = e.target.checked,
                                r = b.serviceAuthList.map((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        authYn: t ? "Y" : "N"
                                    })
                                }));
                            h({
                                serviceAuthList: r
                            })
                        }
                    }), n.a.createElement("label", {
                        htmlFor: "toggle_07"
                    }, "toggle"))))), b.services.map((function(e) {
                        return n.a.createElement("div", {
                            className: "lw_tr",
                            key: e
                        }, n.a.createElement("div", {
                            className: "lw_th"
                        }, Object(k.c)(e).label), n.a.createElement("div", {
                            className: "lw_td"
                        }, n.a.createElement("div", {
                            className: "box has_toggle"
                        }, n.a.createElement("ul", {
                            className: "app_list"
                        }, Object(k.d)(e, b.serviceAuthList).map((function(t) {
                            var r, a = t.serviceCode,
                                c = t.authYn;
                            return n.a.createElement("li", {
                                key: a
                            }, n.a.createElement("button", {
                                type: "button",
                                className: o()("toggle_app", {
                                    selected: "Y" === c
                                }),
                                disabled: !j || "contact" === e,
                                onClick: (r = a, function() {
                                    var e = b.serviceAuthList.map((function(e) {
                                        return e.serviceCode === r ? Object.assign(Object.assign({}, e), {
                                            authYn: "Y" === e.authYn ? "N" : "Y"
                                        }) : e
                                    }));
                                    h({
                                        serviceAuthList: e
                                    })
                                })
                            }, Object(k.a)(a)))
                        }))))))
                    }))))))
                },
                I = function(e) {
                    var t = e.data,
                        r = e.onChangeEditMode,
                        a = Object(i.a)().t,
                        l = t.serviceAuthList.some((function(e) {
                            return "Y" === e.authYn
                        }));
                    return n.a.createElement("div", {
                        className: "settings_cover"
                    }, n.a.createElement("div", {
                        className: "settings_header"
                    }, n.a.createElement("em", {
                        className: "title"
                    }, t.templateName), n.a.createElement("div", {
                        className: "task_area side_btn"
                    }, n.a.createElement("button", {
                        type: "button",
                        className: "lwds_button",
                        onClick: function() {
                            return r(!0)
                        }
                    }, a("acessauthority.edit.btn")))), n.a.createElement("div", {
                        className: "lw_table_scroll"
                    }, n.a.createElement("div", {
                        className: "security_service_cover"
                    }, n.a.createElement("h4", {
                        className: "sub_title"
                    }, a("acessauthority.detail.header.overview")), n.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, n.a.createElement("div", {
                        className: "lw_tr"
                    }, n.a.createElement("div", {
                        className: "lw_th"
                    }, a("acessauthority.detail.lbl.name")), n.a.createElement("div", {
                        className: "lw_td"
                    }, n.a.createElement("div", {
                        className: "box"
                    }, n.a.createElement("span", {
                        className: "text_cover"
                    }, t.templateName)))), n.a.createElement("div", {
                        className: "lw_tr"
                    }, n.a.createElement("div", {
                        className: "lw_th"
                    }, a("acessauthority.detail.lbl.desc")), n.a.createElement("div", {
                        className: "lw_td"
                    }, n.a.createElement("div", {
                        className: "box"
                    }, n.a.createElement("span", {
                        className: "text_cover"
                    }, t.templateDesc))))), n.a.createElement("h4", {
                        className: "sub_title"
                    }, a("acessauthority.detail.header.service")), n.a.createElement("div", {
                        className: "lw_table tb_security_service"
                    }, !l && n.a.createElement(c.h, {
                        icon: "data",
                        desc: a("acessauthority.detail.noservice")
                    }), l && t.services.map((function(e) {
                        return n.a.createElement("div", {
                            className: "lw_tr",
                            key: e
                        }, n.a.createElement("div", {
                            className: "lw_th"
                        }, Object(k.c)(e).label), n.a.createElement("div", {
                            className: "lw_td"
                        }, n.a.createElement("div", {
                            className: "box"
                        }, n.a.createElement("ul", {
                            className: "app_list"
                        }, Object(k.d)(e, t.serviceAuthList).filter((function(e) {
                            return "Y" === e.authYn
                        })).map((function(e) {
                            var t = e.serviceCode;
                            return n.a.createElement("li", {
                                key: t
                            }, n.a.createElement("span", {
                                className: "app"
                            }, Object(k.a)(t)))
                        }))))))
                    }))), n.a.createElement("div", {
                        className: "infor"
                    }, n.a.createElement("p", {
                        className: "lw_note"
                    }, a("serviceauth.bottomtxt"))))))
                };

            function R(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var a, n, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(r)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, n = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return T(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? T(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function T(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }
            var M = function(e, t, r, a) {
                    return new(r || (r = Promise))((function(n, c) {
                        function l(e) {
                            try {
                                i(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function o(e) {
                            try {
                                i(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            var t;
                            e.done ? n(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(l, o)
                        }
                        i((a = a.apply(e, t || [])).next())
                    }))
                },
                x = function(e, t) {
                    var r = {};
                    for (var a in e) Object.prototype.hasOwnProperty.call(e, a) && t.indexOf(a) < 0 && (r[a] = e[a]);
                    if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                        var n = 0;
                        for (a = Object.getOwnPropertySymbols(e); n < a.length; n++) t.indexOf(a[n]) < 0 && Object.prototype.propertyIsEnumerable.call(e, a[n]) && (r[a[n]] = e[a[n]])
                    }
                    return r
                },
                P = ["contact", "home", "message", "mail", "calendar", "drive", "task", "form"],
                D = function(e) {
                    var t = e.templateId,
                        r = e.isEditMode,
                        c = e.updateDataChanged,
                        l = e.onChangeEditMode,
                        o = e.onCancelEditMode,
                        f = e.onSave,
                        v = Object(i.a)().t,
                        b = Object(m.e)().data.services,
                        y = R(Object(a.useState)(), 2),
                        h = y[0],
                        E = y[1],
                        _ = function(e) {
                            return M(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r, a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, d.a.show(), t.next = 4, s.h.getAccessAuthorityTemplate(e);
                                        case 4:
                                            a = t.sent, E(Object.assign(Object.assign({}, a), {
                                                templateDesc: null !== (r = a.templateDesc) && void 0 !== r ? r : "",
                                                services: P.filter((function(e) {
                                                    return b.has(e)
                                                }))
                                            }));
                                        case 6:
                                            return t.prev = 6, d.a.hide(), t.finish(6);
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, , 6, 9]
                                ])
                            })))
                        };
                    return Object(a.useEffect)((function() {
                        _(t)
                    }), [t]), h ? r ? n.a.createElement(j, {
                        item: h,
                        updateDataChanged: c,
                        onSave: function(e) {
                            return M(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var r, a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            return t.prev = 0, d.a.show(), e.services, a = x(e, ["services"]), t.next = 5, s.h.setAccessAuthorityTemplate(e.templateId, a);
                                        case 5:
                                            return Object(p.a)(v("acessauthority.detail.toast.save")), t.next = 8, _(e.templateId);
                                        case 8:
                                            return t.next = 10, f();
                                        case 10:
                                            t.next = 15;
                                            break;
                                        case 12:
                                            t.prev = 12, t.t0 = t.catch(0), "DUPLICATED" === (null === (r = t.t0.response) || void 0 === r ? void 0 : r.data.code) && Object(u.a)({
                                                title: v("acessauthority.alert.error.add.max.tit"),
                                                description: v("acessauthority.layer.add.helpertxt.overlap")
                                            });
                                        case 15:
                                            return t.prev = 15, d.a.hide(), t.finish(15);
                                        case 18:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t, null, [
                                    [0, 12, 15, 18]
                                ])
                            })))
                        },
                        onCancel: o
                    }) : n.a.createElement(I, {
                        data: h,
                        onChangeEditMode: l
                    }) : null
                },
                U = r(142);

            function W(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var a, n, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(r)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, n = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return Y(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }
            var B = function(e) {
                    var t = e.data,
                        r = e.selected,
                        c = e.onClickItem,
                        l = e.onClickRemove,
                        s = Object(i.a)().t,
                        u = W(Object(a.useState)(!1), 2),
                        m = u[0],
                        d = u[1],
                        f = Object(a.useRef)(null),
                        v = Object(U.d)((function(e) {
                            var t, r = e.target;
                            r instanceof Node && ((null === (t = f.current) || void 0 === t ? void 0 : t.contains(r)) || d(!1))
                        }));
                    return n.a.createElement("li", {
                        className: o()("item", {
                            selected: r
                        })
                    }, n.a.createElement("a", {
                        href: "#",
                        className: "authority_name",
                        onClick: function(e) {
                            e.preventDefault(), c(t)
                        }
                    }, t.templateName), n.a.createElement("button", {
                        type: "button",
                        className: "btn_context",
                        ref: f,
                        onClick: function() {
                            d((function(e) {
                                return !e
                            }))
                        }
                    }, n.a.createElement("i", {
                        className: "blind"
                    }, "menu")), m && n.a.createElement("div", {
                        className: "ly_context",
                        style: {
                            display: "block",
                            top: "100%"
                        },
                        ref: v
                    }, n.a.createElement("ul", null, n.a.createElement("li", null, n.a.createElement("a", {
                        href: "#",
                        onClick: function(e) {
                            e.preventDefault(), d(!1), l(t)
                        }
                    }, s("acessauthority.more.btn.delete"))))))
                },
                V = function(e) {
                    var t = e.data,
                        r = e.selectedId,
                        a = e.onSelect,
                        c = e.onRemove,
                        l = e.onClickAdd,
                        o = Object(i.a)().t,
                        s = function(e) {
                            a(e)
                        },
                        u = function(e) {
                            c(e)
                        };
                    return n.a.createElement("div", {
                        className: "authority_cover"
                    }, n.a.createElement("div", {
                        className: "btn_cover"
                    }, n.a.createElement("button", {
                        type: "button",
                        className: "lw_btn btn_add_authority",
                        onClick: l
                    }, o("acessauthority.add.btn"))), n.a.createElement("ul", {
                        className: "authority_list"
                    }, t.map((function(e) {
                        return n.a.createElement(B, {
                            key: e.templateId,
                            data: e,
                            selected: e.templateId === r,
                            onClickItem: s,
                            onClickRemove: u
                        })
                    }))))
                };

            function H(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var r = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != r) {
                        var a, n, c, l, o = [],
                            i = !0,
                            s = !1;
                        try {
                            if (c = (r = r.call(e)).next, 0 === t) {
                                if (Object(r) !== r) return;
                                i = !1
                            } else
                                for (; !(i = (a = c.call(r)).done) && (o.push(a.value), o.length !== t); i = !0);
                        } catch (e) {
                            s = !0, n = e
                        } finally {
                            try {
                                if (!i && null != r.return && (l = r.return(), Object(l) !== l)) return
                            } finally {
                                if (s) throw n
                            }
                        }
                        return o
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return K(e, t);
                        var r = {}.toString.call(e).slice(8, -1);
                        return "Object" === r && e.constructor && (r = e.constructor.name), "Map" === r || "Set" === r ? Array.from(e) : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? K(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var r = 0, a = Array(t); r < t; r++) a[r] = e[r];
                return a
            }
            var F = function(e, t, r, a) {
                return new(r || (r = Promise))((function(n, c) {
                    function l(e) {
                        try {
                            i(a.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function o(e) {
                        try {
                            i(a.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function i(e) {
                        var t;
                        e.done ? n(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(l, o)
                    }
                    i((a = a.apply(e, t || [])).next())
                }))
            };

            function z() {
                var e, t = this,
                    r = Object(i.a)().t,
                    l = Object(m.e)().ui.view,
                    _ = H(Object(a.useState)(!0), 2),
                    O = _[0],
                    A = _[1],
                    w = H(Object(v.d)(null), 3),
                    N = w[0],
                    S = w[1],
                    k = w[2],
                    L = !(null === (e = null == N ? void 0 : N.list) || void 0 === e ? void 0 : e.length),
                    C = H(Object(a.useState)(!1), 2),
                    j = C[0],
                    I = C[1],
                    R = H(Object(a.useState)(!1), 2),
                    T = R[0],
                    M = R[1],
                    x = H(Object(a.useState)(!1), 2),
                    P = x[0],
                    U = x[1],
                    W = function() {
                        return F(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t, r, a, n;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.prev = 0, d.a.show(), e.next = 4, s.h.getAccessAuthorityTemplates({
                                            sendAudit: !0
                                        });
                                    case 4:
                                        return t = e.sent, e.next = 7, s.h.getPolicies();
                                    case 7:
                                        r = e.sent, a = r.filter((function(e) {
                                            return null !== e.templateId
                                        })).map((function(e) {
                                            return e.templateId
                                        })), n = function() {
                                            var e;
                                            if (!t.length) return "";
                                            var r = null !== (e = null == N ? void 0 : N.selectedId) && void 0 !== e ? e : "";
                                            return t.some((function(e) {
                                                return e.templateId === r
                                            })) ? r : t[0].templateId
                                        }, k({
                                            list: t,
                                            selectedId: n(),
                                            templateIdListInUse: a
                                        });
                                    case 11:
                                        return e.prev = 11, d.a.hide(), e.finish(11);
                                    case 14:
                                    case "end":
                                        return e.stop()
                                }
                            }), e, null, [
                                [0, , 11, 14]
                            ])
                        })))
                    };
                Object(a.useEffect)((function() {
                    W()
                }), []);
                var Y = function() {
                    return F(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                        var t, r;
                        return regeneratorRuntime.wrap((function(e) {
                            for (;;) switch (e.prev = e.next) {
                                case 0:
                                    if (!P) {
                                        e.next = 3;
                                        break
                                    }
                                    return e.next = 3, Object(b.a)();
                                case 3:
                                    if (!((null !== (r = null === (t = null == N ? void 0 : N.list) || void 0 === t ? void 0 : t.length) && void 0 !== r ? r : 0) >= y.a.AUTHORITY)) {
                                        e.next = 6;
                                        break
                                    }
                                    return Object(h.a)(), e.abrupt("return");
                                case 6:
                                    I(!0);
                                case 7:
                                case "end":
                                    return e.stop()
                            }
                        }), e)
                    })))
                };
                return n.a.createElement(f.c, {
                    breadcrumbs: [{
                        label: r("gnb.security")
                    }]
                }, n.a.createElement(f.b, {
                    title: r("lnb.security.accesspolicy"),
                    className: "security fix_layout",
                    supportsSmallView: !1,
                    tabs: l === m.d.SMALL ? [] : E.a,
                    onLeave: function(e) {
                        return F(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        if (!P) {
                                            t.next = 3;
                                            break
                                        }
                                        return t.next = 3, Object(b.a)();
                                    case 3:
                                        e();
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }, L && n.a.createElement("div", {
                    className: "security_view"
                }, n.a.createElement(c.h, {
                    icon: "data",
                    title: r("acessauthority.emptytxt.tit"),
                    desc: r("acessauthority.emptytxt.desc")
                }, n.a.createElement(c.d, {
                    label: r("acessauthority.add.btn"),
                    onClick: Y
                }))), !L && n.a.createElement("div", {
                    className: o()("security_view", {
                        tree_view: O,
                        tree_hide: !O
                    })
                }, n.a.createElement("button", {
                    type: "button",
                    className: o()("btn_fold_side", {
                        open: !O
                    }),
                    onClick: function() {
                        return A((function(e) {
                            return !e
                        }))
                    }
                }, n.a.createElement("i", {
                    className: "tooltip"
                }, r(O ? "common.tooltip.hide" : "common.tooltip.show"))), n.a.createElement(V, {
                    data: N.list,
                    selectedId: N.selectedId,
                    onSelect: function(e) {
                        var r = e.templateId;
                        return F(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!P) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(b.a)();
                                    case 3:
                                        S({
                                            selectedId: r
                                        }), U(!1), M(!1);
                                    case 6:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    onRemove: function(e) {
                        var a = e.templateId;
                        return F(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            var t = this;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (N) {
                                            e.next = 2;
                                            break
                                        }
                                        return e.abrupt("return");
                                    case 2:
                                        if (!P) {
                                            e.next = 5;
                                            break
                                        }
                                        return e.next = 5, Object(b.a)();
                                    case 5:
                                        if (!N.templateIdListInUse.includes(a)) {
                                            e.next = 9;
                                            break
                                        }
                                        return Object(h.b)(), e.abrupt("return");
                                    case 9:
                                        Object(u.c)({
                                            type: "alert",
                                            title: r("acessauthority.alert.delete.confirm.tit"),
                                            description: r("acessauthority.alert.delete.confirm.desc"),
                                            onConfirm: function() {
                                                return F(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                                                    var t, n, c;
                                                    return regeneratorRuntime.wrap((function(e) {
                                                        for (;;) switch (e.prev = e.next) {
                                                            case 0:
                                                                return e.prev = 0, u.c.close(), e.next = 4, s.h.removeAccessAuthorityTemplate(a);
                                                            case 4:
                                                                return e.next = 6, W();
                                                            case 6:
                                                                U(!1), M(!1), Object(p.a)(r("acessauthority.toast.delete")), e.next = 15;
                                                                break;
                                                            case 11:
                                                                e.prev = 11, e.t0 = e.catch(0), c = null !== (n = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data) && void 0 !== n ? n : {}, "USE_AUTH_TEMPLATE" === c.code && Object(h.b)();
                                                            case 15:
                                                            case "end":
                                                                return e.stop()
                                                        }
                                                    }), e, null, [
                                                        [0, 11]
                                                    ])
                                                })))
                                            },
                                            onCancel: u.c.close
                                        });
                                    case 10:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    onClickAdd: Y
                }), n.a.createElement(D, {
                    templateId: N.selectedId,
                    isEditMode: T,
                    updateDataChanged: U,
                    onChangeEditMode: M,
                    onCancelEditMode: function() {
                        return F(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (!P) {
                                            e.next = 3;
                                            break
                                        }
                                        return e.next = 3, Object(b.a)();
                                    case 3:
                                        U(!1), M(!1);
                                    case 5:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    },
                    onSave: function() {
                        return F(t, void 0, void 0, regeneratorRuntime.mark((function e() {
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return e.next = 2, W();
                                    case 2:
                                        U(!1), M(!1);
                                    case 4:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })))
                    }
                }))), j && n.a.createElement(g, {
                    onClose: function(e) {
                        return F(t, void 0, void 0, regeneratorRuntime.mark((function t() {
                            return regeneratorRuntime.wrap((function(t) {
                                for (;;) switch (t.prev = t.next) {
                                    case 0:
                                        return I(!1), t.next = 3, W();
                                    case 3:
                                        e && (S({
                                            selectedId: e
                                        }), M(!0));
                                    case 4:
                                    case "end":
                                        return t.stop()
                                }
                            }), t)
                        })))
                    }
                }))
            }
        }
    }
]);
//# sourceMappingURL=1211.81f8ca3eb958c13990af.js.map