(window.webpackJsonp = window.webpackJsonp || []).push([
    [1229], {
        1716: function(e, t, n) {
            "use strict";
            var a = n(1708),
                r = n(4),
                c = {
                    board: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    message: {
                        type: a.d.SOME_FREE
                    },
                    "message-folder": {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.DRIVE]
                    },
                    calendar: {
                        type: a.d.SOME_FREE
                    },
                    contact: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    "contact-create-group": {
                        type: a.d.ALL_FREE
                    },
                    "contact-display-members-on-leave": {
                        type: a.d.ALL_FREE
                    },
                    drive: {
                        type: a.d.ALL_FREE
                    },
                    form: {
                        type: a.d.SOME_FREE
                    },
                    bot: {
                        type: a.d.SOME_FREE
                    },
                    template: {
                        type: a.d.EXCLUDE_PAID,
                        products: [r.e.APPROVAL]
                    },
                    "video-conference": {
                        type: a.d.SOME_FREE
                    }
                };
            t.a = function() {
                return Object(a.e)({
                    freePlanInfo: c
                })
            }
        },
        1756: function(e, t, n) {
            "use strict";
            var a = n(10),
                r = n(7),
                c = n.n(r),
                o = n(30),
                i = n(34),
                l = n(42);

            function s(e, t) {
                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }

            function u(e, t) {
                for (var n = 0; n < t.length; n++) {
                    var a = t[n];
                    a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(e, m(a.key), a)
                }
            }

            function m(e) {
                var t = function(e, t) {
                    if ("object" != y(e) || !e) return e;
                    var n = e[Symbol.toPrimitive];
                    if (void 0 !== n) {
                        var a = n.call(e, t || "default");
                        if ("object" != y(a)) return a;
                        throw new TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(e, "string");
                return "symbol" == y(t) ? t : t + ""
            }

            function d(e, t) {
                return (d = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                    return e.__proto__ = t, e
                })(e, t)
            }

            function f(e) {
                var t = function() {
                    try {
                        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
                    } catch (e) {}
                    return function() {
                        return !!e
                    }()
                }();
                return function() {
                    var n, a = p(e);
                    if (t) {
                        var r = p(this).constructor;
                        n = Reflect.construct(a, arguments, r)
                    } else n = a.apply(this, arguments);
                    return b(this, n)
                }
            }

            function b(e, t) {
                if (t && ("object" == y(t) || "function" == typeof t)) return t;
                if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
                return function(e) {
                    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return e
                }(e)
            }

            function p(e) {
                return (p = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                    return e.__proto__ || Object.getPrototypeOf(e)
                })(e)
            }

            function y(e) {
                return (y = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }
            var v = function(e, t, n, a) {
                    var r, c = arguments.length,
                        o = c < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, n) : a;
                    if ("object" === ("undefined" == typeof Reflect ? "undefined" : y(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, n, a);
                    else
                        for (var i = e.length - 1; i >= 0; i--)(r = e[i]) && (o = (c < 3 ? r(o) : c > 3 ? r(t, n, o) : r(t, n)) || o);
                    return c > 3 && o && Object.defineProperty(t, n, o), o
                },
                g = function(e) {
                    ! function(e, t) {
                        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
                        e.prototype = Object.create(t && t.prototype, {
                            constructor: {
                                value: e,
                                writable: !0,
                                configurable: !0
                            }
                        }), Object.defineProperty(e, "prototype", {
                            writable: !1
                        }), t && d(e, t)
                    }(l, e);
                    var t, n, r, o = f(l);

                    function l() {
                        return s(this, l), o.apply(this, arguments)
                    }
                    return t = l, (n = [{
                        key: "getCalendarList",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                a = e.targetUserId;
                            return this.get("/v1/admin/tenants/".concat(t, "/domains/").concat(n, "/calendarList"), {
                                params: {
                                    targetUserId: a
                                }
                            }).then((function(e) {
                                return e.data.map((function(e) {
                                    return Object.assign(Object.assign({}, e), {
                                        calendarName: c.a.unescape(e.calendarName)
                                    })
                                }))
                            }))
                        }
                    }, {
                        key: "getResourceCategoryList",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                a = "/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories");
                            return this.get(a).then((function(e) {
                                return e.data.map((function(e) {
                                    return function e(t) {
                                        return Object.assign(Object.assign({}, t), {
                                            categoryName: c.a.unescape(t.categoryName),
                                            childResourceCategoryList: t.childResourceCategoryList.map((function(t) {
                                                return e(t)
                                            }))
                                        })
                                    }(e)
                                }))
                            }))
                        }
                    }, {
                        key: "updateResourceCategoryListOrder",
                        value: function(e, t) {
                            var n = e.tenantId,
                                a = e.domainId,
                                r = e.categoryId;
                            return this.put("/v2/admin/tenants/".concat(n, "/domains/").concat(a, "/categories/").concat(r), t)
                        }
                    }, {
                        key: "getResourceList",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                a = e.categoryId,
                                r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            return this.get("/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories/").concat(a, "/resourceList"), {
                                params: {
                                    filterOption: r
                                }
                            }).then((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    data: e.data.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            resourceName: c.a.unescape(e.resourceName)
                                        })
                                    }))
                                })
                            }))
                        }
                    }, {
                        key: "createResourceCategory",
                        value: function(e, t) {
                            var n = e.tenantId,
                                a = e.domainId;
                            return this.post("/v2/admin/tenants/".concat(n, "/domains/").concat(a, "/categories"), t)
                        }
                    }, {
                        key: "deleteResourceCategory",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                r = e.categoryId;
                            return this.delete("/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories/").concat(r)).catch((function(e) {
                                var t;
                                Object(i.b)({
                                    exist_resource: {
                                        title: (t = "cal_admin_resource_delete_error", a.a.t(t))
                                    }
                                })(Object.assign(Object.assign({}, e), {
                                    response: {
                                        data: {
                                            code: e.response.data.message
                                        }
                                    }
                                }))
                            }))
                        }
                    }, {
                        key: "createResource",
                        value: function(e, t) {
                            var n = e.tenantId,
                                a = e.domainId,
                                r = e.categoryId;
                            return this.post("/v2/admin/tenants/".concat(n, "/domains/").concat(a, "/categories/").concat(r, "/resourceList"), t)
                        }
                    }, {
                        key: "updateResource",
                        value: function(e, t) {
                            var n = e.tenantId,
                                a = e.domainId,
                                r = e.categoryId,
                                c = e.resourceId;
                            return this.put("/v2/admin/tenants/".concat(n, "/domains/").concat(a, "/categories/").concat(r, "/resourceList/").concat(c), t)
                        }
                    }, {
                        key: "deleteResource",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                a = e.categoryId,
                                r = e.resourceId;
                            return this.delete("/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories/").concat(a, "/resourceList/").concat(r))
                        }
                    }, {
                        key: "deleteResourceList",
                        value: function(e, t) {
                            var n = e.tenantId,
                                a = e.domainId,
                                r = e.categoryId;
                            return this.delete("/v2/admin/tenants/".concat(n, "/domains/").concat(a, "/categories/").concat(r, "/resourceList"), {
                                params: {
                                    resourceIdList: t
                                }
                            })
                        }
                    }, {
                        key: "updateResourceCategoryName",
                        value: function(e, t) {
                            var n = e.tenantId,
                                a = e.domainId,
                                r = e.categoryId;
                            return this.patch("/v2/admin/tenants/".concat(n, "/domains/").concat(a, "/categories/").concat(r), t)
                        }
                    }, {
                        key: "getResource",
                        value: function(e) {
                            var t = e.tenantId,
                                n = e.domainId,
                                a = e.categoryId,
                                r = e.resourceId;
                            return this.get("/v2/admin/tenants/".concat(t, "/domains/").concat(n, "/categories/").concat(a, "/resourceList/").concat(r)).then((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    data: Object.assign(Object.assign({}, e.data), {
                                        resourceName: c.a.unescape(e.data.resourceName)
                                    })
                                })
                            }))
                        }
                    }, {
                        key: "getResourceScheduleList",
                        value: function(e, t) {
                            var n = e.tenantId,
                                a = e.domainId,
                                r = e.categoryId,
                                o = e.resourceId;
                            return this.get("/v2/admin/tenants/".concat(n, "/domains/").concat(a, "/categories/").concat(r, "/resourceList/").concat(o, "/scheduleList"), {
                                params: t
                            }).then((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    data: e.data.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            content: c.a.unescape(e.content)
                                        })
                                    }))
                                })
                            }))
                        }
                    }, {
                        key: "updateSharedResources",
                        value: function(e, t) {
                            var n = e.tenantId,
                                a = e.domainId,
                                r = e.categoryId;
                            return this.put("/v2/admin/tenants/".concat(n, "/domains/").concat(a, "/categories/").concat(r, "/resourceList"), t)
                        }
                    }, {
                        key: "cancelResourceSchedules",
                        value: function(e, t, n) {
                            var a = e.tenantId,
                                r = e.domainId,
                                c = e.categoryId,
                                o = e.resourceId,
                                i = {
                                    recurrenceType: t.cancelType,
                                    selectedDate: t.dateTime
                                };
                            if (1 === n.length) {
                                var l = n[0];
                                return this.delete("/v2/admin/tenants/".concat(a, "/domains/").concat(r, "/categories/").concat(c, "/resourceList/").concat(o, "/scheduleList/").concat(n[0].icalUid), {
                                    params: Object.assign(Object.assign({}, i), {
                                        masterId: l.masterId,
                                        recurrenceId: l.recurrenceId
                                    })
                                })
                            }
                            var s = n.map((function(e) {
                                return {
                                    icalUid: e.icalUid,
                                    organizerEmail: e.masterId,
                                    recurrenceId: e.recurrenceId,
                                    selectedDate: e.selectedDate
                                }
                            }));
                            return this.delete("/v2/admin/tenants/".concat(a, "/domains/").concat(r, "/categories/").concat(c, "/resourceList/").concat(o, "/scheduleList"), {
                                params: i,
                                data: s
                            })
                        }
                    }, {
                        key: "sendAudit",
                        value: function(e) {
                            return this.get("/v1/admin/tenants/".concat(e.tenantId, "/domains/").concat(e.domainId, "/audit/").concat(e.menuType, "/view"))
                        }
                    }, {
                        key: "getDomainCalendarScheduleList",
                        value: function(e, t, n) {
                            return this.get("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/domainCalendar/scheduleList"), {
                                params: n
                            }).then((function(e) {
                                return Object.assign(Object.assign({}, e), {
                                    data: e.data.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            memo: c.a.unescape(e.memo),
                                            summary: c.a.unescape(e.summary)
                                        })
                                    }))
                                })
                            }))
                        }
                    }, {
                        key: "createDomainCalendarSchedule",
                        value: function(e, t, n) {
                            return this.post("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/domainCalendar/scheduleList"), n)
                        }
                    }, {
                        key: "updateDomainCalendarSchedule",
                        value: function(e) {
                            var t = e.domainId,
                                n = e.tenantId,
                                a = e.uid;
                            return this.put("/v1/admin/tenants/".concat(n, "/domains/").concat(t, "/domainCalendar/scheduleList/").concat(a), e)
                        }
                    }, {
                        key: "deleteDomainCalendarSchedule",
                        value: function(e) {
                            var t = e.domainId,
                                n = e.tenantId,
                                a = e.uid;
                            return this.delete("/v1/admin/tenants/".concat(n, "/domains/").concat(t, "/domainCalendar/scheduleList/").concat(a))
                        }
                    }, {
                        key: "getGeneralConfig",
                        value: function(e, t) {
                            return this.get("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/general/config"))
                        }
                    }, {
                        key: "setGeneralConfig",
                        value: function(e, t, n) {
                            return this.put("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/general/config"), n)
                        }
                    }, {
                        key: "getTeamViewExceptionUserList",
                        value: function(e, t) {
                            return this.get("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/general/config/exceptionUserList"))
                        }
                    }, {
                        key: "setTeamViewExceptionUserList",
                        value: function(e, t, n) {
                            return this.put("/v1/admin/tenants/".concat(e, "/domains/").concat(t, "/general/config/exceptionUserList"), n)
                        }
                    }]) && u(t.prototype, n), r && u(t, r), Object.defineProperty(t, "prototype", {
                        writable: !1
                    }), l
                }(l.a);
            g.servicePath = "/calendar", v([Object(o.a)("exact")], g.prototype, "updateResourceCategoryListOrder", null), v([Object(o.a)("exact")], g.prototype, "createResourceCategory", null), v([Object(o.c)(), Object(o.a)("exact")], g.prototype, "createResource", null), v([Object(o.a)("exact")], g.prototype, "updateResource", null), v([Object(o.a)("exact")], g.prototype, "updateResourceCategoryName", null), v([Object(o.a)("exact")], g.prototype, "updateSharedResources", null);
            var h = new g;
            t.a = h
        },
        1986: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n(1756),
                c = n(15);
            t.a = function(e) {
                var t = Object(a.useRef)(!0),
                    n = Object(c.e)().data,
                    o = n.domainId,
                    i = n.tenantId;
                Object(a.useEffect)((function() {
                    t.current && o && i && (r.a.sendAudit({
                        domainId: o,
                        tenantId: i,
                        menuType: e
                    }), t.current = !1)
                }), [o, i])
            }
        },
        1987: function(e, t, n) {
            "use strict";
            var a = n(0),
                r = n.n(a),
                c = n(1691),
                o = n(1711);

            function i(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var l, s = [{
                label: r.a.createElement(c.a, null, (function(e) {
                    return e("cal_general")
                })),
                link: "/service/calendar/general"
            }, {
                label: r.a.createElement(c.a, null, (function(e) {
                    return e("cal_management")
                })),
                link: "/service/calendar/management"
            }].concat(function(e) {
                if (Array.isArray(e)) return i(e)
            }(l = Object(o.d)("/service/calendar/resource")() ? [{
                label: r.a.createElement(c.a, null, (function(e) {
                    return e("cal_equipment")
                })),
                link: "/service/calendar/resource"
            }] : []) || function(e) {
                if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }(l) || function(e, t) {
                if (e) {
                    if ("string" == typeof e) return i(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0
                }
            }(l) || function() {
                throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }(), [{
                label: r.a.createElement(c.a, null, (function(e) {
                    return e("calendar_company_group_title")
                })),
                link: "/service/calendar/domain"
            }]);
            t.a = s
        },
        2604: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, "default", (function() {
                return ee
            }));
            var a = n(0),
                r = n.n(a),
                c = n(139),
                o = n(1699),
                i = n(1693),
                l = n(1716),
                s = n(1986),
                u = n(1987),
                m = n(98),
                d = n(7),
                f = n.n(d),
                b = n(215),
                p = n(1694),
                y = n(44),
                v = n(1719),
                g = n(21),
                h = n.n(g),
                E = n(12),
                _ = n.n(E),
                O = n(28);

            function I(e) {
                var t = e.onMouseDown,
                    n = e.onRemove,
                    a = e.id,
                    o = e.name,
                    i = e.i18nName,
                    l = e.email,
                    s = e.levelName,
                    u = e.orgUnitName,
                    m = e.organizationName,
                    d = e.photoUrl,
                    f = e.photoExistence,
                    b = e.focus,
                    p = e.usePhoto,
                    y = e.useRemove,
                    v = Object(c.a)().t,
                    g = f ? d : I.defaultProps.photoUrl;
                return r.a.createElement("li", {
                    className: h()({
                        has_txt: !p,
                        has_thmb: p,
                        focus: b
                    }),
                    onMouseDown: t
                }, p && r.a.createElement("div", {
                    className: "thumb"
                }, r.a.createElement("span", {
                    className: "thmb_area"
                }, r.a.createElement("img", {
                    src: g,
                    loading: "lazy"
                }))), r.a.createElement("div", {
                    className: "infor"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name"
                }, o), r.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, i)), r.a.createElement("div", {
                    className: "txt"
                }, s && r.a.createElement("strong", {
                    className: "position"
                }, r.a.createElement("em", null, s)), u && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "team"
                }, u)), m && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "corp"
                }, m)), l && r.a.createElement(r.a.Fragment, null, " ", r.a.createElement("span", {
                    className: "email"
                }, l)))), y && r.a.createElement("button", {
                    type: "button",
                    className: "remove",
                    onClick: function() {
                        return n(a)
                    }
                }, r.a.createElement("i", null, v("bot.common.cancelselect.btn"))))
            }

            function N(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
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
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            I.propTypes = {
                onMouseDown: _.a.func,
                onRemove: _.a.func,
                id: _.a.number,
                name: _.a.string,
                i18nName: _.a.string,
                email: _.a.string,
                levelName: _.a.string,
                orgUnitName: _.a.string,
                organizationName: _.a.string,
                photoUrl: _.a.string,
                photoExistence: _.a.bool,
                focus: _.a.bool,
                usePhoto: _.a.bool,
                useRemove: _.a.bool
            }, I.defaultProps = {
                photoUrl: O.d,
                usePhoto: !1,
                useRemove: !1,
                onRemove: function() {}
            };
            var w = {
                    name: "",
                    id: ""
                },
                S = function(e) {
                    var t, n = e.name,
                        c = e.value,
                        o = e.params,
                        i = e.findDatas,
                        l = void 0 === i ? v.g : i,
                        s = e.onBlur,
                        u = void 0 === s ? function() {} : s,
                        m = e.onChange,
                        d = e.placeholder,
                        b = void 0 === d ? "" : d,
                        p = e.forceUpdateFlag,
                        y = e.usePhoto,
                        g = void 0 !== y && y,
                        E = N(Object(a.useState)(!1), 2),
                        _ = E[0],
                        O = E[1],
                        j = N(Object(a.useState)(""), 2),
                        S = j[0],
                        A = j[1],
                        C = Object(v.j)(l, o),
                        R = C.searchedDatas,
                        x = C.searchDatas,
                        k = C.setSearchedDatas,
                        D = Object(v.i)(R),
                        L = D.scrollRef,
                        M = D.focusedItem,
                        U = D.focusedItemIndex,
                        P = D.resetFocusItem,
                        T = D.focusNextItem,
                        F = D.focusPrevItem,
                        B = function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : w;
                            return function() {
                                m(e), A(""), O(!1)
                            }
                        };
                    return Object(a.useEffect)((function() {
                        A("")
                    }), [p]), r.a.createElement("div", {
                        className: h()("task", {
                            is_typing: _
                        })
                    }, r.a.createElement("input", {
                        type: "text",
                        name: n,
                        placeholder: b,
                        value: S,
                        onChange: function(e) {
                            c && m(w), O(!0);
                            var t = e.target.value.trim();
                            t ? x(t) : k([]), A(e.target.value), P()
                        },
                        onKeyDown: function(e) {
                            if (R.length) switch (e.keyCode) {
                                case v.d.UP:
                                    F();
                                    break;
                                case v.d.DOWN:
                                    T();
                                    break;
                                case v.d.ENTER:
                                    M && B(M)(), P()
                            }
                        },
                        onBlur: function(e) {
                            u(e)
                        }
                    }), !f.a.isEmpty(R) && (t = R, r.a.createElement("ul", {
                        className: "member_list",
                        ref: L
                    }, t.map((function(e, t) {
                        return r.a.createElement(I, Object.assign({
                            key: e.id
                        }, e, {
                            usePhoto: g,
                            focus: t === U,
                            onMouseDown: B(e)
                        }))
                    })))))
                };

            function A(e) {
                var t, n = e.calendarMember,
                    a = e.deleteMember,
                    o = e.cancelDeleteMember,
                    i = e.isDefaultCalendar,
                    l = e.openRoleOptionBox,
                    s = Object(c.a)().t,
                    u = function(e) {
                        return e.deleteFlag
                    },
                    m = {
                        1: s("cal_member_priority_0"),
                        2: s("cal_member_priority_1"),
                        3: s("cal_member_priority_2"),
                        4: s("cal_member_priority_3"),
                        8: s("cal_member_priority_4")
                    };
                return r.a.createElement(r.a.Fragment, null, n.master && i ? r.a.createElement("li", {
                    className: "master"
                }, r.a.createElement("div", {
                    className: "td_member"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name"
                }, n.name), r.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, n.i18nName)), r.a.createElement("div", {
                    className: "txt"
                }, r.a.createElement("span", {
                    className: "team"
                }, n.orgUnitName), r.a.createElement("span", {
                    className: "email"
                }, n.email))), r.a.createElement("div", {
                    className: "td_auth"
                }, s("cal_member_priority_0")), r.a.createElement("div", {
                    className: "td_del"
                })) : r.a.createElement("li", null, u(n) ? r.a.createElement("div", {
                    className: "td_member"
                }, r.a.createElement("del", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name"
                }, n.name), r.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, n.i18nName)), r.a.createElement("del", {
                    className: "txt"
                }, r.a.createElement("span", {
                    className: "team"
                }, n.orgUnitName), r.a.createElement("span", {
                    className: "email"
                }, n.email))) : r.a.createElement("div", {
                    className: "td_member"
                }, r.a.createElement("div", {
                    className: "name_box"
                }, r.a.createElement("strong", {
                    className: "name"
                }, n.name), r.a.createElement("span", {
                    lang: "en",
                    className: "lang"
                }, n.i18nName)), r.a.createElement("div", {
                    className: "txt"
                }, r.a.createElement("span", {
                    className: "team"
                }, n.orgUnitName), r.a.createElement("span", {
                    className: "email"
                }, n.email))), r.a.createElement("div", {
                    className: "td_auth"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "lw_btn_drop",
                    onMouseDown: function(e) {
                        e.preventDefault(), l(n, e)
                    },
                    disabled: u(n)
                }, r.a.createElement("span", null, (1 !== (t = n.roleId) || i || (t = 2), m[t])))), u(n) ? r.a.createElement("div", {
                    className: "td_del"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_refresh",
                    onClick: function() {
                        return o(n)
                    }
                }, s("common.error.404.refresh"))) : r.a.createElement("div", {
                    className: "td_del"
                }, r.a.createElement("button", {
                    type: "button",
                    className: "btn_del",
                    onClick: function() {
                        return a(n)
                    }
                }, s("common.delete")))))
            }

            function C(e) {
                return function(e) {
                    if (Array.isArray(e)) return k(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || x(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function R(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || x(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function x(e, t) {
                if (e) {
                    if ("string" == typeof e) return k(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? k(e, t) : void 0
                }
            }

            function k(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            A.propTypes = {
                calendarMember: _.a.object,
                deleteMember: _.a.func,
                deletedMemberList: _.a.array,
                cancelDeleteMember: _.a.func,
                isDefaultCalendar: _.a.bool,
                openRoleOptionBox: _.a.func
            };
            var D = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, i)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                L = function(e) {
                    var t = e.currentMember,
                        n = e.currentCalendar,
                        o = e.currentCalendarData,
                        i = e.closeCalendarEditBox,
                        l = Object(c.a)().t,
                        s = Object(v.h)(),
                        u = R(Object(a.useState)(f.a.cloneDeep(o.memberList)), 2),
                        d = u[0],
                        g = u[1],
                        h = o.defaultCalendar,
                        E = R(Object(a.useState)(!1), 2),
                        _ = E[0],
                        O = E[1],
                        I = Object(a.useRef)(null),
                        N = Object(a.useRef)(null),
                        j = Object(a.useRef)(null),
                        w = R(Object(a.useState)({}), 2),
                        x = w[0],
                        k = w[1],
                        L = R(Object(a.useState)(0), 2),
                        M = L[0],
                        U = L[1];
                    Object(a.useLayoutEffect)((function() {
                        N.current && (N.current.scrollTop = M)
                    }));
                    var P = function(e) {
                            return "DOMAIN_USER" === e ? "individual" : "DOMAIN_ORGUNIT" === e ? "orgUnit" : "DOMAIN_GROUPS" === e ? "groups" : void 0
                        },
                        T = function() {
                            var e = t.tenantId,
                                a = t.domainId,
                                r = n.instanceCode,
                                c = n.calendarId;
                            return "/api/rl/".concat(r, "/public/calendar/v1/admin/tenants/").concat(e, "/domains/").concat(a, "/calendarList/").concat(c)
                        },
                        F = function(e) {
                            var t, n, a = f.a.cloneDeep(d);
                            e.isNewMember ? f.a.remove(a, {
                                userId: e.userId
                            }) : a.forEach((function(t) {
                                t.userId === e.userId && (t.deleteFlag = !0)
                            })), U(null !== (n = null === (t = N.current) || void 0 === t ? void 0 : t.scrollTop) && void 0 !== n ? n : 0), g(a)
                        },
                        B = function(e) {
                            var t, n, a = f.a.cloneDeep(d);
                            a.forEach((function(t) {
                                t.userId === e.userId && (t.deleteFlag = !1)
                            })), U(null !== (n = null === (t = N.current) || void 0 === t ? void 0 : t.scrollTop) && void 0 !== n ? n : 0), g(a)
                        },
                        G = function e() {
                            k({}), document.removeEventListener("click", e)
                        },
                        V = function(e, t) {
                            var n, a, r, c, o, i;
                            if (f.a.isEmpty(x.style)) {
                                document.addEventListener("click", G);
                                var l = t.target.getBoundingClientRect().top - (null !== (a = null === (n = I.current) || void 0 === n ? void 0 : n.getBoundingClientRect().top) && void 0 !== a ? a : 0) + 32;
                                k({
                                    calendarMember: e,
                                    style: {
                                        display: "block",
                                        top: "".concat(l, "px"),
                                        right: "".concat(null !== (c = null === (r = j.current) || void 0 === r ? void 0 : r.offsetWidth) && void 0 !== c ? c : 0, "px"),
                                        left: "auto"
                                    }
                                }), U(null !== (i = null === (o = N.current) || void 0 === o ? void 0 : o.scrollTop) && void 0 !== i ? i : 0)
                            } else G()
                        },
                        $ = function() {
                            return r.a.createElement("ul", {
                                className: "list",
                                ref: N
                            }, d.map((function(e) {
                                return r.a.createElement(A, {
                                    key: e.userId,
                                    calendarMember: e,
                                    deleteMember: F,
                                    cancelDeleteMember: B,
                                    isDefaultCalendar: h,
                                    openRoleOptionBox: V
                                })
                            })))
                        },
                        z = function(e) {
                            var t = f.a.cloneDeep(d);
                            t.forEach((function(t) {
                                var n;
                                t.userId === (null === (n = x.calendarMember) || void 0 === n ? void 0 : n.userId) && (t.roleId = e)
                            })), g(t), k({})
                        },
                        X = function() {
                            return D(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!h) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(y.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: l("cal_member_setting_remove_alert"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 3:
                                            Object(m.a)({
                                                url: "".concat(T(), "?targetUserId=").concat(t.id),
                                                method: "delete"
                                            }).then((function() {
                                                i()
                                            }));
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        },
                        q = function() {
                            return r.a.createElement("div", {
                                className: "ly_wrap dimmed"
                            }, r.a.createElement("div", {
                                className: "ly_common"
                            }, r.a.createElement("h3", {
                                className: "tit"
                            }, "[", n.calendarName, "] ", l("cal_delete_layer")), r.a.createElement("p", {
                                className: "desc",
                                dangerouslySetInnerHTML: {
                                    __html: l("cal_delete_layer_desc")
                                }
                            }), r.a.createElement("div", {
                                className: "btn_box"
                            }, r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn",
                                onClick: function() {
                                    O(!1)
                                }
                            }, l("common.cancel")), r.a.createElement("button", {
                                type: "button",
                                className: "lw_btn_point",
                                onClick: X
                            }, l("common.confirm")))))
                        };
                    return r.a.createElement(p.a, null, r.a.createElement(b.a, {
                        className: "ly_common ly_page ly_cal_settings",
                        onBlur: function() {}
                    }, r.a.createElement("h3", {
                        className: "tit"
                    }, "[", n.calendarName, "] ", l("cal_setting")), r.a.createElement("div", {
                        className: "btn_box"
                    }, r.a.createElement("div", {
                        className: "float"
                    }, h ? null : r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: function() {
                            return D(void 0, void 0, void 0, regeneratorRuntime.mark((function e() {
                                return regeneratorRuntime.wrap((function(e) {
                                    for (;;) switch (e.prev = e.next) {
                                        case 0:
                                            if (!h) {
                                                e.next = 3;
                                                break
                                            }
                                            return e.next = 3, Object(y.c)((function(e, t) {
                                                return {
                                                    type: "alert",
                                                    title: l("cal_member_setting_remove_alert"),
                                                    onConfirm: t
                                                }
                                            }));
                                        case 3:
                                            O(!0);
                                        case 4:
                                        case "end":
                                            return e.stop()
                                    }
                                }), e)
                            })))
                        }
                    }, l("common.delete"))), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn",
                        onClick: i
                    }, l("common.cancel")), r.a.createElement("button", {
                        type: "button",
                        className: "lw_btn_point",
                        onClick: function() {
                            return function(e) {
                                return D(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    var n;
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (n = f.a.cloneDeep(d), f.a.remove(n, {
                                                        deleteFlag: !0
                                                    }), !f.a.isEmpty(n)) {
                                                    t.next = 5;
                                                    break
                                                }
                                                return t.next = 5, Object(y.c)((function(e, t) {
                                                    return {
                                                        type: "alert",
                                                        title: l("cal_member_setting_layer_alert"),
                                                        onConfirm: t
                                                    }
                                                }));
                                            case 5:
                                                Object(m.a)({
                                                    url: "".concat(T(), "/memberList"),
                                                    method: "put",
                                                    data: {
                                                        memberList: n,
                                                        targetUserId: e.id
                                                    }
                                                }).then((function() {
                                                    i()
                                                })).catch((function() {
                                                    Object(y.c)((function(e) {
                                                        return {
                                                            type: "alert",
                                                            title: l("default.error.msg2"),
                                                            onConfirm: e
                                                        }
                                                    })).finally((function() {}))
                                                }));
                                            case 6:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }(t)
                        }
                    }, l("common.save"))), r.a.createElement("div", {
                        className: "scroller"
                    }, r.a.createElement("p", {
                        className: "txt"
                    }, l("cal_member_setting_layer_desc")), r.a.createElement("div", {
                        className: "srch_member"
                    }, r.a.createElement(S, {
                        name: "",
                        params: Object.assign(Object.assign({}, {
                            excludeAdditionalUser: !0,
                            keywordTargets: ["NAME", "EMAIL"],
                            searchOnlyDomain: !0,
                            ignoreAccessLimit: !0,
                            includeNoDisplay: !0,
                            contactStatuses: ["100", "300", "400", "500", "600"],
                            kinds: ["DOMAIN_GROUPS", "DOMAIN_ORGUNIT", "DOMAIN_USER"]
                        }), s),
                        onChange: function(e) {
                            if ("" !== e.id && !d.some((function(t) {
                                    return t.userId === String(e.id)
                                }))) {
                                var t = P(e.kind);
                                if (!t) return;
                                var n = {
                                    userId: "".concat(e.id),
                                    email: e.accountId,
                                    master: !1,
                                    name: e.name,
                                    resigned: !1,
                                    roleId: 4,
                                    roleName: l("cal_member_priority_3"),
                                    userType: t,
                                    isNewMember: !0
                                };
                                g([].concat(C(d), [n]))
                            }
                        },
                        placeholder: l("cal_member_search"),
                        usePhoto: !1
                    }), r.a.createElement("div", {
                        className: "result_list",
                        ref: I
                    }, r.a.createElement("div", {
                        className: "head"
                    }, r.a.createElement("span", {
                        className: "th_member"
                    }, l("form.general.recipient.opn.mmbr")), r.a.createElement("span", {
                        className: "th_auth"
                    }, l("serviceauth.mmbr.auth.lbl")), r.a.createElement("span", {
                        className: "th_del",
                        ref: j
                    }, l("common.delete"))), r.a.createElement($, null), f.a.isEmpty(x) ? null : r.a.createElement("div", {
                        className: "ly_context",
                        style: x.style
                    }, r.a.createElement("ul", null, r.a.createElement("li", null, r.a.createElement("a", {
                        href: "#",
                        onMouseDown: function(e) {
                            e.preventDefault(), z(2)
                        }
                    }, l("cal_member_priority_1"))), r.a.createElement("li", null, r.a.createElement("a", {
                        href: "#",
                        onMouseDown: function(e) {
                            e.preventDefault(), z(3)
                        }
                    }, l("cal_member_priority_2"))), r.a.createElement("li", null, r.a.createElement("a", {
                        href: "#",
                        onMouseDown: function(e) {
                            e.preventDefault(), z(4)
                        }
                    }, l("cal_member_priority_3"))), r.a.createElement("li", null, r.a.createElement("a", {
                        href: "#",
                        onMouseDown: function(e) {
                            e.preventDefault(), z(8)
                        }
                    }, l("cal_member_priority_4")))))))), r.a.createElement("button", {
                        type: "button",
                        className: "btn_close",
                        onClick: i
                    }, l("common.close"))), _ ? r.a.createElement(q, null) : null)
                },
                M = n(214),
                U = n(1756),
                P = n(45),
                T = n(1697),
                F = function(e, t, n, a) {
                    return new(n || (n = Promise))((function(r, c) {
                        function o(e) {
                            try {
                                l(a.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function i(e) {
                            try {
                                l(a.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            var t;
                            e.done ? r(e.value) : (t = e.value, t instanceof n ? t : new n((function(e) {
                                e(t)
                            }))).then(o, i)
                        }
                        l((a = a.apply(e, t || [])).next())
                    }))
                },
                B = function(e) {
                    var t = e.currentMember,
                        n = e.calendar,
                        a = e.openCalendarEditBox,
                        o = e.fadeoutCalendar,
                        i = Object(c.a)().t,
                        l = function(e) {
                            return F(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                return regeneratorRuntime.wrap((function(t) {
                                    for (;;) switch (t.prev = t.next) {
                                        case 0:
                                            if (!P.isMobile) {
                                                t.next = 4;
                                                break
                                            }
                                            Object(T.a)(e), t.next = 6;
                                            break;
                                        case 4:
                                            return t.next = 6, Object(y.c)((function(t) {
                                                return {
                                                    type: "alert",
                                                    title: e,
                                                    onConfirm: t
                                                }
                                            }));
                                        case 6:
                                        case "end":
                                            return t.stop()
                                    }
                                }), t)
                            })))
                        };
                    return r.a.createElement("li", {
                        className: "tb_tr"
                    }, r.a.createElement("span", {
                        className: "td_name"
                    }, r.a.createElement("strong", null, n.calendarName)), r.a.createElement("span", {
                        className: "td_manage",
                        title: i("cal_manage_column")
                    }, r.a.createElement("button", {
                        type: "button",
                        onClick: function() {
                            var e, r, c, s;
                            Object(m.a)({
                                url: "".concat((e = t.tenantId, r = t.domainId, c = n.instanceCode, s = n.calendarId, "/api/rl/".concat(c, "/public/calendar/v1/admin/tenants/").concat(e, "/domains/").concat(r, "/calendarList/").concat(s)), "/memberList"),
                                method: "get",
                                params: {
                                    targetUserId: t.id
                                }
                            }).then((function(e) {
                                var t = Object.assign(Object.assign({}, e.data), {
                                    memberList: e.data.memberList.map((function(e) {
                                        return Object.assign(Object.assign({}, e), {
                                            name: f.a.unescape(e.name),
                                            i18nName: f.a.unescape(e.i18nName),
                                            orgUnitName: f.a.unescape(e.orgUnitName)
                                        })
                                    }))
                                });
                                a({
                                    calendar: n,
                                    data: t
                                })
                            })).catch((function(e) {
                                return F(void 0, void 0, void 0, regeneratorRuntime.mark((function t() {
                                    return regeneratorRuntime.wrap((function(t) {
                                        for (;;) switch (t.prev = t.next) {
                                            case 0:
                                                if (404 !== e.response.status) {
                                                    t.next = 6;
                                                    break
                                                }
                                                return t.next = 3, l("".concat(i("cal_setting_layer_alert_1_1"), " ").concat(i("cal_setting_layer_alert_1_2")));
                                            case 3:
                                                o(n), t.next = 15;
                                                break;
                                            case 6:
                                                if (403 !== e.response.status) {
                                                    t.next = 15;
                                                    break
                                                }
                                                if ("ICAL_SUBSCRIPTION_IS_FORBIDDEN" !== e.response.data.code) {
                                                    t.next = 12;
                                                    break
                                                }
                                                return t.next = 10, l(i("cal_setting_layer_alert_5"));
                                            case 10:
                                                t.next = 14;
                                                break;
                                            case 12:
                                                return t.next = 14, l(i("cal_setting_layer_alert_2"));
                                            case 14:
                                                o(n);
                                            case 15:
                                            case "end":
                                                return t.stop()
                                        }
                                    }), t)
                                })))
                            }))
                        },
                        disabled: !!n.fadeoutFlag
                    }, i("cal_setting"))))
                };

            function G(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || function(e, t) {
                    if (e) {
                        if ("string" == typeof e) return V(e, t);
                        var n = {}.toString.call(e).slice(8, -1);
                        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? V(e, t) : void 0
                    }
                }(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function V(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var $ = function(e) {
                var t = e.currentMember,
                    n = e.changeCurrentCalendar,
                    o = Object(c.a)().t,
                    i = Object(l.a)().isFreePlan,
                    s = G(Object(a.useState)([]), 2),
                    u = s[0],
                    m = s[1];
                Object(a.useEffect)((function() {
                    t && U.a.getCalendarList({
                        tenantId: t.tenantId,
                        domainId: t.domainId,
                        targetUserId: t.id
                    }).then((function(e) {
                        m(e)
                    }))
                }), [t]);
                return r.a.createElement("div", {
                    className: h()("calendar_list", {
                        ui_freeplus: i("calendar")
                    })
                }, r.a.createElement("div", {
                    className: "result"
                }, t && r.a.createElement(r.a.Fragment, null, r.a.createElement("strong", null, t.name), r.a.createElement("span", null, "(", o("common.name"), ")"), !f.a.isEmpty(t.orgUnitName) && r.a.createElement(r.a.Fragment, null, ",", r.a.createElement("strong", null, t.orgUnitName), r.a.createElement("span", null, "(", o("lnb.mmbr.org"), ")")))), r.a.createElement("div", {
                    className: "tb_calendar tb_head"
                }, r.a.createElement("span", {
                    className: "th_name"
                }, o("audit.log.calendar.detail.CREATE_OR_MODIFY_CALENDAR.name")), r.a.createElement("span", {
                    className: "th_manage"
                }, o("audit.log.admin.detail.customized_url.adminCustomPrefix"))), r.a.createElement("div", {
                    className: "scrl_box"
                }, r.a.createElement("ul", {
                    className: "tb_calendar tb_body"
                }, 0 === u.length && r.a.createElement(M.h, {
                    icon: "search",
                    title: o("cal_member_search_empty_tit"),
                    desc: o("cal_member_search_empty_desc")
                }), t && u.map((function(e) {
                    return r.a.createElement(B, {
                        key: e.calendarId,
                        currentMember: t,
                        calendar: e,
                        fadeoutCalendar: function(e) {
                            return function(e) {
                                var t = f.a.cloneDeep(u);
                                t.forEach((function(t) {
                                    t.calendarId === e.calendarId && (t.fadeoutFlag = !0)
                                })), m(t)
                            }(e)
                        },
                        openCalendarEditBox: function(e) {
                            return n(e)
                        }
                    })
                })))))
            };

            function z(e) {
                return function(e) {
                    if (Array.isArray(e)) return H(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || q(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function X(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || q(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function q(e, t) {
                if (e) {
                    if ("string" == typeof e) return H(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? H(e, t) : void 0
                }
            }

            function H(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }
            var J = {
                    excludeAdditionalUser: !0,
                    keywordTargets: ["NAME", "EMAIL"],
                    searchOnlyDomain: !0,
                    ignoreAccessLimit: !0,
                    includeNoDisplay: !0,
                    contactStatuses: ["100", "300", "400", "500", "600"],
                    worksServices: ["calendar"],
                    kinds: ["DOMAIN_USER", "DOMAIN_ORGUNIT", "DOMAIN_GROUPS"]
                },
                K = function(e) {
                    var t = e.changeCurrentMember,
                        n = Object(c.a)().t,
                        o = Object(l.a)().isFreePlan,
                        i = Object(v.h)(),
                        s = X(Object(a.useState)([]), 2),
                        u = s[0],
                        m = s[1];
                    return r.a.createElement("div", {
                        className: h()("srch_member", "cal_type", {
                            ui_freeplus: o("calendar")
                        })
                    }, r.a.createElement(S, {
                        name: "",
                        params: Object.assign(Object.assign({}, J), i),
                        onChange: function(e) {
                            if ("" !== e.id) {
                                var n = u.some((function(t) {
                                        return t.id === e.id
                                    })),
                                    a = Object.assign(Object.assign({}, e), {
                                        tenantId: i.tenantId
                                    });
                                n || m([].concat(z(u), [a])), t(a)
                            }
                        },
                        placeholder: n("cal_member_search"),
                        usePhoto: !1
                    }))
                };

            function W(e) {
                return function(e) {
                    if (Array.isArray(e)) return Z(e)
                }(e) || function(e) {
                    if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
                }(e) || Q(e) || function() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Y(e, t) {
                return function(e) {
                    if (Array.isArray(e)) return e
                }(e) || function(e, t) {
                    var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                    if (null != n) {
                        var a, r, c, o, i = [],
                            l = !0,
                            s = !1;
                        try {
                            if (c = (n = n.call(e)).next, 0 === t) {
                                if (Object(n) !== n) return;
                                l = !1
                            } else
                                for (; !(l = (a = c.call(n)).done) && (i.push(a.value), i.length !== t); l = !0);
                        } catch (e) {
                            s = !0, r = e
                        } finally {
                            try {
                                if (!l && null != n.return && (o = n.return(), Object(o) !== o)) return
                            } finally {
                                if (s) throw r
                            }
                        }
                        return i
                    }
                }(e, t) || Q(e, t) || function() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                }()
            }

            function Q(e, t) {
                if (e) {
                    if ("string" == typeof e) return Z(e, t);
                    var n = {}.toString.call(e).slice(8, -1);
                    return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Z(e, t) : void 0
                }
            }

            function Z(e, t) {
                (null == t || t > e.length) && (t = e.length);
                for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
                return a
            }

            function ee() {
                Object(s.a)("calendar_share");
                var e = Object(c.a)().t,
                    t = Object(l.a)().isFreePlan,
                    n = Y(Object(a.useState)(), 2),
                    m = n[0],
                    d = n[1],
                    f = Y(Object(a.useState)(), 2),
                    b = f[0],
                    p = f[1];
                return r.a.createElement(i.c, {
                    breadcrumbs: [{
                        label: e("audit.listHeader.svc")
                    }],
                    banners: W(t("calendar") ? [o.b.BLOCK_FREE_PLAN] : [])
                }, r.a.createElement(i.b, {
                    className: "service",
                    title: e("lnb.service.calendar"),
                    guide: "/adm-svccld-mng-qm",
                    tabs: u.a,
                    sticky: !0
                }, r.a.createElement(K, {
                    changeCurrentMember: d
                }), r.a.createElement($, {
                    currentMember: m,
                    changeCurrentCalendar: p
                }), b && m && r.a.createElement(L, {
                    currentMember: m,
                    currentCalendar: b.calendar,
                    currentCalendarData: b.data,
                    closeCalendarEditBox: function() {
                        return p(void 0)
                    }
                })))
            }
        }
    }
]);
//# sourceMappingURL=1229.bd0c0ffc99c9b1608048.js.map