(window.webpackJsonp = window.webpackJsonp || []).push([
    [1239], {
        1953: function(e, n, t) {
            "use strict";

            function a(e) {
                return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function r(e, n) {
                if (!(e instanceof n)) throw new TypeError("Cannot call a class as a function")
            }

            function i(e, n) {
                return (i = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, n) {
                    return e.__proto__ = n, e
                })(e, n)
            }

            function o(e) {
                var n = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var t, a = l(e);
                    if (n) {
                        var r = l(this).constructor;
                        t = Reflect.construct(a, arguments, r)
                    } else t = a.apply(this, arguments);
                    return u(this, t)
                }
            }

            function u(e, n) {
                if (n && ("object" == a(n) || "function" == typeof n)) return n;
                if (void 0 !== n) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function l(e) {
                return (l = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }
            t.d(n, "a", (function() {
                return c
            }));
            var c = function(e) {
                ! function(e, n) {
                    if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function");
                    e.prototype = Object.create(n && n.prototype, {
                        constructor: {
                            value: e,
                            writable: !0,
                            configurable: !0
                        }
                    }), Object.defineProperty(e, "prototype", {
                        writable: !1
                    }), n && i(e, n)
                }(t, e);
                var n = o(t);

                function t() {
                    return r(this, t), n.apply(this, arguments)
                }
                return t
            }(t(2044).a)
        },
        2045: function(e, n, t) {
            "use strict";
            t.d(n, "d", (function() {
                return r
            })), t.d(n, "c", (function() {
                return i
            })), t.d(n, "b", (function() {
                return o
            })), t.d(n, "a", (function() {
                return u
            }));
            var a = t(10),
                r = [{
                    name: "사장",
                    i18nNames: [{
                        language: "en_US",
                        name: "President"
                    }, {
                        language: "ja_JP",
                        name: "社長"
                    }, {
                        language: "ko_KR",
                        name: "사장"
                    }, {
                        language: "zh_CN",
                        name: "社长"
                    }, {
                        language: "zh_TW",
                        name: "社長"
                    }],
                    key: "default-item-1"
                }, {
                    name: "이사",
                    i18nNames: [{
                        language: "en_US",
                        name: "Director"
                    }, {
                        language: "ja_JP",
                        name: "取締役"
                    }, {
                        language: "ko_KR",
                        name: "이사"
                    }, {
                        language: "zh_CN",
                        name: "理事"
                    }, {
                        language: "zh_TW",
                        name: "理事"
                    }],
                    key: "default-item-2"
                }, {
                    name: "부장",
                    i18nNames: [{
                        language: "en_US",
                        name: "Department Manager"
                    }, {
                        language: "ja_JP",
                        name: "部長"
                    }, {
                        language: "ko_KR",
                        name: "부장"
                    }, {
                        language: "zh_CN",
                        name: "部长"
                    }, {
                        language: "zh_TW",
                        name: "部長"
                    }],
                    key: "default-item-3"
                }, {
                    name: "과장",
                    i18nNames: [{
                        language: "en_US",
                        name: "Section Manager"
                    }, {
                        language: "ja_JP",
                        name: "課長"
                    }, {
                        language: "ko_KR",
                        name: "과장"
                    }, {
                        language: "zh_CN",
                        name: "科长"
                    }, {
                        language: "zh_TW",
                        name: "科長"
                    }],
                    key: "default-item-4"
                }, {
                    name: "대리",
                    i18nNames: [{
                        language: "en_US",
                        name: "Assistant Manager"
                    }, {
                        language: "ja_JP",
                        name: "係長"
                    }, {
                        language: "ko_KR",
                        name: "대리"
                    }, {
                        language: "zh_CN",
                        name: "代理"
                    }, {
                        language: "zh_TW",
                        name: "代理"
                    }],
                    key: "default-item-5"
                }, {
                    name: "사원",
                    i18nNames: [{
                        language: "en_US",
                        name: "Staff"
                    }, {
                        language: "ja_JP",
                        name: "社員"
                    }, {
                        language: "ko_KR",
                        name: "사원"
                    }, {
                        language: "zh_CN",
                        name: "职员"
                    }, {
                        language: "zh_TW",
                        name: "職員"
                    }],
                    key: "default-item-6"
                }],
                i = [{
                    executive: !0,
                    name: "임원",
                    i18nNames: [{
                        language: "en_US",
                        name: "Executive"
                    }, {
                        language: "ja_JP",
                        name: "役員"
                    }, {
                        language: "ko_KR",
                        name: "임원"
                    }, {
                        language: "zh_CN",
                        name: "高级管理人员"
                    }, {
                        language: "zh_TW",
                        name: "高級管理人員"
                    }],
                    key: "default-item-1"
                }, {
                    executive: !1,
                    name: "관리직",
                    i18nNames: [{
                        language: "en_US",
                        name: "Management"
                    }, {
                        language: "ja_JP",
                        name: "管理職"
                    }, {
                        language: "ko_KR",
                        name: "관리직"
                    }, {
                        language: "zh_CN",
                        name: "管理职"
                    }, {
                        language: "zh_TW",
                        name: "管理職"
                    }],
                    key: "default-item-2"
                }, {
                    executive: !1,
                    name: "일반직",
                    i18nNames: [{
                        language: "en_US",
                        name: "Regular Staff"
                    }, {
                        language: "ja_JP",
                        name: "一般社員"
                    }, {
                        language: "ko_KR",
                        name: "일반직"
                    }, {
                        language: "zh_CN",
                        name: "普通职员"
                    }, {
                        language: "zh_TW",
                        name: "普通職員"
                    }],
                    key: "default-item-3"
                }, {
                    executive: !1,
                    name: "아르바이트",
                    i18nNames: [{
                        language: "en_US",
                        name: "Part-time Employee"
                    }, {
                        language: "ja_JP",
                        name: "アルバイト・パート"
                    }, {
                        language: "ko_KR",
                        name: "아르바이트"
                    }, {
                        language: "zh_CN",
                        name: "兼职"
                    }, {
                        language: "zh_TW",
                        name: "兼職"
                    }],
                    key: "default-item-4"
                }],
                o = [{
                    name: "정규직",
                    i18nNames: [{
                        language: "en_US",
                        name: "Permanent Employee"
                    }, {
                        language: "ja_JP",
                        name: "社員"
                    }, {
                        language: "ko_KR",
                        name: "정규직"
                    }, {
                        language: "zh_CN",
                        name: "正式员工"
                    }, {
                        language: "zh_TW",
                        name: "正式員工"
                    }],
                    key: "default-item-1"
                }, {
                    name: "계약직",
                    i18nNames: [{
                        language: "en_US",
                        name: "Contract Employee"
                    }, {
                        language: "ja_JP",
                        name: "アルバイト"
                    }, {
                        language: "ko_KR",
                        name: "계약직"
                    }, {
                        language: "zh_CN",
                        name: "合同员工"
                    }, {
                        language: "zh_TW",
                        name: "合同員工"
                    }],
                    key: "default-item-2"
                }],
                u = [{
                    name: a.a.t("ple.emptp.student"),
                    i18nNames: [{
                        language: "en_US",
                        name: "Student"
                    }, {
                        language: "ja_JP",
                        name: "学生"
                    }, {
                        language: "ko_KR",
                        name: "학생"
                    }, {
                        language: "zh_CN",
                        name: "学生"
                    }, {
                        language: "zh_TW",
                        name: "學生"
                    }],
                    key: "default-item-1",
                    code: {
                        value: "stu"
                    }
                }, {
                    name: a.a.t("ple.emptp.parent"),
                    i18nNames: [{
                        language: "en_US",
                        name: "Parent"
                    }, {
                        language: "ja_JP",
                        name: "保護者"
                    }, {
                        language: "ko_KR",
                        name: "학부모"
                    }, {
                        language: "zh_CN",
                        name: "家长"
                    }, {
                        language: "zh_TW",
                        name: "父母"
                    }],
                    key: "default-item-2",
                    code: {
                        value: "par"
                    }
                }, {
                    name: a.a.t("ple.emptp.teacher"),
                    i18nNames: [{
                        language: "en_US",
                        name: "Teacher"
                    }, {
                        language: "ja_JP",
                        name: "教師"
                    }, {
                        language: "ko_KR",
                        name: "선생님"
                    }, {
                        language: "zh_CN",
                        name: "老师"
                    }, {
                        language: "zh_TW",
                        name: "老師"
                    }],
                    key: "default-item-3",
                    code: {
                        value: "emp"
                    }
                }, {
                    name: a.a.t("ple.emptp.staff"),
                    i18nNames: [{
                        language: "en_US",
                        name: "Faculty/Staff"
                    }, {
                        language: "ja_JP",
                        name: "職員"
                    }, {
                        language: "ko_KR",
                        name: "직원"
                    }, {
                        language: "zh_CN",
                        name: "职工"
                    }, {
                        language: "zh_TW",
                        name: "職員"
                    }],
                    key: "default-item-4",
                    code: {
                        value: "tea"
                    }
                }]
        },
        2046: function(e, n, t) {
            "use strict";
            var a = t(0),
                r = t.n(a),
                i = t(1691);
            n.a = [{
                label: r.a.createElement(i.a, null, (function(e) {
                    return e("ple.position.tabtit")
                })),
                labelKey: "ple.position.tabtit",
                link: "/member/job/positions"
            }, {
                label: r.a.createElement(i.a, null, (function(e) {
                    return e("ple.level.tabtit")
                })),
                labelKey: "ple.level.tabtit",
                link: "/member/job/levels"
            }, {
                label: r.a.createElement(i.a, null, (function(e) {
                    return e("ple.emptp.tabtit")
                })),
                labelKey: "ple.emptp.tabtit",
                link: "/member/job/user-types"
            }]
        },
        2063: function(e, n, t) {
            "use strict";
            t.d(n, "c", (function() {
                return i
            })), t.d(n, "b", (function() {
                return o
            })), t.d(n, "a", (function() {
                return u
            }));
            var a = t(1953),
                r = function(e) {
                    return /[\x22\x25\x27\x2A\x3A-\x3F\x5C\x5E\x60\x7C\x7E\x80-\xFF]/.test(e)
                };

            function i(e) {
                return new Promise((function(n, t) {
                    var i = e.map((function(e) {
                            return e.name
                        })),
                        o = e.map((function(e) {
                            return e.i18nNames.map((function(e) {
                                return e.name
                            }))
                        }));
                    e.forEach((function(e, n) {
                        var u = e.id,
                            l = e.name,
                            c = e.i18nNames;
                        !e.modified && u || (l || t(new a.a({
                            type: "BLANK",
                            index: n
                        })), l.length > 100 && t(new a.a({
                            type: "SIZE",
                            index: n
                        })), r(l) && t(new a.a({
                            type: "SPECIAL_CHAR",
                            index: n
                        })), function(e, n) {
                            return i.some((function(t, a) {
                                return n !== a && e === t
                            }))
                        }(l, n) && t(new a.a({
                            type: "DUPLICATED",
                            index: n
                        }))), c.forEach((function(e) {
                            var i = e.name,
                                u = e.language,
                                l = e.modified;
                            i && l && (i.length > 100 && t(new a.a({
                                type: "SIZE",
                                index: n,
                                language: u
                            })), r(i) && t(new a.a({
                                type: "SPECIAL_CHAR",
                                index: n,
                                language: u
                            })), function(e, n) {
                                return o.some((function(t, a) {
                                    return n !== a && t.includes(e)
                                }))
                            }(i, n) && t(new a.a({
                                type: "DUPLICATED",
                                index: n,
                                language: u
                            })))
                        }))
                    })), n()
                }))
            }

            function o(e, n, t) {
                return e.map((function(e) {
                    var a, r;
                    return Object.assign(Object.assign({}, e), {
                        name: null !== (r = null === (a = e.i18nNames.find((function(e) {
                            return e.language === n
                        }))) || void 0 === a ? void 0 : a.name) && void 0 !== r ? r : e.name,
                        i18nNames: t.map((function(n) {
                            var t, a;
                            return {
                                language: n,
                                name: null !== (a = null === (t = e.i18nNames.find((function(e) {
                                    return e.language === n
                                }))) || void 0 === t ? void 0 : t.name) && void 0 !== a ? a : ""
                            }
                        }))
                    })
                }))
            }

            function u(e, n) {
                return n.map((function(n) {
                    var t, a;
                    return {
                        language: n,
                        name: null !== (a = null === (t = e.i18nNames.find((function(e) {
                            return e.language === n
                        }))) || void 0 === t ? void 0 : t.name) && void 0 !== a ? a : ""
                    }
                }))
            }
        },
        2635: function(e, n, t) {
            "use strict";
            t.r(n);
            var a = t(0),
                r = t.n(a),
                i = t(139),
                o = t(1692),
                u = t(141),
                l = t(1699),
                c = t(1959),
                m = t(2096),
                s = function(e) {
                    var n = e.index,
                        t = e.data,
                        a = e.languages,
                        o = e.placeholders,
                        u = e.isEditable,
                        l = e.onChange,
                        c = e.onDelete,
                        s = Object(i.a)().t;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "lw_td idx",
                        title: s("ple.lbl.order")
                    }, n + 1), r.a.createElement(m.b, {
                        data: {
                            value: t.name,
                            modified: t.modified,
                            error: t.error
                        },
                        isEditable: u,
                        onChange: function(e) {
                            var n = e.value,
                                a = e.modified;
                            l(Object.assign(Object.assign({}, t), {
                                name: n,
                                modified: a
                            }))
                        },
                        placeholder: null == o ? void 0 : o[0],
                        title: null == o ? void 0 : o[0]
                    }), r.a.createElement(m.a, {
                        data: t.i18nNames,
                        isEditable: u,
                        onChange: function(e) {
                            l(Object.assign(Object.assign({}, t), {
                                i18nNames: e
                            }))
                        },
                        languages: a
                    }), u && r.a.createElement("div", {
                        className: "lw_td manage"
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return c(t)
                        },
                        disabled: !1 === t.deletable
                    }, s("mmbr.selected.delete"))))
                },
                f = t(2043),
                g = t(44),
                p = t(1702),
                d = t(1714),
                b = t(15),
                v = t(175),
                y = t(1693),
                h = t(147),
                _ = t(1698),
                x = t(1730),
                j = t(1953),
                k = t(2045),
                N = t(2063),
                O = t(2046),
                w = function(e) {
                    var n = e.onUse,
                        t = e.isUsable;
                    return r.a.createElement(c.b, {
                        title: r.a.createElement(o.a, {
                            i18nKey: "ple.position.emptytxt.header"
                        }),
                        linkMessage: r.a.createElement(o.a, {
                            i18nKey: "ple.position.emptytxt.btn"
                        }),
                        onUse: n,
                        isUsable: t
                    })
                },
                E = t(10),
                S = t(145),
                C = {
                    BLANK: Object(S.b)("ple.ertxt.positionrequired"),
                    DUPLICATED: Object(S.b)("ple.ertxt.positionoverlap"),
                    SPECIAL_CHAR: Object(S.b)("ple.ertxt.emptpspchar"),
                    SIZE: Object(S.b)("ple.ertxt.positionmaxinput100")
                },
                P = function(e) {
                    switch (e) {
                        case "NOT_FOUND":
                            return {
                                title: E.a.t("ple.alert.deletedposition"), description: E.a.t("ple.alert.refresh")
                            };
                        case "DISABLED":
                            return {
                                title: E.a.t("ple.alert.noposition1"), description: E.a.t("ple.alert.noposition2")
                            };
                        case "SIZE":
                            return {
                                title: E.a.t("ple.alert.max.position")
                            }
                    }
                    return {
                        title: E.a.t("common.exception.tit"),
                        description: E.a.t("common.exception.desc")
                    }
                },
                R = function(e) {
                    return e.map((function(e) {
                        return {
                            id: e.id,
                            name: e.name,
                            i18nNames: e.i18nNames.filter((function(e) {
                                return e.name
                            }))
                        }
                    }))
                };

            function T(e) {
                return (T = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function z(e) {
                return function(e) {
                    if (Array.isArray(e)) return K(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || I(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function U(e, n, t) {
                return (n = function(e) {
                    var n = function(e, n) {
                        if ("object" != T(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var a = t.call(e, n || "default");
                            if ("object" != T(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == T(n) ? n : n + ""
                }(n)) in e ? Object.defineProperty(e, n, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[n] = t, e
            }

            function A(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, i, o, u = [],
                            l = !0,
                            c = !1;
                        try {
                            if (i = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = i.call(t)).done) && (u.push(a.value), u.length !== n); l = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (o = t.return(), Object(o) !== o)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return u
                    }
                }(e, n) || I(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, n) {
                if (e) {
                    if ("string" == typeof e) return K(e, n);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? K(e, n) : void 0
                }
            }

            function K(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var J = function(e, n, t, a) {
                    return new(t || (t = Promise))((function(r, i) {
                        function o(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function u(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                i(e)
                            }
                        }

                        function l(e) {
                            var n;
                            e.done ? r(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
                                e(n)
                            }))).then(o, u)
                        }
                        l((a = a.apply(e, n || [])).next())
                    }))
                },
                W = function() {
                    var e, n = Object(i.a)().t,
                        t = Object(x.b)(),
                        m = t.blockedFunctions,
                        E = t.isBlocked,
                        S = Object(b.e)().data,
                        T = S.languageTimeZone.language,
                        I = S.domainSyncConfig.jobSync,
                        K = S.multiLanguage,
                        W = A(Object(a.useState)(), 2),
                        L = W[0],
                        D = W[1],
                        M = A(Object(p.a)(L), 3),
                        B = M[0],
                        F = M[1],
                        Z = M[2],
                        q = !(!B.added && !B.removed),
                        H = Object(a.useRef)(),
                        V = A(Object(a.useState)(!1), 2),
                        G = V[0],
                        Y = V[1],
                        $ = Object(a.useMemo)((function() {
                            var e = K.languages;
                            return K.useI18nLanguages ? e : []
                        }), [K]),
                        Q = Object(a.useMemo)((function() {
                            return {
                                icon: "",
                                name: "",
                                i18nNames: $.map((function(e) {
                                    return {
                                        language: e,
                                        name: ""
                                    }
                                }))
                            }
                        }), [$]),
                        X = [{
                            name: n("ple.position.tabtit"),
                            className: "title"
                        }, {
                            name: n("ple.lbl.i18n"),
                            className: "title_lang",
                            isBlind: !K.useI18nLanguages
                        }],
                        ee = function() {
                            return J(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, t, a, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, u.f.getPositions({
                                                sendAudit: !0
                                            });
                                        case 2:
                                            if (n = e.sent, t = n.data, !E("position.deletehasmember")) {
                                                e.next = 10;
                                                break
                                            }
                                            return e.next = 7, u.f.countUsersByPosition();
                                        case 7:
                                            e.t0 = e.sent.data.results.reduce((function(e, n) {
                                                var t = n.positionId,
                                                    a = n.userCount;
                                                return Object.assign(Object.assign({}, e), U({}, t, a))
                                            }), {}), e.next = 11;
                                            break;
                                        case 10:
                                            e.t0 = new Array(t.length).fill(0);
                                        case 11:
                                            a = e.t0, r = t.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    i18nNames: Object(N.a)(e, $),
                                                    deletable: !E("position.deletehasmember") || !a[e.id]
                                                })
                                            })), D(r), F();
                                        case 15:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    Object(a.useEffect)((function() {
                        m && ee()
                    }), [m]);
                    return r.a.createElement(y.c, {
                        breadcrumbs: [{
                            label: n("gnb.mmbr")
                        }],
                        banners: [].concat(z(I ? [l.b.ORGUNIT_SYNC_STRICT] : []), z(E("position.deletehasmember") ? [l.b.WORKPLACE_APPOINTMENT] : []))
                    }, r.a.createElement(d.b, null, r.a.createElement(y.b, {
                        className: "member",
                        title: n("ple.pgtit"),
                        guide: "/adm-mbretype-qm",
                        tabs: O.a,
                        titleTask: !I && (G ? r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                return J(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (!q) {
                                                    e.next = 3;
                                                    break
                                                }
                                                return e.next = 3, Object(_.a)();
                                            case 3:
                                                D(Z), Y(!1);
                                            case 5:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e)
                                })))
                            }
                        }, n("common.cancel")), r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn_point",
                            onClick: function() {
                                return J(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, a, r, i, o, l, c, m;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (L) {
                                                    e.next = 2;
                                                    break
                                                }
                                                return e.abrupt("return");
                                            case 2:
                                                if (e.prev = 2, v.a.show(), 0 !== L.length) {
                                                    e.next = 12;
                                                    break
                                                }
                                                return e.next = 7, u.f.deletePositions();
                                            case 7:
                                                return e.next = 9, Object(h.a)(600);
                                            case 9:
                                                H.current = void 0, e.next = 22;
                                                break;
                                            case 12:
                                                return D((function(e) {
                                                    return e && Object(f.b)(e)
                                                })), e.next = 15, Object(N.c)(L);
                                            case 15:
                                                return e.next = 17, Object(f.a)(L, null != Z ? Z : [], (function(e) {
                                                    return u.f.countPositions(e)
                                                }), (function(e, t) {
                                                    return J(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                                        return regeneratorRuntime.wrap((function(a) {
                                                            for (;;) switch (a.prev = a.next) {
                                                                case 0:
                                                                    return a.next = 2, Object(g.c)((function(a, r) {
                                                                        return {
                                                                            title: n("ple.ertxt.positioninuse1", {
                                                                                names: e,
                                                                                n: t,
                                                                                interpolation: {
                                                                                    escapeValue: !1
                                                                                }
                                                                            }),
                                                                            description: n("ple.ertxt.positioninuse2"),
                                                                            onCancel: r,
                                                                            onConfirm: a
                                                                        }
                                                                    }));
                                                                case 2:
                                                                case "end":
                                                                    return a.stop()
                                                            }
                                                        }), a)
                                                    })))
                                                }));
                                            case 17:
                                                return e.next = 19, u.f.setPositions(R(L));
                                            case 19:
                                                return e.next = 21, Object(h.a)(600);
                                            case 21:
                                                L.some((function(e) {
                                                    return !e.id
                                                })) ? ee() : D((function(e) {
                                                    return e && Object(f.c)(e)
                                                }));
                                            case 22:
                                                Y(!1), F(), e.next = 37;
                                                break;
                                            case 26:
                                                if (e.prev = 26, e.t0 = e.catch(2), !(e.t0 instanceof j.a)) {
                                                    e.next = 35;
                                                    break
                                                }
                                                return a = C[e.t0.type], e.next = 32, Object(g.c)((function(e) {
                                                    return {
                                                        title: a,
                                                        onConfirm: e
                                                    }
                                                }));
                                            case 32:
                                                return r = e.t0.index, i = e.t0.language, D((function(e) {
                                                    if (!e) return e;
                                                    var n = z(e);
                                                    if (i) {
                                                        var t = n[r].i18nNames.findIndex((function(e) {
                                                            return e.language === i
                                                        }));
                                                        n[r].i18nNames[t].error = {
                                                            description: a
                                                        }
                                                    } else n[r].error = {
                                                        description: a
                                                    };
                                                    return n
                                                })), e.abrupt("return");
                                            case 35:
                                                (o = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data.code) && (l = P(o), c = l.title, m = l.description, Object(g.c)({
                                                    title: c,
                                                    description: m,
                                                    onConfirm: g.c.close
                                                }));
                                            case 37:
                                                return e.prev = 37, v.a.hide(), e.finish(37);
                                            case 40:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [2, 26, 37, 40]
                                    ])
                                })))
                            }
                        }, n("common.save"))) : (null == L ? void 0 : L.length) && r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                Y(!0)
                            }
                        }, n("common.modify"))),
                        onLeave: function(e) {
                            return J(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            if (!q) {
                                                n.next = 3;
                                                break
                                            }
                                            return n.next = 3, Object(_.a)();
                                        case 3:
                                            return n.abrupt("return", e());
                                        case 4:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        }
                    }, void 0 !== L && r.a.createElement(c.c, {
                        data: L,
                        onChange: D,
                        onCheckDeletable: function(e) {
                            return J(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (1 !== (null == L ? void 0 : L.length)) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 3, Object(g.c)((function(e) {
                                                return {
                                                    title: n("ple.position.alert.required"),
                                                    onConfirm: e
                                                }
                                            }));
                                        case 3:
                                            return t.abrupt("return", !1);
                                        case 4:
                                            if (!e.id) {
                                                t.next = 11;
                                                break
                                            }
                                            return t.next = 7, u.f.countPositions(e.id);
                                        case 7:
                                            if (!((a = t.sent) > 0)) {
                                                t.next = 11;
                                                break
                                            }
                                            return t.next = 11, Object(g.c)((function(e, t) {
                                                return {
                                                    title: n("ple.position.alert.confirmdelete.tit"),
                                                    description: n("ple.position.alert.confirmdelete.desc", {
                                                        N: a,
                                                        interpolation: {
                                                            escapeValue: !1
                                                        }
                                                    }),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 11:
                                            return t.abrupt("return", !0);
                                        case 12:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        isUsed: L.length > 0,
                        onChangeUsageStatus: function(e) {
                            return J(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e) {
                                                t.next = 4;
                                                break
                                            }
                                            return D(null !== (a = H.current) && void 0 !== a ? a : Object(N.b)(k.d, T, $)), Y(!0), t.abrupt("return");
                                        case 4:
                                            if (!L) {
                                                t.next = 8;
                                                break
                                            }
                                            return t.next = 7, Object(g.c)((function(e, t) {
                                                return {
                                                    title: n("ple.position.alert.confirmoff.tit"),
                                                    description: n("ple.position.alert.confirmoff.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 7:
                                            H.current = L;
                                        case 8:
                                            D([]);
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        languages: $,
                        isEditable: G,
                        ItemRow: s,
                        EmptyView: w,
                        isUsable: !I,
                        headers: X,
                        placeholders: [n("ple.position.tabtit")],
                        newItem: Q,
                        canAddItem: (null !== (e = null == L ? void 0 : L.length) && void 0 !== e ? e : 0) < 200,
                        toggleLabel: r.a.createElement(o.a, {
                            i18nKey: "ple.position.header"
                        }),
                        addLabel: r.a.createElement(o.a, {
                            i18nKey: "ple.position.btn.add"
                        })
                    }))))
                };
            n.default = function() {
                return r.a.createElement(x.a, {
                    functionCode: "position"
                }, r.a.createElement(W, null))
            }
        }
    }
]);
//# sourceMappingURL=1239.3dbd30911b47b503a01b.js.map