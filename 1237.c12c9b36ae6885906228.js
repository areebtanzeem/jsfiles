(window.webpackJsonp = window.webpackJsonp || []).push([
    [1237], {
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

            function u(e, n) {
                return (u = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, n) {
                    return e.__proto__ = n, e
                })(e, n)
            }

            function i(e) {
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
                    return o(this, t)
                }
            }

            function o(e, n) {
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
                    }), n && u(e, n)
                }(t, e);
                var n = i(t);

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
                return u
            })), t.d(n, "b", (function() {
                return i
            })), t.d(n, "a", (function() {
                return o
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
                u = [{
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
                i = [{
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
                o = [{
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
                u = t(1691);
            n.a = [{
                label: r.a.createElement(u.a, null, (function(e) {
                    return e("ple.position.tabtit")
                })),
                labelKey: "ple.position.tabtit",
                link: "/member/job/positions"
            }, {
                label: r.a.createElement(u.a, null, (function(e) {
                    return e("ple.level.tabtit")
                })),
                labelKey: "ple.level.tabtit",
                link: "/member/job/levels"
            }, {
                label: r.a.createElement(u.a, null, (function(e) {
                    return e("ple.emptp.tabtit")
                })),
                labelKey: "ple.emptp.tabtit",
                link: "/member/job/user-types"
            }]
        },
        2063: function(e, n, t) {
            "use strict";
            t.d(n, "c", (function() {
                return u
            })), t.d(n, "b", (function() {
                return i
            })), t.d(n, "a", (function() {
                return o
            }));
            var a = t(1953),
                r = function(e) {
                    return /[\x22\x25\x27\x2A\x3A-\x3F\x5C\x5E\x60\x7C\x7E\x80-\xFF]/.test(e)
                };

            function u(e) {
                return new Promise((function(n, t) {
                    var u = e.map((function(e) {
                            return e.name
                        })),
                        i = e.map((function(e) {
                            return e.i18nNames.map((function(e) {
                                return e.name
                            }))
                        }));
                    e.forEach((function(e, n) {
                        var o = e.id,
                            l = e.name,
                            c = e.i18nNames;
                        !e.modified && o || (l || t(new a.a({
                            type: "BLANK",
                            index: n
                        })), l.length > 100 && t(new a.a({
                            type: "SIZE",
                            index: n
                        })), r(l) && t(new a.a({
                            type: "SPECIAL_CHAR",
                            index: n
                        })), function(e, n) {
                            return u.some((function(t, a) {
                                return n !== a && e === t
                            }))
                        }(l, n) && t(new a.a({
                            type: "DUPLICATED",
                            index: n
                        }))), c.forEach((function(e) {
                            var u = e.name,
                                o = e.language,
                                l = e.modified;
                            u && l && (u.length > 100 && t(new a.a({
                                type: "SIZE",
                                index: n,
                                language: o
                            })), r(u) && t(new a.a({
                                type: "SPECIAL_CHAR",
                                index: n,
                                language: o
                            })), function(e, n) {
                                return i.some((function(t, a) {
                                    return n !== a && t.includes(e)
                                }))
                            }(u, n) && t(new a.a({
                                type: "DUPLICATED",
                                index: n,
                                language: o
                            })))
                        }))
                    })), n()
                }))
            }

            function i(e, n, t) {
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

            function o(e, n) {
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
        2637: function(e, n, t) {
            "use strict";
            t.r(n);
            var a = t(0),
                r = t.n(a),
                u = t(21),
                i = t.n(u),
                o = t(139),
                l = t(1692),
                c = t(141),
                m = t(1699),
                s = t(1959),
                f = t(2043),
                g = t(44),
                p = t(1702),
                d = t(1714),
                b = t(15),
                y = t(175),
                v = t(1693),
                _ = t(147),
                h = t(1698),
                j = t(1730),
                x = t(1753),
                N = t(1953),
                O = t(2045),
                k = t(2063),
                E = t(2046),
                C = t(2096),
                w = function(e) {
                    var n, t, a, u = e.index,
                        i = e.data,
                        l = e.languages,
                        c = e.isEditable,
                        m = e.onChange,
                        s = e.onDelete,
                        f = Object(o.a)().t,
                        g = Object(b.e)().data.verticalCode.isEdu;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "lw_td idx",
                        title: f("ple.lbl.order")
                    }, u + 1), r.a.createElement(C.b, {
                        data: {
                            value: i.name,
                            modified: i.modified,
                            error: i.error
                        },
                        isEditable: c,
                        onChange: function(e) {
                            var n = e.value,
                                t = e.modified;
                            m(Object.assign(Object.assign({}, i), {
                                name: n,
                                modified: t
                            }))
                        },
                        placeholder: f("ple.emptp.tabtit"),
                        title: f("ple.emptp.tabtit")
                    }), r.a.createElement(C.a, {
                        data: i.i18nNames,
                        isEditable: c,
                        onChange: function(e) {
                            m(Object.assign(Object.assign({}, i), {
                                i18nNames: e
                            }))
                        },
                        languages: l
                    }), g && r.a.createElement(C.b, {
                        className: "code",
                        data: {
                            value: null !== (t = null === (n = i.code) || void 0 === n ? void 0 : n.value) && void 0 !== t ? t : "",
                            modified: i.modified,
                            error: null === (a = i.code) || void 0 === a ? void 0 : a.error
                        },
                        isEditable: c,
                        onChange: function(e) {
                            var n = e.value,
                                t = e.modified;
                            m(Object.assign(Object.assign({}, i), {
                                code: Object.assign(Object.assign({}, i.code), {
                                    value: n,
                                    modified: t
                                })
                            }))
                        },
                        title: f("ple.emptp.lbl.code"),
                        render: function(e) {
                            return r.a.createElement("span", {
                                className: "value"
                            }, e)
                        }
                    }), c && r.a.createElement("div", {
                        className: "lw_td manage",
                        title: f("ple.lbl.manage")
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return s(i)
                        },
                        disabled: !1 === i.deletable
                    }, f("mmbr.selected.delete"))))
                },
                S = function(e) {
                    var n = e.onUse,
                        t = e.isUsable;
                    return r.a.createElement(s.b, {
                        title: r.a.createElement(l.a, {
                            i18nKey: "ple.emptp.emptytxt.header"
                        }),
                        linkMessage: r.a.createElement(l.a, {
                            i18nKey: "ple.emptp.emptytxt.btn"
                        }),
                        onUse: n,
                        isUsable: t
                    })
                },
                T = t(10),
                R = t(145),
                P = {
                    BLANK: Object(R.b)("ple.ertxt.emptprequired"),
                    DUPLICATED: Object(R.b)("ple.ertxt.emptpoverlap"),
                    SPECIAL_CHAR: Object(R.b)("ple.ertxt.emptpspchar"),
                    SIZE: Object(R.b)("ple.ertxt.emptpmaxinput100")
                },
                U = function(e, n) {
                    switch (e) {
                        case "NOT_FOUND":
                            return {
                                title: T.a.t("ple.alert.deletedemptp"), description: T.a.t("ple.alert.refresh")
                            };
                        case "DISABLED":
                            return {
                                title: T.a.t("ple.alert.noemptp1"), description: T.a.t("ple.alert.noemptp2")
                            };
                        case "SIZE":
                            return {
                                title: T.a.t("ple.alert.max.usertype")
                            };
                        case "SPECIAL_CHAR":
                            if (n) return {
                                title: T.a.t("ple.usertype.alert.codeformat")
                            }
                    }
                    return {
                        title: T.a.t("common.exception.tit"),
                        description: T.a.t("common.exception.desc")
                    }
                };

            function z(e) {
                return (z = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function A(e) {
                return function(e) {
                    if (Array.isArray(e)) return J(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || L(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function I(e, n, t) {
                return (n = function(e) {
                    var n = function(e, n) {
                        if ("object" != z(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var a = t.call(e, n || "default");
                            if ("object" != z(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == z(n) ? n : n + ""
                }(n)) in e ? Object.defineProperty(e, n, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[n] = t, e
            }

            function K(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, u, i, o = [],
                            l = !0,
                            c = !1;
                        try {
                            if (u = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                l = !1
                            } else
                                for (; !(l = (a = u.call(t)).done) && (o.push(a.value), o.length !== n); l = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!l && null != t.return && (i = t.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return o
                    }
                }(e, n) || L(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function L(e, n) {
                if (e) {
                    if ("string" == typeof e) return J(e, n);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? J(e, n) : void 0
                }
            }

            function J(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var W = function(e, n, t, a) {
                    return new(t || (t = Promise))((function(r, u) {
                        function i(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                u(e)
                            }
                        }

                        function o(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                u(e)
                            }
                        }

                        function l(e) {
                            var n;
                            e.done ? r(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
                                e(n)
                            }))).then(i, o)
                        }
                        l((a = a.apply(e, n || [])).next())
                    }))
                },
                D = function() {
                    var e, n = Object(o.a)().t,
                        t = Object(j.b)(),
                        u = t.blockedFunctions,
                        C = t.isBlocked,
                        T = Object(b.e)().data,
                        R = T.languageTimeZone.language,
                        z = T.domainSyncConfig.employmentTypeSync,
                        L = T.multiLanguage,
                        J = T.verticalCode.isEdu,
                        D = Object(x.a)().isFreePlan,
                        F = K(Object(a.useState)(), 2),
                        M = F[0],
                        B = F[1],
                        Z = K(Object(p.a)(M), 3),
                        H = Z[0],
                        q = Z[1],
                        V = Z[2],
                        G = !(!H.added && !H.removed),
                        Y = Object(a.useRef)(),
                        $ = K(Object(a.useState)(!1), 2),
                        Q = $[0],
                        X = $[1],
                        ee = Object(a.useMemo)((function() {
                            var e = L.languages;
                            return L.useI18nLanguages ? e : []
                        }), [L]),
                        ne = Object(a.useMemo)((function() {
                            return {
                                icon: "",
                                name: "",
                                i18nNames: ee.map((function(e) {
                                    return {
                                        language: e,
                                        name: ""
                                    }
                                }))
                            }
                        }), [ee]),
                        te = Object(a.useMemo)((function() {
                            var e = [{
                                name: n("ple.lbl.emptp"),
                                className: "title"
                            }, {
                                name: n("ple.lbl.i18n"),
                                className: "title_lang",
                                isBlind: !L.useI18nLanguages
                            }];
                            return J && e.push({
                                name: n("ple.emptp.lbl.code"),
                                className: "code"
                            }), e
                        }), [n, J, L.useI18nLanguages]),
                        ae = function() {
                            return W(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, t, a, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, c.f.getUserTypes();
                                        case 2:
                                            if (n = e.sent, t = n.data, !C("employmenttype.deletehasmember")) {
                                                e.next = 10;
                                                break
                                            }
                                            return e.next = 7, c.f.countUsersByUserTypes();
                                        case 7:
                                            e.t0 = e.sent.data.results.reduce((function(e, n) {
                                                var t = n.userTypeId,
                                                    a = n.userCount;
                                                return Object.assign(Object.assign({}, e), I({}, t, a))
                                            }), {}), e.next = 11;
                                            break;
                                        case 10:
                                            e.t0 = new Array(t.length).fill(0);
                                        case 11:
                                            a = e.t0, r = t.map((function(e) {
                                                var n;
                                                return Object.assign(Object.assign({}, e), {
                                                    code: {
                                                        value: null !== (n = e.userTypeCode) && void 0 !== n ? n : ""
                                                    },
                                                    i18nNames: Object(k.a)(e, ee),
                                                    deletable: !C("employmenttype.deletehasmember") || !a[e.id]
                                                })
                                            })), B(r), q();
                                        case 15:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    Object(a.useEffect)((function() {
                        u && ae()
                    }), [u]);
                    return r.a.createElement(v.c, {
                        breadcrumbs: [{
                            label: n("gnb.mmbr")
                        }],
                        banners: [].concat(A(z ? [m.b.ORGUNIT_SYNC_STRICT] : []), A(D("member") ? [m.b.BLOCK_FREE_PLAN] : []), A(C("employmenttype.deletehasmember") ? [m.b.WORKPLACE_APPOINTMENT] : []))
                    }, r.a.createElement(d.b, null, r.a.createElement(v.b, {
                        className: "member ",
                        bodyClassName: i()({
                            ui_freeplus: D("member")
                        }),
                        taskClassName: i()({
                            ui_freeplus: D("member")
                        }),
                        title: n("ple.pgtit"),
                        guide: "/adm-mbretype-qm",
                        tabs: E.a,
                        titleTask: !z && (Q ? r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                return W(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (!G) {
                                                    e.next = 3;
                                                    break
                                                }
                                                return e.next = 3, Object(h.a)();
                                            case 3:
                                                B(V), X(!1);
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
                                return W(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, a, r, u, i, o, l, m;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (M) {
                                                    e.next = 2;
                                                    break
                                                }
                                                return e.abrupt("return");
                                            case 2:
                                                if (e.prev = 2, y.a.show(), 0 !== M.length) {
                                                    e.next = 12;
                                                    break
                                                }
                                                return e.next = 7, c.f.deleteUserTypes();
                                            case 7:
                                                return e.next = 9, Object(_.a)(1e3);
                                            case 9:
                                                Y.current = void 0, e.next = 22;
                                                break;
                                            case 12:
                                                return B((function(e) {
                                                    return e && Object(f.b)(e)
                                                })), e.next = 15, Object(k.c)(M);
                                            case 15:
                                                return e.next = 17, Object(f.a)(M, null != V ? V : [], (function(e) {
                                                    return c.f.countUserTypes(e)
                                                }), (function(e, t) {
                                                    return W(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                                        return regeneratorRuntime.wrap((function(a) {
                                                            for (;;) switch (a.prev = a.next) {
                                                                case 0:
                                                                    return a.next = 2, Object(g.c)((function(a, r) {
                                                                        return {
                                                                            title: n("ple.ertxt.emptypeinuse1", {
                                                                                names: e,
                                                                                n: t
                                                                            }),
                                                                            description: n("ple.ertxt.emptypeinuse2"),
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
                                                return e.next = 19, c.f.setUserTypes(M.map((function(e) {
                                                    var n = e.id,
                                                        t = e.name,
                                                        a = e.i18nNames,
                                                        r = e.code;
                                                    return {
                                                        id: n,
                                                        name: t,
                                                        i18nNames: a.filter((function(e) {
                                                            return e.name
                                                        })),
                                                        userTypeCode: null == r ? void 0 : r.value
                                                    }
                                                })));
                                            case 19:
                                                return e.next = 21, Object(_.a)(1e3);
                                            case 21:
                                                M.some((function(e) {
                                                    return !e.id
                                                })) ? ae() : B((function(e) {
                                                    return e && Object(f.c)(e)
                                                }));
                                            case 22:
                                                X(!1), q(), e.next = 37;
                                                break;
                                            case 26:
                                                if (e.prev = 26, e.t0 = e.catch(2), !(e.t0 instanceof N.a)) {
                                                    e.next = 35;
                                                    break
                                                }
                                                return a = P[e.t0.type], e.next = 32, Object(g.c)((function(e) {
                                                    return {
                                                        title: a,
                                                        onConfirm: e
                                                    }
                                                }));
                                            case 32:
                                                return r = e.t0.index, u = e.t0.language, B((function(e) {
                                                    if (!e) return e;
                                                    var n = A(e);
                                                    if (u) {
                                                        var t = n[r].i18nNames.findIndex((function(e) {
                                                            return e.language === u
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
                                                (i = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data.code) && (o = U(i, J), l = o.title, m = o.description, Object(g.c)({
                                                    title: l,
                                                    description: m,
                                                    onConfirm: g.c.close
                                                }));
                                            case 37:
                                                return e.prev = 37, y.a.hide(), e.finish(37);
                                            case 40:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [2, 26, 37, 40]
                                    ])
                                })))
                            }
                        }, n("common.save"))) : (null == M ? void 0 : M.length) && r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                X(!0)
                            }
                        }, n("common.modify"))),
                        onLeave: function(e) {
                            return W(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            if (!G) {
                                                n.next = 3;
                                                break
                                            }
                                            return n.next = 3, Object(h.a)();
                                        case 3:
                                            return n.abrupt("return", e());
                                        case 4:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        }
                    }, void 0 !== M && r.a.createElement(s.c, {
                        data: M,
                        onChange: B,
                        onCheckDeletable: function(e) {
                            return W(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (1 !== (null == M ? void 0 : M.length)) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 3, Object(g.c)((function(e) {
                                                return {
                                                    title: n("ple.emptp.alert.required"),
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
                                            return t.next = 7, c.f.countUserTypes(e.id);
                                        case 7:
                                            if (!((a = t.sent) > 0)) {
                                                t.next = 11;
                                                break
                                            }
                                            return t.next = 11, Object(g.c)((function(e, t) {
                                                return {
                                                    title: n("ple.emptp.alert.confirmdelete.tit"),
                                                    description: n("ple.emptp.alert.confirmdelete.desc", {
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
                        isUsed: M.length > 0,
                        onChangeUsageStatus: function(e) {
                            return W(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e) {
                                                t.next = 4;
                                                break
                                            }
                                            return B(null !== (a = Y.current) && void 0 !== a ? a : Object(k.b)(J ? O.a : O.b, R, ee)), X(!0), t.abrupt("return");
                                        case 4:
                                            if (!M) {
                                                t.next = 8;
                                                break
                                            }
                                            return t.next = 7, Object(g.c)((function(e, t) {
                                                return {
                                                    title: n("ple.emptp.alert.confirmoff.tit"),
                                                    description: n("ple.emptp.alert.confirmoff.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 7:
                                            Y.current = M;
                                        case 8:
                                            B([]);
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        languages: ee,
                        isEditable: Q,
                        ItemRow: w,
                        EmptyView: S,
                        isUsable: !z,
                        headers: te,
                        placeholders: [n("ple.lbl.emptp")],
                        newItem: ne,
                        canAddItem: (null !== (e = null == M ? void 0 : M.length) && void 0 !== e ? e : 0) < 200,
                        toggleLabel: r.a.createElement(l.a, {
                            i18nKey: "ple.emptp.header"
                        }),
                        isToggleDisabled: J,
                        addLabel: r.a.createElement(l.a, {
                            i18nKey: "ple.emptp.btn.add"
                        })
                    }))))
                };
            n.default = function() {
                return r.a.createElement(j.a, {
                    functionCode: "employmenttype"
                }, r.a.createElement(D, null))
            }
        }
    }
]);
//# sourceMappingURL=1237.c12c9b36ae6885906228.js.map