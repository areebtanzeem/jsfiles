(window.webpackJsonp = window.webpackJsonp || []).push([
    [1238], {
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
                    var t, a = o(e);
                    if (n) {
                        var r = o(this).constructor;
                        t = Reflect.construct(a, arguments, r)
                    } else t = a.apply(this, arguments);
                    return l(this, t)
                }
            }

            function l(e, n) {
                if (n && ("object" == a(n) || "function" == typeof n)) return n;
                if (void 0 !== n) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function o(e) {
                return (o = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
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
                return l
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
                l = [{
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
                return l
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
                        var l = e.id,
                            o = e.name,
                            c = e.i18nNames;
                        !e.modified && l || (o || t(new a.a({
                            type: "BLANK",
                            index: n
                        })), o.length > 100 && t(new a.a({
                            type: "SIZE",
                            index: n
                        })), r(o) && t(new a.a({
                            type: "SPECIAL_CHAR",
                            index: n
                        })), function(e, n) {
                            return u.some((function(t, a) {
                                return n !== a && e === t
                            }))
                        }(o, n) && t(new a.a({
                            type: "DUPLICATED",
                            index: n
                        }))), c.forEach((function(e) {
                            var u = e.name,
                                l = e.language,
                                o = e.modified;
                            u && o && (u.length > 100 && t(new a.a({
                                type: "SIZE",
                                index: n,
                                language: l
                            })), r(u) && t(new a.a({
                                type: "SPECIAL_CHAR",
                                index: n,
                                language: l
                            })), function(e, n) {
                                return i.some((function(t, a) {
                                    return n !== a && t.includes(e)
                                }))
                            }(u, n) && t(new a.a({
                                type: "DUPLICATED",
                                index: n,
                                language: l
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

            function l(e, n) {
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
        2636: function(e, n, t) {
            "use strict";
            t.r(n);
            var a = t(0),
                r = t.n(a),
                u = t(139),
                i = t(1692),
                l = t(141),
                o = t(1699),
                c = t(1959),
                m = t(2043),
                s = t(44),
                f = t(1702),
                g = t(1714),
                d = t(15),
                b = t(175),
                p = t(1693),
                v = t(147),
                y = t(1698),
                h = t(1730),
                _ = t(1953),
                x = t(2045),
                j = t(2063),
                k = t(2046),
                N = function(e) {
                    var n = e.onUse,
                        t = e.isUsable;
                    return r.a.createElement(c.b, {
                        title: r.a.createElement(i.a, {
                            i18nKey: "ple.level.emptytxt.header"
                        }),
                        linkMessage: r.a.createElement(i.a, {
                            i18nKey: "ple.level.emptytxt.btn"
                        }),
                        onUse: n,
                        isUsable: t
                    })
                },
                E = t(21),
                O = t.n(E),
                w = t(2096),
                C = function(e) {
                    var n = e.index,
                        t = e.value,
                        a = e.onChange,
                        i = e.isEditable,
                        l = Object(u.a)().t;
                    return r.a.createElement("div", {
                        className: "lw_td executive",
                        title: l("ple.lbl.board")
                    }, i ? r.a.createElement(r.a.Fragment, null, r.a.createElement("input", {
                        type: "checkbox",
                        className: "lw_checkbox",
                        id: "checkbox-executive-".concat(n + 1),
                        checked: t,
                        onChange: function() {
                            return a(!t)
                        }
                    }), r.a.createElement("label", {
                        htmlFor: "checkbox-executive-".concat(n + 1)
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, l("ple.lbl.board")))) : r.a.createElement("span", {
                        className: O()(t ? "ico_checked" : "ico_unchecked")
                    }, r.a.createElement("i", {
                        className: "blind"
                    }, "check")))
                },
                S = function(e) {
                    var n = e.index,
                        t = e.data,
                        a = e.languages,
                        i = e.isEditable,
                        l = e.onChange,
                        o = e.onDelete,
                        c = Object(u.a)().t;
                    return r.a.createElement(r.a.Fragment, null, r.a.createElement("div", {
                        className: "lw_td idx",
                        title: c("ple.lbl.order")
                    }, n + 1), r.a.createElement(w.b, {
                        data: {
                            value: t.name,
                            modified: t.modified,
                            error: t.error
                        },
                        isEditable: i,
                        onChange: function(e) {
                            var n = e.value,
                                a = e.modified;
                            l(Object.assign(Object.assign({}, t), {
                                name: n,
                                modified: a
                            }))
                        },
                        placeholder: c("ple.level.tabtit"),
                        title: c("ple.level.tabtit")
                    }), r.a.createElement(w.a, {
                        data: t.i18nNames,
                        isEditable: i,
                        onChange: function(e) {
                            l(Object.assign(Object.assign({}, t), {
                                i18nNames: e
                            }))
                        },
                        languages: a
                    }), r.a.createElement(C, {
                        index: n,
                        value: t.executive,
                        onChange: function() {
                            return l(Object.assign(Object.assign({}, t), {
                                executive: !t.executive
                            }))
                        },
                        isEditable: i
                    }), i && r.a.createElement("div", {
                        className: "lw_td manage",
                        title: c("ple.lbl.manage")
                    }, r.a.createElement("button", {
                        type: "button",
                        className: "btn_delete",
                        onClick: function() {
                            return o(t)
                        },
                        disabled: !1 === t.deletable
                    }, c("mmbr.selected.delete"))))
                },
                R = t(10),
                P = t(145),
                T = {
                    BLANK: Object(P.b)("ple.ertxt.levelrequired"),
                    DUPLICATED: Object(P.b)("ple.ertxt.leveloverlap"),
                    SPECIAL_CHAR: Object(P.b)("ple.ertxt.emptpspchar"),
                    SIZE: Object(P.b)("ple.ertxt.levelmaxinput100")
                },
                z = function(e) {
                    switch (e) {
                        case "NOT_FOUND":
                            return {
                                title: R.a.t("ple.alert.deletedlevel"), description: R.a.t("ple.alert.refresh")
                            };
                        case "DISABLED":
                            return {
                                title: R.a.t("ple.alert.nolevel1"), description: R.a.t("ple.alert.nolevel2")
                            };
                        case "SIZE":
                            return {
                                title: R.a.t("ple.alert.max.level")
                            }
                    }
                    return {
                        title: R.a.t("common.exception.tit"),
                        description: R.a.t("common.exception.desc")
                    }
                },
                U = function(e) {
                    return e.map((function(e) {
                        var n = e.id,
                            t = e.name,
                            a = e.i18nNames,
                            r = e.executive;
                        return {
                            id: n,
                            name: t,
                            i18nNames: a.filter((function(e) {
                                return e.name
                            })),
                            executive: r
                        }
                    }))
                };

            function A(e) {
                return (A = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function I(e) {
                return function(e) {
                    if (Array.isArray(e)) return W(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || J(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function K(e, n, t) {
                return (n = function(e) {
                    var n = function(e, n) {
                        if ("object" != A(e) || !e) return e;
                        var t = e[Symbol.toPrimitive];
                        if (void 0 !== t) {
                            var a = t.call(e, n || "default");
                            if ("object" != A(a)) return a;
                            throw new TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === n ? String : Number)(e)
                    }(e, "string");
                    return "symbol" == A(n) ? n : n + ""
                }(n)) in e ? Object.defineProperty(e, n, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[n] = t, e
            }

            function L(e, n) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, n) {
                    var t = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != t) {
                        var a, r, u, i, l = [],
                            o = !0,
                            c = !1;
                        try {
                            if (u = (t = t.call(e)).next, 0 === n) {
                                if (Object(t) !== t) return;
                                o = !1
                            } else
                                for (; !(o = (a = u.call(t)).done) && (l.push(a.value), l.length !== n); o = !0);
                        } catch (e) {
                            c = !0, r = e
                        } finally {
                            try {
                                if (!o && null != t.return && (i = t.return(), Object(i) !== i)) return
                            } finally {
                                if (c) throw r
                            }
                        }
                        return l
                    }
                }(e, n) || J(e, n) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function J(e, n) {
                if (e) {
                    if ("string" == typeof e) return W(e, n);
                    var t = {}.toString.call(e).slice(8, -1);
                    return "Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t ? Array.from(e) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? W(e, n) : void 0
                }
            }

            function W(e, n) {
                (null == n || n > e.length) && (n = e.length);
                for (var t = 0, a = Array(n); t < n; t++) a[t] = e[t];
                return a
            }
            var D = function(e, n, t, a) {
                    return new(t || (t = Promise))((function(r, u) {
                        function i(e) {
                            try {
                                o(a.next(e))
                            } catch (e) {
                                u(e)
                            }
                        }

                        function l(e) {
                            try {
                                o(a.throw(e))
                            } catch (e) {
                                u(e)
                            }
                        }

                        function o(e) {
                            var n;
                            e.done ? r(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {
                                e(n)
                            }))).then(i, l)
                        }
                        o((a = a.apply(e, n || [])).next())
                    }))
                },
                F = function() {
                    var e, n = Object(u.a)().t,
                        t = Object(h.b)(),
                        E = t.blockedFunctions,
                        O = t.isBlocked,
                        w = Object(d.e)().data,
                        C = w.languageTimeZone.language,
                        R = w.domainSyncConfig.jobSync,
                        P = w.multiLanguage,
                        A = L(Object(a.useState)(), 2),
                        J = A[0],
                        W = A[1],
                        F = L(Object(f.a)(J), 3),
                        M = F[0],
                        B = F[1],
                        Z = F[2],
                        q = !(!M.added && !M.removed),
                        H = Object(a.useRef)(),
                        V = L(Object(a.useState)(!1), 2),
                        G = V[0],
                        Y = V[1],
                        $ = Object(a.useMemo)((function() {
                            var e = P.languages;
                            return P.useI18nLanguages ? e : []
                        }), [P]),
                        Q = Object(a.useMemo)((function() {
                            return {
                                icon: "",
                                name: "",
                                i18nNames: $.map((function(e) {
                                    return {
                                        language: e,
                                        name: ""
                                    }
                                })),
                                executive: !1
                            }
                        }), [$]),
                        X = [{
                            name: n("ple.level.tabtit"),
                            className: "title"
                        }, {
                            name: n("ple.lbl.i18n"),
                            className: "title_lang",
                            isBlind: !P.useI18nLanguages
                        }, {
                            name: n("ple.lbl.board"),
                            className: "executive"
                        }],
                        ee = function() {
                            return D(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                var n, t, a, r;
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            return e.next = 2, l.f.getLevels();
                                        case 2:
                                            if (n = e.sent, t = n.data, !O("level.deletehasmember")) {
                                                e.next = 10;
                                                break
                                            }
                                            return e.next = 7, l.f.countUsersByLevel();
                                        case 7:
                                            e.t0 = e.sent.data.results.reduce((function(e, n) {
                                                var t = n.levelId,
                                                    a = n.userCount;
                                                return Object.assign(Object.assign({}, e), K({}, t, a))
                                            }), {}), e.next = 11;
                                            break;
                                        case 10:
                                            e.t0 = new Array(t.length).fill(0);
                                        case 11:
                                            a = e.t0, r = t.map((function(e) {
                                                return Object.assign(Object.assign({}, e), {
                                                    i18nNames: Object(j.a)(e, $),
                                                    deletable: !O("level.deletehasmember") || !a[e.id]
                                                })
                                            })), W(r), B();
                                        case 15:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        };
                    Object(a.useEffect)((function() {
                        E && ee()
                    }), [E]);
                    return r.a.createElement(p.c, {
                        breadcrumbs: [{
                            label: n("gnb.mmbr")
                        }],
                        banners: [].concat(I(R ? [o.b.ORGUNIT_SYNC_STRICT] : []), I(O("level.deletehasmember") ? [o.b.WORKPLACE_APPOINTMENT] : []))
                    }, r.a.createElement(g.b, null, r.a.createElement(p.b, {
                        className: "member",
                        title: n("ple.pgtit"),
                        guide: "/adm-mbretype-qm",
                        tabs: k.a,
                        titleTask: !R && (G ? r.a.createElement(r.a.Fragment, null, r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                return D(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (!q) {
                                                    e.next = 3;
                                                    break
                                                }
                                                return e.next = 3, Object(y.a)();
                                            case 3:
                                                W(Z), Y(!1);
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
                                return D(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                    var t, a, r, u, i, o, c, f;
                                    return regeneratorRuntime.wrap((function(e) {
                                        for (;;) switch (e.prev = e.next) {
                                            case 0:
                                                if (J) {
                                                    e.next = 2;
                                                    break
                                                }
                                                return e.abrupt("return");
                                            case 2:
                                                if (e.prev = 2, b.a.show(), 0 !== J.length) {
                                                    e.next = 12;
                                                    break
                                                }
                                                return e.next = 7, l.f.deleteLevels();
                                            case 7:
                                                return e.next = 9, Object(v.a)(600);
                                            case 9:
                                                H.current = void 0, e.next = 22;
                                                break;
                                            case 12:
                                                return W((function(e) {
                                                    return e && Object(m.b)(e)
                                                })), e.next = 15, Object(j.c)(J);
                                            case 15:
                                                return e.next = 17, Object(m.a)(J, null != Z ? Z : [], (function(e) {
                                                    return l.f.countLevels(e)
                                                }), (function(e, t) {
                                                    return D(void 0, void 0, void 0, regeneratorRuntime.mark((function a() {
                                                        return regeneratorRuntime.wrap((function(a) {
                                                            for (;;) switch (a.prev = a.next) {
                                                                case 0:
                                                                    return a.next = 2, Object(s.c)((function(a, r) {
                                                                        return {
                                                                            title: n("ple.ertxt.levelinuse1", {
                                                                                names: e,
                                                                                n: t,
                                                                                interpolation: {
                                                                                    escapeValue: !1
                                                                                }
                                                                            }),
                                                                            description: n("ple.ertxt.levelinuse2"),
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
                                                }), (function(e) {
                                                    var n;
                                                    return e.executive !== (null === (n = null == Z ? void 0 : Z.find((function(n) {
                                                        return n.id === e.id
                                                    }))) || void 0 === n ? void 0 : n.executive)
                                                }));
                                            case 17:
                                                return e.next = 19, l.f.setLevels(U(J));
                                            case 19:
                                                return e.next = 21, Object(v.a)(600);
                                            case 21:
                                                J.some((function(e) {
                                                    return !e.id
                                                })) ? ee() : W((function(e) {
                                                    return e && Object(m.c)(e)
                                                }));
                                            case 22:
                                                Y(!1), B(), e.next = 37;
                                                break;
                                            case 26:
                                                if (e.prev = 26, e.t0 = e.catch(2), !(e.t0 instanceof _.a)) {
                                                    e.next = 35;
                                                    break
                                                }
                                                return a = T[e.t0.type], e.next = 32, Object(s.c)((function(e) {
                                                    return {
                                                        title: a,
                                                        onConfirm: e
                                                    }
                                                }));
                                            case 32:
                                                return r = e.t0.index, u = e.t0.language, W((function(e) {
                                                    if (!e) return e;
                                                    var n = I(e);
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
                                                (i = null === (t = e.t0.response) || void 0 === t ? void 0 : t.data.code) && (o = z(i), c = o.title, f = o.description, Object(s.c)({
                                                    title: c,
                                                    description: f,
                                                    onConfirm: s.c.close
                                                }));
                                            case 37:
                                                return e.prev = 37, b.a.hide(), e.finish(37);
                                            case 40:
                                            case "end":
                                                return e.stop()
                                        }
                                    }), e, null, [
                                        [2, 26, 37, 40]
                                    ])
                                })))
                            }
                        }, n("common.save"))) : (null == J ? void 0 : J.length) && r.a.createElement("button", {
                            type: "button",
                            className: "lw_btn",
                            onClick: function() {
                                Y(!0)
                            }
                        }, n("common.modify"))),
                        onLeave: function(e) {
                            return D(void 0, void 0, void 0, regeneratorRuntime.mark((function n() {
                                return regeneratorRuntime.wrap((function(n) {
                                    for (;;) switch (n.prev = n.next) {
                                        case 0:
                                            if (!q) {
                                                n.next = 3;
                                                break
                                            }
                                            return n.next = 3, Object(y.a)();
                                        case 3:
                                            return n.abrupt("return", e());
                                        case 4:
                                        case "end":
                                            return n.stop()
                                    }
                                }), n)
                            })))
                        }
                    }, void 0 !== J && r.a.createElement(c.c, {
                        data: J,
                        onChange: W,
                        onCheckDeletable: function(e) {
                            return D(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (1 !== (null == J ? void 0 : J.length)) {
                                                t.next = 4;
                                                break
                                            }
                                            return t.next = 3, Object(s.c)((function(e) {
                                                return {
                                                    title: n("ple.level.alert.required"),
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
                                            return t.next = 7, l.f.countLevels(e.id);
                                        case 7:
                                            if (!((a = t.sent) > 0)) {
                                                t.next = 11;
                                                break
                                            }
                                            return t.next = 11, Object(s.c)((function(e, t) {
                                                return {
                                                    title: n("ple.level.alert.confirmdelete.tit"),
                                                    description: n("ple.level.alert.confirmdelete.desc", {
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
                        isUsed: J.length > 0,
                        onChangeUsageStatus: function(e) {
                            return D(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                var a;
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!e) {
                                                t.next = 4;
                                                break
                                            }
                                            return W(null !== (a = H.current) && void 0 !== a ? a : Object(j.b)(x.c, C, $)), Y(!0), t.abrupt("return");
                                        case 4:
                                            if (!J) {
                                                t.next = 8;
                                                break
                                            }
                                            return t.next = 7, Object(s.c)((function(e, t) {
                                                return {
                                                    title: n("ple.level.alert.confirmoff.tit"),
                                                    description: n("ple.level.alert.confirmoff.desc"),
                                                    onConfirm: e,
                                                    onCancel: t
                                                }
                                            }));
                                        case 7:
                                            H.current = J;
                                        case 8:
                                            W([]);
                                        case 9:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        },
                        languages: $,
                        isEditable: G,
                        ItemRow: S,
                        EmptyView: N,
                        isUsable: !R,
                        headers: X,
                        newItem: Q,
                        canAddItem: (null !== (e = null == J ? void 0 : J.length) && void 0 !== e ? e : 0) < 200,
                        toggleLabel: r.a.createElement(i.a, {
                            i18nKey: "ple.level.header"
                        }),
                        addLabel: r.a.createElement(i.a, {
                            i18nKey: "ple.level.btn.add"
                        })
                    }))))
                };
            n.default = function() {
                return r.a.createElement(h.a, {
                    functionCode: "level"
                }, r.a.createElement(F, null))
            }
        }
    }
]);
//# sourceMappingURL=1238.8e17fd661bae3a297545.js.map