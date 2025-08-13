(window.webpackJsonp = window.webpackJsonp || []).push([
    [25], {
        1718: function(e, t, n) {
            "use strict";
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }));
            var r = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return ["http:", "https:"].includes(t.protocol)
                    } catch (e) {
                        return !1
                    }
                },
                a = function(e) {
                    if (!e) return !1;
                    try {
                        var t = new URL(e);
                        return Boolean(t)
                    } catch (e) {
                        return !1
                    }
                }
        },
        1732: function(e, t, n) {
            "use strict";

            function r(e) {
                return new Promise((function(t, n) {
                    var r = new FileReader;
                    r.onload = function(r) {
                        var a = r.target;
                        if (!a) return n();
                        var o = a.result,
                            i = new Image;
                        i.onload = function(r) {
                            var a = r.currentTarget;
                            if (!a) return n();
                            var i = a.width,
                                l = a.height;
                            t({
                                localUrl: o,
                                width: i,
                                height: l,
                                name: e.name,
                                byte: e.size,
                                type: e.type
                            })
                        }, i.src = o
                    }, r.readAsDataURL(e)
                }))
            }

            function a(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "file",
                    n = new FormData;
                return n.append(t, e), n
            }
            n.d(t, "b", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            }))
        },
        1764: function(e, t, n) {
            "use strict";
            n.d(t, "d", (function() {
                return o
            })), n.d(t, "b", (function() {
                return i
            })), n.d(t, "a", (function() {
                return l
            })), n.d(t, "c", (function() {
                return u
            }));
            var r = n(10),
                a = n(140);

            function o(e, t) {
                return e.map((function(e) {
                    var n = t.find((function(t) {
                        return t.language === e
                    }));
                    return {
                        language: e,
                        firstName: (null == n ? void 0 : n.firstName) || "",
                        lastName: (null == n ? void 0 : n.lastName) || ""
                    }
                }))
            }

            function i(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyyLLdd",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "yyyy. LL. dd";
                if (!e) return "";
                var r = a.DateTime.fromFormat(e, t);
                return r.invalid ? e.replace(/[^0-9\-.]/g, "") : r.toFormat(n)
            }

            function l(e) {
                var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "yyyy. LL. dd",
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "yyyyLLdd";
                if (!e) return "";
                var r = a.DateTime.fromFormat(e, t);
                return r.invalid ? e.replace(/[^0-9\-.]/g, "") : r.toFormat(n)
            }

            function u(e, t, n) {
                var a = e.code,
                    o = e.message;
                if ("BLANK" === a) {
                    if ("name.lastName" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.name.nolast"),
                            onConfirm: t
                        }
                    };
                    if ("name.firstName" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.name.nofirst"),
                            onConfirm: t
                        }
                    };
                    if ("externalKey" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.extkey.req"),
                            onConfirm: t
                        }
                    };
                    if ("privateEmail" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.personalemail.none"),
                            onConfirm: t
                        }
                    };
                    if (o.endsWith("relation")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.alert.norelationContacts"),
                            onConfirm: t
                        }
                    };
                    if ("telephone" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.phone.none"),
                            onConfirm: t
                        }
                    };
                    if ("workPhone" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.extension.none"),
                            onConfirm: t
                        }
                    };
                    if ("levelId" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.level.none"),
                            onConfirm: t
                        }
                    };
                    if (o.endsWith("positionId")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.position.none"),
                            onConfirm: t
                        }
                    };
                    if ("employeeNumber" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.empno.none"),
                            onConfirm: t
                        }
                    };
                    if ("hiredDate" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.entrydate.none"),
                            onConfirm: t
                        }
                    }
                }
                if ("SIZE" === a) {
                    if ("name.lastName" === o || "name.firstName" === o) return function(e, r) {
                        return {
                            type: "alert",
                            title: t("mmbr.mmbrinfo.ertxt.name.limit", {
                                N: (null == n ? void 0 : n.name.firstName.length) + (null == n ? void 0 : n.name.lastName.length)
                            }),
                            onConfirm: r
                        }
                    };
                    if (o.startsWith("i18nNames") || o.startsWith("name.phonetic")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.alert.edit.name.tit"),
                            onConfirm: t
                        }
                    };
                    if ("aliasEmails" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.emailalias.limit"),
                            description: r.a.t("mmbr.modify.alert.emailalias.max.desc"),
                            onConfirm: t
                        }
                    }
                }
                if ("SPECIAL_CHAR" === a) {
                    if ("externalKey" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.extkey.spchar"),
                            onConfirm: t
                        }
                    };
                    if ("name.lastName" === o || "name.firstName" === o || o.startsWith("i18nNames")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.name.spchar"),
                            onConfirm: t
                        }
                    };
                    if ("nickName" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.nickname.spchar"),
                            onConfirm: t
                        }
                    }
                }
                if ("INVALID" === a) {
                    if (o.startsWith("name.phonetic")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.name.katakana"),
                            onConfirm: t
                        }
                    };
                    if (o.startsWith("organizations") || o.startsWith("aliasEmail")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.id.limit"),
                            onConfirm: t
                        }
                    };
                    if ("privateEmail" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("partner.partnerjoin.email.alert"),
                            onConfirm: t
                        }
                    };
                    if ("workPhone" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.bulk.file.ertxt.phonerule"),
                            onConfirm: t
                        }
                    };
                    if ("activationDate" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.activate.alert.tzerror_tit"),
                            description: r.a.t("mmbr.activate.alert.tzerror_desc"),
                            onConfirm: t
                        }
                    };
                    if (o.startsWith("custom") && o.includes("link")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.custom.invalidurl"),
                            onConfirm: t
                        }
                    }
                }
                if ("INVALID_PARAMETER" === a && "telephone" === o) return function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("mmbr.mmbrinfo.ertxt.mobile.spchar"),
                        onConfirm: t
                    }
                };
                if ("START_CHAR" === a) return function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("mmbr.mmbrinfo.ertxt.id.start"),
                        onConfirm: t
                    }
                };
                if ("LOWERCASE" === a) return function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("mmbr.mmbrinfo.ertxt.id.capital"),
                        onConfirm: t
                    }
                };
                if ("DOT" === a) return function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("mmbr.mmbrinfo.ertxt.id.dot"),
                        onConfirm: t
                    }
                };
                if ("DOMAIN" === a && o.startsWith("aliasEmail")) return function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("mmbr.mmbrinfo.aliasdeleted.tit"),
                        description: r.a.t("mmbr.mmbrinfo.aliasdeleted.desc"),
                        onConfirm: t
                    }
                };
                if ("DUPLICATED" === a) {
                    if ("externalKey" === o) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.mmbrinfo.ertxt.extkey.inuse"),
                            onConfirm: t
                        }
                    };
                    if (o.startsWith("organizations") || o.startsWith("aliasEmail")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("security.extmsg.account.ertxt.overlap"),
                            onConfirm: t
                        }
                    };
                    if (o.startsWith("aliasEmail")) return function(e, t) {
                        return {
                            type: "alert",
                            title: r.a.t("mmbr.alert.edit.email.duplicate.tit"),
                            onConfirm: t
                        }
                    }
                }
                return "DUPLICATED_IN" === a && "privateEmail" === o ? function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("mmbr.mmbrinfo.ertxt.personalemail.duplicate"),
                        onConfirm: t
                    }
                } : "ORG_SYNC" === a ? function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("mmbr.mmbrinfo.orgsyncfail"),
                        onConfirm: function() {
                            t(), window.location.reload()
                        }
                    }
                } : "NG_WORD" === a ? function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("mmbr.mmbrinfo.alert.name.line"),
                        onConfirm: t
                    }
                } : "DISABLED" === a || "NOT_FOUND" === a ? function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("default.error.msg"),
                        onConfirm: t
                    }
                } : function(e, t) {
                    return {
                        type: "alert",
                        title: r.a.t("default.error.msg"),
                        description: "code: ".concat(a, ", message: ").concat(o),
                        onConfirm: t
                    }
                }
            }
        },
        1774: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return c
            }));
            var r = n(0),
                a = n.n(r),
                o = n(12),
                i = n.n(o),
                l = ["options", "value", "onChange", "getLabel"];

            function u() {
                return (u = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function c(e) {
                var t = e.options,
                    n = e.value,
                    r = e.onChange,
                    o = e.getLabel,
                    i = function(e, t) {
                        if (null == e) return {};
                        var n, r, a = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var r in e)
                                if ({}.hasOwnProperty.call(e, r)) {
                                    if (-1 !== t.indexOf(r)) continue;
                                    n[r] = e[r]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (r = 0; r < o.length; r++) n = o[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                        }
                        return a
                    }(e, l);
                return a.a.createElement("select", u({}, i, {
                    value: o ? o(n) : n,
                    onChange: function(e) {
                        var n = e.currentTarget;
                        r(t[n.selectedIndex])
                    }
                }), t.map((function(e) {
                    return a.a.createElement("option", {
                        key: e
                    }, o ? o(e) : e)
                })))
            }
            c.propTypes = {
                options: i.a.arrayOf(i.a.string).isRequired,
                value: i.a.string.isRequired,
                onChange: i.a.func,
                getLabel: i.a.func
            };
            n(1932)
        },
        1950: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n(141);

            function o(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return i(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function() {
                var e = o(Object(r.useState)([]), 2),
                    t = e[0],
                    n = e[1];
                return Object(r.useEffect)((function() {
                    a.f.getUserFieldConfigs({
                        sendAudit: !1
                    }).then((function(e) {
                        n(e.data)
                    }))
                }), []), {
                    isRequired: function(e) {
                        var n = t.find((function(t) {
                            return t.userFieldType === e
                        }));
                        return !!(null == n ? void 0 : n.mandatory)
                    }
                }
            }
        },
        1963: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var r = n(0),
                a = n.n(r),
                o = n(12),
                i = n.n(o),
                l = n(139),
                u = n(215),
                c = n(44),
                m = n(37),
                s = n(1732);

            function f(e, t, n, r, a, o, i) {
                try {
                    var l = e[o](i),
                        u = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function d(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return b(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? b(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function b(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function p(e) {
                var t = e.src,
                    n = e.fileExist,
                    o = e.changable,
                    i = void 0 === o || o,
                    b = e.onChangeThumbFile,
                    p = e.onDeleteThumbFile,
                    y = e.maxFileByte,
                    v = e.maxFileByteLabel,
                    g = Object(l.a)().t,
                    h = Object(r.useRef)(null),
                    E = d(Object(r.useState)(!1), 2),
                    O = E[0],
                    N = E[1],
                    j = function() {
                        h.current.value = null, h.current.click()
                    },
                    C = function() {
                        var e, t = (e = regeneratorRuntime.mark((function e(t) {
                            var n, r, a, o, i;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        return n = t.currentTarget, r = n.files[0], e.next = 4, Object(s.b)(r);
                                    case 4:
                                        if (a = e.sent, o = a.byte, i = a.localUrl, y) {
                                            e.next = 8;
                                            break
                                        }
                                        return e.abrupt("return", b(r, i));
                                    case 8:
                                        o > y ? Object(c.c)({
                                            title: g("mmbr.dash.alert.cantupload.tit"),
                                            description: g("mmbr.dash.alert.cantupload.size", {
                                                maxFileSize: v || "".concat(y, "byte")
                                            }),
                                            onConfirm: c.c.close
                                        }) : b(r, i);
                                    case 9:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var o = e.apply(t, n);

                                function i(e) {
                                    f(o, r, a, i, l, "next", e)
                                }

                                function l(e) {
                                    f(o, r, a, i, l, "throw", e)
                                }
                                i(void 0)
                            }))
                        });
                        return function(e) {
                            return t.apply(this, arguments)
                        }
                    }();
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "thumb"
                }, a.a.createElement("span", {
                    className: "thmb_area"
                }, a.a.createElement("img", {
                    src: t,
                    alt: ""
                })), i && a.a.createElement(a.a.Fragment, null, a.a.createElement("span", {
                    className: "f_pic"
                }, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(m.a)((function() {
                        if (n) return N(!0);
                        j()
                    }))
                }, g("mmbr.device.status.registered"))), a.a.createElement("input", {
                    type: "file",
                    accept: "image/x-png, image/jpeg",
                    style: {
                        display: "none"
                    },
                    ref: h,
                    onChange: C
                }), O && a.a.createElement(u.a, {
                    className: "ly_context",
                    onBlur: function() {
                        return N(!1)
                    }
                }, a.a.createElement("ul", null, a.a.createElement("li", null, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(m.a)((function() {
                        j(), N(!1)
                    }))
                }, g("companyinfo.btn.change"))), a.a.createElement("li", null, a.a.createElement("a", {
                    href: "#",
                    onClick: Object(m.a)((function() {
                        p(), N(!1)
                    }))
                }, g("common.delete"))))))))
            }
            p.propTypes = {
                src: i.a.string,
                fileExist: i.a.bool.isRequired,
                changable: i.a.bool,
                onChangeThumbFile: i.a.func.isRequired,
                onDeleteThumbFile: i.a.func.isRequired,
                maxFileByte: i.a.number,
                maxFileByteLabel: i.a.string
            }
        },
        2e3: function(e, t, n) {
            "use strict";
            n.d(t, "h", (function() {
                return r
            })), n.d(t, "a", (function() {
                return a
            })), n.d(t, "b", (function() {
                return o
            })), n.d(t, "d", (function() {
                return i
            })), n.d(t, "c", (function() {
                return l
            })), n.d(t, "f", (function() {
                return u
            })), n.d(t, "e", (function() {
                return c
            })), n.d(t, "g", (function() {
                return m
            }));
            var r = 100,
                a = "#add-bulk-members",
                o = "#edit-bulk-members",
                i = "#download",
                l = "#detail/:id/:task?",
                u = "new",
                c = "#fields",
                m = 30
        },
        2024: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return b
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                l = n(12),
                u = n.n(l),
                c = n(139),
                m = n(15),
                s = n(1762);

            function f(e) {
                return function(e) {
                    if (Array.isArray(e)) return d(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return d(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function d(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function b(e) {
                var t = e.value,
                    n = e.isMessageId,
                    o = void 0 !== n && n,
                    l = e.onChange,
                    u = e.onClickDelete,
                    d = e.invalid,
                    b = e.onBlur,
                    p = Object(c.a)().t,
                    y = Object(m.e)().data,
                    v = y.tenantDomainList,
                    g = y.isMultiDomain,
                    h = y.domain,
                    E = Object(r.useMemo)((function() {
                        return t ? t.split("@") : ["", ""]
                    }), [t]),
                    O = Object(r.useMemo)((function() {
                        return f(new Set(v.map((function(e) {
                            return e.domain
                        }))))
                    }), [v]),
                    N = Object(r.useMemo)((function() {
                        return g && !O.includes(E[1])
                    }), [g, O, E]);
                return Object(r.useEffect)((function() {
                    g || l("".concat(E[0], "@").concat(h))
                }), [g, h]), a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: i()("item", {
                        custom_type: o,
                        readonly: o
                    })
                }, a.a.createElement("input", {
                    type: "text",
                    className: i()("lw_input", "email_id", {
                        invalid: !!d
                    }),
                    placeholder: p("mmbr.search.detail.lbl.emailalias"),
                    value: E[0],
                    maxLength: 40,
                    onChange: function(e) {
                        var t = e.currentTarget;
                        l("".concat(t.value.replace("@", "").trim(), "@").concat(E[1]))
                    },
                    disabled: o || N,
                    readOnly: o,
                    onBlur: b
                }), o ? a.a.createElement(a.a.Fragment, null, a.a.createElement("span", null, "@"), a.a.createElement("input", {
                    type: "text",
                    className: "lw_input email_domain",
                    placeholder: p("mmbr.mmbrinfo.personalemail.opn.input"),
                    value: E[1],
                    maxLength: 253,
                    disabled: !0,
                    readOnly: !0
                })) : a.a.createElement(a.a.Fragment, null, g ? a.a.createElement(a.a.Fragment, null, a.a.createElement("span", null, "@"), a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "select_member_email",
                    className: "lw_selectbox_label"
                }, E[1]), a.a.createElement("select", {
                    id: "select_member_email",
                    className: "lw_selectbox_source",
                    value: E[1],
                    onChange: function(e) {
                        var t = e.currentTarget;
                        l("".concat(E[0], "@").concat(t.value))
                    }
                }, O.map((function(e) {
                    return a.a.createElement("option", {
                        key: e
                    }, e)
                }))))) : a.a.createElement("strong", {
                    className: "domain"
                }, "@", h)), " ", !o && a.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: u
                }, "제거")), o && a.a.createElement("p", {
                    className: "msg_alert",
                    style: {
                        display: "block"
                    }
                }, a.a.createElement("strong", null, p("mmbr.mmbrinfo.alert.emailalias.limit"))), N && a.a.createElement("p", {
                    className: "msg_alert",
                    style: {
                        display: "block"
                    }
                }, a.a.createElement("strong", null, p("mmbr.modify.ertxt.aliasdeleted"))), d && a.a.createElement(s.a, {
                    message: d
                }))
            }
            b.propTypes = {
                value: u.a.string.isRequired,
                isMessageId: u.a.bool,
                onChange: u.a.func,
                onClickDelete: u.a.func,
                invalid: u.a.string,
                onBlur: u.a.func
            }, b.defaultProps = {
                invalid: null,
                onChange: function() {},
                onBlur: function() {}
            }
        },
        2025: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return p
            }));
            var r = n(0),
                a = n.n(r),
                o = n(12),
                i = n.n(o),
                l = n(139),
                u = n(15),
                c = n(1726),
                m = n(1764);

            function s(e) {
                return (s = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function f(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function d(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? f(Object(n), !0).forEach((function(t) {
                        b(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function b(e, t, n) {
                return (t = function(e) {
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
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function p(e) {
                var t = e.birthday,
                    n = e.onChangeBirthday,
                    o = Object(l.a)().t,
                    i = Object(u.e)().data.languageTimeZone.language,
                    s = Object(r.useMemo)((function() {
                        return t.content ? Object(m.b)(t.content) : ""
                    }), [t.content]),
                    f = function(e) {
                        return function() {
                            n(d(d({}, t), {}, {
                                calendarType: e
                            }))
                        }
                    };
                return a.a.createElement("div", {
                    className: "field minor"
                }, a.a.createElement("i", {
                    className: "hd"
                }, o("audit.log.admin.detail.mmbr.birthday")), a.a.createElement("div", {
                    className: "box fm_date"
                }, a.a.createElement(c.b, {
                    name: "birthday",
                    className: "lw_input",
                    placeholder: o("mmbr.mmbrinfo.plhd.birthdate"),
                    value: s,
                    containerClosestSelector: ".scroller",
                    onChange: function(e) {
                        var r = e.target,
                            a = Object(m.a)(r.value);
                        n(d(d({}, t), {}, {
                            content: a
                        }))
                    }
                }), !i.endsWith("_JP") && a.a.createElement("span", {
                    className: "fm_box"
                }, a.a.createElement("input", {
                    type: "radio",
                    id: "birth_solar",
                    name: "birth",
                    className: "lw_radio",
                    checked: "S" === t.calendarType,
                    onChange: f("S")
                }), a.a.createElement("label", {
                    htmlFor: "birth_solar"
                }, o("mmbr.mmbrinfo.bday.opn.solar")), a.a.createElement("input", {
                    type: "radio",
                    id: "birth_lunar",
                    name: "birth",
                    className: "lw_radio",
                    checked: "L" === t.calendarType,
                    onChange: f("L")
                }), a.a.createElement("label", {
                    htmlFor: "birth_lunar"
                }, o("mmbr.mmbrinfo.bday.opn.lunar")))))
            }
            p.propTypes = {
                birthday: i.a.object.isRequired,
                onChangeBirthday: i.a.func.isRequired
            }
        },
        2026: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return c
            })), n.d(t, "b", (function() {
                return m
            })), n.d(t, "c", (function() {
                return s
            })), n.d(t, "d", (function() {
                return f
            }));
            var r = n(10),
                a = n(144),
                o = n(1718);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return u(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function u(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            var c = function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        t = arguments.length > 1 ? arguments[1] : void 0;
                    if (!t) return {};
                    var n = {};
                    return Object.entries(e).forEach((function(e) {
                        var t = l(e, 2),
                            r = t[0],
                            o = t[1];
                        Array.isArray(o) || (o = [o]), n[r] = o.map((function(e) {
                            return {
                                value: e,
                                key: String(Object(a.a)())
                            }
                        }))
                    })), t.forEach((function(e) {
                        n[e.fieldName] && 0 !== n[e.fieldName].length || ("LINK" === e.fieldType ? n[e.fieldName] = [{
                            value: {
                                text: "",
                                link: ""
                            },
                            key: String(Object(a.a)())
                        }] : n[e.fieldName] = [{
                            value: "",
                            key: String(Object(a.a)())
                        }])
                    })), n
                },
                m = function(e, t) {
                    var n = {},
                        r = function(e) {
                            if ("object" === i(e)) {
                                var t = {
                                    text: e.text || null,
                                    link: e.link || null
                                };
                                return null === t.text && null === t.link ? null : t
                            }
                            return "" === String(e) ? null : e
                        };
                    return Object.entries(e).forEach((function(e) {
                        var a = l(e, 2),
                            o = a[0],
                            i = a[1],
                            u = t.find((function(e) {
                                return e.fieldName === o
                            }));
                        if (null == u ? void 0 : u.multiValued) {
                            var c = i.map((function(e) {
                                var t = e.value;
                                return r(t)
                            })).filter((function(e) {
                                return null !== e
                            }));
                            n[o] = c
                        } else n[o] = r(i[0].value)
                    })), n
                };

            function s(e, t) {
                var n = 0;
                return {
                    errorData: e.reduce((function(e, a) {
                        var i;
                        return null === (i = t[a.fieldName]) || void 0 === i || i.forEach((function(t) {
                            var i = null;
                            switch (a.fieldType) {
                                case "STRING":
                                    i = function(e) {
                                        var t = e.value,
                                            n = e.fieldInfo;
                                        return !n.mandatory || t && "" !== t.trim() ? null : r.a.t("mmbr.mmbrinfo.ertxt.custom.required", {
                                            displayName: n.displayName
                                        })
                                    }({
                                        value: t.value,
                                        fieldInfo: a
                                    });
                                    break;
                                case "INTEGER":
                                    i = function(e) {
                                        var t = e.value,
                                            n = e.fieldInfo;
                                        if (n.mandatory && ("" === t || null == t)) return r.a.t("mmbr.mmbrinfo.ertxt.custom.required", {
                                            displayName: n.displayName
                                        });
                                        if (t && !/^-?\d+$/.test(t.toString())) return r.a.t("mmbr.mmbrinfo.ertxt.custom.notanumber");
                                        var a = Number(t);
                                        return "" === t || !Number.isNaN(a) && Number.isInteger(a) ? a < -2147483648 || a > 2147483647 ? r.a.t("mmbr.mmbrinfo.ertxt.custom.range", {
                                            displayName: n.displayName
                                        }) : null : r.a.t("mmbr.mmbrinfo.ertxt.custom.notanumber")
                                    }({
                                        value: t.value,
                                        fieldInfo: a
                                    });
                                    break;
                                case "LINK":
                                    i = function(e) {
                                        var t, n = e.value,
                                            a = e.fieldInfo,
                                            i = !(null == n ? void 0 : n.text),
                                            l = !(null === (t = null == n ? void 0 : n.link) || void 0 === t ? void 0 : t.trim());
                                        return a.mandatory && l && i ? {
                                            link: r.a.t("mmbr.mmbrinfo.ertxt.custom.required", {
                                                displayName: a.displayName
                                            })
                                        } : !i && l ? {
                                            link: r.a.t("mmbr.mmbrinfo.ertxt.custom.nourl", {
                                                displayName: a.displayName
                                            })
                                        } : l || Object(o.a)(null == n ? void 0 : n.link) ? null : {
                                            link: r.a.t("mmbr.mmbrinfo.ertxt.custom.invalidurl")
                                        }
                                    }({
                                        value: t.value,
                                        fieldInfo: a
                                    });
                                    break;
                                case "DATE":
                                    i = function(e) {
                                        var t = e.value,
                                            n = e.fieldInfo;
                                        return n.mandatory && !t ? r.a.t("mmbr.mmbrinfo.ertxt.custom.required", {
                                            displayName: n.displayName
                                        }) : null
                                    }({
                                        value: t.value,
                                        fieldInfo: a
                                    })
                            }
                            var l = e[a.fieldName] || [];
                            l.push({
                                key: t.key,
                                value: i
                            }), e[a.fieldName] = l, i && n++
                        })), e
                    }), Object.fromEntries(Object.keys(t).map((function(e) {
                        return [e, []]
                    })))),
                    hasError: n > 0
                }
            }

            function f(e) {
                var t = function(e) {
                    return Object.entries(e).map((function(e) {
                        return l(e, 2)[1]
                    })).flat().filter((function(e) {
                        return e.value
                    })).sort((function(e, t) {
                        return parseInt(e.key, 10) - parseInt(t.key, 10)
                    }))
                }(e);
                if (0 === t.length) return "";
                var n = t[0].value;
                return "string" == typeof n ? n : n.link || r.a.t("mmbr.mmbrinfo.ertxt.custom.required")
            }
        },
        2027: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                l = n(139),
                u = n(1726),
                c = n(1762),
                m = n(1764);
            t.a = function(e) {
                var t = e.value,
                    n = e.required,
                    r = void 0 !== n && n,
                    o = e.disabled,
                    s = e.invalidMessage,
                    f = void 0 === s ? "" : s,
                    d = e.onChange,
                    b = e.onBlur,
                    p = Object(l.a)().t;
                return a.a.createElement("div", {
                    className: "field minor"
                }, a.a.createElement("i", {
                    className: "hd"
                }, r && a.a.createElement("em", {
                    className: "emp"
                }, p("mmbr.mmbrinfo.required")), p("mmbr.mmbrinfo.lbl.joindate")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement(u.b, {
                    type: "text",
                    name: "hiredDate",
                    className: i()("lw_input", {
                        invalid: !!f
                    }),
                    placeholder: p("mmbr.mmbrinfo.plhd.since"),
                    value: Object(m.b)(t),
                    containerClosestSelector: ".scroller",
                    onChange: function(e) {
                        var t = e.target;
                        d({
                            currentTarget: {
                                value: Object(m.a)(t.value || "")
                            }
                        })
                    },
                    onBlur: b,
                    disabled: o
                }), a.a.createElement(c.a, {
                    message: f
                })))
            }
        },
        2028: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(139),
                i = n(28),
                l = n(15),
                u = n(1774);
            t.a = function(e) {
                var t = e.value,
                    n = e.onChange,
                    c = Object(o.a)().t,
                    m = Object(l.e)().data,
                    s = m.languageTimeZone.language,
                    f = m.verticalCode,
                    d = Object(r.useMemo)((function() {
                        var e = [];
                        return e = "ko_KR" === s ? ["ko_KR", "en_US", "ja_JP", "zh_CN", "zh_TW"] : ["ja_JP", "en_US", "ko_KR", "zh_CN", "zh_TW"], f.isEdu && e.push("mn_MN"), e
                    }), [s]);
                return a.a.createElement("div", {
                    className: "field minor"
                }, a.a.createElement("i", {
                    className: "hd"
                }, c("mmbr.mmbrinfo.lbl.language")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "language_type",
                    className: "lw_selectbox_label"
                }, i.i.fromLocale(t)), a.a.createElement(u.a, {
                    id: "language_type",
                    className: "lw_selectbox_source",
                    options: d,
                    value: t,
                    getLabel: function(e) {
                        return i.i.fromLocale(e)
                    },
                    onChange: n
                }))))
            }
        },
        2029: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(139),
                i = n(141),
                l = n(15),
                u = n(25);

            function c(e) {
                return function(e) {
                    if (Array.isArray(e)) return f(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || s(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || s(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(e, t) {
                if (e) {
                    if ("string" == typeof e) return f(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                }
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function(e) {
                var t = e.value,
                    n = e.autoSet,
                    s = void 0 !== n && n,
                    f = e.disabled,
                    d = void 0 !== f && f,
                    b = e.required,
                    p = void 0 !== b && b,
                    y = e.domainId,
                    v = e.onChange,
                    g = Object(o.a)().t,
                    h = Object(l.e)().data.verticalCode,
                    E = m(Object(r.useState)([]), 2),
                    O = E[0],
                    N = E[1],
                    j = [{
                        id: 0,
                        name: g("mmbr.mmbrinfo.emptp.opn.none"),
                        i18nNames: [],
                        executive: !1
                    }].concat(c(O)),
                    C = function(e) {
                        var t, n = j.find((function(t) {
                            return t.id === e
                        }));
                        if (null == n ? void 0 : n.i18nNames.length) {
                            var r = null === (t = n.i18nNames.find((function(e) {
                                return e.language === u.a
                            }))) || void 0 === t ? void 0 : t.name;
                            if (r) return r
                        }
                        return (null == n ? void 0 : n.name) || g("mmbr.mmbrinfo.emptp.opn.none")
                    };
                return Object(r.useEffect)((function() {
                    i.f.getLevels(y).then((function(e) {
                        var n = e.data;
                        if (N(n), s && !t) {
                            var r = !h.isEdu && n.length ? n[n.length - 1].id : 0;
                            v(r)
                        }
                    }))
                }), []), O.length ? a.a.createElement("div", {
                    className: "field minor"
                }, a.a.createElement("i", {
                    className: "hd"
                }, p && a.a.createElement("em", {
                    className: "emp"
                }, g("mmbr.mmbrinfo.required")), g("mmbr.lbl.level")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "member_type",
                    className: "lw_selectbox_label"
                }, C(t)), a.a.createElement("select", {
                    id: "member_type",
                    className: "lw_selectbox_source",
                    value: t,
                    disabled: d,
                    onChange: function(e) {
                        var t = parseInt(e.currentTarget.value, 10),
                            n = j.find((function(e) {
                                return e.id === t
                            }));
                        v((null == n ? void 0 : n.id) || 0)
                    }
                }, j.map((function(e) {
                    var t = e.id;
                    return a.a.createElement("option", {
                        key: t,
                        value: t
                    }, C(t))
                })))))) : null
            }
        },
        2030: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return g
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                l = n(10),
                u = n(12),
                c = n.n(u),
                m = n(139),
                s = n(1774);

            function f(e) {
                return (f = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function d(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function b(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? d(Object(n), !0).forEach((function(t) {
                        p(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : d(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function p(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != f(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != f(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == f(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var y = ["NONE", "LINE", "FACEBOOK", "TWITTER", "CUSTOM"],
                v = function(e) {
                    switch (e) {
                        case "LINE":
                            return "LINE";
                        case "FACEBOOK":
                            return "Facebook";
                        case "TWITTER":
                            return "X";
                        case "CUSTOM":
                            return l.a.t("mmbr.mmbrinfo.personalemail.opn.input");
                        default:
                            return l.a.t("mmbr.mmbrinfo.emptp.opn.none")
                    }
                };

            function g(e) {
                var t = e.messenger,
                    n = e.onChangeMessenger,
                    r = Object(m.a)().t;
                return a.a.createElement("div", {
                    className: "field minor"
                }, a.a.createElement("i", {
                    className: "hd"
                }, r("mmbr.mmbrinfo.lbl.sns")), a.a.createElement("div", {
                    className: i()("box", "fm_sns", {
                        custom_type: "CUSTOM" === t.type
                    })
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "member_type",
                    className: "lw_selectbox_label"
                }, v(t.type)), a.a.createElement(s.a, {
                    id: "member_type",
                    className: "lw_selectbox_source",
                    options: y,
                    value: t.type,
                    getLabel: v,
                    onChange: function(e) {
                        n("NONE" === e ? {
                            type: "",
                            customType: "",
                            content: ""
                        } : b(b({}, t), {}, {
                            type: e
                        }))
                    }
                })), "CUSTOM" === t.type && a.a.createElement("input", {
                    type: "text",
                    className: "lw_input sns_name",
                    placeholder: r("mmbr.mmbrinfo.personalemail.opn.input"),
                    value: t.customType,
                    maxLength: 100,
                    onChange: function(e) {
                        var r = e.currentTarget.value;
                        n(b(b({}, t), {}, {
                            customType: r
                        }))
                    }
                }), t.type && a.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: r("common.id"),
                    value: t.content,
                    maxLength: 100,
                    onChange: function(e) {
                        var r = e.currentTarget.value;
                        n(b(b({}, t), {}, {
                            content: r
                        }))
                    }
                })))
            }
            g.propTypes = {
                messenger: c.a.object.isRequired,
                onChangeMessenger: c.a.func.isRequired
            }
        },
        2031: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                l = n(7),
                u = n.n(l),
                c = n(139),
                m = n(1971),
                s = n(142),
                f = n(25),
                d = n(37),
                b = n(1762);

            function p(e) {
                return function(e) {
                    if (Array.isArray(e)) return h(e)
                }(e) || E(e) || g(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                return O(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || g(e, t) || v()
            }

            function v() {
                throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }

            function g(e, t) {
                if (e) {
                    if ("string" == typeof e) return h(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
                }
            }

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function E(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }

            function O(e) {
                if (Array.isArray(e)) return e
            }
            var N = function(e, t) {
                var n, r = (O(n = e) || E(n) || g(n) || v()).slice(0),
                    a = {
                        KR: ["82", "886", "1", "81", "86"],
                        JP: ["81", "1", "86", "886", "82"],
                        CN: ["86", "81", "82", "886", "1"],
                        TW: ["886", "86", "81", "82", "1"]
                    } [t.split("_").pop()];
                return a ? a.reduce((function(e, t) {
                    var n = r.findIndex((function(e) {
                        return t === e.countryCode
                    }));
                    return n > -1 && e.push(r.splice(n, 1).shift()), e
                }), []).concat(r) : r
            };
            t.a = function(e) {
                var t = e.mobilePhone,
                    n = e.mobilePhoneCountryCode,
                    o = e.invalid,
                    l = void 0 === o ? "" : o,
                    v = e.required,
                    g = void 0 !== v && v,
                    h = e.onBlur,
                    E = void 0 === h ? u.a.noop : h,
                    O = e.onChangeMobilePhone,
                    j = e.onChangeMobilePhoneCountryCode,
                    C = Object(c.a)().t,
                    S = y(Object(r.useState)(!1), 2),
                    w = S[0],
                    x = S[1],
                    _ = Object(r.useRef)(null),
                    I = Object(r.useRef)("countryNameEng"),
                    A = Object(r.useRef)(m.defaultCountryList),
                    k = Object(r.useMemo)((function() {
                        return [].concat(p(m.defaultCountryList), p(m.otherCountryList)).find((function(e) {
                            return e.countryCodeView === n
                        }))
                    }), [n]),
                    T = function(e) {
                        return function() {
                            j(e), x(!1)
                        }
                    };
                return Object(r.useEffect)((function() {
                    f.a.endsWith("_KR") ? I.current = "countryNameKor" : f.a.endsWith("_JP") && (I.current = "countryNameJpn"), A.current = N(m.defaultCountryList, f.a), n || j(A.current[0].countryCodeView)
                }), [A.current]), Object(s.e)(_, (function() {
                    return x(!1)
                })), a.a.createElement("div", {
                    className: "field minor"
                }, a.a.createElement("i", {
                    className: "hd"
                }, g && a.a.createElement("em", {
                    className: "emp"
                }, C("mmbr.mmbrinfo.required")), C("mmbr.dash.lbl.mobile")), a.a.createElement("div", {
                    className: "box wrap_phone"
                }, a.a.createElement("div", {
                    className: i()("inp_phone", {
                        invalid: l
                    })
                }, a.a.createElement("span", {
                    className: "country"
                }, a.a.createElement("img", {
                    src: null == k ? void 0 : k.countryIconUrl,
                    alt: k && k[I.current] || ""
                })), a.a.createElement("button", {
                    type: "button",
                    className: "opt",
                    onClick: function() {
                        return x(!0)
                    }
                }), a.a.createElement("span", {
                    className: "code"
                }, n), a.a.createElement("input", {
                    type: "text",
                    className: "lw_input",
                    placeholder: C("mmbr.mmbrinfo.plhd.mobile"),
                    value: t,
                    maxLength: 100,
                    onChange: O,
                    onBlur: E
                })), a.a.createElement(b.a, {
                    message: l
                }), a.a.createElement("ul", {
                    className: "ly_codelist",
                    ref: _,
                    style: {
                        display: w ? "block" : "none"
                    }
                }, A.current && A.current.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.countryNameEng,
                        onClick: T(e.countryCodeView)
                    }, a.a.createElement("a", {
                        href: "#",
                        onClick: Object(d.a)()
                    }, a.a.createElement("img", {
                        src: e.countryIconUrl,
                        alt: e[I.current]
                    }), a.a.createElement("span", null, e[I.current]), a.a.createElement("span", null, e.countryCodeView)))
                })), a.a.createElement("li", {
                    className: "line"
                }), A.current && m.otherCountryList.map((function(e) {
                    return a.a.createElement("li", {
                        key: e.countryNameEng,
                        onClick: T(e.countryCodeView)
                    }, a.a.createElement("a", {
                        href: "#",
                        onClick: Object(d.a)()
                    }, a.a.createElement("img", {
                        src: e.countryIconUrl,
                        alt: e[I.current]
                    }), a.a.createElement("span", null, e[I.current]), a.a.createElement("span", null, e.countryCodeView)))
                })))))
            }
        },
        2032: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                l = n(7),
                u = n.n(l),
                c = n(139),
                m = n(1762);

            function s(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return f(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function(e) {
                var t = e.value,
                    n = e.invalid,
                    o = void 0 === n ? "" : n,
                    l = e.readOnly,
                    f = void 0 !== l && l,
                    d = e.required,
                    b = void 0 !== d && d,
                    p = e.onBlur,
                    y = void 0 === p ? u.a.noop : p,
                    v = e.onChange,
                    g = Object(c.a)().t,
                    h = s(Object(r.useMemo)((function() {
                        return t ? t.split("@") : ["", ""]
                    }), [t]), 2),
                    E = h[0],
                    O = h[1];
                return a.a.createElement("div", {
                    className: "field minor"
                }, a.a.createElement("i", {
                    className: "hd"
                }, b && a.a.createElement("em", {
                    className: "emp"
                }, g("mmbr.mmbrinfo.required")), g("mmbr.mmbrinfo.lbl.personalemail")), a.a.createElement("div", {
                    className: "box fm_email custom_type"
                }, a.a.createElement("input", {
                    type: "text",
                    className: i()("lw_input", "email_id", {
                        invalid: o
                    }),
                    placeholder: g("mmbr.mmbrinfo.lbl.personalemail"),
                    value: E,
                    maxLength: 64,
                    readOnly: f,
                    disabled: f,
                    onBlur: y,
                    onChange: function(e) {
                        var t = e.currentTarget.value.trim().replace("@", "");
                        v(t || O ? "".concat(t, "@").concat(O) : "")
                    }
                }), a.a.createElement("span", null, "@"), a.a.createElement("input", {
                    type: "text",
                    className: i()("lw_input", "email_domain", {
                        invalid: o
                    }),
                    placeholder: g("mmbr.mmbrinfo.personalemail.opn.input"),
                    value: O,
                    maxLength: 253,
                    readOnly: f,
                    disabled: f,
                    onBlur: y,
                    onChange: function(e) {
                        var t = e.currentTarget.value.trim().replace("@", "");
                        v(t || E ? "".concat(E, "@").concat(t) : "")
                    }
                }), a.a.createElement(m.a, {
                    message: o
                })))
            }
        },
        2033: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(139),
                i = n(141),
                l = n(15),
                u = n(25);

            function c(e) {
                return function(e) {
                    if (Array.isArray(e)) return f(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || s(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function m(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || s(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function s(e, t) {
                if (e) {
                    if ("string" == typeof e) return f(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
                }
            }

            function f(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            t.a = function(e) {
                var t = e.value,
                    n = void 0 === t ? 0 : t,
                    s = e.disabled,
                    f = void 0 !== s && s,
                    d = e.onChange,
                    b = Object(o.a)().t,
                    p = Object(l.e)().data.verticalCode,
                    y = m(Object(r.useState)([]), 2),
                    v = y[0],
                    g = y[1],
                    h = 0 === n,
                    E = [].concat(c(p.isEdu ? [] : [{
                        id: 0,
                        name: b("mmbr.mmbrinfo.emptp.opn.none"),
                        i18nNames: []
                    }]), c(v)),
                    O = function(e) {
                        var t, n = p.isEdu ? b("ple.emptp.student") : b("mmbr.mmbrinfo.emptp.opn.none"),
                            r = E.find((function(t) {
                                return t.id === e
                            }));
                        if (null == r ? void 0 : r.i18nNames.length) {
                            var a = null === (t = r.i18nNames.find((function(e) {
                                return e.language === u.a
                            }))) || void 0 === t ? void 0 : t.name;
                            if (a) return a
                        }
                        return (null == r ? void 0 : r.name) || n
                    };
                return Object(r.useEffect)((function() {
                    i.f.getUserTypes().then((function(e) {
                        var t = e.data;
                        g(t), h && p.isEdu && t.length && d(t[0].id)
                    }))
                }), []), v.length ? a.a.createElement("div", {
                    className: "field minor"
                }, a.a.createElement("i", {
                    className: "hd"
                }, b("mmbr.search.detail.lbl.emptp")), a.a.createElement("div", {
                    className: "box"
                }, a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "member_type",
                    className: "lw_selectbox_label"
                }, O(n)), a.a.createElement("select", {
                    id: "member_type",
                    className: "lw_selectbox_source",
                    value: n,
                    disabled: f,
                    onChange: function(e) {
                        var t = parseInt(e.currentTarget.value, 10),
                            n = E.find((function(e) {
                                return e.id === t
                            }));
                        d((null == n ? void 0 : n.id) || 0)
                    }
                }, E.map((function(e) {
                    var t = e.id;
                    return a.a.createElement("option", {
                        key: t,
                        value: t
                    }, O(t))
                })))))) : null
            }
        },
        2061: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return E
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                l = n(12),
                u = n.n(l),
                c = n(139),
                m = n(28),
                s = n(25),
                f = n(1933),
                d = n(1967);

            function b(e) {
                return (b = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function p(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != b(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != b(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == b(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            var y = n(1764),
                v = n(1696);

            function g(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return h(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function h(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function E(e) {
                var t, n, o, l = e.name,
                    u = e.onChangeName,
                    b = e.i18nNames,
                    h = e.onChangeI18nNames,
                    E = e.invalidBind,
                    O = e.Invalid,
                    N = Object(c.a)().t,
                    j = E.value,
                    C = (t = g(Object(v.d)([], {
                        method: "get",
                        url: "/admin/company/info?sendAudit=false",
                        caching: !0
                    }), 1), n = g(t[0], 1)[0], {
                        domainLanguage: Object(r.useMemo)((function() {
                            return null == n ? void 0 : n.languageTimeZoneDTO.language
                        }), [n]),
                        usedLanguages: Object(r.useMemo)((function() {
                            if (!n) return [];
                            var e = n.multiLanguageDTO,
                                t = e.useI18nLanguages,
                                r = e.languages;
                            return t ? r : []
                        }), [n])
                    }),
                    S = C.usedLanguages,
                    w = C.domainLanguage,
                    x = function() {
                        var e;
                        return p(e = {}, m.h.ko_KR, "이름"), p(e, m.h.ja_JP, "名(日本語)"), p(e, m.h.en_US, "First"), p(e, m.h.zh_CN, "名(简体中文)"), p(e, m.h.zh_TW, "名(繁體中文)"), p(e, m.h.mn_MN, "Mongolian"), e
                    }(),
                    _ = (p(o = {}, m.h.ko_KR, "성"), p(o, m.h.ja_JP, "姓(日本語)"), p(o, m.h.en_US, "Last"), p(o, m.h.zh_CN, "姓(简体中文)"), p(o, m.h.zh_TW, "姓(繁體中文)"), p(o, m.h.mn_MN, "Mongolian"), o),
                    I = Object(r.useMemo)((function() {
                        return s.a === m.h.en_US
                    }), [s.a]),
                    A = function(e) {
                        return b.find((function(t) {
                            return t.language === e
                        }))
                    },
                    k = function(e, t) {
                        return function(n) {
                            var r = n.currentTarget.value,
                                a = Object(y.d)(S, b);
                            a.find((function(t) {
                                return t.language === e
                            }))[t] = r, h(a)
                        }
                    },
                    T = function() {
                        return l.lastName + l.firstName
                    };
                return a.a.createElement("div", {
                    className: "infor"
                }, a.a.createElement("p", {
                    className: "txt"
                }, a.a.createElement("span", null, a.a.createElement("em", {
                    className: "emp"
                }, N("cal_admin_resource_mandatory")), I ? a.a.createElement(a.a.Fragment, null, N("mmbr.mmbrinfo.lbl.firstname"), "/", N("mmbr.mmbrinfo.lbl.lastname")) : a.a.createElement(a.a.Fragment, null, N("mmbr.mmbrinfo.lbl.lastname"), "/", N("mmbr.mmbrinfo.lbl.firstname")))), a.a.createElement("div", {
                    className: i()("name_box", {
                        reverse: I
                    })
                }, a.a.createElement("input", {
                    type: "text",
                    className: i()("lw_input", {
                        invalid: j[f.b.LAST_NAME] || j[f.b.FIRST_NAME]
                    }),
                    placeholder: N("mmbr.mmbrinfo.lbl.lastname"),
                    value: l.lastName,
                    maxLength: 80,
                    onChange: u.lastName,
                    onBlur: E.custom(f.b.LAST_NAME, d.h, T)
                }), a.a.createElement("input", {
                    type: "text",
                    className: i()("lw_input", {
                        invalid: j[f.b.FIRST_NAME] || j[f.b.LAST_NAME]
                    }),
                    placeholder: N("mmbr.mmbrinfo.lbl.firstname"),
                    value: l.firstName,
                    maxLength: 80,
                    onChange: u.firstName,
                    onBlur: E.custom(f.b.FIRST_NAME, d.h, T)
                })), a.a.createElement(O, {
                    message: j[f.b.LAST_NAME] || j[f.b.FIRST_NAME]
                }), "ja_JP" === w && "ja_JP" === s.a && a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "name_box minor"
                }, a.a.createElement("input", {
                    type: "text",
                    className: i()("lw_input", {
                        invalid: j[f.b.PHONETIC_LAST_NAME]
                    }),
                    placeholder: "姓(フリガナ)",
                    value: l.phoneticLastName,
                    maxLength: 100,
                    onChange: u.phoneticLastName,
                    onBlur: E.validate(f.b.PHONETIC_LAST_NAME, d.l)
                }), a.a.createElement("input", {
                    type: "text",
                    className: i()("lw_input", {
                        invalid: j[f.b.PHONETIC_FIRST_NAME]
                    }),
                    placeholder: "名(フリガナ)",
                    value: l.phoneticFirstName,
                    maxLength: 100,
                    onChange: u.phoneticFirstName,
                    onBlur: E.validate(f.b.PHONETIC_FIRST_NAME, d.l)
                })), a.a.createElement(O, {
                    message: j[f.b.PHONETIC_LAST_NAME] || j[f.b.PHONETIC_FIRST_NAME]
                })), !!S.length && a.a.createElement("p", {
                    className: "txt minor"
                }, a.a.createElement("span", null, N("companyinfo.lbl.multilanguage"))), S.map((function(e, t) {
                    var n, o, l = "i18nNames[".concat(t, "].lastName"),
                        u = "i18nNames[".concat(t, "].firstName");
                    return a.a.createElement(r.Fragment, {
                        key: e
                    }, a.a.createElement("div", {
                        className: i()("name_box", "minor", {
                            reverse: I
                        })
                    }, a.a.createElement("input", {
                        type: "text",
                        className: i()("lw_input", {
                            invalid: j[l]
                        }),
                        placeholder: _[e],
                        value: (null === (n = A(e)) || void 0 === n ? void 0 : n.lastName) || "",
                        maxLength: 100,
                        onChange: k(e, "lastName"),
                        onBlur: E.validate(l, d.e)
                    }), a.a.createElement("input", {
                        type: "text",
                        className: i()("lw_input", {
                            invalid: j[u]
                        }),
                        placeholder: x[e],
                        value: (null === (o = A(e)) || void 0 === o ? void 0 : o.firstName) || "",
                        maxLength: 100,
                        onChange: k(e, "firstName"),
                        onBlur: E.validate(u, d.e)
                    })), a.a.createElement(O, {
                        message: j[l] || j[u]
                    }))
                })))
            }
            E.propTypes = {
                name: u.a.object.isRequired,
                onChangeName: u.a.object.isRequired,
                i18nNames: u.a.array.isRequired,
                onChangeI18nNames: u.a.func.isRequired,
                invalidBind: u.a.object,
                Invalid: u.a.func
            }, E.defaultProps = {
                invalidBind: {
                    value: {},
                    validate: function() {},
                    custom: function() {},
                    clear: function() {}
                },
                Invalid: function() {
                    return null
                }
            }
        },
        2062: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                i = n(139),
                l = n(44),
                u = n(15),
                c = n(12),
                m = n.n(c),
                s = n(45),
                f = n(1696),
                d = n(146),
                b = n(47);

            function p(e) {
                var t = e.name,
                    n = e.i18nName,
                    r = e.nickName,
                    o = e.executive,
                    i = e.levelName,
                    l = e.orgUnitName,
                    u = e.organizationName,
                    c = e.accountId,
                    m = e.selected,
                    s = void 0 !== m && m,
                    f = e.onClick,
                    d = e.onMouseMove;
                return a.a.createElement("li", {
                    className: "has_txt",
                    style: s ? {
                        background: "rgba(0, 0, 0, 0.04)"
                    } : {},
                    onMouseDown: f,
                    onMouseMove: d
                }, a.a.createElement("div", {
                    className: "infor"
                }, a.a.createElement("div", {
                    className: "name_box"
                }, a.a.createElement("strong", {
                    className: "name"
                }, t), n && a.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, n), r && a.a.createElement("span", {
                    className: "nick"
                }, "[", r, "]")), a.a.createElement("div", {
                    className: "txt"
                }, i && a.a.createElement("strong", {
                    className: "position"
                }, o ? a.a.createElement("em", null, i) : a.a.createElement(a.a.Fragment, null, i), " "), l && a.a.createElement("span", {
                    className: "team"
                }, l), u && a.a.createElement("span", {
                    className: "corp"
                }, u), c && a.a.createElement("span", {
                    className: "email"
                }, c))))
            }

            function y(e) {
                return (y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            p.propTypes = {
                name: m.a.string.isRequired,
                i18nName: m.a.string,
                nickName: m.a.string,
                executive: m.a.bool,
                levelName: m.a.string,
                orgUnitName: m.a.string,
                organizationName: m.a.string,
                accountId: m.a.string,
                selected: m.a.bool,
                onClick: m.a.func,
                onMouseMove: m.a.func
            };
            var v = ["value", "onChange", "onChangeUser", "searchOnlyDomain", "domainIds", "showLeft"];

            function g() {
                return (g = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = arguments[t];
                        for (var r in n)({}).hasOwnProperty.call(n, r) && (e[r] = n[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function h(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function E(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? h(Object(n), !0).forEach((function(t) {
                        O(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function O(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != y(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != y(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == y(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return j(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? j(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function j(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function C(e) {
                var t = e.value,
                    n = e.onChange,
                    l = e.onChangeUser,
                    u = e.searchOnlyDomain,
                    c = void 0 === u || u,
                    m = e.domainIds,
                    y = e.showLeft,
                    h = function(e, t) {
                        if (null == e) return {};
                        var n, r, a = function(e, t) {
                            if (null == e) return {};
                            var n = {};
                            for (var r in e)
                                if ({}.hasOwnProperty.call(e, r)) {
                                    if (-1 !== t.indexOf(r)) continue;
                                    n[r] = e[r]
                                } return n
                        }(e, t);
                        if (Object.getOwnPropertySymbols) {
                            var o = Object.getOwnPropertySymbols(e);
                            for (r = 0; r < o.length; r++) n = o[r], -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (a[n] = e[n])
                        }
                        return a
                    }(e, v),
                    O = Object(i.a)().t,
                    j = N(Object(f.d)([t], {
                        method: "post",
                        url: "/contact/adminapi/v1/search",
                        data: E({
                            excludeAdditionalUser: !0,
                            keyword: t,
                            kinds: ["DOMAIN_USER"],
                            excludeStatues: ["RESIGN", "AWAITING"],
                            searchOnlyDomain: c,
                            domainIds: m
                        }, b.a),
                        default: {
                            results: []
                        },
                        allowEmptyDeps: !1,
                        caching: !0
                    }), 1),
                    C = N(j[0], 1)[0],
                    S = N(Object(r.useState)(!1), 2),
                    w = S[0],
                    x = S[1],
                    _ = function(e) {
                        x(!1), l(e)
                    },
                    I = function(e) {
                        return function() {
                            _(e)
                        }
                    },
                    A = Object(r.useMemo)((function() {
                        return w && C.results.length > 0
                    }), [w, C.results]),
                    k = N(Object(r.useState)(0), 2),
                    T = k[0],
                    P = k[1],
                    L = N(function(e) {
                        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
                            n = Object(r.useRef)(),
                            a = Object(r.useRef)();
                        return Object(r.useEffect)((function() {
                            var t = function(t) {
                                var r, o;
                                s.isIE && e && (n.current || a.current) && (null !== (r = n.current) && void 0 !== r && r.contains(t.target) || null !== (o = a.current) && void 0 !== o && o.contains(t.target) || e())
                            };
                            return document.body.addEventListener("mousedown", t),
                                function() {
                                    document.body.removeEventListener("mousedown", t)
                                }
                        }), t), [n, a]
                    }((function() {
                        x(!1)
                    })), 2),
                    M = L[0],
                    R = L[1];
                Object(r.useLayoutEffect)((function() {
                    A && (P(0), Object(d.a)(R.current, 0))
                }), [A]);
                var D = function(e) {
                    return function() {
                        P(e)
                    }
                };
                return a.a.createElement(a.a.Fragment, null, a.a.createElement(o.j, g({
                    placeholder: O("mmbr.pgtit"),
                    ref: M,
                    value: t,
                    onChange: n,
                    onFocus: function() {
                        return x(!0)
                    },
                    onBlur: function() {
                        s.isIE && document.activeElement === R.current || x(!1)
                    },
                    onKeyDown: function(e) {
                        if (0 !== C.results.length) {
                            var t = R.current;
                            if (38 === e.keyCode) {
                                e.preventDefault();
                                var n = Math.max(T - 1, 0);
                                return P(n), void Object(d.a)(t, n)
                            }
                            if (40 === e.keyCode) {
                                e.preventDefault();
                                var r = Math.min(T + 1, C.results.length - 1);
                                return P(r), void Object(d.a)(t, r)
                            }
                            13 !== e.keyCode || _(C.results[T])
                        }
                    }
                }, h), y && a.a.createElement("ul", {
                    className: "member_list",
                    style: {
                        display: A ? "block" : "none"
                    },
                    ref: R,
                    tabIndex: s.isIE ? -1 : void 0
                }, C.results.map((function(e, t) {
                    return a.a.createElement(p, g({
                        key: e.id
                    }, e, {
                        selected: T === t,
                        onClick: I(e),
                        onMouseMove: D(t)
                    }))
                })))), !y && a.a.createElement("ul", {
                    className: "member_list",
                    style: {
                        display: A ? "block" : "none"
                    },
                    ref: R,
                    tabIndex: s.isIE ? -1 : void 0
                }, C.results.map((function(e, t) {
                    return a.a.createElement(p, g({
                        key: e.id
                    }, e, {
                        selected: T === t,
                        onClick: I(e),
                        onMouseMove: D(t)
                    }))
                }))))
            }

            function S(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return w(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? w(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function w(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }
            C.propTypes = {
                value: m.a.string.isRequired,
                onChange: m.a.func.isRequired,
                onChangeUser: m.a.func.isRequired,
                domainIds: m.a.arrayOf(m.a.string),
                searchOnlyDomain: m.a.bool,
                showLeft: m.a.bool
            };
            t.a = function(e) {
                var t = e.relation,
                    n = e.relations,
                    c = void 0 === n ? [] : n,
                    m = e.myInfo,
                    s = e.onChangeRelation,
                    f = e.onClickDelete,
                    d = Object(i.a)().t,
                    b = Object(u.e)().data,
                    p = b.verticalCode,
                    y = b.tenantDomainList,
                    v = p.isEdu && ["parent", "child"].includes(t.relation),
                    g = S(Object(r.useState)(v ? t.relation : "custom"), 2),
                    h = g[0],
                    E = g[1],
                    O = y.map((function(e) {
                        return e.domainId
                    }));
                return a.a.createElement(a.a.Fragment, null, a.a.createElement("div", {
                    className: "item"
                }, p.isEdu && a.a.createElement(o.p, {
                    options: [{
                        id: "parent",
                        label: d("mmbr.mmbrinfo.relation.opn.parent")
                    }, {
                        id: "child",
                        label: d("mmbr.mmbrinfo.relation.opn.child")
                    }, {
                        id: "custom",
                        label: d("mmbr.mmbrinfo.relation.opn.custom")
                    }],
                    selectedId: h,
                    onSelect: function(e) {
                        E(e.id), s(Object.assign(Object.assign({}, t), {
                            relation: "custom" === e.id ? "" : e.id
                        }))
                    },
                    style: {
                        width: "120px"
                    }
                }), (!p.isEdu || "custom" === h) && a.a.createElement(o.j, {
                    type: "text",
                    placeholder: d("mmbr.mmbrinfo.emergcontact.plhd"),
                    value: t.relation,
                    maxLength: 50,
                    onChange: function(e) {
                        var n = e.currentTarget;
                        s(Object.assign(Object.assign({}, t), {
                            relation: n.value
                        }))
                    },
                    style: {
                        width: "140px"
                    }
                }), a.a.createElement(C, {
                    value: t.name,
                    onChange: function(e) {
                        var n = e.currentTarget;
                        s(Object.assign(Object.assign({}, t), {
                            name: n.value
                        }))
                    },
                    onChangeUser: function(e) {
                        var n = e.id,
                            r = e.name,
                            a = e.domainId;
                        try {
                            if ((null == m ? void 0 : m.domainId) === String(a) && (null == m ? void 0 : m.userId) === String(n)) throw Object(l.c)((function(e, t) {
                                return {
                                    type: "alert",
                                    title: d("mmbr.relation.alert.self"),
                                    onConfirm: t
                                }
                            })), new Error(d("mmbr.relation.alert.self"));
                            if (c.some((function(e) {
                                    return (!e.domainId || e.domainId === a) && e.userId === n
                                }))) throw Object(l.c)((function(e, t) {
                                return {
                                    title: d("mmbr.add.emergcontactexist"),
                                    onConfirm: t
                                }
                            })), new Error(d("mmbr.add.emergcontactexist"));
                            s(Object.assign(Object.assign({}, t), {
                                userId: n,
                                name: r,
                                domainId: a
                            }))
                        } catch (e) {
                            s(Object.assign(Object.assign({}, t), {
                                name: ""
                            }))
                        }
                    },
                    searchOnlyDomain: !1,
                    domainIds: O,
                    showLeft: p.isEdu && "custom" !== h
                }), a.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: f
                }, d("common.delete"))))
            }
        },
        2064: function(e, t, n) {
            "use strict";
            var r = n(0),
                a = n.n(r),
                o = n(214),
                i = n(21),
                l = n.n(i),
                u = n(139),
                c = n(144),
                m = n(1726),
                s = n(1764),
                f = function(e) {
                    var t = e.value,
                        n = e.error,
                        r = e.onChange,
                        i = e.onBlur,
                        l = Object(u.a)().t;
                    return a.a.createElement(a.a.Fragment, null, a.a.createElement(o.j, {
                        type: "text",
                        status: (null == n ? void 0 : n.text) ? "invalid" : "none",
                        value: t.text,
                        placeholder: l("mmbr.mmbrinfo.plhd.custom.linktext"),
                        onChange: function(e) {
                            r(Object.assign(Object.assign({}, t), {
                                text: e.target.value
                            }))
                        },
                        maxLength: 100,
                        onBlur: i,
                        message: null == n ? void 0 : n.text
                    }), a.a.createElement(o.j, {
                        type: "text",
                        status: (null == n ? void 0 : n.link) ? "invalid" : "none",
                        value: t.link,
                        placeholder: l("mmbr.mmbrinfo.plhd.custom.url"),
                        onChange: function(e) {
                            r(Object.assign(Object.assign({}, t), {
                                link: e.target.value
                            }))
                        },
                        maxLength: 300,
                        onBlur: i,
                        message: null == n ? void 0 : n.link
                    }))
                };

            function d(e) {
                return (d = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function b(e) {
                return function(e) {
                    if (Array.isArray(e)) return p(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return p(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
                    }
                }(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function p(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function y(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != d(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != d(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == d(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }
            t.a = function(e) {
                var t = e.customInfo,
                    n = e.data,
                    r = e.onChange,
                    i = e.errorData,
                    d = e.onBlurInput,
                    p = Object(u.a)().t,
                    v = function() {
                        d(n)
                    };
                return n ? a.a.createElement(a.a.Fragment, null, t.map((function(e) {
                    var t, u = e.fieldType,
                        g = e.fieldName,
                        h = e.mandatory,
                        E = e.displayName,
                        O = e.withOptions,
                        N = e.multiValued,
                        j = e.options,
                        C = n[g];
                    C && 0 !== C.length || (C = "LINK" === u ? [{
                        value: {
                            text: "",
                            link: ""
                        },
                        key: String(Object(c.a)())
                    }] : [{
                        value: "",
                        key: String(Object(c.a)())
                    }]), Array.isArray(C) || (C = [C]);
                    var S = [{
                        id: "",
                        label: p("service.message.label.notChecked")
                    }].concat(null !== (t = null == j ? void 0 : j.map((function(e) {
                        return {
                            id: e.optionName,
                            label: e.displayName
                        }
                    }))) && void 0 !== t ? t : []);
                    return a.a.createElement("div", {
                        className: "field minor",
                        key: g
                    }, a.a.createElement("i", {
                        className: "hd"
                    }, h && a.a.createElement("em", {
                        className: "emp"
                    }, p("mmbr.mmbrinfo.required")), E), a.a.createElement("div", {
                        className: "box custom_item_cover"
                    }, C.map((function(e, t) {
                        var h, E, j = null === (E = null === (h = i[g]) || void 0 === h ? void 0 : h.find((function(t) {
                                return t.key === e.key
                            }))) || void 0 === E ? void 0 : E.value,
                            w = function(t) {
                                var a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    o = C.map((function(n) {
                                        return n.key === e.key ? {
                                            key: e.key,
                                            value: t
                                        } : n
                                    })),
                                    i = Object.assign(Object.assign({}, n), y({}, g, o));
                                r(i), a && d(i)
                            };
                        return a.a.createElement("div", {
                            className: "item_cover",
                            key: "".concat(g, "-").concat(e.key)
                        }, "STRING" === u && !O && a.a.createElement(o.j, {
                            type: "text",
                            status: j ? "invalid" : "none",
                            placeholder: p("mmbr.mmbrinfo.plhd.custom.text"),
                            value: e.value,
                            onChange: function(e) {
                                return w(e.target.value)
                            },
                            maxLength: 100,
                            onBlur: v,
                            message: j
                        }), "STRING" === u && O && a.a.createElement(o.p, {
                            options: S,
                            selectedId: e.value,
                            onSelect: function(e) {
                                w(e.id)
                            },
                            style: {
                                width: "266px"
                            }
                        }), "INTEGER" === u && a.a.createElement(o.j, {
                            type: "text",
                            status: j ? "invalid" : "none",
                            placeholder: p("mmbr.mmbrinfo.plhd.custom.number"),
                            value: e.value,
                            onChange: function(e) {
                                return w(e.target.value)
                            },
                            maxLength: 100,
                            onBlur: v,
                            message: j
                        }), "LINK" === u && a.a.createElement(f, {
                            value: e.value,
                            onChange: w,
                            onBlur: v,
                            error: j
                        }), "DATE" === u && a.a.createElement("div", {
                            className: "lwds_tf_cover"
                        }, a.a.createElement(m.b, {
                            className: l()("lwds_input", {
                                invalid: j
                            }),
                            value: Object(s.b)(e.value, "yyyy-MM-dd", void 0),
                            onChange: function(e) {
                                var t = e.target,
                                    n = Object(s.a)(t.value || "", void 0, "yyyy-MM-dd");
                                w(n, !0)
                            },
                            placeholder: p("mmbr.mmbrinfo.plhd.custom.date")
                        }), j && a.a.createElement("p", {
                            className: "msg"
                        }, j)), N && C.length > 1 && a.a.createElement("button", {
                            type: "button",
                            className: "btn_remove_option",
                            onClick: function() {
                                var t = n[g].filter((function(t) {
                                    return t.key !== e.key
                                }));
                                r(Object.assign(Object.assign({}, n), y({}, g, t)))
                            }
                        }, a.a.createElement("i", {
                            className: "blind"
                        }, p("common.delete"))), N && t === C.length - 1 && C.length < 10 && a.a.createElement("button", {
                            type: "button",
                            className: "btn_add_option",
                            onClick: function() {
                                var e;
                                e = "LINK" === u ? {
                                    text: "",
                                    link: ""
                                } : O ? S[0].id : "";
                                var t = [].concat(b(C), [{
                                    value: e,
                                    key: String(Object(c.a)())
                                }]);
                                r(Object.assign(Object.assign({}, n), y({}, g, t)))
                            }
                        }, a.a.createElement("i", {
                            className: "blind"
                        }, p("common.add"))))
                    }))))
                }))) : null
            }
        },
        2065: function(e, t, n) {
            "use strict";
            n.d(t, "a", (function() {
                return S
            }));
            var r = n(0),
                a = n.n(r),
                o = n(21),
                i = n.n(o),
                l = n(12),
                u = n.n(l),
                c = n(139),
                m = n(1696),
                s = n(1703),
                f = n(44),
                d = n(144),
                b = n(25);

            function p(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return y(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function y(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function v(e) {
                var t = e.value,
                    n = e.autoSet,
                    o = e.disabled,
                    i = e.onChange,
                    l = e.onLoad,
                    u = e.domainId,
                    s = Object(c.a)().t,
                    f = p(Object(m.d)([], {
                        method: "get",
                        url: "/contact/adminapi/v1/positions?sendAudit=false",
                        params: {
                            domainId: u
                        }
                    }), 1),
                    d = p(f[0], 1)[0],
                    y = Object(r.useMemo)((function() {
                        var e = [{
                            id: 0,
                            name: s("mmbr.mmbrinfo.emptp.opn.none")
                        }];
                        return d ? e.concat(d) : e
                    }), [d]),
                    v = function(e) {
                        var t, n = y.find((function(t) {
                            return t.id === e
                        }));
                        if (null != n && null !== (t = n.i18nNames) && void 0 !== t && t.length) {
                            var r, a = null === (r = n.i18nNames.find((function(e) {
                                return b.a === e.language
                            }))) || void 0 === r ? void 0 : r.name;
                            if (a) return a
                        }
                        return (null == n ? void 0 : n.name) || s("mmbr.mmbrinfo.emptp.opn.none")
                    },
                    g = Object(r.useMemo)((function() {
                        return v(t)
                    }), [t, y]);
                return Object(r.useEffect)((function() {
                    if (n && d && !t) {
                        var e, r = null == d || null === (e = d.slice(-1)) || void 0 === e ? void 0 : e.pop();
                        i((null == r ? void 0 : r.id) || 0, v(null == r ? void 0 : r.name) || "")
                    }
                    l && l(d)
                }), [d]), (null == d ? void 0 : d.length) > 0 && a.a.createElement("div", {
                    className: "lw_selectbox"
                }, a.a.createElement("label", {
                    htmlFor: "member_type",
                    className: "lw_selectbox_label"
                }, g), a.a.createElement("select", {
                    id: "member_type",
                    className: "lw_selectbox_source",
                    value: t,
                    disabled: o,
                    onChange: function(e) {
                        var t = e.currentTarget.value,
                            n = y.find((function(e) {
                                return e.id === parseInt(t, 10)
                            }));
                        i((null == n ? void 0 : n.id) || 0, (null == n ? void 0 : n.name) || "")
                    }
                }, y.map((function(e) {
                    var t = e.id;
                    return a.a.createElement("option", {
                        key: t,
                        value: t
                    }, v(t))
                }))))
            }

            function g(e) {
                return (g = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function h(e, t, n, r, a, o, i) {
                try {
                    var l = e[o](i),
                        u = l.value
                } catch (e) {
                    return void n(e)
                }
                l.done ? t(u) : Promise.resolve(u).then(r, a)
            }

            function E(e, t) {
                var n = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(e);
                    t && (r = r.filter((function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function O(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = null != arguments[t] ? arguments[t] : {};
                    t % 2 ? E(Object(n), !0).forEach((function(t) {
                        N(e, t, n[t])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : E(Object(n)).forEach((function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                    }))
                }
                return e
            }

            function N(e, t, n) {
                return (t = function(e) {
                    var t = function(e, t) {
                        if ("object" != g(e) || !e) return e;
                        var n = e[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var r = n.call(e, t || "default");
                            if ("object" != g(r)) return r;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == g(t) ? t : t + ""
                }(t)) in e ? Object.defineProperty(e, t, {
                    value: n,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = n, e
            }

            function j(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var r, a, o, i, l = [],
                            u = !0,
                            c = !1;
                        try {
                            if (o = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                u = !1
                            } else
                                for (; !(u = (r = o.call(n)).done) && (l.push(r.value), l.length !== t); u = !0);
                        } catch (e) {
                            c = !0, a = e
                        } finally {
                            try {
                                if (!u && null != n.return && (i = n.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw a
                            }
                        }
                        return l
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return C(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? C(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function C(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                return r
            }

            function S(e) {
                var t = e.domainId,
                    n = e.orgUnit,
                    o = e.disabled,
                    l = e.onChangeOrgUnit,
                    u = e.onChangeRepresent,
                    b = e.onClickDelete,
                    p = e.useChangeOrg,
                    y = e.orgUnitList,
                    g = e.autoSetPosition,
                    E = Object(c.a)().t,
                    N = Object(d.b)(),
                    C = Object(m.c)(),
                    S = j(Object(r.useState)(0), 2),
                    w = S[0],
                    x = S[1],
                    _ = Object(r.useRef)(n.manager),
                    I = function() {
                        var e, r = (e = regeneratorRuntime.mark((function e(r) {
                            var a, o, i;
                            return regeneratorRuntime.wrap((function(e) {
                                for (;;) switch (e.prev = e.next) {
                                    case 0:
                                        if (a = r.currentTarget, !(o = a.checked) || _.current) {
                                            e.next = 10;
                                            break
                                        }
                                        return e.next = 5, C({
                                            method: "get",
                                            url: "/contact/adminapi/v1/orgunits/".concat(n.id, "/manager/existence"),
                                            params: {
                                                domainId: t
                                            }
                                        });
                                    case 5:
                                        if (!e.sent.data.existence) {
                                            e.next = 10;
                                            break
                                        }
                                        return e.next = 10, Object(f.c)((function(e, t) {
                                            return {
                                                title: E("mmbr.alert.changeorgleader"),
                                                onConfirm: t
                                            }
                                        }));
                                    case 10:
                                        i = O(O({}, n), {}, {
                                            manager: o
                                        }), l(i);
                                    case 12:
                                    case "end":
                                        return e.stop()
                                }
                            }), e)
                        })), function() {
                            var t = this,
                                n = arguments;
                            return new Promise((function(r, a) {
                                var o = e.apply(t, n);

                                function i(e) {
                                    h(o, r, a, i, l, "next", e)
                                }

                                function l(e) {
                                    h(o, r, a, i, l, "throw", e)
                                }
                                i(void 0)
                            }))
                        });
                        return function(e) {
                            return r.apply(this, arguments)
                        }
                    }(),
                    A = Object(s.f)((function(e) {
                        return a.a.createElement(a.a.Fragment, null, a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: A.close
                        }, E("common.cancel")), a.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            disabled: !e.hasSelected,
                            onClick: function() {
                                return t = e.selectedItems[0], l(O(O({}, t), {}, {
                                    manager: !1,
                                    represent: n.represent
                                })), void A.close();
                                var t
                            }
                        }, E("common.confirm")))
                    }), {
                        disabledIds: y ? y.map((function(e) {
                            return e.id
                        })) : [n.id]
                    });
                return a.a.createElement("div", {
                    className: i()("item", {
                        only_team: !w
                    })
                }, a.a.createElement("div", {
                    className: "team"
                }, a.a.createElement("input", {
                    type: "radio",
                    className: "chk_item",
                    name: "chk_team_".concat(t),
                    id: "chk_team_".concat(N),
                    checked: n.represent,
                    onClick: u,
                    readOnly: !0
                }), a.a.createElement("label", {
                    htmlFor: "chk_team_".concat(N)
                })), a.a.createElement("span", {
                    className: "fmbox"
                }, a.a.createElement("span", {
                    onClick: p ? function() {
                        A.open()
                    } : void 0
                }, n.name)), a.a.createElement(v, {
                    value: n.positionId,
                    autoSet: g,
                    disabled: o,
                    onChange: function(e, t) {
                        var r = O(O({}, n), {}, {
                            positionId: e,
                            positionName: t
                        });
                        l(r)
                    },
                    onLoad: function(e) {
                        x(!(null == e || !e.length))
                    },
                    domainId: t
                }), " ", a.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    disabled: o,
                    onClick: b
                }, E("mmbr.common.label.remove")), a.a.createElement("p", {
                    className: "chk_leader"
                }, a.a.createElement("input", {
                    type: "checkbox",
                    className: "lw_checkbox",
                    id: "chk_leader_".concat(N),
                    name: "chk_leader",
                    checked: !!n.manager,
                    disabled: o,
                    onChange: I
                }), a.a.createElement("label", {
                    htmlFor: "chk_leader_".concat(N)
                }, E("mmbr.mmbrinfo.opn.head"))))
            }
            v.propTypes = {
                value: u.a.number,
                autoSet: u.a.bool,
                disabled: u.a.bool,
                onChange: u.a.func.isRequired,
                onLoad: u.a.func,
                domainId: u.a.number
            }, v.defaultProps = {
                value: 0,
                autoSet: !1,
                disabled: !1
            }, S.propTypes = {
                domainId: u.a.oneOfType([u.a.number, u.a.string]).isRequired,
                orgUnit: u.a.object.isRequired,
                disabled: u.a.bool,
                onChangeOrgUnit: u.a.func.isRequired,
                onChangeRepresent: u.a.func.isRequired,
                onClickDelete: u.a.func.isRequired,
                useChangeOrg: u.a.bool,
                orgUnitList: u.a.array,
                autoSetPosition: u.a.bool
            }, S.defaultProps = {
                disabled: !1,
                useChangeOrg: !1
            }
        }
    }
]);
//# sourceMappingURL=25.a3873a75d18d1f0852a8.js.map